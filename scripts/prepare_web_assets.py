from __future__ import annotations

import json
from pathlib import Path
from typing import Iterable, Tuple

from PIL import Image, ImageDraw, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ASSETS_DIR = ROOT / "assets"
MANIFEST_PATH = ASSETS_DIR / "manifest.json"
OUTPUT_DIR = ROOT / "site-assets"

ROLE_OUTPUTS = {
    "approval_timeline": "approval-timeline.png",
    "requisition_details": "requisition-details.png",
    "route_map": "route-map.png",
    "reports_dashboard": "reports-dashboard.png",
    "dashboard_blur": "dashboard-blur.png",
    "dashboard_ai_overlay": "dashboard-ai-overlay.png",
    "drivers_screen": "drivers-screen.png",
    "vehicles_screen": "vehicles-screen.png",
    "messages_screen": "messages-screen.png",
    "analytics_screen": "analytics-screen.png",
    "requisitions_screen": "requisitions-screen.png",
    "dashboard_greeting": "dashboard-greeting.png",
    "user_management": "user-management.png",
    "ai_assistant": "ai-assistant.png",
}


def rgba(hex_value: str, alpha: int = 255) -> Tuple[int, int, int, int]:
    value = hex_value.lstrip("#")
    return (
        int(value[0:2], 16),
        int(value[2:4], 16),
        int(value[4:6], 16),
        alpha,
    )


def clamp_crop(box: Iterable[int], size: Tuple[int, int]) -> Tuple[int, int, int, int]:
    left, top, right, bottom = [int(v) for v in box]
    left = max(0, min(left, size[0] - 2))
    top = max(0, min(top, size[1] - 2))
    right = max(left + 1, min(right, size[0]))
    bottom = max(top + 1, min(bottom, size[1]))
    return left, top, right, bottom


def open_rgba(path: Path) -> Image.Image:
    return Image.open(path).convert("RGBA")


def trim_alpha(img: Image.Image) -> Image.Image:
    alpha_box = img.getchannel("A").getbbox()
    if not alpha_box:
        return img
    return img.crop(alpha_box)


def rounded_mask(size: Tuple[int, int], radius: int) -> Image.Image:
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size[0], size[1]), radius=radius, fill=255)
    return mask


def contain(img: Image.Image, size: Tuple[int, int]) -> Image.Image:
    return ImageOps.contain(img, size, method=Image.Resampling.LANCZOS)


def shadow(
    layer: Image.Image,
    blur_radius: int = 18,
    offset: Tuple[int, int] = (0, 18),
    color: Tuple[int, int, int, int] = (16, 24, 34, 56),
) -> Image.Image:
    width, height = layer.size
    canvas = Image.new("RGBA", (width + blur_radius * 2, height + blur_radius * 2), (0, 0, 0, 0))
    shade = Image.new("RGBA", layer.size, color)
    shade.putalpha(layer.getchannel("A"))
    canvas.alpha_composite(shade, (blur_radius + offset[0], blur_radius + offset[1]))
    canvas = canvas.filter(ImageFilter.GaussianBlur(blur_radius / 2))
    canvas.alpha_composite(layer, (blur_radius, blur_radius))
    return canvas


def make_logo_badge(logo_art: Image.Image) -> Image.Image:
    badge = Image.new("RGBA", (360, 360), (0, 0, 0, 0))
    draw = ImageDraw.Draw(badge)
    draw.ellipse((18, 18, 342, 342), fill=rgba("#FFFFFF"), outline=rgba("#F2A20C"), width=10)
    crest = contain(trim_alpha(logo_art), (228, 228))
    badge.alpha_composite(crest, ((360 - crest.size[0]) // 2, (360 - crest.size[1]) // 2))
    return shadow(badge)


def main() -> None:
    if not MANIFEST_PATH.exists():
        raise FileNotFoundError(f"Manifest not found: {MANIFEST_PATH}")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    logo_source = ASSETS_DIR / manifest["logo"]["source"]
    logo = open_rgba(logo_source)
    logo_mark = logo.crop(clamp_crop(manifest["logo"]["crop"], logo.size))
    logo_mark.save(OUTPUT_DIR / "logo-mark.png", format="PNG", optimize=True)
    logo_badge = make_logo_badge(logo)
    logo_badge.save(OUTPUT_DIR / "logo-badge.png", format="PNG", optimize=True)
    logo_mark.save(OUTPUT_DIR / "favicon.png", format="PNG", optimize=True)

    asset_map: dict[str, str] = {
        "logoMark": "site-assets/logo-mark.png",
        "logoBadge": "site-assets/logo-badge.png",
        "favicon": "site-assets/favicon.png",
    }

    for role, output_name in ROLE_OUTPUTS.items():
        spec = manifest["screens"][role]
        source_path = ASSETS_DIR / spec["source"]
        image = open_rgba(source_path)
        cropped = image.crop(clamp_crop(spec["crop"], image.size))
        out_path = OUTPUT_DIR / output_name
        cropped.save(out_path, format="PNG", optimize=True)
        asset_map[role] = f"site-assets/{output_name}"

    (OUTPUT_DIR / "asset-map.json").write_text(
        json.dumps(asset_map, indent=2),
        encoding="utf-8",
    )
    print(f"Prepared website assets in: {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
