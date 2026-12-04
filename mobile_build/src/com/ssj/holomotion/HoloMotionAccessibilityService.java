package com.ssj.holomotion;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.content.Context;
import android.graphics.Color;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.view.accessibility.AccessibilityEvent;

/**
 * SSJ HoloMotion System Touch & Floating Air Cursor Service.
 * Dispatches real Android touch gestures (tap, scroll up, scroll down, back, home, recents)
 * across any mobile app and renders a lightweight system-level floating cursor overlay.
 */
public class HoloMotionAccessibilityService extends AccessibilityService {
    private static volatile HoloMotionAccessibilityService instance;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private WindowManager windowManager;
    private View cursorOverlayView;
    private WindowManager.LayoutParams cursorParams;
    private boolean cursorAdded = false;

    public static boolean isRunning() {
        return instance != null;
    }

    public static HoloMotionAccessibilityService getInstance() {
        return instance;
    }

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        instance = this;
        windowManager = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        // Gesture-only service; no screen content scraping required.
    }

    @Override
    public void onInterrupt() {
        hideOverlayCursor();
    }

    @Override
    public void onDestroy() {
        hideOverlayCursor();
        instance = null;
        super.onDestroy();
    }

    private DisplayMetrics getScreenMetrics() {
        DisplayMetrics metrics = new DisplayMetrics();
        if (windowManager != null) {
            windowManager.getDefaultDisplay().getRealMetrics(metrics);
        } else {
            metrics = getResources().getDisplayMetrics();
        }
        return metrics;
    }

    public void updateOverlayCursor(final boolean visible, final float nx, final float ny, final boolean pinchActive) {
        mainHandler.post(new Runnable() {
            @Override
            public void run() {
                if (!visible) {
                    hideOverlayCursorInternal();
                    return;
                }
                ensureOverlayCursor();
                if (!cursorAdded || cursorParams == null || windowManager == null) return;

                DisplayMetrics dm = getScreenMetrics();
                float clampedX = Math.max(0.02f, Math.min(0.98f, nx));
                float clampedY = Math.max(0.02f, Math.min(0.98f, ny));
                int sizePx = cursorParams.width;
                cursorParams.x = Math.round(clampedX * dm.widthPixels) - (sizePx / 2);
                cursorParams.y = Math.round(clampedY * dm.heightPixels) - (sizePx / 2);

                if (cursorOverlayView != null) {
                    float scale = pinchActive ? 0.78f : 1.0f;
                    cursorOverlayView.setScaleX(scale);
                    cursorOverlayView.setScaleY(scale);
                }
                try {
                    windowManager.updateViewLayout(cursorOverlayView, cursorParams);
                } catch (Exception ignored) {
                }
            }
        });
    }

    private void ensureOverlayCursor() {
        if (cursorAdded || windowManager == null) return;
        try {
            float density = getResources().getDisplayMetrics().density;
            int sizePx = Math.round(30 * density);

            View dot = new View(this);
            GradientDrawable bg = new GradientDrawable();
            bg.setShape(GradientDrawable.OVAL);
            bg.setColor(Color.argb(66, 79, 70, 229));
            bg.setStroke(Math.round(2.5f * density), Color.parseColor("#0EA5E9"));
            dot.setBackground(bg);

            int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP_MR1
                    ? WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY
                    : WindowManager.LayoutParams.TYPE_PHONE;

            WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                    sizePx,
                    sizePx,
                    overlayType,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                            | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                            | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                            | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
                    PixelFormat.TRANSLUCENT
            );
            params.gravity = Gravity.TOP | Gravity.START;
            params.x = 200;
            params.y = 400;

            windowManager.addView(dot, params);
            cursorOverlayView = dot;
            cursorParams = params;
            cursorAdded = true;
        } catch (Exception ignored) {
            cursorAdded = false;
        }
    }

    public void hideOverlayCursor() {
        mainHandler.post(new Runnable() {
            @Override
            public void run() {
                hideOverlayCursorInternal();
            }
        });
    }

    private void hideOverlayCursorInternal() {
        if (cursorAdded && windowManager != null && cursorOverlayView != null) {
            try {
                windowManager.removeView(cursorOverlayView);
            } catch (Exception ignored) {
            }
        }
        cursorOverlayView = null;
        cursorParams = null;
        cursorAdded = false;
    }

    public boolean dispatchAirTap(float nx, float ny) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N) return false;
        DisplayMetrics dm = getScreenMetrics();
        float x = Math.max(4f, Math.min(dm.widthPixels - 4f, nx * dm.widthPixels));
        float y = Math.max(4f, Math.min(dm.heightPixels - 4f, ny * dm.heightPixels));

        Path path = new Path();
        path.moveTo(x, y);
        GestureDescription.StrokeDescription stroke = new GestureDescription.StrokeDescription(path, 0, 48);
        GestureDescription gesture = new GestureDescription.Builder().addStroke(stroke).build();
        return dispatchGesture(gesture, null, null);
    }

    public boolean dispatchAirScroll(boolean scrollUp) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N) return false;
        DisplayMetrics dm = getScreenMetrics();
        float x = dm.widthPixels * 0.5f;
        float startY = scrollUp ? dm.heightPixels * 0.30f : dm.heightPixels * 0.72f;
        float endY = scrollUp ? dm.heightPixels * 0.72f : dm.heightPixels * 0.30f;

        Path path = new Path();
        path.moveTo(x, startY);
        path.lineTo(x, endY);
        GestureDescription.StrokeDescription stroke = new GestureDescription.StrokeDescription(path, 0, 260);
        GestureDescription gesture = new GestureDescription.Builder().addStroke(stroke).build();
        return dispatchGesture(gesture, null, null);
    }

    public boolean performSystemNav(String action) {
        if ("back".equals(action)) return performGlobalAction(GLOBAL_ACTION_BACK);
        if ("home".equals(action)) return performGlobalAction(GLOBAL_ACTION_HOME);
        if ("recents".equals(action)) return performGlobalAction(GLOBAL_ACTION_RECENTS);
        return false;
    }
}
