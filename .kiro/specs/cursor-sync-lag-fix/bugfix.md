# Bugfix Requirements Document

## Introduction

SSJ HoloMotion experiences cursor lag during hand movements, creating a noticeable delay between physical hand position and on-screen cursor response. This synchronization issue degrades the user experience and prevents the system from achieving its design goal of "wavelength-precise" tracking with zero perceptible lag. The bug manifests during all cursor-controlled gestures (POINT, PINCH_INDEX, DRAG, FIST_DRAG) and affects the core hand-tracking to cursor mapping pipeline.

The root cause involves the interaction between three filtering/processing stages:
1. **OneEuroFilter (1€ Filter)** - Adaptive low-pass filter that smooths cursor jitter but introduces latency
2. **PointFilter2D** - 2D wrapper applying 1€ filtering to both X and Y coordinates
3. **VelocityCurve** - Acceleration curve for speed-based scaling (currently unused in cursor path)

Current filter parameters (`min_cutoff=1.1, beta=0.009, d_cutoff=1.0`) prioritize jitter suppression over responsiveness, causing the cursor to lag behind rapid hand movements.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN the user moves their hand rapidly in any direction THEN the cursor lags noticeably behind the hand position with visible delay (estimated 80-150ms perceived latency)

1.2 WHEN the user performs quick directional changes during cursor steering gestures THEN the cursor overshoots or trails the intended path creating imprecise targeting

1.3 WHEN the user transitions from stationary hand position to rapid movement THEN the cursor exhibits slow initial response before catching up (velocity ramp-up lag)

1.4 WHEN the OneEuroFilter processes coordinates with current parameters (min_cutoff=1.1, beta=0.009) THEN the adaptive cutoff frequency updates too slowly for fast hand motions causing temporal lag

1.5 WHEN filtering is applied to normalized screen coordinates before final cursor injection THEN the multi-stage processing pipeline accumulates latency through sequential transformations

### Expected Behavior (Correct)

2.1 WHEN the user moves their hand rapidly in any direction THEN the cursor SHALL move in exact synchronization with hand movements with zero perceptible lag (<16ms response time for 60 FPS perception)

2.2 WHEN the user performs quick directional changes during cursor steering gestures THEN the cursor SHALL follow the intended path precisely without overshoot or trailing

2.3 WHEN the user transitions from stationary hand position to rapid movement THEN the cursor SHALL respond instantaneously without velocity ramp-up delay

2.4 WHEN the OneEuroFilter processes coordinates with optimized parameters THEN the adaptive cutoff frequency SHALL track hand velocity in real-time balancing jitter reduction at low speeds with instant response at high speeds

2.5 WHEN filtering is applied to hand coordinates THEN the processing pipeline SHALL minimize accumulated latency through optimized parameter tuning and reduced transformation stages

### Unchanged Behavior (Regression Prevention)

3.1 WHEN the user holds their hand stationary in cursor control gestures THEN the system SHALL CONTINUE TO suppress micro-jitter and finger tremor with rock-solid cursor stability

3.2 WHEN the user performs pinch gestures (thumb-index or thumb-middle) THEN the system SHALL CONTINUE TO execute click actions without cursor drift during the pinch motion

3.3 WHEN the user transitions between different gesture types THEN the system SHALL CONTINUE TO reset filters appropriately preventing coordinate jumps or artifacts

3.4 WHEN the cursor is anchored during click operations (lock_anchor) THEN the system SHALL CONTINUE TO freeze cursor updates for the specified duration (60ms) preventing pinch jitter

3.5 WHEN the user adjusts sensitivity via keyboard controls (+/-) THEN the system SHALL CONTINUE TO scale cursor movement range proportionally without affecting base responsiveness

3.6 WHEN the user operates outside the interaction zone margins THEN the system SHALL CONTINUE TO normalize coordinates correctly to screen bounds

3.7 WHEN gestures like PEACE_SCROLL, SHAKA_VOLUME, FIST_DRAG execute actions THEN the system SHALL CONTINUE TO function without interference from cursor tracking changes

3.8 WHEN the application runs at varying frame rates (30-60 FPS) THEN the system SHALL CONTINUE TO maintain consistent cursor behavior through timestamp-based filtering
