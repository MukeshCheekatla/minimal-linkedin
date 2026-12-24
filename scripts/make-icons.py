"""Generate Minimal LinkedIn icons: blue rounded square, white 'in'.

Pure-stdlib PNG writer (no Pillow needed). Run: python scripts/make-icons.py
"""
import struct, zlib, math, os

BLUE = (10, 102, 194)   # LinkedIn blue
WHITE = (255, 255, 255)

# Tiny 5x7 pixel font (lowercase i, n)
FONT = {
    "i": ["01110","01110","00000","00100","00100","00100","00100"],
    "n": ["00000","01110","10001","10001","10001","10001","10001"],
}

def make_png(path, size):
    cell = max(1, size // 13)
    glyph_w = 5 * cell
    gap = cell
    total_w = glyph_w * 2 + gap
    start_x = (size - total_w) // 2
    start_y = (size - 7 * cell) // 2
    radius = size * 0.18

    def inside_rounded(x, y):
        cx = min(max(x, radius), size - radius)
        cy = min(max(y, radius), size - radius)
        # distance to corner centers for the corner regions
        qx = min(x, size - 1 - x)
        qy = min(y, size - 1 - y)
        if qx < radius and qy < radius:
            ccx = radius if x < size / 2 else size - radius
            ccy = radius if y < size / 2 else size - radius
            return (x + 0.5 - ccx) ** 2 + (y + 0.5 - ccy) ** 2 <= radius ** 2
        return True

    def is_white(x, y):
        # letter 'i'
        lx, ly = x - start_x, y - start_y
        if 0 <= lx < glyph_w and 0 <= ly < 7 * cell:
            if FONT["i"][ly // cell][lx // cell] == "1":
                return True
        # letter 'n'
        lx2 = x - (start_x + glyph_w + gap)
        if 0 <= lx2 < glyph_w and 0 <= ly < 7 * cell:
            if FONT["n"][ly // cell][lx2 // cell] == "1":
                return True
        return False

    raw = bytearray()
    for y in range(size):
        raw.append(0)  # filter: none
        for x in range(size):
            if not inside_rounded(x, y):
                raw += bytes((0, 0, 0, 0))
            elif is_white(x, y):
                raw += bytes((*WHITE, 255))
            else:
                raw += bytes((*BLUE, 255))

    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 9))
    png += chunk(b"IEND", b"")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)
    print("wrote", path, size)

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    for s in (16, 48, 128):
        make_png(os.path.join(root, "public", "icons", f"icon{s}.png"), s)