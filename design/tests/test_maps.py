"""Kiểm hình học Map Spec v2 (và Đồng Cỏ v3) độc lập với số tự ghi trong spec (chạy: python3 test_maps.py).
Đọc tọa độ NPC (mục 5) và anchor quái (mục 8) từ chính file Map Spec, đọc bán kính từ Balance v2,
rồi tự tính lại khoảng cách. Không tin con số khoảng cách tác giả spec ghi sẵn."""
import re, os, math
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
BAL = open(D + "/02_Balance_Master_v2.md", encoding="utf-8").read()
res = []
def check(n, ok, d=""): res.append((n, ok, d))
num = lambda t: float(t.replace(",", "."))

def section(text, sid):
    """Bảng key của một Balance ID (từ tiêu đề chứa ID tới tiêu đề kế)."""
    m = re.search(r"###[^\n]*" + sid + r"[^\n]*\n(.*?)(?=\n###? )", text, re.S)
    return m.group(1) if m else ""
def bal(sid, key):
    m = re.search(r"\| " + key + r" \| ([\d,]+)", section(BAL, sid))
    return num(m.group(1)) if m else None

# Bán kính "vùng nguy hiểm" đối với điểm đứng NPC, tính từ anchor quái.
# Quái đuổi: vùng = home_leash_radius (bỏ rượt trước khi tới khách).
# Quái đứng (Ong): roam + firing_range. Tê Giác: lãnh thổ + detection (bảo thủ).
THREAT = {
    "GOBLIN_MEADOW_01": bal("GOBLIN_MEADOW_01", "home_leash_radius"),
    "BOAR_MEADOW_01": bal("BOAR_MEADOW_01", "home_leash_radius"),
    "WOLF_FOREST_01": bal("WOLF_FOREST_01", "home_leash_radius"),
    "WOLF_ALPHA_FOREST_01": bal("WOLF_ALPHA_FOREST_01", "home_leash_radius"),
    "BOAR_TUSK_FOREST_01": bal("BOAR_TUSK_FOREST_01", "home_leash_radius"),
    "GUARD_PEAK_01": bal("GUARD_PEAK_01", "home_leash_radius"),
    "GUARD_CAPTAIN_PEAK_01": bal("GUARD_CAPTAIN_PEAK_01", "home_leash_radius"),
    "WOLF_SNOW_PEAK_01": bal("WOLF_SNOW_PEAK_01", "home_leash_radius"),
    "BEE_GUARD_MEADOW_01": bal("BEE_GUARD_MEADOW_01", "normal_roam_radius") + bal("BEE_GUARD_MEADOW_01", "firing_range"),
    "RHINO_HILLS_01": bal("RHINO_HILLS_01", "home_leash_radius") + bal("RHINO_HILLS_01", "detection_radius"),
    "RHINO_ALPHA_HILLS_01": bal("RHINO_ALPHA_HILLS_01", "home_leash_radius") + bal("RHINO_ALPHA_HILLS_01", "detection_radius"),
    "RHINO_BLACK_HILLS_01": bal("RHINO_BLACK_HILLS_01", "home_leash_radius") + bal("RHINO_BLACK_HILLS_01", "detection_radius"),
    # Ếch nhảy về lá súng sau mỗi đòn (Balance 4.3) nên vùng = max(detection, tầm bắt đầu nhảy) quanh anchor
    "FROG_SWAMP_01": max(bal("FROG_SWAMP_01", "detection_radius"), bal("FROG_SWAMP_01", "hop_attack_start_distance")),
    "FROG_KING_SWAMP_01": bal("FROG_KING_SWAMP_01", "detection_radius"),
    "GOBLIN_SHAMAN_SWAMP_01": bal("GOBLIN_SHAMAN_SWAMP_01", "home_leash_radius"),
    # Chín loài thêm (30/11/2026): loài đuổi = leash; loài giữ chỗ = leash + detection; Cú như Ong
    "SQUIRREL_MEADOW_01": bal("SQUIRREL_MEADOW_01", "home_leash_radius"),
    "BEAR_FOREST_01": bal("BEAR_FOREST_01", "home_leash_radius"),
    "CROC_SWAMP_01": bal("CROC_SWAMP_01", "home_leash_radius"),
    "FOX_PEAK_01": bal("FOX_PEAK_01", "home_leash_radius"),
    "HEDGEHOG_FOREST_01": bal("HEDGEHOG_FOREST_01", "home_leash_radius") + bal("HEDGEHOG_FOREST_01", "detection_radius"),
    "RHINO_CALF_HILLS_01": bal("RHINO_CALF_HILLS_01", "home_leash_radius") + bal("RHINO_CALF_HILLS_01", "detection_radius"),
    "TORTOISE_HILLS_01": bal("TORTOISE_HILLS_01", "home_leash_radius") + bal("TORTOISE_HILLS_01", "detection_radius"),
    "CRAB_SWAMP_01": bal("CRAB_SWAMP_01", "home_leash_radius") + bal("CRAB_SWAMP_01", "detection_radius"),
    "OWL_PEAK_01": bal("OWL_PEAK_01", "normal_roam_radius") + bal("OWL_PEAK_01", "firing_range"),
}
check("Đọc được bán kính mọi loài từ Balance", all(THREAT.values()), str(THREAT))

COORD = re.compile(r"\((\d+(?:,\d+)?);\s*(\d+(?:,\d+)?)\)")
def rows(text, start, end):
    m = re.search(r"\n## " + start + r"\..*?(?=\n## " + end + r"\.)", text, re.S)
    return [l for l in (m.group(0) if m else "").split("\n") if l.startswith("|")]

maps = ["05_Map_M2_Rung_v2.md", "06_Map_M3_Doi_Da_v2.md", "07_Map_M4_Dam_Lay_v2.md", "08_Map_M5_Dinh_Gio_v2.md"]
all_close, report = [], []
for fn in maps:
    s = open(D + "/" + fn, encoding="utf-8").read()
    # NPC: cột có tiêu đề chứa "NPC đứng" hoặc "Điểm đứng NPC"
    npcs, col = {}, None
    for l in rows(s, "5", "6"):
        cells = [c.strip() for c in l.strip("|").split("|")]
        if col is None and any("đứng" in c for c in cells):
            col = next(i for i, c in enumerate(cells) if "đứng" in c); continue
        if col is not None and re.match(r"N(PC)?_", cells[0]) and "GATE" not in cells[0]:
            m = COORD.search(cells[col])
            if m: npcs[cells[0]] = (num(m.group(1)), num(m.group(2)))
    mons = []
    for l in rows(s, "8", "9"):
        cells = [c.strip() for c in l.strip("|").split("|")]
        if len(cells) > 2 and cells[1] in THREAT:
            for x, z in COORD.findall(cells[2]):
                mons.append((cells[0], cells[1], (num(x), num(z))))
    check(f"{fn[:6]}: đọc được NPC và quái", len(npcs) >= 5 and len(mons) >= 5, f"{len(npcs)} NPC, {len(mons)} quái")
    for nid, p in npcs.items():
        worst = min(((math.dist(p, a) - THREAT[b], mid, b, math.dist(p, a)) for mid, b, a in mons))
        report.append(f"{fn[:6]} {nid:16s} gần nhất {worst[1]:8s} {worst[3]:5.1f} m, biên {worst[0]:+5.1f} m")
        if worst[0] < 0: all_close.append(f"{nid}-{worst[1]} {worst[3]:.1f} m < {THREAT[worst[2]]}")
check("Mọi khách đứng ngoài vùng nguy hiểm của mọi quái (tính lại)", not all_close, str(all_close))

# Spawn/trạm cách mọi quái ≥ map_entry_no_enemy_radius
nr = num(re.search(r"\| map_entry_no_enemy_radius \| ([\d,]+)", BAL).group(1))
near_entry = []
for fn in maps:
    s = open(D + "/" + fn, encoding="utf-8").read()
    mons = [(c[0], (num(x), num(z))) for l in rows(s, "8", "9")
            for c in [[t.strip() for t in l.strip("|").split("|")]] if len(c) > 2 and c[1] in THREAT
            for x, z in COORD.findall(c[2])]
    for l in rows(s, "4", "5"):
        m = re.search(r"\b(ENTRY_[A-Z_]+|STATION_[A-Z]+)\b", l); c = COORD.search(l)
        if m and c:
            p = (num(c.group(1)), num(c.group(2)))
            d, mid = min((math.dist(p, a), mid) for mid, a in mons)
            if d < nr: near_entry.append(f"{fn[:6]} {m.group(1)}-{mid} {d:.1f} m")
check("Spawn/trạm cách mọi quái ≥ map_entry_no_enemy_radius (tính lại)", not near_entry, str(near_entry))

# (khối Đồng Cỏ v3 ở cuối file, sau khi có pr/gap)

# Luật chắn thân: khe giữa thân và vách < body_block_gap thì chắn
pr = num(re.search(r"\| body_radius \| ([\d,]+)", BAL).group(1))
gap = 2 * pr
goat_r = bal("RHINO_HILLS_01", "body_radius")
def blocks(width, n):  # n tê giác dàn đều trong khe
    return (width - n * 2 * goat_r) / (n + 1) < gap
cases = {"1 tê giác khe 2,0": (2.0, 1, True), "1 tê giác khe 2,4": (2.4, 1, True), "1 tê giác khe 4,0": (4.0, 1, False),
         "2 tê giác đèo 3,5": (3.5, 2, True), "3 tê giác dốc 5,4": (5.4, 3, True)}
bad = [k for k, (w, n, want) in cases.items() if blocks(w, n) != want]
check("Chắn thân Tê Giác đúng như Map Đồi Đá/Đỉnh Gió giả định", not bad, str(bad))

# Bài chuồng FOR_03: Slow không đủ, Fear đủ
cage = num(re.search(r"\| cage_open_duration \| ([\d,]+)", BAL).group(1))
fear = num(re.search(r"\| FX_FEAR \| duration \| ([\d,]+)", BAL).group(1)) if re.search(r"\| FX_FEAR \| duration", BAL) else 3.0
gob_chase = bal("GOBLIN_MEADOW_01", "chase_speed")
slow_hit_time = (3.9 - 0) / (gob_chase * 0.5) + 0  # Goblin bị Slow từ 3,9 m tới chạm
check("FOR_03: Slow không đủ mở chuồng, Fear đủ", slow_hit_time < cage < fear,
      f"slow {slow_hit_time:.2f} < cage {cage} < fear {fear}")

# Ếch: người đứng yên lúc vòng khóa có kịp chạy ra không
fw, lock, travel, rad = (bal("FROG_SWAMP_01", k) for k in ("hop_attack_windup", "aim_locked_last", "hop_travel_time", "hop_impact_radius"))
run = 5.5
t_escape = rad / run
check("Ếch: từ lúc khóa tới lúc đập đủ chạy ra khỏi vòng", lock + travel > t_escape + 0.3,
      f"{lock + travel:.1f} s > {t_escape:.2f} s + 0,3 s phản xạ")

# Cống Đầm Lầy: quay 1 s + bước 1 m trong Stun 2 s
stun = 2.0
turn = num(re.search(r"\| sluice_turn_duration \| ([\d,]+)", BAL).group(1))
off = num(re.search(r"\| sluice_interaction_offset \| ([\d,]+)", BAL).group(1))
check("SWA_02: quay cống vừa trong cửa sổ Stun", turn + off / run < stun, f"{turn + off / run:.2f} s < {stun} s")

# Lính được gọi: horn_radius ≥ leash để gọi được cả cặp/trại
check("Tù và gọi xa hơn leash (lính được gọi phải vượt leash)", bal("GUARD_PEAK_01", "horn_radius") > bal("GUARD_PEAK_01", "home_leash_radius"))

# ===================== Đồng Cỏ v3 (M1): đọc từ chính 04_Map_M1_Dong_Co_v3.md =====================
M1FN = "04_Map_M1_Dong_Co_v3.md"
s1 = open(D + "/" + M1FN, encoding="utf-8").read()
cellsof = lambda l: [c.strip() for c in l.strip("|").split("|")]
pt = lambda m: (num(m[0]), num(m[1]))
DETECT = {k: bal(k, "detection_radius") for k in ("GOBLIN_MEADOW_01", "BEE_GUARD_MEADOW_01", "BOAR_MEADOW_01", "SQUIRREL_MEADOW_01")}
def seg_dist(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz))) if (dx or dz) else 0
    return math.dist(p, (a[0] + t * dx, a[1] + t * dz))
path_dist = lambda p, path: min(seg_dist(p, a, b) for a, b in zip(path, path[1:]))
plen = lambda path: sum(math.dist(a, b) for a, b in zip(path, path[1:]))

m1_npc = {c[0]: pt(COORD.search(c[3]).groups()) for c in map(cellsof, rows(s1, "6", "7")) if re.fullmatch(r"N0\d", c[0])}
m1_mon = {c[0]: (c[1], pt(COORD.search(c[2]).groups()), c[5]) for c in map(cellsof, rows(s1, "9", "10"))
          if len(c) > 5 and c[1] in THREAT}
m1_obs = {c[0]: pt(COORD.search(c[1]).groups()) for c in map(cellsof, rows(s1, "9", "10")) if c[0].startswith("OBS_")}
spawn1 = next(pt(COORD.search(l).groups()) for l in rows(s1, "4", "5") if "SPAWN_FROM_TOWN" in l)
m1_path = {}
for c in map(cellsof, rows(s1, "7", "8")):
    if not re.match(r"(PATH|RETURN|LANE)_", c[0]): continue
    pts = []
    for tok in c[1].split("→"):
        if "HUB" in tok:
            hub = m1_path["PATH_HUB"]; pts += hub[::-1] if "ngược" in tok else hub
        else:
            m = COORD.search(tok)
            if m: pts.append(pt(m.groups()))
    m1_path[c[0]] = pts
kinds = {"G": "GOBLIN_MEADOW_01", "O": "BEE_GUARD_MEADOW_01", "H": "BOAR_MEADOW_01", "Sóc": "SQUIRREL_MEADOW_01"}
count = {k: sum(1 for b, _, _ in m1_mon.values() if b == v) for k, v in kinds.items()}
check("M1: đọc được 6 khách, 15–20 quái (anh chốt 30/11), 10 điểm quan sát, 6 tuyến đi và 6 lối về",
      len(m1_npc) == 6 and 15 <= len(m1_mon) <= 20 and len(m1_obs) == 10
      and all(f"PATH_D0{i}" in m1_path and f"RETURN_D0{i}" in m1_path for i in range(1, 7)),
      f"{len(m1_npc)} khách, {len(m1_mon)} quái {count}, {len(m1_obs)} OBS, {len(m1_path)} polyline")
check("M1 loài thêm: 4 loài, đúng một Sóc Trộm Hạt và nó không thuộc đơn bắt buộc nào", count == {"G": 7, "O": 7, "H": 5, "Sóc": 1}
      and all(not g.startswith("D0") for b, _, g in m1_mon.values() if b == "SQUIRREL_MEADOW_01"), str(count))

worst_npc = {n: min((math.dist(p, a) - THREAT[b], mid) for mid, (b, a, _) in m1_mon.items()) for n, p in m1_npc.items()}
check("M1: mọi khách đứng ngoài vùng nguy hiểm của mọi quái", all(v[0] > 0 for v in worst_npc.values()),
      ", ".join(f"{n} {v[1]} {v[0]:+.1f}" for n, v in worst_npc.items()))
for n, v in worst_npc.items(): report.append(f"04_Map {n:16s} gần nhất {v[1]:8s} biên {v[0]:+5.1f} m")
ds, mids = min((math.dist(spawn1, a), mid) for mid, (_, a, _) in m1_mon.items())
check("M1: spawn cách mọi quái ≥ map_entry_no_enemy_radius", ds >= nr, f"gần nhất {mids} {ds:.1f} m ≥ {nr}")
worst_obs = min((math.dist(p, a) - DETECT[b], n, mid) for n, p in m1_obs.items() for mid, (b, a, _) in m1_mon.items())
check("M1: mọi điểm quan sát ngoài tầm phát hiện", worst_obs[0] > 0, f"biên nhỏ nhất {worst_obs[0]:+.1f} m ({worst_obs[1]} với {worst_obs[2]})")
worst_ret = min((path_dist(a, path) - DETECT[b], pid, mid) for pid, path in m1_path.items() if pid.startswith("RETURN_")
                for mid, (b, a, _) in m1_mon.items())
check("M1: mọi lối về ngoài tầm phát hiện của mọi quái", worst_ret[0] > 0, f"biên nhỏ nhất {worst_ret[0]:+.1f} m ({worst_ret[1]} với {worst_ret[2]})")

# Tuyến mỗi đơn chỉ lọt vào tầm phát hiện của quái thuộc đơn đó (D02 đi lại đoạn G01; D05 có H05A là chuồng nhầm)
stray, on_route = [], {}
for i in range(1, 7):
    oid = f"D0{i}"; path = m1_path[f"PATH_{oid}"]
    inside = [mid for mid, (b, a, grp) in m1_mon.items() if path_dist(a, path) < DETECT[b]]
    on_route[oid] = sum(1 for mid in inside if m1_mon[mid][2] == oid)
    stray += [f"{oid}:{mid}" for mid in inside if m1_mon[mid][2] != oid and not (oid == "D02" and mid == "G01")]
check("M1: tuyến mỗi đơn không lọt vào tầm phát hiện của quái ngoài đơn", not stray, str(stray))
owned = {f"D0{i}": sum(1 for _, _, g in m1_mon.values() if g == f"D0{i}") for i in range(1, 7)}
check("M1: số quái bắt buộc theo đơn là 1/2/3/1/3/5 và D01–D02 không quá 2 con mới", list(owned.values()) == [1, 2, 3, 1, 3, 5],
      f"thuộc đơn {owned}; nằm trong tầm trên tuyến dẫn {on_route}")
lens = {k: plen(v) for k, v in m1_path.items() if k.startswith("PATH_D")}
check("M1: sáu tuyến đi dài 120–220 m", all(120 <= v <= 220 for v in lens.values()), ", ".join(f"{k[5:]} {v:.1f}" for k, v in lens.items()))

# Cổng đá và lối đá đôi: thân Goblin chắn kín; một con rời chỗ thì lối đôi hở đủ lọt
gob_r = bal("GOBLIN_MEADOW_01", "body_radius"); gates = []
for c in map(cellsof, rows(s1, "8", "9")):
    if re.match(r"(GATE_STONE|GAP)_", c[0]):
        w = num(re.search(r"([\d,]+) m", c[2]).group(1)); n = len(re.findall(r"G\d\d[AB]?", c[3]))
        sealed = (w - n * 2 * gob_r) / (n + 1) < gap
        open_one = n == 1 or (w / 2 + (w / n) / 2 - gob_r) >= gap
        gates.append((c[0].split()[0], w, n, sealed and open_one))
check("M1: cổng đá và hai lối đá đôi bị thân Goblin chắn kín (khe < 0,7 m)", len(gates) == 3 and all(g[3] for g in gates), str(gates))

# Rào yếu: trong leash; điểm dụ trong tầm phát hiện, ngoài charge_start; cú lao từ điểm dụ tới được rào
leash_b, det_b, cs, cd = (bal("BOAR_MEADOW_01", k) for k in ("home_leash_radius", "detection_radius", "charge_start_distance", "charge_distance"))
fences = []
for c in map(cellsof, rows(s1, "8", "9")):
    m = re.search(r"([XZ]) = ([\d,]+); ([XZ]) ([\d,]+)\.\.([\d,]+)", c[1]) if c[0].startswith("FENCE_") and len(c) > 4 else None
    if not m: continue
    fixed, mid = num(m.group(2)), (num(m.group(4)) + num(m.group(5))) / 2
    centre = (fixed, mid) if m.group(1) == "X" else (mid, fixed)
    anchor = m1_mon[c[2]][1]; lure = COORD.search(c[4])
    ok = math.dist(anchor, centre) <= leash_b
    if lure:
        L = pt(lure.groups()); dl = math.dist(anchor, L)
        ok = ok and cs < dl < det_b and math.dist(L, centre) <= 3.0 and cs + math.dist(L, centre) <= cd
    fences.append((c[0], round(math.dist(anchor, centre), 1), ok))
check("M1: sáu rào yếu nằm trong leash lợn lòi, điểm dụ trong tầm phát hiện và cú lao tới được rào",
      len(fences) == 6 and all(f[2] for f in fences), str(fences))
# Cuối đoạn Goblin của D06, điểm quan sát kế nằm ngoài leash
g6 = min(math.dist(m1_obs["OBS_H06"], m1_mon[g][1]) for g in ("G06A", "G06B"))
check("M1: Goblin D06 bỏ rượt trước điểm quan sát lợn lòi", g6 > THREAT["GOBLIN_MEADOW_01"], f"{g6:.1f} m > leash {THREAT['GOBLIN_MEADOW_01']}")

# Đơn bảng buộc qua một đoạn quen (Map Đồng Cỏ 10.2): tuyến dẫn của từng khách lọt vào tầm quái đã khai
m102 = re.search(r"\n## 10\.2 .*?(?=\n## 11\.)", s1, re.S).group(0)
bad_b, seen_b = [], 0
for c in (cellsof(l) for l in m102.split("\n") if l.startswith("| N0")):
    seen_b += 1
    pid = re.search(r"PATH_\w+", c[2]).group(0); path = m1_path[pid]
    mons = re.findall(r"[GOH]\d\d[ABC]?", c[3])
    if not mons: bad_b.append(f"{c[0][:3]}: không khai quái")
    bad_b += [f"{c[0][:3]}:{mid} ngoài tầm" for mid in mons if path_dist(m1_mon[mid][1], path) >= DETECT[m1_mon[mid][0]]]
    L = plen(path); run_s = round(L / 5.5)
    if abs(L - num(re.search(r"([\d,]+) m", c[4]).group(1))) > 0.2: bad_b.append(f"{c[0][:3]}: dài {L:.1f}")
    if f"2 × {run_s} + 60 = {2 * run_s + 60} s" not in c[5]: bad_b.append(f"{c[0][:3]}: Gấp phải là {2 * run_s + 60} s")
check("M1: tuyến đơn bảng của cả sáu khách đi qua quái đã khai; độ dài và giờ Gấp khớp", seen_b == 6 and not bad_b, str(bad_b))

# ===================== Lớp v2 của M2–M5 (30/11/2026): số quái, khu tùy chọn, điểm quan sát, đơn bảng =====================
V2 = {"05_Map_M2_Rung_v2.md": (28, r"GT\d|WN\d|NH2|GM2"), "06_Map_M3_Doi_Da_v2.md": (28, r"BV2|BQ1|GD|RD2"),
      "07_Map_M4_Dam_Lay_v2.md": (36, r"GH\d|TC"), "08_Map_M5_Dinh_Gio_v2.md": (44, r"SW\d|CT\d")}
DET_ALL = {k: bal(k, "detection_radius") for k in THREAT}
def expand(tok):  # "F1–F3" -> F1,F2,F3 ; "W02A" giữ nguyên
    m = re.fullmatch(r"([A-Z]+)(\d+)–([A-Z]+)(\d+)", tok)
    return [f"{m.group(1)}{i}" for i in range(int(m.group(2)), int(m.group(4)) + 1)] if m else [tok]
for fn, (want, optpat) in V2.items():
    s = open(D + "/" + fn, encoding="utf-8").read(); tag = fn[:6]
    mons = {}
    for l in rows(s, "8", "9"):
        c = cellsof(l)
        if len(c) > 2 and c[1] in THREAT:
            ids = [x for t0 in re.split(r"\s*[,/]\s*", c[0]) for x in expand(t0.strip())]
            pts = COORD.findall(c[2])
            for i, m_ in enumerate(pts): mons[ids[i] if i < len(ids) else f"{c[0]}#{i}"] = (c[1], pt(m_))
    check(f"{tag} v2: đủ {want} quái, mọi dòng ghi có mặt từ lần vào đầu", len(mons) == want and
          not ("Có từ" in "\n".join(rows(s, "8", "9")) and re.search(r"\| (FOR|HIL|SWA|PEA)_0\d( mở)? \|\n", "\n".join(rows(s, "8", "9")) + "\n")), f"{len(mons)} quái")
    opt = {k: v for k, v in mons.items() if re.fullmatch(optpat, k)}
    # quái khu tùy chọn không lọt vào tầm phát hiện của bất kỳ tuyến/lối về nào ở mục 6
    intr = []
    for l in rows(s, "6", "7"):
        c = cellsof(l); pts = [pt(m_) for m_ in COORD.findall(c[1])] if len(c) > 1 else []
        if len(pts) < 2: continue
        intr += [f"{c[0][:14]}:{k}" for k, (b, a) in opt.items() if path_dist(a, pts) < DET_ALL[b]]
    check(f"{tag} v2: quái khu tùy chọn ({len(opt)}) nằm ngoài tầm phát hiện của mọi tuyến đơn chính và lối về", opt and not intr, str(intr))
    # điểm quan sát mới (dòng bảng bắt đầu bằng OBS_) ngoài tầm phát hiện
    obs_bad, nobs = [], 0
    for l in s.split("\n"):
        if l.startswith("| OBS_"):
            c = cellsof(l); m_ = COORD.search(c[1])
            if not m_: continue
            nobs += 1; p = pt(m_.groups())
            dd, k = min((math.dist(p, a) - DET_ALL[b], k) for k, (b, a) in mons.items())
            if dd <= 0: obs_bad.append(f"{c[0]}-{k} {dd:+.1f}")
    check(f"{tag} v2: {nobs} điểm quan sát mới ngoài tầm phát hiện", nobs >= 3 and not obs_bad, str(obs_bad))
    # đơn bảng: quái khai báo có thật, giờ Gấp = 2 × round(dài / 5,5) + 60
    sec = re.search(r"\n## 11\. .*?(?=\n## 12\.)", s, re.S).group(0); bad, nb = [], 0
    for l in sec.split("\n"):
        c = cellsof(l) if l.startswith("|") else []
        if len(c) == 6 and re.search(r"[\d,]+ m$", c[4]):
            nb += 1
            L = num(re.search(r"([\d,]+) m", c[4]).group(1)); r_ = round(L / 5.5)
            if f"2 × {r_} + 60 = {2 * r_ + 60} s" not in c[5]: bad.append(f"{c[0]}: Gấp phải là {2 * r_ + 60} s")
            named = [x for t0 in re.findall(r"\b[A-Z]{1,2}\d{1,2}[AB]?(?:–[A-Z]{1,2}\d{1,2})?\b", c[3]) for x in expand(t0)]
            if not named: bad.append(f"{c[0]}: không khai quái")
            bad += [f"{c[0]}: {x} không có trong mục 8" for x in named if x not in mons]
    check(f"{tag} v2: {nb} khách đơn bảng khai cổng đóng, quái gặp và giờ Gấp khớp", nb >= 4 and not bad, str(bad))
# Chuẩn chung: World khai đúng số quái từng map
wtxt = open(D + "/03_World_v2.md", encoding="utf-8").read()
row = next((l for l in wtxt.split("\n") if l.startswith("| Quái, có mặt từ lần vào đầu")), "")
check("World: bảng chuẩn map khai đúng số quái 20/28/28/36/44", cellsof(row)[2:] == ["20", "28", "28", "36", "44"], row)
# Fear có đứng hình: quãng chạy trốn vẫn đưa Goblin/Lợn Lòi ra ngoài leash
fz = num(re.search(r"\| hit_freeze_duration \| ([\d,]+)", BAL).group(1))
flee = (3.0 - fz) * 5.0
check("Fear trừ đứng hình vẫn đưa Goblin và Lợn Lòi ra ngoài leash", flee > THREAT["GOBLIN_MEADOW_01"] and flee > THREAT["BOAR_MEADOW_01"], f"{flee:.1f} m > 10 m")

# ===================== Lớp v3 "mạng đường" (30/11/2026): Rừng làm mẫu =====================
# Mở ở giữa, khóa ở nút: đoạn mở ngoài tầm mọi quái; đoạn có nút lọt đúng tầm quái đã khai;
# từ đơn thứ hai mỗi khách có >= 2 lối khác loài; không lối nào trống; kiện có mùi có một lối sạch mùi.
SPECIES = [("SQUIRREL", "Sóc"), ("HEDGEHOG", "Nhím"), ("BEAR", "Gấu"), ("CALF", "Tê Giác Non"), ("TORTOISE", "Rùa"), ("CRAB", "Cua"), ("CROC", "Cá Sấu"), ("FOX", "Cáo"), ("OWL", "Cú"), ("WOLF", "Sói"), ("GOBLIN", "Goblin"), ("BOAR", "Lợn Lòi"), ("BEE", "Ong"), ("RHINO", "Tê Giác"), ("FROG", "Ếch"), ("GUARD", "Lính")]
def rect_dist(p, x0, x1, z0, z1): return math.hypot(max(x0 - p[0], 0, p[0] - x1), max(z0 - p[1], 0, p[1] - z1))
def v3_layer(fn, tag, pre, want_kinds, n_orders, single, boss, area, min_edges, zone_word, npre=None, boss_order=None):
    npre = npre or "N_" + pre
    s3 = open(D + "/" + fn, encoding="utf-8").read()
    mon3 = {}
    for l in rows(s3, "8", "9"):
        c = cellsof(l)
        if len(c) > 2 and c[1] in THREAT:
            ids = [y for x in re.split(r"[/,]", c[0]) for y in expand(x.strip())]
            for i, m_ in enumerate(COORD.findall(c[2])): mon3[ids[i]] = (c[1], pt(m_))
    kinds = {}
    for b, _ in mon3.values():
        nm = next(n for k, n in SPECIES if k in b); kinds[nm] = kinds.get(nm, 0) + 1
    check(f"{tag} v3: {sum(want_kinds.values())} quái, {len(want_kinds)} loài {want_kinds}", kinds == want_kinds, str(kinds))
    path3, decl3 = {}, {}
    sec61 = re.search(r"\n### 6\.1 .*?(?=\n### 6\.2 )", s3, re.S).group(0)
    for l in rows(s3, "6", "7"):
        c = cellsof(l); pts = [pt(m_) for m_ in COORD.findall(c[1])] if len(c) > 1 else []
        if len(pts) < 2: continue
        pid = c[0].split(" ")[0]; path3[pid] = pts
        if len(c) == 3 and l in sec61:
            decl3[pid] = set() if c[2] == "Mở" else {x.strip() for x in c[2].split(",")}
    inside = lambda pts, f=1.0, only=None: {k for k, (b, a) in mon3.items() if (only is None or only(b)) and path_dist(a, pts) < DET_ALL[b] * f}
    bad_e = [f"{k}: khai {sorted(v)} đo {sorted(inside(path3[k]))}" for k, v in decl3.items() if inside(path3[k]) != v]
    check(f"{tag} v3: {len(decl3)} đoạn mạng đường, đoạn mở ngoài tầm mọi quái, đoạn có nút lọt đúng tầm quái đã khai",
          len(decl3) >= min_edges and not bad_e, "; ".join(bad_e))
    routes = {}
    sec62 = re.search(r"\n### 6\.2 .*?(?=\n## 7\.)", s3, re.S).group(0)
    bad_r = []
    for l in sec62.split("\n"):
        c = cellsof(l) if l.startswith("| " + npre) else []
        if len(c) < 7: continue
        segs = [x.strip() for x in c[3].split(",")]
        miss = [x for x in segs if x not in path3]
        got = set().union(*[inside(path3[x]) for x in segs if x in path3]) if segs else set()
        want = set() if c[4] == "—" else {x.strip() for x in c[4].split(",")}
        if miss or got != want: bad_r.append(f"{c[1]}{c[2]}: thiếu {miss} khai {sorted(want)} đo {sorted(got)}")
        routes.setdefault(c[1], []).append((c[2], segs, got, c[5], c[6]))
    check(f"{tag} v3: {sum(len(v) for v in routes.values())} lối ở bảng 6.2, quái gặp trên từng lối đúng như khai", len(routes) == n_orders and not bad_r, "; ".join(bad_r))
    empty = [f"{o}{r[0]}" for o, rs in routes.items() for r in rs if not r[2] and "khe vòng đèn" not in r[3]]
    check(f"{tag} v3: không có lối trống (mọi lối tới khách qua ít nhất một nút canh)", not empty, str(empty))
    last = boss_order or f"{pre}_0{n_orders}"
    multi_bad = [o for o, rs in routes.items() if o not in single and o != last and (len(rs) < 2 or len({r[3] for r in rs}) < 2)]
    check(f"{tag} v3: mỗi khách có ít nhất hai lối với bộ loài khác nhau (trừ {sorted(single) or 'không đơn nào'}; Boss là nút bắt buộc)", not multi_bad, str(multi_bad))
    check(f"{tag} v3: {last} mọi lối đều qua Boss {boss}", bool(routes.get(last)) and all(boss in r[2] for r in routes[last]), "")
    zones3 = []
    for l in s3.split("\n"):
        m_ = re.match(r"\| (ZONE_\w+) \| \(([\d,]+)–([\d,]+); ([\d,]+)–([\d,]+)\)", l)
        if m_: zones3.append((m_.group(1), *map(num, m_.groups()[1:])))
    zbad = [f"{z[0]}-{k} {rect_dist(a, *z[1:]) - DET_ALL[b]:+.1f}" for z in zones3 for k, (b, a) in mon3.items() if rect_dist(a, *z[1:]) <= DET_ALL[b]]
    zarea = sum((z[2] - z[1]) * (z[4] - z[3]) for z in zones3)
    check(f"{tag} v3: {len(zones3)} {zone_word} ngoài tầm phát hiện của mọi quái, tổng ≥ 10% diện tích map",
          len(zones3) >= 5 and not zbad and zarea >= 0.10 * area, f"{zarea:.0f} m²; {zbad}")
    npc3 = {}
    for l in rows(s3, "5", "6"):
        c = cellsof(l)
        cc = [x for x in c[3:5] if COORD.search(x)][:1] if c and c[0].startswith(npre) else []
        if cc: npc3[c[0].split(" ")[0]] = pt(COORD.search(cc[-1]).groups())
    worst = min((math.dist(p, a) - THREAT[b], n, k) for n, p in npc3.items() for k, (b, a) in mon3.items())
    check(f"{tag} v3: {n_orders} khách đều ngoài vùng nguy hiểm của mọi quái, kể cả Boss", len(npc3) == n_orders and worst[0] >= 0, f"{worst[1]}-{worst[2]} biên {worst[0]:+.1f} m")
    return routes, path3, inside

routes, path3, inside = v3_layer("05_Map_M2_Rung_v2.md", "M2", "FOR", {"Sói": 12, "Goblin": 3, "Lợn Lòi": 3, "Ong": 6, "Nhím": 2, "Gấu": 2}, 7, {"FOR_01"}, "BL", 160 * 135, 16, "trảng rừng thưa")
nofruit_bad = [o for o, rs in routes.items() if o not in ("FOR_04", "FOR_07") and not any(r[4].startswith("Có") for r in rs)]
check("M2 v3: mỗi khách (trừ bài C01 và Boss) có ít nhất một lối không tốn quả", not nofruit_bad, str(nofruit_bad))
smell = num(re.search(r"\| smell_detection_factor \| ([\d,]+)", BAL).group(1))
nose = lambda b: "WOLF" in b or "BOAR" in b or "FOX" in b
clean = [r[0] for r in routes.get("FOR_06", []) if not set().union(*[inside(path3[x], smell, nose) for x in r[1]])]
dirty = [r[0] for r in routes.get("FOR_06", []) if set().union(*[inside(path3[x], smell, nose) for x in r[1]])]
check("M2 v3: kiện có mùi (tầm Sói, Lợn Lòi × hệ số) có đúng một lối sạch mùi và hai lối bị ngửi thấy", clean == ["C"] and len(dirty) == 2, f"sạch {clean}, bị ngửi {dirty}")

routes, path3, inside = v3_layer("06_Map_M3_Doi_Da_v2.md", "M3", "HIL", {"Tê Giác": 11, "Ong": 7, "Lợn Lòi": 4, "Goblin": 2, "Tê Giác Non": 2, "Rùa": 2}, 7, set(), "SD", 180 * 120, 16, "sân và cao nguyên")
heavy_ok = [r[0] for r in routes.get("HIL_06", []) if "Lợn Lòi" not in r[3] and "Ong" not in r[3]]
check("M3 v3: kiện nặng (không Dash) có đúng một lối không gặp Lợn Lòi và Ong", heavy_ok == ["B"] and len(routes.get("HIL_06", [])) == 3, str(heavy_ok))
hs = num(re.search(r"\| heavy_speed_factor \| ([\d,]+)", BAL).group(1)) * 5.5
check("M3 v3: mang nặng vẫn qua kịp đèo 12 m trong cửa sổ sau bí ngô 3,5 s, nhưng chậm hơn đạn ong 7 m/s", 12 / hs < 3.5 and hs < 7, f"{12 / hs:.1f} s; {hs:.1f} m/s")

routes, path3, inside = v3_layer("07_Map_M4_Dam_Lay_v2.md", "M4", "SWA", {"Ếch": 20, "Goblin": 8, "Ong": 4, "Sói": 1, "Cua": 2, "Cá Sấu": 1}, 8, {"SWA_01"}, "OP", 200 * 130, 10, "gò, bến và đầm sen", "NPC_SWA")
ford = lambda r: any(x.startswith("E_FORD") for x in r[1])
dry = [r[0] for r in routes.get("SWA_06", []) if not ford(r)]; wet = [r[0] for r in routes.get("SWA_06", []) if ford(r)]
check("M4 v3: kiện sợ ướt có hai lối khô khác loài và một lối lội bị cấm", dry == ["A", "B"] and wet == ["C"], f"khô {dry}, lội {wet}")
noboar = [r[0] for r in routes.get("SWA_07", []) if "Cá Sấu" not in r[3]]
check("M4 v3: kiện nặng có đúng một lối không gặp Cá Sấu Bùn (lao như Lợn Lòi)", noboar == ["A"] and len(routes.get("SWA_07", [])) == 2, str(noboar))
fs = num(re.search(r"\| ford_speed_factor \| ([\d,]+)", BAL).group(1)) * hs
check("M4 v3: mang nặng trong lội nông vẫn nhanh hơn 2,1 m/s cần để thoát vòng bóng ếch, nhưng chậm hơn lợn lòi lao", 2.1 < fs < bal("BOAR_MEADOW_01", "charge_speed"), f"{fs:.1f} m/s")

routes, path3, inside = v3_layer("08_Map_M5_Dinh_Gio_v2.md", "M5", "PEA", {"Lính": 15, "Ếch": 8, "Sói": 7, "Ong": 3, "Tê Giác": 4, "Goblin": 2, "Lợn Lòi": 1, "Cáo": 2, "Cú": 2}, 9, {"PEA_02", "PEA_04"}, "DT", 220 * 120, 12, "sân, mỏm và bãi tuyết", "NPC_PEAK", "PEA_05")
s5 = open(D + "/08_Map_M5_Dinh_Gio_v2.md", encoding="utf-8").read()
ge3 = next(l for l in s5.split("\n") if l.startswith("| GE3 |")); m_ = re.search(r"X=(\d+), Z (\d+)↔(\d+)", ge3)
ends = [(float(m_.group(1)), float(m_.group(2))), (float(m_.group(1)), float(m_.group(3)))]
glow = num(re.search(r"\| glow_detection_factor \| ([\d,]+)", BAL).group(1)); gd = bal("GUARD_PEAK_01", "detection_radius")
dmin = min(path_dist(e, path3["E_KHE_DEN"]) for e in ends)
check("M5 v3: Khe Đèn ngoài vòng đèn GE3 ở cả hai đầu tuyến tuần, nhưng trong vòng đèn khi mang kiện phát sáng", gd < dmin < gd * glow, f"{dmin:.1f} m; vòng {gd} → {gd * glow}")
b7 = next(r for r in routes["PEA_07"] if r[0] == "B")
n1 = set().union(*[inside(path3[x], 1.0, nose) for x in b7[1]]); n2 = set().union(*[inside(path3[x], smell, nose) for x in b7[1]])
check("M5 v3: PEA_07 lối B không gặp Sói khi tay không, bị Sói WE5 ngửi thấy khi mang kiện có mùi", not n1 and n2 == {"WE5"}, f"thường {sorted(n1)}, có mùi {sorted(n2)}")
wet8 = [r[0] for r in routes.get("PEA_08", []) if any(x.startswith("E_FORD") for x in r[1])]
check("M5 v3: PEA_08 có đúng một lối lội (bị cấm) và hai lối khô khác loài", wet8 == ["B"] and len(routes["PEA_08"]) == 3 and len({r[3] for r in routes["PEA_08"] if r[0] != "B"}) == 2, str(wet8))
check("M5 v3: mọi lối của PEA_09 đều qua hai Goblin đường cáp; PEA_05 có hai đường lên", all({"GB1", "GB2"} <= r[2] for r in routes["PEA_09"]) and len(routes["PEA_05"]) == 2, "")

# ===================== Chín loài thêm (30/11/2026) =====================
NEW9 = ["SQUIRREL_MEADOW_01", "HEDGEHOG_FOREST_01", "BEAR_FOREST_01", "RHINO_CALF_HILLS_01", "TORTOISE_HILLS_01", "CRAB_SWAMP_01", "CROC_SWAMP_01", "FOX_PEAK_01", "OWL_PEAK_01"]
COMBO = {"BEAR_FOREST_01": "Gấu Mật", "TORTOISE_HILLS_01": "Rùa Đá", "CROC_SWAMP_01": "Cá Sấu", "OWL_PEAK_01": "Cú"}
used = {k: 0 for k in NEW9}
for fn in ["04_Map_M1_Dong_Co_v3.md"] + maps:
    txt = open(D + "/" + fn, encoding="utf-8").read()
    for l in txt.split("\n"):
        c = cellsof(l) if l.startswith("|") else []
        if len(c) > 2 and c[1] in used: used[c[1]] += len(COORD.findall(c[2]))
check("Loài thêm: cả 9 loài có mặt, tổng 16 con", all(used.values()) and sum(used.values()) == 16, str(used))
solo = []
for fn, pre in (("05_Map_M2_Rung_v2.md", "N_FOR"), ("06_Map_M3_Doi_Da_v2.md", "N_HIL"), ("07_Map_M4_Dam_Lay_v2.md", "NPC_SWA"), ("08_Map_M5_Dinh_Gio_v2.md", "NPC_PEAK")):
    txt = open(D + "/" + fn, encoding="utf-8").read(); per = {}
    for l in txt.split("\n"):
        c = cellsof(l) if l.startswith("| " + pre) else []
        if len(c) >= 7 and re.fullmatch(r"[A-C]", c[2]): per.setdefault(c[1], []).append(c[5])
    solo += [o for o, sp in per.items() if all(any(n in x for n in COMBO.values()) for x in sp)]
check("Loài thêm: không đơn nào mà mọi lối đều phải qua quái hai quả", not solo, str(solo))
# cửa sổ đi qua của loài giữ chỗ đủ cho khe 12 m ở 5,5 m/s (2,2 s) cộng 1 s phản xạ
win = {"Nhím": bal("HEDGEHOG_FOREST_01", "uncurl_delay") + bal("HEDGEHOG_FOREST_01", "avocado_roll_distance") / bal("HEDGEHOG_FOREST_01", "return_walk_speed"),
       "Rùa": bal("TORTOISE_HILLS_01", "flipped_duration"), "Cua": bal("CRAB_SWAMP_01", "flipped_duration")}
check("Loài thêm: cửa sổ sau quả đúng của Nhím, Rùa, Cua đủ đi qua (≥ 3,2 s)", all(v >= 3.2 for v in win.values()), str(win))
check("Loài thêm: cửa sổ nối quả của Rùa đủ một lần đổi slot và ném (≥ 2 s); Cá Sấu và Cú bằng thời gian Ướt",
      bal("TORTOISE_HILLS_01", "bait_eat_duration") >= 2 and bal("CROC_SWAMP_01", "mud_washed_duration") == 6 == bal("OWL_PEAK_01", "grounded_duration"), "")

# ===================== Quái khắc chế lẫn nhau (30/11/2026): tính lại khoảng cách từng cặp =====================
def anchors(fn):
    out = {}
    for l in open(D + "/" + fn, encoding="utf-8").read().split("\n"):
        c = cellsof(l) if l.startswith("|") else []
        if len(c) > 2 and re.fullmatch(r"[A-Z_]+_01", c[1]):
            ids = [x.strip() for x in c[0].split(",")]; ps = COORD.findall(c[2])
            if len(ids) == len(ps):
                for i, p in zip(ids, ps): out[i] = (c[1], (num(p[0]), num(p[1])))
    return out
MI = lambda k: bal("MONSTER_INTERACT_01", k)
A1, A2, A3, A4, A5 = (anchors(f) for f in ["04_Map_M1_Dong_Co_v3.md"] + maps)
dd = lambda A, a, b: math.dist(A[a][1] if isinstance(a, str) else a, A[b][1] if isinstance(b, str) else b)
gl, bf = bal("GOBLIN_MEADOW_01", "home_leash_radius"), bal("BEE_GUARD_MEADOW_01", "firing_range")
chg, hop = bal("BOAR_MEADOW_01", "charge_distance"), bal("FROG_SWAMP_01", "hop_attack_start_distance")
bait = MI("bait_throw_range") + MI("bait_smell_radius")
P = [("T1 M1 H05B→cọc O05", dd(A1, "H05B", "O05"), 0, chg), ("T8 M1 GR1↔GC6", dd(A1, "GR1", "GC6"), 0, MI("grudge_radius")),
     ("T2 M2 OC1→G03", dd(A2, "OC1", "G03"), 0, gl + bf), ("T5 M2 GM2→OB1", dd(A2, "GM2", "OB1"), 0, bal("BEAR_FOREST_01", "home_leash_radius") + MI("honey_switch_radius")),
     ("T6 M2 giàn→WN1", dd(A2, (128, 24), "WN1"), bal("WOLF_FOREST_01", "detection_radius"), bait),
     ("T9 M3 HV1↔GD", dd(A3, "HV1", "GD"), 0, chg), ("T2 M3 BT1→GM1", dd(A3, "BT1", "GM1"), 0, gl + bf), ("T2 M3 BT1→GM2", dd(A3, "BT1", "GM2"), 0, gl + bf),
     ("T3 M4 D1→OS1", dd(A4, "D1", "OS1"), 0, hop), ("T3 M4 D3→OS1", dd(A4, "D3", "OS1"), 0, hop), ("T4 M4 EV1→CU1", dd(A4, "EV1", "CU1"), 0, hop),
     ("T7 M5 giàn→CC1", dd(A5, (102, 108), "CC1"), bal("FOX_PEAK_01", "detection_radius") * 1.5, bait),
     ("T10 M5 WE5↔GE5 đầu tuần", dd(A5, "WE5", (168, 70)), 0, bal("WOLF_FOREST_01", "home_leash_radius") + bal("GUARD_PEAK_01", "detection_radius")),
     ("T11 M5 CT1→FP1", dd(A5, "CT1", "FP1"), 0, MI("owl_dive_radius"))]
bad = [f"{n} {d:.1f} không trong ({lo};{hi}]" for n, d, lo, hi in P if not lo < d <= hi]
check("Khắc chế: 14 khoảng cách của 11 cặp T1–T11 đều trong giới hạn Balance", not bad, "; ".join(bad) or " ".join(f"{n.split()[0]}:{d:.1f}" for n, d, _, _ in P))
check("Khắc chế: Đầm Lầy không còn ếch M2, có EV1 (số ếch 20 đã kiểm ở lớp v3)", "M2" not in A4 and "EV1" in A4, "")
check("Khắc chế: giàn mồi ngoài tầm phát hiện, mồi cầm tay ném tới được", MI("bait_smell_radius") <= min(bal("WOLF_FOREST_01", "home_leash_radius"), bal("FOX_PEAK_01", "home_leash_radius")), "")
SOFT = ("GOBLIN_MEADOW_01", "BOAR_MEADOW_01", "WOLF_FOREST_01", "BEAR_FOREST_01", "FOX_PEAK_01", "FROG_SWAMP_01")
reach = {}
for tag, A in (("M2", A2), ("M3", A3), ("M4", A4), ("M5", A5)):
    reach[tag] = sum(any(v[0] in SOFT and math.dist(v[1], b[1]) <= MI("swarm_max_distance") for v in A.values()) for b in A.values() if b[0] == "BEE_GUARD_MEADOW_01")
check("Chọc tổ (T12): mỗi map từ Rừng có ít nhất hai tổ lớn với quái da mềm hoặc ếch trong tầm đàn ong", all(v >= 2 for v in reach.values()), str(reach))
check("Chọc tổ (T12): đàn ong chậm hơn người chạy và kịp bay hết tầm trong thời gian bám",
      MI("swarm_speed") < num(re.search(r"\| run_speed \| ([\d,]+)", BAL).group(1)) and MI("swarm_speed") * MI("swarm_follow_duration") >= MI("swarm_max_distance"), "")

w = max(len(n) for n, _, _ in res); fails = 0
for n, ok, d in res:
    print(("PASS" if ok else "FAIL"), n.ljust(w), "|", d if (not ok or "đọc" in n.lower()) else d)
    fails += not ok
print("\nKhoảng cách khách tới quái gần nhất (đã trừ bán kính vùng nguy hiểm):")
print("\n".join("  " + r for r in report))
print(f"\n{len(res)-fails}/{len(res)} PASS")
