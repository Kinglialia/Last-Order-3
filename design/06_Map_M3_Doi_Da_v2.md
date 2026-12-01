# CHUYẾN HÀNG CUỐI CÙNG — MAP M3 ĐỒI ĐÁ

**MAP_HILLS_01 · Spec v2 · 30/11/2026 · Bản để duyệt trước greybox.** Nâng từ v1 (lưu ở `_archive/truoc_hoan_thien_2026-11-30/`) theo chuẩn Đồng Cỏ v3. Hướng anh chọn 29/11: **giữ lõi, mở rộng quanh nó**.

**Thay đổi so với v1:**

| # | v1 | v2 | Lý do |
|---|---|---|---|
| V1 | Khung 110 × 90 m | **150 × 120 m**, ba vùng: Sườn Tây, Bãi Chăn Bắc, Thung Lũng Nam và Mỏ Đá Cũ (mới) | Có chỗ cho khu tùy chọn; phần X 0–110, Z 0–90 giữ nguyên |
| V2 | 13 quái | **30 quái, có mặt từ lần vào đầu** (v1 đã vậy): 12 trên tuyến bắt buộc (2 / 1 / 1 / 4 / 3 và B01 ở đường vòng), 18 ở bốn khu tùy chọn | Mật độ ngang Đồng Cỏ; khu mới dùng lại đúng ba module đã chứng minh (khe, đèo, dốc) |
| V3 | Hai nhánh phụ (Khe Ớt, Hầm Sắt) | Thêm Thung Lũng Tê Giác (6 Tê Giác, 3 Ong), Mỏ Đá Cũ (3 Lợn Lòi, 2 Ong), Mỏm Cần Trục (3 Ong) | Thưởng khám phá: mạch đồng, mạch sắt thứ hai, hai rương |
| V4 | Đơn bảng đi lối tắt, không gặp quái | Đơn bảng buộc qua một đoạn quen (Master 12.10), mục 11 | Anh chốt 29/11 |
| V5 | Không có điểm nhìn toàn cảnh | OBS_HUB Mỏm Trạm (12;58) trong Sân Trạm Tây | Thấy trước ba mốc vùng |

**Không đổi:** tọa độ và mọi phép kiểm [số] của HIL_01–05, module KHE, Dốc Len, ba rào yếu. **Không thêm luật mới, không thêm loài** (vẫn Tê Giác, Ong, Lợn Lòi theo World).

**Lớp v3 (30/11/2026): mạng đường, 7 đơn, Boss, mini Boss, kiện nặng.** Cùng cách làm với Map Rừng lớp v3; anh giao em tự quyết ngày 30/11, các chỗ tự quyết ghi ở mục 14.6.

| # | v2 | v3 | Lý do |
|---|---|---|---|
| M1 | Khung 150 × 120 m | **180 × 120 m**; vùng thứ tư Cao Nguyên Đông và Đèo Sừng Đá ở dải X 150–180. Cửa map không dời | Map lớn dần, ngang Rừng (21.600 m²); nới về Đông vì không có cửa nào ở mép Đông |
| M2 | Thung Lũng Tê Giác, Mỏ Đá Cũ, Mỏm Cần Trục là ngõ cụt tùy chọn | Thành **Vành Nam và Vành Đông** của mạng đường (mục 6.1, 6.2): lối thứ hai, thứ ba tới trại len, trạm đèo, mỏ đá | Anh chốt: không để đường đơn độc |
| M3 | 30 quái, ba loài | **28 quái, bốn loài**: 14 Tê Giác (kể cả Boss, mini Boss), 7 Ong, 4 Lợn Lòi, 3 Goblin | Thêm Goblin làm loài thứ tư; nút canh trên các lối khác nhau do loài khác nhau giữ |
| M4 | 5 đơn | **7 đơn**: HIL_06 (kiện nặng) và HIL_07 (Boss Sừng Đá). Cổng Bắc mở sau HIL_07 thay vì HIL_05 | Số đơn tăng dần |
| M5 | Hõm Rương có ong canh | Mini Boss **Tê Giác Đen** canh rương | Anh chốt: mini Boss canh rương hoặc thú |

## 1. Trạng thái và nguồn tham chiếu

- Thứ tự ưu tiên khi mâu thuẫn: `00_README_Changelog.md` → `03_World_v2.md` (mục 3, 5.2) → `02_Balance_Master_v2.md` → `01_GDD_Master_v2.md`. Mẫu cấu trúc: Map Đồng Cỏ.
- File này chỉ giữ tọa độ, kích thước, tuyến, vật cản, instance quái, đơn HIL_01–05, điểm tài nguyên và cờ lưu. Số gameplay dẫn bằng key Balance. Số mới cần thêm nằm ở mục 14.
- Mọi tọa độ và bố cục là **A** (đề xuất). Dòng có nhãn **[số]** đã kiểm bằng script Python (khoảng cách, mô phỏng đẩy bí ngô, phủ vùng dụ lợn lòi). Dòng có nhãn **[greybox]** cần đo với collision và animation thật.
- Giả định duy nhất ngoài Balance: bán kính thân player **0,35 m** (vai 0,7 m). Mọi phép "tê giác bịt kín" dựa vào số này. Đề xuất thêm `PLAYER_01.body_radius` (mục 14).

## 2. Vai trò, câu hỏi lớn, vòng chơi, mục tiêu học

**Câu hỏi lớn (World 5.2):** "Khi công cụ cũ vô dụng thì làm gì?" Tê Giác Đá ăn cà chua, đứng lì chắn khe, không rời chỗ. Người chơi phải **dời thân nó đi**, đúng việc Bí ngô làm.

**Vòng chơi:** nhận kiện ở CITY_DISPATCH_01 → Portal/dịch chuyển tới STATION_HILLS (hoặc đi bộ qua Đồng Cỏ) → Sân Trạm Tây → vượt khe/đèo → giao → lối tắt của khách về Sân Trạm.

**Nhịp bảy đơn (v3; HIL_01–05 theo Kishōtenketsu, World 9):**

| Đơn | Vai trò nhịp | Người chơi học |
|---|---|---|
| HIL_01 | Giới thiệu bằng thất bại vui | Cà chua bị ăn và báo động cả đàn. Có đường vòng. Cà chua vẫn có tác dụng với Ong ở đường vòng |
| HIL_02 | Phát triển: động từ mới | Đứng đúng góc, bí ngô đẩy tê giác vào hốc, đi qua trong lúc nó nằm |
| HIL_03 | Phát triển: quái cũ, việc mới | Đào mỏ giữa bãi Lợn Lòi. Rào yếu (bài D04) mở lối an toàn, hoặc Fear mua thời gian |
| HIL_04 | Xoắn | Đàn 3 tê giác bịt dốc. Một quả mở một làn. Chỗ đứng đúng góc nằm trong tầm Ong |
| HIL_05 | Tổng kết (W7) | Ba đoạn quen: Tê Giác + hốc, Ong + đèo, Lợn Lòi + rào |
| HIL_06 (v3) | Đổi luật lên người chơi | Kiện nặng khóa Dash: chọn lối theo loài né được mà không cần Dash |
| HIL_07 (v3) | Boss | Sừng Đá: mồi cà chua để nó quay sườn, bí ngô đẩy vào hốc, ba lần với ba cách đặt |

**Mảnh sản xuất mở (W4):** mỏ đồng (6 điểm), mỏ sắt (2 điểm, nhánh sâu), chuồng nhốt Cừu, rương hạt ớt, Xưởng (HIL_03).

## 3. Hệ tọa độ, khung map, mặt đất, luật địa hình mới

| Thành phần | Đặc tả |
|---|---|
| Khung | **X = 0..180; Z = 0..120 (m)** (v3; v2 là X 0..150). Dải X 150–180 là Cao Nguyên Đông và Đèo Sừng Đá. Gốc (0;0) Tây Bắc, +X Đông, +Z Nam. Dải Z 90–120 và X 110–150 thêm ở v2 |
| Ba vùng (v2) | **Sườn Tây** (X 0–60, Z 40–90; mốc: ống khói lò rèn) · **Bãi Chăn Bắc** (Z 0–40; mốc: tháp canh trạm đèo) · **Thung Lũng Nam và Mỏ Đá Cũ** (Z 94–118 và X 108–148; mốc: cần trục gỗ của mỏ đá) |
| Mặt đi | Đường, sân, khe: Y = 0 (dốc đi bộ được bám mặt dốc, Master 3.4.3). Vách đá là khối chặn có collision đúng hình |
| Đường thường | 5–6 m. Lối mòn phụ và lối tắt 3–3,5 m |
| Vách | Đá xám đậm. Không tường vô hình giữa vùng nhìn đi được |

### 3.1 Luật địa hình mới: khe, đèo, hốc vách

**Luật bịt kín [số].** Tê Giác không rời chỗ (`RHINO_HILLS_01.home_leash_radius` 3 m), nên chỉ có **thân** tê giác chắn đường. Một hàng tê giác bịt kín một bề rộng khi mọi kẽ (giữa hai con, hoặc giữa con và vách) **< 0,7 m** (vai player). Thân tê giác rộng 1,1 m (`body_radius` 0,55).

| Loại | Bề rộng | Số tê giác bịt kín | Kẽ lớn nhất | Dùng ở |
|---|---:|---:|---:|---|
| **Khe** | 2,0 m | 1 | 0,45 m | KHE_02, KHE_C, KHE_05 |
| **Đèo hẹp** | 3,5 m | 2 | 0,44 m | PASS_01 (HIL_01) |
| **Dốc** | 5,4 m | 3 | 0,55 m | Dốc Len (HIL_04) |

Lý do không dùng một tê giác cho đèo 3–4 m: một tê giác giữa đèo 3,5 m để hở hai kẽ 1,2 m, player chạy lách được. Sau khi khóa hướng, cú húc ra theo hướng đã khóa (Balance 4.2 `aim_locked_last`), nên chạy thẳng qua sẽ né được. Vì thế tê giác chặn đường bằng thân, không bằng đòn. Bề rộng khe 2,0 m vẫn đọc rõ là "cửa đá" trên màn hình và rộng gấp gần ba lần vai player.

**Module KHE (dùng chung, hệ trục cục bộ: a = dọc khe về phía trước, l = ngang về phía hốc) [số]:**

| Phần | Kích thước |
|---|---|
| Khe | Rộng 2,0 m (l −1,0..+1,0). Miệng khe ở a = −0,6. Khe dài tối thiểu 6 m sau tê giác |
| Chỗ đứng của tê giác P | a = 0, l = 0 (tâm khe, lùi 0,6 m vào trong miệng) |
| Hốc vách | Một bên vách, a = 0..2,6, l = 1,0..3,5: miệng hốc dài 2,6 m dọc khe, sâu 2,5 m vào vách. Đường chéo trong hốc 3,6 m ≥ `FX_KNOCKBACK_FALL.push_distance` 3 m |
| Sân đứng | Bãi rộng ≥ 10 × 8 m trước miệng khe |
| Đá đứng | Phiến đá phẳng màu sáng ở chỗ đứng chuẩn: cách P 6,5 m theo hướng 40° lệch về phía đối diện hốc |

**Mô phỏng đẩy (tê giác tròn 0,55 m đi tối đa 3 m theo hướng player → tê giác, dừng ở vách và vẫn té, Master 5.6) [số]:**

| Góc ném so với trục khe | Tê Giác dừng tại (a; l) | Kết quả với player |
|---|---|---|
| 0–5° (đứng thẳng trước khe) | (3,0; 0) đến (3,0; 0,3) | **Vẫn bịt kín**: tê giác nằm trong khe, phía sau hốc |
| 10–20°, hoặc lệch về phía không có hốc | lệch 0,45–0,8 m | Chỉ còn kẽ < 1,2 m, phải lách rất chính xác. Không tính là lời giải |
| **25–55°** (đá đứng ở 40°) | (2,0; 1,0) đến (1,7; 2,5) | **Làn sạch ≥ 1,2 m**: tê giác nằm hẳn trong hốc |

Nón đúng rộng 30°, đủ dung sai cho cảm ứng. Đứng sai thì người chơi thấy ngay hệ quả: tê giác nằm giữa khe.

**Cửa sổ đi qua trên hình học thật [số]:** ném từ đá đứng (6,5 m, ngoài `detection_radius` 6 m nên tê giác chưa thấy mình). Quả bay 6,5/11 = 0,59 s, đẩy 0,3 s, nằm `FX_KNOCKBACK_FALL.down_duration` 2,0 s, rồi đi bộ về `return_walk_speed` 2 m/s. Mô phỏng: khe thông từ **0,65 s tới 4,0 s sau khi rời tay, tức 3,35 s** (Balance 4.2 ước 3,5 s). Player chạy ngay từ lúc ném: đường đá đứng → miệng khe → qua khỏi vùng tê giác có thể bịt lại (a = +4) dài 10,5 m, mất **1,91 s**. Player tới chỗ tê giác cũ lúc 1,04 s, sau khi khe đã thông. **Biên 2,1 s.**

**Ngôn ngữ hình ảnh hốc (toàn map, như rào yếu ở Đồng Cỏ):**
- Hốc luôn có **viền đá vôi trắng hình chữ U** và **nền rơm khô**. Không vật nào khác trên map dùng viền trắng hoặc rơm.
- **Rãnh trượt:** hai vệt cào song song từ P chạy chéo vào hốc. Kéo dài ngược ra sân, rãnh chỉ đúng tới đá đứng (giống dải báo hướng của lợn lòi: đường thẳng trên đất = đường đi của thân quái).
- Lãnh thổ tê giác: vòng đá cuội bán kính 3 m quanh P (World 3.2), bao luôn cả hốc. Cách đọc: "hốc nằm trong vòng của nó, đẩy vào đó là nó chịu".
- Lý do: người chơi đọc ra lời giải từ ba vật nhìn thấy (hốc trắng, rãnh, đá đứng) mà không cần chữ.

## 4. Cửa map, spawn, trạm dịch chuyển

| ID | Tọa độ | Tới / vai trò | Quy tắc |
|---|---|---|---|
| ENTRY_FROM_MEADOW | (0;62), trigger rộng 6 m mép Tây | Nối EXIT_HILLS_E (160;56) Đồng Cỏ | Mở theo World 2 (Lv5) |
| SPAWN_FROM_MEADOW | (3,5;62), hướng +X | Spawn khi từ Đồng Cỏ sang | Quái gần nhất G01 cách 26,5 m [số] |
| STATION_HILLS | (8;67), điểm xuất hiện (9;65) hướng +X | Trạm dịch chuyển (Master 3.7.3) | Tự kích hoạt lần đầu vào map. Quái gần nhất G02 cách 22,4 m (≥ `map_entry_no_enemy_radius` 12) [số] |
| EXIT_TO_PEAK | (104;0), trigger rộng 6 m mép Bắc; cổng vật lý (104;1,5) | Nối ENTRY_FROM_HILLS (50;120) của Đỉnh Gió | Xem dưới |

**EXIT_TO_PEAK theo 3 trạng thái:**
1. Trước HIL_07 (v3; v2 là HIL_05): cổng gỗ đóng. Nhìn thấy qua song cổng SHORTCUT_HIL05 từ Bãi Chăn và nhìn thấy tháp canh trạm (World 8.6).
2. Sau HIL_07: Người giữ đèo thắp đèn hiệu ở Chòi Gió, lính trạm thấy đèn thì mở cổng (`north_gate_open`). **NPC_GATE_GUARD** đứng ở (104;3), thân chắn lối 3 m, không có trigger chuyển map. Bong bóng thoại khi lại gần: "Đường lên Đỉnh Gió chỉ cho người đã qua cả Đầm Lầy. Về đây khi anh đủ sức." (đổi câu thứ hai thành "Anh còn non tay." nếu đã xong SWA_05 nhưng chưa Lv15).
3. Xong SWA_08 (v3; v2 là SWA_05) và Lv15: lính đứng tránh sang (101;3), trigger hoạt động. Điều kiện tính khi load map và khi lên level; không lưu thành cờ riêng.

Lý do có lính đứng chắn thay vì cổng đóng: cổng mở cho thấy HIL_05 đã thay đổi thế giới, còn lính nói rõ điều kiện còn thiếu bằng một câu.

## 5. Khách và công trình

| ID | Vai trò | Tâm công trình (móng) | Điểm đứng NPC | Hướng tiếp cận | Gần quái nhất [số] |
|---|---|---|---|---|---|
| N_HIL01 | Thợ mỏ | (49;66,5), 6 × 5 | (45;63) | Từ Tây (đèo) hoặc Bắc (đường vòng) | G01/G02 15,0 m, có vách chặn LOS |
| N_HIL02 | Người chăn cừu | (62;14), 6 × 5 | (60;19) | Từ Nam (khe KHE_02) | RD2 16,2 m |
| N_HIL03 | Thợ rèn | (64;76), 6 × 5 | (64;71,5) | Từ Bắc (đường mỏ) | H01 16,6 m (> leash 10) |
| N_HIL04 | Chủ trại len | (104;80), 6 × 5 | (99;80) | Từ Tây (Dốc Len) | G05–G07 9,0 m (> detection 6) |
| N_HIL05 | Lính trạm đèo | (107;9), 6 × 5 | (102;11) | Từ Nam (đường trạm) | G08 17,7 m |
| N_HIL06 (v3) | Thợ mỏ đá | Lán mỏ (114;110), 6 × 5 | (116;104) | Từ Tây (Đèo Mỏ) hoặc Bắc (đường goòng) | HQ2 16,1 m (> leash 10) |
| N_HIL07 (v3) | Người giữ đèo | Chòi Gió (174;8), 4 × 4 | (170;10) | Từ Nam, qua Đèo Sừng Đá | DC2 14,2 m (> vùng Tê Giác 9) |
| NPC_GATE_GUARD | Lính gác cổng Bắc | — | (104;3) | — | — |

- Mọi NPC đứng ngoài móng, sân trống 3 m (`npc_front_clear_radius`). Vì Action giao không bật khi đang bị tấn công (Master v2 4.1), mọi điểm giao nằm ngoài tầm phát hiện của quái gần nhất.
- Thợ rèn sau HIL_03 chuyển xuống thành làm Xưởng (World 4.1). Lò rèn trên đồi để lại làm cột mốc, có biển "Đã xuống thành". Vì vậy thợ rèn không phải khách đơn bảng trên map.

## 6. Tim đường và tuyến

Polyline là trục greybox, không phải rail. Tọa độ (X;Z).

| ID | Tim đường |
|---|---|
| PATH_ENTRY | (0;62) → (3,5;62) → (16;62) |
| PATH_HIL01_PASS | (16;62) → (21;62) → (26;62) → (34;62) → (40;62) → (45;63) |
| PATH_HIL01_DETOUR | (16;62) → (14;52) → (14;45) → (24;43) → (34;44,5) → J1 (46;49) → (45;55) → (45;63) |
| SC01 (lối tắt Thợ mỏ) | (16;66) → (20;70) → (30;71) → cổng (40;70) → (43;66) → (45;63) |
| PATH_J1 | (45;63) → (45;55) → J1 (46;49) |
| PATH_HIL02 | J1 → (50;46) → đá đứng (51,8;44,4) → miệng KHE_02 (55,6;40,5) → (55,6;32) → (58;24) → (60;19) |
| SC02 (Dốc Chăn) | (60;19) → (52;24) → cổng (46;24) → (36;22) → (24;26) → (16;34) → (14;45) → (14;52) → (16;62) |
| PATH_HIL03 | (45;63) → (54;62) → (60;66) → (64;71,5) |
| PATH_HIL03_FENCE | (64;71,5) → (68;66) → (70;62) → vùng dụ (76;55,5) → rào (76;52) → lối mỏ (76;46) → Mỏm Đồng (80;44,5) |
| PATH_HIL03_OPEN | (68;66) → (75;60) → mạch đồng Đông (82;56,5) |
| PATH_HIL04 | (64;71,5) → (68;73) → (74;80) → đá đứng (84,4;81,6) → làn Bắc (90;78,35) → (94;78,4) → (99;80) |
| SC04 (lối Trại) | (99;80) → cổng (97;72) → (88;70,5) → (78;71) → (70;72,5) → (64;71,5) |
| PATH_HIL05 | (60;19) → (68;16) → (76;15) → đá đứng (79,6;18,2) → KHE_05 (84,6;14) → (90;14) → Bậc Gió (94;15) → Đèo Ong (95;19) → (95;31) → (94;35) → vùng dụ (104;34,5) → rào (104;33) → (104;24) → (103;16) → (102;11) |
| SC05 (lối trạm) | (102;11) → cổng (99;6) → (92;5) → (84;6) → (77;9) → (70;14) → (60;19) |

**Độ dài và thời gian chạy thuần 5,5 m/s [số]:**

| Đơn | Tuyến dẫn | Dài | Chạy thuần |
|---|---|---:|---:|
| HIL_01 qua đèo (nếu tự dụ được) | ENTRY + PASS | 45 m | 8 s |
| HIL_01 đường vòng | ENTRY + DETOUR | 80 m | 15 s |
| HIL_02 | ENTRY + SC01 + J1 + HIL02 | 93 m | 17 s |
| HIL_03 | ENTRY + SC01 + HIL03 + FENCE (đi và về lò) | 104 m | 19 s |
| HIL_04 | ENTRY + SC01 + HIL03 + HIL04 | 113 m | 21 s |
| HIL_05 | ENTRY + SC02 (ngược) + HIL05 | 186 m | 34 s |

HIL_05 dài nhất có chủ đích (W7, "tốt nghiệp vùng") và vẫn dưới 2 lần HIL_04. Lượt về của mọi đơn là lối tắt của khách. Không đơn nào bắt chạy ngược qua encounter đã giải.

**Kiểm khoảng cách tuyến tới quái [số]** (khoảng cách nhỏ nhất từ tim đường tới anchor):

| Tuyến | Quái trên tuyến (cố ý) | Quái gần nhưng ngoài tầm |
|---|---|---|
| SC01 | — | G02 8,2 m (> 6, có vách) |
| SC02 | — | không quái trong 11 m |
| SC04 | — | G05 7,4 m (> 6, có vách); H01 11,2 m (> 9) |
| SC05 | — | G08 7,6 m (> 6, có vách) |
| PATH_HIL03 (lò rèn) | — | H01 ≥ 16 m |

### 6.1 Mạng đường (v3): đoạn mới

Luật: Master 12.12. **Mở** là đoạn không quái nào phát hiện được người đi trên tim đường; đoạn có nút phải lọt đúng tầm các quái đã khai. `tests/test_maps.py` tính lại từ bảng này.

| ID | Tim đường (X;Z) | Nút canh |
|---|---|---|
| E_VN0 | (16;62) → (10;72) → (10;94) → (20;106) | Mở |
| E_KHE_V1 | (20;106) → (30,6;106) → (36;106) → (40;106) | DN1 |
| E_BAI_DONG | (40;106) → (64;106) | Mở |
| E_CU_V | (50;106) → (50;101,5) | BV1 |
| E_HEO_NAM | (64;106) → (70;108) → (76;107) → (82,5;105,5) → (82,5;100) | HV1 |
| E_KHE_V2 | (64;106) → (68;100) → (70,6;100) → (76;100) → (82,5;100) | RD1 |
| E_HOM | (82,5;100) → (88;101) | Mở |
| E_DEO_MO | (88;101) → (94;103) → (96;106) → (104;106) → (110;106) | GM1, GM2 |
| E_TRAI_S | (88;101) → (92;97) → (98;94) → (99;88) → (99;84) → (99;80) | BT1 |
| E_MO | (110;106) → (116;104) | Mở |
| E_GOONG | (116;104) → (124;92) → (130;86) → (130;76) → (130;60) | HQ2 |
| E_HANH_LANG | (130;60) → (126;54) → (116;46) → (116;20) → (110;12) → (102;11) | Mở |
| PATH_HIL05_DAU | (60;19) → (68;16) → (76;15) → (79,6;18,2) → (84,6;14) → (90;14) → (94;15) → (95;19) → (95;31) → (94;35) | G08, B03 |
| E_H02_LINK | (94;35) → (104;38) → (112;42) → (116;46) | H02 |
| E_PASTURE_S | (80;44,5) → (80;40) → (79;30) → (68;24) → (60;19) | DN2 |
| E_BOSS | (130;60) → (150;56) → (166;58) → (166;16) → (170;10) | SD, DC1, DC2 |

Vành Nam chạy trong Thung Lũng Tê Giác của v2; vách Z 90–98 được mở một bậc đá ở (92;97) lên cổng Nam trại len, và một lối ở (110;106) vào sân mỏ. Đoạn E_HANH_LANG là hành lang đá mới giữa Bãi Lợn Lòi Bắc và Mỏm Cần Trục, vào trạm đèo bằng cổng Đông (110;12).

### 6.2 Lối tới từng khách (v3)

"Không quả": Có = có lời giải không tiêu quả; Khó = có nhưng đòi kỹ năng; Không = phải tiêu quả.

| Khách | Đơn | Lối | Tuyến | Quái gặp | Loài | Không quả |
|---|---|---|---|---|---|---|
| N_HIL01 | HIL_01 | A | PATH_ENTRY, PATH_HIL01_PASS | G01, G02 | Tê Giác | Khó (dụ húc) |
| N_HIL01 | HIL_01 | B | PATH_ENTRY, PATH_HIL01_DETOUR | B01 | Ong | Có |
| N_HIL02 | HIL_02 | A | PATH_J1, PATH_HIL02 | G03 | Tê Giác | Không (bí ngô) |
| N_HIL02 | HIL_02 | B | PATH_HIL03, PATH_HIL03_FENCE, E_PASTURE_S | H01, DN2 | Lợn Lòi, Tê Giác Non | Khó (dụ Tê Giác Non húc); cà chua thì dễ |
| N_HIL03 | HIL_03 | A | PATH_HIL03, PATH_HIL03_FENCE | H01 | Lợn Lòi | Có (lợn lòi phá rào, đào ở Mỏm Đồng) |
| N_HIL03 | HIL_03 | B | E_VN0, E_KHE_V1, E_BAI_DONG, E_CU_V, PATH_HIL03 | DN1, BV1 | Tê Giác Non, Ong | Không (cà chua; đào ở Bãi Đồng) |
| N_HIL04 | HIL_04 | A | PATH_HIL03, PATH_HIL04 | G05, G06, G07, B02 | Tê Giác, Ong | Không (bí ngô) |
| N_HIL04 | HIL_04 | B | E_VN0, E_KHE_V1, E_BAI_DONG, E_HEO_NAM, E_HOM, E_TRAI_S | DN1, HV1, BT1 | Tê Giác Non, Lợn Lòi, Ong | Không (cà chua) |
| N_HIL05 | HIL_05 | A | PATH_HIL05 | G08, B03, H02 | Tê Giác, Ong, Lợn Lòi | Không (bí ngô) |
| N_HIL05 | HIL_05 | B | E_VN0, E_KHE_V1, E_BAI_DONG, E_HEO_NAM, E_HOM, E_DEO_MO, E_MO, E_GOONG, E_HANH_LANG | DN1, HV1, GM1, GM2, HQ2 | Tê Giác Non, Lợn Lòi, Goblin | Không (cà chua) |
| N_HIL06 | HIL_06 | A | E_VN0, E_KHE_V1, E_BAI_DONG, E_HEO_NAM, E_HOM, E_DEO_MO, E_MO | DN1, HV1, GM1, GM2 | Tê Giác Non, Lợn Lòi, Goblin | Không |
| N_HIL06 | HIL_06 | B | E_VN0, E_KHE_V1, E_BAI_DONG, E_KHE_V2, E_HOM, E_DEO_MO, E_MO | DN1, RD1, GM1, GM2 | Tê Giác Non, Rùa Đá, Goblin | Không (cà chua rồi bí ngô cho Rùa) |
| N_HIL06 | HIL_06 | C | PATH_HIL05_DAU, E_H02_LINK, E_HANH_LANG, E_GOONG | G08, B03, H02, HQ2 | Tê Giác, Ong, Lợn Lòi | Không |
| N_HIL07 | HIL_07 | A | E_VN0, E_KHE_V1, E_BAI_DONG, E_KHE_V2, E_HOM, E_DEO_MO, E_MO, E_GOONG, E_BOSS | DN1, RD1, GM1, GM2, HQ2, SD, DC1, DC2 | Tê Giác Non, Rùa Đá, Goblin, Lợn Lòi, Tê Giác | Boss |
| N_HIL07 | HIL_07 | B | PATH_HIL05_DAU, E_H02_LINK, E_HANH_LANG, E_BOSS | G08, B03, H02, SD, DC1, DC2 | Tê Giác, Ong, Lợn Lòi | Boss |

**Ghi chú:**
- HIL_01 đã có hai lối từ v1 (đèo có Tê Giác, đường vòng có Ong), giữ nguyên.
- Từ HIL_02, phần lớn lối đều phải tiêu bí ngô vì Tê Giác không rời chỗ; đó là bản sắc của map. Cái người chơi chọn là **tiêu bao nhiêu bí ngô và đổi lấy loài nào**: lối A của HIL_05 tốn một bí ngô rồi phải đọc ong và dụ lợn lòi; lối B tốn một bí ngô, một lần dụ lợn lòi và một cà chua cho cặp Goblin, dài gấp đôi.
- HIL_03 là đơn tự đào: "lối" ở đây là chọn mỏ đồng nào. Lối B đào ở Bãi Đồng dưới tổ ong BV1.
- Độ dài từ SPAWN, tính theo tim đường [số]: HIL_04 lối A 108 m, lối B 166 m; HIL_05 lối A 180 m, lối B 283 m; HIL_06 lối A 170 m, lối B 167 m, lối C 285 m; HIL_07 lối A 301 m, lối B 322 m. Sau HIL_06 xe goòng rút lối A của HIL_07 còn khoảng 250 m.

### 6.3 Vùng mở (v3)

Đồi Đá là map của khe và đèo, nên vùng mở là các **sân và cao nguyên** giữa các khe, không phải trảng rừng. Trong vùng mở đi tự do, không quái nào phát hiện được.

| ID | Hộp (X0–X1; Z0–Z1) | Nối | Có gì |
|---|---|---|---|
| ZONE_SAN_TAY | (2–22; 52–72) | Cửa, trạm, đèo, đường vòng, cổng Nam xuống Vành Nam | Mỏm Trạm nhìn ba mốc |
| ZONE_THO_MO | (38–54; 54–70) | Sân thợ mỏ: đi J1, lò rèn | Biển chỉ đường |
| ZONE_BAI_CHAN | (52–76; 4–24) | Bãi Chăn Bắc: KHE_02, KHE_05, Dốc Chăn, cổng đá Nam | Cột chuông, cỏ khô |
| ZONE_SAN_MO | (109–120; 96–114) | Sân mỏ đá: Đèo Mỏ, đường goòng | Lán mỏ, xe goòng |
| ZONE_CAN_TRUC | (122–138; 52–70) | Mỏm Cần Trục: đường goòng, hành lang trạm, lối lên Đèo Sừng Đá | RES_M3_CHEST_CRANE, nhìn thấy hải đăng |
| ZONE_HANH_LANG | (114–120; 18–48) | Hành lang đá lên trạm đèo | Mạch đồng CU_09 (118;34) |
| ZONE_CAO_NGUYEN | (151–178; 64–116) | Cao Nguyên Đông: phần thưởng cho người đi hết Vành Đông | Mạch sắt FE_05 (160;90), FE_06 (170;104); nhìn xuống cả thung lũng |

Tổng khoảng 3.200 m², bằng 15% map.

## 7. Địa hình, vật cản, vật thể đặc biệt

| ID | Vị trí | Mô tả |
|---|---|---|
| YARD_W (Sân Trạm Tây) | X 2–22, Z 52–72 | Sân mở, trạm, biển hình tê giác ăn cà chua cạnh OBS01 |
| PASS_01 (Đèo Ngắn) | X 26–34, Z 60,25–63,75 (3,5 m) | Đèo hẹp Đông–Tây. Không có hốc (người chơi chưa có bí ngô) |
| HILL_MID | X 20–42, Z 47–58 | Khối đồi chặn giữa đèo và đường vòng |
| LEDGE_B01 | quanh (29;38,5) | Mỏm đá Ong, Bắc đường vòng |
| YARD_MINER | X 36–54, Z 54–70 | Sân Thợ mỏ, cổng SC01 ở (40;70) |
| APRON_02 | X 48–62, Z 40–48 | Sân đứng trước KHE_02 |
| KHE_02 | X 55–57, Z 32–40; P (56;39,4); hốc phía Đông X 57–59,5, Z 36,8–39,4 | Module KHE, đi về Bắc, hốc bên phải |
| PASTURE (Bãi Chăn) | X 46–84, Z 4–32 (có đảo đá) | Hub phía Bắc. Cột chuông chăn cừu |
| KHE_C (Khe Ớt) | X 38–46, Z 11–13; P (45,4;12); hốc phía Bắc X 42,8–45,4, Z 8,5–11 | Module KHE đi về Tây, nhánh phụ. Sân đứng nằm trong Bãi Chăn |
| LEDGE_CHILI (Mỏm Ớt) | X 30–38, Z 6–16 | Rương ớt, đứng ngoài tầm RD2 (12,6 m) |
| BASIN_H01 (Bãi Lợn Lòi) | X 68–84, Z 52–68, cửa mở phía Tây Z 58–66 | Bãi lợn lòi, mạch đồng Đông, rào lối mỏ |
| FENCE_03 | Z = 52, X 74,5–77,5 | Rào yếu (Master 6.3) che lối mỏ. Vùng dụ Z 52–55 |
| MINE_PATH + LEDGE_CU (Mỏm Đồng) | lối X 74,5–77,5 Z 46–52, mỏm X 76–84 Z 42–47 | Ngõ cụt, ngoài leash H01 |
| SLOPE_WOOL (Dốc Len) | X 72–96, Z 77,35–82,7 (5,4 m) | Dốc lên trại, hàng 3 tê giác ở X = 90 |
| NICHE_04 | X 90–92,6, Z 74,85–77,35 (vách Bắc) | Hốc của hàng tê giác (cùng ngôn ngữ hình ảnh) |
| LEDGE_B02 | quanh (83;87,5), vách Nam | Mỏm đá Ong của HIL_04 |
| NICHE_SHEEP | X 73–76, Z 83–87,5 | Hốc khuất có chuồng Cừu, vách che LOS từ ong |
| FARM_WOOL | X 96–108, Z 70–88 | Trại len, cổng SC04 (97;72) |
| APRON_05 | X 76–84, Z 9–20 | Sân đứng trước KHE_05 |
| KHE_05 | X 84–90, Z 13–15; P (84,6;14); hốc phía Bắc X 84,6–87,2, Z 10,5–13 | Module KHE đi về Đông, **hốc bên trái** (đảo chiều có chủ đích, mục 9.5) |
| LANDING (Bậc Gió) | X 90–97, Z 11–19 | Điểm quan sát Đèo Ong |
| PASS_BEE (Đèo Ong) | X 93,25–96,75, Z 19–31 (3,5 m × 12 m) | Đèo hẹp không tê giác, Ong canh từ mỏm Tây |
| FIELD_H02 (Bãi Lợn Lòi Bắc) | X 88–108, Z 31–48 | Bãi lợn lòi cuối |
| FENCE_05 | Z = 33, X 102,5–105,5 | Rào yếu chắn đường trạm. Vùng dụ Z 33–36 |
| FENCE_IRON | Z = 48, X 102,5–105,5 | Rào yếu chắn Hầm Sắt (nhánh tùy chọn). Vùng dụ Z 45–48 |
| IRON_POCKET (Hầm Sắt) | X 101–107, Z 49–56 | Ngõ cụt, 2 mỏ sắt |
| STATION_YARD (Trạm đèo) | X 99–110, Z 2–16 | Tháp canh 8 m (cột mốc thấy từ Bãi Chăn), cổng SC05 (99;6), cổng Bắc |
| KHE_V2 (v3) | X 70–76, Z 99–101; RD1 tại P (70,6;100); hốc phía Bắc X 70,6–73,2, Z 96,5–99 | Module KHE_05 tịnh tiến (−14; +86): lối tránh bãi lợn lòi Nam |
| BASIN_HV (v3, thay Dốc Nam) | X 64–86, Z 102–116 | Bãi Lợn Lòi Nam. FENCE_V: Z = 104, X 81–84; vùng dụ (82,5;105,5); HV1 cách rào 8,0 m, thẳng hàng anchor → vùng dụ → rào |
| GATE_STONE_MO (v3, thay hai tê giác Đèo Mỏ) | Đèo Mỏ X 96–104, Z 104,25–107,75 | Lối đá đôi 3,5 m, hai Goblin chắn bằng thân (module Lối Đá Đôi của Đồng Cỏ D02) |
| GATE_STONE_PASTURE (v3) | (79;33), mép Nam Bãi Chăn | Cổng đá 2 m, Tê Giác Non DN2 chắn bằng thân |
| STAIR_FARM_S (v3) | (92;97) → (99;88) | Bậc đá lên cổng Nam trại len, rộng 3 m |
| CORRIDOR_E (v3) | X 113–120, Z 14–50 | Hành lang đá Bắc–Nam, vách hai bên |
| PASS_ALPHA (v3) | X 162–170, Z 12–62 | Đèo Sừng Đá: ba bậc, mỗi bậc một hốc bên Đông: NICHE_A1 (170–172,6; 46–50), NICHE_A2 (170–172,6; 32–36), NICHE_A3 (170–172,6; 20–24). Mép Tây mỗi bậc có luống bí ngô và bụi cà chua dại (mục 9.7) |

**Kiểm rào yếu [số]:** rào cách anchor lợn lòi: FENCE_03 8,0 m, FENCE_05 8,0 m, FENCE_IRON 7,0 m (đều < `BOAR_MEADOW_01.home_leash_radius` 10). Mỗi rào đặt **thẳng hàng** anchor → vùng dụ → rào, nên lợn lòi luôn lao vuông góc với rào. Mô phỏng: lợn lòi tiến tới cách player 6 m, lao 10 m qua điểm player đứng. Đường lao cắt đúng đoạn rào ở **94% (FENCE_03, FENCE_05) và 91% (FENCE_IRON)** diện tích vùng dụ. Phần hỏng chỉ ở sát mép vùng dụ, nơi đường lao đâm vào vách cạnh rào.

**CameraBlock (Master 7.1):** tháp canh trạm đèo, cột chuông Bãi Chăn, biển hình, ống khói lò rèn, cột chăng len.

## 8. Quái

### 8.1 Bảng instance

| ID | Balance ID | Anchor | Khu | Hướng idle | Có từ |
|---|---|---|---|---|---|
| G01, G02 | RHINO_HILLS_01 | (30;61,23), (30;62,77) | PASS_01 | Tây | Lần vào đầu |
| G03 | RHINO_HILLS_01 | (56;39,4) | KHE_02 | Nam | Lần vào đầu |
| RD2 | TORTOISE_HILLS_01 | (45,4;12) | KHE_C: Rùa Đá (thêm 30/11) rụt trong mai chắn khe, cạnh hốc | Đông | Lần vào đầu |
| G05, G06, G07 | RHINO_HILLS_01 | (90;78,35), (90;80), (90;81,65) | Dốc Len | Tây | Lần vào đầu |
| G08 | RHINO_HILLS_01 | (84,6;14) | KHE_05 | Tây | Lần vào đầu |
| B01 | BEE_GUARD_MEADOW_01 | (29;38,5) | Mỏm đường vòng | Nam | Lần vào đầu |
| B02 | BEE_GUARD_MEADOW_01 | (83;87,5) | Mỏm Nam Dốc Len | Bắc | Lần vào đầu |
| B03 | BEE_GUARD_MEADOW_01 | (89,5;26) | Mỏm Tây Đèo Ong | Đông | Lần vào đầu |
| H01 | BOAR_MEADOW_01 | (76;60) | Bãi Lợn Lòi | Tây | Lần vào đầu |
| H02 | BOAR_MEADOW_01 | (104;41) | Bãi Lợn Lòi Bắc | Tây | Lần vào đầu |
| DN1 | RHINO_CALF_HILLS_01 | (30,6;106) | Thung Lũng Tê Giác: KHE_V1, Tê Giác Non (thêm 30/11) | Tây | Lần vào đầu |
| BV1 | BEE_GUARD_MEADOW_01 | (50;97) | Bãi Đồng: mỏm Bắc, trên mạch CU_07 | Nam | Lần vào đầu |
| BV2 | BEE_GUARD_MEADOW_01 | (56;117) | Bãi Đồng: mỏm Nam, trên mạch CU_08 | Bắc | Lần vào đầu |
| HQ2 | BOAR_MEADOW_01 | (130;96) | Mỏ Đá Cũ: nằm trước rào Hầm Sắt Đông; nút canh đường goòng | Tây | Lần vào đầu |
| RD1 | TORTOISE_HILLS_01 | (70,6;100) | KHE_V2: Rùa Đá (thêm 30/11) rụt trong mai chắn khe, cạnh hốc | Tây | Lần vào đầu |
| HV1 | BOAR_MEADOW_01 | (82,5;112) | Bãi Lợn Lòi Nam | Bắc | Lần vào đầu |
| GM1, GM2 | GOBLIN_MEADOW_01 | (100;105,23), (100;106,77) | Đèo Mỏ: hai Goblin trộm quặng chắn lối đá đôi | Tây | Lần vào đầu |
| DN2 | RHINO_CALF_HILLS_01 | (79;33) | Cổng đá Nam Bãi Chăn: Tê Giác Non (thêm 30/11) lạc đàn đứng chắn cổng | Nam | Lần vào đầu |
| BT1 | BEE_GUARD_MEADOW_01 | (95;92) | Bậc đá lên trại len: tổ trên vách | Tây | Lần vào đầu |
| GD | RHINO_BLACK_HILLS_01 | (90;110) | Hõm Rương: mini Boss Tê Giác Đen canh rương (mục 9.8) | Bắc | Lần vào đầu |
| SD | RHINO_ALPHA_HILLS_01 | (166;50) | Đèo Sừng Đá: Boss, bậc thứ nhất | Nam | Lần vào đầu |
| DC1, DC2 | RHINO_HILLS_01 | (164,5;24), (167,5;24) | Đèo Sừng Đá: hai tê giác con ở bậc thứ ba | Nam | Lần vào đầu |
| BQ1 | BEE_GUARD_MEADOW_01 | (142;88) | Hầm Sắt Đông: tổ trên mạch FE_03 | Nam | Lần vào đầu |

Tổng 28: Tê Giác 11 (kể cả Boss SD và mini Boss GD), Ong 7, Lợn Lòi 4, Goblin 2, Tê Giác Non 2, Rùa Đá 2 (30/11: ba Tê Giác và một Goblin đổi vai, mục 9.9; trước đó Tê Giác 14, Goblin 3). Bản v2 có 30: v3 bỏ GV2–GV4, GQ1, GQ2, BV3, HQ1, HQ3, BQ2, BK1–BK3 và thêm 10 con. Câu cũ: Trên tuyến bắt buộc 12 (HIL_01 G01, G02 và B01 · HIL_02 G03 · HIL_03 H01 · HIL_04 G05–G07, B02 · HIL_05 G08, B03, H02); RD2 và 17 con mới ở các khu tùy chọn (mục 10.1).

**Khác Đồng Cỏ: mọi quái có mặt từ lần vào đầu tiên.** Lý do: (1) Đồi Đá là vùng tier 2, người chơi đã biết Ong và Lợn Lòi. (2) Tê Giác là "cổng sống": vùng mới được khóa bằng địa hình và đàn tê giác, không cần bật quái theo đơn. (3) Nếu H01 chỉ xuất hiện từ HIL_03 thì mạch đồng trong bãi bị đào trước mà không có thử thách. Thứ tự gặp quái vẫn đúng nhờ địa hình: từ cửa Tây, mọi đường đều phải qua PASS_01 hoặc đường vòng B01 trước.

### 8.2 Ràng buộc kiểm bằng số

| Ràng buộc | Kết quả [số] |
|---|---|
| Spawn, trạm ≥ 12 m khỏi quái | 26,5 m; 22,4 m |
| Mọi điểm giao ngoài tầm phát hiện quái gần nhất | Mục 5: thấp nhất 9,0 m với tê giác (detection 6), 16,6 m với lợn lòi (leash 10, detection 9) |
| Điểm quan sát ngoài tầm phát hiện | OBS01 9,0 m (tê giác 6); OBS_B01 11,2 m (ong 8); OBS02 9,7 m; OBS03 14,4 m (lợn lòi 9); OBS04 10,3 m (ong) và 14,0 m (tê giác); OBS05A 8,8 m; OBS05B 11,0 m (ong) và 9,6 m (tê giác); OBS05C 10,1 m (ong) và 11,7 m (lợn lòi) |
| Ong không đứng trên tuyến; tuyến rời tầm bắn sau thử thách | B01: tuyến vòng qua cách 5,2 m, ra khỏi 8 m quanh X ≈ 35. B02: chỉ phủ nửa Nam Dốc Len (đá đứng cách 6,1 m), mép Bắc dốc cách 9,8 m. B03: phủ Đèo Ong Z 20–32 (cách tim đèo 5,5 m), ra khỏi tầm ở Z ≈ 32 |
| Đá đứng ngoài tầm phát hiện tê giác | KHE_02, KHE_C, KHE_05: 6,5 m > 6. HIL_04: 6,5 m tới G05, nhưng 5,6 m tới G06 (cố ý: nó sẽ thấy, mục 9.4) |
| Báo động ăn cà chua (6 m) không lan sang loài khác | Ong và lợn lòi gần tê giác nhất cách ≥ 8,7 m |
| Nút Action (mỏ, rương, chuồng) không nằm trong tầm phát hiện quái | Mục 10 |

**Kiểm thêm cho lớp v3 (hình học, chưa mô phỏng):** đoạn mở ngoài tầm mọi quái, đoạn có nút lọt đúng tầm quái đã khai, 15 lối ở bảng 6.2 gặp đúng quái đã khai, bảy vùng mở ngoài tầm mọi quái, bảy khách ngoài vùng nguy hiểm: `tests/test_maps.py` khối "M3 v3".

## 9. Bảy đơn chính

Thưởng chung: 100 Gold, 50 XP (Balance 8). Mọi đơn nhận ở CITY_DISPATCH_01.

### 9.1 HIL_01 — Thợ mỏ / cuốc và đèn

- **Câu hỏi:** "Sao con tê giác ăn mất cà chua?"
- **Tuyến dẫn:** PATH_HIL01_PASS. Sau khi có cờ `goat_tomato_eaten_seen` (hoặc player bị tê giác húc lần đầu), marker đổi sang PATH_HIL01_DETOUR. Lý do: cho người chơi tự thử công cụ cũ ở đúng chỗ dễ thấy nhất, rồi hệ thống chỉ đường khác ngay sau khi thất bại. Đây là "dạy bằng thất bại vui", không phạt.
- **Bố trí:** từ OBS01 (21;62) thấy rõ G01 và G02 đứng vai kề vai giữa đèo, kẽ 0,44 m. Biển hình cạnh OBS01: cà chua → miệng tê giác → dấu "!".
- **Diễn ra:** ném cà chua (tầm 8 m, ném được từ ngoài 6 m): G01 chụp, nhai, nuốt, rồi "!". G02 trong `immune_eating_alarm_radius` cũng "!". Hai con cúi sừng cào đá nhưng không rời chỗ. Lại gần dưới `butt_start_distance` 2,5 m thì bị húc lùi 2,5 m, mất ½ tim.
- **Lời giải không đồ (ngoại lệ W6, World 3.3):** đường vòng phía Bắc (80 m so với 45 m). B01 trên mỏm cách tuyến 5,2 m. Như cầu ong D03: chạy đều không dừng thì đạn khóa điểm cũ trượt sau lưng, hoặc Dash khi thấy ong tích.
- **Lời giải có đồ:** cà chua vào B01 (Fear 3 s, ong lùi 6 m). Cùng một quả, vô dụng với tê giác nhưng hiệu quả với ong. Người chơi rút ra: công cụ có giới hạn theo loài, không phải hỏng.
- **Lời giải kỹ năng (được công nhận, không dẫn):** đứng ở mép Bắc đèo cách G01 2,5 m. Tới G02 là 2,94 m, nên chỉ G01 húc. G01 lao 3 m ra khỏi hàng, Dash ngang. Khe trống ≈ 2,7 s (recovery 1,2 + đi về 3 m/2 m/s 1,5), đủ chạy qua.
- **Sai và sửa:** bị húc thì lùi ra OBS01, tê giác vẫn đứng chỗ cũ; đi đường vòng.
- **Thay đổi map sau giao:** Thợ mỏ mở cổng SC01 (40;70). Thưởng 4 bí ngô. Câu thoại: "Cái cổng sau nhà tôi mở rồi, lần sau khỏi qua lũ tê giác."
- **Lượt về:** SC01, 34 m, không quái.

### 9.2 HIL_02 — Người chăn cừu / chuông

- **Câu hỏi:** "Đẩy nó đi đâu?"
- **Tuyến dẫn:** SC01 → J1 → APRON_02. (KHE_02 đã nhìn thấy từ J1 lúc đi đường vòng HIL_01: một con tê giác, một hốc trắng, chưa có quả dùng. Đây là điểm gây tò mò có chủ đích.)
- **Bố trí:** module KHE (mục 3.1). Từ OBS02 (50;47) thấy G03, hốc trắng bên phải khe, rãnh trượt và đá đứng (51,8;44,4). Biển hình: bí ngô → tê giác → mũi tên vào hốc.
- **Lời giải có đồ:** đứng trên đá đứng (hoặc bất kỳ chỗ nào trong nón 25–55°), ném bí ngô, chạy ngay. Khe thông 3,35 s, player cần 1,91 s.
- **Lời giải không đồ:** dụ húc. Đứng ngoài miệng khe cách G03 ~2,5 m. Nó lao 3 m ra sân, Dash ngang, vào khe trong ≈ 2,7 s nó hồi và đi về.
- **Sai và sửa:** đứng thẳng trước khe thì tê giác nằm sâu trong khe, khe vẫn kín. Rãnh trượt và đá đứng nằm ngay đó để so. Chờ tê giác đi về chỗ (1,5 s) rồi ném lại; mất 1 trong 4 quả. Cà chua: tê giác ăn (nhắc bài HIL_01).
- **Học được:** hướng đẩy do chỗ mình đứng quyết định (R5); đọc hốc trắng và rãnh.
- **Thay đổi map:** Người chăn cừu mở cổng SC02 "Dốc Chăn" (46;24): đường dốc từ Bãi Chăn xuống Sân Trạm, đúng thưởng "lối tắt dốc". Câu thoại: "Đường dốc sau chuồng tôi đi tắt xuống trạm, tôi mở cho anh."
- **Lượt về:** SC02, 78 m, không quái trong 11 m. Từ đây Bãi Chăn thành hub phía Bắc cho Khe Ớt và HIL_05.

### 9.3 HIL_03 — Thợ rèn / 4 quặng đồng tự đào

- **Câu hỏi:** "Đào giữa vùng nguy hiểm."
- **Kiện:** đơn sản xuất. Thẻ đơn ghi "Mạch đồng ở Bãi Lợn Lòi". Marker chỉ khách (Master 12.2). Từ sân lò rèn (OBS03 (64;68)) thấy bãi, mạch đồng lấp lánh, rào FENCE_03 và Mỏm Đồng phía sau.
- **Luật cần nhớ:** mỏ là tương tác Khóa và nút Action **không bật khi đang bị tấn công** (Master v2 4.1, kể cả quái bị khống chế mà vẫn đang đuổi). Đứng đào ngay dưới mũi lợn lòi là không làm được. Câu hỏi thật là "làm sao để lợn lòi **thôi đuổi**?".
- **Lời giải không đồ (D04 trong địa hình mới):** đứng trong vùng dụ trước FENCE_03, dụ H01 lao. Rào đổ (hoặc player bị húc bay vào rào và rào vẫn đổ). Trong `recovery_after_break_fence` 2 s, chạy lên lối mỏ. Mỏm Đồng cách anchor 16,2–16,8 m, ngoài leash 10 m, nên lợn lòi bỏ đuổi và về. Đào CU_03 và CU_04 yên ổn (2 × 2 = 4 quặng).
- **Lời giải có đồ:** đứng ở mạch Đông (82;56,5), ném cà chua vào H01. Lợn Lòi chạy trốn ngược hướng player, ra cửa Tây bãi, khoảng 13 m (> leash 10). Hết Fear, nó **phải đi về** (Master 6.1.1), không đuổi, nên Action bật. Đào CU_01 rồi CU_02 (cách nhau 4 m): 1,2 + 0,7 + 1,2 = 3,1 s, trong khi lợn lòi cần ≈ 2,4 s đi về + 1 s "!" + 1,1 s lấy đà ≈ 4,5 s. **[greybox]** (hướng chạy Fear thật trong bãi và tốc độ về của lợn lòi).
- **Sai và sửa:** đứng ở mạch Tây rồi Fear thì lợn lòi chạy vào vách Đông, vẫn trong vùng, hết Fear lại đuổi. Action vẫn tắt, người chơi thấy nút không sáng. Chuyển sang mạch Đông hoặc dùng rào. Bị húc khi đang đào: mất lượt đào đó, mỏ còn nguyên (Master 3.6).
- **Lượt về:** đi ra qua mép bãi (có thể bị lợn lòi rượt ngắn, lò rèn ngoài leash) → PATH_HIL03 → SC01.
- **Thay đổi map:** `workshop_unlocked` (Xưởng trong thành, `unlocks_on_complete`). Thợ rèn xuống thành; lò rèn trên đồi treo biển. Rào FENCE_03 giữ trạng thái vỡ, Mỏm Đồng thành điểm đào đồng an toàn lâu dài. Không mở lối tắt mới vì đường lò rèn → sân Thợ mỏ đã ngắn (23 m) và không có quái.

### 9.4 HIL_04 — Chủ trại len / 2 bánh cà rốt tự nấu

- **Câu hỏi:** "Đàn đông, đèo hẹp."
- **Bố trí:** Dốc Len rộng 5,4 m, G05–G07 đứng hàng ngang ở X = 90 (kẽ 0,45–0,55 m, kín). Hốc NICHE_04 trên vách Bắc ngay sau G05. B02 trên mỏm vách Nam: tầm 8 m phủ nửa Nam dốc, **gồm cả đá đứng (84,4;81,6)** (góc 30°, cách G05 6,5 m), không phủ mép Bắc. Từ OBS04 (76;80) thấy cả ba thứ.
- **Xoắn so với HIL_02:** (1) không cần dọn cả đàn, đẩy đúng một con là mở một làn; (2) con bên cạnh vẫn đứng đó, phải đi ngay; (3) chỗ đứng đúng góc nằm trong tầm Ong.
- **Lời giải có đồ:** đứng trên đá đứng, ném bí ngô vào G05 (đường bay cách thân G06 1,4 m, không trúng nhầm [số]). G05 vào hốc, mở làn Bắc rộng 2,2 m. Chạy ngay qua làn: tâm làn cách G06 1,6 m, quãng trong tầm húc 2,5 m của G06 dài 3,84 m = **0,70 s < `butt_windup` 0,8 s**, và hướng húc khóa trước đó 0,3 s nên trượt sau lưng [số]. Ong: ném giữa hai phát (lấy đà 0,9 + hồi 1,5 s), hoặc cà chua vào B02 trước.
- **Lời giải không đồ:** dụ G05 húc từ mép Bắc (87,5;78,35). Tới G06 là 3,0 m > 2,5 nên chỉ G05 húc. Chỗ này ngoài tầm ong (10,2 m). Né, rồi chạy qua làn Bắc trong ≈ 2,7 s. Đổi lại người chơi chịu rủi ro bị húc thay vì rủi ro trúng đạn ong. Chọn bên nào là quyết định của người chơi.
- **Lời giải nhanh tùy chọn (R4):** Ớt vào G06. Nó chạy loạn, va G05 và G07 làm chúng té (`FX_FALL_COLLISION` 1,5 s). Nhanh nhưng không đoán trước được.
- **Sai và sửa:** đứng mép Bắc (ngoài tầm ong) mà ném bí ngô thì góc gần 0°. G05 nằm ngay sau hàng, ở làn Bắc. Vẫn lách được giữa nó và G06 nhưng phải ở lâu hơn trong tầm húc của G06, dễ bị húc lùi ½ tim. Đẩy G06 (con giữa): làn mở giữa hai con, cả hai cùng kề. Bị húc thì bị đẩy ra khỏi hàng, tê giác về chỗ, làm lại.
- **Chỉnh so với World 5.2:** câu "một bí ngô đúng góc làm tê giác té đè đường cho tê giác khác chưa tới" cần luật "thân bị đẩy va quái khác", chưa có ở Master/Balance. Spec giữ đúng ý (một quả, đúng góc, đàn đông, Ong trên mỏm, Ớt tùy chọn, chuồng Cừu) bằng luật đã có: một quả mở một làn trong đàn.
- **Chuồng Cừu (tùy chọn):** CAGE_SHEEP trong NICHE_SHEEP. Lối vào đi qua mép tầm ong; trong hốc, vách chặn LOS và cách B02 8,7 m, nên khi vào tới nơi thì ong mất mục tiêu, Action bật.
- **Thay đổi map:** Chủ trại mở cổng SC04 (97;72) nối trại với sân lò rèn.
- **Lượt về:** SC04 → PATH_HIL03 → SC01, không quái.

### 9.5 HIL_05 — Lính trạm đèo / thư niêm (W7)

- **Câu hỏi:** tự lên kế hoạch, ba đoạn quen, không luật mới.
- **Tuyến dẫn:** SC02 (ngược) → Bãi Chăn → PATH_HIL05. Giữa mỗi đoạn có điểm quan sát an toàn: OBS05A (76;16), OBS05B (94;16), OBS05C (94;35).

| Đoạn | Bài | Lời giải không đồ | Lời giải có đồ |
|---|---|---|---|
| 1. Tê Giác + hốc (KHE_05) | Module KHE, **hốc bên trái** | Dụ húc ra sân, Dash, vào khe | Bí ngô từ đá đứng (79,6;18,2), góc 40° |
| 2. Ong + đèo (Đèo Ong) | Đèo 3,5 m dài 12 m, không né ngang được nhiều; B03 phủ Z 20–32 | Chạy đều không dừng (đạn khóa điểm cũ), Dash khi ong tích | Cà chua vào B03 |
| 3. Lợn Lòi + rào (FENCE_05) | Rào chắn đường lên trạm | Dụ H02 lao vào rào từ vùng dụ | Không cần quả; cà chua chỉ để thoát rượt sau khi rào đổ |

- **Vì sao đảo hốc ở KHE_05:** ba khe trước (KHE_02, KHE_C) đều có hốc bên phải. Đảo bên kiểm tra người chơi đọc rãnh và hốc trắng chứ không nhớ thói quen "đứng lệch trái". Vẫn là luật cũ (W7).
- **Sau rào:** đường trạm lên Bắc cách H02 ≥ 8 m và ra khỏi leash; Lính trạm cách H02 30 m.
- **Thay đổi map:** cổng SC05 (99;6) về Bãi Chăn. (v3: `north_gate_open` chuyển sang HIL_07.) Câu thoại (World 6): "Thư niêm này lên Đỉnh Gió đó. Bên kia cổng, đường còn dốc lắm."
- **Lượt về:** SC05, 48 m, không quái.

### 9.6 HIL_06 (v3): kiện nặng

- **Kiện:** đe sắt, **nặng**. **Khách:** N_HIL06 Thợ mỏ đá. **Nhận sau HIL_05.**
- **Luật kiện nặng (một câu):** khi mang kiện nặng, người chơi không Dash được và chạy chậm còn `PARCEL_01.heavy_speed_factor`; ném quả vẫn bình thường. HUD hiện icon quả tạ cạnh kiện, nút Dash mờ đi.
- **Câu hỏi:** "Không né được nữa, đi qua loài nào?" Lợn Lòi lao 11 m/s và đạn ong 7 m/s đều cần Dash hoặc tốc độ để né; Tê Giác đứng yên và Goblin chắn cổng thì không.
- **Ba lối (mục 6.2):**
  1. **Lối A, Vành Nam qua bãi lợn lòi (170 m):** KHE_V1 một bí ngô, rồi HV1. Không Dash thì không né được cú lao; phải Fear nó bằng cà chua trước khi vào vùng dụ, hoặc đã phá FENCE_V từ trước rồi Fear để băng bãi. Rồi cặp Goblin Đèo Mỏ.
  2. **Lối B, Vành Nam qua KHE_V2 (167 m):** hai khe, hai Tê Giác, hai bí ngô, rồi cặp Goblin. Không có gì phải né: lối sạch cho kiện nặng, giá là hai bí ngô và ít nhất hai cà chua.
  3. **Lối C, vòng Bắc (285 m):** KHE_05, Đèo Ong, Bãi Lợn Lòi Bắc, đường goòng. Ong B03 bắn dọc đèo 12 m: chạy chậm thì ăn hai phát. Dài và nguy hiểm nhất khi mang nặng; chỉ hợp với người đã phá sẵn FENCE_05.
- **Sai và sửa:** đi lối A như thói quen, tới vùng dụ thì không Dash được, bị lợn lòi húc. Hồi sinh ở trạm; lần sau thấy icon quả tạ và nút Dash mờ, chọn lối B.
- **Thay đổi map:** thợ mỏ đá cho chạy xe goòng: lối tắt hai chiều từ sân mỏ lên Mỏm Cần Trục không qua HQ2 (flag `cart_line_open`).

### 9.7 HIL_07 (v3): Boss Sừng Đá

- **Kiện:** can dầu đèn hiệu (kiện thường). Người giữ đèo thắp đèn ở Chòi Gió, lính trạm thấy đèn thì mở cổng Bắc. **Khách:** N_HIL07 Người giữ đèo. **Nhận sau HIL_06.** Thay HIL_05 làm đơn mở cổng Bắc (`north_gate_open`).
- **Boss:** SD, Balance `RHINO_ALPHA_HILLS_01`, tê giác chúa sừng to màu đá, to gấp rưỡi. Đứng chắn Đèo Sừng Đá rộng 4 m. Không thanh máu, không bị giết.
- **Đi từ quả ra mánh:** ở nhánh Đồi Đá người chơi chắc chắn có cà chua và bí ngô (bơ thuộc nhánh Rừng nên Boss không đòi).
  - Bí ngô ném từ phía trước: nó **ăn luôn** (Tê Giác thường chỉ ăn cà chua).
  - Cà chua ném trúng nó: ăn, không sợ, như mọi Tê Giác.
  - Cà chua ném **xuống đất bên sườn** (chọn điểm đất làm mục tiêu, Master 3.5): nó quay ngang ra cúi ăn trong `RHINO_ALPHA_HILLS_01.bait_eat_duration`. Lúc đó sườn nó quay về phía người chơi và bí ngô đẩy được.
- **Ba khóa.** Mỗi lần Sừng Đá bị đẩy vào một hốc là mở một khóa; nó trèo ra, lùi lên bậc trên. Ba vạch sơn trắng trên sừng mất dần.
  1. **Khóa 1, học (bậc 1, hốc NICHE_A1 ngay cạnh):** thử bí ngô thì bị ăn; thử cà chua thì bị ăn. Ném cà chua xuống đất phía Tây, nó quay ra ăn, bí ngô vào sườn đẩy nó sang Đông vào hốc.
  2. **Khóa 2, chọn chỗ đặt mồi (bậc 2):** hốc NICHE_A2 lệch 3 m so với chỗ nó đứng. Mồi phải đặt ở điểm khiến nó bước tới ngang hốc rồi mới quay sườn. Đặt sai thì bí ngô đẩy nó vào vách, không tính khóa.
  3. **Khóa 3, cả đàn (bậc 3):** DC1 và DC2 đứng hai bên. Cà chua làm mồi thì tê giác con chạy ra tranh ăn và báo động; phải ném mồi vào đúng điểm chỉ Sừng Đá với tới trước, rồi chọn góc để một bí ngô đẩy Sừng Đá vào NICHE_A3 mà đường đẩy không vướng tê giác con (bài HIL_04: góc quyết định làn).
- **Mở đủ ba khóa:** Sừng Đá kêu một tiếng, dẫn hai tê giác con trèo lên mỏm đá phía Đông đứng nhìn xuống. Đèo trống.
- **Không kẹt vì hết quả:** mỗi bậc có luống bí ngô (2 quả) và bụi cà chua dại (2 quả), mọc lại theo `INTERACT_01.boss_arena_regrow`. Luật "lời giải không tiêu đồ" không áp cho đơn Boss.
- **Thua:** Sừng Đá không đuổi (leash 3 m) nên chỉ thua khi tự lao vào sừng; hồi sinh ở OBS_BOSS, khóa đã mở giữ nguyên trong lần vào map.
- **Điểm quan sát:** OBS_BOSS (156;58), cách SD 12,8 m.

### 9.8 Mini Boss Tê Giác Đen (v3, tùy chọn)

- **Ở đâu:** GD, Hõm Rương, đứng chắn RES_M3_CHEST_VALLEY (dời tới (90;113)). Không đơn nào bắt gặp.
- **Balance:** `RHINO_BLACK_HILLS_01`. Da đen bóng, một sừng mẻ, nhỏ hơn Boss, to hơn Tê Giác thường.
- **Mánh (một):** bị đẩy vào hốc thì trèo ra sau `RHINO_BLACK_HILLS_01.niche_recover_duration`, nhanh hơn thời gian mở rương.
- **Một khóa, đi từ cà chua:** thứ vô dụng với Tê Giác thành thứ giữ chân nó. Bí ngô đẩy Tê Giác Đen vào hốc, rồi ném cà chua vào hốc: nó mải ăn `RHINO_BLACK_HILLS_01.bait_eat_duration` nên không trèo ra, đủ thời gian mở rương (Khóa 1 s).
- **Rương:** `chest_hills_valley`, kèm một con Cừu lạc buộc sau rương (cage_sheep_02_opened).

### 9.9 Loài thêm: Tê Giác Non và Rùa Đá (30/11/2026)

Anh yêu cầu 30/11: nhiều loài hơn với cùng 28 quái, nhìn là biết dùng quả gì, có con phải dùng hai quả (Master 6.10). Bốn quái đổi vai, **anchor giữ nguyên**; năm bài lõi HIL_01–HIL_05 và sân Boss không đổi.

| Instance | Loài | Thay cho | Ở đâu, đơn nào gặp | Dấu hiệu | Lời giải | Ném sai |
|---|---|---|---|---|---|---|
| DN1 | Tê Giác Non | Tê Giác GV1 | KHE_V1, cửa Thung Lũng Tê Giác: lối B của HIL_03, HIL_04, HIL_05, lối A và B của HIL_06, lối A của HIL_07 | Chưa có sừng, mắt to, chân run | Cà chua: chạy 13 m rồi đi bộ về, khe trống khoảng 9 s. Bí ngô và dụ húc vẫn được | Không có |
| DN2 | Tê Giác Non | Goblin GN1 | Cổng đá Nam Bãi Chăn: lối B của HIL_02 | Như trên | Như trên | Không có |
| RD1 | Rùa Đá | Tê Giác GV5 | KHE_V2: lối B của HIL_06, lối A của HIL_07 | Mai đá nặng nằm cạnh hốc trắng; có mùi quả là thò đầu hít | **Cà chua làm mồi, rồi bí ngô** trong 3 s nó thò đầu ăn: bị đẩy vào hốc, lật ngửa 6 s | Bí ngô lẻ nảy khỏi mai; cà chua lẻ chỉ làm nó thò đầu ăn rồi rụt lại |
| RD2 | Rùa Đá | Tê Giác G04 | KHE_C, đường vào rương ớt (tùy chọn) | Như trên | Như trên | Như trên |

- **Vì sao Tê Giác Non đứng ở cửa thung lũng:** Tê Giác lớn dạy "cà chua vô dụng với tê giác" ở HIL_01. Tê Giác Non đặt sau đó để người chơi phải **nhìn con vật** chứ không nhớ tên loài: không sừng, mắt to thì cà chua lại có tác dụng. Đây là bài đọc dấu hiệu rẻ nhất của cả game.
- **Rùa Đá dạy trước Boss:** Sừng Đá cũng mở bằng cà chua làm mồi rồi bí ngô. Người chơi gặp RD2 từ sau HIL_02 (rương ớt) và RD1 ở HIL_06, trước khi vào đèo Boss ở HIL_07.
- **Rùa Đá không bao giờ là lối duy nhất:** HIL_06 còn lối A và C; HIL_07 còn lối B. Nhưng với **kiện nặng** của HIL_06, lối B là lối duy nhất không gặp Lợn Lòi và Ong, nên đơn này giờ tốn ba quả trên lối an toàn (một cà chua cho Tê Giác Non, cà chua và bí ngô cho Rùa). Xem 14.7.
- **Hình học:** cả hai loài dùng tầm 6 m và leash 3 m của Tê Giác; DN2 thay Goblin (tầm 8) nên vùng nguy hiểm chỉ nhỏ đi. Test tính lại.
- **Chưa làm:** chưa mô phỏng đẩy Rùa vào hốc như module KHE gốc; cửa sổ 3 s chưa thử trên cảm ứng.

### 9.10 Quái khắc chế lẫn nhau (30/11/2026)

Anh yêu cầu 30/11: quái khắc chế lẫn nhau để người chơi tự tìm lời giải, có dấu hiệu để thử; rà lại vị trí quái. Luật: Master 6.12. Số: `MONSTER_INTERACT_01`. Mọi lời giải bằng quả đã duyệt vẫn đúng; các cặp dưới đây là **lời giải thêm, không tốn quả**.

Đồi Đá có **hai cặp**. Không dời con quái nào; thêm hai vật trang trí làm dấu hiệu.

| Cặp | Luật | Con gây ra → con hoặc vật chịu | Khoảng cách [số] | Giới hạn | Người chơi làm gì | Dấu hiệu tại chỗ | Chỉnh map |
|---|---|---|---:|---|---|---|---|
| T9 | 3 | Lợn Lòi HV1 ↔ Tê Giác Đen GD | 7,8 m | ≤ `BOAR_MEADOW_01.charge_distance` 10 m | Đứng giữa hai con, cho HV1 lao rồi bước ngang. Lợn lao vào vòng đá của tê giác: hai con ghì sừng `MONSTER_INTERACT_01.duel_duration`, không con nào để ý người chơi. 6 s đủ mở rương Hõm Rương | Hai con gườm nhau, cào chân mỗi khi con kia nhúc nhích | Không dời. Thêm tảng đá ở (86;111) có vết nanh một mặt, vết sừng mặt kia |
| T2 | 1 | Ong BT1 → Goblin GM1, GM2 | 14,1 m và 15,6 m | ≤ leash Goblin 10 m + tầm bắn ong 8 m | Cho hai Goblin Đèo Mỏ đuổi rồi chạy lên bậc đá dưới tổ, giữ Goblin giữa mình và tổ | Hai Goblin trộm quặng đi vòng xa vách có tổ, tay che đầu | Không dời. Thêm cọc gai ong ở (97;98) |

- **Luật 3 áp cho cả họ Tê Giác trừ Boss:** Tê Giác Đá, Tê Giác Non, Tê Giác Đen đều đấu với Lợn Lòi nếu bị lao trúng trong vòng đá. Boss Sừng Đá thì không, để trận Boss không có đường tắt.
- **Vì sao chọn GD:** T9 cho mini Boss Tê Giác Đen một lời giải thứ hai dài đúng bằng lời giải mồi của nó (`RHINO_BLACK_HILLS_01.bait_eat_duration` cũng 6 s), nên không rẻ hơn.
- **Rà vị trí:** bốn Lợn Lòi còn lại của map cách mọi Tê Giác hơn 13 m, ngoài tầm lao. Em không dời vì chúng đang giữ các bài rào yếu.

**T12, chọc tổ ong lớn (anh thêm 30/11).** Tê Giác Đá da dày nên không bị đốt: ở Đồi Đá đàn ong chỉ xử được Goblin và Lợn Lòi, bài bí ngô của tê giác giữ nguyên. Quái da mềm trong 25 m quanh từng tổ [số]:

| Tổ | Quái kéo đàn ong tới được |
|---|---|
| BT1 | Goblin GM1 14 m, GM2 16 m, Lợn Lòi HV1 24 m |
| BQ1 | Lợn Lòi HQ2 14 m |
| B02 | Lợn Lòi HV1 25 m, Goblin GM1 25 m |
| B03 | Lợn Lòi H02 21 m |
| B01, BV1, BV2 | Không con nào |

- **Không dời quái.** Ba tổ không có ai trong tầm nằm cạnh tê giác: chọc chúng là sai, và người chơi thấy ngay vì tê giác đứng yên giữa đàn ong.

## 10. Điểm tài nguyên cố định (C9)

| ID | Tọa độ | Vật phẩm (Balance 17.2) | Quái gần nhất [số] | Lý do đặt |
|---|---|---|---|---|
| CU_01, CU_02 | (82;58,5), (82;54,5) | 2 đồng mỗi điểm | H01 6,2 / 8,1 m | Lời giải Fear HIL_03: hai mạch sát nhau phía Đông để lợn lòi chạy ra cửa Tây |
| CU_03, CU_04 | (79;43,5), (82;45) | 2 đồng | H01 16,8 / 16,2 m | Phần thưởng của lời giải rào; điểm đào an toàn lâu dài sau HIL_03 |
| CU_05 | (97;86) | 2 đồng | G07 8,2 m | Sau hàng tê giác HIL_04, góc Nam trại len |
| CU_06 | (108;14) | 2 đồng | B03 22 m | Sân trạm, sau HIL_05 |
| FE_01, FE_02 | (102,5;54), (105,5;54,5) | 2 sắt mỗi điểm | H02 13,1 / 13,6 m | Nhánh sâu: phải dụ H02 phá FENCE_IRON. Sắt dùng từ Lv10, khi đó người chơi đã thạo lợn lòi |
| CHEST_CHILI | (33;10), Mỏm Ớt | 3 ớt + 3 hạt ớt, một lần (`chest_respawn` false) | RD2 12,6 m | Nhánh phụ nhìn thấy từ Bãi Chăn (rương đỏ sau khe). Trước 30/11 là chỗ tập bí ngô ngay sau HIL_02; nay Rùa Đá RD2 giữ khe nên là chỗ tập cà chua làm mồi rồi bí ngô (mục 9.9). Có trước HIL_04 để Ớt dùng được ở đó |
| CAGE_SHEEP | (74,5;85,5) | Cừu (C7, một lần) | B02 8,7 m, có vách chặn LOS | Đúng World: chuồng Cừu tùy chọn ở HIL_04, mở được từ Lv6 |

- Trước HIL_03, chỉ có CU_01/CU_02 (trong bãi H01) là đồng đào được mà không phải qua hàng tê giác HIL_04 hoặc KHE_05. Vì vậy bài HIL_03 không bị đi tắt bằng cách đào trước ở nơi khác.
- Tổng một vòng hồi: 12 đồng, 4 sắt, đủ một món đồng (2–3 quặng) mỗi chuyến.

### 10.1 Khu tùy chọn (v2)

Không đơn nào bắt vào. Mỗi khu dùng lại một module đã chứng minh ở mục 3.1 hoặc Đồng Cỏ 8.3, **tịnh tiến nguyên hình** nên các phép kiểm góc đẩy, bịt kín và cú lao giữ nguyên. Vị trí là A, cần greybox.

| Khu | Phạm vi | Quái | Module dùng lại | Phần thưởng | Lối vào |
|---|---|---|---|---|---|
| Thung Lũng Tê Giác | X 8–104, Z 94–118 | DN1; BV1, BV2; GV2–GV4; BV3; GQ1, GQ2 | KHE_05 tịnh tiến (−54; +92) → KHE_V1; Dốc Len tịnh tiến (−12; +26) → Dốc Nam; PASS_01 tịnh tiến (+70; +44) → Đèo Mỏ | CU_07, CU_08 (2 đồng mỗi điểm); RES_M3_CHEST_VALLEY (92;106): `chest_hills_valley` | Cổng Nam Sân Trạm Tây (10;72) → (10;94) → OBS_V1 (20;106). Đi được từ lần vào đầu |
| Mỏ Đá Cũ | X 108–148, Z 84–116 | HQ1–HQ3; BQ1, BQ2 | Rào yếu chuẩn Đồng Cỏ 8.3: FENCE_QUARRY X = 139; Z 93..99, HQ2 cách rào 9,0 m, điểm dụ (138;96) cách anchor 8,0 m | FE_03 (144;92), FE_04 (145;100): 2 sắt mỗi điểm, sau rào | Qua Đèo Mỏ từ Thung Lũng Tê Giác → OBS_Q (108;106) |
| Mỏm Cần Trục | X 122–138, Z 52–70 | BK1–BK3 | Ba ong bắn chéo (D03, Vườn Ong Đồng Cỏ) | RES_M3_CHEST_CRANE (130;60): `chest_hills_crane`. Từ mỏm thấy trạm đèo và ngọn hải đăng tắt đèn ở xa | Đường goòng từ sân mỏ (130;86) → OBS_K (130;76) |
| Khe Ớt, Hầm Sắt (v1) | Mục 7, 10 | RD2; H02 | | CHEST_CHILI; FE_01, FE_02 | Như v1 |

**Thung Lũng Tê Giác theo thứ tự đi về Đông:**
(v3: mục 3 và 5 dưới đây đã đổi quái; BV3 và ba ong Mỏm Cần Trục đã bỏ; xem bảng 8.1 và 6.1.)

1. **KHE_V1:** khe X 30–36, Z 105–107; DN1 tại P (30,6;106); hốc phía Bắc X 30,6–33,2, Z 102,5–105; đá đứng (25,6;110,2). Giống hệt KHE_05 (hốc bên trái).
2. **Bãi Đồng** X 38–60, Z 98–116: hai mạch đồng nằm dưới hai tổ ong (mỗi mạch cách tổ 4,5 m). Đào là Khóa 1,2 s: đọc nhịp bắn, Fear ong, hoặc đào giữa hai phát (lấy đà 0,9 s + hồi 1,5 s).
3. **Bãi Lợn Lòi Nam (v3)**: HV1 và FENCE_V thay ba tê giác; KHE_V2 với RD1 là lối tránh. Mô tả cũ của v2: **Dốc Nam** X 60–84, Z 103,35–108,7 (rộng 5,4 m): ba tê giác hàng ngang ở X = 78; hốc NICHE_V X 78–80,6, Z 100,85–103,35; đá đứng (72,4;107,6). Không có ong phủ đá đứng: dễ hơn HIL_04 một nấc, là chỗ tập lại.
4. **Hõm Rương** X 84–98, Z 98–114: rương cách BV3 5,4 m.
5. **Đèo Mỏ (v3)**: hai Goblin GM1, GM2 thay hai tê giác. Mô tả cũ của v2: X 96–104, Z 104,25–107,75 (3,5 m): hai tê giác vai kề vai, không hốc, đầu đèo nằm trong tầm BV3. Dụ húc từng con như lời giải kỹ năng HIL_01, hoặc bí ngô đẩy một con lùi 3 m rồi lách chữ S qua hai thân.

**Mỏ Đá Cũ:** sân mỏ có ba lợn lòi, ba hướng lao chéo nhau. Dụ HQ2 phá FENCE_QUARRY mở Hầm Sắt Đông (X 140–148, Z 86–106, ngoài leash HQ2: FE_03 cách anchor 14,6 m). Hai mạch sắt nằm dưới hai tổ ong.

| Điểm quan sát | Vị trí | Thấy gì | Quái gần nhất |
|---|---|---|---|
| OBS_HUB (Mỏm Trạm) | (12;58) | Ống khói lò rèn, tháp canh, cần trục | G01, 18,3 m |
| OBS_V1 | (20;106) | KHE_V1, hốc trắng, đá đứng | DN1, 10,6 m |
| OBS_V2 | (40;106) | Bãi Đồng, hai mạch lấp lánh, hai tổ ong | BV1, 13,5 m |
| OBS_V3 | (64;106) | Dốc Nam, ba tê giác, hốc | GV2, 14,1 m |
| OBS_Q | (110;106) | Sân mỏ, lán, rào, cần trục | GM2, 10,0 m |
| OBS_TRAI_S | (88;101) | Bậc đá lên trại len, tổ ong trên vách | GD, 9,2 m |
| OBS_GN1 | (80;44,5) | Cổng đá Nam Bãi Chăn, Tê Giác Non chắn | DN2, 11,5 m |
| OBS_BOSS | (156;58) | Đèo Sừng Đá, ba bậc, ba hốc, Boss ở bậc một | SD, 12,8 m |
| OBS_K | (130;76) | Mỏm Cần Trục, rương, hải đăng ở xa | HQ2, 20,0 m |

Kiểm lối tắt: Thung Lũng Tê Giác và Mỏ Đá Cũ bị vách Z 90–98 và vách X 108 ngăn với Dốc Len, Trại Len, Hầm Sắt và Bãi Lợn Lòi Bắc. (Câu của v2, đã thay ở v3: Vành Nam nối tới trại len, trạm đèo và mỏ đá theo bảng 6.2.)

## 11. Khách cho đơn bảng

**Đơn bảng buộc qua một đoạn quen (Master 12.10, anh chốt 29/11).** Trong lúc player mang đơn bảng gửi một khách, cổng lối tắt do chính khách đó mở sẽ đóng; giao hoặc hủy thì mở lại. Cổng của khách khác và rào đã vỡ giữ nguyên. Thợ rèn đã xuống thành nên không là khách trên map. Thời gian Gấp = 2 × chạy thuần tuyến dẫn + 60 s (Balance 9), tính từ ENTRY/trạm.

| Khách | Cổng đóng khi mang đơn | Tuyến dẫn | Quái chắc chắn gặp | Dài | Thời gian Gấp |
|---|---|---|---|---:|---:|
| Thợ mỏ | Cổng SC01 (40;70) | PATH_ENTRY + PATH_HIL01_DETOUR | B01 (hoặc G01, G02 nếu tự qua đèo) | 80 m | 2 × 15 + 60 = 90 s |
| Người chăn cừu | Cổng SC02 (46;24) | PATH_ENTRY + SC01 + PATH_J1 + PATH_HIL02 | G03 | 93 m | 2 × 17 + 60 = 94 s |
| Chủ trại len | Cổng SC04 (97;72) | PATH_ENTRY + SC01 + PATH_HIL03 + PATH_HIL04 | G05, G06, G07, B02 | 113 m | 2 × 21 + 60 = 102 s |
| Lính trạm đèo | Cổng SC05 (99;6) | PATH_ENTRY + SC02 ngược + PATH_HIL05 | G08, B03, H02 | 186 m | 2 × 34 + 60 = 128 s |

Mỗi khách chỉ có đơn bảng sau khi đã giao đơn chính của họ. Tuyến của người chăn cừu và chủ trại len dùng cổng SC01 của thợ mỏ: cổng đó vẫn mở vì đơn không gửi thợ mỏ.

## 11.1 Art direction (cho họa sĩ)

Viết cho họa sĩ concept và môi trường. Nhãn A (30/11/2026): đề xuất, chưa có concept art để kiểm. Phong cách chung ở Master 14.1 (low poly cel shading). Mỗi map có **một thời điểm trong ngày cố định**, không có chu kỳ ngày đêm. Màu hiệu ứng trạng thái (Fear, Slow, Stun, Ướt, Sleep) giống nhau ở mọi map, nên nền map không dùng các tông đó ở độ bão hòa cao.

**Vibe một câu:** Leo lên một vùng đồi đá khô khốc giữa trưa: nắng gắt, gió khô, mọi thứ đều cứng và có cạnh.

**Ba hình ảnh phải có trong concept:**

1. Đèo hẹp giữa hai vách đá đỏ, một con Tê Giác Đá đứng chắn giữa đèo, sau lưng nó là trời xanh ngọc không một gợn mây.
2. Ống khói lò rèn bỏ hoang trên sườn Tây, tháp canh trạm đèo ở Bắc, cần trục gỗ của mỏ ở Nam: ba mốc nhìn từ Mỏm Trạm.
3. Một quả bí ngô cam lăn trên nền đá đỏ, bụi bốc theo, đàn tê giác ngoái nhìn.

**Bảng màu (tỉ lệ diện tích trên màn hình):**

| Vai | Màu | Mã gợi ý | Tỉ lệ |
|---|---|---|---|
| Nền chính | Đất nung cam đỏ | #C8553D | 50% |
| Nền phụ | Be cát, nâu đá bóng râm | #E8C9A0, #7A4A3A | 25% |
| Trời | Xanh ngọc đậm | #2FA4A9 | 20% |
| Điểm nhấn | Xám ngà da tê giác, xanh xương rồng | #F5F0E6, #6B8F4E | 5% |

**Ánh sáng và thời điểm:** Mười hai giờ trưa. Nắng trắng từ đỉnh đầu, bóng đổ ngắn, đen và sắc cạnh. Không khí rung nhẹ vì nóng ở xa. Trời xanh đậm tương phản trực tiếp với đá cam.

**Chất liệu và hình khối:** Hình khối góc cạnh, phân tầng ngang: vách đá xếp lớp, bậc thang đá, hốc vách. Gỗ bạc màu vì nắng, dây thừng, sắt gỉ ở mỏ. Cây rất ít: xương rồng, cỏ khô, bụi gai.

**Khác các map kia ở đâu:** Map duy nhất tông nóng chủ đạo và gần như không có màu xanh lá. Cũng là map đầu tiên có độ cao thật: người chơi luôn thấy mình ở trên hoặc dưới một thứ gì đó.

**Không vẽ (để khỏi trùng map khác):** Cỏ xanh mướt, tán cây lớn, nước, sương, bất kỳ nguồn sáng nhân tạo nào.

**Ràng buộc đọc gameplay:** Mép vực và hốc vách (chỗ đẩy tê giác vào) phải có viền sáng hoặc đổi màu đá để đọc được từ camera gameplay. Tê Giác trắng ngà nổi trên đá đỏ; Lợn Lòi đổi sang nâu sẫm hơn Đồng Cỏ để không chìm vào nền.

## 12. Cờ lưu

| Flag | Ban đầu | Khi đổi |
|---|---|---|
| hills_station_discovered | false | Lần đầu vào map |
| delivery_HIL0x_completed / reward_HIL0x_claimed | false | Commit giao (Master 12.3), cùng transaction |
| goat_tomato_eaten_seen | false | Lần đầu tê giác ăn quả hoặc lần đầu player bị tê giác húc ở PASS_01; đổi marker HIL_01 |
| shortcut_hil01_open | false | Giao HIL_01 |
| shortcut_hil02_open | false | Giao HIL_02 |
| fence_hil03_broken | false | Cú lao hợp lệ vào FENCE_03 |
| workshop_unlocked | false | Giao HIL_03 (cũng đặt NPC thợ rèn ở thành) |
| shortcut_hil04_open | false | Giao HIL_04 |
| fence_hil05_broken, fence_iron_broken | false | Cú lao hợp lệ |
| shortcut_hil05_open | false | Giao HIL_05 |
| cart_line_open | false | Giao HIL_06: xe goòng chạy hai chiều sân mỏ ↔ Mỏm Cần Trục |
| boss_hills_locks | 0 | Runtime trong lần vào map, không ghi save: số khóa Sừng Đá đã mở (0–3). Rời map thì về 0 nếu chưa giao HIL_07 |
| boss_hills_cleared | false | Mở đủ ba khóa; ghi save. Sừng Đá và hai tê giác con chuyển lên mỏm đá, đèo trống vĩnh viễn |
| north_gate_open | false | Giao HIL_07 (v3; v2 là HIL_05) |
| chest_hills_valley_opened, cage_sheep_02_opened | false | Hoàn tất Khóa ở Hõm Rương (một lần) |
| chest_chili_opened, cage_sheep_opened | false | Hoàn tất Khóa (một lần) |
| board_gate_closed_<khách> | false | Runtime, không ghi save: true khi đang mang đơn bảng gửi khách đó (Master 12.10) |
| fence_quarry_broken | false | Cú lao hợp lệ của HQ2 vào FENCE_QUARRY |
| resource_<ID>_taken_at | null | Lấy điểm; hồi theo `resource_respawn_play_time` |

Load map: đọc cờ trước khi bật collision, nav và marker. Tê Giác, ong, lợn lòi về anchor khi load (R8).

## 13. Ca nghiệm thu bắt buộc

1. Spawn và trạm đúng tọa độ, không quái trong 12 m, không chuyển ngược khi vừa load.
2. Player (bán kính 0,35) chạy hoặc Dash vào mọi hàng tê giác đứng yên (PASS_01, 3 khe, Dốc Len) đều bị chặn. Không lọt kẽ ở 30 và 60 FPS.
3. Cà chua trúng tê giác: chụp, ăn, "!"; mọi tê giác trong 6 m cũng "!"; không con nào rời chỗ; quả bị trừ.
4. HIL_01: marker đổi sang đường vòng ngay sau `goat_tomato_eaten_seen`. Đường vòng giải được không đồ trong 3 lần thử của tester mới.
5. Module KHE: ném bí ngô ở các góc 0°, 15°, 40°, 55°. Chỉ 25–55° cho làn ≥ 1,2 m; 0° để tê giác nằm trong khe và khe vẫn kín.
6. Đo cửa sổ: từ lúc rời tay tới khi khe kín lại ≥ 3,0 s. Tester chạy ngay từ đá đứng qua được khe ≥ 9/10 lần.
7. Dụ húc (không đồ) qua được KHE_02 và Dốc Len. Húc trúng: ½ tim, đẩy lùi 2,5 m, không té.
8. HIL_03: đứng cạnh mỏ khi lợn lòi đang đuổi thì nút không chuyển sang Action. Sau khi lợn lòi bỏ đuổi (rào hoặc Fear ra ngoài leash) thì đào được cả 2 điểm.
9. Rào FENCE_03/05/IRON: cú lao từ ≥ 90% vùng dụ phá rào; rào giữ trạng thái qua save/load; tê giác không phá rào.
10. HIL_04: chạy ngay qua làn Bắc sau khi G05 vào hốc thì G06 không húc trúng ≥ 8/10 lần; dừng lại trong làn thì bị húc.
11. Mọi điểm giao: giao được khi không có quái đang đuổi; không NPC nào nằm trong tầm phát hiện quái từ anchor.
12. Lối tắt chỉ mở bởi đơn tương ứng. Đi ngược từ thành không ra sau thử thách của đơn đang mở (kiểm cả SC02 với HIL_03–05 và SC04 với HIL_05).
13. EXIT_TO_PEAK: trước HIL_07 đóng; sau HIL_07 lính chắn và nói đúng câu theo điều kiện thiếu; đủ SWA_08 + Lv15 thì chuyển map tới ENTRY_FROM_HILLS.
14. Rương ớt và chuồng Cừu một lần, không cấp trùng khi load giữa animation. Mỏ hồi đúng luật C9.
15. Hốc, rãnh trượt, đá đứng phân biệt được với vách thường trên màn hình điện thoại ở camera BACK (tester chỉ ra hốc mà không cần gợi ý).
16. (v2) Mang đơn bảng gửi thợ mỏ: cổng SC01 đóng, marker dẫn theo đường vòng; giao hoặc hủy thì mở lại. Đang đứng trong sân thì cổng không đóng.
17. (v2) KHE_V1 và Dốc Nam cho đúng kết quả ca 5 và ca 10 (module tịnh tiến nguyên hình).
18. (v2) Đào CU_07/CU_08 và FE_03/FE_04: trúng đạn ong giữa chừng thì hủy lượt đào, mỏ còn nguyên; có cửa sổ đào xong giữa hai phát.
19. (v2) FENCE_QUARRY vỡ khi HQ2 lao từ vùng dụ; HQ1, HQ3 lao vào rào thì cũng vỡ (rào yếu một nghĩa); Hầm Sắt Đông ngoài leash cả ba lợn lòi.
20. (v2, đã thay ở v3) Vành Nam nối tới trại len qua BT1, tới sân mỏ qua Đèo Mỏ, tới trạm đèo qua đường goòng và hành lang: đi hết từng đoạn ở bảng 6.1, đoạn "Mở" không quái nào bật "!", đoạn có nút bật đúng quái đã khai.
21. (v3) HIL_06: mang đe sắt thì nút Dash mờ, tốc độ còn `PARCEL_01.heavy_speed_factor`; ném quả bình thường. Lối B qua được không mất tim ≥ 8/10 lần; lối A không Fear lợn lòi thì bị húc ≥ 8/10 lần.
22. (v3) Sừng Đá: bí ngô từ trước bị ăn; cà chua trúng thân bị ăn; cà chua xuống đất trong `RHINO_ALPHA_HILLS_01.bait_reach_distance` thì nó bước tới, quay sườn đủ `bait_eat_duration`. Bí ngô trúng sườn đẩy nó 3 m; chỉ tính khóa khi thân nằm trong hốc.
23. (v3) Khóa 3: mồi đặt trong dải chỉ Boss với tới thì tê giác con không rời chỗ; đặt gần tê giác con thì tê giác con ăn và báo động, Boss không quay sườn.
24. (v3) Luống bí ngô và bụi cà chua ở ba bậc mọc lại sau `INTERACT_01.boss_arena_regrow`; tester hết sạch quả vẫn xong được Boss không rời đèo.
25. (v3) Tê Giác Đen: đẩy vào hốc rồi chạy thẳng tới rương thì bị húc trước khi mở xong ≥ 9/10 lần; ném thêm cà chua vào hốc thì mở xong ≥ 9/10 lần.
26. (v3) Xe goòng chỉ chạy sau `cart_line_open`; đang bị quái rượt thì không lên xe được (cùng luật Action giao).
27. (30/11, loài thêm) KHE_V1: cà chua vào DN1 làm nó chạy, đi qua khe trước khi nó về; cà chua vào Tê Giác lớn G03 vẫn bị ăn.
28. (30/11, loài thêm) KHE_V2: bí ngô lẻ vào RD1 nảy ra; cà chua rồi bí ngô trong 3 s đẩy nó vào hốc và lật ngửa 6 s.
29. (30/11, khắc chế) HV1 lao vào vòng đá của GD: hai con ghì sừng 6 s, rương Hõm Rương mở được trong lúc đó.
30. (30/11, khắc chế) BT1 bắn trúng GM1 đang đuổi: GM1 sợ 3 s.


## 14. Tham số cần thêm vào Balance và câu hỏi mở

> **Trạng thái 26/11 (v2.1):** mọi tham số và luật đề xuất dưới đây đã được gộp vào Balance v2.1 (mục 2, 4, 11.1 `INTERACT_01`) và Master v2. Số trong Balance thắng nếu khác bảng này.

| Key đề xuất | Giá trị A | Lý do |
|---|---|---|
| `PLAYER_01.body_radius` | 0,35 m | Mọi phép "thân tê giác chắn đường" cần bề rộng player; 0,7 m vai hợp với nhân vật cao 1,6 m |
| `RHINO_HILLS_01.herd_size` | **1–4** (thay 2–4) | Một tê giác bịt kín khe 2,0 m; đèo 3–4 m cần 2 tê giác (mục 3.1) |
| `RHINO_HILLS_01.return_walk_speed` áp dụng | mọi lần về chỗ (sau bị đẩy, sau húc, sau hiệu ứng) | Lời giải dụ húc dựa vào việc đi về chậm; Balance hiện chỉ ghi "sau khi bị đẩy vào hốc" |
| `mine_action_duration` | 1,2 s | Khóa; ngắn hơn khoảng trống sau Fear (≈ 4,5 s) đủ cho 2 mỏ + đi bộ |
| `chest_action_duration`, `rescue_cage_action_duration` | 1,0 s; 1,5 s (hợp nhất với Rừng: `INTERACT_01.chest_open_duration`, `INTERACT_01.cage_open_duration`) | Master có animation, Balance chưa có số |
| `CHEST_CHILI` nội dung | 3 ớt + 3 hạt ớt | Cùng khuôn với thưởng chanh SWA_03 |
| Ghi chú FX_KNOCKBACK_FALL | "push 3 m đi chéo hết vào hốc 2,6 × 2,5 m" | Thay câu "bằng độ sâu hốc" cho khớp hình học thật |

**Câu hỏi mở cần quyết hoặc playtest:**
1. Thân tê giác đang nằm có chắn đường như lúc đứng không (Master v2 5.1.4 để mở)? Spec giả định **có**, hình tròn 0,55 m. Nếu nằm dài hơn thì nón đúng hẹp lại; cần đo lại ca 5.
2. Pha lấy đà húc có hủy khi player ra khỏi 2,5 m không? Spec giả định **không** (ra đòn theo hướng đã khóa, như lợn lòi).
3. Quả bí ngô bay trúng thân quái khác trên đường bay thì trúng con đó (Master 3.5.2). Đường bay ở HIL_04 cách G06 1,4 m; cần thử với collider quả thật.
4. Tốc độ về chỗ của lợn lòi sau khi Fear đưa ra ngoài leash (ảnh hưởng lời giải Fear HIL_03).
5. Hướng chạy Fear của lợn lòi trong bãi kín: có thoát ra cửa Tây ổn định không.

**Mâu thuẫn hoặc thiếu đã phát hiện:**
- World 3.3 gọi HIL_01 là ngoại lệ W6, nhưng dụ húc vẫn là lời giải không đồ hợp luật. Giữ đường vòng làm lời giải được dẫn.
- Map Đỉnh Gió (PEA_04) đang đặt một tê giác trong đèo 4 m. Theo luật bịt kín mục 3.1, player lách qua được; nên dùng 2 tê giác hoặc khe ≤ 2,4 m (đã báo map-dinh-gio).

**Ghi chú v2 (30/11/2026):**
- Rương mới cần Balance: `chest_hills_valley` (3 quặng đồng + 2 bí ngô), `chest_hills_crane` (2 quặng sắt + 1 bình máu). Đã thêm vào `INTERACT_01`. Mạch mới dùng sản lượng Balance 17.2. Một vòng hồi giờ là 16 đồng, 8 sắt.
- Mạch sắt thứ hai (FE_03/04) có từ Lv5 nhưng đồ sắt cần Lv10: người vào sớm được tích sắt trước, không mặc được sớm.
- (Đã thay ở v3: BV3 bỏ, Đèo Mỏ do hai Goblin canh.)

### 14.6 Lớp v3: các chỗ em tự quyết (30/11/2026) và việc còn mở

Anh giao tự quyết ngày 30/11. Mỗi dòng dưới là một lựa chọn anh có thể đảo; đảo dòng nào thì chỉ phải sửa đúng các mục ghi ở cột cuối.

| # | Em chọn | Lý do | Đảo thì sửa |
|---|---|---|---|
| Q1 | Khung 180 × 120 (khung đề xuất ghi 21.600 m²: giữ diện tích, kéo dài về Đông) | Đèo Sừng Đá cần một dải riêng để Boss không nằm trong tầm đường nào khác | Mục 3, 6.1 E_BOSS, 7 PASS_ALPHA |
| Q2 | 28 quái, bốn loài: Tê Giác 14, Ong 7, Lợn Lòi 4, Goblin 3 (v2 là 30, ba loài) | Đường cong 20/28/28/36/44; thêm Goblin để lối vòng có loài giải được bằng cà chua | Bảng 8.1, 6.1, test |
| Q3 | Bỏ 12 quái khu tùy chọn (GV2–4, GQ1–2, BV3, HQ1, HQ3, BQ2, BK1–3), thêm 10 con làm nút canh | Quái v2 dồn ở khu tùy chọn, đường chính chỉ một lối; v3 đưa quái ra các nút của mạng đường | 6.1, 8.1, 10.1 |
| Q4 | Kiện nặng: không Dash, tốc độ × 0,8 | Chỉ khóa Dash thì người chơi vẫn chạy thoát ong; chậm hơn nữa thì đi 170 m thành chán | Balance 4.7, mục 9.6 |
| Q5 | Boss không đòi Bơ, chỉ cà chua và bí ngô | Người đi nhánh Đồi Đá trước có thể chưa có Bơ | 9.7 |
| Q6 | Sừng Đá ăn bí ngô nếu ném từ trước; mồi cà chua trên đất làm nó quay sườn | Đảo vai hai quả đã học: quả đẩy thành vô dụng, quả vô dụng thành chìa khóa | 9.7, Balance 4.8 |
| Q7 | Cổng Bắc mở sau HIL_07; kiện là can dầu đèn hiệu, người giữ đèo thắp đèn báo cho trạm | Boss phải là nút bắt buộc của map; đèn hiệu báo trước Đội Trưởng Đèn ở Đỉnh Gió | Mục 4, 12, World 3 |
| Q8 | Mini Boss Tê Giác Đen canh rương thung lũng và một con Cừu lạc | Anh yêu cầu mini Boss canh rương hoặc gia súc; đặt cả hai vào một chỗ để đáng công | 9.8, 10 |
| Q9 | Sau HIL_06 có xe goòng làm lối tắt | Lối A của HIL_07 dài 301 m, quá dài nếu phải đi lại sau khi thua Boss | 9.6, 12 |

**Việc còn mở:**
- Các nút mới (KHE_V2, bãi HV1, Đèo Mỏ, cổng DN2, đèo Boss) mới kiểm hình học tim đường, chưa mô phỏng đẩy bí ngô hay phủ vùng dụ lợn lòi như module gốc. KHE_V2 là module KHE_05 tịnh tiến nên thừa hưởng kết quả; bãi HV1 thì chưa.
- Khóa 2 và 3 của Sừng Đá phụ thuộc AI "bước tới mồi rồi quay sườn": cần prototype riêng trước khi dựng đèo. Nếu AI này khó làm, phương án lùi là bỏ bước đi, chỉ quay sườn tại chỗ, và Khóa 2 đổi thành hốc nằm chéo (dùng lại bài góc ném của HIL_04).
- Biên mỏng: N_HIL04 cách G06 đúng 9,0 m (bằng vùng Tê Giác, giữ từ v1).
- Thưởng HIL_06, HIL_07 và bảng đơn bảng cho hai khách mới: xem Balance 8 và mục 11 sau bước cân lại 37 đơn.

### 14.7 Ghi chú loài thêm (30/11/2026)

| Em tự quyết | Vì sao | Nếu anh muốn khác |
|---|---|---|
| Chỉ đổi vai quái của lớp v3 (GV1, GV5, GN1) và khe Ớt (G04) | Tê Giác của HIL_01–HIL_05 và Boss gắn với bài bí ngô đã kiểm; đổi là hỏng bài | Muốn loài thêm vào năm bài lõi thì phải viết lại bài đó |
| Tê Giác Non giữ thân to bằng Tê Giác lớn (0,55 m) | Để một con vẫn bịt kín khe 2 m theo luật chắn thân | Thân nhỏ hơn thì phải thu khe hoặc đặt hai con |
| Lối an toàn của kiện nặng HIL_06 giờ tốn ba quả | Rùa Đá cần nằm trên một đơn trước Boss để dạy trước | Nếu thấy đắt: đổi RD1 về Tê Giác thường, chỉ giữ RD2 ở khe Ớt |
| Rương ớt giờ cần hai quả (cà chua, bí ngô) thay vì một bí ngô | Cho Rùa Đá một chỗ tập không ép buộc | Trả G04 về Tê Giác thường |
