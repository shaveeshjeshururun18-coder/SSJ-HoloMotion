"""
SSJ HoloMotion - Gesture Configuration and Custom Mapping Engine.
Allows dynamic customization of gesture-to-action bindings for both Right and Left hands,
with persistence to gesture_config.json.
"""

import json
import os
import sys

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

CONFIG_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gesture_config.json")

# Full list of available actions and descriptions
AVAILABLE_ACTIONS = [
    {"id": "MOVE_CURSOR", "name": "Move Cursor 👆", "desc": "Steer mouse cursor in real time with index finger"},
    {"id": "LEFT_CLICK", "name": "Left Click", "desc": "Standard single click with anchor lock"},
    {"id": "RIGHT_CLICK", "name": "Right Click", "desc": "Context menu click"},
    {"id": "DOUBLE_CLICK", "name": "Double Click", "desc": "Quick double click to open files/apps"},
    {"id": "MIDDLE_CLICK", "name": "Middle Click", "desc": "Open links in new background tab"},
    {"id": "START_DRAG", "name": "Drag & Drop", "desc": "Click and hold to drag windows/files"},
    {"id": "SCROLL", "name": "Smooth Scroll", "desc": "Inertial vertical wheel scrolling"},
    {"id": "VOLUME", "name": "Master Volume", "desc": "Fluid master volume up / down"},
    {"id": "SHOW_DESKTOP", "name": "Show Desktop (Win+D)", "desc": "Instantly minimize or restore all windows"},
    {"id": "ALT_TAB", "name": "Switch Apps (Alt+Tab)", "desc": "Switch to next running application"},
    {"id": "BROWSER_BACK", "name": "Browser Back", "desc": "Navigate backwards in web browser"},
    {"id": "BROWSER_FORWARD", "name": "Browser Forward", "desc": "Navigate forward in web browser"},
    {"id": "PLAY_PAUSE", "name": "Play / Pause Media", "desc": "Toggle media playback"},
    {"id": "MUTE", "name": "Mute / Unmute", "desc": "Instant master mute toggle"},
    {"id": "NONE", "name": "Disabled (None)", "desc": "Gesture recognized but does not trigger action"}
]

AVAILABLE_GESTURES = [
    {"id": "POINT", "name": "Pointing Finger 👆", "desc": "Index finger extended (Steers mouse cursor)", "icon": "👆"},
    {"id": "PINCH_INDEX", "name": "Index Pinch 🤏", "desc": "Thumb + Index finger tips touching", "icon": "🤏"},
    {"id": "PINCH_MIDDLE", "name": "Middle Pinch ✌️", "desc": "Thumb + Middle finger tips touching", "icon": "✌️"},
    {"id": "FIST_DRAG", "name": "Closed Fist ✊", "desc": "All fingers tightly curled", "icon": "✊"},
    {"id": "PEACE_SCROLL", "name": "Peace Sign ✌️", "desc": "Index + Middle fingers extended", "icon": "✌️"},
    {"id": "SHAKA_VOLUME", "name": "Shaka Sign 🤙", "desc": "Thumb + Pinky extended, middle curled", "icon": "🤙"},
    {"id": "SPIDERMAN", "name": "Spider-Man 🤟", "desc": "Thumb, Index & Pinky extended", "icon": "🤟"},
    {"id": "THREE_FINGERS", "name": "Three Fingers 🖖", "desc": "Index, Middle, Ring extended", "icon": "🖖"},
    {"id": "OPEN_PALM", "name": "Open Palm 🖐️", "desc": "All 5 fingers extended spread (Resting Air Clutch - freezes cursor)", "icon": "🖐️"},
    {"id": "THUMBS_UP", "name": "Thumbs Up 👍", "desc": "Thumb pointing straight up", "icon": "👍"}
]

DEFAULT_CONFIG = {
    "RIGHT": {
        "POINT": "MOVE_CURSOR",
        "PINCH_INDEX": "LEFT_CLICK",
        "PINCH_MIDDLE": "RIGHT_CLICK",
        "FIST_DRAG": "START_DRAG",
        "PEACE_SCROLL": "SCROLL",
        "SHAKA_VOLUME": "VOLUME",
        "SPIDERMAN": "SHOW_DESKTOP",
        "THREE_FINGERS": "ALT_TAB",
        "OPEN_PALM": "NONE",
        "THUMBS_UP": "PLAY_PAUSE"
    },
    "LEFT": {
        "POINT": "MOVE_CURSOR",
        "PINCH_INDEX": "LEFT_CLICK",
        "PINCH_MIDDLE": "RIGHT_CLICK",
        "FIST_DRAG": "START_DRAG",
        "PEACE_SCROLL": "SCROLL",
        "SHAKA_VOLUME": "VOLUME",
        "SPIDERMAN": "SHOW_DESKTOP",
        "THREE_FINGERS": "ALT_TAB",
        "OPEN_PALM": "NONE",
        "THUMBS_UP": "PLAY_PAUSE"
    }
}


import copy

class GestureConfigManager:
    """Manages loading, updating, and saving gesture configurations."""
    def __init__(self):
        self.config = self.load_config()

    def load_config(self):
        config = copy.deepcopy(DEFAULT_CONFIG)
        if os.path.exists(CONFIG_PATH):
            try:
                with open(CONFIG_PATH, "rb") as f:
                    raw = f.read().replace(b"\x00", b"").decode("utf-8", errors="ignore").strip()
                if raw:
                    saved = json.loads(raw)
                    if isinstance(saved, dict):
                        if "RIGHT" in saved and isinstance(saved["RIGHT"], dict):
                            config["RIGHT"].update(saved["RIGHT"])
                        if "LEFT" in saved and isinstance(saved["LEFT"], dict):
                            config["LEFT"].update(saved["LEFT"])
            except Exception as e:
                print(f"[GestureConfig] Error reading config: {e}")
        return config

    def save_config(self):
        try:
            with open(CONFIG_PATH, "w", encoding="utf-8") as f:
                json.dump(self.config, f, indent=2)
            return True
        except Exception as e:
            print(f"[GestureConfig] Error saving config: {e}")
            return False

    def get_action(self, hand_role, gesture):
        """Returns mapped action for the specified hand role ('RIGHT' or 'LEFT') and gesture."""
        hand = "RIGHT" if hand_role == "RIGHT" else "LEFT"
        hand_mappings = self.config.get(hand, {})
        return hand_mappings.get(gesture, "NONE")

    def set_mapping(self, hand_role, gesture, action, apply_both=False):
        if apply_both:
            self.config["RIGHT"][gesture] = action
            self.config["LEFT"][gesture] = action
        else:
            hand = "RIGHT" if hand_role == "RIGHT" else "LEFT"
            if hand not in self.config:
                self.config[hand] = {}
            self.config[hand][gesture] = action
        self.save_config()

    def sync_both_hands(self, source_hand="RIGHT"):
        source = "RIGHT" if source_hand == "RIGHT" else "LEFT"
        target = "LEFT" if source == "RIGHT" else "RIGHT"
        self.config[target] = copy.deepcopy(self.config[source])
        self.save_config()
        return self.config

    def reset_defaults(self):
        self.config = copy.deepcopy(DEFAULT_CONFIG)
        self.save_config()
        return self.config

    def get_schema(self):
        return {
            "current": self.config,
            "available_gestures": AVAILABLE_GESTURES,
            "available_actions": AVAILABLE_ACTIONS
        }


# Global singleton instance
gesture_config = GestureConfigManager()
