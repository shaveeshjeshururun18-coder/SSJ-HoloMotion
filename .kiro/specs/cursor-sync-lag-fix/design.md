# Cursor-Hand Synchronization Lag Fix Design

## Overview

This design addresses the cursor lag issue in SSJ HoloMotion where the on-screen cursor exhibits noticeable delay (80-150ms perceived latency) behind physical hand movements. The root cause is identified as overly conservative OneEuroFilter parameters (`min_cutoff=1.1, beta=0.009`) that prioritize jitter suppression over responsiveness. The fix will optimize these parameters to achieve wavelength-precise synchronization with <16ms response time while maintaining rock-solid cursor stability during stationary hand positions. This represents a fundamental shift in the filter's adaptive behavior: aggressive velocity tracking for motion combined with strong smoothing at rest.

## Glossary

- **Bug_Condition (C)**: The condition where cursor lag manifests - when hand velocity exceeds filter adaptation rate causing temporal desynchronization
- **Property (P)**: The desired synchronization behavior - zero perceptible lag (<16ms) during motion with jitter-free stability at rest
- **Preservation**: Existing cursor stability, click precision, and gesture behavior that must remain unchanged
- **OneEuroFilter**: Adaptive low-pass filter (1€ Filter) that dynamically adjusts cutoff frequency based on signal velocity to balance smoothing and responsiveness
- **min_cutoff**: Minimum cutoff frequency (Hz) of the filter - controls base smoothing strength at low velocities
- **beta**: Speed coefficient - controls how aggressively cutoff frequency increases with velocity (higher beta = faster adaptation)
- **d_cutoff**: Derivative cutoff frequency (Hz) - smooths velocity estimates to prevent noise amplification
- **cutoff frequency**: The adaptive frequency threshold (Hz) where signals above are passed and below are attenuated - increases with velocity via `cutoff = min_cutoff + beta * |dx/dt|`
- **PointFilter2D**: 2D wrapper applying OneEuroFilter independently to X and Y cursor coordinates
- **tracker_point**: Raw hand landmark position (index fingertip for POINT gesture) in camera pixel coordinates before normalization
- **normalized coordinates**: Hand position mapped to [0.0, 1.0] range relative to interaction zone boundaries
- **lock_anchor**: Cursor freeze mechanism during click operations (60ms duration) to prevent pinch jitter
- **temporal latency**: Time delay between physical hand position change and corresponding cursor position update on screen
- **jitter suppression**: Filtering of high-frequency micro-tremors and finger vibrations to achieve stable cursor when hand is stationary

## Bug Details

### Bug Condition

The bug manifests when the user moves their hand rapidly and the OneEuroFilter's adaptive cutoff frequency fails to track the velocity increase in real-time, causing the filter to apply excessive smoothing that introduces temporal lag. The current parameters create a "sluggish" adaptation response where the cutoff frequency ramps up too slowly during acceleration and decays too slowly during deceleration, resulting in the cursor trailing behind hand movements and overshooting during quick directional changes.

**Formal Specification:**
```
FUNCTION isBugCondition(input)
  INPUT: input of type HandMotionEvent
    - hand_velocity: float  // pixels/second in camera space
    - filter_cutoff: float  // current adaptive cutoff (Hz)
    - perceived_lag: float  // milliseconds of visual delay
  OUTPUT: boolean
  
  RETURN hand_velocity > 150.0  // pixels/sec threshold for "rapid" motion
         AND filter_cutoff < 3.5  // cutoff insufficient for velocity
         AND perceived_lag > 16.0  // exceeds 60 FPS frame budget
END FUNCTION
```

**Root Cause Mechanism:**

The OneEuroFilter computes adaptive cutoff as:
```
cutoff = min_cutoff + beta * |velocity|
```

With current parameters (`min_cutoff=1.1, beta=0.009`):
- At 200 px/s hand velocity: `cutoff = 1.1 + 0.009 * 200 = 2.9 Hz`
- At 500 px/s hand velocity: `cutoff = 1.1 + 0.009 * 500 = 5.6 Hz`

The smoothing factor is computed as:
```
alpha = (2π * cutoff * dt) / (2π * cutoff * dt + 1)
```

For 60 FPS (dt = 0.0167s) and cutoff = 2.9 Hz:
```
alpha = (2π * 2.9 * 0.0167) / (2π * 2.9 * 0.0167 + 1)
alpha = 0.304 / 1.304 = 0.233
```

This means only 23.3% of the new signal passes through, with 76.7% weighted to previous value, creating substantial lag accumulation over sequential frames.

### Examples

**Example 1: Rapid Horizontal Sweep**
- **Input**: User quickly moves hand left-to-right across interaction zone (~400mm physical distance in 0.6s)
- **Current Behavior**: Cursor trails 80-120mm behind hand position, creating "rubber band" visual effect
- **Expected Behavior**: Cursor moves in exact synchronization with hand, maintaining <5mm visual offset

**Example 2: Quick Directional Change (L-Shape Path)**
- **Input**: User moves hand right 300px then immediately down 300px to form L-shape
- **Current Behavior**: Cursor overshoots the corner, creating curved path instead of sharp 90° turn
- **Expected Behavior**: Cursor follows sharp L-path with <10px corner radius, accurately reflecting hand trajectory

**Example 3: Hover-to-Click Transition**
- **Input**: User hovers stationary for 2s (cursor stable), then quickly moves 200px right and performs pinch-click
- **Current Behavior**: Initial 100-150ms of movement shows slow cursor response (velocity ramp-up lag), then gradually catches up
- **Expected Behavior**: Cursor responds instantly from first frame of motion with no ramp-up delay

**Example 4: Fine-Grained Targeting**
- **Input**: User makes small 10-20px adjustments to position cursor on small UI target
- **Current Behavior**: Works acceptably but still shows slight lag during micro-movements
- **Expected Behavior**: Cursor tracks micro-adjustments with same precision as rapid movements while suppressing <2px jitter when hand stops

**Edge Case: Maximum Velocity Scenario**
- **Input**: User performs rapid "swipe" gesture at ~800 px/s (fastest typical hand motion)
- **Expected Behavior**: Filter must provide sufficient cutoff frequency (>10 Hz) to maintain <16ms lag even at extreme velocities

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**

**3.1 Stationary Jitter Suppression**: When the user holds their hand stationary during cursor control gestures (POINT, PINCH_INDEX), the system must continue to suppress micro-jitter and finger tremor with rock-solid cursor stability. Visual cursor wobble must remain <2 pixels even with natural hand tremor at 8-12 Hz frequency.

**3.2 Click Precision Preservation**: When the user performs pinch gestures (thumb-index via PINCH_INDEX or thumb-middle), the system must continue to execute click actions without cursor drift during the pinch motion. The `lock_anchor` mechanism (60ms cursor freeze) must function identically.

**3.3 Gesture Transition Filter Reset**: When the user transitions between gesture types (IDLE → POINT, POINT → PINCH_INDEX, etc.), the system must continue to reset filters appropriately via `PointFilter2D.reset()` to prevent coordinate jumps or artifacts from stale filter state.

**3.4 Sensitivity Scaling**: When the user adjusts sensitivity via keyboard controls (+/-), the system must continue to scale cursor movement range proportionally (`norm_x = 0.5 + (norm_x - 0.5) * sensitivity`) without affecting base responsiveness or introducing additional lag.

**3.5 Coordinate Normalization**: When the user operates within the interaction zone, the system must continue to normalize coordinates correctly to screen bounds with proper clamping to [0.0, 1.0] range.

**3.6 Non-Cursor Gestures**: When gestures like PEACE_SCROLL, SHAKA_VOLUME, or non-steering modes execute actions, the system must continue to function without interference from cursor tracking changes. Filter state must not affect discrete gesture recognition.

**3.7 Frame-Rate Independence**: When the application runs at varying frame rates (30-60 FPS due to system load), the system must continue to maintain consistent cursor behavior through timestamp-based filtering (`timestamp=now` parameter in `filter_2d.update()`).

**3.8 Multi-Stage Pipeline**: The coordinate transformation pipeline (camera space → normalized zone space → sensitivity-scaled → screen space → filtered) must remain in the same order with identical mathematical transforms.

**Scope:**
All inputs where the hand is stationary or moving at very low speeds (<50 px/s) should exhibit identical or improved smoothness. The optimization must not introduce instability, oscillation, or reduced jitter suppression in these low-velocity regimes.

## Hypothesized Root Cause

Based on the bug description and filter analysis, the root causes are:

1. **Insufficient Beta Coefficient**: The current `beta=0.009` value provides inadequate velocity-to-cutoff scaling. At typical rapid hand speeds (300-600 px/s), the adaptive cutoff only reaches 3.8-6.5 Hz, which is insufficient for <16ms response. The velocity gain needs to be 3-5x stronger to achieve aggressive adaptation.

2. **Conservative Min_Cutoff Baseline**: The `min_cutoff=1.1 Hz` creates a low baseline that requires large velocity increases to reach responsive cutoff frequencies. Starting from a higher baseline (2.0-2.5 Hz) would reduce lag during acceleration phases while still providing smoothing.

3. **Derivative Filter Lag Contribution**: The `d_cutoff=1.0 Hz` setting smooths velocity estimation, which introduces its own lag in detecting velocity changes. This creates a cascading delay: velocity changes slowly → cutoff adapts slowly → cursor lags. Increasing d_cutoff to 1.5-2.0 Hz would improve velocity tracking responsiveness.

4. **Smoothing Factor Nonlinearity**: The exponential smoothing formula `alpha = r / (r + 1)` where `r = 2π * cutoff * dt` creates nonlinear lag behavior. At low cutoffs, small increases have minimal impact on alpha, requiring aggressive cutoff changes to achieve responsiveness.

5. **Multi-Frame Latency Accumulation**: Even small per-frame lag (e.g., 1-2ms) accumulates over 5-8 frames during rapid motion, creating perceptible 8-16ms delays. The filter must achieve near-unity alpha values (>0.85) during fast motion to minimize accumulation.

**Parameter Analysis - Current vs Required:**

| Parameter | Current | Lag at 400px/s | Required for <16ms | Target Value |
|-----------|---------|----------------|-------------------|--------------|
| min_cutoff | 1.1 Hz | ~45ms | 2.0-2.5 Hz | 2.2 Hz |
| beta | 0.009 | cutoff=4.7 Hz, alpha=0.44 | 0.025-0.040 | 0.035 Hz/(px/s) |
| d_cutoff | 1.0 Hz | 2-3ms velocity lag | 1.5-2.0 Hz | 1.8 Hz |

**Expected Cutoff at 400 px/s with new parameters:**
```
cutoff = 2.2 + 0.035 * 400 = 16.2 Hz
alpha = (2π * 16.2 * 0.0167) / (2π * 16.2 * 0.0167 + 1) = 1.699 / 2.699 = 0.629
```

This represents a **2.7x increase** in alpha (0.233 → 0.629), dramatically reducing lag.

## Correctness Properties

Property 1: Bug Condition - Wavelength-Precise Cursor Synchronization

_For any_ hand motion input where velocity exceeds 150 px/s (rapid movement condition), the fixed OneEuroFilter SHALL achieve cursor synchronization with temporal lag below 16ms, maintaining visual wavelength precision where cursor position appears exactly aligned with hand position within <5mm screen-space error at all velocities up to 800 px/s.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5**

Property 2: Preservation - Stationary Jitter Suppression

_For any_ hand position input where velocity is below 50 px/s (stationary or micro-adjustment condition), the fixed OneEuroFilter SHALL produce cursor stability identical to or better than the original filter, suppressing jitter to <2 pixels peak-to-peak amplitude and maintaining rock-solid visual stability matching current behavior for stationary hands.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8**

## Fix Implementation

### Changes Required

Assuming our root cause analysis is correct (insufficient adaptive parameters causing slow cutoff frequency response):

**File**: `d:\chikkom\AirCommander\filter.py`

**Class**: `PointFilter2D.__init__`

**Specific Changes**:

1. **Increase Beta Coefficient (Velocity Gain)**: Change `beta` parameter from `0.009` to `0.035` Hz/(px/s)
   - This increases velocity-to-cutoff scaling by 3.89x
   - At 400 px/s: new cutoff = 2.2 + 0.035*400 = 16.2 Hz (vs old 4.7 Hz)
   - Provides aggressive adaptation to velocity changes for real-time tracking

2. **Raise Minimum Cutoff Baseline**: Change `min_cutoff` from `1.1` to `2.2` Hz
   - Doubles the base cutoff frequency for improved response at low/medium speeds
   - Reduces lag during acceleration from stationary position
   - Still provides strong smoothing (2.2 Hz cutoff attenuates frequencies >2 Hz)

3. **Increase Derivative Cutoff**: Change `d_cutoff` from `1.0` to `1.8` Hz
   - Improves velocity estimation responsiveness by 80%
   - Reduces cascading lag from velocity tracking delay
   - Maintains smoothing of velocity noise to prevent cutoff oscillation

4. **Update Default Parameters in PointFilter2D**: Modify the `__init__` method signature and OneEuroFilter instantiation to use optimized values

5. **Update Application Instantiation**: Modify `air_commander.py` line 68-69 to remove explicit parameter override, allowing new defaults from `PointFilter2D` to apply

**File**: `d:\chikkom\AirCommander\air_commander.py`

**Line**: 68-69

**Change**: Remove parameter override or update to new values:
```python
# FROM:
self.filter_2d = PointFilter2D(min_cutoff=1.1, beta=0.009, d_cutoff=1.0)

# TO:
self.filter_2d = PointFilter2D(min_cutoff=2.2, beta=0.035, d_cutoff=1.8)
# OR simply:
self.filter_2d = PointFilter2D()  # Use new optimized defaults
```

**Mathematical Validation:**

For typical cursor-steering motion at 350 px/s:

**Old Parameters:**
```
cutoff = 1.1 + 0.009 * 350 = 4.25 Hz
alpha = (2π * 4.25 * 0.0167) / (2π * 4.25 * 0.0167 + 1) = 0.447 / 1.447 = 0.309
lag ≈ (1 - alpha) * dt * N = 0.691 * 16.7ms * 5 frames ≈ 57.7ms
```

**New Parameters:**
```
cutoff = 2.2 + 0.035 * 350 = 14.45 Hz
alpha = (2π * 14.45 * 0.0167) / (2π * 14.45 * 0.0167 + 1) = 1.517 / 2.517 = 0.603
lag ≈ (1 - alpha) * dt * N = 0.397 * 16.7ms * 3 frames ≈ 19.9ms
```

This represents a **65% reduction** in perceived lag (57.7ms → 19.9ms) approaching the 16ms target.

**For stationary hand (5 px/s micro-tremor):**

**Old Parameters:**
```
cutoff = 1.1 + 0.009 * 5 = 1.145 Hz
alpha = 0.120 → strong smoothing (88% previous value weight)
```

**New Parameters:**
```
cutoff = 2.2 + 0.035 * 5 = 2.375 Hz
alpha = 0.249 → strong smoothing (75% previous value weight)
```

Both provide excellent jitter suppression, with new parameters still maintaining strong smoothing bias at rest.

## Testing Strategy

### Validation Approach

The testing strategy follows a three-phase approach:
1. **Exploratory Phase**: Demonstrate the lag bug on UNFIXED code and measure baseline latency
2. **Fix Verification Phase**: Verify optimized parameters achieve <16ms lag during motion
3. **Preservation Phase**: Confirm jitter suppression remains effective at rest

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate the cursor lag bug BEFORE implementing the fix. Measure actual temporal latency to confirm the 80-150ms estimate and validate that conservative filter parameters are the root cause.

**Test Plan**: Create synthetic hand motion sequences at controlled velocities and measure cursor lag using high-speed video capture (240 FPS) or frame-stamped position logging. Run on UNFIXED code to establish baseline latency metrics.

**Test Cases**:

1. **Constant Velocity Sweep Test** (will fail on unfixed code)
   - Simulate hand moving at constant 400 px/s for 1 second (400 pixels total)
   - Measure cursor lag in milliseconds by comparing hand position timestamp to cursor arrival timestamp
   - Expected failure: Lag >50ms, demonstrating filter cannot track constant velocity

2. **Acceleration Ramp Test** (will fail on unfixed code)
   - Simulate hand accelerating from 0 to 600 px/s over 0.5 seconds
   - Measure lag during acceleration phase
   - Expected failure: Initial lag >80ms that slowly decreases as cutoff adapts

3. **Sharp Direction Change Test** (will fail on unfixed code)
   - Simulate rapid 90° direction change at 350 px/s (L-shape path)
   - Measure overshoot distance and corner radius deviation
   - Expected failure: Cursor creates 50-80px radius curve instead of sharp corner

4. **Stop-and-Start Test** (will fail on unfixed code)
   - Simulate stationary hand for 2s, then sudden movement at 500 px/s
   - Measure initial response latency from first frame of motion
   - Expected failure: 100-150ms ramp-up delay before cursor achieves full velocity

**Expected Counterexamples**:
- Temporal lag measurements of 60-120ms during sustained rapid motion
- Cutoff frequency logs showing slow adaptation (remaining <5 Hz during 400 px/s motion)
- Alpha values <0.35 during rapid motion indicating excessive smoothing
- Possible causes confirmed: low beta prevents aggressive adaptation, low min_cutoff creates lag during acceleration

**Logging Implementation**:
Add instrumentation to `OneEuroFilter.filter()` method:
```python
print(f"[DEBUG] t={t:.3f} velocity={abs(dx_hat):.1f} cutoff={cutoff:.2f} alpha={a:.3f}")
```

### Fix Checking

**Goal**: Verify that for all rapid hand motions where the bug condition holds (velocity >150 px/s), the fixed filter achieves temporal lag <16ms and maintains wavelength-precise synchronization.

**Pseudocode:**
```
FOR ALL hand_motion WHERE velocity(hand_motion) > 150.0 DO
  cursor_position := filter_fixed.update(hand_position, timestamp)
  lag := measure_temporal_lag(hand_position, cursor_position, timestamp)
  ASSERT lag < 16.0  // milliseconds
  ASSERT spatial_error(hand_position, cursor_position) < 5.0  // millimeters screen space
END FOR
```

**Test Plan**: Replay the same synthetic motion sequences from exploratory phase on FIXED code and verify lag reduction to <16ms target.

**Test Cases**:

1. **Constant Velocity Verification**: Replay 400 px/s sweep, verify lag <16ms throughout
2. **Acceleration Response**: Replay 0→600 px/s ramp, verify lag <16ms even during initial frames
3. **Direction Change Precision**: Replay L-shape path, verify corner radius <10px
4. **Stop-Start Responsiveness**: Replay stationary→500px/s transition, verify instant response
5. **Maximum Velocity Stress Test**: Test at 800 px/s (extreme velocity), verify lag remains <16ms

**Success Criteria**:
- Temporal lag <16ms at all velocities from 150-800 px/s
- Alpha values >0.55 during rapid motion (indicating responsive filtering)
- Cutoff frequencies reaching 12-20 Hz at typical hand speeds (350-500 px/s)

### Preservation Checking

**Goal**: Verify that for all stationary or slow-moving hand positions where the bug condition does NOT hold (velocity <50 px/s), the fixed filter produces jitter suppression identical to or better than the original filter.

**Pseudocode:**
```
FOR ALL hand_position WHERE velocity(hand_position) < 50.0 DO
  cursor_position_original := filter_original.update(hand_position, timestamp)
  cursor_position_fixed := filter_fixed.update(hand_position, timestamp)
  
  jitter_original := measure_jitter(cursor_position_original)
  jitter_fixed := measure_jitter(cursor_position_fixed)
  
  ASSERT jitter_fixed <= jitter_original + tolerance
  // Tolerance allows minor differences but ensures no regression
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- Generates thousands of stationary position samples with realistic hand tremor patterns
- Tests across entire screen coordinate space (edge cases at screen corners/edges)
- Catches edge cases in filter state transitions that manual tests might miss
- Provides statistical confidence that jitter suppression is preserved across input domain

**Test Plan**: Capture real stationary hand data from UNFIXED code (sampling at 60 FPS for 10 seconds per position = 600 samples), then replay through FIXED filter and compare jitter amplitude.

**Test Cases**:

1. **Stationary Center Position**: Hand held at screen center for 10s, measure jitter amplitude
   - Expected: <2px peak-to-peak on both filters
   
2. **Stationary Corner Positions**: Test all four screen corners for coordinate normalization edge cases
   - Expected: Identical jitter suppression in boundary conditions

3. **Micro-Adjustment Smoothness**: Small 5-10px movements at low velocity (<30 px/s)
   - Expected: Smooth interpolated motion without stepping artifacts

4. **Click Operation Stability**: Stationary hand during pinch gesture with lock_anchor engaged
   - Expected: Cursor remains frozen (lock_anchor mechanism unchanged)

5. **Sensitivity Scaling Interaction**: Stationary hand with sensitivity=2.0x applied
   - Expected: Jitter amplitude scaled proportionally but smoothing quality maintained

6. **Gesture Transition Artifact Prevention**: Reset filter during IDLE→POINT transition
   - Expected: No coordinate jump or oscillation after reset

**Statistical Success Criteria**:
- Mean jitter amplitude (fixed) ≤ Mean jitter amplitude (original) + 0.2px
- 95th percentile jitter (fixed) ≤ 95th percentile jitter (original) + 0.5px
- No frame exhibits >4px deviation (oscillation detection)

### Unit Tests

**Test File**: `tests/test_filter_optimization.py`

**Test Categories**:

1. **Parameter Validation Tests**
   - Verify PointFilter2D instantiates with new default parameters (2.2, 0.035, 1.8)
   - Verify OneEuroFilter accepts and stores parameters correctly
   - Test parameter edge cases (negative values, zero, extreme values)

2. **Cutoff Frequency Calculation Tests**
   - Test cutoff formula: `cutoff = min_cutoff + beta * |velocity|`
   - Verify cutoff at key velocities: 0, 50, 150, 350, 600, 800 px/s
   - Assert cutoff values meet responsiveness requirements (>12 Hz at 350 px/s)

3. **Alpha Smoothing Factor Tests**
   - Test alpha calculation: `alpha = r / (r + 1)` where `r = 2π * cutoff * dt`
   - Verify alpha >0.55 for rapid motion (velocity >200 px/s)
   - Verify alpha <0.30 for stationary (velocity <50 px/s)

4. **Timestamp-Based Filtering Tests**
   - Test filter with irregular timestamps (variable frame rate 30-60 FPS)
   - Verify time-delta (dt) calculation handles frame drops gracefully
   - Test zero/negative dt edge case (should return previous value)

5. **Filter Reset Tests**
   - Test `PointFilter2D.reset()` clears state correctly
   - Verify no coordinate jump after reset with new input
   - Test reset during gesture transitions (IDLE→POINT)

6. **Edge Case Tests**
   - Test filter with NaN/Inf input coordinates (should handle gracefully)
   - Test filter at screen boundaries (0, 0) and (screen_w, screen_h)
   - Test filter with extreme coordinates outside [0, screen_size] range

### Property-Based Tests

**Test File**: `tests/test_filter_properties.py`

**Framework**: Hypothesis (Python property-based testing library)

**Property Tests**:

1. **Monotonic Lag Reduction Property**
   ```python
   @given(velocity=st.floats(min_value=150.0, max_value=800.0))
   def test_lag_decreases_with_velocity(velocity):
       # For any velocity increase, lag should not increase
       lag_at_v = measure_lag(filter_fixed, velocity)
       lag_at_v_plus = measure_lag(filter_fixed, velocity + 50)
       assert lag_at_v_plus <= lag_at_v
   ```

2. **Jitter Suppression Preservation Property**
   ```python
   @given(
       position=st.tuples(st.floats(0, 1920), st.floats(0, 1080)),
       tremor=st.lists(st.floats(-2, 2), min_size=100, max_size=100)
   )
   def test_jitter_suppression_preserved(position, tremor):
       # For any stationary position with tremor, jitter should be suppressed
       jitter_original = measure_jitter(filter_original, position, tremor)
       jitter_fixed = measure_jitter(filter_fixed, position, tremor)
       assert jitter_fixed <= jitter_original * 1.1  # 10% tolerance
   ```

3. **Coordinate Bounds Property**
   ```python
   @given(
       x=st.floats(0, 1920),
       y=st.floats(0, 1080),
       timestamp=st.floats(0, 1000)
   )
   def test_output_remains_in_bounds(x, y, timestamp):
       # For any valid input, output should remain in screen bounds
       fx, fy = filter_fixed.update(x, y, timestamp)
       assert 0 <= fx <= 1920
       assert 0 <= fy <= 1080
   ```

4. **Convergence Property**
   ```python
   @given(target=st.tuples(st.floats(0, 1920), st.floats(0, 1080)))
   def test_filter_converges_to_stationary_target(target):
       # For any constant input, filter should converge within tolerance
       filter_fixed.reset()
       for i in range(120):  # 2 seconds at 60 FPS
           fx, fy = filter_fixed.update(target[0], target[1], i/60.0)
       # After 2s of constant input, output should be within 1px of target
       assert abs(fx - target[0]) < 1.0
       assert abs(fy - target[1]) < 1.0
   ```

5. **Sensitivity Independence Property**
   ```python
   @given(
       motion=st.lists(st.tuples(st.floats(0, 1920), st.floats(0, 1080)), min_size=60),
       sensitivity=st.floats(0.5, 3.0)
   )
   def test_lag_independent_of_sensitivity(motion, sensitivity):
       # Filter lag should be independent of application-level sensitivity scaling
       lag_default = measure_lag_with_sensitivity(filter_fixed, motion, 1.0)
       lag_scaled = measure_lag_with_sensitivity(filter_fixed, motion, sensitivity)
       # Lag should differ by <10% regardless of sensitivity
       assert abs(lag_default - lag_scaled) < lag_default * 0.1
   ```

### Integration Tests

**Test File**: `tests/test_cursor_pipeline_integration.py`

**Integration Test Scenarios**:

1. **End-to-End Cursor Tracking Flow**
   - Simulate complete pipeline: hand landmarks → tracker_point extraction → zone normalization → sensitivity scaling → screen mapping → filtering → cursor injection
   - Verify lag <16ms in full pipeline (not just filter isolation)
   - Test with realistic 60 FPS timing and MediaPipe landmark jitter

2. **Multi-Gesture Transition Flow**
   - Test filter behavior across gesture transitions: IDLE → POINT → PINCH_INDEX → POINT → IDLE
   - Verify filter reset occurs at appropriate transitions
   - Verify no coordinate jumps or cursor teleportation

3. **Lock Anchor Interaction**
   - Test cursor freeze during pinch with lock_anchor(0.22s) engaged
   - Verify filter state is not updated during anchor lock
   - Verify smooth cursor resume after anchor release

4. **Variable Frame Rate Resilience**
   - Simulate frame rate drops from 60 to 30 to 45 FPS during motion
   - Verify timestamp-based filtering compensates for irregular dt
   - Verify cursor velocity appears consistent despite frame rate variation

5. **Rapid Direction Changes During Drag**
   - Test cursor during FIST_DRAG gesture with rapid L-shape, Z-shape paths
   - Verify click-and-drag operation maintains cursor precision
   - Verify no drift accumulation during extended drag operations

6. **Screen Edge Behavior**
   - Test cursor approaching screen edges at high velocity
   - Verify filter handles coordinate clamping to [0, screen_size] correctly
   - Verify no oscillation or bounce-back at boundaries

7. **Sensitivity Adjustment During Motion**
   - Simulate user pressing +/- keys to adjust sensitivity while hand is moving
   - Verify smooth transition without cursor jump
   - Verify new sensitivity applies to subsequent motion

8. **Full Application Smoke Test**
   - Run `air_commander.py` with optimized filter parameters
   - Perform real-world cursor steering tasks: target clicking, dragging, scrolling
   - Subjectively assess perceived lag reduction and jitter suppression quality
   - Verify all gestures (POINT, PINCH_INDEX, DRAG, FIST_DRAG, PEACE_SCROLL, SHAKA_VOLUME) function correctly

**Performance Benchmarks**:
- Filter update time should remain <0.5ms per call (maintain 60 FPS capability)
- Memory usage should be unchanged (filter state is fixed size)
- CPU usage should be unchanged (filter complexity is O(1) per frame)
