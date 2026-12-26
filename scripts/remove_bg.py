from collections import deque
from pathlib import Path
from PIL import Image


def is_studio_bg(r: int, g: int, b: int, min_lum: int = 230, max_sat: int = 22) -> bool:
    return min(r, g, b) >= min_lum and (max(r, g, b) - min(r, g, b)) <= max_sat


def remove_white_background(
    input_path: Path, output_path: Path, min_lum: int = 238, max_sat: int = 16
) -> None:
    img = Image.open(input_path).convert("RGBA")
    w, h = img.size
    pixels = img.load()

    visited = bytearray(w * h)
    bg_mask = bytearray(w * h)
    queue: deque[tuple[int, int]] = deque()

    def try_enqueue(x: int, y: int) -> None:
        idx = y * w + x
        if visited[idx]:
            return
        visited[idx] = 1
        r, g, b, _ = pixels[x, y]
        if is_studio_bg(r, g, b, min_lum=min_lum, max_sat=max_sat):
            bg_mask[idx] = 1
            queue.append((x, y))

    for x in range(w):
        try_enqueue(x, 0)
        try_enqueue(x, h - 1)
    for y in range(h):
        try_enqueue(0, y)
        try_enqueue(w - 1, y)

    while queue:
        cx, cy = queue.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                try_enqueue(nx, ny)

    # Clear background pixels
    for y in range(h):
        for x in range(w):
            if bg_mask[y * w + x]:
                r, g, b, _ = pixels[x, y]
                pixels[x, y] = (r, g, b, 0)

    # 1px anti-halo edge feathering on boundary pixels
    boundary_updates: list[tuple[int, int, tuple[int, int, int, int]]] = []
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if bg_mask[y * w + x]:
                continue
            touches_bg = (
                bg_mask[(y - 1) * w + x]
                or bg_mask[(y + 1) * w + x]
                or bg_mask[y * w + (x - 1)]
                or bg_mask[y * w + (x + 1)]
            )
            if touches_bg:
                r, g, b, a = pixels[x, y]
                if is_studio_bg(r, g, b, min_lum=200, max_sat=26):
                    # Smoothly fade near-white fringe pixels
                    lum = (r + g + b) / 3.0
                    alpha = max(0, min(255, int((235 - lum) * 6)))
                    boundary_updates.append((x, y, (r, g, b, alpha)))

    for x, y, rgba in boundary_updates:
        pixels[x, y] = rgba

    # Auto-trim excess transparent padding while keeping 24px breathing room
    bbox = img.getbbox()
    if bbox:
        pad = 24
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(w, bbox[2] + pad)
        bottom = min(h, bbox[3] + pad)
        img = img.crop((left, top, right, bottom))

    img.save(output_path, "PNG", optimize=True)


def main() -> None:
    images_dir = Path(__file__).resolve().parent.parent / "public" / "images"
    targets = sorted(images_dir.glob("product-*.jpg"))
    if not targets:
        raise SystemExit(f"No product-*.jpg files found in {images_dir}")

    for src in targets:
        dst = src.with_suffix(".png")
        is_light_shoe = any(
            k in src.name for k in ("triple-white", "chalk-suede", "gum-sole")
        )
        if is_light_shoe:
            remove_white_background(src, dst, min_lum=244, max_sat=12)
        else:
            remove_white_background(src, dst, min_lum=236, max_sat=18)
        print(f"Converted {src.name} -> {dst.name}")


if __name__ == "__main__":
    main()
