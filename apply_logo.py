import os
import shutil
from PIL import Image

src_path = r'C:\Users\HP\Downloads\logo-4096x4096-transparent.png'
base_dir = r'd:\chikkom'
assets_icon_dir = os.path.join(base_dir, 'assets', 'icons')
os.makedirs(assets_icon_dir, exist_ok=True)

print(f"Loading source: {src_path}")
src_img = Image.open(src_path).convert('RGBA')

# 1. Copy raw original 4096x4096 to project root and assets
shutil.copy2(src_path, os.path.join(base_dir, 'logo-4096x4096-transparent.png'))
shutil.copy2(src_path, os.path.join(assets_icon_dir, 'logo-4096x4096-transparent.png'))
shutil.copy2(src_path, os.path.join(base_dir, 'assets', 'logo.png'))

# 2. Generate high-quality resampled PNGs
for size in [256, 512, 1024, 2048]:
    resized = src_img.resize((size, size), Image.Resampling.LANCZOS)
    out_png = os.path.join(assets_icon_dir, f'logo-{size}x{size}-transparent.png')
    resized.save(out_png, 'PNG', optimize=True)
    print(f"Generated {out_png}")

# 3. Create Multi-Resolution Windows ICO (256, 128, 64, 48, 32, 24, 16)
ico_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (24, 24), (16, 16)]
ico_destinations = [
    os.path.join(base_dir, 'SSJ_HoloMotion.ico'),
    os.path.join(base_dir, 'AirCommander', 'SSJ_HoloMotion.ico'),
    os.path.join(assets_icon_dir, 'SSJ_HoloMotion.ico'),
]

for dest in ico_destinations:
    src_img.save(dest, format='ICO', sizes=ico_sizes)
    print(f"Saved multi-resolution ICO to {dest} ({os.path.getsize(dest)} bytes)")

print("All logo files and ICOs updated successfully from logo-4096x4096-transparent.png!")
