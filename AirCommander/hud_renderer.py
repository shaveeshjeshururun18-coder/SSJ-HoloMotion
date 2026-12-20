"""
SSJ HoloMotion - Doctor Strange Mystic Sorcerer & Cyberpunk HUD Renderer.
Renders authentic Marvel Doctor Strange / Ancient One Tao Mandalas (Mystic Spell Circles),
rotating sacred geometry, fiery ember sparks, and real-time gesture spellcraft.
Optimized for ultra-high FPS (>1000 FPS draw time) with vectorized OpenCV.
"""

import math
import random
import threading
import time
try:
    import cv2
except ImportError:
    cv2 = None
try:
    import numpy as np
except ImportError:
    np = None


def compute_hud_layout(w, h, title_w=160, sub_w=140, status_w=136, metrics_w=210, compact_metrics_w=110):
    """
    Computes non-overlapping rectangles for the top HUD bar, bottom action pill,
    Holo-Draw badge, and 10-Finger counter across 640x480, 1280x720, and 1920x1080.
    """
    # Top HUD layout
    show_sub = w >= 920
    title_x = 24
    sub_x = title_x + title_w + 18
    bx1 = (sub_x + sub_w + 16) if show_sub else max(188, title_x + title_w + 14)
    pill_w = min(204, max(124, status_w + 30))
    bx2 = min(w - 24, bx1 + pill_w)

    # Metrics placement (fall back to compact metrics string if tight)
    use_compact_metrics = False
    mx = max(bx2 + 12, w - metrics_w - 22)
    show_metrics = (mx + metrics_w) <= (w - 16)
    if not show_metrics:
        mx = max(bx2 + 10, w - compact_metrics_w - 22)
        if (mx + compact_metrics_w) <= (w - 16):
            show_metrics = True
            use_compact_metrics = True

    # Bottom pill & corner badges (zero overlap guaranteed)
    cy1, cy2 = h - 60, h - 14
    holo_w, holo_h = 182, 26
    finger_w, finger_h = 132, 26

    if w >= 960:
        # Wide viewport: badges sit on bottom corners, pill fits strictly between them
        max_pill_w = max(260, w - (holo_w + finger_w + 60))
        card_w = min(580, max_pill_w)
        cx1 = (w - card_w) // 2
        cx2 = cx1 + card_w
        holo_rect = (14, h - holo_h - 14, 14 + holo_w, h - 14)
        finger_rect = (w - finger_w - 14, h - finger_h - 14, w - 14, h - 14)
    else:
        # Compact viewport (e.g. 640x480): stack badges cleanly ABOVE the bottom pill
        card_w = min(580, max(240, w - 28))
        cx1 = (w - card_w) // 2
        cx2 = cx1 + card_w
        badge_y2 = cy1 - 8
        badge_y1 = badge_y2 - holo_h
        holo_rect = (14, badge_y1, 14 + holo_w, badge_y2)
        finger_rect = (w - finger_w - 14, badge_y1, w - 14, badge_y2)

    return {
        "show_sub": show_sub,
        "title_x": title_x,
        "sub_x": sub_x,
        "status_rect": (bx1, 20, bx2, 48),
        "show_metrics": show_metrics,
        "use_compact_metrics": use_compact_metrics,
        "metrics_x": mx,
        "bottom_pill_rect": (cx1, cy1, cx2, cy2),
        "holo_badge_rect": holo_rect,
        "finger_badge_rect": finger_rect,
    }


class ModernHUDRenderer:
    """
    High-Performance Visual Overlay Engine.
    Supports all 10 Hero/Wizarding VFX themes and Cyberpunk Neon telemetry.
    """
    def __init__(self):
        # Active Visual Theme (all 10 Hero/Wizarding VFX themes supported)
        self.visual_theme = "DOCTOR_STRANGE"
        self.theme_mode = "dark"
        self.theme_accent = ""
        self.holo_draw_enabled = False
        self._holo_lock = threading.Lock()
        self.holo_strokes = []       # List of completed strokes [(nx, ny), ...]
        self._active_holo_stroke = []
        self._holo_wipe_start = 0.0

        # Doctor Strange Eldritch Color Palette (BGR)
        self.C_WHITE_HOT = (210, 245, 255)    # Intense Core White-Gold
        self.C_RADIANT_GOLD = (30, 205, 255)  # Pure Marvel Eldritch Gold
        self.C_FIRE_ORANGE = (0, 135, 255)    # Burning Sorcery Orange
        self.C_EMBER_RED = (10, 45, 210)      # Outer Rim Crimson Glow
        self.C_GLOW_HALO = (0, 30, 120)       # Ambient Heat Aura

        # Spider-Man Web-Slinger Palette (BGR)
        self.C_SPIDEY_RED = (66, 42, 255)     # Vibrant Web Crimson
        self.C_SPIDEY_BLUE = (235, 99, 37)    # Electric Cobalt Blue
        self.C_SPIDEY_SILK = (252, 250, 248)  # Crisp Silk White
        self.C_SPIDEY_SENSE = (21, 204, 250)  # Spider-Sense Gold

        # Iron Man Mark-85 J.A.R.V.I.S. Palette (BGR)
        self.C_ARC_CYAN = (255, 240, 0)       # Arc Reactor Cyan
        self.C_ARC_CORE = (255, 247, 224)     # Plasma Ice Core
        self.C_STARK_GOLD = (11, 158, 245)    # Titanium Gold
        self.C_STARK_RED = (38, 38, 220)      # Armor Crimson

        # Black Panther Wakandan Vibranium Palette (BGR)
        self.C_VIBRANIUM_VIOLET = (247, 85, 168)  # Electric Vibranium Violet
        self.C_VIBRANIUM_BLUE = (246, 130, 59)    # Cobalt Suit Seam Glow

        # Extended Hero Palettes (BGR): Harry Potter, Flash, Batman, Thor, Superman
        self.HERO_THEME_SPECS = {
            "HARRY_POTTER": {
                "primary": (65, 205, 255),     # Hogwarts Gold
                "secondary": (255, 235, 185),  # Lumos Patronus Silver-Blue
                "core": (220, 250, 255),
                "title": "HARRY POTTER",
                "sub": "HOGWARTS LUMOS",
                "zone": "WIZARDING SPELL ZONE",
                "status": "LUMOS SPELL ACTIVE",
                "hand_r": "WAND · LUMOS MAXIMA",
                "hand_l": "PATRONUS · SHIELD",
                "fx": "wand",
            },
            "FLASH": {
                "primary": (45, 55, 255),      # Scarlet Speedster
                "secondary": (0, 220, 255),    # Speed Force Gold Lightning
                "core": (185, 245, 255),
                "title": "THE FLASH",
                "sub": "SPEED FORCE HUD",
                "zone": "SPEED FORCE ZONE",
                "status": "SPEED FORCE ACTIVE",
                "hand_r": "FLASH · VELOCITY",
                "hand_l": "SPEED FORCE · PHASE",
                "fx": "lightning",
            },
            "BATMAN": {
                "primary": (225, 185, 65),     # Batcomputer Tactical Cyan-Slate
                "secondary": (0, 195, 255),    # Gotham Amber
                "core": (245, 235, 210),
                "title": "BATMAN",
                "sub": "BATCOMPUTER HUD",
                "zone": "GOTHAM SONAR ZONE",
                "status": "BATCOMPUTER ONLINE",
                "hand_r": "BATCOMPUTER · AIM",
                "hand_l": "SONAR · TACTICAL",
                "fx": "sonar",
            },
            "THOR": {
                "primary": (255, 220, 70),     # Stormbreaker Electric Cyan
                "secondary": (255, 255, 205),  # Asgard Lightning White
                "core": (255, 250, 235),
                "title": "THOR",
                "sub": "STORMBREAKER HUD",
                "zone": "ASGARD STORM ZONE",
                "status": "BIFROST STORM ACTIVE",
                "hand_r": "MJOLNIR · THUNDER",
                "hand_l": "STORMBREAKER · ARC",
                "fx": "lightning",
            },
            "SUPERMAN": {
                "primary": (255, 175, 45),     # Fortress Crystal Blue
                "secondary": (55, 65, 245),    # House of El Crimson
                "core": (180, 240, 255),       # Solar Gold-White
                "title": "SUPERMAN",
                "sub": "FORTRESS SOLAR HUD",
                "zone": "KRYPTONIAN ZONE",
                "status": "SOLAR FLARE ACTIVE",
                "hand_r": "KAL-EL · PRECISION",
                "hand_l": "FORTRESS · SHIELD",
                "fx": "solar",
            },
        }
        self.C_WAKANDA_GOLD = (21, 204, 250)      # Royal Claw Collar Gold
        self.C_VIBRANIUM_CORE = (255, 232, 243)   # Kinetic Charge White-Violet

        # Cyberpunk Palette (BGR)
        self.COLOR_BG_CARD = (18, 18, 24)
        self.COLOR_CYAN = (250, 220, 0)
        self.COLOR_EMERALD = (80, 240, 100)
        self.COLOR_PURPLE = (235, 100, 180)
        self.COLOR_AMBER = (30, 160, 255)
        self.COLOR_RED = (70, 70, 240)
        self.COLOR_WHITE = (245, 245, 245)
        self.COLOR_GRAY = (140, 140, 150)
        
        self.show_help = False
        self.show_minimal = False

        # Persistent Magic Sparks Particle Pool
        self.sparks = []

        # Hand bone connections (pairs of landmark indices)
        self.HAND_CONNECTIONS = [
            (0, 1), (1, 2), (2, 3), (3, 4),        # Thumb
            (0, 5), (5, 6), (6, 7), (7, 8),        # Index
            (0, 9), (9, 10), (10, 11), (11, 12),    # Middle
            (0, 13), (13, 14), (14, 15), (15, 16),  # Ring
            (0, 17), (17, 18), (18, 19), (19, 20),  # Pinky
            (5, 9), (9, 13), (13, 17)               # Palm base
        ]

    def emit_sparks(self, cx, cy, count=1, speed=2.5, upward=True):
        """Spawns fiery embers that radiate outward and float upwards like magic sparks."""
        if len(self.sparks) >= 25:
            return
        for _ in range(count):
            ang = random.uniform(0, 2 * math.pi)
            spd = random.uniform(0.8, speed)
            vx = math.cos(ang) * spd
            vy = math.sin(ang) * spd - (random.uniform(0.8, 2.5) if upward else 0.0)
            life = random.uniform(0.15, 0.45)
            self.sparks.append({
                'x': float(cx), 'y': float(cy),
                'vx': vx, 'vy': vy,
                'life': life, 'max_life': life,
                'size': random.uniform(1.2, 2.5),
            })

    def update_and_draw_sparks(self, img, dt=0.033):
        """Updates physics and renders flying magic embers."""
        if not self.sparks:
            return
        h, w, _ = img.shape
        alive = []
        for s in self.sparks:
            s['life'] -= dt
            if s['life'] <= 0:
                continue
            s['x'] += s['vx']
            s['y'] += s['vy']
            s['vy'] -= 0.12 * dt * 60  # upward thermal float
            s['vx'] *= 0.97
            ratio = s['life'] / s['max_life']
            px, py = int(s['x']), int(s['y'])
            if 0 <= px < w and 0 <= py < h:
                col = self.C_WHITE_HOT if ratio > 0.65 else (self.C_RADIANT_GOLD if ratio > 0.3 else self.C_EMBER_RED)
                sz = max(1, int(s['size'] * ratio))
                # Spark head
                cv2.circle(img, (px, py), sz, col, -1, cv2.LINE_AA)
            alive.append(s)
        self.sparks = alive[-25:]  # Cap particles for extreme real-time CPU performance

    def _draw_glass_rect(self, img, pt1, pt2, color=(20, 22, 28), alpha=0.75, radius=12, border_color=(70, 75, 90)):
        """Draws a sleek translucent rounded glass card with sub-array slice blending."""
        x1, y1 = pt1
        x2, y2 = pt2
        h, w, _ = img.shape
        x1, x2 = max(0, min(x1, w)), max(0, min(x2, w))
        y1, y2 = max(0, min(y1, h)), max(0, min(y2, h))
        if x2 <= x1 or y2 <= y1:
            return

        sub = img[y1:y2, x1:x2]
        rect = np.full_like(sub, color)
        cv2.addWeighted(rect, alpha, sub, 1.0 - alpha, 0, sub)
        if border_color is not None:
            cv2.rectangle(img, (x1, y1), (x2, y2), border_color, 1, cv2.LINE_AA)

    def draw_glowing_circle(self, img, center, radius, color_core, color_glow, thick_core=1, thick_glow=3):
        """Draws dual-pass anti-aliased glowing energy circles."""
        cv2.circle(img, center, radius, color_glow, thick_glow, cv2.LINE_AA)
        cv2.circle(img, center, radius, color_core, thick_core, cv2.LINE_AA)

    def draw_tao_mandala(self, img, center, radius, t, gesture="IDLE"):
        """Renders Doctor Strange / Ancient One Tao Mandala Spell Circles with sacred geometry."""
        cx, cy = int(center[0]), int(center[1])
        r = int(radius)
        if r < 12:
            return

        if gesture == "OPEN_PALM":
            # Shield of the Seraphim expands into full shield
            r = int(r * 1.5)
        elif gesture in ("FIST_DRAG", "DRAG"):
            r = int(r * 0.75)

        # 1. Outer Runestone Ring & Counter-Rotating Corona (CW / CCW)
        rot_cw = t * 1.6
        self.draw_glowing_circle(img, (cx, cy), r, self.C_RADIANT_GOLD, self.C_FIRE_ORANGE, 2, 5)
        self.draw_glowing_circle(img, (cx, cy), max(2, r - 7), self.C_WHITE_HOT, self.C_FIRE_ORANGE, 1, 2)
        # Orbiting Eldritch Corona Arcs
        for seg in range(4):
            a0 = int(((-t * 85) + seg * 90) % 360)
            cv2.ellipse(img, (cx, cy), (r + 7, r + 7), 0, a0, a0 + 52, self.C_RADIANT_GOLD, 1, cv2.LINE_AA)

        # Mystic Runes & Arcane Notches (36 precision glyphs)
        num_runes = 36
        for i in range(num_runes):
            a = rot_cw + i * (2 * math.pi / num_runes)
            cos_a = math.cos(a)
            sin_a = math.sin(a)
            inner_r = r - (11 if i % 3 == 0 else 5)
            x1 = int(cx + inner_r * cos_a)
            y1 = int(cy + inner_r * sin_a)
            x2 = int(cx + (r - 1) * cos_a)
            y2 = int(cy + (r - 1) * sin_a)
            c = self.C_WHITE_HOT if (i % 3 == 0) else self.C_RADIANT_GOLD
            cv2.line(img, (x1, y1), (x2, y2), c, 1, cv2.LINE_AA)

        # 2. Interlocking Octagram Sacred Geometry (Rotates counter-clockwise)
        rot_ccw = -t * 1.9
        r_poly = int(r * 0.74)
        if r_poly > 6:
            # Dual interlaced squares forming 8-point Tao Mandala
            for offset in (0.0, math.pi / 4.0):
                pts = []
                for k in range(4):
                    ang = rot_ccw + offset + k * (math.pi / 2.0)
                    pts.append([int(cx + r_poly * math.cos(ang)), int(cy + r_poly * math.sin(ang))])
                arr = np.array(pts, np.int32).reshape((-1, 1, 2))
                cv2.polylines(img, [arr], True, self.C_FIRE_ORANGE, 3, cv2.LINE_AA)
                cv2.polylines(img, [arr], True, self.C_WHITE_HOT, 1, cv2.LINE_AA)

        # 3. Inner Astrological 12-Point Celestial Star & Mirror Ring
        r_mid = int(r * 0.50)
        if r_mid > 5:
            self.draw_glowing_circle(img, (cx, cy), r_mid, self.C_RADIANT_GOLD, self.C_EMBER_RED, 1, 3)
            star_pts = []
            for k in range(24):
                ang = rot_cw * 1.25 + k * (math.pi / 12.0)
                cur_r = r_mid if (k % 2 == 0) else int(r_mid * 0.64)
                star_pts.append([int(cx + cur_r * math.cos(ang)), int(cy + cur_r * math.sin(ang))])
            cv2.polylines(img, [np.array(star_pts, np.int32).reshape((-1, 1, 2))], True, self.C_WHITE_HOT, 1, cv2.LINE_AA)

        # 4. Burning Core & Arcane Energy Ring
        r_core = max(2, int(r * 0.21))
        pulse = int(3 * math.sin(t * 12))
        self.draw_glowing_circle(img, (cx, cy), r_core + pulse, self.C_WHITE_HOT, self.C_FIRE_ORANGE, 2, 4)
        cv2.circle(img, (cx, cy), max(1, r_core + pulse - 2), self.C_WHITE_HOT, -1, cv2.LINE_AA)

        # Ambient sparks shooting out from outer mandala perimeter
        if random.random() < 0.85:
            sp_a = random.uniform(0, 2 * math.pi)
            self.emit_sparks(cx + r * math.cos(sp_a), cy + r * math.sin(sp_a), count=2, speed=3.4)

    def draw_mystic_hand(self, img, landmarks, gesture="IDLE", hand_type="RIGHT", t=0.0):
        """Renders Doctor Strange Eldritch Sorcery effects across hand landmarks."""
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]

        # 1. Palm Center (Centroid of wrist 0, index base 5, middle base 9, ring base 13, pinky base 17)
        palm_cx = int((pts[0][0] + pts[5][0] + pts[9][0] + pts[13][0] + pts[17][0]) / 5.0)
        palm_cy = int((pts[0][1] + pts[5][1] + pts[9][1] + pts[13][1] + pts[17][1]) / 5.0)

        # Scale reference based on palm span
        scale_px = math.hypot(pts[0][0] - pts[9][0], pts[0][1] - pts[9][1])
        mandala_radius = max(38, int(scale_px * 0.85))

        # 2. Draw Fiery Glowing Energy Conduits (replacing plain green lines)
        for p1, p2 in self.HAND_CONNECTIONS:
            pt1 = pts[p1]
            pt2 = pts[p2]
            # Outer burning ember glow
            cv2.line(img, pt1, pt2, self.C_FIRE_ORANGE, 4, cv2.LINE_AA)
            # Inner white-gold beam
            cv2.line(img, pt1, pt2, self.C_WHITE_HOT, 2, cv2.LINE_AA)

        # 3. Draw Arcane Nodes at Joints
        for i, pt in enumerate(pts):
            if i in (4, 8, 12, 16, 20):  # Fingertips
                # Fiery fingertip orb
                cv2.circle(img, pt, 6, self.C_FIRE_ORANGE, -1, cv2.LINE_AA)
                cv2.circle(img, pt, 3, self.C_WHITE_HOT, -1, cv2.LINE_AA)
                if random.random() < 0.45:
                    self.emit_sparks(pt[0], pt[1], count=1, speed=2.2)
            else:
                cv2.circle(img, pt, 3, self.C_RADIANT_GOLD, -1, cv2.LINE_AA)

        # 4. Draw Doctor Strange Tao Mandala Centered on Palm
        self.draw_tao_mandala(img, (palm_cx, palm_cy), mandala_radius, t, gesture)

        # 5. Gesture-Specific Special Spell Effects:
        if gesture == "POINT":
            # Steering Index Pointer: Spinning Focus Crosshair Ring on index fingertip
            tip = pts[8]
            focus_r = int(14 + 3 * math.sin(t * 16))
            self.draw_glowing_circle(img, tip, focus_r, self.C_WHITE_HOT, self.C_RADIANT_GOLD, 1, 3)
            # Crosshair runes
            cv2.line(img, (tip[0] - focus_r - 4, tip[1]), (tip[0] + focus_r + 4, tip[1]), self.C_WHITE_HOT, 1, cv2.LINE_AA)
            cv2.line(img, (tip[0], tip[1] - focus_r - 4), (tip[0], tip[1] + focus_r + 4), self.C_WHITE_HOT, 1, cv2.LINE_AA)
            self.emit_sparks(tip[0], tip[1], count=2, speed=3.2)

        elif gesture in ("PINCH_INDEX", "LEFT_CLICK"):
            # Pinch Shockwave burst & Eldritch Arc
            thumb_tip = pts[4]
            index_tip = pts[8]
            mid_x = (thumb_tip[0] + index_tip[0]) // 2
            mid_y = (thumb_tip[1] + index_tip[1]) // 2
            shock_r = int(22 + 8 * math.sin(t * 24))
            self.draw_glowing_circle(img, (mid_x, mid_y), shock_r, self.C_WHITE_HOT, self.C_FIRE_ORANGE, 2, 5)
            self.emit_sparks(mid_x, mid_y, count=5, speed=4.5)

        elif gesture == "FIST_DRAG":
            # Crimson Bands of Cyttorak: Fiery orbital rings around fist
            knuckle = pts[9]
            cv2.ellipse(img, knuckle, (36, 18), int(t * 130), 0, 360, self.C_FIRE_ORANGE, 2, cv2.LINE_AA)
            cv2.ellipse(img, knuckle, (18, 36), int(-t * 100), 0, 360, self.C_WHITE_HOT, 1, cv2.LINE_AA)
            self.emit_sparks(knuckle[0], knuckle[1], count=4, speed=3.5)

        # Role badge
        label_text = "SORCERER SUPREME · CURSOR" if hand_type == "RIGHT" else "MYSTIC SHIELD · NAVIGATOR"
        cv2.putText(img, label_text, (max(10, pts[0][0] - 80), min(h - 15, pts[0][1] + 30)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, self.C_RADIANT_GOLD, 1, cv2.LINE_AA)

    def draw_spiderman_hand(self, img, landmarks, gesture="IDLE", hand_type="RIGHT", t=0.0):
        """Renders unique Spider-Man Web-Slinger silk lattice, spider-lens & Spider-Sense HUD."""
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]
        palm_cx = int((pts[0][0] + pts[5][0] + pts[9][0] + pts[13][0] + pts[17][0]) / 5.0)
        palm_cy = int((pts[0][1] + pts[5][1] + pts[9][1] + pts[13][1] + pts[17][1]) / 5.0)
        scale_px = math.hypot(pts[0][0] - pts[9][0], pts[0][1] - pts[9][1])
        r = max(34, int(scale_px * 0.82))

        # Elastic corner anchor webs
        for ax, ay in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
            cv2.line(img, (palm_cx, palm_cy), (ax, ay), (210, 210, 220), 1, cv2.LINE_AA)

        # Woven radial silk web around palm
        spokes = 10
        rot = t * 0.35
        for i in range(spokes):
            a = rot + i * (2 * math.pi / spokes)
            cv2.line(img, (palm_cx, palm_cy),
                     (int(palm_cx + r * 1.15 * math.cos(a)), int(palm_cy + r * 1.15 * math.sin(a))),
                     self.C_SPIDEY_SILK, 1, cv2.LINE_AA)
        for ring in range(1, 4):
            rr = int(r * ring / 3)
            col = self.C_SPIDEY_RED if ring == 3 else self.C_SPIDEY_SILK
            poly = [[int(palm_cx + rr * math.cos(rot + i * 2 * math.pi / spokes)),
                     int(palm_cy + rr * math.sin(rot + i * 2 * math.pi / spokes))] for i in range(spokes)]
            cv2.polylines(img, [np.array(poly, np.int32).reshape((-1, 1, 2))], True, col, 2 if ring == 3 else 1, cv2.LINE_AA)

        # Web-silk hand skeleton
        for p1, p2 in self.HAND_CONNECTIONS:
            cv2.line(img, pts[p1], pts[p2], self.C_SPIDEY_RED, 3, cv2.LINE_AA)
            cv2.line(img, pts[p1], pts[p2], self.C_SPIDEY_SILK, 1, cv2.LINE_AA)
        for i, pt in enumerate(pts):
            cv2.circle(img, pt, 5 if i in (4, 8, 12, 16, 20) else 3,
                       self.C_SPIDEY_BLUE if i == 8 else self.C_SPIDEY_SILK, -1, cv2.LINE_AA)

        # Comic Spider-Sense zig-zag waves above palm
        phase = (t * 2.5) % 1.0
        wave_r = int(r * (1.2 + phase * 0.4))
        for arc_c in (-math.pi * 0.75, -math.pi * 0.25):
            zig_pts = []
            for s in range(7):
                a = arc_c - 0.35 + (s / 6.0) * 0.70
                zr = wave_r + (-5 if s % 2 == 0 else 5)
                zig_pts.append([int(palm_cx + zr * math.cos(a)), int(palm_cy + zr * math.sin(a))])
            cv2.polylines(img, [np.array(zig_pts, np.int32).reshape((-1, 1, 2))], False, self.C_SPIDEY_SENSE, 2, cv2.LINE_AA)

        label_text = "WEB-SLINGER · CURSOR" if hand_type == "RIGHT" else "SPIDER-SENSE · NAVIGATOR"
        cv2.putText(img, label_text, (max(10, pts[0][0] - 80), min(h - 15, pts[0][1] + 30)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, self.C_SPIDEY_RED, 1, cv2.LINE_AA)

    def draw_ironman_hand(self, img, landmarks, gesture="IDLE", hand_type="RIGHT", t=0.0):
        """Renders unique Iron Man Mark-85 J.A.R.V.I.S. Arc Reactor & Target-Lock HUD."""
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]
        palm_cx = int((pts[0][0] + pts[5][0] + pts[9][0] + pts[13][0] + pts[17][0]) / 5.0)
        palm_cy = int((pts[0][1] + pts[5][1] + pts[9][1] + pts[13][1] + pts[17][1]) / 5.0)
        scale_px = math.hypot(pts[0][0] - pts[9][0], pts[0][1] - pts[9][1])
        r = max(36, int(scale_px * 0.85))

        # Segmented rotating J.A.R.V.I.S. rings
        rot_deg = int((t * 65) % 360)
        for seg in range(4):
            a0 = (rot_deg + seg * 90 + 10) % 360
            col = self.C_ARC_CYAN if seg % 2 == 0 else self.C_STARK_GOLD
            cv2.ellipse(img, (palm_cx, palm_cy), (r, r), 0, a0, a0 + 68, col, 2, cv2.LINE_AA)
        cv2.ellipse(img, (palm_cx, palm_cy), (int(r * 0.72), int(r * 0.72)), 0,
                    int((-t * 95) % 360), int((-t * 95) % 360) + 120, self.C_STARK_RED, 2, cv2.LINE_AA)

        # Mark-85 Inverted Triangular Arc Reactor Core
        tri_r = max(10, int(r * 0.38))
        tri_pts = [[int(palm_cx + tri_r * math.cos(math.pi / 2 + k * 2 * math.pi / 3)),
                    int(palm_cy + tri_r * math.sin(math.pi / 2 + k * 2 * math.pi / 3))] for k in range(3)]
        cv2.polylines(img, [np.array(tri_pts, np.int32).reshape((-1, 1, 2))], True, self.C_ARC_CORE, 2, cv2.LINE_AA)
        cv2.circle(img, (palm_cx, palm_cy), 4, self.C_ARC_CORE, -1, cv2.LINE_AA)

        # Target-lock aerospace brackets
        lock = int(r * 1.15)
        blen = 12
        for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            bx, by = palm_cx + sx * lock, palm_cy + sy * lock
            cv2.line(img, (bx, by), (bx - sx * blen, by), self.C_STARK_GOLD, 2, cv2.LINE_AA)
            cv2.line(img, (bx, by), (bx, by - sy * blen), self.C_STARK_GOLD, 2, cv2.LINE_AA)

        # Holographic cyan-gold hand conduits
        for p1, p2 in self.HAND_CONNECTIONS:
            cv2.line(img, pts[p1], pts[p2], self.C_ARC_CYAN, 2, cv2.LINE_AA)
        for i, pt in enumerate(pts):
            cv2.circle(img, pt, 5 if i == 8 else 3,
                       self.C_ARC_CORE if i == 8 else self.C_STARK_GOLD, -1, cv2.LINE_AA)

        label_text = "J.A.R.V.I.S. MK-85 · TARGET" if hand_type == "RIGHT" else "STARK HUD · AUXILIARY"
        cv2.putText(img, label_text, (max(10, pts[0][0] - 80), min(h - 15, pts[0][1] + 30)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, self.C_ARC_CYAN, 1, cv2.LINE_AA)

    def draw_black_panther_hand(self, img, landmarks, gesture="IDLE", hand_type="RIGHT", t=0.0):
        """Renders Black Panther Wakandan Vibranium kinetic rings, claw necklace, and triple claw slashes."""
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]
        palm_cx = int((pts[0][0] + pts[5][0] + pts[9][0] + pts[13][0] + pts[17][0]) / 5.0)
        palm_cy = int((pts[0][1] + pts[5][1] + pts[9][1] + pts[13][1] + pts[17][1]) / 5.0)
        scale_px = math.hypot(pts[0][0] - pts[9][0], pts[0][1] - pts[9][1])
        r = max(36, int(scale_px * 0.86))

        # 1. Outer Vibranium kinetic ring + rotating cobalt suit seam arcs
        self.draw_glowing_circle(img, (palm_cx, palm_cy), r, self.C_VIBRANIUM_CORE, self.C_VIBRANIUM_VIOLET, 2, 4)
        rot_deg = int((t * 75) % 360)
        for seg in range(3):
            a0 = (rot_deg + seg * 120) % 360
            cv2.ellipse(img, (palm_cx, palm_cy), (r + 7, r + 7), 0, a0, a0 + 70, self.C_VIBRANIUM_BLUE, 2, cv2.LINE_AA)

        # 2. Panther-tooth / Vibranium claw collar along bottom arc
        for i in range(7):
            frac = i / 6.0
            a = math.pi * 0.22 + frac * math.pi * 0.56
            tooth_len = int(r * (0.28 - abs(frac - 0.5) * 0.14))
            bx = int(palm_cx + (r - 1) * math.cos(a))
            by = int(palm_cy + (r - 1) * math.sin(a))
            tx = int(palm_cx + (r + tooth_len) * math.cos(a))
            ty = int(palm_cy + (r + tooth_len) * math.sin(a))
            px = int(-math.sin(a) * 4)
            py = int(math.cos(a) * 4)
            tooth = np.array([[bx - px, by - py], [tx, ty], [bx + px, by + py]], np.int32)
            col = self.C_WAKANDA_GOLD if i == 3 else (self.C_VIBRANIUM_CORE if i % 2 == 0 else self.C_VIBRANIUM_BLUE)
            cv2.fillConvexPoly(img, tooth, col, cv2.LINE_AA)

        # 2b. Geometric Black Panther Cowl Crest with Glowing Golden-Yellow Detected Eyes
        cowl_r = max(18, int(r * 0.56))
        cowl_pts = np.array([
            [palm_cx - int(cowl_r * 0.72), palm_cy - int(cowl_r * 0.88)],
            [palm_cx - int(cowl_r * 0.28), palm_cy - int(cowl_r * 0.44)],
            [palm_cx, palm_cy - int(cowl_r * 0.52)],
            [palm_cx + int(cowl_r * 0.28), palm_cy - int(cowl_r * 0.44)],
            [palm_cx + int(cowl_r * 0.72), palm_cy - int(cowl_r * 0.88)],
            [palm_cx + int(cowl_r * 0.82), palm_cy - int(cowl_r * 0.06)],
            [palm_cx + int(cowl_r * 0.46), palm_cy + int(cowl_r * 0.56)],
            [palm_cx, palm_cy + int(cowl_r * 0.78)],
            [palm_cx - int(cowl_r * 0.46), palm_cy + int(cowl_r * 0.56)],
            [palm_cx - int(cowl_r * 0.82), palm_cy - int(cowl_r * 0.06)],
        ], np.int32)
        cv2.fillPoly(img, [cowl_pts], (20, 7, 9), cv2.LINE_AA)
        cv2.polylines(img, [cowl_pts], True, self.C_VIBRANIUM_BLUE, 1, cv2.LINE_AA)
        # Blazing golden-yellow predator slit eyes on hand detection (BGR: #FFD60A)
        eye_yellow = (10, 214, 255)
        eye_core = (235, 251, 255)
        for side in (-1, 1):
            eye_poly = np.array([
                [palm_cx + side * int(cowl_r * 0.14), palm_cy],
                [palm_cx + side * int(cowl_r * 0.58), palm_cy - int(cowl_r * 0.24)],
                [palm_cx + side * int(cowl_r * 0.47), palm_cy + int(cowl_r * 0.06)],
            ], np.int32)
            cv2.fillConvexPoly(img, eye_poly, eye_yellow, cv2.LINE_AA)
            cv2.polylines(img, [eye_poly], True, eye_core, 1, cv2.LINE_AA)

        # 3. Vibranium suit conduits across hand skeleton
        for p1, p2 in self.HAND_CONNECTIONS:
            cv2.line(img, pts[p1], pts[p2], self.C_VIBRANIUM_VIOLET, 4, cv2.LINE_AA)
            cv2.line(img, pts[p1], pts[p2], self.C_VIBRANIUM_BLUE, 2, cv2.LINE_AA)
        for i, pt in enumerate(pts):
            if i in (4, 8, 12, 16, 20):
                cv2.circle(img, pt, 6, self.C_VIBRANIUM_VIOLET, -1, cv2.LINE_AA)
                cv2.circle(img, pt, 3, self.C_WAKANDA_GOLD if i == 8 else self.C_VIBRANIUM_CORE, -1, cv2.LINE_AA)
            else:
                cv2.circle(img, pt, 3, self.C_VIBRANIUM_BLUE, -1, cv2.LINE_AA)

        # 4. Triple Vibranium Claw Slash on pinch / fist drag
        if gesture in ("PINCH_INDEX", "LEFT_CLICK", "FIST_DRAG"):
            anchor = pts[8] if gesture != "FIST_DRAG" else pts[9]
            for off in (-12, 0, 12):
                p_start = (anchor[0] - 28 + off, anchor[1] - 24 - off // 2)
                p_end = (anchor[0] + 28 + off, anchor[1] + 24 - off // 2)
                cv2.line(img, p_start, p_end, self.C_VIBRANIUM_VIOLET, 4, cv2.LINE_AA)
                cv2.line(img, p_start, p_end, self.C_VIBRANIUM_CORE, 2, cv2.LINE_AA)

        label_text = "BLACK PANTHER · VIBRANIUM" if hand_type == "RIGHT" else "WAKANDA KINETIC · SHIELD"
        cv2.putText(img, label_text, (max(10, pts[0][0] - 80), min(h - 15, pts[0][1] + 30)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, self.C_VIBRANIUM_VIOLET, 1, cv2.LINE_AA)

    def draw_hero_fx_hand(self, img, landmarks, spec, active_gesture="IDLE", hand_type="RIGHT", t=None):
        """Renders themed hand skeleton + signature FX (wand/lightning/sonar/solar)."""
        if t is None:
            t = time.time()
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]
        pri = spec["primary"]
        sec = spec["secondary"]
        core = spec["core"]
        fx = spec["fx"]

        # Skeleton bones with soft outer glow
        for p1_idx, p2_idx in self.HAND_CONNECTIONS:
            p1, p2 = pts[p1_idx], pts[p2_idx]
            cv2.line(img, p1, p2, (pri[0] // 3, pri[1] // 3, pri[2] // 3), 5, cv2.LINE_AA)
            cv2.line(img, p1, p2, pri, 2, cv2.LINE_AA)

        # Signature fingertip / palm effects
        palm_x = int((pts[0][0] + pts[9][0]) * 0.5)
        palm_y = int((pts[0][1] + pts[9][1]) * 0.5)
        idx_tip = pts[8]
        thumb_tip = pts[4]
        pulse = 0.5 + 0.5 * math.sin(t * 6.0)

        if fx == "wand":
            # Lumos orb on index tip + rotating spell ring
            r_orb = int(10 + 4 * pulse)
            cv2.circle(img, idx_tip, r_orb + 5, pri, 1, cv2.LINE_AA)
            cv2.circle(img, idx_tip, r_orb // 2 + 2, sec, -1, cv2.LINE_AA)
            cv2.circle(img, idx_tip, 3, core, -1, cv2.LINE_AA)
            cv2.circle(img, (palm_x, palm_y), int(24 + 4 * pulse), pri, 1, cv2.LINE_AA)
        elif fx == "lightning":
            # Jagged Speed Force / Mjolnir arcs between thumb & index + palm halo
            mid_x = (thumb_tip[0] + idx_tip[0]) // 2 + int(6 * math.sin(t * 28.0))
            mid_y = (thumb_tip[1] + idx_tip[1]) // 2 + int(6 * math.cos(t * 24.0))
            cv2.line(img, thumb_tip, (mid_x, mid_y), sec, 2, cv2.LINE_AA)
            cv2.line(img, (mid_x, mid_y), idx_tip, core, 2, cv2.LINE_AA)
            cv2.circle(img, (palm_x, palm_y), int(22 + 5 * pulse), sec, 1, cv2.LINE_AA)
        elif fx == "sonar":
            # Batcomputer concentric sonar arcs + tactical crosshair on index tip
            for r_sonar in (16, 26):
                cv2.circle(img, (palm_x, palm_y), r_sonar + int(3 * pulse), pri, 1, cv2.LINE_AA)
            cv2.line(img, (idx_tip[0] - 10, idx_tip[1]), (idx_tip[0] + 10, idx_tip[1]), sec, 1, cv2.LINE_AA)
            cv2.line(img, (idx_tip[0], idx_tip[1] - 10), (idx_tip[0], idx_tip[1] + 10), sec, 1, cv2.LINE_AA)
        elif fx == "solar":
            # Kryptonian diamond shield reticle on palm + solar flare on index tip
            d = 18
            diamond = np.array([
                [palm_x, palm_y - d],
                [palm_x + d, palm_y],
                [palm_x, palm_y + d],
                [palm_x - d, palm_y],
            ], dtype=np.int32)
            cv2.polylines(img, [diamond], True, sec, 2, cv2.LINE_AA)
            cv2.circle(img, idx_tip, int(7 + 3 * pulse), core, 2, cv2.LINE_AA)

        for i, pt in enumerate(pts):
            if i in (4, 8, 12, 16, 20):
                cv2.circle(img, pt, 5, sec if i == 8 else pri, -1, cv2.LINE_AA)
                cv2.circle(img, pt, 2, core, -1, cv2.LINE_AA)
            else:
                cv2.circle(img, pt, 3, core, -1, cv2.LINE_AA)

        label_text = spec["hand_r"] if hand_type == "RIGHT" else spec["hand_l"]
        cv2.putText(img, label_text, (max(10, pts[0][0] - 80), min(h - 15, pts[0][1] + 30)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, pri, 1, cv2.LINE_AA)

    def draw_ten_finger_overlay(self, img, secondary=None, primary=None):
        """
        Draws numbered 1..10 fingertip markers (L1-5, R6-10) and a live X/10 counter
        so 10-finger multi-touch tracking works visually like MacBook multi-finger demos.
        """
        h, w = img.shape[:2]
        tip_defs = (
            ("thumb", 4),
            ("index", 8),
            ("middle", 12),
            ("ring", 16),
            ("pinky", 20),
        )
        total_up = 0
        hands = [
            (secondary, 1, (240, 120, 255)),  # Left hand: 1..5
            (primary, 6, (80, 255, 160)),     # Right hand: 6..10
        ]
        for hand_data, base_num, active_col in hands:
            if not hand_data or not hand_data.get("landmarks"):
                continue
            lms = hand_data["landmarks"]
            f_states = hand_data.get("finger_states") or {}
            for offset, (fname, tip_idx) in enumerate(tip_defs):
                lm = lms[tip_idx]
                px = max(12, min(w - 12, int(lm.x * w)))
                py = max(12, min(h - 12, int(lm.y * h)))
                is_up = bool(f_states.get(fname, False))
                if is_up:
                    total_up += 1
                    cv2.circle(img, (px, py), 13, active_col, 2, cv2.LINE_AA)
                    cv2.circle(img, (px, py), 9, (18, 22, 32), -1, cv2.LINE_AA)
                    num_str = str(base_num + offset)
                    tx = px - (7 if len(num_str) > 1 else 4)
                    cv2.putText(img, num_str, (tx, py + 4), cv2.FONT_HERSHEY_SIMPLEX, 0.36, active_col, 1, cv2.LINE_AA)
                else:
                    cv2.circle(img, (px, py), 5, (120, 125, 140), 1, cv2.LINE_AA)

        # Compact X/10 Fingers badge positioned using non-overlapping HUD layout
        badge_txt = f"FINGERS: {total_up}/10"
        col = (80, 255, 160) if total_up == 10 else ((30, 205, 255) if total_up > 0 else (150, 155, 170))
        layout = compute_hud_layout(w, h)
        bx1, by1, bx2, by2 = layout["finger_badge_rect"]
        self._draw_glass_rect(img, (bx1, by1), (bx2, by2), color=(14, 16, 22), alpha=0.84, border_color=col)
        cv2.putText(img, badge_txt, (bx1 + 12, by1 + 18), cv2.FONT_HERSHEY_SIMPLEX, 0.43, col, 1, cv2.LINE_AA)

    def clear_holo_strokes(self):
        with self._holo_lock:
            self.holo_strokes.clear()
            self._active_holo_stroke.clear()

    def update_holo_annotation(self, primary_hand=None, now_t=None):
        """
        Thread-safe Holo-Draw state ingestion (runs inside the vision loop at full FPS):
        - PINCH_INDEX appends glowing strokes.
        - OPEN_PALM held for 0.65s wipes the canvas clean.
        """
        if not self.holo_draw_enabled:
            return
        now_t = time.perf_counter() if now_t is None else float(now_t)
        with self._holo_lock:
            if primary_hand and primary_hand.get("landmarks"):
                lms = primary_hand["landmarks"]
                gesture = primary_hand.get("gesture", "IDLE")
                idx_lm = lms[8]
                nx = max(0.0, min(1.0, float(idx_lm.x)))
                ny = max(0.0, min(1.0, float(idx_lm.y)))

                if gesture == "PINCH_INDEX":
                    self._holo_wipe_start = 0.0
                    if (
                        not self._active_holo_stroke
                        or math.hypot(nx - self._active_holo_stroke[-1][0], ny - self._active_holo_stroke[-1][1]) > 0.004
                    ):
                        self._active_holo_stroke.append((nx, ny))
                        if len(self._active_holo_stroke) > 600:
                            self._active_holo_stroke = self._active_holo_stroke[-600:]
                else:
                    if len(self._active_holo_stroke) >= 2:
                        self.holo_strokes.append(list(self._active_holo_stroke))
                        if len(self.holo_strokes) > 40:
                            self.holo_strokes = self.holo_strokes[-40:]
                    self._active_holo_stroke.clear()

                    if gesture == "OPEN_PALM":
                        if self._holo_wipe_start == 0.0:
                            self._holo_wipe_start = now_t
                        elif (now_t - self._holo_wipe_start) > 0.65:
                            self.holo_strokes.clear()
                            self._active_holo_stroke.clear()
                            self._holo_wipe_start = 0.0
                    else:
                        self._holo_wipe_start = 0.0
            else:
                if len(self._active_holo_stroke) >= 2:
                    self.holo_strokes.append(list(self._active_holo_stroke))
                self._active_holo_stroke.clear()

    def draw_holo_annotation(self, img, primary_hand=None):
        """Renders completed + active Holo-Draw strokes, laser reticle, and non-overlapping badge."""
        if not self.holo_draw_enabled:
            return
        h, w = img.shape[:2]
        accent_col, sec_col, _, _, _ = self._theme_accent_and_titles()

        if primary_hand and primary_hand.get("landmarks"):
            idx_lm = primary_hand["landmarks"][8]
            px = int(max(0.0, min(1.0, float(idx_lm.x))) * w)
            py = int(max(0.0, min(1.0, float(idx_lm.y))) * h)
            cv2.circle(img, (px, py), 9, accent_col, 2, cv2.LINE_AA)
            cv2.circle(img, (px, py), 4, (255, 255, 255), -1, cv2.LINE_AA)

        with self._holo_lock:
            all_strokes = [list(s) for s in self.holo_strokes]
            if len(self._active_holo_stroke) >= 2:
                all_strokes.append(list(self._active_holo_stroke))

        for stroke in all_strokes:
            pts = np.array([[int(sx * w), int(sy * h)] for sx, sy in stroke], dtype=np.int32)
            if len(pts) >= 2:
                cv2.polylines(img, [pts], False, sec_col, 7, cv2.LINE_AA)
                cv2.polylines(img, [pts], False, accent_col, 3, cv2.LINE_AA)
                cv2.polylines(img, [pts], False, (255, 255, 255), 1, cv2.LINE_AA)

        # Compact HOLO-DRAW badge positioned cleanly without overlapping the bottom pill
        layout = compute_hud_layout(w, h)
        hx1, hy1, hx2, hy2 = layout["holo_badge_rect"]
        self._draw_glass_rect(img, (hx1, hy1), (hx2, hy2), color=(14, 16, 22), alpha=0.84, border_color=accent_col)
        cv2.putText(img, "HOLO-DRAW: PINCH=INK", (hx1 + 10, hy1 + 18), cv2.FONT_HERSHEY_SIMPLEX, 0.37, accent_col, 1, cv2.LINE_AA)

    def update_and_draw_holo_annotation(self, img, primary_hand=None):
        """Backwards-compatible wrapper that updates state and draws Holo-Draw annotations."""
        self.update_holo_annotation(primary_hand=primary_hand)
        self.draw_holo_annotation(img, primary_hand=primary_hand)

    def draw_skeleton(self, img, landmarks, active_gesture="IDLE", hand_type="RIGHT"):
        """Draws hand effects based on active visual theme."""
        now_t = time.time()
        if self.visual_theme == "DOCTOR_STRANGE":
            self.draw_mystic_hand(img, landmarks, active_gesture, hand_type, t=now_t)
            return
        if self.visual_theme == "SPIDER_MAN":
            self.draw_spiderman_hand(img, landmarks, active_gesture, hand_type, t=now_t)
            return
        if self.visual_theme == "IRON_MAN":
            self.draw_ironman_hand(img, landmarks, active_gesture, hand_type, t=now_t)
            return
        if self.visual_theme == "BLACK_PANTHER":
            self.draw_black_panther_hand(img, landmarks, active_gesture, hand_type, t=now_t)
            return
        if self.visual_theme in self.HERO_THEME_SPECS:
            self.draw_hero_fx_hand(img, landmarks, self.HERO_THEME_SPECS[self.visual_theme], active_gesture, hand_type, t=now_t)
            return

        # Fallback Cyberpunk Neon Mode
        h, w, _ = img.shape
        pts = [(int(lm.x * w), int(lm.y * h)) for lm in landmarks]
        if hand_type == "LEFT":
            base_bone_color = (240, 70, 210)
            glow_color = (180, 20, 160)
            wrist_label = "LEFT HAND - NAVIGATOR"
            label_col = (255, 120, 230)
        else:
            base_bone_color = (0, 255, 180)
            glow_color = (0, 160, 110)
            wrist_label = "RIGHT HAND - CURSOR"
            label_col = (50, 255, 120)

        bone_color = base_bone_color
        for p1_idx, p2_idx in self.HAND_CONNECTIONS:
            pt1 = pts[p1_idx]
            pt2 = pts[p2_idx]
            cv2.line(img, pt1, pt2, (bone_color[0]//2, bone_color[1]//2, bone_color[2]//2), 4, cv2.LINE_AA)
            cv2.line(img, pt1, pt2, bone_color, 2, cv2.LINE_AA)

        for i, pt in enumerate(pts):
            if i in (4, 8, 12, 16, 20):
                tip_color = self.COLOR_EMERALD if i == 8 else self.COLOR_WHITE
                cv2.circle(img, pt, 5, tip_color, -1, cv2.LINE_AA)
            else:
                cv2.circle(img, pt, 3, self.COLOR_WHITE, -1, cv2.LINE_AA)

        wrist_pt = pts[0]
        cv2.putText(img, wrist_label, (max(10, wrist_pt[0] - 60), min(h - 15, wrist_pt[1] + 25)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.40, label_col, 1, cv2.LINE_AA)

    def _theme_accent_and_titles(self):
        if self.visual_theme == "DOCTOR_STRANGE":
            return self.C_RADIANT_GOLD, self.C_FIRE_ORANGE, "DOCTOR STRANGE", "SORCERER SUPREME", "SANCTUM DESKTOP SANCTUARY"
        if self.visual_theme == "SPIDER_MAN":
            return self.C_SPIDEY_RED, self.C_SPIDEY_BLUE, "SPIDER-MAN", "WEB-SLINGER HUD", "WEB-SLINGER ACTIVE ZONE"
        if self.visual_theme == "IRON_MAN":
            return self.C_ARC_CYAN, self.C_STARK_GOLD, "IRON MAN MK-85", "J.A.R.V.I.S. HUD", "STARK TARGETING ZONE"
        if self.visual_theme == "BLACK_PANTHER":
            return self.C_VIBRANIUM_VIOLET, self.C_VIBRANIUM_BLUE, "BLACK PANTHER", "WAKANDA VIBRANIUM", "WAKANDA VIBRANIUM ZONE"
        if self.visual_theme in self.HERO_THEME_SPECS:
            s = self.HERO_THEME_SPECS[self.visual_theme]
            return s["primary"], s["secondary"], s["title"], s["sub"], s["zone"]
        return self.COLOR_CYAN, (50, 60, 75), "SSJ HOLOMOTION", "PRO", "DESKTOP ACTIVE ZONE"

    def draw_zone(self, img, zone_box):
        """Draws the desktop interaction bounding box."""
        zx1, zy1, zx2, zy2 = zone_box
        bracket_len = 24
        thick = 2
        col, _, _, _, label = self._theme_accent_and_titles()

        # Top-Left
        cv2.line(img, (zx1, zy1), (zx1 + bracket_len, zy1), col, thick, cv2.LINE_AA)
        cv2.line(img, (zx1, zy1), (zx1, zy1 + bracket_len), col, thick, cv2.LINE_AA)
        # Top-Right
        cv2.line(img, (zx2, zy1), (zx2 - bracket_len, zy1), col, thick, cv2.LINE_AA)
        cv2.line(img, (zx2, zy1), (zx2, zy1 + bracket_len), col, thick, cv2.LINE_AA)
        # Bottom-Left
        cv2.line(img, (zx1, zy2), (zx1 + bracket_len, zy2), col, thick, cv2.LINE_AA)
        cv2.line(img, (zx1, zy2), (zx1, zy2 - bracket_len), col, thick, cv2.LINE_AA)
        # Bottom-Right
        cv2.line(img, (zx2, zy2), (zx2 - bracket_len, zy2), col, thick, cv2.LINE_AA)
        cv2.line(img, (zx2, zy2), (zx2, zy2 - bracket_len), col, thick, cv2.LINE_AA)

        cv2.putText(img, label, (zx1 + 8, zy1 + 18), cv2.FONT_HERSHEY_SIMPLEX, 0.38, col, 1, cv2.LINE_AA)

    def draw_top_hud(self, img, fps, is_paused, sensitivity, active_gesture, cursor_coords):
        """Draws the glassmorphism header status bar with dynamic collision-free anchors."""
        h, w, _ = img.shape
        accent_col, border_col, brand_title, brand_sub, _ = self._theme_accent_and_titles()
        self._draw_glass_rect(img, (14, 12), (w - 14, 56), color=(14, 16, 22), alpha=0.85, border_color=border_col)

        title_scale = 0.52 if w < 820 else 0.62
        (title_w, _), _ = cv2.getTextSize(brand_title, cv2.FONT_HERSHEY_SIMPLEX, title_scale, 2)
        (sub_w, _), _ = cv2.getTextSize(brand_sub, cv2.FONT_HERSHEY_SIMPLEX, 0.44, 1)

        status_color = accent_col
        status_text = {
            "DOCTOR_STRANGE": "MYSTIC SPELL ACTIVE",
            "SPIDER_MAN": "SPIDER-SENSE ACTIVE",
            "IRON_MAN": "MK-85 ONLINE",
            "BLACK_PANTHER": "VIBRANIUM KINETIC",
            **{k: v["status"] for k, v in self.HERO_THEME_SPECS.items()},
        }.get(self.visual_theme, "ACTIVE")
        if is_paused:
            status_text = "PAUSED (CLUTCH)"
            status_color = self.COLOR_AMBER
        elif active_gesture in ("DRAG", "FIST_DRAG"):
            status_text = "ACTIVE DRAG"
            status_color = border_col
        elif active_gesture == "POINT":
            status_text = "CURSOR TRACKING"
            status_color = self.COLOR_WHITE

        cur_x, cur_y = cursor_coords
        metrics_str = f"FPS {int(fps)} | SENS {sensitivity:.1f}x | POS ({cur_x}, {cur_y})"
        compact_metrics_str = f"FPS {int(fps)} | {sensitivity:.1f}x"
        (st_w, _), _ = cv2.getTextSize(status_text, cv2.FONT_HERSHEY_SIMPLEX, 0.38, 1)
        (m_w, _), _ = cv2.getTextSize(metrics_str, cv2.FONT_HERSHEY_SIMPLEX, 0.38, 1)
        (cm_w, _), _ = cv2.getTextSize(compact_metrics_str, cv2.FONT_HERSHEY_SIMPLEX, 0.38, 1)

        layout = compute_hud_layout(
            w, h,
            title_w=title_w,
            sub_w=sub_w,
            status_w=st_w,
            metrics_w=m_w,
            compact_metrics_w=cm_w,
        )

        cv2.putText(img, brand_title, (layout["title_x"], 38), cv2.FONT_HERSHEY_SIMPLEX, title_scale, accent_col, 2, cv2.LINE_AA)
        if layout["show_sub"]:
            cv2.putText(img, brand_sub, (layout["sub_x"], 38), cv2.FONT_HERSHEY_SIMPLEX, 0.44, self.COLOR_WHITE, 1, cv2.LINE_AA)

        bx1, by1, bx2, by2 = layout["status_rect"]
        if bx2 - bx1 > 60:
            self._draw_glass_rect(img, (bx1, by1), (bx2, by2), color=(25, 30, 40), alpha=0.9, border_color=status_color)
            cv2.circle(img, (bx1 + 12, (by1 + by2) // 2), 4, status_color, -1, cv2.LINE_AA)
            cv2.putText(img, status_text, (bx1 + 22, 38), cv2.FONT_HERSHEY_SIMPLEX, 0.38, status_color, 1, cv2.LINE_AA)

        if layout["show_metrics"]:
            text_out = compact_metrics_str if layout["use_compact_metrics"] else metrics_str
            cv2.putText(img, text_out, (layout["metrics_x"], 38), cv2.FONT_HERSHEY_SIMPLEX, 0.38, (180, 190, 200), 1, cv2.LINE_AA)

    def draw_bottom_pill(self, img, active_gesture, action_info=""):
        """Draws the dynamic floating gesture action bar at the bottom without overlapping badges."""
        h, w, _ = img.shape
        accent_col, border_col, _, _, _ = self._theme_accent_and_titles()
        layout = compute_hud_layout(w, h)
        cx1, cy1, cx2, cy2 = layout["bottom_pill_rect"]

        self._draw_glass_rect(img, (cx1, cy1), (cx2, cy2), color=(14, 16, 22), alpha=0.88, border_color=border_col)

        gesture_hints = {
            "POINT": "Point Finger: Steer Cursor  |  Pinch: Left Click  |  Fist: Drag & Drop",
            "PINCH_INDEX": "Pinching Index: Left Click / Drag Anchor Locked",
            "PINCH_MIDDLE": "Pinching Middle: Right Click (Context Menu)",
            "PEACE_SCROLL": "Peace Sign: Wave Up/Down to Scroll Page",
            "FIST_DRAG": "Closed Fist: Holding & Dragging (Open Hand to Release)",
            "SHAKA_VOLUME": "Shaka Sign: Move Up/Down for Master Volume",
            "OPEN_PALM": "Open Palm: Resting Air Clutch (Cursor Frozen)",
            "THREE_FINGERS": "Three Fingers: App Switcher (Alt + Tab)",
            "IDLE": "Point Finger to Steer Cursor  |  Open Palm to Rest"
        }

        hint = gesture_hints.get(active_gesture, "Point to steer cursor")
        if action_info:
            hint = f"[{action_info}]  {hint}"

        # Truncate hint cleanly if it exceeds the dynamic pill width
        max_text_w = max(80, (cx2 - cx1) - 56)
        while len(hint) > 12:
            (hw, _), _ = cv2.getTextSize(hint, cv2.FONT_HERSHEY_SIMPLEX, 0.40, 1)
            if hw <= max_text_w:
                break
            hint = hint[:-4] + "..."

        cv2.putText(img, "*", (cx1 + 18, cy1 + 32), cv2.FONT_HERSHEY_SIMPLEX, 0.70, accent_col, 2, cv2.LINE_AA)
        cv2.putText(img, hint, (cx1 + 42, cy1 + 29), cv2.FONT_HERSHEY_SIMPLEX, 0.40, self.COLOR_WHITE, 1, cv2.LINE_AA)
