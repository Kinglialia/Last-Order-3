"""Kiểm nhất quán chéo file cho bộ design v2 (chạy: python3 test_consistency.py)."""
import re, os, glob
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
F = {os.path.basename(p): open(p, encoding="utf-8").read() for p in sorted(glob.glob(D + "/0*.md"))}
BAL = F["02_Balance_Master_v2.md"]
res = []
def check(n, ok, d=""): res.append((n, ok, d))

# 1. Section ID Balance được dẫn ở file khác phải tồn tại trong Balance
ids_bal = set(re.findall(r"\b([A-Z][A-Z_]+_0\d)\b", BAL))
missing = {}
for fn, s in F.items():
    if fn.startswith("02"): continue
    for m in set(re.findall(r"`([A-Z][A-Z_]+_0\d)(?:\.[a-z_]+)?`", s)):
        if m not in ids_bal and not re.match(r"(FOR|HIL|SWA|PEA|RES|MAP|CITY|STATION)_", m):
            missing.setdefault(m, []).append(fn)
check("Mọi section ID Balance được dẫn đều tồn tại", not missing, str(missing))

# 2. Key dạng `SECTION.key` phải có key trong Balance
keys_bal = set(re.findall(r"\| ([a-z_]+)(?:\[[a-z_]+\])? \|", BAL))
keys_bal |= set(re.findall(r"`([a-z_]+)`", BAL))
miss_k = {}
for fn, s in F.items():
    if fn.startswith("02"): continue
    for sec, k in set(re.findall(r"`([A-Z][A-Z_]+_0\d)\.([a-z_]+)`", s)):
        if k not in keys_bal:
            miss_k.setdefault(f"{sec}.{k}", []).append(fn)
check("Mọi key SECTION.key được dẫn đều có trong Balance", not miss_k, str(miss_k))

# 3. Key trơn `key` ở Master v2 có trong Balance (chỉ key có dấu gạch dưới)
gdd = F["01_GDD_Master_v2.md"]
plain = set(k for k in re.findall(r"`([a-z]+_[a-z_]+)`", gdd))
ignore = {"unlocks_on_complete", "required_level", "prerequisite_orders", "completion_committed", "goods_mode",
          "is_mandatory", "order_id", "source_type", "source_id", "stat_key", "boar_demo_seen", "completion_events",
          "time_limit", "interaction_point", "station_id", "map_id"}
miss_p = sorted(k for k in plain - ignore if k not in keys_bal)
check("Key trơn trong Master v2 có trong Balance", not miss_p, str(miss_p))

# 4. Mã đơn chính có mặt ở World, Balance và đúng Map Spec
orders = {"FOR": "05_Map_M2_Rung_v2.md", "HIL": "06_Map_M3_Doi_Da_v2.md", "SWA": "07_Map_M4_Dam_Lay_v2.md", "PEA": "08_Map_M5_Dinh_Gio_v2.md"}
NORD = {"FOR": 7, "HIL": 7, "SWA": 8, "PEA": 9}  # lớp v3: 6/7/7/8/9 = 37 đơn
miss_o = []
for p, fn in orders.items():
    for i in range(1, NORD[p] + 1):
        oid = f"{p}_0{i}"
        if oid not in F["03_World_v2.md"]: miss_o.append(f"{oid}@World")
        if fn in F and oid not in F[fn]: miss_o.append(f"{oid}@{fn}")
        if fn not in F: miss_o.append(f"thiếu file {fn}")
M1 = "04_Map_M1_Dong_Co_v3.md"
for i in range(1, 7):
    oid = f"D0{i}"
    for fn in (M1, "01_GDD_Master_v2.md", "02_Balance_Master_v2.md", "03_World_v2.md"):
        if fn not in F: miss_o.append(f"thiếu file {fn}")
        elif not re.search(r"\b" + oid + r"\b", F[fn]): miss_o.append(f"{oid}@{fn}")
check("37 đơn chính có ở World và đúng Map Spec (D01–D06 có ở Master, Balance, World, Map)", not miss_o, str(sorted(set(miss_o))))

# 5. Cặp cửa map
pairs = [("05_Map_M2_Rung_v2.md", "ENTRY_FROM_MEADOW"), ("05_Map_M2_Rung_v2.md", "EXIT_TO_SWAMP"),
         ("05_Map_M2_Rung_v2.md", "STATION_FOREST"),
         ("06_Map_M3_Doi_Da_v2.md", "ENTRY_FROM_MEADOW"), ("06_Map_M3_Doi_Da_v2.md", "EXIT_TO_PEAK"),
         ("06_Map_M3_Doi_Da_v2.md", "STATION_HILLS"),
         ("07_Map_M4_Dam_Lay_v2.md", "ENTRY_FROM_FOREST"), ("07_Map_M4_Dam_Lay_v2.md", "STATION_SWAMP"),
         ("08_Map_M5_Dinh_Gio_v2.md", "ENTRY_FROM_HILLS"), ("08_Map_M5_Dinh_Gio_v2.md", "STATION_PEAK"),
         ("04_Map_M1_Dong_Co_v3.md", "EXIT_FOREST_W"), ("04_Map_M1_Dong_Co_v3.md", "EXIT_HILLS_E")]
miss_e = [f"{i}@{f}" for f, i in pairs if f not in F or i not in F[f]]
check("ID cửa/trạm khớp giữa các map", not miss_e, str(miss_e))

# 5b. Đồng Cỏ v3: tọa độ cửa khớp giữa Map Đồng Cỏ, World và map bên kia; không còn dấu vết v2
def door(text, did):
    m = re.search(did + r"[^\n(]*\((\d+);\s*(\d+)\)", text)
    return (m.group(1), m.group(2)) if m else None
bad_d = []
for did, other in (("EXIT_HILLS_E", "06_Map_M3_Doi_Da_v2.md"), ("EXIT_FOREST_W", "05_Map_M2_Rung_v2.md"), ("EXIT_TOWN_N", None)):
    want = door(F[M1], did)
    for fn in ("03_World_v2.md", other):
        if fn and door(F[fn], did) != want: bad_d.append(f"{did}: {fn} {door(F[fn], did)} != Map {want}")
check("Tọa độ cửa Đồng Cỏ khớp World và map bên kia", not bad_d, str(bad_d))
stale_v2 = {r"04_Map_M1_Dong_Co_v2": "tên file v2", r"farm sau D05": "farm ở D05", r"D05 đảm bảo Lv5": "Lv5 ở D05",
            r"chuỗi 25 đơn|Chuỗi 25 đơn": "25 đơn", r"năm đơn đầu": "năm đơn đầu"}
hits_v2 = [f"{fn}: {why}" for fn, t in F.items() if fn[:2] in ("01", "02", "03", "05", "06", "07", "08")
           for pat, why in stale_v2.items() if re.search(pat, t)]
check("Không còn mốc của Đồng Cỏ v2 trong Master, Balance, World, map khác", not hits_v2, str(hits_v2))
# Thưởng D01–D06 ở Balance khớp test_balance
tb = open(D + "/tests/test_balance.py", encoding="utf-8").read()
bad_r = []
for oid, g, x in re.findall(r"\| (D0\d) \| (\d+) \| (\d+) \|", BAL):
    if f'"{oid}": {g}' not in tb.split("GOLD = ")[1].split("\n")[0]: bad_r.append(f"Gold {oid}={g}")
    if f'"{oid}": {x}' not in tb.split("XP = ")[1].split("\n")[0]: bad_r.append(f"XP {oid}={x}")
check("Gold/XP D01–D06 trong test_balance khớp Balance", not bad_r and len(re.findall(r"\| (D0\d) \| \d+ \| \d+ \|", BAL)) == 6, str(bad_r))

# 6. Thuật ngữ đã bỏ không còn dùng như luật đang hiệu lực
stale = {r"Nghỉ ngơi": "ghế công viên (C2)", r"portal_cooldown\s*\|\s*600": "portal 600 s (C1)",
         r"Thịt chung(?! )": "Thịt chung (C7)", r"\bkho thú\b": "kho thú (C7)", r"cấp 2 nhiều mục tiêu": "cấp quả (C3)",
         r"set bonus|bonus set": "set bonus (C5)", r"city_park_": "ghế (C2)", r"Gây hấn \+ Fear": "C02 (C4)"}
allow = ("bỏ", "Bỏ", "không", "Không", "C1", "C2", "C3", "C4", "C5", "C7", "thay", "→")
hits = []
for fn, s in F.items():
    if fn.startswith("00"): continue
    for line in s.split("\n"):
        for pat, why in stale.items():
            if re.search(pat, line) and not any(a in line for a in allow):
                hits.append(f"{fn}: {why}: {line.strip()[:90]}")
check("Không còn luật cũ đã bỏ", not hits, "\n      ".join(hits))

# 7. Mọi quái mới dùng đúng Balance ID ở map của nó
mon = {"05_Map_M2_Rung_v2.md": "WOLF_FOREST_01", "06_Map_M3_Doi_Da_v2.md": "RHINO_HILLS_01",
       "07_Map_M4_Dam_Lay_v2.md": "FROG_SWAMP_01", "08_Map_M5_Dinh_Gio_v2.md": "GUARD_PEAK_01"}
miss_m = [f"{m}@{f}" for f, m in mon.items() if f not in F or m not in F[f]]
check("Map Spec dùng đúng Balance ID quái mới", not miss_m, str(miss_m))

# 8. Ớt không là lời giải bắt buộc (heuristic: dòng có 'Ớt' và 'bắt buộc' mà không có 'không')
chili = []
for fn, s in F.items():
    for line in s.split("\n"):
        if re.search(r"\bỚt\b|\bớt\b", line) and "bắt buộc" in line and "không" not in line.lower():
            chili.append(f"{fn}: {line.strip()[:90]}")
check("Ớt không bị ghi là bắt buộc", not chili, "\n      ".join(chili))

# 9. CFG của test_balance khớp Balance (một số key chính)
spot = {"chase_speed | 7,2": "Sói 7,2", "chase_speed | 7,4": "Lính 7,4", "charge_distance | 10 m": "lợn lòi 10",
        "target_acquisition_radius | 11": "tầm nhận 11", "duration | 3,0 s": "Fear 3", "duration | 8,0 s": "Sleep 8"}
miss_s = [v for k, v in spot.items() if k not in BAL]
check("Số trong test_balance khớp Balance v2", not miss_s, str(miss_s))

w = max(len(n) for n, _, _ in res); fails = 0
for n, ok, d in res:
    print(("PASS" if ok else "FAIL"), n.ljust(w), "|", d if not ok else "")
    fails += not ok
print(f"\n{len(res)-fails}/{len(res)} PASS")
