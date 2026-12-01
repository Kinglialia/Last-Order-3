# CHUYẾN HÀNG CUỐI CÙNG · MAP ĐẦM LẦY

**MAP_SWAMP_01 · Spec v2 · 30/11/2026 · Bản để duyệt trước greybox.** Mọi tọa độ, tuyến, instance và cờ trong file này là **A** (đề xuất cho build playtest). Nâng từ v1 (lưu ở `_archive/truoc_hoan_thien_2026-11-30/`) theo chuẩn Đồng Cỏ v3. Hướng anh chọn 29/11: **giữ lõi, mở rộng quanh nó**.

**Thay đổi so với v1:**

| # | v1 | v2 | Lý do |
|---|---|---|---|
| V1 | Khung 100 × 100 m | **140 × 120 m**, ba vùng: Bờ Bắc và Vườn Chanh, Cột Sống Cống, Đầm Đông (mới) | Có chỗ cho hai khu tùy chọn lớn; phần X 0–100, Z 0–100 giữ nguyên |
| V2 | 22 quái | **32 quái, có mặt từ lần vào đầu** (v1 đã vậy): 19 trên tuyến bắt buộc (3 / 1 / 4 / 3 / 8), 13 ở ba khu tùy chọn và đường dự phòng | Map tier 3 phải đông hơn Đồng Cỏ |
| V3 | Một nhánh phụ (Gò Rương) | Thêm Đầm Sen (đàn 5 ếch quanh rương) và Gò Hoang (4 Goblin khô + 1 Ong) | Hai bài "một quả, cả nhóm" ở cỡ lớn nhất luật cho phép |
| V4 | Đơn bảng đi lối tắt, không gặp quái | Đơn bảng buộc qua một đoạn quen (Master 12.10), mục 11. Thêm hai cổng sàn để có thứ đóng lại; người gác cống rời pool đơn bảng | Anh chốt 29/11 |

**Không đổi:** tọa độ và mọi phép kiểm [số] của SWA_01–05, luật cống, Gò Rương. **Không thêm luật mới.**

**Lớp v3 (30/11/2026): mạng đường, 8 đơn, Boss, mini Boss, kiện sợ ướt, lội nông.** Cùng cách làm với Map Rừng và Đồi Đá lớp v3; anh giao em tự quyết ngày 30/11, các chỗ tự quyết ghi ở mục 14.4.

| # | v2 | v3 | Lý do |
|---|---|---|---|
| M1 | Khung 140 × 120 | **200 × 130**: thêm Đầm Đông Xa (X 140–200) với Gò Muối, Bến Thuyền, Cống Cái | Map lớn dần (anh chốt 30/11) |
| M2 | Mỗi khách một lối, hai đường dự phòng | **Mạng đường** (mục 6.1–6.3): 10 đoạn mới, 16 lối, 9 vùng mở. Thêm địa hình **lội nông** | "Mở ở giữa, khóa ở nút" |
| M3 | 32 quái, ba loài | **36 quái, năm loài**: Ếch 22, Goblin 8, Ong 4, Sói 1, Lợn Lòi 1. Bỏ đàn E (5 ếch Đầm Sen), GH3, GH4, OH1; thêm 12 con ở các nút | Quái đa dạng dần; quái ra đứng ở nút của mạng đường |
| M4 | 5 đơn | **8 đơn**: SWA_06 (kiện sợ ướt), SWA_07 (kiện nặng), SWA_08 (Boss Ộp Đại) | Số đơn tăng dần |
| M5 | Gò Hoang: 4 Goblin + 1 Ong | **Mini Boss Goblin Thầy Cúng** cùng hai Goblin canh rương hạt chanh | Anh yêu cầu mini Boss canh rương |
| M6 | Đầm Sen: 5 ếch quanh rương | Vùng mở lớn nhất map, rương một lần | Chỗ nghỉ và mốc nhìn giữa đường lên Cống Cái; bài "một chanh, cả đàn" chuyển vào Boss |

## 1. Trạng thái và nguồn tham chiếu

- Luật: `01_GDD_Master_v2.md` (gốc khi v2 không ghi đè). Thay đổi: `00_README_Changelog.md` (C1–C11, R1–R8). Khung map: `03_World_v2.md` mục 3 và 5.3. Số: `02_Balance_Master_v2.md`, dẫn bằng key.
- File này chỉ giữ tọa độ, kích thước, tuyến, vật cản, instance quái, encounter, event không gian và cờ lưu của Đầm Lầy.
- Mọi khoảng cách ở mục 6, 8, 9 tính bằng script Python (khoảng cách XZ giữa gốc actor, tới polyline tim đường). Ghi rõ **[số]** là đã kiểm bằng số, **[greybox]** là cần dựng thử/playtest.
- Giả định duy nhất ngoài Balance: bán kính thân player 0,35 m (đề xuất thêm `PLAYER_01.body_radius`, mục 14). Mọi phép "lách qua thân quái" dùng khe hở ≥ 0,8 m tính từ tâm quái (thân quái 0,4–0,45 + player 0,35).

## 2. Vai trò, câu hỏi lớn, vòng chơi, mục tiêu học

**Vai trò (World 3):** map tier 3, ngõ cụt cuối nhánh Tây. Vào từ Rừng khi giao xong FOR_07 (v3; v2 là FOR_05) và đạt Lv10. Động từ mới: Dưa hấu (Stun + Ướt), Chanh điện (Blind, lan qua Ướt), combo C03. Quái mới: Ếch đầm. Quái cũ: Goblin (Goblin đầm, cùng số `GOBLIN_MEADOW_01`, chỉ khác skin), Ong gác. Luật địa hình mới: **lối ván và cống**. Mảnh sản xuất: vườn chanh điện, rương hạt dưa hấu.

**Câu hỏi lớn:** "biến một con thành cả nhóm". Mỗi đơn đưa người chơi một bước từ "một quả, một con" tới "một quả, cả đàn".

**Vòng chơi:** nhận kiện ở CITY_DISPATCH_01 → dịch chuyển tới STATION_SWAMP (hoặc đi bộ qua Rừng) → Bến Bắc → nhánh của đơn → giao → lối về ngắn → Bến Bắc.

**Nhịp năm đơn (kishōtenketsu, World 9):**

| Đơn | Bước | Học được |
|---|---|---|
| SWA_01 | Giới thiệu | Đọc vòng bóng của ếch: vòng khóa rồi mới đập, đừng đứng yên trong vòng |
| SWA_02 | Phát triển 1 | Lối ván chìm và cống. Dưa hấu Stun để có 2 s đứng yên quay cống. Thấy lớp Ướt lần đầu (R2) |
| SWA_03 | Phát triển 2 | Chanh điện lan qua đàn ếch vốn Ướt. Blind: quái ở yên, không thấy mình, thân vẫn chắn, phải len qua |
| SWA_04 | Xoắn | Quái khô không dẫn điện. Tự làm Ướt cả nhóm bằng nước văng, rồi chanh (C03 đầy đủ) |
| SWA_05 | Tổng kết (W7) | Ba đoạn quen: Ếch + ván, Goblin + cống, Ong + nhóm Ướt. Không luật mới |

**Lý do thứ tự:** quan sát trước, chủ động sau (World 3.1). Người chơi thấy điện lan qua ếch (SWA_03) trước khi phải tự tạo điều kiện lan (SWA_04). Cống dạy ở SWA_02 để từ SWA_03 trở đi nó thành ngôn ngữ chung của map (nhánh phụ ô Tây, Cống Nam ở SWA_05, các lối tắt do khách mở).

## 3. Hệ tọa độ, khung map, mặt đất, luật địa hình mới

| Thành phần | Đặc tả |
|---|---|
| Khung | **X = 0..200 m; Z = 0..130 m** (v3; v2 là 140 × 120). Dải X 140–200 là Đầm Đông Xa: Gò Muối, Bến Thuyền, Cống Cái. Gốc (0;0) góc Tây Bắc, +X Đông, +Z Nam, 1 unit = 1 m. Dải X 100–140 và Z 100–120 thêm ở v2 |
| Ba vùng (v2) | **Bờ Bắc và Vườn Chanh** (Z 0–40, X 0–60; mốc: tán chanh phát sáng) · **Cột Sống Cống** (X 20–100, Z 24–100; mốc: bánh xe cống lớn trên nóc nhà cống) · **Đầm Đông** (X 100–140; mốc: cây đa chết ở Gò Sen, cờ rách ở Gò Hoang). Cả ba mốc thấy từ Bến Bắc (50;10) |
| Đất đi được | Bờ đất, gò, bờ đê: Y = 0. Đường thường rộng 5,5 m |
| Lối ván (cố định và chìm) | Mặt ván rộng **3 m** (bằng cầu), Y = 0 khi nổi. Lan can thấp hai bên chỉ ở đoạn có ghi; còn lại mép ván hở xuống nước |
| Bờ chanh | Bờ ruộng hẹp rộng 3 m (chỉ ở SWA_03, lý do ở 9.3) |
| **Lội nông (v3)** | Nước tới mắt cá, đáy cát sáng nhìn thấy rõ, không có cọc đỏ. **Đi được, không Dash**, tốc độ còn `INTERACT_01.ford_speed_factor`. Ném quả bình thường. Mang **kiện sợ ướt** thì không vào được (mép lội nông thành vật cản, HUD hiện icon giọt nước gạch chéo) |
| **Ván đơn (v3)** | Ván hẹp **1,5 m**, chỉ ở E_VAN_DON. Ếch ngồi trên ván đơn (thân 0,8 m) chừa 0,35 m mỗi bên < 0,7 m thân player: **bịt kín**, phải dời nó đi |
| Nước sâu | Mặt nước Y = −0,3 m. **Không đi, không Dash, không bơi** (W3). Mép bờ/ván có collision theo hình nhìn thấy |
| Vách ô cống | Hàng cọc tre + phên cao 0,6 m quanh mỗi ô cống, không đi được, không trông như đường |
| Sậy | Chỉ trang trí thấp (< 0,8 m), không chặn tầm nhìn, không collision. Lý do: tránh lẫn với luật bụi rậm của Rừng |

### 3.1 Luật địa hình mới: lối ván chìm và cống

1. **Ô cống** là một vùng nước kín bởi vách cọc tre, có một **bánh xe cống**. Trong ô có một hoặc hai đoạn **ván chìm**: mặt ván Y = −0,6 m nằm dưới mặt nước 0,3 m, nhìn thấy rõ (gỗ sáng dưới nước trong), hai bên cắm **cọc tre đầu sơn đỏ** mỗi 3 m đánh dấu tuyến. Ván chìm là nước sâu về luật: không đi được.
2. **Quay cống** = Action tại điểm thao tác cách bánh xe 1 m. Nhóm tương tác **Khóa** (Master v2 3.6): đứng yên, không nhận di chuyển/Dash/ném, không queue. Thời lượng `INTERACT_01.sluice_turn_duration` = 1,0 s. Trong 1 s đó nước trong ô rút xuống Y = −0,9 m theo nhịp quay; hết 1 s ván lộ ra và đi được ngay. Không có thời gian chờ thứ hai.
3. **Bị đánh trúng** trước khi hết 1 s: hủy, nước dâng lại ngay về mức cũ, quay lại từ đầu. Hết 1 s là xong vĩnh viễn: bị đánh sau đó không mất kết quả.
4. **Một chiều, vĩnh viễn:** cống đã hạ không nâng lại; bánh xe chuyển sang trạng thái "đã mở" (chốt khóa, cờ xanh), Action không còn hiện. Cờ lưu ghi save ngay khi xong (như rào vỡ ở Đồng Cỏ), không chờ lần giao kế.
5. **Cống của khách:** một số ô do khách hạ như event sau giao (giống N03 sửa cầu): hoạt cảnh `DELIVERY_01.bridge_repair_sequence` 3 s, không bắt player làm gì.
6. Ván dẫn ra hai đầu bằng dốc 1,5 m nối Y = 0. Quái và player chỉ dùng ván khi đã nổi; nav cập nhật cùng frame với collision.

**Lý do:** đầm lầy thật được quản lý bằng cống, nên luật đọc ngay bằng mắt: thấy ván dưới nước + cọc đỏ + bánh xe = "quay cái này thì có đường". Luật dùng nút Action có sẵn (W3), một chiều để không có trạng thái lật qua lật lại phải nhớ. Nó tạo đúng thứ Stun cần: **lý do phải đứng yên giữa vùng nguy hiểm** (R3 gốc, Master v2 7.5.3).

## 4. Cửa map, spawn, trạm dịch chuyển

| ID | Tọa độ | Quy tắc |
|---|---|---|
| ENTRY_FROM_FOREST | (50;0), trigger rộng 6 m ở mép Bắc | Nối EXIT_TO_SWAMP của Rừng. Đi vào trigger → về Rừng |
| SPAWN_FROM_FOREST | (50;3,5), hướng +Z | Gần nhất quái: Ếch A1 23,9 m **[số]** ≥ `map_entry_no_enemy_radius` 12 m |
| STATION_SWAMP | (42;6), hướng Đông Nam nhìn về Bến Bắc | Trạm duy nhất của map, đích của dịch chuyển một chiều từ thành. Gần nhất quái 30,2 m **[số]** |
| BEN_BAC | (50;10) | Ngã ba trung tâm bờ Bắc: Đông (SWA_01), Nam (cột sống), Tây (bờ đê Tây) |

Map là **ngõ cụt**: không có cửa nào khác. Nhìn từ Gò Bà Đồng (Nam) thấy trên skybox phía Đông Bắc một ngọn núi có hải đăng tắt đèn (Đỉnh Gió). Lý do: thỏa World 8.6 (thấy vùng sau trước khi mở) mà không cần cửa thật, và nối với câu thoại của bà đồng.

## 5. Khách và công trình

| ID | Vai trò | Tâm công trình | NPC đứng (X;Z) | Tiếp cận |
|---|---|---|---|---|
| NPC_SWA01 | Ngư dân | Chòi cá trên cọc (92;16), sàn X 86–96, Z 0–20 | (90;14), nhìn Tây ra ván | Từ VAN_E1 (Tây) |
| NPC_SWA02 | Người gác cống | Nhà cống (50;50), móng 8 × 5 | (50;45,5), nhìn Bắc ra ô cống | Từ VAN_MID (Bắc) |
| NPC_SWA03 | Người trồng chanh | Lều vườn (2;24), vườn X 0–8,5, Z 10–38 | (3;24), nhìn Đông ra cổng vườn | Từ bờ chanh (Đông) |
| NPC_SWA04 | Người trạm cân | Nhà cân (90;69), sàn X 80–96, Z 62–74 | (86;64,5), nhìn Bắc | Từ VAN_TC (Bắc) |
| NPC_SWA05 | Bà đồng | Nhà sàn (66;95), gò X 20–72, Z 86–98 | (64;91), nhìn Tây | Từ đường gò (Tây) |
| NPC_SWA06 (v3) | Người muối cá | Lều muối (164;50), Gò Muối X 150–172, Z 44–62 | (160;54), nhìn Tây | Từ Gò Lau (Tây) hoặc Đê Đông (Bắc) |
| NPC_SWA07 (v3) | Thợ đóng thuyền | Xưởng thuyền (158;116), Bến Thuyền X 142–172, Z 104–124 | (152;112), nhìn Tây | Từ ván đơn (Tây) hoặc lội Nam (Bắc) |
| NPC_SWA08 (v3) | Người giữ Cống Cái | Chòi cống (197;48) | (194;46), nhìn Bắc | Chỉ từ Bắc, qua đập Cống Cái (Boss) |

Khoảng cách NPC tới quái gần nhất **[số]**: NPC_SWA01 8,4 m tới Ếch A3 (> detection 7, > leash 4); NPC_SWA02 13,8 m tới Ếch C1, 20,4 m tới G1 (> leash 10); NPC_SWA03 7,8 m tới Ếch B4 (> 7); NPC_SWA04 17,4 m tới G4; NPC_SWA05 20,1 m tới Ếch D3, 22 m tới Ong OS1 (> tầm bắn 8 + roam 2). v3: NPC_SWA06 22,4 m tới Ong OM1; NPC_SWA07 22,8 m tới Cá Sấu CS1 (> leash 10); NPC_SWA08 10,2 m tới bánh xe thứ ba của Boss (> 7). Mọi NPC có nền trống 3 m (`npc_front_clear_radius`).

## 6. Tim đường và tuyến

Polyline là trục greybox, không phải rail. Tuyến dẫn tính từ STATION_SWAMP vì đơn chính và đơn bảng đều có thể dịch chuyển tới trạm.

| ID | Tim đường (X;Z) |
|---|---|
| PATH_ENTRY | (50;0) → (50;3,5) → (50;10) |
| PATH_SWA01 | (42;6) → (50;10) → (66;10) → (68;12) → VAN_E1 (68;18) → (78;18) → (78;14) → (86;14) → (90;14) |
| RETURN_SWA01 | (90;14) → (90;4) → GATE_SWA01 (86;2) → bờ đê Đông Bắc (72;2) → (56;3) → (42;6) |
| PATH_SWA02 | (42;6) → (50;10) → (50;28) → (52;29) → W1 (60;29); rồi (50;30) → VAN_MID (50;32) → (50;44) → (50;45,5) |
| ALT_SWA02 (W6) | (42;6) → (26;10) → bờ đê Tây → W_R (26;39,5) → VAN_R (28,75;38) → (34;38) → Gò Rương → VAN_R2 (38;42) → (42;45) → (50;45,5) |
| RETURN_SPINE | (50;45,5) → (50;32) → (50;10) → (42;6) |
| PATH_SWA03 | (42;6) → (50;10) → (26;10) → (26;24) → OBS3 (23,7;24) → bờ chanh → cổng vườn (8,5;24) → (3;24) |
| RETURN_SWA03 | (3;24) → GATE_VUON (3;10) → (6;4) → (24;4) → (42;6) |
| PATH_SWA04 | (42;6) → cột sống → (50;44) → (52;47) → (58;49) → VAN_DONG → (64;49) → (68;49) → (70;43,5) → (80;42,5) → (86;50) → (86;58) → VAN_TC → (86;64,5) |
| ALT_SWA04 (W6) | (42;6) → (56;3) → (72;2) → GATE_SWA01 → chòi → VAN_E2 (92;20) → (92;30) → (86;34) → (86;38) → (94;44) → (94;56) → (92;62) → (86;64,5) |
| RETURN_SWA04 | (86;64,5) → VAN_TC_TAY (80;66) → (56;66) → (56;54) → (52;47) → (50;44) → cột sống → (42;6) |
| PATH_SWA05 | (42;6) → cột sống → (50;44) → (46;51) → VAN_S1 (44;54) → (44;62) → (36;62) → (36;66) → (36;72) → W2 (28;72); rồi (36;74) → VAN_S2 (36;78) → (36;86) → (40;89,5) → (51;90) → (64;91) |
| RETURN_SWA05 | (64;91) → VAN_BD (66;86) → (66;66) → (56;66) → (56;54) → (52;47) → (50;44) → cột sống → (42;6) |

"Cột sống" = bờ đê Giữa (50;10)–(50;26) + bệ cống (50;26)–(50;32) + VAN_MID (50;32)–(50;44).

| Đơn | Tuyến đi | Dài | Chạy thuần 5,5 m/s | Lượt về | Dài | Chạy thuần |
|---|---|---:|---:|---|---:|---:|
| SWA_01 | PATH_SWA01 | 60 m | 11 s | RETURN_SWA01 | 59 m | 11 s |
| SWA_02 | PATH_SWA02 | 63 m | 11 s | RETURN_SPINE | 44 m | 8 s |
| SWA_03 | PATH_SWA03 | 70 m | 13 s | RETURN_SWA03 | 57 m | 10 s |
| SWA_04 | PATH_SWA04 | 103 m | 19 s | RETURN_SWA04 | 97 m | 18 s |
| SWA_05 | PATH_SWA05 | 138 m | 25 s | RETURN_SWA05 | 102 m | 19 s |
| Dự phòng | ALT_SWA02 / ALT_SWA04 | 73 / 121 m | 13 / 22 s | | | |

**Khoảng cách lượt về tới quái [số]:** RETURN_SWA01 cách Ếch A3 8,0 m (> 7); RETURN_SPINE cách G1 12,0 m (> detection 8, > leash 10); RETURN_SWA03 cách Ếch B4 7,8 m; RETURN_SWA04 và RETURN_SWA05 cách Ếch C1 9,0 m, G1 12,0 m. Không lượt về nào đi qua vùng phát hiện của quái.

### 6.1 Mạng đường (v3): đoạn mới

Luật: Master 12.12. **Mở** là đoạn không quái nào phát hiện được người đi trên tim đường; đoạn có nút phải lọt đúng tầm các quái đã khai. `tests/test_maps.py` tính lại từ bảng này. Đoạn tên E_FORD là **lội nông**.

| ID | Tim đường (X;Z) | Nút canh |
|---|---|---|
| E_DE_TAY | (42;6) → (26;10) → (26;34) | Mở |
| E_FORD_VUON | (26;34) → (16;34) → (8,5;34) → (2;34) → (2;26) → (3;24) | OV1 |
| E_TC_DONG | (96;68) → (104;66) → (116;64) → (126;64) | M1 |
| E_LAU_MUOI | (128;62) → (134;60) → (146;58) → (154;56) → (160;54) | OM1 |
| E_FORD_LAU | (126;64) → (130;70) → (142;70) → (152;64) → (160;54) | OM1 |
| E_FORD_NAM | (130;70) → (136;84) → (144;98) → (150;108) → (152;112) | CS1 |
| E_VAN_DON | (64;91) → (72;92) → (88;96) → (106;104) → (124;110) → (140;112) → (152;112) | CU1, CU2, EV1 |
| E_BAC_DONG | (96;10) → (104;10) → (104;4) → (128;4) → (150;6) → (166;10) | WD1 |
| E_DE_MUOI | (160;54) → (158;44) → (156;30) → (160;18) → (166;10) | Mở |
| E_BOSS | (166;10) → (174;14) → (180;20) → (186;28) → (192;36) → (194;46) | OP, K1, K2 |

- E_LAU_MUOI là **ván chìm**, bánh xe WM ở mép Đông Gò Lau; E_FORD_LAU là lối lội nông vòng phía Nam cùng tới Gò Muối. Cả hai nằm dưới tầm ong OM1.
- E_FORD_VUON vào vườn chanh bằng cổng Nam (8,5;34), mở từ đầu; trong vườn đi sát rào Tây để ngoài tầm B4.
- E_VAN_DON là ván đơn 1,5 m. E_TC_DONG và E_BAC_DONG là ván thường 3 m và bờ đê 4 m.

### 6.2 Lối tới từng khách (v3)

"Không quả": Có = có lời giải không tiêu quả; Khó = có nhưng đòi kỹ năng; Không = phải tiêu quả. "Lội" = có đoạn lội nông.

| Khách | Đơn | Lối | Tuyến | Quái gặp | Loài | Không quả |
|---|---|---|---|---|---|---|
| NPC_SWA01 | SWA_01 | A | PATH_SWA01 | A1, A2, A3 | Ếch | Có (đi đều qua vòng bóng) |
| NPC_SWA02 | SWA_02 | A | PATH_SWA02 | G1 | Goblin | Không (dưa hấu) |
| NPC_SWA02 | SWA_02 | B | ALT_SWA02 | R1, R2 | Ếch | Khó (dụ nhịp ếch) |
| NPC_SWA03 | SWA_03 | A | PATH_SWA03 | B1, B2, B3, B4 | Ếch | Khó (lượn bờ chanh); chanh thì dễ |
| NPC_SWA03 | SWA_03 | B | E_DE_TAY, E_FORD_VUON | OV1 | Ong | Khó (lội dưới tầm ong); Lội |
| NPC_SWA04 | SWA_04 | A | PATH_SWA04 | G2, G3, G4 | Goblin | Không (dưa hấu và chanh) |
| NPC_SWA04 | SWA_04 | B | ALT_SWA04 | A3, OE1 | Ếch, Ong | Có (đọc đạn ong) |
| NPC_SWA05 | SWA_05 | A | PATH_SWA05 | C1, C2, C3, D1, D2, D3, G5, OS1 | Ếch, Goblin, Ong | Không |
| NPC_SWA05 | SWA_05 | B | PATH_SWA04, E_TC_DONG, E_FORD_NAM, E_VAN_DON | CS1, CU1, CU2, EV1, G2, G3, G4, M1 | Ếch, Goblin, Cá Sấu, Cua | Không; Lội |
| NPC_SWA06 | SWA_06 | A | PATH_SWA04, E_TC_DONG, E_LAU_MUOI | G2, G3, G4, M1, OM1 | Ếch, Goblin, Ong | Không |
| NPC_SWA06 | SWA_06 | B | PATH_SWA01, E_BAC_DONG, E_DE_MUOI | A1, A2, A3, WD1 | Ếch, Sói | Khó (móc qua Sói bằng chòi cá); Bơ thì dễ |
| NPC_SWA06 | SWA_06 | C | PATH_SWA04, E_TC_DONG, E_FORD_LAU | G2, G3, G4, M1, OM1 | Ếch, Goblin, Ong | Không; Lội (cấm với bao muối) |
| NPC_SWA07 | SWA_07 | A | RETURN_SWA05, E_VAN_DON | CU1, CU2, EV1 | Ếch, Cua | Không (dưa hấu cho từng cua, hoặc ếch EV1 đập lật CU1) |
| NPC_SWA07 | SWA_07 | B | PATH_SWA04, E_TC_DONG, E_FORD_NAM | G2, G3, G4, CS1, M1 | Ếch, Goblin, Cá Sấu | Không (dưa hấu rồi chanh); Lội |
| NPC_SWA08 | SWA_08 | A | PATH_SWA01, E_BAC_DONG, E_BOSS | A1, A2, A3, K1, K2, OP, WD1 | Ếch, Sói | Boss |
| NPC_SWA08 | SWA_08 | B | PATH_SWA04, E_TC_DONG, E_FORD_LAU, E_DE_MUOI, E_BOSS | G2, G3, G4, K1, K2, M1, OM1, OP | Ếch, Goblin, Ong | Boss; Lội |

**Ghi chú:**
- SWA_01 một lối: đơn dạy Ếch. Từ SWA_02 mỗi khách có ít nhất hai lối với bộ loài khác nhau.
- SWA_03 lối B lội nông dưới tầm ong OV1: không Dash, chậm 20%, nên ăn một phát nếu không Fear ong hoặc không canh nhịp bắn. Bài "điện chạy qua nước" ở lối A vẫn là lối được dẫn.
- SWA_05 lối B là vòng Đông: dài hơn gấp đôi, đổi đàn ếch D và ong OS1 lấy Cá Sấu Bùn CS1 và hai Cua Đầm trên ván đơn.
- SWA_06: lối C có đoạn lội nông nên **không đi được khi mang bao muối**; lối A và B khô.
- Mọi lối tới NPC_SWA08 đều qua đập Cống Cái.
- Độ dài từ STATION_SWAMP theo tim đường [số]: SWA_03 lối A 70 m, lối B 74 m; SWA_05 lối A 134 m, lối B 284 m; SWA_06 lối A 175 m, lối B 191 m, lối C 183 m; SWA_07 lối A 189 m (sau SWA_05, qua lối tắt bà đồng), lối B 193 m; SWA_08 lối A 192 m, lối B 278 m.

### 6.3 Vùng mở (v3)

Đầm Lầy là map của nước, nên vùng mở là các **gò, bến và đầm sen cạn**. Trong vùng mở đi tự do, không quái nào phát hiện được.

| ID | Hộp (X0–X1; Z0–Z1) | Nối | Có gì |
|---|---|---|---|
| ZONE_BO_BAC | (22–62; 0–11) | Cửa Rừng, trạm, Bến Bắc, ba hướng đi | Ba mốc vùng |
| ZONE_NHA_CONG | (40–56; 44–51) | Gò Nhà Cống: cột sống, ô Đông, ô Tây, ván Nam | Nhà cống, bánh xe lớn trên nóc |
| ZONE_BA_DONG | (53–72; 87–98) | Gò Bà Đồng: đường gò, ván đơn sang Bến Thuyền | Nhà sàn, nhìn thấy hải đăng |
| ZONE_TRAM_CAN | (80–96; 62–74) | Sàn trạm cân: ván Đông, ván Gò Hoang, lối tắt Tây | Cân đồng |
| ZONE_DAM_SEN | (104–126; 12–32) | Đầm Sen: chòi cá, bờ đê Bắc Đông | Cây đa chết, RES_M4_CHEST_LOTUS (một lần) |
| ZONE_GO_LAU | (120–131; 60–70) | Ngã tư Đông: ván trạm cân, ván chìm và lội sang Gò Muối, lội Nam | Bánh xe WM, lau trắng |
| ZONE_GO_MUOI | (150–172; 44–62) | Gò Muối: Gò Lau, Đê Đông | Ruộng muối trắng, lều muối |
| ZONE_DE_DONG | (152–164; 14–42) | Đê Đông: Gò Muối lên Cống Cái | OBS_BOSS, nhìn thấy cả đập |
| ZONE_BEN_THUYEN | (142–172; 104–124) | Bến Thuyền: ván đơn, lội Nam | Xưởng thuyền, thuyền úp |

Tổng khoảng 2.840 m², bằng 11% map (phần còn lại phần lớn là nước).

## 7. Địa hình, vật cản, vật thể đặc biệt

### 7.1 Vùng đất

| ID | Phạm vi | Ghi chú |
|---|---|---|
| BO_BAC | X 20–72, Z 0–12; dải Tây Bắc X 0–20, Z 0–8 | Bờ rừng. Có trạm, Bến Bắc |
| DE_GIUA | X 47,25–52,75, Z 12–26 | Bờ đê cột sống |
| BE_CONG | X 44–56, Z 24–34 + sân bánh xe X 56–66, Z 24–34 | Bệ cống Giữa. W1 ở sân bánh xe phía Đông, lệch khỏi cột sống |
| DE_DONG_BAC | X 72–86, Z 0–4 | Bờ đê nhỏ 4 m tới cổng sau chòi |
| DE_TAY | X 23,25–28,75, Z 10–40 | Bờ đê Tây, cuối có W_R |
| BO_CHANH | X 8,5–23,25, Z 22,5–25,5 | Bờ ruộng hẹp 3 m |
| VUON_CHANH | X 0–8,5, Z 10–38 | Vườn có rào chắc, cổng Đông (8,5;24), cổng Bắc GATE_VUON (3;10) |
| GO_RUONG | X 34–40, Z 34–42 | Gò nhỏ giữa ô Tây, nhìn thấy từ VAN_MID (cách mép 8,5 m) |
| GO_NHA_CONG | X 40–58, Z 44–54 | Gò trung tâm |
| GO_KHO | X 64–88, Z 40–58 | Gò khô của Goblin, ổ rơm (78,5;49) |
| GO_CONG_NAM | X 22–40, Z 66–78 | Gò Cống Nam |
| GO_BA_DONG | X 20–72, Z 86–98 | Gò nhà sàn |
| GO_LAU (v3) | X 120–138, Z 58–72 | Gò lau, ngã tư Đông. Bánh xe WM ở (134;61) |
| GO_MUOI (v3) | X 150–172, Z 44–66 | Ruộng muối, đất trắng |
| DE_DONG (v3) | X 152–168, Z 6–44 | Bờ đê rộng 6 m từ Gò Muối lên Cống Cái |
| BEN_THUYEN (v3) | X 142–172, Z 104–124 | Bến gỗ và bãi đất |
| DAP_CONG_CAI (v3) | Đập gỗ rộng 5 m theo E_BOSS, từ (174;14) tới (192;36) | Ba bánh xe WC1 (180;20), WC2 (186;28), WC3 (192;36). Mỗi bánh xe có một luống dưa hấu và một bụi chanh dại cách 4 m về phía Tây |
| BAI_BUN (v3) | X 142–154, Z 84–96 | Bãi bùn của Cá Sấu Bùn CS1 (trước 30/11 là lợn lòi), nổi giữa đoạn lội Nam |

### 7.2 Lối ván

| ID | Loại | Polyline | Điều khiển | Ban đầu |
|---|---|---|---|---|
| VAN_E1 | Cố định, gấp khúc 2 lần | (68;12) → (68;18) → (78;18) → (78;14) → (86;14) | | Nổi |
| VAN_E2 | Cố định, gấp khúc | (92;20) → (92;30) → (86;34) → (86;38) → (94;44) → (94;56) → (92;62) | | Nổi |
| VAN_TC | Cố định | (86;58) → (86;62) | | Nổi |
| VAN_S1 | Cố định, gấp khúc | (44;54) → (44;62) → (36;62) → (36;66) | | Nổi |
| VAN_MID | Chìm, ô Giữa | (50;32) → (50;44), 12 m | W1, player quay (SWA_02) | Chìm |
| VAN_DONG | Chìm, ô Đông | (58;49) → (64;49), 6 m | Người gác cống, event giao SWA_02 | Chìm |
| VAN_R, VAN_R2 | Chìm, ô Tây | (28,75;38) → (34;38); (38;42) → (42;45) | W_R, player quay (tùy chọn) | Chìm |
| VAN_S2 | Chìm, ô Nam | (36;78) → (36;86), 8 m | W2, player quay (SWA_05) | Chìm |
| VAN_TC_TAY | Chìm, ô Đông Nam | (80;66) → (56;66) → (56;54) | Người trạm cân, event giao SWA_04 | Chìm |
| VAN_BD | Chìm, ô Bà Đồng | (66;86) → (66;66) | Bà đồng, event giao SWA_05 | Chìm |
| VAN_SEN (v2) | Cố định, gấp khúc | (96;10) → (104;10) → (112;14) | | Nổi |
| VAN_HOANG (v2) | Cố định, gấp khúc | (96;68) → (104;72) → (110;80) | | Nổi |
| VAN_TC_DONG (v3) | Cố định | Theo E_TC_DONG | | Nổi |
| VAN_MUOI (v3) | Chìm, ô Muối | Theo E_LAU_MUOI, đoạn (134;60) → (154;56), 20 m | WM, player quay (SWA_06 hoặc bất kỳ lúc nào) | Chìm |
| VAN_DON (v3) | Cố định, **ván đơn 1,5 m** | Theo E_VAN_DON, đoạn (72;92) → (140;112) | | Nổi |
| LOI_VUON, LOI_LAU, LOI_NAM (v3) | Lội nông | Theo E_FORD_VUON, E_FORD_LAU, E_FORD_NAM; rộng 6 m | | Luôn đi được, trừ khi mang kiện sợ ướt |

Ván chìm do khách hạ nhìn thấy được từ trước (cọc đỏ, ván dưới nước) để người chơi biết có lối tắt đang chờ.

### 7.3 Bánh xe cống và cổng

| ID | Điểm thao tác | Ô | Ghi chú |
|---|---|---|---|
| W1 | (60;29), bánh xe (61;29) | Giữa | Trục xích chạy tới cửa cống mép ô |
| W_R | (26;39,5) | Tây | Cuối bờ đê Tây |
| W2 | (28;72), bánh xe (27;72) | Nam | Phía Tây Gò Cống Nam |
| WM (v3) | (134;61) | Muối | Mép Đông Gò Lau, trong tầm ong OM1 (6,7 m) |
| WC1, WC2, WC3 (v3) | (180;20), (186;28), (192;36) | Cống Cái | Ba bánh xe của Boss (mục 9.10). Ộp Đại ngồi lên bánh xe đang đóng |
| GATE_SWA01 | (86;2) | | Cổng rào chắc sau chòi, ngư dân mở khi giao SWA_01 |
| GATE_VUON | (3;10) | | Cổng Bắc vườn, người trồng chanh mở khi giao SWA_03 |
| GATE_TC_W (v2) | (80;66), mép Tây sàn trạm cân, đầu VAN_TC_TAY | | Cổng sàn, người trạm cân mở khi giao SWA_04; đóng tạm khi mang đơn bảng gửi trạm cân (mục 11) |
| GATE_BD_N (v2) | (66;86), mép Bắc gò Bà Đồng, đầu VAN_BD | | Cổng rào, bà đồng mở khi giao SWA_05; đóng tạm khi mang đơn bảng gửi bà đồng |
| RAO_TRONG_VUON | Quanh hai cây chanh vườn | | Rào thấp trong vườn, mở cùng lúc giao SWA_03 |

### 7.4 CameraBlock (Master 7.1)

Tán cây chanh, cọc tre đầu đỏ, cột treo đèn lồng ở chòi, cần câu dựng ở chòi, cột xích bánh xe. Mái chòi, nhà sàn, nhà cống, nhà cân và phên ô cống thuộc WORLD.

## 8. Quái

### 8.1 Bảng instance

Mọi instance có mặt từ lần đầu load map. Lý do: các vùng tách nhau bằng nước, tuyến dẫn của đơn trước không đi qua vùng của đơn sau; quái đứng sẵn cho người chơi thấy trước, không pop-in (Đồng Cỏ 9.2).

| Instance | Balance ID | Anchor (X;Z) | Khu | Idle nhìn | Bài |
|---|---|---|---|---|---|
| A1 | FROG_SWAMP_01 | (71;15) lá súng, cách tim ván 3 m | VAN_E1 | Tây | SWA_01 |
| A2 | FROG_SWAMP_01 | (78;18) **ngồi trên ván**, ở góc gấp | VAN_E1 | Tây | SWA_01 |
| A3 | FROG_SWAMP_01 | (82;11,5) lá súng, cách tim ván 2,5 m | VAN_E1 | Tây | SWA_01 |
| G1 | GOBLIN_MEADOW_01 | (62;29), sau bánh xe W1 2 m | Sân bánh xe | Tây về cột sống | SWA_02 |
| B1–B4 | FROG_SWAMP_01 | (16,2;23,3), (14,4;24,7), (12,6;23,3), (10,8;24,7) **trên bờ chanh** | BO_CHANH | Đông | SWA_03 |
| R1, R2 | FROG_SWAMP_01 | (22,5;43), (25;44,4) lá súng | Ô Tây, cạnh W_R | Bắc | Tùy chọn / W6 của SWA_02 |
| G2, G3, G4 | GOBLIN_MEADOW_01 | (75;47), (75;49), (75;51), hàng ngang trước ổ rơm | GO_KHO | Tây ra VAN_DONG | SWA_04 |
| OE1 | BEE_GUARD_MEADOW_01 | (98;47) trên cọc ngoài nước | VAN_E2 | Tây Bắc | W6 của SWA_04 |
| C1 | FROG_SWAMP_01 | (47;59) lá súng | VAN_S1 | Bắc | SWA_05 đoạn 1 |
| C2 | FROG_SWAMP_01 | (44;62) **ngồi trên ván** ở góc gấp | VAN_S1 | Bắc | SWA_05 đoạn 1 |
| C3 | FROG_SWAMP_01 | (33;64,5) lá súng | VAN_S1 | Đông | SWA_05 đoạn 1 |
| G5 | GOBLIN_MEADOW_01 | (26;72), sau W2 2 m | GO_CONG_NAM | Đông | SWA_05 đoạn 2 |
| D1, D2, D3 | FROG_SWAMP_01 | (40,2;84,3), (42,5;83), (44,8;84,3) lá súng | Ven Gò Bà Đồng | Tây | SWA_05 đoạn 3 |
| OS1 | BEE_GUARD_MEADOW_01 | (42,5;85) tổ treo trên **cọc tre mục** nghiêng, ngay trên đàn ếch | Ven Gò Bà Đồng | Tây | SWA_05 đoạn 3 |
| GH1 | GOBLIN_MEADOW_01 | (118;88), giữa bếp trại | Gò Hoang | Tây Bắc | Tùy chọn |
| GH2 | GOBLIN_MEADOW_01 | (120;89,2) | Gò Hoang | Tây Bắc | Tùy chọn |
| TC | GOBLIN_SHAMAN_SWAMP_01 | (121;84,5) | Gò Hoang: mini Boss Thầy Cúng (mục 9.11) | Tây Bắc | Tùy chọn |
| OV1 | BEE_GUARD_MEADOW_01 | (14;40) trên cọc ngoài nước | Lội Vườn | Bắc | Nút E_FORD_VUON |
| M1 | FROG_SWAMP_01 | (108;62) lá súng cạnh ván | Ván trạm cân Đông | Tây | Nút E_TC_DONG |
| EV1 | FROG_SWAMP_01 | (90;93) lá súng sát ván đơn, cách cua CU1 3,6 m | Ván đơn: ếch M2 cũ **dời từ ván trạm cân** (30/11, mục 9.13) | Nam | Nút E_VAN_DON |
| OM1 | BEE_GUARD_MEADOW_01 | (140;64) trên cọc giữa ô Muối | Ô Muối | Tây | Nút E_LAU_MUOI và E_FORD_LAU |
| CS1 | CROC_SWAMP_01 | (148;90) | Bãi Bùn: Cá Sấu Bùn (thêm 30/11) nằm phơi, lưng phủ bùn khô | Tây | Nút E_FORD_NAM |
| CU1, CU2 | CRAB_SWAMP_01 | (88;96), (106;104) **ngồi trên ván đơn** | Ván đơn: Cua Đầm (thêm 30/11) | Tây | Nút E_VAN_DON |
| WD1 | WOLF_FOREST_01 | (138;13) | Bờ đê Bắc Đông: sói đầm đi lẻ | Tây | Nút E_BAC_DONG |
| OP | FROG_KING_SWAMP_01 | (180;20) ngồi trên bánh xe WC1 | Đập Cống Cái: Boss Ộp Đại (mục 9.10) | Tây | SWA_08 |
| K1, K2 | FROG_SWAMP_01 | (178,5;22), (180,5;22,8) | Đập Cống Cái: hai ếch con theo Boss | Tây | SWA_08 |

Tổng 36: Ếch 20 (đàn A 3, B 4, R 2, C 3, D 3, M 1, EV 1, K 2 và Boss OP), Goblin 8 (kể cả mini Boss TC), Ong 4, Sói 1, Cua Đầm 2, Cá Sấu Bùn 1 (30/11: hai Ếch ván đơn và Lợn Lòi Bãi Bùn đổi vai, mục 9.12; trước đó Ếch 22, Lợn Lòi 1). Bản v2 có 32: v3 bỏ E1–E5, GH3, GH4, OH1 và thêm 12 con. Mỗi đàn ếch là một nhóm riêng cho `max_simultaneous_hops_per_group`. Đàn K chỉ có 2 con, M1 và EV1 đi lẻ (dưới `group_size` 3–5, như đàn R): nút canh trên ván không cần cả đàn.

### 8.2 Hệ quả của luật ếch (kiểm bằng số, dùng cho mọi bài)

- Vòng bóng bám theo player trong 0,6 s đầu wind-up, khóa 0,4 s, rồi ếch bay 0,5 s. Từ lúc khóa tới lúc đập có 0,9 s. Để ra khỏi vòng cần đi 1,5 + 0,35 = 1,85 m → **tốc độ tối thiểu ≈ 2,1 m/s** **[số]** (giả định đập sau khi bay, mục 14).
- Hệ quả thiết kế: người đang chạy luôn ra khỏi vòng. Ếch chỉ thật sự nguy hiểm khi player **phải chậm lại hoặc đứng yên**: góc ván gấp khúc, thân ếch chắn một phần lối, hoặc thao tác Khóa (quay cống, hái, mở rương). Mọi bài ếch trong map được đặt theo đúng ba tình huống này. Lý do: không đặt số mới, dùng địa hình để biến vòng bóng thành câu hỏi.
- Ếch ngồi trên ván 3 m (A2, C2): thân 0,8 m ở giữa, chừa 1,1 m mỗi bên ≥ 0,7 m thân player **[số]**: lách được nhưng phải đi chậm và chỉnh hướng.
- Ếch đáp xuống ván sau cú nhảy, nằm hồi 1,5 s rồi về lá súng: một thân mới trên ván, đi vòng được (ván 3 m).

### 8.3 Ràng buộc Goblin và Ong

- **G1, G5 lệch khỏi tuyến chính:** G1 cách tim cột sống 12 m (> detection 8, > leash 10) **[số]**: mọi chuyến về sau đi cột sống không bị G1 phát hiện. Mép Tây vùng phát hiện của G1 ở X = 54 trên trục Z = 29.
- **G1 leash:** đầu VAN_MID (50;32) cách anchor 12,4 m > 10: Goblin bị bỏ lại khi player xuống ván. NPC_SWA02 cách 20,4 m.
- **G5 leash:** đầu VAN_S2 (36;78) cách anchor 11,7 m > 10.
- **G2–G4:** NPC_SWA04 17,4 m; RUONG_TH_02 12,75 m.
- **Ong không nằm trên tuyến:** OE1 cách VAN_E2 4,0–5,0 m; OS1 cách tuyến gò 4,2 m. Không có đoạn đi ngang dưới ong (luật Đồng Cỏ O01).

## 9. Năm đơn chính

Dữ liệu chung (Master 12.7): `required_level` 10; nguồn CITY_DISPATCH_01; `is_mandatory` true; SWA_01 cần FOR_07 (v3), mỗi đơn sau cần đơn trước. Thưởng mỗi đơn 180 Gold, 100 XP (Balance 8) → Lv11 … Lv15.

### 9.1 SWA_01 · Ngư dân · Đèn lồng câu đêm · "Đọc vòng tròn trên đất"

- **Tuyến dẫn:** PATH_SWA01. **Quái:** A1, A2, A3.
- **Bố trí:** OBS1 (65;9) trên bờ Bắc, cách A1 8,5 m **[số]**: thấy cả ba ếch, thấy A2 ngồi trên ván ở góc gấp. VAN_E1 gấp khúc hai lần, mỗi góc là chỗ player giảm tốc. Ba ếch cách nhau 7,6 m nên thường chỉ 1–2 con trong tầm cùng lúc.
- **Lời giải không đồ:** đi liên tục, tới góc thì chỉnh hướng ngay; thấy vòng dưới chân thì đi tiếp hoặc Dash. Lách A2 bên mép ván (1,1 m).
- **Lời giải có đồ:** cà chua Fear A2 khỏi góc ván (ếch chạy 4 m/s). Chanh (nếu đã tìm ở cây chanh dại) Blind từng con; ếch ở đây cách nhau 7,6 m > 3 m nên **không lan**, đây là bài trước của SWA_03.
- **Sai và sửa:** đứng lại ở góc để nhìn → vòng khóa → trúng ½ tim. Lùi về bờ Bắc là ra khỏi tầm (ếch leash 4 m, không đuổi), đọc lại rồi đi.
- **Học được:** vòng bóng = chỗ sắp đập; vòng khóa thì rời đi; đứng yên là nguy hiểm.
- **Thay đổi map sau giao:** GATE_SWA01 mở (`gate_swa01_open`). Thưởng 4 dưa hấu.
- **Lượt về:** RETURN_SWA01 qua bờ đê Đông Bắc, cách A3 8,0 m, không gặp ếch.

### 9.2 SWA_02 · Người gác cống · Bánh xe cống mới · "Choáng để làm việc"

Kiện đổi nhẹ so với World: bánh xe là **phụ tùng cho Cống Đông**, không phải cho W1 (W1 vẫn chạy được). Lý do: người chơi phải quay W1 trước khi tới khách, nên kiện không thể là bánh xe của chính W1.

- **Tuyến dẫn:** PATH_SWA02 tới W1, rồi VAN_MID. **Quái:** G1.
- **Bố trí:** OBS2 (50;28) giữa bệ cống, cách G1 12,0 m **[số]**: thấy ván chìm có cọc đỏ, bánh xe W1, Goblin đứng sau bánh xe, nhà cống bên kia ô. Lối tới W1 là sân bánh xe hẹp theo trục Z = 29 từ Tây sang Đông, nên player tiến thẳng về phía G1.
- **Vì sao không quay suông được [số]:** player vào vùng phát hiện ở X = 54, tới W1 sau ≈ 1,09 s, quay xong ở ≈ 2,19 s. G1 hết pha ! ở 1,0 s, tới tầm đánh 1,8 m ở 1,11 s, đòn trúng ở 1,81 s < 2,19 s → bị ngắt. Biên 0,38 s **[greybox]**.
- **Lời giải dạy (dưa hấu):** ném khi vừa vào tầm 7 m (X = 55), vẫn chạy. Quả rời tay ở X ≈ 57,75, cách W1 2,25 m.

  | Mốc (giây từ lúc bị phát hiện) | Sự kiện |
  |---|---|
  | 0,18 | Bấm dưa ở 7 m, vẫn chạy |
  | 0,68 | Quả rời tay (anim 0,5 s), cách W1 2,25 m |
  | 1,04 | Dưa trúng G1 (G1 vừa chạy 0,3 m tới đón quả): Stun tới 3,04; G1 phủ lớp Ướt cyan dưới sao choáng (R2) |
  | 1,09 → 2,19 | Tới W1, quay 1 s (tính cả 0,1 s tự tiếp cận) |
  | 3,04 | G1 hết Stun. **Biên 0,85 s** |

  Kiểm theo công thức của brief: đi từ chỗ rời tay tới cống 0,41 s + 1,0 s = 1,41 s ≤ 2,0 − 0,5 biên ✓ **[số]**. Ném đứng yên ở 7 m rồi đi bộ 5 m vẫn đủ: quay xong ở 2,69 s, Stun hết 3,20 s, biên 0,51 s **[số]** (thời gian bay của quả có lợi cho player vì Stun tính từ lúc trúng).
- **Sau khi quay:** chạy vòng thân G1 (sân rộng 10 m) về VAN_MID. G1 hết Stun còn cách ≈ 7 m, nhanh hơn 1 m/s, bỏ rượt khi ra khỏi leash ở mép bệ: bị rượt một đoạn ngắn kiểu D02, không tới khách.
- **Lời giải có đồ khác:** cà chua Fear 3 s (G1 chạy xa ≈ 13 m) dư thời gian. Bơ không đủ (Goblin chậm 3,25 m/s vẫn tới kịp trong 1 s).
- **Lời giải không đồ (W6):** ALT_SWA02 qua ô Tây: quay W_R giữa hai ếch R1, R2 bằng cách dụ nhịp nhảy (9.6), ván ô Tây nổi, đi Gò Rương → VAN_R2 → Gò Nhà Cống. Dài 73 m so với 63 m, có một bài ếch thay cho bài Goblin. Lý do chọn đường này thay cho "dụ đòn rồi Dash tới bánh xe": tính với vị trí G1 sau bánh xe, Goblin luôn chắn đường Dash và biên chỉ 0,17 s, không đủ tin cậy.
- **Sai và sửa:** quay mà không khống chế → bị đánh, nước dâng lại, chạy lên cột sống (ngoài leash G1) rồi thử lại. Ném dưa sai lúc (quả bám mục tiêu nên không hụt, Master 3.5.2) → còn 3 dưa, hoặc đi ô Tây.
- **Học được:** hiệu ứng mua thời gian để làm việc khác; dưa hấu vừa Stun vừa Ướt (thấy lớp cyan lần đầu).
- **Thay đổi map:** VAN_MID nổi vĩnh viễn (do player). Sau giao: người gác cống lắp bánh xe vào Cống Đông, hoạt cảnh 3 s, VAN_DONG nổi (`sluice_east_lowered`), mở đường sang Gò Khô cho SWA_04.
- **Lượt về:** RETURN_SPINE, cách G1 12 m.

### 9.3 SWA_03 · Người trồng chanh · Kéo tỉa · "Điện chạy qua nước"

- **Tuyến dẫn:** PATH_SWA03. **Quái:** B1–B4 (luôn Ướt).
- **Nguồn chanh trước bài:** CHANH_DAI, cây chanh dại mọc ngoài vườn ở hốc phía Tây bờ đê (24,5;18,5), cách B1 9,6 m **[số]**: hái (Khóa) an toàn, cho 2 chanh. Người chơi chưa có chanh trước đơn này, cây dại là lần "tìm được" đầu tiên (World 3: quả tìm được).
- **Bố trí:** bờ chanh hẹp 3 m. Bốn ếch ngồi trên bờ so le hai hàng Z = 23,3 và 24,7, cách nhau 1,8 m theo X. Khoảng cách liền kề 2,28 m ≤ `C03.link_distance` 3 m **[số]** (biên 0,72 m). OBS3 (23,7;24) ở mép bờ đê, cách B1 7,53 m: ngoài detection 7, trong tầm chanh 8 **[số]**. Mép bờ đê cách B1 7,05 m: người đi bờ đê Tây không bị nhảy.
- **Vì sao bờ 3 m:** để thân ếch chặn một phần. Lối lách tồn tại (R1): ở X của ếch hàng Bắc phải đi Z ≥ 24,1; ở X của ếch hàng Nam phải đi Z ≤ 23,9. Đường lượn chữ S nhẹ, khe từ tâm ếch 0,8 m **[số]**. Vòng đập 1,5 m phủ hết bề rộng bờ, nên khi không Blind, chỗ chậm nhất (khúc lượn) là chỗ dễ trúng.
- **Lời giải dạy:** đứng ở OBS3, ném một chanh vào B1. Điện lan B1 → B2 → B3 → B4 (mỗi bước 0,1 s), cả đàn Blind 4 s, hai lát chanh che mắt, ếch ngồi yên. Len qua thân chúng.
  Kiểm **[số]**: từ OBS3 tới điểm cách mọi ếch > 7 m (X = 3,8) là 19,9 m; chạy 5,5 m/s, đoạn lượn 5,4 m ở 4 m/s → 4,0 s; trừ 0,54 s player đã chạy trong lúc quả bay → 3,5 s ≤ 4,0 s (B1) / 4,3 s (B4). Sau khi hết Blind ếch còn cần 1,0 s ! + 1,5 s wind-up và bay mới đập, mà người đang chạy không bị trúng (8.2).
- **Lời giải không đồ:** lượn qua bờ khi không Blind, không dừng (≥ 2,1 m/s). Khó hơn nhưng tin cậy được nếu đi đều; người chơi chậm ở khúc lượn sẽ trúng ½ tim.
- **Sai và sửa:** ném từ trong 7 m → cả đàn đã thấy, vẫn Blind được nhưng mất thời gian ! (vô hại). Bỏ lỡ chanh → cây dại hồi sau 300 s chơi khi vào lại từ thành (`resource_respawn_play_time`), hoặc lời giải không đồ.
- **Học được:** điện lan qua con Ướt đứng gần nhau; Blind = quái ở yên, không thấy mình, thân vẫn chắn.
- **Thay đổi map:** GATE_VUON và rào trong vườn mở, hai cây CHANH_VUON hái được (`lemon_garden_unlocked`). Thưởng 3 hạt chanh điện + 3 chanh.
- **Lượt về:** RETURN_SWA03 qua cổng Bắc vườn, cách B4 7,8 m.

### 9.4 SWA_04 · Người trạm cân · Quả cân đồng · "Tự làm ướt"

- **Tuyến dẫn:** PATH_SWA04. **Quái:** G2, G3, G4 (khô).
- **Bố trí:** ba Goblin đứng hàng ngang cách nhau 2 m trước ổ rơm, trên gò khô duy nhất (lý do chúng khô và đứng sát nhau). VAN_DONG chạm gò ở X = 64, cách hàng Goblin 11 m: OBS4 (65;49) cách G3 10 m **[số]**. Gò rộng 18 m để sau khi Blind có lối vòng.
- **Câu hỏi được trả lời trước bằng hình:** ném chanh thẳng vào Goblin khô thì chỉ một con Blind (không Ướt, không lan). Hai con kia đuổi.
- **Lời giải dạy (C03):** tới T4 (68;49), cách G3 7 m (tầm dưa 7), cả ba thấy mình (7,0 / 7,28 m < 8). Ném dưa vào G3, bấm chanh ngay để vào hàng chờ (Master 3.5.3).

  | Mốc (s) | Sự kiện |
  |---|---|
  | 0 | Bị phát hiện (G3 ở 8 m; G2, G4 sau 0,05 s) |
  | 0,68 | Dưa rời tay; chanh trong hàng chờ bắt đầu |
  | 1,03 | Chanh rời tay |
  | 1,20 | Dưa trúng G3 (G3 đã chạy 1,3 m tới đón quả): G3 Stun + Ướt. Nước văng: G2, G4 cách G3 1,77 m ≤ 2,5 → Ướt |
  | 1,44 | Chanh trúng G3 (Ướt): Blind thay Stun; lan G2 (1,73 m), G4 ≤ 3 m → cả ba Blind tới ≈ 5,44–5,64 |

  Vì sao hội tụ được **[số]**: cả ba đuổi cùng một điểm (player) nên càng chạy càng sát nhau; khoảng cách G2–G3 giảm từ 2,0 xuống 1,7 m. Khi chanh tới, G2 còn cách player 4,7 m > tầm đánh 1,8 m. Nếu ném sớm trong pha !, ba con còn đứng hàng 2 m, vẫn trong nước văng 2,5 m.
- **Đi qua:** vòng phía Bắc thân chúng: (68;49) → (70;43,5) → (80;42,5) → (86;50). Khe tới thân gần nhất 3,98 m (R1: đi vòng, không xuyên). Ra khỏi 8 m của mọi Goblin sau 20,7 m **[số]**; player bắt đầu chạy từ 1,03 s → ra ở ≈ 4,9 s < 5,44 s (biên 0,5 s). Goblin đang đuổi mà bị Blind thì mất dấu, tìm 2 s, nhìn quanh 1 s, rồi về chỗ; đang về không phát hiện lại (Master 6.1.1), nên biên thực tế lớn hơn.
- **Lời giải không đồ (W6):** ALT_SWA04 qua GATE_SWA01, chòi, VAN_E2 có Ong OE1 ở góc ván (đoạn (86;38) → (94;44) chạy thẳng về phía ong: phải đọc nhịp bắn và bước ngang trên ván 3 m, bài D03). Dài 121 m so với 103 m (+17%) và thay bài Goblin bằng bài Ong. Đây là đường vòng có chủ đích kiểu HIL_01, không phải lối tắt bỏ thử thách.
- **Lời giải có đồ khác:** Bom cà chua (Fear ≤ 6 con trong 3 m) đẩy cả nhóm đi, đắt hơn. Một dưa + hai chanh nếu nước văng chỉ trúng một bên.
- **Sai và sửa:** dưa trúng con rìa → chỉ hai con Ướt; chanh lan hai con, con thứ ba đuổi. Lùi về VAN_DONG: Gò Nhà Cống cách anchor 13 m > leash 10, Goblin bỏ. Ướt còn 6 s nên có cơ hội ném chanh thứ hai.
- **Học được:** quái khô không dẫn điện; nước văng biến cả nhóm thành "ếch"; con trúng trực tiếp vừa Stun vừa Ướt (R2); hàng chờ ném cho phép nối hai quả.
- **Thay đổi map sau giao:** người trạm cân hạ ô Đông Nam, VAN_TC_TAY nổi (`sluice_tram_lowered`): lối về ngắn tới Gò Nhà Cống, không qua gò Goblin.
- **Lượt về:** RETURN_SWA04, cách Goblin ≥ 15 m, cách Ếch C1 9 m.

### 9.5 SWA_05 · Bà đồng nhà sàn · Súp bí ngô tự nấu · Tự lên kế hoạch (W7)

- **Kiện:** 1 súp bí ngô tự nấu (1 bí ngô + 1 sữa, Bếp). `goods_mode` = sản xuất. Lý do đặt ở đây: World 5.5.
- **Tuyến dẫn:** PATH_SWA05, ba đoạn, mỗi đoạn có điểm quan sát ngoài tầm.

| Đoạn | Điểm quan sát | Bài (đã học ở) | Không đồ | Có đồ |
|---|---|---|---|---|
| 1. Ếch + ván | OBS5a (44;51,5), cách C1 8,1 m | VAN_S1 gấp khúc, C2 ngồi ở góc (SWA_01) | Đi đều, lách C2 | Fear C2; chanh từng con (cách nhau > 3 m, không lan) |
| 2. Goblin + cống | OBS5b (38;70), cách G5 12,2 m, cách C3 7,4 m | W2 + G5 cùng hình học với W1 (SWA_02); mọi số ở 9.2 áp nguyên | Không có cách tin cậy (xem dưới) | Dưa Stun, hoặc cà chua Fear |
| 3. Ong + nhóm Ướt | OBS5c (36;78) đầu VAN_S2, cách D1 7,6 m, OS1 9,6 m | Ba ếch + Ong lơ lửng trên đàn (SWA_03/04) | Đi đều qua ếch, bước ngang tránh đạn ong | Dưa vào D2 ở T5 (36;80,5): nước văng làm OS1 Ướt (2,0 m ≤ 2,5); chanh lan D2 → OS1, D1, D3 (≤ 2,64 m): cả ếch lẫn ong Blind |

- **Đoạn 3 kiểm [số]:** T5 cách D2 6,96 m (tầm dưa 7), cách OS1 7,9 m. Ong vừa thấy mình: ! 1 s + lấy đà 0,9 s → bắn ở ≈ 1,9 s; combo Blind tới ≈ 1,3 s, trước lúc khóa hướng. Nếu ong đã lấy đà thì đạn bay theo hướng đã khóa (R1), người đang chạy tránh được. Từ T5 tới điểm ngoài tầm mọi quái là 20,3 m → ≈ 3,2 s sau khi Blind bắt đầu < 4,0 s.
- **Đoạn 2 và W6:** bài cống có Goblin sau bánh xe không có lời giải không đồ tin cậy (9.2). Cà chua là quả cơ bản mua được ở Chợ và tự trồng, không phải quả tìm được; nhưng W6 yêu cầu không tiêu đồ. **Quyết định:** chấp nhận cà chua/dưa là bắt buộc ở đoạn 2, ghi là câu hỏi mở cần anh duyệt (mục 14). Phương án dự phòng nếu anh không đồng ý: dời G5 ra cạnh lối vào sân bánh xe (không sau bánh xe) để bài "dụ đòn rồi Dash tới bánh xe" có biên ≥ 0,5 s, đo lại ở greybox.
- **Cách giải mẫu:** đi đều đoạn 1 (không đồ) → dưa Stun G5 rồi quay W2 → dưa + chanh ở đoạn 3. Tổng 2 dưa + 1 chanh. Người tiết kiệm: cà chua ở đoạn 2, không đồ ở đoạn 3.
- **Học được:** tự chọn chỗ tiêu đồ; nhận ra "nhóm Ướt" không chỉ là ếch: con nào đứng trong nước văng cũng thành mắt xích.
- **Thay đổi map sau giao:** bà đồng hạ ô Bà Đồng, VAN_BD nổi (`sluice_badong_lowered`): lối tắt về cửa Bắc qua VAN_TC_TAY, Gò Nhà Cống, cột sống. Bà đồng nhắc chuyện **kiện niêm phong** (World 6). Ý: bà soi chén nước thấy "một kiện có dấu niêm, đi lên ngọn núi có ngọn đèn đã tắt", chỉ tay về hải đăng trên skybox. Lời thoại production chưa viết (Master 12.9).
- **Lượt về:** RETURN_SWA05, 102 m, không qua quái (gần nhất C1 9 m).
- **Ghi chú khám phá sớm:** từ SWA_02 trở đi Gò Cống Nam đã tới được. Người chơi tò mò có thể hạ W2 trước khi nhận SWA_05; khi đó SWA_05 chỉ còn đoạn 1 và 3. Chấp nhận có chủ đích: khám phá được thưởng, cống một chiều là luật chung, và không có cách chặn mà không thêm luật.

### 9.6 Nhánh phụ tùy chọn: Gò Rương (ô Tây)

- **Nhìn thấy từ tuyến chính:** từ VAN_MID thấy Gò Rương cách 8,5 m, có rương lấp lánh, ván chìm và cọc đỏ dẫn về bờ đê Tây. Người vừa học cống ở SWA_02 tự suy ra "có bánh xe ở đâu đó".
- **Bài:** W_R ở cuối bờ đê Tây, R1/R2 cách điểm thao tác 4,95 và 5,0 m (trong tầm nhảy 6). Quay cống = đứng yên dưới vòng bóng: tình huống ếch nguy hiểm nhất (8.2). OBS_R (26;31) cách R1 12,5 m.
- **Không đồ (dụ nhịp) [số]:** đứng cách W_R ≈ 2 m cho cả hai ếch lấy đà (tối đa 2 con cùng lúc), đợi vòng khóa, bước tới W_R (≈ 0,45 s) và quay; hai ếch đập vào chỗ cũ ở +0,9 s, hồi 1,5 s; quay xong ở ≈ +1,55 s; cú nhảy kế tiếp sớm nhất ở ≈ +3,9 s. Biên ≈ 2,3 s.
- **Có đồ:** một chanh (R1–R2 cách 2,87 m, lan) → 4 s Blind dư cho 1 s quay.
- **Thưởng:** RUONG_DUA_01 trên gò. VAN_R2 mở lối Gò Rương → Gò Nhà Cống, đồng thời là W6 của SWA_02.

### 9.7 Hai khu tùy chọn ở Đầm Đông (v2)

Không đơn nào bắt vào. Vị trí là A; các khoảng cách dưới đây đã tính bằng script, nhưng bài chưa được dựng thử: **cần greybox**.

**Đầm Sen (X 104–136, Z 6–40), v3: vùng mở.** Đàn E năm ếch đã bỏ; bài "một chanh, cả đàn" chuyển vào Boss (mục 9.10). Gò Sen X 113–124, Z 14–30 với cây đa chết là chỗ nghỉ giữa đường từ chòi cá lên Cống Cái. Rương RES_M4_CHEST_LOTUS (117;22) thành rương **một lần**: thưởng cho người rẽ vào xem.

**Gò Hoang (X 108–134, Z 78–102), v3: mini Boss Thầy Cúng.** Luật ở mục 9.11. Lối vào VAN_HOANG từ mép Đông sàn trạm cân; OBS_HOANG (110;80) cách TC 11,9 m.

| Điểm quan sát | Vị trí | Thấy gì | Quái gần nhất |
|---|---|---|---|
| OBS_HUB (Bến Bắc) | (50;10) | Ba mốc vùng: tán chanh, bánh xe cống lớn, cây đa chết | G1, 22,5 m |
| OBS_SEN | (104;10) | Gò Sen, cây đa chết, rương; bờ đê Bắc Đông có sói WD1 đi lại | WD1, 34,1 m |
| OBS_HOANG | (110;80) | Bếp trại, hai Goblin, Thầy Cúng cầm quạt đứng tách ra, rương sau bếp | GH1, 11,3 m |
| OBS_LAU | (124;66) | Gò Lau: bánh xe WM, ván chìm sang Gò Muối, ong OM1 trên cọc, lối lội vòng Nam | OM1, 16,1 m |
| OBS_BUN | (134;78) | Bãi Bùn, Cá Sấu Bùn CS1, đoạn lội Nam | CS1, 18,4 m |
| OBS_VAN_DON | (72;92) | Ván đơn, hai cua ngồi bịt ván, ếch EV1 trên lá súng sát cua đầu | CU1, 16,5 m |
| OBS_SOI | (118;4) | Bờ đê Bắc Đông, sói WD1 | WD1, 21,9 m |
| OBS_BOSS | (164;12) | Đập Cống Cái, ba bánh xe, Ộp Đại ngồi trên bánh xe đầu, hai ếch con | K1, 17,6 m |

### 9.8 SWA_06 (v3): kiện sợ ướt

- **Kiện:** bao muối, **sợ ướt**. **Khách:** NPC_SWA06 Người muối cá. **Nhận sau SWA_05.**
- **Luật kiện sợ ướt (một câu):** khi mang kiện sợ ướt, người chơi không vào được lội nông (`PARCEL_01.wet_blocks_ford`). HUD hiện icon giọt nước gạch chéo cạnh kiện; mép lội nông viền đỏ khi lại gần.
- **Câu hỏi:** "Tay không thì lội thẳng được. Mang muối thì đi đường nào?" Đây là đơn đầu tiên mà **chuyến đi tay không trước khi nhận kiện** có giá trị: người chơi có thể lội sang Gò Lau từ trước, quay bánh xe WM, rồi mới về thành nhận muối.
- **Ba lối (mục 6.2):**
  1. **Lối A, ván chìm Gò Lau (175 m):** qua gò Goblin của SWA_04, ếch M1 ở ván trạm cân Đông, rồi quay WM (Khóa 1 s) dưới tầm ong OM1 cách 6,7 m. Cà chua Fear ong, hoặc canh giữa hai phát đạn. Nếu WM đã quay từ trước thì chỉ còn chạy 20 m ván dưới tầm ong.
  2. **Lối B, vòng Bắc (191 m):** qua ba ếch của SWA_01, rồi bờ đê Bắc Đông có sói WD1. Sói đi lẻ; bờ đê 4 m không có bụi để cắt tầm nhìn, nên phải Bơ, hoặc lùi về sàn chòi cá (ngoài leash 18 m) rồi chạy lại khi nó quay về. Khô từ đầu tới cuối, không cần cống nào.
  3. **Lối C, lội Gò Lau (183 m):** không đi được khi mang muối. Người chơi thường đi lối này tay không ở các đơn bảng, nên sẽ thử trước và thấy viền đỏ.
- **Sai và sửa:** đi lối C như thói quen, tới mép lội thì bị chặn, đứng dưới tầm ong. Lùi về Gò Lau (vùng mở), thấy bánh xe WM và cọc đỏ dưới nước: dùng luật cống đã học ở SWA_02.
- **Thay đổi map:** người muối cá mở đò ngang Gò Muối ↔ sàn trạm cân (flag `ferry_salt_open`), lối tắt hai chiều không qua quái.

### 9.9 SWA_07 (v3): kiện nặng

- **Kiện:** cối đá, **nặng** (luật ở Map Đồi Đá 9.6: không Dash, tốc độ còn `PARCEL_01.heavy_speed_factor`). **Khách:** NPC_SWA07 Thợ đóng thuyền. **Nhận sau SWA_06.**
- **Câu hỏi:** "Không Dash được, qua ván nào?" Người mang nặng vẫn nhanh hơn 2,1 m/s nên vẫn chạy khỏi vòng bóng ếch (mục 8.2); cái mất là Dash để lách thân ếch và để né lợn lòi.
- **Hai lối (mục 6.2):**
  1. **Lối A, ván đơn (189 m):** từ gò Bà Đồng. Cua Đầm CU1 và CU2 (30/11, trước là ếch) ngồi trên ván 1,5 m, bịt kín. Mai cứng, càng che mắt: cà chua và bí ngô vô dụng; chanh làm nó mù nhưng vẫn ngồi đó. Dưa hấu lật ngửa nó `CRAB_SWAMP_01.flipped_duration`, lúc đó bước qua được. Hai cua cách nhau 19,7 m nên mỗi con một dưa hấu. Từ 30/11 có thêm cách không tốn quả cho CU1: ếch EV1 (mục 9.13).
  2. **Lối B, lội Nam (193 m):** qua trạm cân, Gò Lau, rồi lội 47 m qua Bãi Bùn có Cá Sấu Bùn CS1 (30/11, trước là lợn lòi; vẫn lao như lợn lòi). Trong nước nông không Dash, mang nặng còn chậm hơn (hai hệ số nhân nhau): không né được cú lao. Lớp bùn chặn mọi quả: phải dưa hấu rửa bùn rồi chanh trong `CROC_SWAMP_01.mud_washed_duration` trước khi vào vùng phát hiện.
- **Sai và sửa:** ném chanh vào CU1 rồi chạy lên ván, bị thân cua mù chặn giữa ván và kẹp. Lùi về OBS_VAN_DON; lần sau dùng dưa hấu.
- **Thay đổi map:** thợ đóng thuyền nối ván đơn thành ván đôi 3 m (flag `plank_single_widened`): từ đó ếch trên ván lách được như ở SWA_01.

### 9.10 SWA_08 (v3): Boss Ộp Đại

- **Kiện:** trục bánh xe Cống Cái (kiện thường). **Khách:** NPC_SWA08 Người giữ Cống Cái. **Nhận sau SWA_07.**
- **Boss:** OP, Balance `FROG_KING_SWAMP_01`, ếch vua to bằng cái nong, ngồi lên bánh xe cống đang đóng nên không quay được. Không thanh máu, không bị giết, **không tự tấn công**: nguy hiểm đến từ hai ếch con K1, K2.
- **Đi từ quả ra mánh:** ở nhánh Rừng–Đầm Lầy người chơi chắc chắn có cà chua, bơ, dưa hấu, chanh (bí ngô thuộc nhánh Đồi Đá nên Boss không đòi).
  - **Da dày:** mọi quả ném thẳng vào Ộp Đại đều vô hiệu. Điện của chanh cũng không vào, **trừ lúc nó há miệng**.
  - **Há miệng gọi đàn:** khi một ếch con bị Stun (dưa hấu), Ộp Đại há miệng kêu trong `FROG_KING_SWAMP_01.call_duration`. Miệng đang há thì nó nối được vào chuỗi điện C03 như một con ếch ướt.
  - **Bị điện thì mù và nhảy khỏi bánh xe** trong thời gian Blind. Lúc đó quay bánh xe (Khóa 1 s) là mở một khóa.
- **Ba khóa, ba bánh xe.** Xong một khóa, Ộp Đại và hai ếch con bơi sang bánh xe kế. Ba cửa cống trên đập mở dần, nước Đầm Đông hạ thấy rõ sau mỗi khóa.
  1. **Khóa 1, học (WC1):** hai ếch con ngồi sát Boss (trong `C03.link_distance`). Dưa hấu vào một ếch con: nó choáng, Ộp Đại há miệng. Chanh vào ếch con còn lại: điện lan qua cả hai vào miệng Boss. Cả ba mù. Quay WC1.
  2. **Khóa 2, đặt trước (WC2):** hai ếch con ngồi lá súng cách Boss 5 m, ngoài tầm lan. Phải **dụ một ếch con nhảy tới cạnh Boss**: đứng sát bánh xe cho nó lấy đà, bước ra khi vòng khóa; nó đáp xuống cạnh Boss và nằm hồi 1,5 s. Trong 1,5 s đó ném dưa hấu vào nó (Boss há miệng) rồi chanh. Dùng chính đòn của ếch làm dây dẫn.
  3. **Khóa 3, Boss là mắt xích (WC3):** hai ếch con ngồi hai bên Boss, mỗi con cách Boss 3 m và cách nhau 6 m. Chanh vào một con chỉ mù con đó; con kia sẽ đập người chơi lúc đang quay bánh xe. Phải dưa hấu vào K1 trước (Boss há miệng), rồi chanh vào K2: điện đi K2 → miệng Boss → K1. Thứ tự ném quyết định chuỗi có thông hay không.
- **Mở đủ ba khóa:** nước Đầm Đông rút, Ộp Đại bơi ra đầm lớn kêu một tiếng dài. Đập trống.
- **Không kẹt vì hết quả:** cạnh mỗi bánh xe có luống dưa hấu (2 quả) và bụi chanh dại (2 quả), mọc lại theo `INTERACT_01.boss_arena_regrow`. Luật "lời giải không tiêu đồ" không áp cho đơn Boss.
- **Thua:** bị ếch con đập. Hồi sinh ở OBS_BOSS, khóa đã mở giữ nguyên trong lần vào map.
- **Thay đổi map:** người giữ cống mở đò dọc Cống Cái ↔ Bến Bắc (flag `ferry_main_open`): lối tắt về cửa Rừng, 150 m không quái. Câu thoại báo trước Đỉnh Gió: "Nước rút rồi, đêm nay thấy được đèn trên núi. Mà sao hải đăng vẫn tối?"
- **Điểm quan sát:** OBS_BOSS (164;12), cách K1 17,6 m.

### 9.11 Mini Boss Goblin Thầy Cúng (v3, tùy chọn)

- **Ở đâu:** TC, Gò Hoang, đứng cách hai Goblin GH1, GH2 chừng 4,6–4,8 m, ngoài `FX_WET.splash_radius`. Canh RES_M4_CHEST_LEMON (126;96). Không đơn nào bắt gặp.
- **Balance:** `GOBLIN_SHAMAN_SWAMP_01`. Goblin già đeo mặt nạ gỗ, cầm quạt lá cọ.
- **Mánh (một):** thấy đồng bọn bị Ướt thì phẩy quạt: sau `GOBLIN_SHAMAN_SWAMP_01.dry_fan_windup`, mọi Goblin trong `dry_fan_radius` khô lại. Dưa hấu rồi chanh như SWA_04 sẽ hụt: chanh tới nơi thì chúng đã khô.
- **Một khóa, đi từ cà chua:** Thầy Cúng vẫn là Goblin nên vẫn sợ cà chua. Cà chua vào TC: nó chạy 13 m ra khỏi tầm quạt và mất khoảng 6 s mới về tới chỗ. Trong lúc đó dưa hấu vào GH1 (nước văng sang GH2), chanh nối vào: hai con mù 4 s, đủ chạy tới rương và mở.
- **Lối cho người giỏi:** dưa hấu thẳng vào TC cũng hủy được quạt (Stun 2 s), nhưng 2 s không đủ cho hai lần ném nữa trừ khi quả đã cầm sẵn và đứng đúng tầm.
- **Rương:** `chest_swamp_lemon_seed`, một lần.

### 9.12 Loài thêm: Cua Đầm và Cá Sấu Bùn (30/11/2026)

Anh yêu cầu 30/11: nhiều loài hơn với cùng 36 quái, nhìn là biết dùng quả gì, có con phải dùng hai quả (Master 6.10). Ba quái đổi vai, **anchor giữ nguyên**; năm bài lõi SWA_01–SWA_05 lối A và sân Boss không đổi.

| Instance | Loài | Thay cho | Ở đâu, đơn nào gặp | Dấu hiệu | Lời giải | Ném sai |
|---|---|---|---|---|---|---|
| CU1, CU2 | Cua Đầm | Ếch V1, V2 | Ván đơn: lối B của SWA_05, lối A của SWA_07 | Mai cứng khô, giơ càng che mắt | Dưa hấu: lật ngửa 4 s, bước qua được | Cà chua: che mắt, không sợ. Bí ngô: bám ván, không bị đẩy. Chanh: mù nhưng vẫn bịt ván |
| CS1 | Cá Sấu Bùn | Lợn Lòi HB1 | Bãi Bùn giữa đoạn lội Nam: lối B của SWA_05 và SWA_07 | Lưng phủ bùn khô nứt; kẽ nứt lộ vảy ướt lấp lánh | **Dưa hấu rửa bùn, rồi chanh** trong 6 s: mù 4 s (C03) | Mọi quả khác vỡ trên lớp bùn; dưa hấu lẻ không làm nó choáng |

- **Vì sao Cua ở ván đơn:** ván 1,5 m không có chỗ để dời thân quái đi, nên cần một con "lật tại chỗ rồi bước qua". Ếch ở đây trước kia giải bằng cà chua hoặc bí ngô; Cua trả ván đơn về đúng quả của Đầm Lầy.
- **Cá Sấu Bùn là bài thi C03 trên quái khô:** SWA_04 dạy "tự làm ướt" trên Goblin. Cá Sấu là con đầu tiên mà **không có cách nào khác** ngoài nối hai quả.
- **Cá Sấu không bao giờ là lối duy nhất:** SWA_05 còn lối A, SWA_07 còn lối A (ván đơn, hai dưa hấu).
- **SWA_07 đắt hơn:** lối A tốn hai dưa hấu (trước: hai cà chua hoặc hai bí ngô), lối B tốn dưa hấu và chanh (trước: một cà chua hoặc một bơ). Xem 14.5.
- **Hình học:** Cua dùng tầm 6 m (Ếch 7 m) và ngồi ngay trên tim ván; Cá Sấu dùng đúng số Lợn Lòi. Test tính lại.
- **Chưa làm:** chưa mô phỏng; ngoại lệ "cua lật ngửa không chắn thân" là luật mới cần prototype.

### 9.13 Quái khắc chế lẫn nhau (30/11/2026)

Anh yêu cầu 30/11: quái khắc chế lẫn nhau để người chơi tự tìm lời giải, có dấu hiệu để thử; rà lại vị trí quái. Luật: Master 6.12. Số: `MONSTER_INTERACT_01`. Mọi lời giải bằng quả đã duyệt vẫn đúng; các cặp dưới đây là **lời giải thêm, không tốn quả**.

Đầm Lầy có **hai cặp, cùng Luật 1**: cú đập của ếch là đòn người chơi đã né suốt map, giờ dùng nó làm búa. **Dời một con ếch.**

| Cặp | Luật | Con gây ra → con hoặc vật chịu | Khoảng cách [số] | Giới hạn | Người chơi làm gì | Dấu hiệu tại chỗ | Chỉnh map |
|---|---|---|---:|---|---|---|---|
| T3 | 1 | Ếch D1, D2, D3 → cọc tổ ong OS1 | 2,4 m, 2,0 m, 2,4 m | ≤ `FROG_SWAMP_01.hop_attack_start_distance` 6 m | Đứng dưới cọc tổ cho một con ếch lấy đà, thấy vòng bóng thì bước ra. Ếch đập gãy cọc, tổ rơi xuống nước: ong choáng `MONSTER_INTERACT_01.nest_down_duration` | Ba ếch nhìn theo ong, thè lưỡi hụt. Cọc tre nghiêng, nứt dọc, chân cọc sủi bọt | Tổ OS1 đổi từ lơ lửng sang treo trên cọc tre mục (`POST_NEST_OS1`), cùng tọa độ |
| T4 | 1 | Ếch EV1 → Cua Đầm CU1 | 3,6 m | ≤ `FROG_SWAMP_01.hop_attack_start_distance` 6 m | Đứng sát cua trên ván cho ếch lấy đà, thấy vòng bóng thì lùi. Ếch đập trúng cua: cua lật ngửa `CRAB_SWAMP_01.flipped_duration`, bước qua được | Mỗi lần EV1 nhún, cua rụt càng và ngó lên trời. Ván quanh chỗ cua ngồi có ba vết lõm tròn | **Dời ếch M2 từ (111;68) ở ván trạm cân sang (90;93), đổi mã thành EV1.** Số ếch của map giữ 20 |

- **Vì sao phải dời:** hai cua ngồi ván đơn không có con ếch nào trong 6 m, nên Luật 1 không có chỗ dùng. Em lấy một trong hai ếch ván trạm cân vì nút đó có hai con canh cùng một việc.
- **Hệ quả của việc dời:** nút E_TC_DONG còn một ếch (M1), nhẹ hơn cho SWA_05 lối B, SWA_06 lối A và C, SWA_07 lối B, SWA_08 lối B. Nút E_VAN_DON thêm một ếch, nặng hơn cho SWA_05 lối B và SWA_07 lối A. CU2 vẫn cần dưa hấu vì quanh nó không có ếch.
- **Với kiện nặng của SWA_07:** người mang nặng vẫn chạy khỏi vòng bóng ếch (mục 8.2) nên vẫn dùng được T4.
- **Rủi ro em thấy:** ở T3 người chơi đứng ngay dưới tổ, trong tầm bắn của ong. Ở T4 ván chỉ rộng 1,5 m, lùi sai hướng là rơi xuống nước lội.

**T12, chọc tổ ong lớn (anh thêm 30/11).** Ở Đầm Lầy ếch **đớp ong**: đàn ong bay ngang ếch trong 4 m thì cả đàn ếch mải ăn `MONSTER_INTERACT_01.swarm_frog_feast_duration`, không nhảy. Đây là cách qua một đàn ếch bằng một quả bất kỳ.

| Tổ | Dùng được với |
|---|---|
| OS1 | Đàn ếch D1–D3 ngay dưới tổ (2,0–2,4 m): chọc tổ là ba ếch ăn 6 s. Goblin G5 21 m |
| OE1 | Goblin G2, G3, G4 23 m; ếch M1 18 m |
| OV1 | Ếch R1, R2 (9 m, 12 m); đàn B trên bờ chanh 15–17 m |
| OM1 | Không con nào trong 25 m |

- **OS1 có hai cách không cần cà chua:** cho ếch đập đổ cọc (T3, tắt ong 8 s, ếch vẫn còn) hoặc ném quả vào tổ (T12, ếch bận 6 s, ong canh vẫn bắn). Mỗi cách tắt một nửa của nút.
- **Cua và Cá Sấu không bị đốt** (mai, bùn), nên ván đơn và Bãi Bùn giữ nguyên bài.

## 10. Điểm tài nguyên cố định

| ID | Loại | Tọa độ | Vật phẩm | Hồi | Mở khi | Lý do đặt |
|---|---|---|---|---|---|---|
| CHANH_DAI_01 | Hái | (24,5;18,5) hốc Tây bờ đê | 2 chanh điện | 300 s chơi | Từ đầu | Nguồn chanh đầu tiên ngay trước bài SWA_03, ngoài tầm ếch 9,6 m |
| CHANH_VUON_01, 02 | Hái | (3;15), (3;33) trong vườn | 2 chanh mỗi cây | 300 s chơi | Giao SWA_03 | Mảnh sản xuất của map. Về được qua cổng Bắc vườn không gặp quái; cách B4 ≥ 10,7 m |
| RUONG_DUA_01 | Rương quý | (37;37) Gò Rương | 4 hạt dưa hấu | Không (`chest_respawn` false) | Hạ ô Tây | Phần thưởng nhánh phụ dùng luật cống |
| RUONG_TH_01 | Rương thường | (79;1,2) hốc trên bờ đê Đông Bắc | Đề xuất: 2 dưa hấu + 1 bình máu | Có | Từ đầu | Cuối một bờ đê cụt trước khi cổng chòi mở; cách A3 10,7 m |
| RES_M4_CHEST_LOTUS (v2) | Rương thường | (117;22) Gò Sen | `chest_swamp_common` | Không (v3: một lần) | Từ đầu | v3: Đầm Sen là vùng mở, rương là thưởng khám phá |
| RES_M4_CHEST_LEMON (v2) | Rương quý | (126;96) Gò Hoang | `chest_swamp_lemon_seed` (3 hạt chanh điện) | Không | Từ đầu | v3: sau mini Boss Thầy Cúng và hai Goblin (9.11) |
| RUONG_TH_02 | Rương thường | (86,5;41,5) góc Đông Bắc Gò Khô | Như trên | Có | Từ đầu | Nhìn thấy từ VAN_E2, chỉ lấy được qua gò Goblin: thưởng người làm C03; cách G2 12,75 m, OE1 12,7 m |

Số lượng trong rương và sản lượng cây là đề xuất, cần vào Balance (mục 14). Không có chuồng nhốt, không có mỏ ở map này (World 3).

## 11. Khách cho đơn bảng

**Đơn bảng buộc qua một đoạn quen (Master 12.10, anh chốt 29/11).** Trong lúc player mang đơn bảng gửi một khách, cổng do chính khách đó mở sẽ đóng; giao hoặc hủy thì mở lại. Ván đã nổi **không chìm lại** (luật cống một chiều, 3.1): thứ đóng là cổng ở đầu ván. Gấp = 2 × chạy thuần tuyến dẫn + 60 s (Balance 9), tính từ trạm. Gold đơn bảng M4 110, XP 40.

| Khách | Cổng đóng khi mang đơn | Tuyến dẫn | Quái chắc chắn gặp | Dài | Thời gian Gấp |
|---|---|---|---|---:|---:|
| Ngư dân | GATE_SWA01 | PATH_SWA01 | A1, A2, A3 | 60 m | 2 × 11 + 60 = 82 s |
| Người trồng chanh | GATE_VUON | PATH_SWA03 | B1, B2, B3, B4 | 70 m | 2 × 13 + 60 = 86 s |
| Người trạm cân | GATE_TC_W | PATH_SWA04 (hoặc ALT_SWA04 qua Ong OE1) | G2, G3, G4 | 103 m | 2 × 19 + 60 = 98 s |
| Bà đồng | GATE_BD_N | PATH_SWA05 | C1, C2, C3, D1, D2, D3, OS1 | 138 m | 2 × 25 + 60 = 110 s |

- **Người gác cống không nằm trong pool đơn bảng.** Ông không mở cổng nào (VAN_MID do player hạ, vĩnh viễn) và tuyến tới ông không qua quái nào, nên không thỏa luật 12.10. Ông vẫn là khách đơn chính SWA_02.
- Ở đơn bảng gửi bà đồng, Cống Nam đã hạ nên đoạn Goblin G5 không còn; còn hai đoạn ếch và ong.
- Cổng GATE_VUON đóng thì hai cây chanh vườn vẫn hái được khi vào từ cổng Đông (sau khi qua bờ chanh).

## 11.1 Art direction (cho họa sĩ)

Viết cho họa sĩ concept và môi trường. Nhãn A (30/11/2026): đề xuất, chưa có concept art để kiểm. Phong cách chung ở Master 14.1 (low poly cel shading). Mỗi map có **một thời điểm trong ngày cố định**, không có chu kỳ ngày đêm. Màu hiệu ứng trạng thái (Fear, Slow, Stun, Ướt, Sleep) giống nhau ở mọi map, nên nền map không dùng các tông đó ở độ bão hòa cao.

**Vibe một câu:** Lội vào một đầm nước lúc chiều tàn: ẩm, đặc, lạ, và đẹp theo kiểu hơi rợn vì thứ gì cũng tự phát sáng.

**Ba hình ảnh phải có trong concept:**

1. Lối ván gỗ mảnh chạy trên mặt nước tím than phẳng như gương, phản chiếu bầu trời tím hồng. Sương là là mặt nước.
2. Một đàn ếch ngồi trên lá sen, bụng phát sáng xanh lân tinh theo nhịp ộp, soi lên mặt nước quanh chúng.
3. Bánh xe cống lớn trên nóc nhà cống, rêu phủ, nước chảy thành màn. Xa xa trên trời Đông Bắc là bóng núi có ngọn hải đăng tắt đèn.

**Bảng màu (tỉ lệ diện tích trên màn hình):**

| Vai | Màu | Mã gợi ý | Tỉ lệ |
|---|---|---|---|
| Nền chính | Tím than của nước và bóng | #2B2440 | 45% |
| Nền phụ | Xanh rêu xám, nâu gỗ ướt | #4F6B5A, #4A3B32 | 25% |
| Điểm nhấn phát sáng | Xanh lân tinh (ếch, nấm, tán chanh) | #7CF5C4 | 15% |
| Trời | Tím hồng chiều muộn | #B36A9E | 15% |

**Ánh sáng và thời điểm:** Sau hoàng hôn khoảng mười phút. Ánh trời yếu và tím; phần lớn ánh sáng đến từ vật tự phát sáng ở tầm thấp: ếch, nấm, quả chanh điện, đom đóm. Sương mỏng nuốt chi tiết ở xa.

**Chất liệu và hình khối:** Hình khối cong, rủ, mềm: rễ đước, dây leo, lá sen to, cây đổ. Mọi bề mặt đều ướt và bóng. Gỗ ván sẫm màu, mục ở mép. Mặt nước phẳng và phản chiếu là chất liệu chính của map.

**Khác các map kia ở đâu:** Map duy nhất mà mặt đất là thứ hiếm: phần lớn màn hình là nước. Cũng là map duy nhất có ánh sáng đến từ sinh vật. Tông lạnh như Rừng nhưng tím chứ không xanh lá, và ánh sáng đi từ dưới lên chứ không từ trên xuống.

**Không vẽ (để khỏi trùng map khác):** Nắng trực tiếp, bóng đổ cứng, đá trần, lửa và đèn cam (để dành cho Đỉnh Gió).

**Ràng buộc đọc gameplay:** Vì kiện sợ ướt dựa vào nước: nước nông lội được có màu sáng hơn và thấy đáy; nước sâu tím đen, không thấy đáy. Ván nổi và ván chìm khác độ sáng rõ rệt. Tia điện của chanh màu vàng chanh, là màu duy nhất thuộc tông nóng trên màn hình nên luôn nổi.

## 12. Cờ lưu

| Flag | Ban đầu | Khi đổi |
|---|---|---|
| delivery_SWA0x_completed, reward_SWA0x_claimed | false | Commit giao (cùng transaction) |
| gate_swa01_open | false | Giao SWA_01 |
| sluice_mid_lowered | false | Quay xong W1 (save ngay) |
| sluice_east_install_pending → sluice_east_lowered | false | Commit giao SWA_02 → hết hoạt cảnh 3 s / load phục hồi |
| sluice_west_lowered | false | Quay xong W_R (save ngay) |
| lemon_garden_unlocked, gate_vuon_open | false | Giao SWA_03 |
| sluice_tram_pending → sluice_tram_lowered | false | Commit giao SWA_04 → hết hoạt cảnh |
| sluice_south_lowered | false | Quay xong W2 (save ngay) |
| sluice_badong_pending → sluice_badong_lowered | false | Commit giao SWA_05 → hết hoạt cảnh |
| chest_RUONG_DUA_01_opened, chest_M4_lemon_opened | false | Mở xong, không hồi |
| gate_tc_w_open, gate_bd_n_open | false | Giao SWA_04 / SWA_05 (cùng lúc hạ ô) |
| board_gate_closed_<khách> | false | Runtime, không ghi save (Master 12.10) |
| sluice_salt_lowered | false | Quay xong WM (save ngay); độc lập với SWA_06 |
| ferry_salt_open | false | Giao SWA_06 |
| plank_single_widened | false | Giao SWA_07 |
| boss_swamp_locks | 0 | Runtime trong lần vào map: số bánh xe Cống Cái đã quay (0–3). Rời map thì về 0 nếu chưa đủ ba |
| boss_swamp_cleared | false | Quay đủ ba bánh xe; ghi save. Ộp Đại và ếch con rời đập vĩnh viễn |
| ferry_main_open | false | Giao SWA_08 |
| chest_M4_lotus_opened | false | Mở xong, không hồi (v3) |
| harvest/chest timers (CHANH_DAI_01, CHANH_VUON_0x, RUONG_TH_0x) | sẵn | Theo `resource_respawn_play_time` |

Load map: đọc cờ trước khi bật collision, nav, mực nước ô cống và marker. Thoát app (R8): mở lại ở SPAWN_FROM_FOREST, ván giữ trạng thái, quái về anchor.

## 13. Ca nghiệm thu bắt buộc

1. Vào map ở SPAWN_FROM_FOREST và STATION_SWAMP: không quái nào trong 12 m, không bị phát hiện trong 3 s đầu khi đứng yên.
2. Ván chìm chưa hạ: không đi, không Dash, không bị đẩy (giật lùi, Fear) xuống được; marker không chỉ qua ván chìm.
3. Quay cống 1,0 s: bị đánh ở 0,9 s thì nước dâng lại, quay lại từ đầu; xong ở 1,0 s thì bị đánh sau đó vẫn giữ. Thoát app ngay sau khi quay xong, mở lại thấy ván nổi.
4. SWA_01: đứng yên ở góc ván bị trúng; đi đều ≥ 2,1 m/s qua cả ba ếch không trúng lần nào (đo 10 lần).
5. SWA_02: chạy thẳng tới W1 và quay không khống chế bị ngắt ≥ 9/10 lần; dưa ném theo 9.2 cho quay xong trước khi hết Stun với biên ≥ 0,5 s ở 30 và 60 FPS.
6. SWA_02: G1 trúng dưa hiện đồng thời sao choáng và lớp Ướt cyan; Stun hết thì sao mất, Ướt còn tới 6 s.
7. SWA_03: một chanh từ OBS3 Blind đủ bốn ếch (tia lan thấy từng bước); có đường lách không chạm thân ếch; đi tới NPC_SWA03 trước khi con nào nhảy được.
8. SWA_04: chanh vào Goblin khô chỉ Blind một con, không lan. Dưa vào G3 làm cả ba Ướt khi ném ở T4 lúc chúng đứng yên và lúc chúng đang đuổi.
9. SWA_04: sau C03 có lối vòng qua ba thân mà không phải đi xuyên; Dash vào thân Goblin bị chặn.
10. SWA_05 đoạn 3: nước văng của dưa vào D2 làm OS1 Ướt; chanh lan tới OS1; ong bị Blind không bắn đạn mới.
11. Mỗi NPC: giao 0,6 s không bị quái ngắt khi mọi quái ở anchor; NPC đứng ngoài leash và detection (mục 5).
12. Lối về của mỗi đơn chính không đi vào detection của quái nào. Tuyến dẫn đơn bảng đi đúng bảng mục 11 và gặp đúng nhóm quái đã khai.
16. (v2) Mang đơn bảng gửi ngư dân: GATE_SWA01 đóng, marker dẫn qua VAN_E1; giao hoặc hủy thì mở lại; ván đã nổi không chìm lại ở bất kỳ đơn bảng nào.
17. (v2, đã thay ở v3) Đầm Sen không còn quái; rương sen mở một lần.
18. (v2, đã thay ở v3) Gò Hoang: dưa vào GH1 rồi chanh mà không xử lý Thầy Cúng thì chanh hụt ≥ 9/10 lần (đã khô). Cà chua vào TC trước thì dưa và chanh làm mù cả GH1, GH2 ≥ 9/10 lần.
19. (v2) Từ Gò Hoang không có lối tới gò Bà Đồng hay Gò Cống Nam.
20. (v3) Đi hết từng đoạn ở bảng 6.1: đoạn "Mở" không quái nào bật "!", đoạn có nút bật đúng quái đã khai.
21. (v3) Lội nông: đi được, nút Dash mờ, tốc độ đúng `INTERACT_01.ford_speed_factor`; ếch không đập lên vùng lội nông nếu người chơi đang đi đều.
22. (v3) SWA_06: mang bao muối thì cả ba lối lội bị chặn, viền đỏ hiện trong 3 m; marker dẫn theo lối A. WM quay được trước khi nhận đơn và giữ trạng thái.
23. (v3) Ván đơn: ếch ngồi trên ván bịt kín, Dash không lọt. Cà chua và bí ngô mở ván ≥ 3 s; chanh không mở.
24. (v3) SWA_07 lối B: mang nặng trong nước nông không Fear lợn lòi thì bị húc ≥ 9/10 lần.
25. (v3) Ộp Đại: mọi quả ném thẳng đều vô hiệu khi miệng ngậm. Dưa vào ếch con thì nó há miệng đúng `call_duration`. Chuỗi điện chỉ qua Boss khi miệng đang há.
26. (v3) Khóa 3: chanh vào K2 khi Boss ngậm miệng chỉ mù K2; K1 đập người đang quay bánh xe.
27. (v3) Luống dưa và bụi chanh ở ba bánh xe mọc lại sau `INTERACT_01.boss_arena_regrow`; tester hết sạch quả vẫn xong Boss không rời đập.
28. (v3) Ba chuyến đò chỉ chạy sau cờ tương ứng; đang bị quái rượt thì không lên đò được.
13. Lối tắt: VAN_DONG chỉ nổi sau giao SWA_02; VAN_TC_TAY sau SWA_04; VAN_BD sau SWA_05. Trước đó Gò Nhà Cống chỉ tới được qua VAN_MID hoặc ô Tây.
14. Ếch không bao giờ đập lên nước; vòng bóng chỉ hiện trên mặt đi được; ếch đáp xuống ván có collision thân đúng 0,4 m.
15. Thưởng, hạt chanh, rương quý idempotent qua chết, save/load, gọi event lặp; rương quý không hồi.
29. (30/11, loài thêm) Ván đơn: cà chua, bí ngô, chanh vào CU1 đều không mở được ván; dưa hấu lật ngửa nó 4 s và người chơi bước qua.
30. (30/11, loài thêm) Bãi Bùn: chanh lẻ, cà chua lẻ vào CS1 vỡ trên bùn; dưa hấu rồi chanh trong 6 s làm nó mù 4 s.
31. (30/11, khắc chế) Ếch D2 đập trúng cọc tổ OS1: tổ rơi, ong không bắn 8 s.
32. (30/11, khắc chế) Ếch EV1 đập trúng CU1: cua lật ngửa 4 s, người chơi bước qua. CU2 không bị ảnh hưởng.
33. (30/11, khắc chế) Nút E_TC_DONG chỉ còn ếch M1; không còn instance nào tên M2.


## 14. Tham số cần thêm vào Balance và câu hỏi mở

> **Trạng thái 26/11 (v2.1):** mọi tham số và luật đề xuất dưới đây đã được gộp vào Balance v2.1 (mục 2, 4, 11.1 `INTERACT_01`) và Master v2. Số trong Balance thắng nếu khác bảng này.

### 14.1 Tham số đề xuất

| Key | Giá trị | Nhãn | Lý do |
|---|---|---|---|
| SLUICE_SWAMP_01.turn_duration | 1,0 s | A | Baseline "mở chốt 1 s" của R3 gốc, đã dùng để đặt FX_STUN 2,0 s. Master v2 3.6 đã xếp quay cống vào nhóm Khóa nhưng chưa có số |
| SLUICE_SWAMP_01.interaction_offset | 1,0 m trước bánh xe | A | Điểm thao tác cố định để đo đường đi trong 9.2 |
| PLAYER_01.body_radius | 0,35 m | A | Cần để kiểm khe lách qua thân quái (R1). Mọi map đang ngầm dùng |
| HARVEST_LEMON_TREE.yield | 2 chanh/lần | A | Một để dùng, một dự phòng khi ném sai lúc; không đủ để thay farm (farm 3 quả/hạt) |
| CHEST_SWAMP_SEED.contents | 4 hạt dưa hấu | A | ≈ 60 Gold giá hạt, một lần; "quý" vì là thưởng khám phá, không vượt 1 đơn M4 (180) |
| CHEST_SWAMP_COMMON.contents | 2 dưa hấu + 1 bình máu | A | Dưa hấu không bán ở Chợ (Balance 13), rương thường bù cho người chưa có farm dưa |

Không thêm số cho ván, mực nước hay hoạt cảnh khách hạ cống (dùng `bridge_repair_sequence`).

### 14.2 Mâu thuẫn hoặc thiếu ở World/Balance

1. **World SWA_02 "nước văng Ướt con bên cạnh":** con thứ hai trong 2,5 m chắc chắn ở trong 8 m của player khi player ở 7 m (tầm dưa), nên nó cũng phát hiện và ngắt lần quay cống. Bỏ con thứ hai; lớp Ướt vẫn thấy trên chính con bị Stun (R2), và sự tương phản "Stun + Ướt / chỉ Ướt" chuyển sang SWA_04.
2. **Tầm dưa 7 m < detection Goblin 8 m:** mọi bài dưa vào Goblin đứng yên đều làm mục tiêu phát hiện player trước khi quả tới. Map xử lý bằng hình học (mục tiêu chạy tới đón quả; nhóm đuổi cùng một điểm thì hội tụ). Cần anh biết đây là đặc tính chung cho mọi map.
3. **Ếch không trúng được người đang chạy** (8.2). Không phải lỗi số, nhưng mọi Map Spec dùng ếch phải tạo lý do để player chậm lại.
4. **Thời điểm đập của ếch chưa rõ:** `hop_travel_time` 0,5 s nằm sau hay trong `hop_attack_windup`? Map giả định sau (0,9 s từ khóa tới đập). Nếu trong, người đứng yên chỉ còn 0,4 s, phải Dash; cần chốt.
5. **W6 ở SWA_05 đoạn 2** (9.5): bài cống có Goblin không có lời giải không đồ tin cậy. Cần anh chọn: chấp nhận cà chua/dưa (quả cơ bản, mua được) là bắt buộc, hoặc dời G5 và đo lại.
6. World 5.3 ghi SWA_05 "mở lối tắt về Rừng"; brief ghi "về cửa Bắc". Hai ý trùng nhau (cửa Bắc nối Rừng); spec dùng VAN_BD về cửa Bắc.
7. Kiện SWA_02 đổi nghĩa thành bánh xe cho Cống Đông (9.2), giữ tên và vai trò.

8. **(v2) Người gác cống rời pool đơn bảng** vì không có cổng để đóng và không có quái trên tuyến (mục 11). Nếu anh muốn giữ ông trong pool, cần một luật riêng.
9. **(v2) Rương mới cần Balance:** `chest_swamp_lemon_seed` (3 hạt chanh điện, một lần). Đã thêm vào `INTERACT_01`.

### 14.3 Cần greybox/playtest

- Biên 0,38 s của "không quay suông được W1" và W2: nếu người chơi nhanh vẫn kịp, đưa G1/G5 sát bánh xe thêm 0,5 m.
- Độ khó lượn bờ chanh khi không Blind trên màn hình điện thoại.
- Hội tụ của ba Goblin ở SWA_04 với avoidance thật của nav.
- Đạn ong OE1 ở góc VAN_E2 có đủ "đón đầu" để bài ALT_SWA04 không quá dễ.
- 15 ếch trên map: kiểm hiệu năng và độ ồn âm thanh (tiếng ộp) khi nhiều đàn cùng trong màn hình.

### 14.4 Lớp v3: các chỗ em tự quyết (30/11/2026) và việc còn mở

Anh giao tự quyết ngày 30/11. Mỗi dòng dưới là một lựa chọn anh có thể đảo.

| # | Em chọn | Lý do | Đảo thì sửa |
|---|---|---|---|
| Q1 | Khung 200 × 130, phần mới nằm hết ở phía Đông | Giữ nguyên mọi tọa độ đã kiểm của SWA_01–05 | Mục 3, 6.1, 7 |
| Q2 | Thứ tự chơi: SWA_06 sợ ướt, SWA_07 nặng, SWA_08 Boss, đặt **sau** SWA_05 (khung đề xuất xếp bà đồng làm đơn 7) | Giữ ID và chuỗi mở khóa của năm đơn cũ, cùng cách làm với Rừng | 6.2, 9.8–9.10, World 4 |
| Q3 | Thêm địa hình **lội nông** | Map nước sâu toàn bộ thì "sợ ướt" không có nghĩa; lội nông cũng là thứ nối các gò thành mạng đường | Mục 3, 7.2, Balance 11.1 |
| Q4 | Kiện sợ ướt: chỉ chặn lội nông, không hỏng khi bị ếch đập | Một câu luật; không thêm trạng thái "kiện hỏng" mà game chưa có | 9.8, Balance 4.7 |
| Q5 | SWA_06 là "chuẩn bị đường khô trước khi nhận kiện", một cống, thay cho "chọn thứ tự hạ ba cống" trong khung | Cống một chiều vĩnh viễn nên bài thứ tự hoặc vô nghĩa hoặc gây kẹt; bài chuẩn bị dùng đúng luật đang có | 9.8 |
| Q6 | SWA_07: lý do khó là **mất Dash**, không phải "ếch đập trúng người chạy chậm" như khung ghi | Mang nặng còn 4,4 m/s, vẫn trên ngưỡng 2,1 m/s thoát vòng bóng; khung ghi sai và em sửa ở đây | 9.9 |
| Q7 | Boss không đòi bí ngô (khung có bước bí ngô đẩy Boss) | Người tới Đầm Lầy có thể chưa đi Đồi Đá. Bị điện thì Boss tự nhảy khỏi bánh xe | 9.10, Balance 4.10 |
| Q8 | Thầy Cúng giải bằng cà chua (Fear); dưa hấu Stun là lối khó | Stun 2 s không đủ cho hai lần ném tiếp theo | 9.11, Balance 4.11 |
| Q9 | Bỏ đàn năm ếch Đầm Sen, GH3, GH4, OH1 | Giữ tổng 36 theo khung và dồn quái ra các nút | 8.1, 9.7 |
| Q10 | Ba chuyến đò làm lối tắt sau SWA_06, SWA_08 | Phần Đông xa trạm 175–280 m; không có lối tắt thì đơn bảng và lần thua Boss quá dài | 9.8, 9.10, 12 |

**Việc còn mở:**
- Mười đoạn mới mới kiểm hình học tim đường; chưa mô phỏng nhịp ếch trên ván đơn, đạn ong lúc quay WM, hay cú lao lợn lòi trong nước nông.
- Sói trên bờ đê không có bụi rậm: lời giải không Bơ dựa vào leash 18 m và sàn chòi cá. Nếu greybox thấy gắt, thêm một móc bụi ở (118;4).
- Khóa 2 của Ộp Đại dựa vào việc ếch con đáp xuống cạnh Boss: cần prototype. Phương án lùi: ếch con tự nhảy về sát Boss khi Boss kêu, và Khóa 2 đổi thành bài tầm ném (Boss ở xa điểm đứng an toàn).
- Thưởng SWA_06–08 và đơn bảng cho ba khách mới: sau bước cân lại 37 đơn.
- Đàn 2 con (M, V, K) thấp hơn `group_size` 3–5 của Balance: cần anh chấp nhận hoặc đổi Balance thành 2–5.

### 14.5 Ghi chú loài thêm (30/11/2026)

| Em tự quyết | Vì sao | Nếu anh muốn khác |
|---|---|---|
| Cá Sấu Bùn chỉ có một con | Đầm Lầy chỉ có một Lợn Lòi để đổi vai; Sói WD1 gắn với bài chòi cá của SWA_06 nên em giữ | Muốn thêm: đổi Sói WD1 (bờ đê Bắc Đông) thành Cá Sấu thứ hai, khi đó lối khô B của SWA_06 cần dưa hấu và chanh |
| Đầm Lầy không còn Lợn Lòi | Giữ tổng 36 | Trả CS1 về Lợn Lòi và đặt Cá Sấu vào đơn bảng |
| Cua lật ngửa thì bước qua được (ngoại lệ luật chắn thân) | Ván 1,5 m không có chỗ dời thân | Bỏ ngoại lệ thì phải nới ván hoặc cho dưa hấu hất cua xuống nước |
| SWA_07 tốn quả hơn trước | Hai loài thêm đều nằm trên hai lối của đơn này | Trả một trong hai ếch ván đơn về Ếch |
