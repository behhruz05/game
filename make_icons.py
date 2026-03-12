#!/usr/bin/env python3
"""
Generate PNG icons for Meteor Blast PWA.
Run once: python3 make_icons.py
Requires only Python 3 standard library.
"""
import struct, zlib, math, os

def write_png(path, size, draw):
    rows = bytearray()
    for y in range(size):
        rows.append(0)  # filter byte
        for x in range(size):
            r, g, b, a = draw(x, y, size)
            rows += bytes([
                max(0, min(255, r)),
                max(0, min(255, g)),
                max(0, min(255, b)),
                max(0, min(255, a)),
            ])

    def chunk(tag, data):
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', crc)

    ihdr = struct.pack('>IIBBBBB', size, size, 8, 6, 0, 0, 0)

    with open(path, 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n')
        f.write(chunk(b'IHDR', ihdr))
        f.write(chunk(b'IDAT', zlib.compress(bytes(rows), 6)))
        f.write(chunk(b'IEND', b''))

def draw(x, y, S):
    cx = cy = S / 2

    # ── Rounded square mask ──
    pad = S * 0.055
    cr  = S * 0.20
    x0, y0, x1, y1 = pad, pad, S - pad, S - pad

    def in_round_rect(px, py):
        if not (x0 <= px <= x1 and y0 <= py <= y1):
            return False
        corners = [(x0+cr,y0+cr),(x1-cr,y0+cr),(x1-cr,y1-cr),(x0+cr,y1-cr)]
        for (ccx,ccy) in corners:
            if px < ccx and py < ccy and math.hypot(px-ccx,py-ccy) > cr: return False
            if px > ccx and py < ccy and math.hypot(px-ccx,py-ccy) > cr: return False
            if px > ccx and py > ccy and math.hypot(px-ccx,py-ccy) > cr: return False
            if px < ccx and py > ccy and math.hypot(px-ccx,py-ccy) > cr: return False
        return True

    if not in_round_rect(x, y):
        return (0, 0, 0, 0)

    # ── Space background ──
    tx, ty = x/S, y/S
    bg_r = int(6 + tx*18 + ty*12)
    bg_g = int(5 + ty*10)
    bg_b = int(28 + tx*22 + ty*18)
    # Nebula tint
    neb = (math.sin(x*0.025)*math.cos(y*0.018)*0.5+0.5)
    bg_r = min(255, bg_r + int(neb*22))
    bg_b = min(255, bg_b + int(neb*35))

    # ── Stars ──
    h = ((x*1234567) ^ (y*7654321)) & 0xFFFF
    if h < 18:
        br = 140 + (h % 110)
        return (br, br, min(255, br+30), 200)

    # ── Rocket geometry ──
    rx, ry = cx, cy*0.95
    rw = S * 0.20
    rh = S * 0.50

    nose_y    = ry - rh/2
    nose_base = ry - rh*0.08

    def in_nose(px, py):
        if not (nose_y <= py <= nose_base): return False
        t = (py - nose_y) / (nose_base - nose_y + 0.001)
        return abs(px - rx) <= rw/2 * t

    body_top = ry - rh*0.08
    body_bot = ry + rh*0.30

    def in_body(px, py):
        return body_top <= py <= body_bot and abs(px - rx) <= rw/2

    fin_top = ry + rh*0.05
    fin_bot = ry + rh*0.30

    def in_fin(px, py):
        if not (fin_top <= py <= fin_bot): return False
        t = (py - fin_top) / (fin_bot - fin_top + 0.001)
        return rw/2 < abs(px - rx) <= rw/2 + rw*0.65*t

    nozzle_y   = ry + rh*0.30
    nozzle_hw  = rw * 0.38

    def in_nozzle(px, py):
        return abs(py - nozzle_y) <= rh*0.05 and abs(px - rx) <= nozzle_hw

    # Window
    win_y = ry - rh*0.09
    win_r = rw * 0.30
    win_d = math.hypot(x - rx, y - win_y)

    # Flame
    flame_cy = ry + rh*0.38
    flame_r  = rw * 0.62

    def flame(px, py):
        d = math.hypot(px - rx, py - flame_cy)
        if d > flame_r or py < nozzle_y: return None
        t = 1 - d / flame_r
        ty2 = max(0, (py - nozzle_y) / (flame_r + 0.001))
        return (int(250*t+220*(1-t)), int(90*ty2*t), 0, int(230*t))

    # ── Draw order ──
    fc = flame(x, y)
    if fc and y > nozzle_y:
        return fc

    if in_nozzle(x, y):
        return (55, 65, 81, 255)

    if win_d <= win_r:
        g = max(0, 1 - win_d/win_r)
        return (int(140+110*g), int(190+60*g), int(235+20*g), 255)

    if in_nose(x, y) or in_body(x, y):
        t2 = (x - (rx - rw/2)) / (rw + 0.001)
        return (int(190-t2*70), int(58-t2*20), int(237-t2*40), 255)

    if in_fin(x, y):
        return (76, 29, 149, 255)

    return (bg_r, bg_g, bg_b, 255)


os.makedirs('icons', exist_ok=True)

for size in [192, 512]:
    path = f'icons/icon-{size}.png'
    write_png(path, size, draw)
    print(f'✓ {path}')

write_png('icons/icon-maskable.png', 512, draw)
print('✓ icons/icon-maskable.png')
print('\nAll icons created!')
