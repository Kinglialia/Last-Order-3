# CHUYẾN HÀNG CUỐI CÙNG — MAP M5 ĐỈNH GIÓ

**MAP_PEAK_01 · Spec v2 · 30/11/2026 · Bản đề xuất (A) để duyệt trước greybox.** Nâng từ v1 (lưu ở `_archive/truoc_hoan_thien_2026-11-30/`) theo chuẩn Đồng Cỏ v3. Hướng anh chọn 29/11: **giữ lõi, mở rộng quanh nó**.

**Thay đổi so với v1:**

| # | v1 | v2 | Lý do |
|---|---|---|---|
| V1 | Khung 100 × 120 m | **140 × 120 m**: thêm Sườn Đông (X 104–140) chạy dọc cả bốn tầng | Trục leo giữ nguyên; khám phá nằm ở sườn bên |
| V2 | 18 quái, nạp dần theo đơn | **33 quái, có mặt từ lần vào đầu**: 18 trên trục chính (2 / 2 / 3 / 8 / 3), 15 ở ba khu tùy chọn | Tầng C và D vẫn khóa bằng cổng tiếp tế và cổng đỉnh, nhưng quái đứng sẵn và thấy được từ dưới |
| V3 | Hai rương, một mỏ | Thêm Tiền Đồn Đông (4 Lính), Rừng Thông Sói (2 cặp Sói), Ao Tuyết (4 Ếch + 3 Ong) | Mỗi khu là bài tự đặt bằng luật của map gốc |
| V4 | Đơn bảng COOK, WATCH đi lối tắt | Đơn bảng buộc qua một đoạn quen (Master 12.10), mục 11 | Anh chốt 29/11 |

**Không đổi:** tọa độ, lịch tuần và mọi phép kiểm [số] của PEA_01–05. **Không thêm luật mới.**

**Lớp v3 (30/11/2026): mạng đường, 9 đơn, Boss, mini Boss, kiện phát sáng.** Cùng cách làm với ba map trước; anh giao em tự quyết ngày 30/11, các chỗ tự quyết ghi ở mục 14.1.

| # | v2 | v3 | Lý do |
|---|---|---|---|
| M1 | Khung 140 × 120 | **220 × 120**: thêm Sườn Đông Xa (X 140–220) với Kho Dầu, Dốc Đông, lán Thợ Săn, Bờ Băng, Trạm Cáp Treo, Bãi Tuyết Đông | Map lớn dần (anh chốt 30/11) |
| M2 | Một trục leo, ba khu tùy chọn cụt | **Mạng đường** (mục 6.1–6.3): 12 đoạn mới, 18 lối, 10 vùng mở. Sườn Đông thành vòng thứ hai lên tầng C | "Mở ở giữa, khóa ở nút" |
| M3 | 33 quái, sáu loài | **44 quái, bảy loài**: Lính 17, Ếch 8, Sói 7, Ong 5, Tê Giác 4, Goblin 2, Lợn Lòi 1 | Map cuối đông và đa dạng nhất |
| M4 | 5 đơn | **9 đơn**: thêm PEA_06 (phát sáng), PEA_07 (có mùi), PEA_08 (nặng và sợ ướt), PEA_09 (phát sáng và nặng). PEA_05 vẫn là đơn cuối, nay kết bằng Boss Đội Trưởng Đèn | Số đơn tăng dần; mọi tính chất kiện gặp lại ở map cuối |
| M5 | Ổ trong Rừng Thông: 2 Sói thường | **Mini Boss Cặp Sói Tuyết** canh rương hạt nho và mỏ sắt | Anh yêu cầu mini Boss canh rương |
| M6 | GE3 tuần Z 96↔112 | GE3 tuần **Z 96↔108** | Để lối Khe Đèn phía Nam nằm ngoài vòng đèn thường nhưng trong vòng đèn của kiện phát sáng |

**Thứ tự chơi:** PEA_01 → 02 → 03 → 04 → 06 → 07 → 08 → 09 → **PEA_05**. ID giữ nguyên để không vỡ tham chiếu ở World, Balance, test.

## 1. Trạng thái và nguồn tham chiếu

- Thứ tự ưu tiên khi mâu thuẫn: `00_README_Changelog.md` > `03_World_v2.md` > `02_Balance_Master_v2.md` > GDD Master gốc > Map Spec Đồng Cỏ v0.7 (mẫu cấu trúc).
- Mọi tọa độ, tuyến, lịch tuần, cờ lưu trong file này là **A**. Mọi con số gameplay dẫn bằng key Balance; số mới chỉ nằm ở mục 14.
- Khoảng cách trong file đã tính bằng script Python (đo XZ giữa gốc actor). Dòng ghi **[số]** là đã kiểm bằng số; dòng ghi **[greybox]** cần dựng và playtest.
- Bụi rậm dùng đúng định nghĩa của Map Rừng (`05_Map_M2_Rung_v2.md`, module BUSH_HOOK: khối rắn 6 × 7 m, cao 1,8–2,2 m, chặn LOS hai chiều, lối 3 m vòng ba mặt).

## 2. Vai trò, câu hỏi lớn, vòng chơi, mục tiêu học

**Vai trò (World 3):** map cuối, Lv15, mở khi giao xong HIL_07 + SWA_08 (v3). Động từ mới: **Nho tím (Sleep)**. Quái mới: **Lính gác** (GUARD_PEAK_01), luật thêm duy nhất là **tù và**. Luật địa hình mới: **trại canh**. Quái cũ quay lại: Sói, Tê Giác, Ếch, Lợn Lòi, Ong. Mảnh sản xuất: cây nho tím, mỏ quặng sắt.

**Câu hỏi lớn:** "Đi qua mà không bị ai thấy."

**Chuyện nền của Trại Canh (anh chốt 30/11 và 01/12/2026, World 6):** từ khi hải đăng tắt, trại giữ lệnh "không ai được lên đỉnh". Lính gác chặn mọi người lạ vì lệnh đó, không vì ác ý. Đầu bếp, lính trực đêm, quản kho và các khách khác là người muốn đèn sáng lại nên lén đặt hàng: đó là lý do người chơi phải đi mà không bị thấy. Kiện niêm phong của PEA_05 chứa thấu kính đèn hải đăng. Chỉ là lời kể, không thêm luật.

**Hình dạng map:** một trục leo Nam → Bắc gồm bốn tầng, mỗi tầng cao hơn tầng trước và ngăn bằng vách. Người chơi luôn thấy ngọn hải đăng tắt đèn ở góc Đông Bắc ngay từ lúc vào map (đích nhìn thấy từ phút đầu, World 6 và World 8.6).

| Tầng | Z | Tên | Nội dung | Đơn |
|---|---|---|---|---|
| A | 104–120 | Chân Dốc | Cửa, spawn, trạm, mỏm quan sát, nhánh rương | — |
| B | 56–104 | Trại Canh | Bếp trại (Tây), lối tháp canh (Đông), kho lương (Bắc giữa) | PEA_01–03 |
| C | 17–56 | Lối Lên | Ba chặng zigzag: Sói, Tê Giác, Ếch, Lợn Lòi | Lần vào đầu |
| D | 0–17 | Đỉnh Gió | Sân Gió có cặp lính và Ong, hải đăng | Lần vào đầu |

**Vòng chơi một chuyến:** nhận kiện ở CITY_DISPATCH_01 → dịch chuyển tới STATION_PEAK → đứng ở điểm quan sát đọc vòng đèn → chọn đường (lén không đồ, hoặc dùng Nho/Chanh/bình tàng hình) → giao → về bằng lối tắt hoặc Portal.

**Mục tiêu học theo nhịp kishōtenketsu (World 9):** PEA_01 đọc vòng đèn và hiểu tù và → PEA_02 Sleep và luật đánh thức → PEA_03 nhịp tuần + chọn giữa đường dài an toàn và đường ngắn tốn đồ → PEA_04 ôn bốn loài cũ trong địa hình gốc của chúng → PEA_05 tự lên kế hoạch cho đường dài nhất game.

**Lý do của trục leo một chiều:** map cuối cần cảm giác "đi lên tới đích". Một trục duy nhất làm mỗi đơn mở thêm một tầng, không cần dạy bản đồ phức tạp ở map cuối, và người chơi đo tiến bộ bằng độ cao.

## 3. Hệ tọa độ, khung map, mặt đất, luật địa hình mới

| Thành phần | Đặc tả |
|---|---|
| Khung | **X = 0..220, Z = 0..120** (v3; v2 là X 0..140). Dải X 140–220 là Sườn Đông Xa. Phần X 0–100 giữ nguyên v1 (trục leo); dải X 104–140 là Sườn Đông thêm ở v2, cùng độ cao với tầng kề bên |
| Gốc, trục | (0;0) góc Tây Bắc, +X Đông, +Z Nam, 1 unit = 1 m |
| Đường thường | 5,5 m. Ngoại lệ có chủ đích: lối tháp canh 5 m, khe Tê Giác 2 m (module M3), ván 3 m, gờ Sân Gió 4 m |
| Độ cao | Tầng A Y=0; B Y=+6; C từ +10 tới +22; D Y=+26. Mọi chuyển tầng là dốc đi bộ (≤ 20°), không bậc phải nhảy |
| Vách giữa tầng | Khối WORLD, chặn đi lại và LOS. Không có tường vô hình |
| Gió | Chỉ là VFX (cờ, cỏ, tuyết bay). Không đổi đường bay quả, không đẩy player |

### 3.1 Luật địa hình mới: Trại canh

Trại canh không thêm luật hệ thống. Nó là cách **vẽ ra màn hình** các luật đã có của Lính gác, để người chơi đọc bằng mắt.

| Thành phần | Kích thước đo được | Dựa trên luật nào | Đọc bằng gì |
|---|---|---|---|
| **Vòng đèn lồng** | Bán kính = `GUARD_PEAK_01.detection_radius` 7 m, đi theo lính. Có bình tàng hình: 7 × `stealth_potion_detection_scale` 0,6 = **4,2 m**, vòng co lại trên màn hình | Phát hiện 360°, cần LOS (Balance 2) | Vùng sáng vàng ấm trên đất |
| **Bóng đèn** | Phần vòng sau lều/đá bị cắt thành vùng tối | `detection_los_required` = true | Vật chặn LOS đổ bóng trong ánh đèn: đứng trong bóng thì lính không thấy |
| **Vòng tù và** | 20 m (`horn_radius`), vẽ thành sóng âm lan trên đất trong 1,2 s thổi | Luật tù và | Lính nằm trong sóng thì hiện ! cùng lúc |
| **Đường tuần** | Vệt đất mòn có dấu giày, đúng tuyến tuần ở mục 8.2 | `patrol_speed` 2 m/s | Thấy trước lính sẽ đi đâu |
| **Chỗ nấp** | Lều 4 × 4 m, đá ≥ 1,8 m cao (cao hơn courier 1,6 m), thùng hàng chồng 2 × 2 × 2 m | LOS | Có collision, đổ bóng |
| **Đường vòng sau lưng** | Lối 3–5 m dọc vách, ngăn với giữa trại bằng hàng lều | LOS + khoảng cách | Đường mòn hẹp, ít đèn |
| **Dốc thoát** | Mỗi cụm lính có một hướng xuống dốc dẫn ra ngoài `home_leash_radius` 16 m trong ≤ 25 m chạy | Luật quay về (Master 6.1.1) | Dốc thoải sáng, không lều |

**Hai ràng buộc thiết kế mọi cụm lính phải thỏa (kiểm ở mục 8.3):**
1. Mỗi tuyến lén có một khe ≥ 2 m nằm ngoài mọi vòng 7 m (khi lính đứng hoặc ở vị trí tuần bất lợi nhất), hoặc một cửa sổ thời gian ≥ 2 × thời gian băng qua.
2. Mỗi tuyến lén có dốc thoát: từ điểm bị phát hiện, chạy ngược ≤ 25 m là ra khỏi leash của lính phát hiện, không đi qua vòng đèn của lính khác.

**Phép tính "sai được sửa" [số]:** player bị phát hiện ở mép vòng (7 m). Lính cần `initial_alert_duration` 1 s + `horn_duration` 1,2 s = 2,2 s mới đuổi. Trong 2,2 s player chạy 5,5 × 2,2 = 12,1 m. Nếu quay đầu ngay, lúc lính bắt đầu đuổi khoảng cách là 7 + 12,1 = 19,1 m > `give_up_player_distance` 14 m, nên lính bỏ rượt sau `give_up_distance_hold` 1 s. Kết luận: **quay đầu ngay khi thấy ! thì không mất máu**. Bị phạt là khi tham đi tiếp vào giữa trại lúc cả cụm đã báo động. Đây là lý do tù và vui mà không ác: người chơi luôn có 2,2 s để chọn "rút" hoặc "ném quả hủy tù và".

**Lý do:** Untitled Goose Game và các game stealth-comedy cho thấy stealth chỉ vui khi vùng nhìn đọc được và bị phát hiện thì buồn cười, không trừng phạt. Vòng đèn lồng biến bán kính phát hiện thành vật thể trong thế giới (lính cầm đèn, đèn chiếu sáng đất, đá đổ bóng), nên luật LOS có lý do vật lý dễ hiểu.

## 4. Cửa map, spawn, trạm dịch chuyển

| ID | Tọa độ | Tới đâu / vai trò | Quy tắc |
|---|---|---|---|
| ENTRY_FROM_HILLS | (50;120) | Nối EXIT_TO_PEAK (104;0) ở mép Bắc Đồi Đá (theo map-doi-da) | Trigger rộng 6 m. Mở theo World 2 (v3: HIL_07 + SWA_08 + Lv15) |
| SPAWN_FROM_HILLS | (50;116,5) | Spawn khi từ Đồi Đá sang, hướng −Z | Lùi 3,5 m khỏi trigger |
| STATION_PEAK | (42;114) | Trạm dịch chuyển duy nhất, tự kích hoạt lần đầu vào map | Spawn trạm hướng −Z |
| — | — | Map cuối, không có cửa ra khác | Về thành bằng Portal hoặc đi bộ qua Đồi Đá |

**Kiểm [số]:** quái gần nhất của SPAWN là GU01, cách 25,8 m; của STATION là GU01, 18,9 m. Cả hai ≥ `map_entry_no_enemy_radius` 12 m và ngoài leash 16 m của GU01. Từ spawn nhìn thẳng −Z thấy mỏm quan sát, trại và hải đăng ở cuối trục.

## 5. Khách và công trình

| ID | Vai trò | Tâm công trình | Móng | NPC đứng (X;Z) | Tiếp cận |
|---|---|---|---|---|---|
| NPC_PEAK_COOK | Đầu bếp trại (PEA_01) | Bếp trại (8;92) | 8 × 6 | (14;93) | Từ Đông, sân trước bếp |
| NPC_PEAK_WATCH | Lính trực đêm (PEA_02) | Tháp canh (86;66) | 6 × 6 | (81;71) | Từ Nam, cuối lối tháp |
| NPC_PEAK_QM | Quản kho lương (PEA_03) | Kho lương (50;70) | 16 × 8 | (50;61,5) | Sân sau kho, phía Bắc |
| NPC_PEAK_LAMP | Thợ sửa đèn (PEA_04) | Xưởng đèn (36;22) | 8 × 6 | (44;22) | Từ Đông, sân xưởng |
| NPC_PEAK_KEEPER | Người giữ hải đăng (PEA_05) | Hải đăng (90;8) | 8 × 8 | (84;9) | Từ Tây, chân cầu thang |
| NPC_PEAK_OIL (v3) | Người giữ kho dầu (PEA_06) | Kho Dầu (166;108) | 8 × 6 | (160;104) | Từ Tây: qua Tiền Đồn hoặc lối Khe Đèn |
| NPC_PEAK_HUNTER (v3) | Thợ săn (PEA_07) | Lán thợ săn (154;44) | 6 × 5 | (150;40) | Từ Tây (Rừng Thông) hoặc Nam (Dốc Đông) |
| NPC_PEAK_ICE (v3) | Người đục băng (PEA_08) | Lều băng (153;8) | 5 × 5 | (148;12) | Từ Tây (phiến băng, lội) hoặc Nam (Đèo Tuyết) |
| NPC_PEAK_CABLE (v3) | Người gác cáp treo (PEA_09) | Trạm cáp treo (210;94) | 8 × 8 | (204;96) | Từ Tây, đường cáp |

Lý do vị trí: bếp ở mép Tây vì bếp cần nước (lối gánh nước xuống chân dốc là lối tắt sau này); tháp canh ở mỏm Đông nhìn xuống đường từ Đồi Đá lên; kho lương ở lưng trại sát vách vì là nơi giữ cổng tiếp tế lên núi; xưởng đèn ở đầu Lối Lên vì thợ đèn sống giữa trại và hải đăng. Mỗi vị trí giải thích luôn vì sao khách đó mở lối tắt hay cổng mà họ mở ở mục 9.

**Kiểm leash khách [số]** (khoảng cách tới tâm leash; cần ≥ 16 m với Lính, ≥ leash loài khác):

| Khách | Quái gần nhất và khoảng cách |
|---|---|
| COOK (14;93) | GU01 18,7 · GU02 19,1 · GU05 31,9 |
| WATCH (81;71) | GU04 18,3 · GU06 16,1 (có vách đá chặn LOS) · GU03 22,7 |
| QM (50;61,5) | GU05 16,8 · GU06 16,8 · GU07 20,5. Vòng đèn gần nhất khi lính ở đầu tuyến tuần: 15,0 m |
| LAMP (44;22) | H1 22,0 (leash 10) · GU08 21,3 |
| KEEPER (84;9) | GU09 21,9 · O1 11,7 (Ong `projectile_max_distance` 10 m, nên đạn không tới) |

## 6. Tim đường và tuyến

Polyline là trục greybox, không phải rail. Độ dài tính bằng script.

| ID | Tim đường (X;Z) | Dài | Chạy thuần 5,5 m/s |
|---|---|---:|---:|
| PATH_ENTRY | (50;116,5) → (50;106) OBS_CAMP | 10,5 m | 1,9 s |
| PATH_PEA01_ROAD | (50;106) → (46;100) → (32;99) → (20;95) → (14;93) | 40,2 m | 7,3 s |
| PATH_PEA01_DETOUR | (50;106) → (46;100) → (42;90) → (30;89) → (20;91) → (14;93) | 46,5 m | 8,5 s |
| SHORTCUT_PEA01 (lối gánh nước) | (14;93) → (10;97) cổng → (8;104) → (14;114) → (36;117) → (46;117) → (50;116,5) | 60,8 m | 11,1 s |
| PATH_PEA02 | (50;106) → (52;101) → (62;101) → (70;100) → (75;97) → (75;76) → (81;71) | 58,1 m | 10,6 s |
| SHORTCUT_PEA02 (dốc tháp) | (81;71) → (90;71) cổng → (95;78) → (95;100) → (86;108) → (60;114) → (50;116,5) | 88,6 m | 16,1 s |
| PATH_PEA03_BACK (tuyến dẫn) | Spawn → SHORTCUT_PEA01 ngược → (14;93) → (16;88) → (16;66) → (22;60) → (28;60) → (42;60) → (50;61,5) | 124,8 m | 22,7 s |
| PATH_PEA03_CENTER (đường tốn đồ) | (50;106) → (50;96) → (50;78) → (40;76) → (40;63) → (50;61,5) | 61,3 m | 11,1 s |
| PATH_GATE | (50;61,5) → (50;56) cổng tiếp tế → (50;51) | 10,5 m | 1,9 s |
| PATH_LEG1 | (50;51) → (12;50,5) → (11;44) → (13;36) | 52,8 m | 9,6 s |
| PATH_LEG2 | (13;36) → (88;36) | 75,0 m | 13,6 s |
| PATH_TURN_E | (88;36) → (90;30) → (88;22) | 14,6 m | 2,6 s |
| PATH_LEG3 | (88;22) → (44;22) | 44,0 m | 8,0 s |
| PATH_SUMMIT | (44;22) → (46;16) cổng đỉnh → (46;9) → (51;15,5) → (70;15) → (76;10) → (84;9) | 54,7 m | 9,9 s |

| Đơn | Tuyến dẫn | Dài | Chạy thuần |
|---|---|---:|---:|
| PEA_01 | ENTRY + PEA01_DETOUR | 57 m | 10,4 s |
| PEA_02 | ENTRY + PEA02 | 68,6 m | 12,5 s |
| PEA_03 | PEA03_BACK | 124,8 m | 22,7 s |
| PEA_04 | PEA03_BACK + GATE + LEG1 + LEG2 + TURN_E + LEG3 | 321,7 m | 58,5 s |
| PEA_05 | Tuyến PEA_04 + SUMMIT | 376,4 m | 68,4 s |

PEA_05 dài gấp 2,1 lần đơn dài nhất Đồng Cỏ v3 (178 m): đây là "đường dài nhất game" bằng hình học, không cần luật mới.

### 6.1 Mạng đường (v3): đoạn mới

Luật: Master 12.12. **Mở** là đoạn không quái nào phát hiện được người đi trên tim đường (tính từ anchor); đoạn có nút phải lọt đúng tầm các quái đã khai. `tests/test_maps.py` tính lại từ bảng này. Đoạn tên E_FORD là **lội nông** (luật ở Map Đầm Lầy 3).

| ID | Tim đường (X;Z) | Nút canh |
|---|---|---|
| E_MOM_DONG | (50;106) → (60;114) → (86;108) → (88;110) → (102;108) | Mở |
| E_TIEN_DON | (102;108) → (112;104) → (126;108) → (138;104) → (150;106) → (160;104) | CC1, CC2, GE1, GE3 |
| E_KHE_DEN | (102;108) → (108;116) → (124;116,5) → (136;116,5) → (150;108) → (160;104) | OK1 |
| E_CAP_TREO | (160;104) → (176;106) → (190;102) → (204;96) | GB1, GB2 |
| E_DOC_DONG | (160;104) → (166;90) → (168;72) → (166;58) → (160;50) → (150;40) | GE5 |
| E_MO_SAT | (88;36) → (95;45) → (104;45) | Mở |
| E_RUNG_BAC | (104;45) → (110;34) → (126;31) → (140;34) | WE1, WE2 |
| E_THO_SAN | (140;34) → (150;40) | Mở |
| E_THONG_BANG | (140;34) → (134;30) → (132;24) | Mở |
| E_BANG | (132;24) → (132;16) → (136;10) → (148;12) | FP4, OP2 |
| E_FORD_TUYET | (132;24) → (142;22) → (148;16) → (148;12) | FP5 |
| E_DEO_TUYET | (150;40) → (158;30) → (160;20) → (154;12) → (148;12) | DE1, DE2 |

- E_KHE_DEN chạy sát vách Nam. Điểm gần nhất của tuyến tuần GE3 (130;108) cách tim đường 8,5 m: ngoài vòng đèn 7 m, trong vòng đèn 10,5 m của kiện phát sáng.
- E_DOC_DONG là dốc nối tầng A lên tầng C ở phía Đông; **Cổng Dốc Đông** ở (166;90) đóng tới khi giao PEA_06. Sói WE5 nằm cách dốc 10,2 m: ngoài tầm thường, trong tầm của kiện có mùi (15 m).
- E_BANG đi trên các phiến băng 3 m của Ao Tuyết; E_FORD_TUYET lội vòng mép Đông ao; E_DEO_TUYET là đèo đá 4 m có hai tê giác.

### 6.2 Lối tới từng khách (v3)

"Không quả": Có = có lời giải không tiêu quả; Khó = có nhưng đòi kỹ năng; Không = phải tiêu quả. "—" ở cột quái: lối lén qua **khe giữa các vòng đèn** hoặc theo nhịp tuần (mục 8.3), tim đường không lọt vòng đèn nào tính từ anchor.

| Khách | Đơn | Lối | Tuyến | Quái gặp | Loài | Không quả |
|---|---|---|---|---|---|---|
| NPC_PEAK_COOK | PEA_01 | A | PATH_ENTRY, PATH_PEA01_ROAD | GU01 | Lính | Không (Chanh hoặc Fear GU01) |
| NPC_PEAK_COOK | PEA_01 | B | PATH_ENTRY, PATH_PEA01_DETOUR | — | Lính (khe vòng đèn) | Có (khe vòng đèn 4,4 m) |
| NPC_PEAK_WATCH | PEA_02 | A | PATH_ENTRY, PATH_PEA02 | GU04 | Lính | Có (cửa sổ đổi ca); nho ru cả cặp thì dễ |
| NPC_PEAK_QM | PEA_03 | A | PATH_PEA03_BACK | — | Lính (khe vòng đèn) | Có (nhịp tuần GU05) |
| NPC_PEAK_QM | PEA_03 | B | PATH_ENTRY, PATH_PEA03_CENTER | GU05, GU07 | Lính | Không (bình tàng hình hoặc nho) |
| NPC_PEAK_LAMP | PEA_04 | A | PATH_PEA03_BACK, PATH_GATE, PATH_LEG1, PATH_LEG2, PATH_TURN_E, PATH_LEG3 | D1, F1, F2, F3, H1, W1, W2 | Sói, Tê Giác, Ếch, Lợn Lòi | Có (bốn bài cũ) |
| NPC_PEAK_KEEPER | PEA_05 | A | PATH_PEA03_BACK, PATH_GATE, PATH_LEG1, PATH_LEG2, PATH_TURN_E, PATH_LEG3, PATH_SUMMIT | D1, DT, F1, F2, F3, GU10, GU11, H1, O1, W1, W2 | Lính, Sói, Tê Giác, Ếch, Lợn Lòi, Ong | Boss |
| NPC_PEAK_KEEPER | PEA_05 | B | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_DOC_DONG, E_THO_SAN, E_RUNG_BAC, E_MO_SAT, PATH_TURN_E, PATH_LEG3, PATH_SUMMIT | DT, GE5, GU10, GU11, H1, O1, OK1, WE1, WE2 | Lính, Sói, Lợn Lòi, Ong | Boss |
| NPC_PEAK_OIL | PEA_06 | A | PATH_ENTRY, E_MOM_DONG, E_TIEN_DON | CC1, CC2, GE1, GE3 | Lính, Cáo Tuyết | Khó (nhịp GE3, tách cặp); nho thì dễ |
| NPC_PEAK_OIL | PEA_06 | B | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN | OK1 | Ong | Có khi kiện thường (đọc đạn ong); Không khi kiện phát sáng |
| NPC_PEAK_HUNTER | PEA_07 | A | PATH_PEA03_BACK, PATH_GATE, PATH_LEG1, PATH_LEG2, E_MO_SAT, E_RUNG_BAC, E_THO_SAN | D1, F1, F2, F3, W1, W2, WE1, WE2 | Sói, Tê Giác, Ếch | Khó (móc bụi hai lần) |
| NPC_PEAK_HUNTER | PEA_07 | B | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_DOC_DONG | GE5, OK1 | Lính, Ong | Có khi kiện thường (nhịp GE5); Không khi kiện có mùi |
| NPC_PEAK_ICE | PEA_08 | A | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_DOC_DONG, E_THO_SAN, E_THONG_BANG, E_BANG | FP4, GE5, OK1, OP2 | Lính, Ếch, Ong | Không |
| NPC_PEAK_ICE | PEA_08 | B | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_DOC_DONG, E_THO_SAN, E_THONG_BANG, E_FORD_TUYET | FP5, GE5, OK1 | Lính, Ếch, Ong | Có; Lội (cấm với kiện sợ ướt) |
| NPC_PEAK_ICE | PEA_08 | C | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_DOC_DONG, E_DEO_TUYET | DE1, DE2, GE5, OK1 | Lính, Tê Giác, Ong | Không (hai bí ngô) |
| NPC_PEAK_CABLE | PEA_09 | A | PATH_ENTRY, E_MOM_DONG, E_TIEN_DON, E_CAP_TREO | CC1, CC2, GB1, GB2, GE1, GE3 | Lính, Cáo Tuyết, Goblin | Không |
| NPC_PEAK_CABLE | PEA_09 | B | PATH_ENTRY, E_MOM_DONG, E_KHE_DEN, E_CAP_TREO | GB1, GB2, OK1 | Ong, Goblin | Không |

**Ghi chú:**
- PEA_02 và PEA_04 mỗi đơn một tuyến: PEA_02 có hai **lời giải** trên cùng lối tháp (cửa sổ đổi ca, hoặc ru cả cặp); PEA_04 là bài ôn bốn loài theo thứ tự cố định.
- PEA_05 có hai đường lên: trục chính như v2, hoặc **vòng Đông** qua Dốc Đông và Rừng Thông (mở sau PEA_06), bỏ được trại, sói ổ W, tê giác D1 và ếch F, đổi lại gặp ong OK1, lính tuần GE5, cặp sói WE. Cả hai hợp lại ở chặng Lợn Lòi và đều kết ở Sân Gió với Boss.
- PEA_08 lối B có đoạn lội nông: không đi được khi mang kiện sợ ướt.
- Độ dài từ SPAWN theo tim đường [số]: PEA_05 lối A 376 m, lối B 393 m; PEA_06 lối A 127 m, lối B 132 m; PEA_07 lối A 338 m, lối B 204 m; PEA_08 lối A 257 m, lối B 253 m, lối C 243 m; PEA_09 lối A 173 m, lối B 178 m.

### 6.3 Vùng mở (v3)

Vùng mở của Đỉnh Gió là các **sân, mỏm và bãi tuyết** giữa các cụm canh. Trong vùng mở đi tự do, không quái nào phát hiện được.

| ID | Hộp (X0–X1; Z0–Z1) | Nối | Có gì |
|---|---|---|---|
| ZONE_CHAN_NUI | (38–64; 106–120) | Cửa Đồi Đá, trạm, OBS_CAMP, lối mỏm Đông | Nhìn thấy cả bốn tầng và hải đăng |
| ZONE_SAN_BEP | (4–20; 88–98) | Sân bếp: lối gánh nước, đường vòng sau lưng trại | Bếp, giàn nho |
| ZONE_MOM_DONG | (80–104; 104–118) | Mỏm Đông: Tiền Đồn, Khe Đèn | CHEST_PEAK_01, OBS_OUTPOST |
| ZONE_KHO_DAU | (152–175; 98–114) | Ngã ba Đông: Tiền Đồn, Khe Đèn, Dốc Đông, đường cáp | Kho Dầu, thùng dầu, Cổng Dốc Đông nhìn thấy phía Bắc |
| ZONE_CAP_TREO | (196–216; 88–108) | Trạm cáp treo | Cabin gỗ treo trên vực, nhìn xuống Đồi Đá |
| ZONE_THO_SAN | (142–160; 34–48) | Ngã tư tầng C Đông: Rừng Thông, Dốc Đông, Ao Tuyết, Đèo Tuyết | Lán thợ săn, giá phơi da |
| ZONE_BO_BANG | (147–160; 2–13) | Bờ Đông Ao Tuyết | Lều băng, lỗ câu |
| ZONE_SAN_XUONG | (38–50; 18–26) | Sân xưởng đèn: Lối Lên, cổng đỉnh | Xưởng đèn |
| ZONE_MO_SAT | (90–106; 40–50) | Hốc mỏ sắt: chặng 2, Rừng Thông | MINE_IRON_01, OBS_PINE |
| ZONE_BAI_TUYET | (188–216; 20–70) | Bãi Tuyết Đông: phần thưởng cho người đi qua sói WE5 | Mạch sắt FE_P3 (200;40), giàn nho dại (208;58), nhìn ra biển mây |

Tổng khoảng 3.680 m², bằng 14% map.

## 7. Địa hình, vật cản, vật thể đặc biệt

### 7.1 Tầng A và B

| ID | Vị trí | Mô tả |
|---|---|---|
| OBS_CAMP | (50;106) | Mỏm đá cao 1,5 m nhìn toàn trại. Cách GU01 19,7 m, GU07 24,0 m, GU03 24,4 m: ngoài mọi vòng đèn và leash |
| SLOPE_CAMP | Z 98–102, X 40–62 | Dốc thoải vào trại, cũng là dốc thoát chính. X < 40 và X > 62 ở dải Z 96–104 là vách thấp |
| TENT_ROW_W | Lều T1 (22;84), T2 (22;74), T3 (26;63) | Ngăn đường vòng sau lưng trại (X 16) với giữa trại; đổ bóng đèn của GU02, GU05 |
| CORRIDOR_TOWER | X 72,5–77,5, Z 74–98 | Lối tháp canh 5 m, vách Đông X 77,5. Vách Tây chặn ở Z 66–82 và Z 92–98; mở ở Z 82–92 ra sân lửa |
| FIRE_YARD | X 58–72,5, Z 82–92 | Sân lửa trại của cặp GU03/GU04; ấm trà tại (66;91) |
| ROCK_SPUR_E | X 66–80, Z 56–70 | Khối đá ngăn sân sau kho với tháp canh (chặn đi tắt qua lại giữa PEA_02 và PEA_03) |
| WAREHOUSE | X 42–58, Z 66–74 | Kho lương, khối WORLD, chặn LOS. Sân sau X 40–60, Z 57–66 |
| SUPPLY_GATE | (50;56) | Cổng tiếp tế trong vách Bắc, đóng then tới khi giao PEA_03 |
| GATE_KITCHEN | (10;97) | Cổng sau bếp, đóng tới khi giao PEA_01 |
| GATE_TOWER | (90;71) | Cổng chân tháp, đóng tới khi giao PEA_02 |

### 7.2 Tầng C — Lối Lên (mỗi chặng dùng đúng luật địa hình của map gốc)

| ID | Vị trí | Luật gốc | Mô tả |
|---|---|---|---|
| WOLF_DEN | Hốc X 31–38, Z 43–48 (mép Bắc chặng 1) | Rừng | Ổ Sói sát đường, thân sói cách tim đường ~5 m |
| BUSH_HOOK_P1 | Tâm (22;50,5), khối 6 × 7 m; chặng 1 nở rộng X 15–29, Z 44–57 | Rừng: bụi chặn LOS | Móc bụi cách ổ 12,7 m về phía Tây, nằm trong leash 18 m của Sói: cuộc đuổi phải kết thúc bằng LOS, không bằng leash |
| RHINO_PASS | Khe X 29,4–37,4, Z 35–37 (rộng 2 m, dài 8 m) | Đồi Đá: module "khe + hốc" | Vách hai bên. Một tê giác (thân 1,1 m) chỉ bịt kín khe ≤ 2,4 m, nên khe phải 2 m |
| RHINO_NICHE | Vách Bắc của khe, X 30–32,6, Z 32,5–35 (dài 2,6 m, sâu 2,5 m, như M3) | Đồi Đá: hốc vách | Bắt đầu ngang chỗ D1 đứng. Đá cuội xếp vòng lãnh thổ quanh D1 |
| RHINO_BULGE | Ngoài miệng khe, quanh (26,9;38,6), trên đường 5,5 m | Đồi Đá | Chỗ đứng ném chéo 40° so với trục khe |
| POND | X 52–76, Z 28–44 | Đầm Lầy: vũng | Nước, không đi/Dash qua |
| BOARDWALK | Z 34,5–37,5, X 52–76 (rộng 3 m) | Đầm Lầy: lối ván | Ván cố định (không có cống). Lý do: bài cũ cần ôn là đọc vòng đập và điện lan, không phải thao tác cống |
| BOAR_CLEARING | X 60–76, Z 17–28 | Đồng Cỏ | Bãi rộng 14 m quanh H1 để né cú lao |
| FENCE_PEA04 | X = 56, Z 19,25–24,75 | Đồng Cỏ: rào yếu | Ngoại hình rào yếu chung toàn game; vùng dụ đất mòn sâu 3 m X 56–59 |
| SUMMIT_GATE | (46;16) | — | Cổng lên đỉnh, đóng tới khi giao PEA_04 |

### 7.3 Tầng D — Đỉnh Gió

| ID | Vị trí | Mô tả |
|---|---|---|
| OBS_SUMMIT | (46;9) | Sau cổng đỉnh; cách GU08 12,4 m, ngoài vòng đèn |
| WIND_YARD (Sân Gió) | X 50–70, Z 0–17 | Lò lửa (60;7). Vách Bắc Z 0 |
| WIND_RIM | Gờ Nam Z 13–17, X 50–70 | Đường vòng sau lưng cặp lính; đá chắn gió WR1 (56;11), WR2 (64;10) đổ bóng lên gờ |
| SUMMIT_STAIRS | (70;15) → (76;10) → (84;9) | Bậc đá dốc thoải, nằm trong tầm bắn của O1 |
| LIGHTHOUSE | (90;8) | Landmark cả map; đèn tắt tới khi giao PEA_05 |

**CameraBlock (Master 7.1):** cột đèn lồng, cột cờ, ống khói bếp, cột tháp canh, tán cây thông thưa. Lều, đá, bụi, kho, vách ở layer WORLD.

## 8. Quái

### 8.1 Bảng instance

| ID | Balance ID | Anchor / tâm leash | Hành vi | Hướng idle | Có từ |
|---|---|---|---|---|---|
| GU01 | GUARD_PEAK_01 | (32;98) | Đứng gác ngã ba đường bếp | Đông | Lần vào đầu |
| GU02 | GUARD_PEAK_01 | (28;80) | Đứng gác dãy lều | Nam | Lần vào đầu |
| GU03 | GUARD_PEAK_01 | (64;86) | Đứng cạnh lửa trại (cặp với GU04) | Đông | Lần vào đầu |
| GU04 | GUARD_PEAK_01 | (70,5;86) | Đứng ở miệng lối tháp; đổi ca theo 8.2 | Nam | Lần vào đầu |
| GU05 | GUARD_PEAK_01 | (35;69) | Tuần dọc X=35, Z 60↔78 | — | Lần vào đầu |
| GU06 | GUARD_PEAK_01 | (65;69) | Tuần dọc X=65, Z 60↔78 | — | Lần vào đầu |
| GU07 | GUARD_PEAK_01 | (50;82) | Tuần ngang Z=82, X 40↔60 | — | Lần vào đầu |
| W1, W2 | WOLF_FOREST_01 | (33;45,5), (36,5;45,5) | Cặp sói ở ổ | Nam ra đường | Lần vào đầu |
| D1 | RHINO_HILLS_01 | (30;36) | Đứng tâm khe, cách miệng 0,6 m | Tây | Lần vào đầu |
| D2 | RHINO_HILLS_01 | (41;42,5) | Gặm cỏ ngoài đường, cùng đàn với D1 | Tây | Lần vào đầu |
| F1, F2, F3 | FROG_SWAMP_01 | (61,5;38,2), (63,5;36), (65,5;38,2) | F1, F3 trên lá súng sát mép Nam ván; F2 ngồi ngay trên ván (chừa lối 1,1 m mỗi bên, như M4) | Bắc | Lần vào đầu |
| H1 | BOAR_MEADOW_01 | (66;22) | Canh bãi lợn lòi | Đông | Lần vào đầu |
| GU08, GU09 | GUARD_PEAK_01 | (58;6), (62,5;5) | Cặp đứng cạnh lò lửa | Nam | Lần vào đầu |
| O1 | BEE_GUARD_MEADOW_01 | (74;3) | Canh cầu thang trên cột đá | Nam | Lần vào đầu |
| GE1 | GUARD_PEAK_01 | (118;104) | Tiền Đồn Đông: đứng cạnh lửa (cặp với Cáo Tuyết CC2) | Tây | Lần vào đầu |
| CC2 | FOX_PEAK_01 | (122,5;103) | Tiền Đồn Đông: Cáo Tuyết (thêm 30/11) nằm lim dim cạnh lửa, cặp với GE1 | Tây | Lần vào đầu |
| GE3 | GUARD_PEAK_01 | (130;102) | Tiền Đồn Đông: tuần dọc X=130, Z 96↔108, trước rương (v3: rút đầu Nam từ 112 về 108) | — | Lần vào đầu |
| CC1 | FOX_PEAK_01 | (112;98) | Tiền Đồn Đông: Cáo Tuyết (thêm 30/11) nằm cuộn ở lối vào, ngáp | Tây | Lần vào đầu |
| WE1, WE2 | WOLF_FOREST_01 | (118;40), (120,5;39) | Rừng Thông Sói: ổ ngoài | Tây | Lần vào đầu |
| SW1, SW2 | WOLF_SNOW_PEAK_01 | (130;54), (132,5;55) | Rừng Thông Sói: ổ trong, mini Boss Cặp Sói Tuyết (mục 9.11); v2 là WE3, WE4 | Bắc | Lần vào đầu |
| FP1, FP2, FP3, FP4 | FROG_SWAMP_01 | (120;14), (122,6;15,4), (125,2;14), (127,8;15,4) | Ao Tuyết: trên phiến băng mép Nam ao | Nam | Lần vào đầu |
| OP2 | BEE_GUARD_MEADOW_01 | (130;8) | Ao Tuyết: tổ trên cột đá phía Đông rương | Vào rương | Lần vào đầu |
| CT1, CT2 | OWL_PEAK_01 | (118;8), (124;4) | Ao Tuyết: hai Cú Tuyết (thêm 30/11) đậu cột đá Tây và Bắc rương; trước là tổ ong OP1, OP3 | Vào rương | Lần vào đầu |
| DT | GUARD_CAPTAIN_PEAK_01 | (72;13) | Sân Gió: Boss Đội Trưởng Đèn, ngồi ghế trước bậc hải đăng (mục 9.5) | Tây | Lần vào đầu |
| GU10, GU11 | GUARD_PEAK_01 | (64;12), (66,5;12,5) | Sân Gió: cặp trong, đứng trên gờ Nam trong vòng đèn của Đội Trưởng | Tây | Lần vào đầu |
| OK1 | BEE_GUARD_MEADOW_01 | (116;119,5) | Khe Đèn: tổ trên vách Nam | Bắc | Lần vào đầu |
| GB1, GB2 | GOBLIN_MEADOW_01 | (184;102), (185,5;103,5) | Đường cáp: hai Goblin trộm dầu | Tây | Lần vào đầu |
| GE5 | GUARD_PEAK_01 | (168;80) | Dốc Đông: tuần dọc X=168, Z 70↔90 | — | Lần vào đầu |
| WE5 | WOLF_FOREST_01 | (176;56) | Đỉnh Dốc Đông: sói lẻ, cách dốc 10,2 m | Tây | Lần vào đầu |
| FP5 | FROG_SWAMP_01 | (140;20) | Ao Tuyết: phiến băng giữa lối lội Đông | Nam | Lần vào đầu |
| DE1, DE2 | RHINO_HILLS_01 | (160;24,2), (160;25,8) | Đèo Tuyết 4 m: hai tê giác vai kề vai | Nam | Lần vào đầu |

Tổng 44: Lính 15 (kể cả Boss DT), Ếch 8, Sói 7 (kể cả cặp mini Boss), Ong 3, Tê Giác 4, Goblin 2, Lợn Lòi 1, Cáo Tuyết 2, Cú Tuyết 2 (30/11: hai Lính và hai Ong đổi vai, mục 9.12; trước đó Lính 17, Ong 5). Bản v2 có 33; v3 thêm 11 con và đổi WE3, WE4 thành Cặp Sói Tuyết.

**Cả 44 quái có mặt từ lần load đầu tiên (v3; v2 là 33)**, không pop-in (Đồng Cỏ 9.2). Tầng C và D vẫn khóa bằng SUPPLY_GATE và SUMMIT_GATE; quái ở đó đứng sẵn và thấy được từ mỏm quan sát. Đã tính lại với đủ lính: tuyến PEA_01 cách vòng đèn GU07 gần nhất +1,0 m (lúc GU07 ở đầu Tây tuyến tuần), tuyến PEA_02 cách GU06 +3,0 m; GU01 vẫn chỉ gọi được GU02 (mục 8.3), nên bài PEA_01 vẫn sạch.

### 8.2 Lịch tuần và đổi ca (dữ liệu map, không phải số balance)

| Lính | Lịch | Chu kỳ |
|---|---|---:|
| GU04 | Đứng 14 s ở (70,5;86) → đi tới ấm trà (66;91), 6,7 m / 2 m/s = 3,35 s → đứng 2 s → về 3,35 s | 22,7 s |
| GU05, GU06 | Đi 18 m (9 s) → dừng 2 s ở đầu tuyến → đi về 9 s → dừng 2 s | 22 s |
| GU07 | Đi 20 m (10 s) → dừng 2 s → về 10 s → dừng 2 s | 24 s |

Lệch pha: GU05 bắt đầu ở đầu Bắc, GU06 ở đầu Nam, GU07 ở đầu Tây. Lý do: hai lính tuần dọc không bao giờ cùng ở sân sau kho, nên luôn có một bên vào được. Tâm leash của lính tuần là trung điểm đoạn tuần (xem 14).

### 8.3 Ràng buộc kiểm bằng số

**Nhóm tù và (khoảng cách tâm ≤ 20 m), khi đã có đủ quái [số]:** GU01–GU02 18,4 · GU02–GU05 13,0 · GU05–GU07 19,8 · GU06–GU07 19,8 · GU03–GU04 6,5 · GU03–GU06 17,0 · GU03–GU07 14,6 · GU04–GU06 17,9 · GU08–GU09 4,6. GU01 không gọi được GU05/06/07; tầng D tách hẳn tầng B (> 60 m). Ở PEA_01 chỉ có GU01–GU02, nên bài học "một con thấy, con kia tới" sạch, không lính lạ chen vào.

**Cặp đánh thức (≤ `ally_wake_detection_radius` 8 m):** GU03–GU04 6,5 m và GU08–GU09 4,6 m là hai cặp thật. GU07 ở giữa tuyến (50;82) cách GU05/GU06 gần nhất 15,5 m, nên ru GU07 lúc nó ở giữa tuyến thì không ai tới đánh thức; ru lúc nó ở đầu tuyến (cách đầu Nam tuyến GU05 6,4 m) thì bị đánh thức. Đây là quyết định có thưởng cho người quan sát.

**Khe giữa các vòng đèn:**

| Chỗ | Phép đo | Kết quả |
|---|---|---|
| PEA_01, giữa GU01 và GU02 | 18,4 − 2 × 7 | Khe **4,4 m** [số]. Tuyến DETOUR cách GU01 ≥ 8,8 m, GU02 ≥ 9,2 m |
| PEA_02, lối tháp khi GU04 ở chỗ đứng | Vòng GU04 phủ tới X 77,5 = vách | Không khe (đúng ý: lối bị chặn) |
| PEA_02, lúc đổi ca | Mô phỏng 0,1 s, điểm áp vách X 76,5, Z 79–93 | Trống **7,2 s** mỗi chu kỳ 22,7 s; băng qua từ chỗ chờ (75;97) cần 3,3 s [số]. Ở tim lối X 74 chỉ trống 3,5 s: phải áp vách Đông |
| PEA_02, có bình tàng hình | Vòng GU04 4,2 m phủ tới X 74,7 | Dải áp vách X 74,7–77,5 = **2,8 m** luôn trống [số] |
| PEA_03, đường vòng sau lưng X 16 | Cách GU02 12 m | Ngoài vòng 5 m; lều T1/T2 chặn LOS thêm |
| PEA_03, đoạn vào sân sau (28;60) → (42;60) | Mô phỏng GU05 | Trống **12,9 s** mỗi 22 s; băng 14 m cần 2,5 s [số] |
| PEA_03, cạnh Tây kho (X 40) | Kho X 42, vòng GU05 tới X 42 | Khe 0 m khi không đồ (phải canh nhịp); bình tàng hình: vòng tới X 39,2 → khe **2,8 m** |
| PEA_05, gờ Nam Sân Gió | Vòng GU08 tới Z 13, GU09 tới Z 12, vách Z 17 | Khe **4 m** [số]; tuyến cách GU08 ≥ 9,3 m, GU09 ≥ 10,2 m |

**Dốc thoát:** PEA_01: điểm khe (30;89) chạy về OBS_CAMP 21 m, OBS cách GU01 19,7 m (ngoài leash). PEA_02: miệng lối (75;97) về (62;101) cách GU04 17,2 m. PEA_03 sau lưng: lùi về sân bếp (14;93), cách mọi lính ≥ 18,7 m, rồi xuống lối gánh nước. PEA_03 giữa: lùi về SLOPE_CAMP (50;100), cách GU07 18 m. PEA_05: lùi qua cổng đỉnh xuống sân xưởng (44;22), cách GU08 21,3 m.

**Loài cũ [số]:** OBS_WOLF (50;51) cách W2 14,6 m (> detection 10). Móc bụi cách ổ 12,7 m (trong leash 18), dốc chặng 1 (11;44) cách ổ 23,8 m (ngoài leash). OBS_PASS (16;37) cách D1 14 m (> 6). D2 cách tim đường 6,5 m (> detection 6), cách bãi đứng 14 m. OBS_POND (46;36) cách F1 15,7 m (≥ 7,5 m như M4). F1–F2 và F2–F3 cách 2,97 m (≤ `C03.link_distance` 3 m): một chanh lan cả đàn. F1/F3 cách tim ván 2,2 m (M4 dùng 3 m); lệch có chủ đích để chuỗi điện nối được, cần greybox. OBS_BOAR (86;22) cách H1 20 m (> 9). Rào cách H1 10 m. O1 cách cầu thang 7,2 m (trong tầm bắn 8), cách KEEPER 11,7 m.

**Kiểm đẩy bí ngô [số]:** đứng (26,9;38,6), D1 cách 4 m (≤ tầm bí ngô 7), hướng 40° so với trục khe (góc hợp lệ của M3: 25–55°). Hướng đẩy (R5) đưa D1 tới (32,3;34,1): mép Nam thân Z 34,6 < vách khe Z 35, nằm trong hốc. Đẩy thẳng theo trục thì tê giác nằm lại trong khe và vẫn bịt kín (đúng luật M3). Cửa sổ M3 đo trên hình học thật 3,35 s; từ chỗ đứng tới cuối khe ≈ 11 m = 2,0 s [greybox: mép Đông thân tê giác sát mép hốc X 32,6].

## 9. Năm đơn chính

Thưởng: PEA_01–04 280 Gold, 150 XP; PEA_05 500 Gold, 150 XP (Balance 8). Mọi đơn nhận tại CITY_DISPATCH_01.

### 9.1 PEA_01 — Đầu bếp trại / gói gia vị

- **Câu hỏi:** "Bị phát hiện thì cả trại biết."
- **Quái:** GU01, GU02. **Tuyến dẫn:** PATH_PEA01_DETOUR.
- **Dạy không chữ (giống lợn lòi tự diễn ở Đồng Cỏ 8.3.1):** lần đầu player đứng ở OBS_CAMP, một con chồn (đạo cụ, không phải quái) tha xúc xích từ bếp chạy ngang vòng đèn GU01. GU01 hiện ! → thổi tù và, sóng 20 m lan trên đất chạm GU02 → GU02 chạy tới, cả hai soi đèn tìm 2 s rồi về chỗ. Player đứng cách GU01 19,7 m nên không bị kéo vào. Diễn một lần, cờ `peak_horn_demo_seen`.
- **Bố trí:** đường lát đá dẫn thẳng tới bếp đi ngay dưới đèn GU01 (cách 1 m). Phía Nam đường là vách. Đường vòng là lối mòn chui giữa hai vòng đèn.
- **Lời giải không đồ:** đọc hai vòng, đi khe 4,4 m giữa GU01 và GU02.
- **Lời giải có đồ:** Chanh (Blind 4 s) vào GU01 rồi đi đường lát; cà chua Fear GU01 khỏi ngã ba (đứng hình 0,4 s rồi chạy 2,6 s × 5 m/s = 13 m, vừa đủ cho 12 m đường lát quanh ngã ba; biên mỏng, cần greybox).
- **Sai và sửa:** đi đường lát → ! → còn 2,2 s: quay về OBS là không mất máu (mục 3.1); hoặc ném bất kỳ quả khống chế vào GU01 trong 1,2 s thổi để hủy tù và (GU02 không tới).
- **Học được:** vòng đèn = vùng thấy; tù và gọi bạn; luôn có 2,2 s để sửa.
- **Thay đổi map:** đầu bếp mở GATE_KITCHEN (lối gánh nước); cây nho VINE hái được. Thưởng 4 nho + 3 hạt nho.
- **Lượt về:** SHORTCUT_PEA01; mọi điểm của tuyến cách GU01 ≥ 16 m (đoạn gần nhất quanh (36;117), 19,4 m), ngoài leash [số].

### 9.2 PEA_02 — Lính trực đêm / chăn len

- **Câu hỏi:** "Ngủ thì bạn đánh thức."
- **Quái:** GU03, GU04 (cặp, cách 6,5 m) + GU01, GU02 đã có. **Tuyến dẫn:** PATH_PEA02.
- **Bố trí:** lối tháp hẹp 5 m, một bên vách. GU04 đứng ngay miệng lối, vòng đèn phủ kín bề ngang. GU03 đứng ở lửa trại, vòng đèn không chạm lối (cách mép lối 8,5 m).
- **Lời giải không đồ:** chờ ở (75;97) (cách GU04 11,9 m), xem GU04 đi pha trà; áp vách Đông đi trong cửa sổ 7,2 s.
- **Lời giải có đồ:** (a) 2 nho, ru cả hai: không ai còn thức để đánh thức. (b) Ru GU04 rồi Chanh vào GU03 khi nó đang đi tới (xem 14, luật Blind ngắt đánh thức). (c) Bình tàng hình: dải áp vách 2,8 m luôn trống. (d) Bom nho nếu đã nấu: cặp cách 6,5 m nên mỗi con cách trung điểm 3,25 m, vượt `bomb_radius` 3 m; hiện bom chỉ ru chắc một con (xem mục 14 để chỉnh).
- **Sai và sửa (bài học chính):** ru riêng GU04 → GU03 đi 2 m/s về phía GU04, vòng đèn của nó trượt vào lối sau ~0,75 s, thấy player đang băng qua tim lối → tù và. Người chơi tự thấy vì sao phải ru cả hai. Sửa: lùi ra miệng lối Nam (thoát leash ở (62;101)).
- **Học được:** Sleep mạnh nhưng có giá; tách cặp bằng thời gian (đổi ca) hoặc bằng đồ.
- **Thay đổi map:** lính trực mở GATE_TOWER, dốc tháp về chân núi.
- **Lượt về:** SHORTCUT_PEA02, điểm gần nhất cách GU04 ≥ 25 m.

### 9.3 PEA_03 — Kho lương / 2 phô mai tự nấu

- **Kiện:** 2 phô mai (4 sữa, Bếp). Đơn sản xuất bắt buộc (World 5.5).
- **Câu hỏi:** "Lén mang hàng vào kho."
- **Quái:** GU05, GU06, GU07 tuần quanh kho + mọi lính đã có. **Tuyến dẫn:** PATH_PEA03_BACK.
- **Bố trí:** kho to giữa lưng trại, cửa nhận hàng ở sân sau. Ba lính tuần ba cạnh (Tây, Đông, trước) trên vệt đất mòn. Hai cách tới: đường vòng sau lưng trại (dài 124,8 m, một nhịp canh) hoặc đường giữa (61,3 m, ba nhịp canh dày).
- **Lời giải không đồ:** lối gánh nước lên bếp → đường vòng X 16 sau dãy lều → nấp sau lều T3 tại (24;59) (cách đầu tuyến GU05 11 m) → chờ GU05 đi về Nam → băng 14 m vào sân sau trong cửa sổ 12,9 s.
- **Lời giải có đồ:** bình tàng hình 15 s đi đường giữa (khe 2,8 m mỗi cạnh kho; 61,3 m mất 11 s < 15 s); Nho ru GU07 lúc nó ở giữa tuyến (không ai đánh thức) rồi canh GU05; Chanh vào lính tuần cạnh để đi sát kho.
- **Sai và sửa:** bị GU05 thấy ở đoạn vào sân sau → tù và gọi GU02 (13 m) và GU07 → lùi về sân bếp, xuống lối gánh nước. Cả cụm về chỗ theo `search_duration` + `look_around_before_return`, thử lại.
- **Học được:** nhịp tuần đọc được; đường dài an toàn đổi bằng thời gian, đường ngắn đổi bằng đồ. Đây là quyết định kinh tế đầu tiên của stealth.
- **Thay đổi map:** quản kho mở SUPPLY_GATE (cổng tiếp tế lên núi). Không mở lối tắt xuyên trại: người chơi đã thành thạo trại, nhưng PEA_05 cần trại là chặng đầu.
- **Lượt về:** Portal ngay tại NPC_PEAK_QM (ngoài mọi leash và vòng đèn, Portal không cooldown C1); hoặc đi bộ ngược đường vòng.

### 9.4 PEA_04 — Thợ sửa đèn / bánh răng sắt

- **Câu hỏi:** "Quái của mọi vùng."
- **Tuyến dẫn:** PATH_PEA03_BACK → SUPPLY_GATE → ba chặng Lối Lên. Mỗi chặng mở đầu bằng một điểm quan sát.

| Chặng | Quan sát | Bài cũ (map gốc) | Không đồ | Có đồ |
|---|---|---|---|---|
| 1 Sói + bụi | OBS_WOLF (50;51) | FOR_01/02 | Bị phát hiện, Dash ngang né cú vồ đầu (recovery 0,8 s), chạy 12 m vào BUSH_HOOK_P1 với lead ≥ 4 m, vòng ba mặt móc bụi → mất dấu sau 1 s | Bơ (C01 nếu thêm cà chua), bình chạy nhanh |
| 2a Tê Giác + hốc | OBS_PASS (16;37) | HIL_01/02 | Đứng ngoài miệng khe cách D1 ~2,5 m, dụ húc 3 m ra phía mình, Dash ngang, chạy vào khe trong 2,7 s (recovery 1,2 + đi về 1,5), như HIL_02 | Bí ngô ném chéo 40° từ (26,9;38,6) đẩy D1 vào hốc (3,35 s). Cà chua: tê giác ăn, báo động D2 (nhắc HIL_01) |
| 2b Ếch + vũng/ván | OBS_POND (46;36) | SWA_01/03 | Đi ván, đọc vòng đập 1,5 m. Thân F2 trên ván ép player chậm lại để lách lối 1,1 m, đúng chỗ ếch đập trúng được (theo M4: người chạy ≥ 2,1 m/s tự ra khỏi vòng) | 1 chanh vào F2: lan Blind cả đàn 4 s, lách qua F2 rồi đi hết 24 m ván trong 4,4 s |
| 3 Lợn Lòi + rào yếu | OBS_BOAR (86;22) | D04 | Né cú lao sớm, chạy vòng bãi tới vùng dụ X 56–59, dụ lao vào rào | Cà chua Fear H1 sau khi rào đổ |

- **Sai và sửa:** mỗi chặng tách nhau bằng vách và quan sát, leash không chồng sang chặng sau (Sói 18 m kết thúc trước dốc chặng 1; Tê Giác 3 m; Ếch 4 m; Lợn Lòi 10 m). Hết máu thì về thành, giữ kiện (Master 12.5); rào đã đổ giữ trạng thái.
- **Học được:** mọi công cụ cũ vẫn đúng ở map cuối; người chơi tự chọn công cụ cho từng chặng.
- **Thay đổi map:** thợ đèn mở SUMMIT_GATE. Xưởng đèn sáng đèn bàn làm việc (trang trí).
- **Lượt về:** Portal tại NPC_PEAK_LAMP (H1 cách 22 m, ngoài leash). Không mở lối tắt xuống: Lối Lên là chặng giữa của PEA_05.

### 9.5 PEA_05 — Người giữ hải đăng / kiện niêm phong ("Chuyến hàng cuối cùng")

- **Nhận:** kiện niêm phong phủ bụi trên kệ bưu cục (World 6) chuyển thành kiện đơn.
- **Câu hỏi:** tự lên kế hoạch (W7). Không luật mới.
- **Tuyến dẫn:** toàn trục, 376,4 m, ba chặng, quan sát trước mỗi chặng:

| Chặng | Quan sát | Nội dung | Ghi chú |
|---|---|---|---|
| 1 Trại | OBS_CAMP | Đường vòng sau lưng hoặc đường giữa, như PEA_03 | Quen |
| 2 Lối Lên | OBS_WOLF, OBS_PASS, OBS_POND, OBS_BOAR | Bốn bài PEA_04; rào đã đổ nên chặng Lợn Lòi chỉ còn né cú lao | Quen và ngắn dần ("đường cũ ngắn dần") |
| 3 Đỉnh | OBS_SUMMIT (46;9) | Cặp GU08/GU09 ở lò lửa + O1 canh cầu thang | Không gian mới, luật cũ: khe gờ (PEA_01), cặp ngủ (PEA_02), đọc nhịp đạn Ong (D03) |

- **v3: chặng 3 là Boss Đội Trưởng Đèn.** Hai gạch đầu dòng "Chặng 3" bên dưới là bản v2, giữ để đối chiếu; luật hiện hành ở khối "Boss" ngay sau.
- **Chặng 3, không đồ:** đi gờ Nam (khe 4 m, đá chắn gió đổ bóng), tới (70;15), lên cầu thang canh nhịp bắn O1 (`shot_windup` 0,9 s, `shot_recovery` 1,5 s): chạy giữa hai phát.
- **Chặng 3, có đồ:** 2 nho hoặc 1 bom nho ru cặp lính, đi thẳng qua lò lửa; cà chua Fear O1 (Ong lùi 6 m, ra khỏi tầm cầu thang). Có thể nhặt rương R02 trên gờ.
- **Sai và sửa:** bị phát hiện trên Sân Gió → lùi qua cổng đỉnh xuống sân xưởng (21,3 m khỏi GU08). Trúng đạn Ong chỉ mất ½ tim, không báo động lính.
- **Boss (v3):** DT, Balance `GUARD_CAPTAIN_PEAK_01`. Đội trưởng già khoác áo lông, ngồi ghế trước bậc hải đăng, cây đèn bão to gấp đôi đèn lính. Không thanh máu, không bị giết. Cặp trong GU10, GU11 đứng trên gờ Nam nên **khe gờ của v2 không còn**.
  - **Đi từ quả ra mánh:** tới PEA_05 người chơi có đủ bảy quả. Boss đòi ba quả của ba vùng: dưa hấu (Đầm Lầy), chanh (Đầm Lầy), nho (Đỉnh Gió).
  - **Đèn còn sáng thì không ngủ:** nho ném vào ông bị gạt đi. Lính ngủ trong vòng đèn của ông bị ông quát dậy ngay (`GUARD_CAPTAIN_PEAK_01.shout_wake_delay`), không cần ai đi tới.
  - **Dưa hấu dập đèn:** trúng ông hoặc trúng đèn thì đèn tắt trong `lantern_out_duration`. Đèn tắt: vòng nhìn co còn `dark_detection_radius`, không quát ai dậy được, và ngủ được.
  - **Ba khóa**, mỗi khóa mở xong giữ nguyên tới khi rời map:
    1. **Khóa 1, cặp lò lửa (GU08, GU09), học:** nằm ngoài vòng đèn Đội Trưởng nên là bài PEA_02 nguyên dạng: ru cả cặp cùng lúc (bom nho), hoặc nho một con và chanh con kia (lính mù không đánh thức bạn). Cả cặp ngủ cùng lúc thì bỏ gác vào lều. Bỏ qua khóa này thì mọi tiếng tù và ở hai khóa sau gọi họ tới.
    2. **Khóa 2, cặp gờ (GU10, GU11), đặt trước:** ru họ thì Đội Trưởng quát dậy. Phải dưa hấu dập đèn ông **trước**, rồi mới ru cả cặp trong lúc đèn tắt. Thứ tự ném quyết định.
    3. **Khóa 3, Đội Trưởng, cả ba quả:** còn một mình, ông cảnh giác: đèn tắt thì ông châm lại sau `relight_duration`, ngắn hơn thời gian đổi quả. Dưa hấu (đèn tắt, người ướt) → chanh (ướt nên điện vào, mù: không châm đèn được) → nho (ngủ gục trên ghế). Bước qua, lên bậc.
  - **Ong O1** vẫn canh bậc hải đăng như v2: đọc nhịp đạn, hoặc cà chua.
  - **Không kẹt vì hết quả:** gờ Nam Sân Gió có luống dưa hấu (2), bụi chanh dại (2), giàn nho (2), mọc lại theo `INTERACT_01.boss_arena_regrow`.
  - **Thua:** bị lính hoặc Đội Trưởng đánh hết tim; hồi sinh ở OBS_SUMMIT, khóa đã mở giữ nguyên. Đội Trưởng không rời ghế quá `home_leash_radius`.
  - **Sau Boss:** đèn hải đăng sáng, Đội Trưởng tỉnh dậy nhìn lên, đứng nghiêm chào. Cả trại nhìn lên theo.
- **Giao xong:** hoạt cảnh ngắn đèn hải đăng sáng, chùm sáng quét xuống cả bốn tầng (World 6; thời lượng `INTERACT_01.lighthouse_light_sequence` 3 s). Commit một lần: cờ `peak_lighthouse_lit`. Mở bảng đơn post-game. Không lời thoại production trong spec này.
- **Lượt về:** Portal tại KEEPER (O1 cách 11,7 m, đạn tối đa 10 m; GU09 21,9 m).

**Kiểm luật lối tắt (Đồng Cỏ 2.2) [số]:** SHORTCUT_PEA01 chỉ tới sân bếp; từ đó tới kho vẫn phải qua nhịp GU05 (thử thách PEA_03 còn phía trước). SHORTCUT_PEA02 tới tháp, bị ROCK_SPUR_E ngăn với sân sau kho. SUPPLY_GATE và SUMMIT_GATE chỉ dẫn lên phía trước. Không cổng nào mở xuống từ tầng C hoặc D.

### 9.6 Ba khu tùy chọn ở Sườn Đông (v2)

Không đơn nào bắt vào. Vị trí là A, khoảng cách đã tính bằng script; bài chưa dựng thử: **cần greybox**.

| Khu | Tầng, phạm vi | Quái | Phần thưởng | Lối vào | Bài tự đặt |
|---|---|---|---|---|---|
| Tiền Đồn Đông | A, X 106–138, Z 92–118 | GE1, GE3, CC1, CC2 | RES_M5_CHEST_OUTPOST (134;104): `chest_peak_outpost` | Lối mỏm Đông qua CHEST_PEAK_01 (88;110) → OBS_OUTPOST (102;108). Đi được từ lần vào đầu | Trại canh thu nhỏ: một Cáo Tuyết nằm cuộn ở lối vào, một lính và một Cáo Tuyết ở lửa (4,6 m, đánh thức nhau), một lính tuần đi ngang rương mỗi 20 s. Rương là Khóa 1 s trong vòng đèn GE3: canh nhịp tuần, ru, hoặc bình tàng hình |
| Rừng Thông Sói | C, X 104–138, Z 30–62 | WE1, WE2, SW1, SW2 (v3: ổ trong là mini Boss, mục 9.11; RES_M5_CHEST_POND dời về (134;58) sau ổ) | MINE_IRON_02 (136;44): 2 quặng sắt; VINE_GRAPE_02 (134;34): nho | Nhánh từ MINE_IRON_01 (95;45) → OBS_PINE (104;45). Sau PEA_03 | Hai ổ Sói, móc bụi BUSH_HOOK_E1 tâm (124;47) ở giữa (module Rừng). Đào mỏ 1,2 s chỉ được khi cả hai cặp đã mất dấu |
| Ao Tuyết | C, X 110–138, Z 2–26 | FP1–FP4, OP2, CT1, CT2 | RES_M5_CHEST_POND (124;9), một lần: `chest_peak_grape_seed` | Từ Rừng Thông đi Bắc (134;30) → OBS_ICE (132;24) | Bốn ếch liền kề 2,95 m (một chanh lan cả đàn) chắn bờ; sau chúng là rương giữa một tổ ong và hai Cú Tuyết đánh chéo (cú: dưa hấu rồi nho, mục 9.12). Hai bài nối nhau, tự chọn tiêu chanh, dưa hay cà chua ở đâu |

| Điểm quan sát | Vị trí | Quái gần nhất |
|---|---|---|
| OBS_OUTPOST | (102;108) | CC1, 14,1 m (ngoài vòng đèn 7 m); giàn xúc xích hun khói ngay cạnh (mục 9.13) |
| OBS_PINE | (104;45) | WE1, 14,9 m |
| OBS_ICE | (132;24) | FP4, 9,6 m; OP2, 16,1 m |
| OBS_KHE_DEN | (104;112) | OK1, 14,2 m; thấy cả tuyến tuần GE3 và vách Nam |
| OBS_RAMP | (164;96) | GE5, 16,5 m; thấy dốc, cổng, lính tuần |
| OBS_RAMP_TOP | (158;48) | WE5, 19,7 m; thấy sói lẻ và Bãi Tuyết sau nó |
| OBS_PASS_SNOW | (154;36) | DE2, 11,8 m; thấy đèo, hai tê giác, hai hốc |
| OBS_CABLE | (172;104) | GB1, 12,2 m; thấy hai Goblin và trạm cáp |

**Kiểm [số]:** Tiền Đồn là một cụm tù và riêng (CC1–GE1 8,5 m, GE1–CC2 4,6 m; Cáo Tuyết không thổi tù và nhưng bị tù và gọi), cách lính gần nhất của trại chính (GU04) hơn 40 m nên không gọi lẫn nhau. SHORTCUT_PEA02 cách CC1 17,1 m (ngoài vòng đèn và leash 16). CHEST_PEAK_01 cách CC1 26,8 m. MINE_IRON_01 cách WE1 23,5 m. KEEPER cách FP1 36 m. Dốc thoát của Tiền Đồn: lùi về OBS_OUTPOST rồi lối mỏm Đông.

Kiểm lối tắt: Sườn Đông ngăn với trục chính bằng vách X 100–104 ở mọi tầng, chỉ thông ở lối mỏm Đông (tầng A) và nhánh mỏ sắt (tầng C). Không lối nào lên được tầng D.

### 9.7 PEA_06 (v3): kiện phát sáng

- **Kiện:** đèn bão đã thắp, **phát sáng**. **Khách:** NPC_PEAK_OIL Người giữ kho dầu. **Nhận sau PEA_04.**
- **Luật kiện phát sáng (một câu):** khi mang kiện phát sáng, vòng đèn của mọi Lính rộng ra `PARCEL_01.glow_detection_factor` lần (7 → 10,5 m) và **bóng đèn sau lều, đá không còn che** (kiện tự chiếu sáng người mang). HUD hiện icon ngọn lửa cạnh kiện; vòng đèn trên đất vẽ lại theo bán kính mới.
- **Câu hỏi:** "Đường tối không còn tối. Tắt đèn của ai?" Lính bị Ướt thì đèn lồng tắt trong `GUARD_PEAK_01.lantern_out_duration`, vòng nhìn co còn `dark_detection_radius`: **dưa hấu có việc ở Đỉnh Gió**.
- **Hai lối (mục 6.2):**
  1. **Lối A, qua Tiền Đồn (127 m):** hai lính và hai Cáo Tuyết, vòng đèn 10,5 m phủ kín sân. Bom nho ru cặp lửa (cáo ngủ 12 s), nho cho cáo CC1 ở lối vào (dưa hấu dập đèn cổ nhưng nó vẫn đánh hơi), canh nhịp GE3.
  2. **Lối B, Khe Đèn (132 m):** người chơi đã đi lối này tay không nhiều lần: sát vách Nam, chỉ có ong OK1. Mang đèn bão thì đầu Nam tuyến tuần GE3 cách 8,5 m nằm trong vòng 10,5 m: bị thấy, tù và gọi cả tiền đồn. Phải dưa hấu dập đèn GE3 lúc nó tới đầu Nam (vòng co còn 3 m, đủ 6 s đi qua), hoặc đợi nó quay lên Bắc (cửa sổ 8 s mỗi chu kỳ 16 s), trong lúc vẫn phải đọc đạn ong.
- **Sai và sửa:** đi Khe Đèn như thói quen, thấy vòng đèn GE3 trên đất rộng hơn hẳn và chạm đường. Lùi về Mỏm Đông (vùng mở, ngoài leash).
- **Thay đổi map:** người giữ kho mở **Cổng Dốc Đông** (flag `peak_east_ramp_open`): Sườn Đông thành đường thứ hai lên tầng C.

### 9.8 PEA_07 (v3): kiện có mùi, hai giác quan

- **Kiện:** thịt hun khói, **có mùi** (luật ở Map Rừng 9.6: Sói, Lợn Lòi phát hiện xa gấp `PARCEL_01.smell_detection_factor`). **Khách:** NPC_PEAK_HUNTER Thợ săn. **Nhận sau PEA_06.**
- **Câu hỏi:** "Sói ngửi, lính nhìn. Tránh con này thì lọt vào con kia."
- **Hai lối (mục 6.2):**
  1. **Lối A, trục chính rồi Rừng Thông (338 m):** qua trại, ổ sói W1, W2 (ngửi từ 15 m: móc bụi phải vào sớm hơn), tê giác, ếch, rồi cặp WE1, WE2. Dài, nhiều sói, không lính nào trên đường.
  2. **Lối B, Dốc Đông (204 m):** ngắn. Lính GE5 tuần dọc dốc: tay không thì đứng chờ ở chân dốc cho nó quay lên là qua. Mang thịt thì sói WE5 ở đỉnh dốc ngửi thấy từ 15 m và chạy xuống: đang đứng chờ nhịp lính thì bị sói vồ từ sau; chạy khỏi sói thì lao vào vòng đèn lính.
- **Lời giải lối B:** xử lý một trong hai trước. Bơ trải ở đỉnh dốc rồi mới vào tầm sói; hoặc nho ru GE5 rồi chạy thẳng lên, dùng Dash né cú vồ và bỏ sói lại sau leash 18 m ở lán thợ săn (cách 30 m).
- **Sai và sửa:** chờ nhịp lính như mọi lần, sói tới. Hồi sinh ở trạm; lần sau nhìn icon mũi trên HUD và vệt mùi bay lên dốc.
- **Thay đổi map:** thợ săn cho mượn còi sói (trang trí cốt truyện): WE5 bỏ về Bãi Tuyết, Dốc Đông từ đó chỉ còn lính (flag `peak_wolf_e5_gone`).

### 9.9 PEA_08 (v3): kiện nặng và sợ ướt

- **Kiện:** tảng muối đá, **nặng** (Map Đồi Đá 9.6) và **sợ ướt** (Map Đầm Lầy 9.8). **Khách:** NPC_PEAK_ICE Người đục băng. **Nhận sau PEA_07.**
- **Câu hỏi:** "Không Dash, không lội. Còn lối nào?"
- **Ba lối (mục 6.2):**
  1. **Lối A, phiến băng (257 m):** qua mép đàn ếch FP (FP4 cách 4,2 m) dưới tầm ong OP2. Không Dash nên không lách nhanh được: chanh vào FP4 lan cả đàn bốn con (mù 4 s), cà chua Fear ong, đi 27 m băng mất 6 s. Hai quả, phải ném đúng thứ tự: ong trước, ếch sau, vì Blind ngắn hơn.
  2. **Lối B, lội Đông (253 m):** chỉ một ếch FP5. Tay không thì đây là lối dễ nhất; mang muối đá thì bị chặn.
  3. **Lối C, Đèo Tuyết (243 m):** hai tê giác bịt đèo 4 m. Dụ húc cần Dash nên không dùng được; mỗi tê giác một bí ngô vào hốc. Ngắn nhất, không có gì bắn tới, giá là hai bí ngô.
- **Sai và sửa:** tới mép lội như thói quen, viền đỏ. Quay lại lán thợ săn (vùng mở), biển chỉ ba hướng.
- **Thay đổi map:** người đục băng đục thêm lỗ, phiến băng nối thành đường 5 m (flag `peak_ice_road_open`): lối A từ đó cách đàn ếch 9 m, ngoài tầm.

### 9.10 PEA_09 (v3): kiện phát sáng và nặng

- **Kiện:** bình ắc quy cho cáp treo, **phát sáng** và **nặng**. **Khách:** NPC_PEAK_CABLE Người gác cáp treo. **Nhận sau PEA_08.** Giao xong mới nhận được PEA_05.
- **Câu hỏi:** "Bị thấy từ xa mà không chạy được." Bài tổng hợp của Sườn Đông: không lén được bằng khoảng cách, không thoát được bằng tốc độ, chỉ còn **khống chế trước**.
- **Hai lối (mục 6.2):**
  1. **Lối A, qua Tiền Đồn (173 m):** hai lính và hai Cáo Tuyết với vòng 10,5 m. Bom nho vào cặp lửa, nho cho cáo CC1, dưa hấu cho GE3; hoặc tách cặp bằng nho cho cáo và chanh cho lính. Rồi hai Goblin trộm dầu trên đường cáp: không Dash nên phải cà chua.
  2. **Lối B, Khe Đèn (178 m):** ong OK1 bắn người đi chậm trúng hai phát; GE3 thấy từ đầu Nam tuyến tuần. Cà chua Fear ong, dưa hấu dập đèn GE3, rồi hai Goblin.
- **Sai và sửa:** bị tù và gọi cả tiền đồn, không chạy thoát được. Hồi sinh ở trạm, giữ kiện. Lần sau khống chế từ ngoài vòng đèn (tầm ném 7–8 m, vòng 10,5 m: phải dập đèn con gần nhất trước rồi mới tiến).
- **Thay đổi map:** cáp treo chạy: lối tắt hai chiều Trạm Cáp Treo ↔ Chân Núi (flag `peak_cable_open`). Người gác cáp nhắn: "Kiện phủ bụi trên kệ bưu cục dưới thành, tới lúc mang lên rồi đó."

### 9.11 Mini Boss Cặp Sói Tuyết (v3, tùy chọn)

- **Ở đâu:** SW1, SW2, ổ trong Rừng Thông, cách mọi tuyến đơn hơn 20 m. Canh RES_M5_CHEST_POND (134;58) và MINE_IRON_02.
- **Balance:** `WOLF_SNOW_PEAK_01`. Lông trắng, to hơn Sói thường một chút, luôn nằm quay lưng vào nhau.
- **Mánh (một):** con này ngủ thì con kia hú, sau `WOLF_SNOW_PEAK_01.howl_wake_delay` con ngủ dậy ngay. Bơ, cà chua vẫn có tác dụng như Sói thường nhưng chúng đuổi theo cặp nên không mở được rương (Khóa 1 s) khi còn một con thức.
- **Một khóa, đi từ nho:** bom nho ru cả hai cùng lúc; hoặc nho một con và chanh con kia (sói mù không thấy bạn ngủ nên không hú, cùng luật `blind_cannot_alert_allies`). 4 s mù đủ chạy 5 m và mở rương.
- **Rương:** `chest_peak_grape_seed`, một lần.

### 9.12 Loài thêm: Cáo Tuyết và Cú Tuyết (30/11/2026)

Anh yêu cầu 30/11: nhiều loài hơn với cùng 44 quái, nhìn là biết dùng quả gì, có con phải dùng hai quả (Master 6.10). Bốn quái đổi vai, **anchor giữ nguyên**; năm bài lõi PEA_01–PEA_05 và Sân Gió không đổi.

| Instance | Loài | Thay cho | Ở đâu, đơn nào gặp | Dấu hiệu | Lời giải | Ném sai |
|---|---|---|---|---|---|---|
| CC1 | Cáo Tuyết | Lính GE4 | Lối vào Tiền Đồn Đông: lối A của PEA_06 và PEA_09 | Nằm, ngáp, mắt lim dim; đèn nhỏ đeo cổ vẽ vòng 7 m | Nho: ngủ 12 s | Dưa hấu dập đèn cổ nhưng vòng không thu lại; bình tàng hình vô dụng |
| CC2 | Cáo Tuyết | Lính GE2 | Cạnh lửa Tiền Đồn, cặp với lính GE1 | Như trên | Như trên; Bom nho ru cả cặp | Như trên |
| CT1, CT2 | Cú Tuyết | Ong OP1, OP3 | Cột đá quanh rương Ao Tuyết (tùy chọn) | Lông khô xù to gấp đôi thân; một mắt nhắm | **Dưa hấu làm ướt lông, rồi nho** trong 6 s nó đậu trên cọc: ngủ 8 s | Đang bay thì lách mọi quả ném thẳng |

- **Cáo Tuyết làm nho thành quả bắt buộc ở Tiền Đồn:** trước đây cả bốn lính đều giải được bằng dưa hấu dập đèn hoặc bình tàng hình. Cáo đánh hơi nên hai cách đó hỏng: người chơi phải nhìn ra con đang ngáp và dùng đúng quả của map.
- **Cáo có mũi:** kiện có mùi nhân tầm của nó lên 1,5 (10,5 m). Lối B của PEA_07 (Khe Đèn, Dốc Đông) cách CC1 14,1 m và CC2 13,4 m nên vẫn chỉ Sói WE5 ngửi thấy; test tính lại.
- **Cú Tuyết chỉ ở khu tùy chọn.** Em không đặt lên đơn chính: ong duy nhất nằm trên nhiều lối là OK1 ở Khe Đèn, đổi nó thì bài kiện phát sáng PEA_06 phải viết lại. Xem 14.2.
- **Hình học:** Cáo dùng tầm 7 m và leash 16 m của Lính; Cú dùng tầm 8 m, vùng 10 m của Ong. Test tính lại.
- **Chưa làm:** chưa mô phỏng; chưa quyết Cáo Tuyết có đánh thức lính đang ngủ không (hiện theo luật Sleep chung: có).

### 9.13 Quái khắc chế lẫn nhau (30/11/2026)

Anh yêu cầu 30/11: quái khắc chế lẫn nhau để người chơi tự tìm lời giải, có dấu hiệu để thử; rà lại vị trí quái. Luật: Master 6.12. Số: `MONSTER_INTERACT_01`. Mọi lời giải bằng quả đã duyệt vẫn đúng; các cặp dưới đây là **lời giải thêm, không tốn quả**.

Đỉnh Gió có **ba cặp**. Không dời con quái nào; thêm một giàn mồi và hai vật làm dấu hiệu.

| Cặp | Luật | Con gây ra → con hoặc vật chịu | Khoảng cách [số] | Giới hạn | Người chơi làm gì | Dấu hiệu tại chỗ | Chỉnh map |
|---|---|---|---:|---|---|---|---|
| T7 | 2 | Cáo Tuyết CC1 → xúc xích | Giàn tới CC1 14,1 m | > vòng đèn 7 m và ≤ `bait_throw_range` 7 m + `bait_smell_radius` 10 m | Lấy xúc xích ở giàn, ném sang bên, xa lối vào. Cáo bỏ chốt ra ăn `bait_eat_duration`; đang ăn thì vòng đèn tắt | Cáo ngủ nhưng mũi giật về phía giàn. Con chồn đạo cụ của PEA_01 tha đúng món này chạy ngang | Thêm giàn `RACK_SAUSAGE_OUTPOST` ở (102;108), ngay OBS_OUTPOST, một miếng |
| T10 | 3 | Sói WE5 ↔ Lính GE5 | 16,1 m tới đầu trên tuyến tuần (168;70) | ≤ leash Sói 18 m + vòng đèn Lính 7 m | Cho sói đuổi rồi chạy xuống dốc khi GE5 ở đầu trên. Sói bước vào vòng đèn: lính thổi tù và **vì sói**, đuổi sói; sói chạy về `wolf_flee_guard_duration`. Dốc trống cả hai | GE5 giật mình quay đèn mỗi khi sói hú; sói đi vòng theo mép vòng đèn, không bước vào | Không dời. Thêm bảng gỗ vẽ sói bị gạch chéo ở chân dốc (164;94) |
| T11 | 3 | Cú Tuyết CT1 → Ếch FP1 | 6,3 m | ≤ `MONSTER_INTERACT_01.owl_dive_radius` 8 m | Vào tầm FP1 từ bờ Nam cho nó bật nhảy. Cú bổ xuống bắt, hụt, đậu lại trên băng `OWL_PEAK_01.grounded_duration`: ném nho được ngay, không cần dưa hấu | Cú xoay đầu theo từng cú nhún của ếch | Không dời. Thêm lông cú rơi trên phiến băng của FP1 |

- **T10 biến bẫy thành lời giải:** PEA_07 lối B vốn là thế gọng kìm sói và lính. Người đã bị kẹp một lần sẽ thấy hai con này không cùng phe. Sau khi thợ săn cho mượn còi (flag `peak_wolf_e5_gone`) thì T10 hết, như bài gốc.
- **CT2 không có cặp:** CT2 cách ếch gần nhất 10,1 m, ngoài tầm bổ. Nó vẫn cần dưa hấu rồi nho. Em để vậy cho rương Ao Tuyết còn tốn ít nhất một cặp quả.
- **CC2 không ngửi thấy:** giàn cách CC2 hơn 20 m; mồi chỉ kéo CC1.
- **Rà vị trí:** Lợn Lòi H1 cách lính GU11 9,5 m và sói ổ W cách tê giác D1, D2 dưới 12 m, nhưng các cặp đó **không** có trong bảng Master 6.12 nên không tương tác. Nếu anh muốn thêm thì chỉ cần khai vào bảng, không phải dời.

**T12, chọc tổ ong lớn (anh thêm 30/11).** Lính không bị đốt vì khói đèn lồng xua ong: em chặn vậy để bài lẻn qua vòng đèn của Đỉnh Gió không bị một quả ném vào tổ O1 giải hết (O1 cách bốn lính GU08–GU11 từ 12 đến 16 m).

| Tổ | Dùng được với |
|---|---|
| O1 | Lợn Lòi H1 21 m |
| OK1 | Cáo Tuyết CC2 18 m, CC1 22 m |
| OP2 | Bốn ếch FP1–FP4 ở Ao Tuyết: ếch ăn 6 s |

## 10. Điểm tài nguyên cố định

| ID | Tọa độ | Loại | Vật phẩm | Mở | Lý do đặt |
|---|---|---|---|---|---|
| VINE_GRAPE_01 | (8;85) | Hái | Nho tím (số lượng xem 14) | Sau PEA_01 | Giàn nho sau bếp: quà của đầu bếp, gần lối gánh nước, cách GU02 20,6 m |
| MINE_IRON_01 | (95;45) | Mỏ | 2 quặng sắt (Balance 17) | Từ PEA_04 | Hốc quặng cuối chặng 2, nhánh phụ 11,4 m nhìn thấy từ ván ếch; không quái trong 15 m: phần thưởng cho người rẽ ngang |
| CHEST_PEAK_01 | (88;110) | Rương thường | Bảng rương thường (xem 14) | Từ đầu | **Nhánh phụ thấy từ spawn**: lối mỏm Đông 36,8 m; không quái. Phần thưởng nhẹ đầu tiên, dạy "rẽ ngang có quà" |
| RES_M5_CHEST_OUTPOST (v2) | (134;104) | Rương thường | `chest_peak_outpost` | Từ đầu | Sau lính tuần GE3 (9.6) |
| MINE_IRON_02, VINE_GRAPE_02 (v2) | (136;44), (134;34) | Mỏ, hái | 2 quặng sắt; nho `wild_pick_yield` | Từ PEA_03 | Rừng Thông Sói (9.6) |
| RES_M5_CHEST_POND (v2) | (134;58) (v3; v2 ở (124;9)) | Rương quý, một lần | `chest_peak_grape_seed` (3 hạt nho) | Từ PEA_03 | v3: sau Cặp Sói Tuyết (9.11). Chỗ cũ giữa ba tổ ong ở Ao Tuyết để lại một rương thường |
| CHEST_PEAK_02 | (51;15) | Rương thường | như trên | Từ PEA_05 | Đầu gờ Sân Gió, cách GU08 11,4 m: thưởng cho người chọn đường lén |

Hồi theo `resource_respawn_play_time` 300 s; rương thường `chest_respawn` = true.

## 11. Khách cho đơn bảng

**Đơn bảng buộc qua một đoạn quen (Master 12.10, anh chốt 29/11).** Trong lúc player mang đơn bảng gửi một khách, cổng do chính khách đó mở sẽ đóng; giao hoặc hủy thì mở lại. Gold `board_gold_ratio` → 170, XP 60. Gấp = 2 × chạy thuần tuyến dẫn + 60 s.

| Khách | Cổng đóng khi mang đơn | Tuyến dẫn | Quái chắc chắn gặp | Dài | Thời gian Gấp |
|---|---|---|---|---:|---:|
| COOK | GATE_KITCHEN | PATH_ENTRY + PATH_PEA01_DETOUR | GU01, GU02 (khe vòng đèn) | 57,0 m | 2 × 10 + 60 = 80 s |
| WATCH | GATE_TOWER | PATH_ENTRY + PATH_PEA02 | GU03, GU04 | 68,6 m | 2 × 12 + 60 = 84 s |
| QM | Không có cổng | PATH_PEA03_BACK (qua cổng bếp của COOK, vẫn mở) | GU05 | 124,8 m | 2 × 23 + 60 = 106 s |
| LAMP | Không có cổng | Tuyến PEA_04 | GU05, W1, W2, D1, F1–F3, H1 | 321,7 m | 2 × 58 + 60 = 176 s |
| KEEPER | Không có cổng | Tuyến PEA_05 | Như LAMP, thêm GU08, GU09, O1 | 376,4 m | 2 × 68 + 60 = 196 s |

LAMP và KEEPER chỉ vào pool sau PEA_05 (bảng khó post-game). SUPPLY_GATE và SUMMIT_GATE là cổng tiến lên, không phải lối tắt, nên không đóng.

## 11.1 Art direction (cho họa sĩ)

Viết cho họa sĩ concept và môi trường. Nhãn A (30/11/2026): đề xuất, chưa có concept art để kiểm. Phong cách chung ở Master 14.1 (low poly cel shading). Mỗi map có **một thời điểm trong ngày cố định**, không có chu kỳ ngày đêm. Màu hiệu ứng trạng thái (Fear, Slow, Stun, Ướt, Sleep) giống nhau ở mọi map, nên nền map không dùng các tông đó ở độ bão hòa cao.

**Vibe một câu:** Leo một ngọn núi tuyết lúc chạng vạng để giao kiện hàng cuối cùng: lạnh, vắng, im, và ở trên cùng có một ngọn đèn đang chờ được thắp.

**Ba hình ảnh phải có trong concept:**

1. Nhìn từ chân dốc lên: bốn tầng núi phủ tuyết xanh lạnh, các vòng đèn lồng cam của lính gác chấm thành hàng, và trên đỉnh là ngọn hải đăng tối đen in lên trời.
2. Một lính gác cầm đèn lồng đứng trong vòng sáng cam tròn trên tuyết, hơi thở thành khói, tuyết rơi xiên qua vòng sáng. Ngoài vòng sáng là bóng xanh nơi người chơi nấp.
3. Khoảnh khắc kết: hải đăng bật sáng, một dải sáng vàng ấm quét qua cả ngọn núi xanh lạnh. Đây là lần duy nhất map có ánh sáng ấm lớn.

**Bảng màu (tỉ lệ diện tích trên màn hình):**

| Vai | Màu | Mã gợi ý | Tỉ lệ |
|---|---|---|---|
| Nền chính | Tuyết xanh lạnh (không phải trắng tinh) | #B9CCE0 | 50% |
| Nền phụ | Xanh chàm của đá và bóng | #2E3F5C | 25% |
| Trời | Chàm ngả tím, vệt cam mỏng ở chân trời | #3B3A6B | 15% |
| Điểm nhấn | Cam đèn lồng, lửa bếp trại | #FF9A3C | 10% |

**Ánh sáng và thời điểm:** Chạng vạng, mặt trời vừa lặn. Ánh trời xanh lạnh và yếu; mọi ánh sáng ấm đều do người thắp: đèn lồng, bếp trại, cửa sổ. Tuyết rơi nhẹ, gió thổi cờ và bụi tuyết theo một hướng.

**Chất liệu và hình khối:** Hình khối nhọn và vươn cao: mỏm đá, thông phủ tuyết, tháp canh, hải đăng. Tuyết phủ làm mềm mọi cạnh ở tầm thấp. Gỗ thông sẫm, đá chàm, vải cờ đỏ sẫm, băng trong ở Ao Tuyết. Dấu chân người chơi in trên tuyết rồi mờ dần (chỉ là hình ảnh, quái không lần theo).

**Khác các map kia ở đâu:** Map duy nhất lạnh vì thời tiết và là map duy nhất dùng ánh sáng nhân tạo làm ngôn ngữ chính. Đầm Lầy cũng tối nhưng sáng bằng sinh vật, màu xanh lân tinh; Đỉnh Gió sáng bằng lửa, màu cam. Đồng Cỏ là ấm áp cho không; ở đây hơi ấm là thứ phải đi tới.

**Không vẽ (để khỏi trùng map khác):** Tuyết trắng sáng ban ngày (vòng đèn sẽ chìm), cây lá xanh tươi, nước chảy, ánh lân tinh.

**Ràng buộc đọc gameplay:** Vòng đèn lồng cam là vùng nhìn của lính nên phải là thứ sáng và bão hòa nhất màn hình; không đặt nguồn sáng cam trang trí nào khác có hình tròn trên mặt đất. Kiện phát sáng dùng cùng tông cam với đèn lồng để người chơi hiểu ngay "mình cũng đang là một ngọn đèn". Lính ngủ thì đèn hạ xuống và vòng sáng thu nhỏ.

## 12. Cờ lưu

| Flag | Ban đầu | Khi đổi |
|---|---|---|
| delivery_PEA_0x_completed, reward_PEA_0x_claimed | false | Commit giao (cùng transaction) |
| station_peak_discovered | false | Lần đầu vào map |
| peak_horn_demo_seen | false | Chồn diễn xong ở OBS_CAMP |
| peak_kitchen_gate_open | false | Giao PEA_01 |
| peak_vine_unlocked | false | Giao PEA_01 |
| peak_tower_gate_open | false | Giao PEA_02 |
| peak_supply_gate_open | false | Giao PEA_03 |
| peak_fence_PEA04_broken | false | Cú lao hợp lệ chạm rào |
| peak_summit_gate_open | false | Giao PEA_04 |
| peak_lighthouse_lit_pending / peak_lighthouse_lit | false | Commit PEA_05 / hoạt cảnh xong hoặc load phục hồi |
| postgame_board_unlocked | false | Commit PEA_05, một lần |
| board_gate_closed_<khách> | false | Runtime, không ghi save (Master 12.10) |
| chest_M5_pond_opened | false | Mở xong, không hồi |
| peak_east_ramp_open | false | Giao PEA_06 |
| peak_wolf_e5_gone | false | Giao PEA_07 |
| peak_ice_road_open | false | Giao PEA_08 |
| peak_cable_open | false | Giao PEA_09 |
| boss_peak_locks | 0 | Runtime trong lần vào map: bitmask ba khóa (cặp lò lửa, cặp gờ, Đội Trưởng). Rời map thì về 0 nếu chưa giao PEA_05 |
| boss_peak_cleared | false | Đội Trưởng ngủ và người chơi chạm bậc hải đăng; ghi save |

Load: đọc cờ trước khi bật collision/nav/marker (giữ Đồng Cỏ 13). Thoát app: mở lại ở SPAWN_FROM_HILLS (R8).

## 13. Ca nghiệm thu

1. Spawn và trạm: không quái trong 12 m; đứng yên 10 s ở spawn không bị phát hiện.
2. Vòng đèn vẽ đúng 7 m và co còn 4,2 m khi uống bình tàng hình; phần sau lều/đá có bóng, đứng trong bóng không bị phát hiện.
3. PEA_01: đi khe 4,4 m không bị phát hiện, chỉ joystick. Chồn diễn đúng một lần.
4. Bị phát hiện ở bất kỳ tuyến lén nào, quay đầu ngay khi thấy !: không mất máu (đo 10 lần mỗi cụm).
5. Ném quả khống chế trúng lính trong 1,2 s thổi: không lính nào khác hiện !.
6. PEA_02: ru riêng GU04 rồi đi tim lối: GU03 tới đánh thức và phát hiện player ≥ 8/10 lần. Ru cả hai: qua được ≥ 9/10.
7. PEA_02: cửa sổ đổi ca đo được ≥ 7 s; đi áp vách qua được không đồ.
8. PEA_03: đường vòng sau lưng qua được không đồ ≥ 8/10 lần với tester đã xong PEA_01–02; bình tàng hình đi đường giữa xong trong 15 s.
9. Ru GU07 ở giữa tuyến: không ai đánh thức; ru ở đầu tuyến: GU05 hoặc GU06 tới.
10. PEA_04: mỗi chặng có lời giải không đồ; Sói mất dấu sau móc bụi; bí ngô từ bãi đứng đưa D1 vào hốc; một chanh lan cả 3 ếch; rào đổ một lần và giữ trạng thái.
11. Không quái nào đuổi qua vách sang chặng khác; khách và điểm Portal ở mục 5 không nằm trong leash (đo bằng debug overlay).
12. Lối tắt: không cổng nào cho đi tới khách của đơn sau mà bỏ qua thử thách chính (đi thử từ mọi cổng đã mở).
13. PEA_05: chạy thuần tuyến dẫn 65–75 s; hoàn thành trọn chuyến 5–8 phút với tester mới (cần playtest).
14. Hoạt cảnh hải đăng: quit giữa chừng, load lại thì đèn sáng, không cấp lại thưởng.
15. 30/60 FPS cho cùng lịch tuần, cùng cửa sổ thời gian.
16. (v2) Lần vào đầu tiên cả 33 quái có mặt; PEA_01 đi khe 4,4 m không bị GU07 hay lính nào khác phát hiện.
17. (v2) Mang đơn bảng gửi COOK: GATE_KITCHEN đóng, marker dẫn qua khe vòng đèn; giao hoặc hủy thì mở lại.
18. (v2) Tiền Đồn Đông: tù và ở đây không gọi lính trại chính và ngược lại; mở rương xong trong cửa sổ GE3 đi xa.
19. (v2) Rừng Thông Sói: nút Action ở mỏ không bật khi còn Sói đang đuổi. Ao Tuyết: một chanh lan đủ bốn ếch.
20. (v3) Đi hết từng đoạn ở bảng 6.1: đoạn "Mở" không quái nào bật "!", đoạn có nút bật đúng quái đã khai.
21. (v3) Kiện phát sáng: vòng đèn mọi lính vẽ 10,5 m, bóng sau lều không che. Đi Khe Đèn tay không qua được không bị GE3 thấy 10/10 lần; mang đèn bão thì bị thấy khi GE3 ở đầu Nam.
22. (v3) Dưa hấu trúng lính: đèn tắt đúng `lantern_out_duration`, vòng trên đất co về 3 m rồi nở lại.
23. (v3) PEA_07 lối B: tay không WE5 không phản ứng; mang thịt thì WE5 bật "!" khi người chơi ở chân đoạn dốc cuối.
24. (v3) PEA_08: lối B bị chặn khi mang muối đá; lối C qua được bằng hai bí ngô không mất tim ≥ 8/10 lần.
25. (v3) Đội Trưởng: nho khi đèn sáng bị gạt; lính ngủ trong vòng đèn bị quát dậy trong `shout_wake_delay`. Dưa rồi bom nho ru được cặp gờ ≥ 9/10 lần.
26. (v3) Khóa 3: dưa rồi nho (bỏ chanh) hụt ≥ 9/10 lần vì đèn đã châm lại; dưa, chanh, nho thành công ≥ 9/10 lần.
27. (v3) Hết sạch quả vẫn xong Boss nhờ luống quả ở gờ Nam; khóa đã mở giữ qua một lần thua.
28. (v3) Cặp Sói Tuyết: nho một con thì con kia hú, con ngủ dậy trong `howl_wake_delay`; bom nho, hoặc nho và chanh, mở được rương.
29. (v3) Cổng Dốc Đông đóng trước PEA_06: không lên được tầng C từ phía Đông trước khi giao PEA_03 và PEA_04.
30. (30/11, loài thêm) Tiền Đồn: dưa hấu vào CC1 tắt đèn cổ nhưng nó vẫn phát hiện ở 7 m; bình tàng hình đi qua vẫn bị phát hiện; nho làm nó ngủ 12 s.
31. (30/11, loài thêm) Ao Tuyết: nho ném thẳng vào Cú Tuyết đang bay bị lách; dưa hấu làm nó đáp xuống cọc 6 s, nho lúc đó làm nó ngủ 8 s.
32. (30/11, khắc chế) Xúc xích ném rơi trong 10 m của CC1: cáo ra ăn 6 s, vòng đèn tắt trong lúc ăn.
33. (30/11, khắc chế) WE5 đang đuổi mà vào vòng đèn GE5: GE5 thổi tù và và đuổi sói, không đuổi người chơi.
34. (30/11, khắc chế) FP1 bật nhảy trong 8 m của CT1: cú bổ xuống và đậu trên băng 6 s; nho làm nó ngủ.


## 14. Tham số cần thêm vào Balance/Master và câu hỏi mở

> **Trạng thái 26/11 (v2.1):** mọi tham số và luật đề xuất dưới đây đã được gộp vào Balance v2.1 (mục 2, 4, 11.1 `INTERACT_01`) và Master v2. Số trong Balance thắng nếu khác bảng này.

**Cần chốt (luật, đề xuất A):**
1. **Hành vi lính được gọi:** chạy `chase_speed` tới vị trí lính thổi; thấy player (7 m, LOS) thì đuổi; không thấy thì `search_duration` 2 s → `look_around_before_return` 1 s → về chỗ ở `patrol_speed`. Được đi tới điểm thổi dù vượt leash (≤ 20 m) cho lần chạy này. Lính đã báo động không thổi tù và lần nữa (không lan dây chuyền, cùng tinh thần `immune_eating_alarm_radius`). World chỉ ghi "chuyển sang báo động".
2. **Tâm leash của lính tuần** = trung điểm đoạn tuần. Master 6.1.1 chỉ định nghĩa cho quái đứng.
3. **Người đánh thức đi ở `patrol_speed`** tới cách người ngủ 1 m rồi chạm `ally_wake_action_duration` 1 s.
4. **Blind ngắt việc đánh thức:** lính đang Blind không nhìn thấy bạn ngủ nên không đi đánh thức; đang đi thì dừng. Cần để lời giải "Blind con thức" của World 5.4 (PEA_02) đúng.
5. **Hiệu ứng nào hủy tù và:** đề xuất Fear, Stun, Blind, Sleep, té (bí ngô, C01) hủy; Slow **không** hủy vì Slow không ngăn hành động (Master 5.1.4). World chỉ ghi "khống chế".

**Cần số (Balance):**
6. `wild_pick_yield.grape` = 2 nho/lần hái. Lý do: bằng sản lượng/hạt ở farm (Balance 13), không làm farm vô nghĩa.
7. `chest_common_pool` (chưa có ở Balance): đề xuất ban đầu có vàng; **đã sửa** theo luật K rương không cho vàng: `INTERACT_01.chest_common_pool` = 1 bình máu + 2 nho.
8. Thời lượng hoạt cảnh hải đăng: tạm dùng 3 s như `bridge_repair_sequence`; đề xuất key riêng `lighthouse_light_sequence`.

**Câu hỏi mở cần playtest:**
- Leash 16 m của Lính lớn gấp đôi vòng 7 m: khách phải cách lính ≥ 16 m nên trại khá thưa. Nếu greybox thấy trại trống, cách nén bố cục là giảm `home_leash_radius` (và `give_up_player_distance` 14 m cùng lúc để giữ thứ tự leash > give_up); cần anh quyết.
- PEA_05 có thể quá dài với người chơi chậm; nếu playtest > 8 phút, cân nhắc trạm giữa map ở sân xưởng sau khi giao PEA_04 (Master 3.7.3 đã để ngỏ "trạm sau thử thách đã giải").
- Chặng Sói: lead ≥ 4 m sau Dash né cú vồ dựa trên sim của Map Rừng; đo lại với ổ sát đường ở đây.
- Bom nho trúng giữa cặp cách 6,5 m: cả hai trong bán kính 3 m chỉ khi nổ gần trung điểm (mỗi con cách 3,25 m, vượt 3 m nhẹ). Nếu muốn bom chắc chắn ru cả cặp, dời GU03 tới (65,5;86) (cách 5 m).
- Lời giải "Chanh/Fear GU01 rồi đi đường lát" ở PEA_01 phụ thuộc đường lát dài ≤ 12 m trong vòng đèn; đo lại khi dựng vách Nam.

**Ghi chú v2 (30/11/2026):**
- Rương mới cần Balance: `chest_peak_outpost` (4 nho + 1 bình tàng hình), `chest_peak_grape_seed` (3 hạt nho, một lần). Đã thêm vào `INTERACT_01`.
- Tiền Đồn Đông vào được trước khi PEA_01 dạy tù và. Chấp nhận có chủ đích như trại 7 Goblin ở Đồng Cỏ: màn chồn diễn ở OBS_CAMP nằm ngay trên đường tới lối mỏm Đông nên người chơi thường đã xem; quay đầu khi thấy ! vẫn không mất máu (3.1).
- PEA_01 cách vòng đèn GU07 chỉ +1,0 m khi GU07 ở đầu Tây tuyến tuần. Nếu greybox thấy bị bắt oan, rút đầu Tây tuyến GU07 từ X 40 về X 42.

### 14.1 Lớp v3: các chỗ em tự quyết (30/11/2026) và việc còn mở

Anh giao tự quyết ngày 30/11. Mỗi dòng dưới là một lựa chọn anh có thể đảo.

| # | Em chọn | Lý do | Đảo thì sửa |
|---|---|---|---|
| Q1 | Khung 220 × 120 (khung đề xuất ghi 220 × 140) | Cửa Đồi Đá nằm đúng mép Nam Z 120; thêm 20 m phía Nam sẽ phải dời cửa và spawn đã kiểm | Mục 3 |
| Q2 | Bốn đơn mới nằm giữa PEA_04 và PEA_05; ID là PEA_06–09 (khung xếp đơn phát sáng trước PEA_04) | PEA_05 "chuyến hàng cuối cùng" phải là đơn cuối; giữ ID cũ để không vỡ tham chiếu | 6.2, 9.7–9.10, World 4 |
| Q3 | Kiện phát sáng: vòng đèn × 1,5 **và** bóng đèn không còn che | Chỉ nới vòng thì đứng sau lều vẫn qua được như cũ | 9.7, Balance 4.7 |
| Q4 | Lính bị Ướt thì đèn tắt 6 s, vòng co còn 3 m | Cho dưa hấu một việc ở Đỉnh Gió (khung đã nêu); 6 s bằng thời gian Ướt | Balance 4.4 |
| Q5 | Rút tuyến tuần GE3 về Z 96↔108 | Để Khe Đèn là lối tối thật khi tay không và lộ khi mang đèn | 8.1, 6.1 |
| Q6 | Dốc Đông nối tầng A lên tầng C, khóa bằng cổng tới PEA_06 | Sườn Đông thành vòng thứ hai của map; khóa để không bỏ qua PEA_03, PEA_04 | 6.1, 9.7 |
| Q7 | PEA_05 có lối B vòng Đông | Chuyến cuối có một lựa chọn thật, không chỉ lặp trục cũ | 6.2 |
| Q8 | Boss ba khóa theo ba nhóm (cặp ngoài, cặp trong, Đội Trưởng), khóa giữ tới khi rời map | Ngủ chỉ 8 s: không thể bắt người chơi xử lý năm lính trong một lần ngủ | 9.5, Balance 4.12 |
| Q9 | Khóa 3 đòi dưa → chanh → nho | Anh yêu cầu kết hợp quả; đây là chuỗi ba quả duy nhất trong game | 9.5 |
| Q10 | Cặp gờ GU10, GU11 lấp khe gờ Nam của v2 | Boss phải là nút bắt buộc; khe cũ cho đi vòng qua | 8.1, 9.5 |
| Q11 | Rương hạt nho dời từ Ao Tuyết về ổ Sói Tuyết | Ao Tuyết thành chỗ của PEA_08; mini Boss cần thứ để canh | 9.11, 10 |
| Q12 | PEA_02 và PEA_04 vẫn một tuyến | PEA_02 đã có hai lời giải trên cùng lối; PEA_04 là bài ôn theo thứ tự | 6.2 |

**Việc còn mở:**
- Bảng 6.2 tính quái gặp từ **anchor**; lính tuần thật sự quét rộng hơn. Lối Khe Đèn đã tính riêng với hai đầu tuyến tuần GE3; các đoạn khác gần lính tuần (E_DOC_DONG với GE5) cần mô phỏng nhịp như mục 8.3.
- Bóng đèn không che khi mang kiện phát sáng là luật mới về LOS: cần anh duyệt câu chữ ở Master 12.12.
- Khóa 3 phụ thuộc thời gian đổi quả thật trên máy; `relight_duration` 1,0 s là đoán, cần đo.
- Trục chính PEA_05 dài 376 m cộng Boss: nếu playtest quá 10 phút, đặt trạm phụ ở sân xưởng (câu hỏi mở cũ) hoặc cho cáp treo nối lên Mỏ Sắt.
- Thưởng PEA_06–09 và đơn bảng cho bốn khách mới: sau bước cân lại 37 đơn.

### 14.2 Ghi chú loài thêm (30/11/2026)

| Em tự quyết | Vì sao | Nếu anh muốn khác |
|---|---|---|
| Cáo Tuyết dùng tầm và leash của Lính, không phải của Sói như em báo lúc đầu | Thay vai tại chỗ ở Tiền Đồn mà không phải kiểm lại hình học; đèn cổ cho cùng một cách đọc vòng | Dùng tầm Sói 10 m thì Khe Đèn và OBS_OUTPOST phải dời |
| Chỉ đổi lính của Tiền Đồn Đông, không đổi lính trại chính | Trại chính là bài khe vòng đèn và tù và của PEA_01–PEA_03 | Muốn cáo ở trại chính thì phải viết lại ba bài đó |
| Cú Tuyết chỉ ở Ao Tuyết (tùy chọn), chưa "dạy trước Đội Trưởng Đèn" như em nói | Không có chỗ trên đơn chính mà không phá bài đã kiểm | Đổi ong O1 ở bậc hải đăng thành Cú Tuyết: Boss xong mới gặp, hoặc đổi OK1 và viết lại PEA_06 |
