"""
SSJ HoloMotion / AirCommander - Normalized Signal Filtering, Velocity Shaping,
Constant-Velocity Kalman Prediction & High-Hz Cursor Interpolation Pipeline.

Design principles:
1. Resolution & DPI independence: All filtering runs in normalized [0, 1] screen
   coordinates with isotropic 2D velocity so min_cutoff and beta behave identically
   on 1080p, 1440p, 4K, and ultrawide displays.
2. Zero perceived lag + rock-solid stillness: Isotropic 1€ filter + micro-tremor
   deadzone + bounded-lead 2D Kalman predictor bridge 30 FPS webcam inference to
   buttery 60-144 Hz Win32 cursor updates.
3. Seamless dropped-frame holdover: Brief occlusions (1-4 frames, <=140 ms) coast
   with exponential velocity damping instead of snapping or hard-resetting.
4. Exact HUD-to-cursor correspondence: compute_zone_box() is the single source of
   truth for both HUD drawing and coordinate normalization.
"""

import math
import time


class OneEuroFilter:
    """
    1€ Filter: Adaptive low-pass filter for human-computer interaction.
    Uses monotonic timestamps and supports optional isotropic 2D speed override.
    """
    def __init__(self, t0=0.0, x0=0.0, dx0=0.0, min_cutoff=1.4, beta=18.0, d_cutoff=1.5):
        self.min_cutoff = float(min_cutoff)
        self.beta = float(beta)
        self.d_cutoff = float(d_cutoff)
        self.x_prev = float(x0)
        self.dx_prev = float(dx0)
        self.t_prev = float(t0)

    @staticmethod
    def smoothing_factor(t_e, cutoff):
        r = 2.0 * math.pi * cutoff * t_e
        return r / (r + 1.0)

    @staticmethod
    def exponential_smoothing(a, x, x_prev):
        return a * x + (1.0 - a) * x_prev

    def estimate_derivative(self, t, x):
        t_e = t - self.t_prev
        if t_e <= 1e-6:
            return self.dx_prev, 0.0
        # Clamp dt after long pause so derivative doesn't spike
        t_e_clamped = min(t_e, 0.25)
        a_d = self.smoothing_factor(t_e_clamped, self.d_cutoff)
        dx = (x - self.x_prev) / t_e_clamped
        dx_hat = self.exponential_smoothing(a_d, dx, self.dx_prev)
        return dx_hat, t_e_clamped

    def filter(self, t, x, speed_override=None):
        t_e = t - self.t_prev
        if t_e <= 1e-6:
            return self.x_prev

        t_e_clamped = min(t_e, 0.25)
        a_d = self.smoothing_factor(t_e_clamped, self.d_cutoff)
        dx = (x - self.x_prev) / t_e_clamped
        dx_hat = self.exponential_smoothing(a_d, dx, self.dx_prev)

        speed = abs(dx_hat) if speed_override is None else float(speed_override)
        cutoff = self.min_cutoff + self.beta * speed
        a = self.smoothing_factor(t_e_clamped, cutoff)
        x_hat = self.exponential_smoothing(a, x, self.x_prev)

        self.x_prev = x_hat
        self.dx_prev = dx_hat
        self.t_prev = float(t)
        return x_hat

    def reset(self, t0=0.0, x0=0.0, dx0=0.0):
        self.x_prev = float(x0)
        self.dx_prev = float(dx0)
        self.t_prev = float(t0)


class PointFilter2D:
    """
    Isotropic 2D One Euro Filter operating in normalized [0.0, 1.0] coordinates.
    Couples X and Y cutoff frequencies via Euclidean 2D speed so diagonal sweeps
    remain straight and parameters stay invariant across monitor resolutions.
    """
    def __init__(self, min_cutoff=1.4, beta=18.0, d_cutoff=1.5, aspect_ratio=16.0 / 9.0):
        now = time.perf_counter()
        self.min_cutoff = float(min_cutoff)
        self.beta = float(beta)
        self.d_cutoff = float(d_cutoff)
        self.aspect_ratio = max(0.5, float(aspect_ratio))
        self.filter_x = OneEuroFilter(now, 0.5, min_cutoff=min_cutoff, beta=beta, d_cutoff=d_cutoff)
        self.filter_y = OneEuroFilter(now, 0.5, min_cutoff=min_cutoff, beta=beta, d_cutoff=d_cutoff)
        self.initialized = False
        self.last_x = 0.5
        self.last_y = 0.5
        self.last_vx = 0.0
        self.last_vy = 0.0
        self.last_time = now

    def set_params(self, min_cutoff=None, beta=None, d_cutoff=None, aspect_ratio=None):
        if min_cutoff is not None:
            self.min_cutoff = float(min_cutoff)
            self.filter_x.min_cutoff = self.min_cutoff
            self.filter_y.min_cutoff = self.min_cutoff
        if beta is not None:
            self.beta = float(beta)
            self.filter_x.beta = self.beta
            self.filter_y.beta = self.beta
        if d_cutoff is not None:
            self.d_cutoff = float(d_cutoff)
            self.filter_x.d_cutoff = self.d_cutoff
            self.filter_y.d_cutoff = self.d_cutoff
        if aspect_ratio is not None and aspect_ratio > 0.1:
            self.aspect_ratio = float(aspect_ratio)

    def snap_to(self, x, y, timestamp=None):
        """Re-anchors filter state cleanly without creating a velocity spike."""
        ts = time.perf_counter() if timestamp is None else float(timestamp)
        self.filter_x.reset(ts, x, 0.0)
        self.filter_y.reset(ts, y, 0.0)
        self.initialized = True
        self.last_x = float(x)
        self.last_y = float(y)
        self.last_vx = 0.0
        self.last_vy = 0.0
        self.last_time = ts

    def update(self, x, y, timestamp=None):
        ts = time.perf_counter() if timestamp is None else float(timestamp)
        x = float(x)
        y = float(y)

        if not self.initialized:
            self.snap_to(x, y, ts)
            return x, y

        dx_hat, t_e_x = self.filter_x.estimate_derivative(ts, x)
        dy_hat, t_e_y = self.filter_y.estimate_derivative(ts, y)
        if t_e_x <= 0.0 or t_e_y <= 0.0:
            return self.last_x, self.last_y

        # Aspect-corrected isotropic speed in normalized screen-height units/sec
        # Keeps horizontal and vertical hand speeds equally responsive on 16:9 monitors
        iso_speed = math.hypot(dx_hat, dy_hat / self.aspect_ratio)

        fx = self.filter_x.filter(ts, x, speed_override=iso_speed)
        fy = self.filter_y.filter(ts, y, speed_override=iso_speed)

        self.last_x = fx
        self.last_y = fy
        self.last_vx = self.filter_x.dx_prev
        self.last_vy = self.filter_y.dx_prev
        self.last_time = ts
        return fx, fy

    def reset(self):
        self.initialized = False
        self.last_vx = 0.0
        self.last_vy = 0.0


class VelocityCurve:
    """
    Smooth C1-continuous velocity shaping & micro-tremor suppressor in normalized
    [0, 1] coordinates.

    - Below `deadzone`: suppresses residual finger tremor to zero.
    - Slow aiming (`speed` near low end): gentle precision damping (`min_gain`) for
      pinpoint targeting of small buttons/close icons.
    - Fast flicks: smooth progressive acceleration up to `max_gain` for effortless
      cross-screen sweeps without losing absolute workspace feel.
    """
    def __init__(
        self,
        sensitivity=1.0,
        acceleration_exponent=1.25,
        deadzone=0.0009,
        low_speed_ref=0.006,
        high_speed_ref=0.045,
        min_gain=0.72,
        max_gain=1.45,
    ):
        self.sensitivity = float(sensitivity)
        self.acceleration_exponent = float(acceleration_exponent)
        self.deadzone = float(deadzone)
        self.low_speed_ref = float(low_speed_ref)
        self.high_speed_ref = max(float(high_speed_ref), self.low_speed_ref + 1e-4)
        self.min_gain = float(min_gain)
        self.max_gain = float(max_gain)

    @staticmethod
    def _smoothstep(edge0, edge1, x):
        t = max(0.0, min(1.0, (x - edge0) / max(1e-6, edge1 - edge0)))
        return t * t * (3.0 - 2.0 * t)

    def apply(self, norm_dx, norm_dy):
        """
        Shapes a normalized per-frame displacement (norm_dx, norm_dy).
        Backward-compatible signature with smooth deadzone ramp (no cliff jump).
        """
        speed = math.hypot(norm_dx, norm_dy)
        if speed <= self.deadzone:
            return 0.0, 0.0

        # Smooth ramp out of deadzone so cursor doesn't "pop" when starting to move
        effective_mag = speed - self.deadzone
        ramp = self._smoothstep(self.deadzone, self.deadzone * 3.0, speed)

        # Blend gain from precision floor -> ballistic ceiling
        blend = self._smoothstep(self.low_speed_ref, self.high_speed_ref, effective_mag)
        curve_gain = self.min_gain + (self.max_gain - self.min_gain) * (blend ** (self.acceleration_exponent - 1.0 + 0.75))
        scale = (effective_mag / speed) * ramp * curve_gain * self.sensitivity
        return norm_dx * scale, norm_dy * scale

    def shape_step(self, current_x, current_y, target_x, target_y):
        """
        Applies micro-tremor suppression to an absolute normalized target while
        preserving exact convergence on deliberate moves (no runaway drift).
        """
        dx = target_x - current_x
        dy = target_y - current_y
        dist = math.hypot(dx, dy)
        if dist <= self.deadzone:
            return current_x, current_y

        # Outside deadzone, ramp blend smoothly to 1.0 so absolute target is reached accurately
        alpha = self._smoothstep(self.deadzone, self.deadzone * 4.5, dist)
        # During slow micro-aiming, softly damp tiny residual oscillation
        step_factor = 0.55 + 0.45 * alpha
        if dist >= self.low_speed_ref:
            step_factor = 1.0
        return current_x + dx * step_factor, current_y + dy * step_factor


class KalmanPredictor2D:
    """
    Lightweight 4-state Constant-Velocity 2D Kalman Filter [x, y, vx, vy]
    operating in normalized [0, 1] coordinates.

    Roles:
    1. Estimates clean instantaneous velocity (vx, vy) from 30 FPS vision updates.
    2. Enables smooth 60-144 Hz cursor interpolation between vision frames with
       bounded short-horizon lead prediction (eliminating sample-and-hold lag).
    3. Bridges brief 1-4 frame hand drops (~140 ms) via exponentially damped coasting
       so the cursor never jerks or resets on transient webcam blur.
    """
    def __init__(
        self,
        process_noise_pos=6.0e-4,
        process_noise_vel=0.65,
        measurement_noise=1.0e-5,
        max_lead_s=0.085,
        holdover_s=0.14,
        coast_decay_tau=0.055,
    ):
        self.q_pos = float(process_noise_pos)
        self.q_vel = float(process_noise_vel)
        self.r_meas = float(measurement_noise)
        self.max_lead_s = float(max_lead_s)
        self.holdover_s = float(holdover_s)
        self.coast_decay_tau = max(0.01, float(coast_decay_tau))

        # State per axis: [pos, vel] and 2x2 symmetric covariance [p00, p01, p11]
        self.x = 0.5
        self.vx = 0.0
        self.y = 0.5
        self.vy = 0.0
        self.prev_meas_x = 0.5
        self.prev_meas_y = 0.5
        self.px = [1e-3, 0.0, 1e-1]
        self.py = [1e-3, 0.0, 1e-1]

        self.last_update_time = 0.0
        # Capture timestamps describe when the hand was seen; arrival timestamps
        # describe when that result became available to the cursor thread.  Keeping
        # both lets us predict through the webcam/inference delay without treating
        # that unavoidable delay as a dropped frame.
        self.last_arrival_time = 0.0
        self.expected_sample_interval_s = 1.0 / 30.0
        self.delivery_latency_s = 0.0
        self.initialized = False

    def reset(self):
        self.initialized = False
        self.vx = 0.0
        self.vy = 0.0
        self.px = [1e-3, 0.0, 1e-1]
        self.py = [1e-3, 0.0, 1e-1]

    def snap_to(self, x, y, timestamp=None, arrival_timestamp=None):
        ts = time.perf_counter() if timestamp is None else float(timestamp)
        arrival_ts = ts if arrival_timestamp is None else float(arrival_timestamp)
        self.x = float(x)
        self.y = float(y)
        self.prev_meas_x = self.x
        self.prev_meas_y = self.y
        self.vx = 0.0
        self.vy = 0.0
        self.px = [1e-4, 0.0, 1e-2]
        self.py = [1e-4, 0.0, 1e-2]
        self.last_update_time = ts
        self.last_arrival_time = max(ts, arrival_ts)
        self.initialized = True

    def _update_axis(self, pos, vel, p, prev_meas, meas, dt):
        # Instantaneous measured velocity to detect abrupt stops or reversals
        meas_vel = (meas - prev_meas) / max(1e-4, dt)
        if abs(vel) > 0.12 and ((meas_vel * vel < 0.0) or (abs(meas_vel) < 0.25 * abs(vel))):
            # Brake residual momentum immediately so fast flicks stop cleanly with zero overshoot
            braked_vel = max(-6.0, min(6.0, meas_vel * 0.45))
            return meas, braked_vel, [1e-4, 0.0, 2e-2]

        # Predict step: x_pred = pos + vel * dt
        pos_pred = pos + vel * dt
        vel_pred = vel

        p00, p01, p11 = p
        # P_pred = F P F^T + Q
        dt2 = dt * dt
        pp00 = p00 + 2.0 * dt * p01 + dt2 * p11 + self.q_pos * dt
        pp01 = p01 + dt * p11
        pp11 = p11 + self.q_vel * dt

        # Measurement update: H = [1, 0]
        innov = meas - pos_pred
        s = pp00 + self.r_meas
        if s <= 1e-12:
            return pos_pred, vel_pred, [pp00, pp01, pp11]

        k0 = pp00 / s
        k1 = pp01 / s

        new_pos = pos_pred + k0 * innov
        new_vel = vel_pred + k1 * innov

        # Clamp runaway velocity (physical hand can't cross 8 screens/sec reliably)
        new_vel = max(-6.0, min(6.0, new_vel))

        np00 = (1.0 - k0) * pp00
        np01 = (1.0 - k0) * pp01
        np11 = max(1e-6, pp11 - k1 * pp01)
        return new_pos, new_vel, [np00, np01, np11]

    def update(self, meas_x, meas_y, timestamp=None, arrival_timestamp=None):
        """Accept one measurement.

        ``timestamp`` is the camera-capture time and ``arrival_timestamp`` is the
        moment inference finishes.  Older callers can omit ``arrival_timestamp``;
        that preserves the original same-clock behaviour.
        """
        ts = time.perf_counter() if timestamp is None else float(timestamp)
        arrival_ts = ts if arrival_timestamp is None else float(arrival_timestamp)
        meas_x = float(meas_x)
        meas_y = float(meas_y)

        if not self.initialized:
            self.snap_to(meas_x, meas_y, ts, arrival_ts)
            return self.x, self.y

        dt = ts - self.last_update_time
        if dt <= 1e-6:
            return self.x, self.y

        if dt > self.holdover_s * 2.5:
            # Long gap -> re-initialize cleanly without velocity kick
            self.snap_to(meas_x, meas_y, ts, arrival_ts)
            return self.x, self.y

        dt_clamped = min(dt, 0.15)
        self.x, self.vx, self.px = self._update_axis(self.x, self.vx, self.px, self.prev_meas_x, meas_x, dt_clamped)
        self.y, self.vy, self.py = self._update_axis(self.y, self.vy, self.py, self.prev_meas_y, meas_y, dt_clamped)
        self.prev_meas_x = meas_x
        self.prev_meas_y = meas_y
        self.last_update_time = ts
        self.last_arrival_time = max(ts, arrival_ts)
        # Smoothly learn both the actual camera cadence and the camera-to-cursor
        # delivery delay.  This avoids the old fixed 18 ms prediction window,
        # which left a visible pause before each 30/60 FPS tracking sample.
        self.expected_sample_interval_s = 0.82 * self.expected_sample_interval_s + 0.18 * dt_clamped
        measured_latency = max(0.0, arrival_ts - ts)
        self.delivery_latency_s = 0.82 * self.delivery_latency_s + 0.18 * measured_latency
        return self.x, self.y

    def predict_at(self, timestamp=None):
        """
        Returns (pred_x, pred_y, is_valid, is_coasting) at the requested high-Hz tick.
        - Within normal inter-frame window (<= 0.045s): smooth velocity extrapolation
          capped by `max_lead_s` with velocity-proportional gating so stationary hands
          have zero predictive jitter.
        - During brief drop (0.045s < dt <= holdover_s): exponentially damped coasting.
        - Beyond `holdover_s`: returns is_valid=False so caller knows hand is lost.
        """
        if not self.initialized:
            return 0.5, 0.5, False, False

        ts = time.perf_counter() if timestamp is None else float(timestamp)
        measurement_age = max(0.0, ts - self.last_update_time)
        arrival_age = max(0.0, ts - self.last_arrival_time)

        # A frame can already be 15-40 ms old when inference returns.  Expire only
        # when no *new result has arrived* for the holdover period, not based on
        # the age of the captured image itself.
        if arrival_age > self.holdover_s:
            return self.x, self.y, False, False

        speed = math.hypot(self.vx, self.vy)
        # Gate predictive lead at very low speeds to keep stationary cursor rock-solid
        # and prevent vertical velocity noise from causing up/down overshoot.
        vel_gate = min(1.0, max(0.0, (speed - 0.055) / 0.14))

        expected_arrival_gap = max(
            0.040,
            min(0.090, self.expected_sample_interval_s * 1.65 + 0.005),
        )
        is_coasting = arrival_age > expected_arrival_gap

        # Predict through one expected capture interval plus its measured delivery
        # latency.  The cursor now keeps moving between tracking samples instead
        # of advancing for 18 ms and visibly pausing until the next webcam frame.
        normal_horizon = min(
            self.max_lead_s,
            max(0.020, self.delivery_latency_s + self.expected_sample_interval_s * 1.05),
        )
        if not is_coasting:
            eff_dt = min(measurement_age, normal_horizon) * vel_gate
        else:
            # Exponentially decaying integral of velocity during brief frame drop
            # Integral_0^dt exp(-u/tau) du = tau * (1 - exp(-dt/tau))
            base_lead = min(measurement_age, normal_horizon)
            extra_dt = max(0.0, measurement_age - normal_horizon)
            decayed_extra = self.coast_decay_tau * (1.0 - math.exp(-extra_dt / self.coast_decay_tau))
            eff_dt = min(base_lead + decayed_extra * 0.55, self.max_lead_s) * vel_gate

        pred_x = max(0.0, min(1.0, self.x + self.vx * eff_dt))
        pred_y = max(0.0, min(1.0, self.y + self.vy * eff_dt))
        return pred_x, pred_y, True, is_coasting


class CursorPipeline:
    """
    Unified normalized cursor-tracking pipeline combining:
    - Exact HUD zone_box computation & normalization
    - Isotropic normalized 1€ Filter (PointFilter2D)
    - Smooth micro-tremor shaping (VelocityCurve)
    - 60-144 Hz Kalman interpolation + dropped-frame holdover (KalmanPredictor2D)
    - Pre-pinch / click anchor lock with zero-jump handoff
    """
    def __init__(
        self,
        min_cutoff=0.95,
        beta=10.5,
        d_cutoff=1.2,
        deadzone=0.0024,
        max_lead_s=0.055,
        holdover_s=0.14,
        aspect_ratio=16.0 / 9.0,
    ):
        self.filter_2d = PointFilter2D(
            min_cutoff=min_cutoff,
            beta=beta,
            d_cutoff=d_cutoff,
            aspect_ratio=aspect_ratio,
        )
        self.velocity_curve = VelocityCurve(
            sensitivity=1.0,
            acceleration_exponent=1.25,
            deadzone=deadzone,
        )
        self.kalman = KalmanPredictor2D(
            max_lead_s=max_lead_s,
            holdover_s=holdover_s,
        )
        self.holdover_s = float(holdover_s)
        self.deadzone = float(deadzone)
        self.last_norm_x = 0.5
        self.last_norm_y = 0.5
        self.anchor_locked = False
        self.anchor_norm_x = 0.5
        self.anchor_norm_y = 0.5
        self.has_sample = False

    @staticmethod
    def compute_zone_box(frame_w, frame_h, margin_x=0.14, margin_y=0.16, sensitivity=1.0):
        """
        Single source of truth for BOTH the HUD active-zone rectangle and
        cursor normalization. Increasing sensitivity shrinks the ergonomic
        active box proportionally so less hand travel sweeps the entire monitor.
        """
        sens = max(0.4, min(3.5, float(sensitivity)))
        base_span_x = max(0.20, 1.0 - 2.0 * float(margin_x))
        base_span_y = max(0.20, 1.0 - 2.0 * float(margin_y))

        span_x = max(0.18, min(0.96, base_span_x / sens))
        span_y = max(0.18, min(0.96, base_span_y / sens))

        zx1 = int(round((0.5 - span_x * 0.5) * frame_w))
        zx2 = int(round((0.5 + span_x * 0.5) * frame_w))
        zy1 = int(round((0.5 - span_y * 0.5) * frame_h))
        zy2 = int(round((0.5 + span_y * 0.5) * frame_h))

        zx1 = max(0, min(zx1, frame_w - 2))
        zx2 = max(zx1 + 1, min(zx2, frame_w))
        zy1 = max(0, min(zy1, frame_h - 2))
        zy2 = max(zy1 + 1, min(zy2, frame_h))
        return (zx1, zy1, zx2, zy2)

    @staticmethod
    def normalize_in_zone(raw_tx, raw_ty, zone_box):
        zx1, zy1, zx2, zy2 = zone_box
        span_x = max(1.0, float(zx2 - zx1))
        span_y = max(1.0, float(zy2 - zy1))
        nx = max(0.0, min(1.0, (float(raw_tx) - zx1) / span_x))
        ny = max(0.0, min(1.0, (float(raw_ty) - zy1) / span_y))
        return nx, ny

    def set_aspect_ratio(self, screen_w, screen_h):
        if screen_h > 0:
            self.filter_2d.set_params(aspect_ratio=float(screen_w) / float(screen_h))

    def ingest_vision_sample(
        self,
        raw_tx,
        raw_ty,
        zone_box,
        timestamp=None,
        arrival_timestamp=None,
        freeze_anchor=False,
        damping_factor=0.0,
    ):
        """
        Ingests a fresh vision sample (in camera pixel coordinates) and updates
        the normalized 1€ filter + Kalman predictor.

        - `freeze_anchor=True`: freezes output at the locked anchor position
          (prevents cursor drift during pre-pinch / pinch-pending clicks).
        - `damping_factor` in [0, 1]: smoothly dampens motion as fingers approach pinch.
        """
        ts = time.perf_counter() if timestamp is None else float(timestamp)
        arrival_ts = ts if arrival_timestamp is None else float(arrival_timestamp)
        nx, ny = self.normalize_in_zone(raw_tx, raw_ty, zone_box)

        if freeze_anchor:
            if not self.anchor_locked:
                self.anchor_locked = True
                if self.has_sample:
                    self.anchor_norm_x = self.last_norm_x
                    self.anchor_norm_y = self.last_norm_y
                else:
                    self.anchor_norm_x = nx
                    self.anchor_norm_y = ny
            # Keep Kalman pinned to exact anchor with zero velocity
            self.kalman.snap_to(self.anchor_norm_x, self.anchor_norm_y, ts, arrival_ts)
            self.filter_2d.snap_to(self.anchor_norm_x, self.anchor_norm_y, ts)
            self.last_norm_x = self.anchor_norm_x
            self.last_norm_y = self.anchor_norm_y
            self.has_sample = True
            return self.anchor_norm_x, self.anchor_norm_y

        if self.anchor_locked:
            # Just released anchor lock: re-sync filter cleanly at current anchor to avoid jump
            self.anchor_locked = False

        # Apply pre-pinch approach damping if active (reduces micro-drift while still allowing pan)
        if damping_factor > 0.0 and self.has_sample:
            d = max(0.0, min(0.92, float(damping_factor)))
            nx = self.last_norm_x * d + nx * (1.0 - d)
            ny = self.last_norm_y * d + ny * (1.0 - d)

        # 1. Isotropic normalized 1€ filter
        fx, fy = self.filter_2d.update(nx, ny, timestamp=ts)

        # 2. Smooth micro-tremor deadzone & precision shaping
        if self.has_sample:
            sx, sy = self.velocity_curve.shape_step(self.last_norm_x, self.last_norm_y, fx, fy)
            # Adaptive EMA damper for residual micro-jitter (especially vertical Y oscillation)
            # Ramps smoothly to 1.0 on deliberate sweeps so fast movement stays crisp.
            step_dx = sx - self.last_norm_x
            step_dy = sy - self.last_norm_y
            step_dist = math.hypot(step_dx, step_dy)
            if step_dist < 0.018:
                t_blend = max(0.0, min(1.0, step_dist / 0.018))
                alpha_x = 0.42 + 0.58 * t_blend
                alpha_y = 0.34 + 0.66 * t_blend
                sx = self.last_norm_x + step_dx * alpha_x
                sy = self.last_norm_y + step_dy * alpha_y
        else:
            sx, sy = fx, fy

        # 3. Update constant-velocity Kalman state for high-Hz interpolation
        kx, ky = self.kalman.update(sx, sy, timestamp=ts, arrival_timestamp=arrival_ts)
        self.last_norm_x = max(0.0, min(1.0, kx))
        self.last_norm_y = max(0.0, min(1.0, ky))
        self.has_sample = True
        return self.last_norm_x, self.last_norm_y

    def sample_cursor(self, screen_w, screen_h, timestamp=None):
        """
        Called at 60-144 Hz by the cursor engine thread to produce smooth sub-frame
        monitor coordinates (screen_x, screen_y, is_valid, is_coasting).
        """
        if not self.has_sample:
            return None, None, False, False

        if self.anchor_locked:
            sx = self.anchor_norm_x * max(1, screen_w - 1)
            sy = self.anchor_norm_y * max(1, screen_h - 1)
            return sx, sy, True, False

        px, py, is_valid, is_coasting = self.kalman.predict_at(timestamp=timestamp)
        if not is_valid:
            return None, None, False, False

        sx = px * max(1, screen_w - 1)
        sy = py * max(1, screen_h - 1)
        return sx, sy, True, is_coasting

    def reset(self):
        self.filter_2d.reset()
        self.kalman.reset()
        self.anchor_locked = False
        self.has_sample = False
