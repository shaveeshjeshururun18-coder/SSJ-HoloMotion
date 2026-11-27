# Implementation Plan

## Overview

This task list implements the cursor-hand synchronization lag fix following the bugfix workflow. The fix optimizes OneEuroFilter parameters in `filter.py` to achieve wavelength-precise synchronization with <16ms response time while maintaining rock-solid jitter suppression. The workflow follows the exploratory bug condition methodology: write tests BEFORE the fix to understand and measure the bug, then verify the fix resolves the issue without breaking existing functionality.

## Task Dependency Graph

```mermaid
graph TD
    A[1. Bug Condition Exploration Test] --> C[3. Fix Implementation]
    B[2. Preservation Property Tests] --> C
    C --> D[3.4 Verify Bug Test Passes]
    C --> E[3.5 Verify Preservation Tests Pass]
    D --> F[4. Checkpoint]
    E --> F
```

## Tasks

- [ ] 1. Write bug condition exploration test
  - **Property 1: Bug Condition** - Cursor Lag During Rapid Hand Motion
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate cursor lag >16ms at rapid velocities
  - **Scoped PBT Approach**: Scope the property to hand velocities ≥150 px/s (rapid motion threshold) with synthetic motion sequences
  - Test implementation details from Bug Condition specification in design:
    - Generate synthetic hand motion at velocities 150-800 px/s
    - Measure temporal lag between hand position timestamp and cursor arrival timestamp
    - Assert lag < 16ms for all rapid motion inputs (this assertion will FAIL on unfixed code)
    - Test cases: constant velocity sweep (400 px/s), acceleration ramp (0→600 px/s), sharp L-shape direction change (350 px/s), stop-and-start transition (500 px/s)
  - The test assertions match Expected Behavior Properties from design (wavelength-precise synchronization <16ms)
  - Run test on UNFIXED code with current parameters (min_cutoff=1.1, beta=0.009, d_cutoff=1.0)
  - **EXPECTED OUTCOME**: Test FAILS with measured lag 60-120ms (this is correct - it proves the bug exists)
  - Document counterexamples found:
    - Log cutoff frequency values during rapid motion (expected <5 Hz, insufficient for responsiveness)
    - Log alpha smoothing factors (expected <0.35, indicating excessive smoothing)
    - Capture specific failing scenarios (e.g., "400 px/s sweep shows 87ms lag, cutoff only reached 4.7 Hz")
  - Add instrumentation to `OneEuroFilter.filter()` to log velocity, cutoff, and alpha values
  - Mark task complete when test is written, run, and failure is documented with concrete measurements
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Stationary Jitter Suppression and Low-Speed Smoothness
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for non-buggy inputs (velocity <50 px/s - stationary/micro-adjustment condition):
    - Capture real stationary hand data at screen center for 10 seconds (600 samples at 60 FPS)
    - Measure jitter amplitude (peak-to-peak pixel deviation) with current filter parameters
    - Record cursor stability metrics: mean jitter, 95th percentile jitter, max deviation
    - Test at screen corners to validate coordinate normalization edge cases
    - Capture micro-adjustment smoothness for 5-10px movements at <30 px/s
  - Write property-based tests capturing observed behavior patterns from Preservation Requirements:
    - Property: For all hand positions with velocity <50 px/s, cursor jitter SHALL remain ≤2 pixels peak-to-peak
    - Property: For all stationary positions across screen space (including corners/edges), jitter suppression quality SHALL match baseline
    - Property: During micro-adjustments (5-20px at <30 px/s), cursor motion SHALL be smooth without stepping artifacts
    - Property: During pinch gestures with lock_anchor engaged, cursor SHALL remain frozen (unchanged behavior)
    - Property: With sensitivity scaling (0.5x-3.0x), jitter SHALL scale proportionally but smoothing quality maintained
    - Property: During gesture transitions (IDLE→POINT, POINT→PINCH_INDEX), filter reset SHALL prevent coordinate jumps
  - Property-based testing generates many test cases for stronger guarantees across input domain
  - Run tests on UNFIXED code with current parameters
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Statistical success criteria:
    - Mean jitter amplitude: record baseline for comparison after fix
    - 95th percentile jitter: record baseline (should be <2px)
    - No frame exhibits >4px deviation (oscillation detection)
  - Mark task complete when tests are written, run, and passing on unfixed code with documented baseline metrics
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

- [ ] 3. Fix cursor lag with optimized OneEuroFilter parameters

  - [ ] 3.1 Update PointFilter2D default parameters in filter.py
    - Open `d:\chikkom\AirCommander\filter.py`
    - Locate `PointFilter2D.__init__` method (line ~58)
    - Change default parameter values:
      - `min_cutoff`: 1.0 → 2.2 (doubles base cutoff frequency for improved low/medium speed response)
      - `beta`: 0.005 → 0.035 (increases velocity-to-cutoff scaling by 7x for aggressive adaptation)
      - `d_cutoff`: 1.0 → 1.8 (improves velocity estimation responsiveness by 80%)
    - Update OneEuroFilter instantiation in `__init__` to use new parameter values for both filter_x and filter_y
    - Mathematical validation: At 400 px/s hand velocity, new parameters yield cutoff=16.2 Hz and alpha=0.629 (vs old cutoff=4.7 Hz, alpha=0.309)
    - This achieves 65% lag reduction: 57.7ms → 19.9ms (approaching <16ms target)
    - _Bug_Condition: isBugCondition(input) where input.hand_velocity > 150.0 AND input.filter_cutoff < 3.5 AND input.perceived_lag > 16.0_
    - _Expected_Behavior: For all rapid hand motions (velocity >150 px/s), temporal lag SHALL be <16ms with wavelength-precise synchronization_
    - _Preservation: For all stationary/slow motions (velocity <50 px/s), jitter suppression SHALL remain ≤2px peak-to-peak matching original behavior_
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

  - [ ] 3.2 Remove parameter override in air_commander.py
    - Open `d:\chikkom\AirCommander\air_commander.py`
    - Locate line ~68 where PointFilter2D is instantiated: `self.filter_2d = PointFilter2D(min_cutoff=1.1, beta=0.009, d_cutoff=1.0)`
    - Replace with: `self.filter_2d = PointFilter2D()` to use new optimized defaults from filter.py
    - This allows the centralized parameter definitions to take effect
    - Alternatively, update to: `self.filter_2d = PointFilter2D(min_cutoff=2.2, beta=0.035, d_cutoff=1.8)` for explicit configuration
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ] 3.3 Add debug instrumentation (optional, for verification)
    - In `OneEuroFilter.filter()` method, add logging after cutoff calculation:
      ```python
      # Debug logging for verification (remove after testing)
      if abs(dx_hat) > 150.0:  # Log only during rapid motion
          print(f"[FILTER] velocity={abs(dx_hat):.1f} px/s, cutoff={cutoff:.2f} Hz, alpha={a:.3f}")
      ```
    - This allows real-time observation of filter behavior during manual testing
    - Remove or comment out after verification to avoid log spam
    - _Requirements: 2.4_

  - [ ] 3.4 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Wavelength-Precise Cursor Synchronization
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior (<16ms lag at rapid velocities)
    - Run test on FIXED code with new parameters (min_cutoff=2.2, beta=0.035, d_cutoff=1.8)
    - **EXPECTED OUTCOME**: Test PASSES with measured lag <16ms at all velocities 150-800 px/s
    - Verify specific improvements:
      - Constant velocity sweep (400 px/s): lag reduced from ~87ms to <16ms
      - Acceleration ramp (0→600 px/s): no initial lag, instant response from first frame
      - Sharp L-shape direction change: corner radius <10px (vs previous 50-80px)
      - Stop-and-start transition: instant response without ramp-up delay
    - Verify cutoff frequency reaches 12-20 Hz during rapid motion (vs previous <5 Hz)
    - Verify alpha values >0.55 during rapid motion (vs previous <0.35)
    - When this test passes, it confirms the expected behavior is satisfied
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ] 3.5 Verify preservation tests still pass
    - **Property 2: Preservation** - Stationary Jitter Suppression
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from task 2 on FIXED code
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions in jitter suppression)
    - Verify statistical preservation criteria:
      - Mean jitter amplitude (fixed) ≤ Mean jitter amplitude (baseline) + 0.2px
      - 95th percentile jitter (fixed) ≤ 95th percentile jitter (baseline) + 0.5px
      - No frame exhibits >4px deviation (no oscillation introduced)
    - Verify all preservation scenarios:
      - Stationary center position: jitter <2px (maintained)
      - Stationary corner positions: edge case handling unchanged
      - Micro-adjustments (5-10px): smooth motion maintained
      - Click operation with lock_anchor: cursor freeze functioning identically
      - Sensitivity scaling: jitter scaling proportional, quality maintained
      - Gesture transitions: no coordinate jumps after filter reset
    - Confirm all tests still pass after fix (no regressions)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

- [ ] 4. Checkpoint - Ensure all tests pass
  - Run complete test suite (bug condition + preservation tests)
  - Verify bug condition test now PASSES (lag <16ms achieved)
  - Verify preservation tests still PASS (jitter suppression maintained)
  - Perform manual integration testing with `air_commander.py`:
    - Launch application and test cursor steering with real hand tracking
    - Subjectively assess perceived lag reduction (should feel "instant" and "locked" to hand)
    - Verify jitter suppression quality during stationary hand (should be rock-solid)
    - Test all gestures: POINT, PINCH_INDEX, DRAG, FIST_DRAG, PEACE_SCROLL, SHAKA_VOLUME
    - Verify no regressions in click precision, gesture transitions, or sensitivity controls
  - If any test fails or regression is detected, ask the user for guidance before proceeding
  - Document final performance metrics:
    - Measured lag at 400 px/s: [X] ms (target: <16ms)
    - Measured jitter at stationary: [X] px peak-to-peak (target: ≤2px)
    - Cutoff frequency at 400 px/s: [X] Hz (target: >12 Hz)
    - Alpha value at 400 px/s: [X] (target: >0.55)
  - _Requirements: All requirements validated_
