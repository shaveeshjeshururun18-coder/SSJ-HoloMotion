"""
One Euro Filter and Adaptive Velocity Curves for AirCommander.
Provides jitter-free cursor tracking with zero lag during quick movements.
"""

import math
import time


class OneEuroFilter:
    """
    1€ Filter: Adaptive low-pass filter for human-computer interaction.
    Dynamically balances jitter reduction at low speeds with responsiveness at high speeds.
    """
    def __init__(self, t0=0.0, x0=0.0, dx0=0.0, min_cutoff=1.0, beta=0.007, d_cutoff=1.0):
        self.min_cutoff = float(min_cutoff)
        self.beta = float(beta)
        self.d_cutoff = float(d_cutoff)
        self.x_prev = float(x0)
        self.dx_prev = float(dx0)
        self.t_prev = float(t0)

    def smoothing_factor(self, t_e, cutoff):
        r = 2 * math.pi * cutoff * t_e
        return r / (r + 1.0)

    def exponential_smoothing(self, a, x, x_prev):
        return a * x + (1.0 - a) * x_prev

    def filter(self, t, x):
        t_e = t - self.t_prev
        if t_e <= 0.0:
            return self.x_prev

        # Estimate derivative
        a_d = self.smoothing_factor(t_e, self.d_cutoff)
        dx = (x - self.x_prev) / t_e
        dx_hat = self.exponential_smoothing(a_d, dx, self.dx_prev)

        # Dynamic cutoff frequency
        cutoff = self.min_cutoff + self.beta * abs(dx_hat)
        a = self.smoothing_factor(t_e, cutoff)
        x_hat = self.exponential_smoothing(a, x, self.x_prev)

        self.x_prev = x_hat
        self.dx_prev = dx_hat
        self.t_prev = t
        return x_hat

    def reset(self, t0=0.0, x0=0.0):
        self.x_prev = float(x0)
        self.dx_prev = 0.0
        self.t_prev = float(t0)


class PointFilter2D:
    """
    2D One Euro Filter for screen coordinates (X, Y).
    Provides instant real-time response with zero perceived latency during motion,
    and rock-solid jitter suppression when holding position.
    """
    def __init__(self, min_cutoff=1.0, beta=0.005, d_cutoff=1.0):
        now = time.time()
        self.min_cutoff = float(min_cutoff)
        self.beta = float(beta)
        self.d_cutoff = float(d_cutoff)
        self.filter_x = OneEuroFilter(now, 0.0, min_cutoff=min_cutoff, beta=beta, d_cutoff=d_cutoff)
        self.filter_y = OneEuroFilter(now, 0.0, min_cutoff=min_cutoff, beta=beta, d_cutoff=d_cutoff)
        self.initialized = False
        self.last_x = 0.0
        self.last_y = 0.0
        self.last_time = now

    def update(self, x, y, timestamp=None):
        if timestamp is None:
            timestamp = time.time()
        if not self.initialized:
            self.filter_x.reset(timestamp, x)
            self.filter_y.reset(timestamp, y)
            self.initialized = True
            self.last_x = float(x)
            self.last_y = float(y)
            self.last_time = timestamp
            return float(x), float(y)
        
        fx = self.filter_x.filter(timestamp, x)
        fy = self.filter_y.filter(timestamp, y)
        
        self.last_x = fx
        self.last_y = fy
        self.last_time = timestamp
        return fx, fy

    def reset(self):
        self.initialized = False


class VelocityCurve:
    """
    Non-linear acceleration curve.
    Gives micro-precision at slow hand speeds and rapid screen traversal at fast speeds.
    """
    def __init__(self, sensitivity=1.2, acceleration_exponent=1.35):
        self.sensitivity = sensitivity
        self.acceleration_exponent = acceleration_exponent

    def apply(self, norm_dx, norm_dy):
        speed = math.hypot(norm_dx, norm_dy)
        if speed < 1e-6:
            return 0.0, 0.0
        
        # Deadzone to eliminate residual finger tremor
        deadzone = 0.0012
        if speed < deadzone:
            return 0.0, 0.0
            
        effective_speed = (speed - deadzone) / (1.0 - deadzone)
        # Power curve acceleration
        gain = (effective_speed ** (self.acceleration_exponent - 1.0)) * self.sensitivity
        return norm_dx * gain, norm_dy * gain
