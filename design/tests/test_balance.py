"""Kiểm thử số học cho bộ design v2 (chạy: python3 test_balance.py).
Mỗi test in PASS/FAIL và lý do. Số lấy từ 02_Balance_Master_v2.md (chép tay ở CFG; test_consistency.py kiểm CFG khớp file)."""
import itertools, math

CFG = dict(
    run=5.5, dash=3.5, dash_dur=0.25, dash_cd=3.0, accel=18.0,
    goblin_chase=6.5, wolf_chase=7.2, guard_chase=7.4,
    boots_iron=0.20, speed_potion=0.12,
    slow_red=0.5, slow_dur=4.0, fear_dur=3.0, flee_goblin=5.0, flee_wolf=6.0,
    stun_dur=2.0, sleep_dur=8.0, c01_down=4.0, blind_dur=4.0, wet_dur=6.0,
    wolf_los_lost=1.0, wolf_det=10.0, goblin_det=8.0, boar_det=9.0, bee_det=8.0, goat_det=6.0, frog_det=7.0, guard_det=7.0,
    push=3.0, push_dur=0.3, goat_down=2.0, goat_walk=2.0,
    frog_r=1.5, frog_lock=0.4, throw_small=0.35, throw_big=0.5,
    charge_dist=10.0, charge_start=6.0, lure_depth=3.0, boar_body=0.6, knock=4.0,
    target_radius=11.0, max_range=8.0, glove_iron=2.0,
)
XP = {"D01": 10, "D02": 15, "D03": 15, "D04": 20, "D05": 20, "D06": 20}  # Đồng Cỏ v3: sáu đơn
# Lớp v3 (30/11/2026): 6/7/7/8/9 = 37 đơn. XP mỗi đơn theo tier giữ nguyên; mốc level giãn ra.
NF, NH, NS, NP = 7, 7, 8, 9
for p, n in (("FOR", NF), ("HIL", NH)):
    for i in range(1, n + 1): XP[f"{p}_0{i}"] = 50
for i in range(1, NS + 1): XP[f"SWA_0{i}"] = 100
for i in range(1, NP + 1): XP[f"PEA_0{i}"] = 150
LEVEL_XP = {2: 10, 3: 40, 4: 60, 5: 100, 6: 250, 7: 400, 8: 550, 9: 700, 10: 800, 11: 1000, 12: 1200, 13: 1400,
            14: 1500, 15: 1600, 16: 1900, 17: 2200, 18: 2500, 19: 2800, 20: 2950}
GUARANTEE = {2: 1, 3: 3, 4: 4, 5: 6, 6: 9, 7: 12, 8: 15, 9: 18, 10: 20, 11: 22, 12: 24, 13: 26, 14: 27, 15: 28,
             16: 30, 17: 32, 18: 34, 19: 36, 20: 37}
GOLD = {"D01": 20, "D02": 30, "D03": 35, "D04": 40, "D05": 45, "D06": 60}
for p, n in (("FOR", NF), ("HIL", NH)):
    for i in range(1, n + 1): GOLD[f"{p}_0{i}"] = 100
for i in range(1, NS + 1): GOLD[f"SWA_0{i}"] = 180
for i in range(1, NP + 1): GOLD[f"PEA_0{i}"] = 280
GOLD["PEA_05"] = 500

MEADOW = ["D01", "D02", "D03", "D04", "D05", "D06"]
results = []
def check(name, ok, detail):
    results.append((name, ok, detail))

def level_of(xp):
    lv = 1
    for L, need in LEVEL_XP.items():
        if xp >= need: lv = max(lv, L)
    return lv

# 1. XP: mọi thứ tự hợp lệ của hai nhánh Rừng/Đồi Đá
def all_orders():
    M1 = MEADOW
    F = [f"FOR_0{i}" for i in range(1, NF + 1)]; H = [f"HIL_0{i}" for i in range(1, NH + 1)]
    S = [f"SWA_0{i}" for i in range(1, NS + 1)]; P = [f"PEA_0{i}" for i in (1, 2, 3, 4, 6, 7, 8, 9, 5)]
    # trộn F và H giữ thứ tự trong nhánh; SWA cần FOR_05 nên có thể chen trước khi xong HIL
    for pos in itertools.combinations(range(NF + NH), NF):
        mid = []; fi = hi = 0
        for k in range(NF + NH):
            if k in pos: mid.append(F[fi]); fi += 1
            else: mid.append(H[hi]); hi += 1
        yield M1 + mid + S + P

bad = 0; count = 0
for seq in all_orders():
    count += 1; xp = 0
    for n, o in enumerate(seq, 1):
        xp += XP[o]
        for L, g in GUARANTEE.items():
            if g == n and level_of(xp) < L: bad += 1
check("XP đảm bảo mốc level trên mọi thứ tự nhánh", bad == 0, f"{count} thứ tự, {bad} vi phạm")

# SWA cần Lv10 + FOR_05: với thứ tự đi hết Rừng trước, khi xong FOR_05 (đơn thứ 10) mới Lv?
seq = MEADOW + [f"FOR_0{i}" for i in range(1, NF + 1)]
lv = level_of(sum(XP[o] for o in seq))
check("Đầm Lầy gate Lv10 buộc xong cả hai nhánh tier 2 trên đường ít XP nhất", lv < 10,
      f"Đi hết Rừng trước: sau FOR_07 Lv{lv} (<10) → phải làm Đồi Đá hoặc đơn bảng trước khi vào Đầm Lầy")

# Lv6 (bếp) trước đơn sản xuất đầu tiên (đơn thứ 4 của nhánh đầu = đơn bắt buộc thứ >= 10)
worst = 99
for seq in all_orders():
    xp = 0
    for n, o in enumerate(seq, 1):
        if o in ("FOR_04", "HIL_04"):
            worst = min(worst, level_of(xp)); break
        xp += XP[o]
check("Bếp (Lv6) đã mở trước đơn sản xuất đầu tiên", worst >= 6, f"level thấp nhất khi nhận FOR_04/HIL_04 đầu tiên: Lv{worst}")

# Đồng Cỏ v3: Lv5 (cổng Rừng/Đồi Đá, +1 tim, farm) rơi đúng vào D06, không sớm hơn
xp5 = sum(XP[o] for o in MEADOW[:5]); xp6 = sum(XP[o] for o in MEADOW)
check("Đồng Cỏ: Lv5 đạt đúng lúc giao D06, chưa đạt sau D05", level_of(xp5) == 4 and level_of(xp6) == 5,
      f"sau D05 {xp5} XP = Lv{level_of(xp5)}; sau D06 {xp6} XP = Lv{level_of(xp6)}")
check("Chuỗi chính 37 đơn chạm level cap đúng đơn cuối", len(XP) == 37 and level_of(sum(XP.values())) == 20 and level_of(sum(XP.values()) - XP["PEA_05"]) == 19,
      f"{len(XP)} đơn, tổng {sum(XP.values())} XP")
# D01 chưa có Dash: dụ đòn rồi vòng qua thân Goblin trong lúc nó lấy đà + hồi (Map Đồng Cỏ mục 10, D01)
gob_windup, gob_recover, gob_melee, gate_behind = 0.7, 1.0, 1.8, 6.0
need = gob_melee + gate_behind + 1.0   # tới thân nó + quãng lùi về cổng + vòng thân
check("D01 không Dash: chạy vòng qua Goblin kịp trong lúc nó lấy đà và hồi", CFG["run"] * (gob_windup + gob_recover) >= need,
      f"chạy được {CFG['run']*(gob_windup+gob_recover):.1f} m ≥ cần {need:.1f} m")

# 2. Tốc độ
def avg(dash, run): return (dash + run * (CFG["dash_cd"] - CFG["dash_dur"])) / CFG["dash_cd"]
base = avg(CFG["dash"], CFG["run"])
maxp = avg(CFG["dash"] * (1 + CFG["boots_iron"]), CFG["run"] * (1 + CFG["speed_potion"]))
check("Goblin nhanh hơn player gốc spam Dash", CFG["goblin_chase"] > base, f"{CFG['goblin_chase']} > {base:.2f}")
check("Goblin nhanh hơn player giày sắt (không bình)", CFG["goblin_chase"] > avg(CFG["dash"] * 1.2, CFG["run"]),
      f"{CFG['goblin_chase']} > {avg(CFG['dash']*1.2, CFG['run']):.2f}")
check("Sói nhanh hơn player tối đa (giày sắt + bình)", CFG["wolf_chase"] > maxp, f"{CFG['wolf_chase']} > {maxp:.2f}")
check("Lính gác nhanh hơn player tối đa", CFG["guard_chase"] > maxp, f"{CFG['guard_chase']} > {maxp:.2f}")
check("Bình chạy nhanh không vượt chase Sói", CFG["run"] * (1 + CFG["speed_potion"]) < CFG["wolf_chase"],
      f"{CFG['run']*(1+CFG['speed_potion']):.2f} < {CFG['wolf_chase']}")

# 3. Mô phỏng 1D Sói vs player tới bụi (bước 0,01 s)
def wolf_escape(gap0, bush_dist, slow=False, dash=True, dt=0.01):
    """Player chạy thẳng tới bụi ở bush_dist; tới bụi phải giữ khuất wolf_los_lost giây (đi tiếp sau bụi).
    Sói đuổi theo đường thẳng; bị bắt nếu khoảng cách < 1,8 m (tầm cắn) trước khi mất dấu."""
    t = 0; px = 0.0; wx = -gap0; cd = 0.0; dash_t = 0.0; hidden = None
    while t < 30:
        sp = CFG["run"]
        if dash and cd <= 0 and dash_t <= 0: dash_t = CFG["dash_dur"]; cd = CFG["dash_cd"]
        if dash_t > 0: sp = CFG["dash"] / CFG["dash_dur"]; dash_t -= dt
        cd -= dt
        px += sp * dt
        ws = CFG["wolf_chase"] * (1 - CFG["slow_red"] if slow and t < CFG["slow_dur"] else 1)
        wx += ws * dt
        if px >= bush_dist and hidden is None: hidden = t
        if hidden is not None and t - hidden >= CFG["wolf_los_lost"]: return True, t
        if px - wx < 2.0: return False, t
        t += dt
    return True, t

ok1, t1 = wolf_escape(gap0=8.0, bush_dist=12.0)
check("FOR_01: không Bơ, gap 8 m, bụi cách 12 m → thoát", ok1, f"thoát ở t={t1:.2f}s" if ok1 else f"bị bắt t={t1:.2f}s")
lim = max(d for d in range(1, 60) if wolf_escape(8.0, d)[0])
check("FOR_01: khoảng bụi tối đa không Bơ (gap 8 m) ≥ 12 m", lim >= 12, f"tối đa {lim} m → Map Spec Rừng phải đặt bụi ≤ {lim} m dọc tuyến đoạn đầu")
lim_s = max(d for d in range(1, 80) if wolf_escape(4.0, d, slow=True)[0])
lim_ns = max([d for d in range(1, 80) if wolf_escape(4.0, d)[0]] or [0])
check("FOR_02: Bơ tăng rõ quãng thoát (gap 4 m)", lim_s >= lim_ns + 8, f"có Bơ {lim_s} m, không Bơ {lim_ns} m")

# 4. Tê Giác: cửa sổ đi qua sau bí ngô
window = CFG["goat_down"] + CFG["push"] / CFG["goat_walk"]
for L in (8, 10, 12):
    tpass = L / CFG["run"]
    check(f"Đồi Đá: đèo {L} m qua kịp trong cửa sổ bí ngô", tpass + 0.8 <= window,
          f"qua {tpass:.2f}s + 0,8s biên ≤ cửa sổ {window:.2f}s")

# 5. Hiệu ứng tạo khoảng trống
check("Fear đẩy Goblin ra ngoài tầm phát hiện", CFG["fear_dur"] * CFG["flee_goblin"] > CFG["goblin_det"],
      f"{CFG['fear_dur']*CFG['flee_goblin']:.0f} m > {CFG['goblin_det']} m")
check("Sleep dài hơn Stun (K)", CFG["sleep_dur"] > CFG["stun_dur"], "")
check("C01 giữ lâu hơn Fear", CFG["c01_down"] > CFG["fear_dur"], "")
check("Stun đủ quay cống 1 s + đi 0,5 s + biên", CFG["stun_dur"] >= 1.0 + 0.5 + CFG["throw_big"] * 0 + 0.4, f"{CFG['stun_dur']} s")
check("Ướt đủ để ném dưa rồi ném chanh", CFG["wet_dur"] > CFG["throw_big"] + CFG["throw_small"] + 2.0, f"{CFG['wet_dur']} s")
check("Ếch: thoát vòng trong thời gian khóa", (CFG["frog_r"] + 0.45) / CFG["run"] < CFG["frog_lock"] + 0.5,
      f"chạy {((CFG['frog_r']+0.45)/CFG['run']):.2f}s; Dash ra ngay")
check("Lợn Lòi: cú lao chạm rào từ mọi điểm vùng dụ", CFG["charge_dist"] >= CFG["charge_start"] + CFG["lure_depth"] + CFG["boar_body"],
      f"{CFG['charge_dist']} ≥ {CFG['charge_start']+CFG['lure_depth']+CFG['boar_body']}")
check("Lợn Lòi: húc bay đưa player chạm rào", CFG["knock"] >= CFG["lure_depth"] + CFG["boar_body"], f"{CFG['knock']} ≥ {CFG['lure_depth']+CFG['boar_body']}")
check("Tầm nhận mục tiêu > tầm ném tối đa có găng", CFG["target_radius"] > CFG["max_range"] + CFG["glove_iron"],
      f"{CFG['target_radius']} > {CFG['max_range']+CFG['glove_iron']}")

# 6. Kinh tế
upgrades = {"stack": [80, 250, 600, 1200], "plot": [120, 300, 600, 1000], "pen": [150, 400, 800]}
gear = 4 * 40 + 4 * 150
total_sink = sum(sum(v) for v in upgrades.values()) + gear
story_gold = sum(GOLD.values())
check("Vàng đơn chính không đủ nâng tối đa (cần đơn bảng)", story_gold < total_sink,
      f"đơn chính {story_gold} G < chi {total_sink} G; thiếu {total_sink-story_gold} G ≈ {math.ceil((total_sink-story_gold)/110)} đơn bảng tier M4")
tier_gold = {1: 50, 2: 100, 3: 180, 4: 280}
measure = [("stack bậc 1", 80, 2), ("stack bậc 2", 250, 2), ("plot bậc 1", 120, 2), ("pen bậc 1", 150, 2),
           ("stack bậc 3", 600, 3), ("plot bậc 3", 600, 3), ("stack bậc 4", 1200, 4), ("plot bậc 4", 1000, 4)]
worst = max(c / tier_gold[t] for _, c, t in measure)
check("Mỗi nâng cấp ≈ ≤ 5 đơn chính ở tier dự kiến", worst <= 5, f"tệ nhất {worst:.1f} đơn")
farm = {"tomato": (6, 3, 8), "avocado": (9, 3, 12), "wheat": (3, 3, 3), "carrot": (3, 3, 3)}
check("Mua quả ở Chợ đắt hơn tự trồng", all(p > s / y for s, y, p in farm.values()), str({k: f"{s/y:.1f}<{p}" for k, (s, y, p) in farm.items()}))
# Bom cà chua: tự làm vs mua
bomb_self = 3 * 6 / 3 + 0  # trứng tự nuôi: chi phí 1 cỏ khô = 2
bomb_self += 2
bomb_buy = 3 * 8 + 2
check("Bom cà chua tự trồng rẻ hơn mua quả", bomb_self < bomb_buy, f"{bomb_self:.0f} G < {bomb_buy} G")
# bán vs giao sản xuất: bánh mì 3 lúa mì; bán 0,3×6=1,8? sell_value 6; giao bảng tier2 60 + 2×(3×3)=78
check("Giao bánh mì lợi hơn bán", 60 + 2 * 9 > 6 * 1, "78 G (đơn bảng tier 2) > 6 G (bán)")

# in kết quả
w = max(len(n) for n, _, _ in results)
fails = 0
for n, ok, d in results:
    print(("PASS" if ok else "FAIL"), n.ljust(w), "|", d)
    fails += (not ok)
print(f"\n{len(results)-fails}/{len(results)} PASS")
