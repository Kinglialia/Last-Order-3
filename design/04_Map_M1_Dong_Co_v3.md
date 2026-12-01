# CHUYẾN HÀNG CUỐI CÙNG — MAP M1 ĐỒNG CỎ v3

**MAP_MEADOW_01 · Spec v3 · 29/11/2026.** Viết lại sâu từ `04_Map_M1_Dong_Co_v2.md` (bản v2 lưu ở `_archive/v2_truoc_Dong_Co_v3/`). Phương án "Làm lại sâu" đã được anh duyệt ngày 29/11.

**Vì sao làm lại (kết luận review 29/11):** bản v2 cả map chỉ có 5 quái, mỗi đơn một encounter, tuyến chạy thuần 11–19 s, cú ném đầu tiên phải chờ tới đơn thứ ba, mỗi bài học chỉ hỏi một lần, và cấm khám phá trong suốt chuỗi đầu.

**Thay đổi chính so với v2:**

| # | v2 | v3 | Lý do |
|---|---|---|---|
| V1 | Khung 100 × 80 m | **160 × 120 m**, ba vùng có chủ đề: Đồng Bắc (Goblin), Bờ Suối Cối Xay (Ong), Trang trại Đông (Lợn Lòi) | Đủ chỗ cho tuyến 120–180 m và các khu tùy chọn |
| V2 | D01 trong thành, không combat; D02–D05 ở Đồng Cỏ | **Sáu đơn D01–D06 đều ở Đồng Cỏ.** D01 ra map ngay, cầm sẵn 3 cà chua | Cú ném đầu tiên trong khoảng 2 phút đầu |
| V3 | 5 quái, bật dần theo đơn | **20 quái (8 Goblin, 7 Ong, 5 Lợn Lòi; bản 29/11 là 30, anh giảm ngày 30/11 vì là map mở đầu), có mặt từ lần vào đầu tiên**, đi theo nhóm và có lý do đứng ở đó | Anh yêu cầu thêm quái ("lèo tèo quá"); vùng được khóa bằng địa hình thay vì bật quái |
| V4 | Mỗi bài học hỏi một lần | Nhịp giới thiệu (D01–D02) → phát triển (D03–D04) → xoắn (D05) → tổng kết (D06); mỗi đơn 2–3 nhịp | Bài học được hỏi lại ở dạng khó hơn |
| V5 | Không thu thập, không nhánh phụ trong D02–D05 | **Khám phá từ D01:** cà chua dại, rương sau đường vòng, lối tắt tự mở | Thưởng cho người lệch tuyến |
| V6 | Farm và Lv5 ở D05 | **Dời sang D06**; bảng XP và thưởng tính lại (Balance mục 8, 12) | Thêm một đơn vào chuỗi |
| V7 | Cửa Đồi Đá ở (100;50) | **EXIT_HILLS_E (160;56)**; EXIT_FOREST_W giữ (0;56); EXIT_TOWN_N (80;0) | Khung map rộng ra |

**Không thêm luật mới.** Mọi hành vi quái theo Master 6.1–6.3 và Balance mục 2–3. Quái Đồng Cỏ phát hiện độc lập từng con; báo động cả nhóm là luật riêng của Lính gác ở Đỉnh Gió, không mượn về đây. "Ngồi ăn", "canh sọt rau" chỉ là tư thế nghỉ, không đổi tầm phát hiện.

Trong file này, "Master" là `01_GDD_Master_v2.md`, "Balance" là `02_Balance_Master_v2.md`, "World" là `03_World_v2.md`.

## 1. Trạng thái và nguồn tham chiếu

- Flow đơn hàng theo Master mục 12. Khung sáu đơn (nhận, kiện, khách, câu hỏi, thưởng, thay đổi map) ở **Master 12.8**; nhịp encounter, tuyến, lời giải và cách sai/sửa ở **mục 10 của file này**.
- Số liệu quái và player: Balance, tham chiếu theo ID (`GOBLIN_MEADOW_01`, `BEE_GUARD_MEADOW_01`, `BOAR_MEADOW_01`, `PLAYER_01`, `DELIVERY_01`).
- Mọi tọa độ, kích thước, kiện và vai trò khách trong file này là **đề xuất P để duyệt**. Khoảng cách ghi kèm đã được tính lại bằng script (`tests/test_maps.py` đọc tọa độ từ chính file này). Chưa greybox, chưa playtest.

## 2. Vai trò, phạm vi và vòng chơi

Map ngoài thành đầu tiên và là map duy nhất nối thẳng với thành. Chứa cả sáu đơn đầu D01–D06.

**Vòng một đơn:** nhận kiện ở CITY_DISPATCH_01 → cổng Nam → Gò Quan Sát → vượt 2–3 nhịp → giao khách → lối về không gặp lại quái → thành.

**Phạm vi:**
- Bốn loài: Goblin, Ong gác, Lợn Lòi và Sóc Trộm Hạt (thêm 30/11, một con ở Trại Goblin, mục 9.5). 20 instance: 15 trên tuyến bắt buộc (lần lượt 1 / 2 / 3 / 1 / 3 / 5 con cho D01–D06), 5 ở ba khu tùy chọn (anh chốt 30/11: map mở đầu chỉ 15–20 quái).
- Sáu khách, một cổng đá, hai lối đá đôi, một cầu ván và một cầu gỗ có ong, một cầu gãy được sửa, một bờ đê, sáu rào yếu.
- Cà chua là nông phẩm duy nhất. Không đưa combo, bơ, điện, ớt vào map này.
- Hai cửa sang Rừng và Đồi Đá, đóng tới Lv5 (D06 đảm bảo Lv5).

**Mục tiêu học theo đơn:** ném cà chua tạo Fear (D01) → dụ đòn và Dash khi một quả không đủ (D02) → đọc nhịp đạn (D03) → dẫn cú lao vào rào (D04) → chọn đúng mục tiêu dưới sức ép (D05) → tự lên kế hoạch ba đoạn (D06). Giao hàng không bao giờ đòi giết quái.

**Mật độ theo đơn:** D01–D02 chỉ 1–2 quái trên tuyến bắt buộc, vì Goblin nhanh hơn player kể cả khi spam Dash (Balance mục 1) và player mới có 3 tim. Mật độ tăng mạnh từ D03. Ba khu tùy chọn đều nhỏ hơn hoặc bằng bài đã học: trại 3 Goblin, bãi 1 Lợn Lòi, vườn 1 Ong.

### 2.1 Nhịp khám phá và định hướng

- **Gò Quan Sát** (80;20) cách cổng 16,5 m: dốc thoải cao khoảng 2 m, không bậc. Từ đây thấy cả ba vùng qua ba mốc: khói và cờ trại Goblin (Tây Bắc, cách 18 m), cánh cối xay (Nam), mái chuồng đỏ (Đông). Quái gần nhất cách 18,2 m, ngoài mọi tầm phát hiện.
- Địa hình lớn không đổi giữa các đơn. Quái đứng sẵn từ lần vào đầu, người chơi thấy trước thứ mình sẽ gặp ở đơn sau.
- Mỗi đơn có một điểm quan sát trước từng nhịp (mục 9.3), ngoài tầm phát hiện của mọi quái.
- Được lệch tuyến từ D01. Phần thưởng lệch tuyến ở mục 10.1. Chỉ khách của đơn đang nhận mới nhận kiện.

### 2.2 Lối về và trạng thái lâu dài

- Mỗi khách mở một lối về khi giao xong (mục 8.4). **Toàn bộ lối về nằm ngoài tầm phát hiện của mọi quái** (biên nhỏ nhất +1,4 m, mục 9.1).
- Lối về tạo vòng với lượt đi, không bắt giải lại encounter. Vì khách nằm xa cổng, lối về của D01 và D04 dài ngang lượt đi (127 m và 137 m); chúng an toàn chứ không ngắn. Lối về D02, D03, D05, D06 ngắn hơn lượt đi.
- Cổng, cầu, rào đã đổi trạng thái thì lưu vĩnh viễn, không tự đóng lại. Ngoại lệ duy nhất: cổng sân của khách đóng tạm trong lúc player mang đơn bảng gửi chính khách đó (10.2, Master 12.10).
- Lối đã mở chỉ nối tới đất cũ; thử thách và đích của đơn sau nằm trên nhánh mới. Đã kiểm từng lối ở mục 8.4.
- Không dùng Portal thay thiết kế lối về.

## 3. Hệ tọa độ, kích thước và mặt đất

| Thành phần | Đặc tả | Trạng thái |
|---|---|---|
| Khung map | X = 0..160 m; Z = 0..120 m | P |
| Gốc | Góc Tây Bắc (0; 0) | P |
| Trục | +X Đông; +Z Nam; Y cao độ; 1 unit = 1 m | Theo spec dựng |
| Đường thường | Rộng 5–6 m, baseline 5,5 m | B/P |
| Cầu, bờ đê | Mặt đi rộng 3 m | P |
| Bãi né quanh quái đuổi | Trống 14–16 m | P |
| Mặt đi | Y = 0; riêng Gò Quan Sát là dốc thoải, không bậc | P |
| Mặt nước | Y = −0,3 m; không đi, không Dash qua nước | P |
| Khối chặn | Tường đá vườn, hàng cọc trại, vách chuồng, bờ cao, bụi đặc; collision bao đúng khối thấy được | P |

Tọa độ ghi (X; Z). Actor đứng Y = 0; ong dùng `hover_height`. Không dựng tường vô hình. Mọi cổng, lối đá, rào dưới đây chỉ có nghĩa khi hai đầu gắn vào khối chặn thật; greybox phải kiểm chặn trước khi dựng chi tiết.

**Ba vùng:**

| Vùng | Phạm vi | Chủ đề | Mốc nhìn từ xa |
|---|---|---|---|
| Đồng Bắc | X 0–72, Z 0–66 | Ruộng rau bị Goblin phá | Khói và cờ trại |
| Bờ Suối Cối Xay | X 0–104, Z 66–120 | Suối, cầu, tổ ong | Cánh cối xay |
| Trang trại Đông | X 104–160, Z 0–120, và dải X 72–104 phía Bắc suối | Chuồng trại, lợn lòi | Mái chuồng đỏ |

## 4. Cửa map và spawn

| ID | Tọa độ | Tới đâu | Quy tắc |
|---|---|---|---|
| EXIT_TOWN_N | (80; 0) | Cổng Nam thị trấn | Hoạt động ngay |
| SPAWN_FROM_TOWN | (80; 3,5) | Spawn khi từ thành sang | Hướng +Z; quái gần nhất GC1 cách 26,5 m |
| EXIT_FOREST_W | (0; 56) | Map Rừng, ENTRY_FROM_MEADOW | Đóng tới Lv5 |
| EXIT_HILLS_E | (160; 56) | Map Đồi Đá, ENTRY_FROM_MEADOW | Đóng tới Lv5 |

Mỗi map là một scene. Chạm trigger hợp lệ → lưu → chuyển scene → spawn ở đầu nối. Quái không sang scene khác. Điểm tới trong thành: City local (0; 46), hướng −Z. Cổng là chuyển map, không phải Portal (Master 3.7.1).

Hai cửa Rừng và Đồi Đá có vật chặn và người gác cổng, thấy được từ D01 (khách N01 đứng cách cửa Rừng 10 m; lối về D04 đi ngang cửa Đồi Đá). Đạt Lv5 thì người gác dời vật chặn, treo cờ màu của map bên kia.

Đồng Cỏ nối thẳng với thành nên không có trạm dịch chuyển (Master 3.7.3).

## 5. Nhận đơn trong thành

| ID | Vai trò | City local (X; Z) | Công dụng |
|---|---|---|---|
| CITY_DISPATCH_01 | Người giao kiện, cạnh bảng đơn | (−7; −31) | Nhận mọi kiện D01–D06 |
| CITY_FROM_MEADOW | Điểm trở lại từ Đồng Cỏ | (0; 46) | Nhìn vào thành |

Hoàn tất đơn trước → mở đơn kế → Action Nhận → kiện vào ba lô, marker hướng cổng Nam. **Nhận D01 thì được cấp 3 cà chua cùng lúc với kiện** (Balance `DELIVERY_01`). Quãng từ bàn nhận tới cổng Nam là chỗ tập joystick và đọc marker, không có nguy hiểm.

CITY_WAREHOUSE_RECEIVER_01 (thủ kho, khách của D01 ở v2) không còn là khách đơn chính; giữ làm khách đơn bảng trong thành.

## 6. Sáu khách và công trình

Tọa độ NPC là **điểm đứng tương tác**, ngoài móng nhà.

| ID | Vai trò | Tâm công trình, móng | NPC đứng (X; Z) | Tiếp cận | Đơn |
|---|---|---|---|---|---|
| N01 | Người làm vườn | Nhà vườn (8; 66,5), 6 × 5 m | (8; 62) | Từ Bắc, cuối lối vườn | D01 |
| N02 | Người canh đồng | Chòi Canh (5; 5), 5 × 5 m | (8; 8) | Từ Đông Nam | D02 |
| N03 | Chủ cối xay | Cối xay gió (74; 102,5), 7 × 6 m | (72; 98) | Từ Bắc, sân cối xay | D03 |
| N04 | Người sửa rào | Xưởng rào (155; 75), 6 × 5 m | (152; 72) | Từ Tây Bắc | D04 |
| N05 | Người trông chuồng | Nhà trại (148; 116,5), 6 × 5 m | (148; 112) | Từ Bắc, sau rào F05 | D05 |
| N06 | Bác trồng cà chua | Lán ruộng (45; 114), 6 × 5 m | (50; 112) | Từ Đông, đầu Tây bờ đê | D06 |

- Nền trước mỗi NPC trống `npc_front_clear_radius`. NPC quay về sân khi nghỉ, quay về player khi giao.
- NPC chưa tới lượt: đứng đúng chỗ, một câu thoại ngắn, không nhận kiện khác.
- Khoảng cách từ mỗi khách tới quái gần nhất, đã trừ vùng nguy hiểm: N01 +20,6 m · N02 +12,0 m · N03 +4,5 m · N04 +10,4 m · N05 +3,3 m · N06 +2,5 m. Quái đuổi đều bỏ rượt trước khi tới khách.

## 7. Tim đường và tuyến đi

Polyline là trục greybox, không phải rail. Marker dẫn theo tuyến dẫn khai báo, không tự chọn đường ngắn nhất (Master 12.2).

| ID | Tim đường (X; Z), mét |
|---|---|
| PATH_HUB | (80; 3,5) → (80; 20) → (80; 36) |
| PATH_D01 | HUB → (66; 42) → (56; 44) → (46; 44) → (38; 38) → (28; 36) → (20; 42) → (14; 52) → (8; 62) |
| PATH_D02 | HUB → (66; 42) → (56; 44) → (46; 44) → (38; 38) → (28; 36) → (25; 36) → (18; 28) → (14; 18) → (8; 8) |
| PATH_D03 | HUB → (80; 56) → (62; 64) → (44; 62) → (44; 70,5) → (44; 75,5) → (50; 77,5) → (56; 79) → (56; 86) → (56,5; 94) → (72; 98) |
| PATH_D04 | HUB → (96; 34) → (110; 38) → (118; 42) → (136; 48) → (146; 56) → (152; 72) |
| PATH_D05 | HUB → (96; 34) → (124; 30) → (150; 42) → (156; 60) → (152; 72) → (150; 76) → (148; 80) → (148; 84) → (148; 100) → (148; 112) |
| PATH_D06 | HUB → (80; 56) → (80; 70,5) → (80; 78,5) → (82; 88) → (92; 88) → (101; 96) → (88; 106) → (82; 108) → (80; 112) → (60; 112) → (50; 112) |
| RETURN_D01 | (8; 62) → (14; 62) → (30; 64) → (44; 62) → (62; 64) → (80; 56) → HUB ngược |
| RETURN_D02 | (8; 8) → (20; 6) → (40; 5) → (62; 6) → (74; 10) → (80; 12) → (80; 3,5) |
| RETURN_D03 | (72; 98) → (78; 90) → (80; 78,5) → (80; 70,5) → (80; 56) → HUB ngược |
| RETURN_D04 | (152; 72) → (156; 60) → (150; 42) → (124; 30) → (96; 34) → HUB ngược |
| RETURN_D05 | (148; 112) → (155; 109) → (158,5; 100) → (158,5; 84) → (150; 78) → (150; 76) → (152; 72), rồi RETURN_D04 |
| RETURN_D06 | (50; 112) → (52; 104) → (56; 100) → (67; 98) → (72; 98), rồi RETURN_D03 |
| PATH_BOARD_N03 | HUB → (80; 56) → (80; 70,5) → (80; 78,5) → (78; 88) → (66; 88) → (62; 94) → (72; 98) |
| LANE_YARD | (80; 56) → (92; 56) → (116; 57) → (130; 66) → (142; 76) → (148; 80) — lối tắt tự mở qua Bãi Lợn Lòi Hoang (8.3.2) |

| Đơn | Dài tim đường | Chạy thuần 5,5 m/s | Số nhịp | Quái trên tuyến |
|---|---:|---:|---:|---|
| D01 | 121,5 m | 22 s | 3 | G01 |
| D02 | 124,2 m | 23 s | 2 | G01 (đã quen), G02A, G02B |
| D03 | 147,3 m | 27 s | 2 | O03A, O03B, O03C |
| D04 | 121,0 m | 22 s | 3 | H04 |
| D05 | 178,1 m | 32 s | 2 | H05B, O05 (H05A nếu chọn nhầm chuồng) |
| D06 | 163,9 m | 30 s | 3 | G06A, G06B, H06, O06A, O06B |

Thời gian chạy thuần không phải thời lượng đơn. Quan sát, dụ đòn, sai và sửa tạo phần lớn nhịp chơi.

PATH_D02 đi lại đoạn G01 để người chơi thấy mình vượt nhanh hơn nhờ Dash; ai đã mở SHORTCUT_D01 có thể vào vườn từ phía N01 và bỏ đoạn này. PATH_D05 đi ngược RETURN_D04 qua SHORTCUT_D04 nên không gặp lại H04.

## 8. Nước, cầu, cổng và vật cản

### 8.1 Suối Cối Xay và các chỗ qua suối

- **Tim suối:** (0; 72) → (24; 73) → đoạn tách hai nhánh quanh Đảo Liễu → (64; 80) → (72; 76) → (80; 74,5) → (88; 74) → (102; 80) → (106; 96) → (105; 120). Nước rộng 3–4 m, bờ có collision theo hình thấy được.
- **Đảo Liễu:** X 28–58, Z 74,5–80,5. Nhánh Bắc ở Z ≈ 72, nhánh Nam ở Z ≈ 83.
- **PLANK_03 (cầu ván):** (44; 70,5) → (44; 74), rộng 3 m, từ bờ Bắc lên đảo. Có từ đầu.
- **BRIDGE_BEE_03 (cầu gỗ):** (56; 80) → (56; 86), rộng 3 m, từ đảo sang bờ Nam. Có từ đầu.
- **BRIDGE_RETURN_01 (cầu giữa, gãy):** mục 8.2.
- **Đoạn suối chảy về Nam** (X ≈ 105, Z 80–120) không có chỗ qua: bờ Nam suối và Trang trại Đông tách hẳn nhau.
- **Ao Sen:** X 60–80, Z 106–120, kéo tới mép Nam map. **DIKE_06 (bờ đê):** (80; 112) → (60; 112), rộng 3 m, dài 20 m, là lối duy nhất sang ruộng N06.

### 8.2 Cầu gãy được sửa — BRIDGE_RETURN_01

- Tâm (80; 74,5), trục Bắc–Nam, hai đầu (80; 70,5) và (80; 78,5). Deck rộng 3 m, dài 8 m; khoảng gãy 4,5 m, hai đầu gỗ vỡ nhìn rõ. Thấy được từ Gò Quan Sát.
- Trước sửa: không qua được, không Dash băng qua nước, không có cổng vô hình trên deck.
- **Giao xong D03:** N03 sửa cầu. Hoạt cảnh `bridge_repair_sequence`: chuyển góc ngắn tới cầu, sửa gọn, hiện cầu nguyên. Không bắt đi cùng NPC, không đơn phụ, không thu phí.
- Một event commit giao D03 đồng thời ghi thưởng và `repair_pending`. Thoát giữa hoạt cảnh: lần load sau hoàn tất sửa, không cấp lại thưởng.
- Sau sửa, cầu đi hai chiều vĩnh viễn. Nó mở trục thẳng cổng thành ↔ bờ Nam (đất của D03) và là đầu tuyến D06.

### 8.3 Cổng đá, lối đá đôi và rào yếu

**Chắn bằng thân Goblin (Master 6.1, luật chắn thân):**

| ID | Vị trí | Rộng | Quái đứng chắn | Khe còn lại | Kết luận |
|---|---|---:|---|---:|---|
| GATE_STONE_01 (cổng đá vườn) | (46; 44), tường vườn chạy Bắc–Nam | 2,0 m | G01 đứng giữa | 0,55 m mỗi bên | < 0,7 m: chắn kín |
| GAP_D02 (Lối Đá Đôi) | (18; 28), tường Bắc vườn | 3,4 m | G02A, G02B cách nhau 1,7 m | 0,53 m | Chắn kín. Một con rời chỗ thì hở 2,1 m |
| GAP_D06 (Cổng Kho Cũ) | (92; 88), tường X = 92 | 3,4 m | G06A, G06B cách nhau 1,7 m | 0,53 m | Như trên |

Cổng 2 m giải luôn lỗi của v2 (G01 không chắn nổi hành lang 5,5 m).

**Rào yếu (ngoại hình chung toàn game, Master 6.3):**

| ID | Đoạn rào | Lợn Lòi | Anchor → rào | Điểm dụ (cách anchor) | Mở ra |
|---|---|---|---:|---|---|
| FENCE_D04 | X = 137; Z 45..51 | H04 | 9,0 m | (136; 48), 8,0 m | Sân N04 |
| FENCE_D05 | Z = 101; X 145..151 | H05B | 9,0 m | (148; 100), 8,0 m | Sân N05 |
| FENCE_D05X | X = 122; Z 87..93 | H05A | 9,0 m | (123; 90), 8,0 m | Chuồng Cũ (ngõ cụt, có cà chua dại) |
| FENCE_D06 | X = 87; Z 103..109 | H06 | 9,0 m | (88; 106), 8,0 m | Dải đất tới bờ đê |
| FENCE_YARD | X = 117; Z 54..60 | HY2 | 9,0 m | (116; 57), 8,0 m | LANE_YARD (8.3.2) |
| FENCE_DEMO_H04 | X = 131; Z 39..42 | H04 | 8,1 m | — | Rào mồi, không chắn đường |

- Mỗi rào đặt thẳng hàng anchor → vùng dụ → rào. Vùng dụ là đất mòn có dấu móng, sâu 3 m tính từ rào, phủ hết bề rộng lối. Điểm dụ cách anchor 8 m: trong tầm phát hiện, ngoài `charge_start_distance`.
- Rào cách anchor 9 m, trong `BOAR_MEADOW_01.home_leash_radius`. Ràng buộc quãng lao và quãng húc bay giữ như v2 (kiểm ở `tests/test_balance.py`).
- Dash, va thân, quả ném, Goblin đều không phá rào. Rào vỡ giữ trạng thái; lợn lòi không biến mất sau khi phá.
- Hai đầu rào gắn vào vách chuồng hoặc bờ cao, không vòng được.

### 8.3.1 Dạy "lợn lòi ủi sập rào" không cần chữ (giữ từ v2, tọa độ mới)

**Lớp 1, lợn lòi tự diễn một lần:** lần đầu player vào quanh OBS_H04 (118; 42) khi H04 đang ở anchor, lợn lòi cào chân → dải báo hướng → lao vào FENCE_DEMO_H04 → rào vỡ, lợn lòi lắc đầu choáng → ăn bao cám ở (132,5; 40,5) → về anchor. Không khóa điều khiển, không cutscene. OBS_H04 cách anchor 11,7 m nên lợn lòi không chuyển sang rượt. Hướng lao không hướng về player. Lưu cờ `boar_demo_seen`; lần sau rào mồi giữ trạng thái vỡ.

**Lớp 2, dấu hiệu tĩnh:** biển hình tại điểm quan sát (lợn lòi đâm → mũi tên → rào gãy), không chữ. Vài khúc rào gãy cũ quanh bãi.

**Lớp 3, làm đúng mà không cần chính xác:** vùng dụ sâu 3 m trước mọi rào; dải báo hướng vẽ đúng chiều dài cú lao; bị húc bay vào rào thì rào vẫn đổ (Master 6.3). Đứng lệch thì rào không đổ, dụ lại.

Người chơi vào Bãi Lợn Lòi Hoang trước D04 vẫn gặp lợn lòi mà chưa xem màn diễn; biển hình và khúc rào gãy cũ đặt ở cả lối vào bãi đó.

### 8.3.2 Lối tắt tự mở — FENCE_YARD

Bãi Lợn Lòi Hoang (X 94–116, Z 46–68) nằm giữa đường Nam và Trang trại Đông, có một lợn lòi HY2. Dụ HY2 phá FENCE_YARD thì mở LANE_YARD: từ đường Nam (80; 56) sang thẳng OBS_05, ngắn hơn đường qua SHORTCUT_D04 18 m tính từ cổng thành, và ngắn hơn 58 m khi đi từ bờ Nam (ghép đơn N03 với N05), nhưng phải băng bãi có lợn lòi. Không đơn nào bắt mở. Lối này chỉ tới khu chuồng D05; cổng Nam sân N04 vẫn khóa tới khi giao D04 nên không bỏ được thử thách D04.

### 8.4 Lối do khách mở sau giao

| ID | Vị trí | Mở khi | Dùng cho | Kiểm không bỏ thử thách đơn sau |
|---|---|---|---|---|
| SHORTCUT_D01 | Cổng sân N01 tại (14; 62) | Giao D01 | RETURN_D01 theo đường bờ Bắc suối | Vào vườn từ phía N01 vẫn gặp GAP_D02 ở phía trước |
| SHORTCUT_D02 | Cổng (20; 6) trên lối mép Bắc | Giao D02 | RETURN_D02 | Chỉ nối Chòi Canh với Gò Quan Sát |
| BRIDGE_RETURN_01 | (80; 74,5) | Giao D03 | RETURN_D03 | Bờ Nam tách khỏi Trang trại Đông; ruộng N06 và dải sau F06 còn kín |
| GATE_MILL_E | Cổng Đông sân cối xay tại (78; 92) | Giao D03 | RETURN_D03 ra cầu giữa | Như dòng trên |
| SHORTCUT_D04 và GATE_D04_S | (156; 60) và (150; 76) | Giao D04 | RETURN_D04; cổng Nam dẫn tới OBS_05 | Hai chuồng D05 vẫn ở phía trước |
| SHORTCUT_D05 | Cổng (155; 109) | Giao D05 | RETURN_D05 theo lối mép Đông | Chỉ nối sân N05 với sân N04 |
| SHORTCUT_D06 | Cổng (52; 104) | Giao D06 | RETURN_D06 lên sân cối xay | Đơn cuối |

Đây là cổng sân có bản lề và chốt, chủ nhà mở; không phải rào giữa đường công cộng. Lối mép Bắc (đoạn từ Gò Quan Sát tới cổng (20; 6)) là đất công từ đầu: nó dẫn tới khe sau trại Goblin (10.1).

**Các khối chặn giữ cho thử thách không bị vòng:**
- Tường đá vườn bao X 12–46, Z 28–58 và sân N01; chỉ vào bằng GATE_STONE_01, GAP_D02 (từ phía Bắc) hoặc SHORTCUT_D01.
- Tường X = 92 chạy từ bờ suối xuống Z = 98, chỉ hở ở GAP_D06. Bãi H06 (X 87–103, Z 98–114) chỉ vào được qua khe (100; 98).
- Sân cối xay (X 62–80, Z 92–106) có tường bao. Hai lối: lối Tây rộng 6 m tại (62; 96), luôn mở, là chỗ D03 đi vào; và GATE_MILL_E phía cầu giữa. Đi vòng ngoài tường Bắc từ cầu giữa sang lối Tây thì lọt vào tầm O03C.
- Bờ rào chắc Z = 100, X 80–87 và tường sân cối xay X = 80 ngăn dải sau F06 với sân N03.
- Ruộng N06 (X 40–60, Z 104–120) kín ba mặt, chỉ có bờ đê và SHORTCUT_D06.
- Hai chuồng D05 ngăn nhau bằng kho rơm X 137–142; vách cao, chắn tầm nhìn.

## 9. Quái và vùng encounter

### 9.1 Instance và điểm canh

| Instance | Balance ID | Anchor (X; Z) | Vì sao đứng ở đây | Hướng nghỉ | Thuộc |
|---|---|---|---|---|---|
| G01 | GOBLIN_MEADOW_01 | (46; 44) | Bới sọt rau đổ ngay trong cổng đá vườn | Đông, về đường vào | D01 |
| G02A | GOBLIN_MEADOW_01 | (17,15; 28) | Ngồi chia rau trộm ở lối về trại | Nam | D02 |
| G02B | GOBLIN_MEADOW_01 | (18,85; 28) | Như trên | Nam | D02 |
| O03A | BEE_GUARD_MEADOW_01 | (38; 75) | Tổ trên cây liễu đầu Tây đảo | Đông, về cầu ván | D03 |
| O03B | BEE_GUARD_MEADOW_01 | (52,5; 89,5) | Tổ trên cọc bờ Nam, lệch Tây đầu cầu | Bắc | D03 |
| O03C | BEE_GUARD_MEADOW_01 | (60; 89) | Tổ trên cọc bờ Nam, lệch Đông đầu cầu | Bắc | D03 |
| H04 | BOAR_MEADOW_01 | (128; 48) | Ăn cám ở bãi trước xưởng rào | Tây Bắc | D04 |
| H05A | BOAR_MEADOW_01 | (131; 90) | Chuồng A (chuồng nhầm) | Bắc | D05 |
| H05B | BOAR_MEADOW_01 | (148; 92) | Chuồng B, trước rào vào sân N05 | Bắc | D05 |
| O05 | BEE_GUARD_MEADOW_01 | (143,5; 99,5) | Tổ trên **cọc gỗ mục** (cùng ngoại hình rào yếu, mục 9.6) góc Tây Nam chuồng B | Đông, về vùng dụ | D05 |
| G06A | GOBLIN_MEADOW_01 | (92; 87,15) | Chiếm cổng kho cũ | Tây | D06 |
| G06B | GOBLIN_MEADOW_01 | (92; 88,85) | Như trên | Tây | D06 |
| H06 | BOAR_MEADOW_01 | (96; 106) | Ủi ruộng khoai sau kho | Bắc | D06 |
| O06A | BEE_GUARD_MEADOW_01 | (62; 108,5) | Tổ trên cọc sen, phía Bắc bờ đê | Đông | D06 |
| O06B | BEE_GUARD_MEADOW_01 | (64; 115,5) | Tổ trên cọc sen, phía Nam bờ đê | Đông | D06 |
| GC1 | GOBLIN_MEADOW_01 | (62; 23) | Gác cổng trại | Đông | Trại Goblin |
| GR1 | SQUIRREL_MEADOW_01 | (50; 22,5) | Sóc Trộm Hạt (thêm 30/11): ngồi gặm hạt dẻ trộm cạnh bếp lửa trại | Vào bếp | Trại Goblin |
| GC6 | GOBLIN_MEADOW_01 | (44; 16) | Giữ rương đồ trộm | Đông | Trại Goblin |
| OV1 | BEE_GUARD_MEADOW_01 | (14; 92) | Thùng ong bỏ hoang | Đông | Vườn Ong |
| HY2 | BOAR_MEADOW_01 | (108; 57) | Như trên | Tây | Bãi Lợn Lòi Hoang |

Tổng 20: Goblin 7, Ong 7, Lợn Lòi 5, Sóc Trộm Hạt 1 (30/11: GC5 đổi thành GR1, cùng anchor). Bản 29/11 có 30; ngày 30/11 anh giảm khu tùy chọn từ 15 xuống 5 con (bỏ GC2, GC3, GC4, GC7, GT1, GT2, OV2, OV3, HY1, HY3). Tuyến bắt buộc không đổi.

**Ràng buộc đã kiểm bằng số** (bán kính lấy từ Balance; `tests/test_maps.py` tính lại từ bảng trên):

| Ràng buộc | Kết quả | Biên nhỏ nhất |
|---|---|---|
| Spawn cách mọi quái ≥ `map_entry_no_enemy_radius` | Gần nhất GC1, 26,5 m | +14,5 m |
| Mọi khách ngoài vùng nguy hiểm của mọi quái | Đạt cả sáu | +2,5 m (N06 với O06A) |
| Mọi điểm quan sát ngoài tầm phát hiện | Đạt cả mười | +2,0 m (OBS_G01 với G01) |
| Mọi lối về ngoài tầm phát hiện | Đạt cả sáu | +1,4 m (RETURN_D06 với O06A) |
| Tuyến mỗi đơn chỉ vào tầm phát hiện của quái thuộc đơn đó | Đạt | Quái ngoài đơn gần nhất: +3,9 m (D01 với G02B) |
| Goblin bỏ rượt trước khi tới khách | Khách gần Goblin nhất cách 22,0 m (N02 với G02A, N03 với G06B) | +12,0 m |
| Cuối mỗi đoạn Goblin, điểm quan sát kế nằm ngoài leash | OBS_H06 cách G06B 11,5 m | +1,5 m |
| Ong không nằm trên tuyến | Tuyến đi ngang cách ong 3,5–6,0 m | — |
| Tuyến rời tầm bắn sau thử thách ong | (50; 77,5) cách O03A 12,3 m; (72; 98) cách O03C 15,0 m; (50; 112) cách O06A 12,5 m | — |

### 9.2 Có mặt từ đầu, không pop-in

- **Cả 20 quái có mặt từ lần load đầu tiên.** Khác v2 (bật dần theo đơn). Lý do: người chơi nhìn thấy trước từ Gò Quan Sát; vùng của đơn sau được khóa bằng địa hình (cầu gãy, rào yếu, cổng sân) chứ không bằng việc giấu quái; khám phá từ D01 có thật.
- Quái chuẩn bị khi load scene. Không xuất hiện trước mặt player, không reset khi giao xong. Chuyển sang NPC hoặc nhận thưởng không xóa đạn hay đuổi quái đi.
- Thoát rồi vào lại map: quái về anchor (R8).
- Không dựng vách vô hình để khóa một bãi cỏ nhìn đi được.
- Biểu tượng đơn trên bản đồ theo Master 12.2.

### 9.3 Điểm quan sát và vị trí thử lời giải

| ID | Vị trí | Thấy gì | Quái gần nhất |
|---|---|---|---|
| OBS_HUB | (80; 20) | Ba vùng, cầu gãy, cổng trại | GC1, 18,2 m |
| OBS_G01 | (56; 44) | G01 bới sọt rau trong cổng đá | G01, 10,0 m |
| OBS_G02 | (25; 36) | Hai Goblin ngồi chắn lối đá | G02B, 10,1 m |
| OBS_BEE03 | (44; 62) | Cầu ván, tổ ong trên cây liễu | O03A, 14,3 m |
| OBS_BRIDGE03 | (56; 79) | Cầu gỗ, hai tổ ong bờ bên kia | O03C, 10,8 m |
| OBS_H04 | (118; 42) | Lợn Lòi, rào mồi, biển hình, FENCE_D04 | H04, 11,7 m |
| OBS_05 | (148; 80) | Hai chuồng, hai rào, nhà N05 sau chuồng B | H05B, 12,0 m |
| OBS_G06 | (82; 88) | Hai Goblin ở cổng kho | G06A, 10,0 m |
| OBS_H06 | (101; 96) | Lợn Lòi, FENCE_D06 | H06, 11,2 m |
| OBS_DIKE06 | (82; 108) | Bờ đê, hai tổ ong trên cọc sen | H06, 14,1 m |

OBS_G01 cách G01 đúng 10 m: trong `target_acquisition_radius`, nên nút cà chua sáng; bấm thì nhân vật tự bước 2 m vào tầm ném 8 m rồi ném (Master 3.5). Người chơi không cần tự căn khoảng cách cho cú ném đầu đời.

Đây là vị trí P để thử với collision và tốc độ thật, không phải chỗ bắt player đứng chính xác.

### 9.4 Telegraph và combat

Phát hiện, báo đòn, mất dấu, phản ứng hiệu ứng: Master 6.1–6.3 và 5.1; số: Balance mục 2–3 và 6. Map này không định nghĩa thêm luật combat.

### 9.5 Loài thêm: Sóc Trộm Hạt (30/11/2026)

Anh yêu cầu 30/11: thêm loài, nhìn là biết dùng quả gì (Master 6.10). Đồng Cỏ là map dạy nên chỉ thêm **một con, ở khu tùy chọn**; sáu đơn và 15 quái trên tuyến bắt buộc không đổi.

| Instance | Loài | Thay cho | Dấu hiệu | Lời giải | Ném sai |
|---|---|---|---|---|---|
| GR1 | Sóc Trộm Hạt | Goblin GC5 ở bếp lửa Trại Goblin, cùng anchor | Mắt to, thấy người là giật mình lùi một bước, ôm chặt hạt dẻ | Cà chua: tót lên cây ngồi `SQUIRREL_MEADOW_01.fear_perch_duration`, đủ mở rương rồi đi ra | Không có: quả nào cũng có tác dụng như với Goblin |

- **Vì sao ở trại:** người chơi vào bằng khe sau gặp GC6 và GR1 trong tầm. Cà chua lên Goblin thì 3 s sau nó quay lại; cà chua lên Sóc thì nó tót hẳn lên cây. Hai phản ứng khác nhau đặt cạnh nhau dạy luôn câu "con nhát thì dọa là xong".
- **AI:** dùng lại Goblin (đuổi, cắn cận chiến), cùng tầm phát hiện và leash nên mọi phép kiểm hình học của mục 9.1 giữ nguyên.
- **Chưa làm:** chưa playtest; chưa có model.

### 9.6 Quái khắc chế lẫn nhau (30/11/2026)

Anh yêu cầu 30/11: quái khắc chế lẫn nhau để người chơi tự tìm lời giải, có dấu hiệu để thử; rà lại vị trí quái. Luật: Master 6.12. Số: `MONSTER_INTERACT_01`. Mọi lời giải bằng quả đã duyệt vẫn đúng; các cặp dưới đây là **lời giải thêm, không tốn quả**.

Đồng Cỏ là map dạy nên chỉ có **hai cặp, không cặp nào nằm trên lời giải bắt buộc**. Không dời con quái nào.

| Cặp | Luật | Con gây ra → con hoặc vật chịu | Khoảng cách [số] | Giới hạn | Người chơi làm gì | Dấu hiệu tại chỗ | Chỉnh map |
|---|---|---|---:|---|---|---|---|
| T1 | 1 | Lợn Lòi H05B → cọc tổ ong O05 | 8,7 m | ≤ `BOAR_MEADOW_01.charge_distance` 10 m | Đứng sau cọc tổ theo hướng lợn lòi, chờ dải báo hướng rồi bước ngang. Cú lao đi xuyên cọc: cọc đổ, ong choáng `MONSTER_INTERACT_01.nest_down_duration` | H05B thỉnh thoảng cọ nanh vào cọc, tổ rung, ong bay ra dọa rồi về. Cọc có vân gỗ mục và vết nứt giống hệt rào yếu người chơi đã phá ở D04 | Cọc tổ O05 đổi từ cọc thường sang cọc mục (vật `POST_NEST_O05`, dựng lại như rào yếu). Vị trí giữ nguyên |
| T8 | 3 | Sóc Trộm Hạt GR1 ↔ Goblin GC6 | 8,8 m | ≤ `MONSTER_INTERACT_01.grudge_radius` 10 m | Ném cà chua vào sóc. Sóc tót lên cây, đánh rơi nắm hạt; GC6 bỏ rương chạy ra nhặt `MONSTER_INTERACT_01.grudge_duration` | GC6 đếm túi hạt rồi giơ nắm đấm về phía sóc; hạt dẻ sóc ôm cùng màu, cùng dây buộc với túi của Goblin | Không dời. Thêm ba hạt dẻ rơi thành vệt từ rương tới bếp lửa |

- **Lần đầu tự diễn, Luật 1:** lần đầu người chơi tới OBS_05 khi H05B ở anchor, nó cọ nanh vào cọc mạnh hơn thường lệ, cọc nghiêng hẳn đi rồi bật lại, ong ùa ra. Không lao, không vỡ: chỉ cho thấy cọc yếu. Cờ `nest_post_demo_seen`.
- **Lần đầu tự diễn, Luật 3:** lần đầu người chơi vào Trại Goblin bằng khe sau, GR1 đánh rơi một hạt, GC6 chạy ra nhặt rồi quay về rương, lườm sóc. Cờ `grudge_demo_seen`.
- **Vì sao không thêm ở tuyến bắt buộc:** sáu đơn Đồng Cỏ dạy từng quả một; thêm một cách không tốn quả ở giữa bài sẽ làm người chơi bỏ qua bài. T1 nằm ở D05 là đơn cuối, lúc cả ba quả đã dạy xong; T8 nằm ở khu tùy chọn.
- **Rủi ro em thấy:** ở T1 người chơi phải đứng cách tổ dưới 2 m, tức trong tầm bắn của ong. Đó là giá của lời giải không tốn quả, nhưng chưa playtest xem có quá gắt với người mới không.

- **T12 (chọc tổ ong) không có ở Đồng Cỏ:** bảy tổ của map là **tổ nhỏ**, chỉ có ong canh. Quả ném trúng tổ không gây gì. Lý do: D03 dạy ném cà chua vào ong; người mới ném trượt vào tổ mà bị cả đàn đuổi thì bài dạy thành bài phạt. Lần đầu người chơi thấy tổ lớn là ở Rừng.

## 10. Sáu đơn giao

Khung đơn ở Master 12.8; thưởng ở Balance `DELIVERY_01`. Dưới đây là nhịp, lời giải và cách sai/sửa. Mọi đơn đều có lời giải không tốn quả.

### D01 — "Cú ném đầu tiên" (giới thiệu)

- **Câu hỏi:** "Con Goblin chắn cổng, mình có gì trong tay?"
- **Khách:** N01. **Tuyến:** PATH_D01, 121,5 m. **Có sẵn:** 3 cà chua, chưa có Dash.
- **Nhịp 1, Gò Quan Sát:** thấy ba vùng và cầu gãy. Marker chỉ hướng Tây.
- **Nhịp 2, cổng đá (cách cổng thành 68 m, khoảng 12 s chạy):** tới OBS_G01 thấy G01 bới sọt rau trong cổng 2 m. Nút cà chua sáng. Ném → Fear → G01 đứng hình 0,4 s rồi chạy trốn 13 m về phía Tây, vào trong vườn → cổng trống. Hết Fear nó đã ra ngoài vùng hoạt động nên đi bộ về chỗ cũ và không phát hiện lại trên đường về (Master 6.1.1). Sau cổng có bãi trống 16 m theo hướng Tây để quãng chạy trốn không bị tường cắt ngắn.
- **Nhịp 3, trong vườn:** cây cà chua dại RES_M1_TOMATO_01 cách tim đường 4 m, dạy hái bằng Action và bù lại quả vừa ném. Từ khúc cua (28; 36) thấy hai Goblin ngồi ở Lối Đá Đôi cách 12 m, ngoài tầm phát hiện: nhá D02.
- **Lời giải không tốn quả:** bước vào tầm 8 m cho G01 thấy, lùi ra bãi trống trước cổng. Nó đuổi tới 1,8 m thì đứng lại lấy đà 0,7 s rồi hồi 1,0 s. Trong 1,7 s đó player chạy được 9,4 m: vòng qua thân nó và qua cổng. G01 đuổi tiếp nhưng bỏ ở mép vùng 10 m. Không cần Dash.
- **Sai và sửa:** dùng hết ba quả mà chưa qua (quả bám mục tiêu nên không trượt, Master 3.5.2; chỉ phí khi ném lúc chưa sẵn sàng đi qua) → vẫn còn lời giải trên. Bị đánh: mất ½ tim mỗi đòn, có 3 tim. Hết máu: hồi sinh trong thành, giữ kiện, không cấp lại cà chua.
- **Giao xong:** mở khóa Dash. N01 dựng lại sọt rau, mở SHORTCUT_D01. Lượt về theo đường bờ Bắc suối là chỗ thử Dash an toàn, và đi ngang OBS_BEE03 thấy tổ ong bên kia cầu ván: nhá D03.

### D02 — "Hai đứa một lối" (giới thiệu)

- **Câu hỏi:** "Một quả chỉ đuổi được một đứa. Đứa còn lại thì sao?"
- **Khách:** N02. **Tuyến:** PATH_D02, 124,2 m. **Mới có:** Dash.
- **Nhịp 1, cổng đá lần hai:** G01 vẫn ở đó. Giờ có Dash nên lời giải dụ đòn nhanh và chắc hơn hẳn. Ai đã mở SHORTCUT_D01 có thể bỏ nhịp này.
- **Nhịp 2, Lối Đá Đôi:** từ OBS_G02 thấy G02A và G02B ngồi kín khe 3,4 m. Bãi trống 16 m trước khe.
  - Không quả: cho cả hai thấy, lùi ra bãi. Hai con tới nơi lần lượt đứng lấy đà → Dash ngang khỏi cả hai hướng đánh → chạy qua khe lúc chúng hồi. Chúng đuổi tới mép vùng 10 m rồi bỏ; N02 cách khe 22 m.
  - Một quả: Fear một con, khe hở 2,1 m nhưng nằm trong tầm đánh của con còn lại. Vẫn phải dụ đòn hoặc Dash qua. Đây là bài học của đơn: Fear không thay được việc đọc đòn.
  - Hai quả: Fear cả hai, đi thẳng. Đắt nhưng hợp lệ.
- **Sai và sửa:** Dash thẳng vào thân bị chặn (Master 3.4.3). Bị kẹp giữa hai con: lùi ra bãi, chúng bỏ rượt ở mép vùng, thử lại.
- **Giao xong:** N02 dựng hàng bù nhìn rơm dọc ruộng Đồng Bắc (thấy được từ Gò Quan Sát), mở SHORTCUT_D02. Lượt về theo lối mép Bắc đi ngang khe sau trại Goblin.

### D03 — "Qua cầu ong" (phát triển)

- **Câu hỏi:** "Thứ này không đuổi mình. Nó bắn. Qua lúc nào?"
- **Khách:** N03. **Tuyến:** PATH_D03, 147,3 m.
- **Nhịp 1, cầu ván (một ong):** từ OBS_BEE03 thấy O03A trên cây liễu. Cầu ván dài 3,5 m, O03A cách cầu 6,7 m. Chờ nó bắn xong một phát rồi băng qua trong lúc hồi, hoặc ném một quả cho nó lùi. Lên đảo rẽ Đông vài bước là ra khỏi tầm bắn.
- **Nhịp 2, cầu gỗ (hai ong bắn chéo):** từ OBS_BRIDGE03 thấy hai tổ ở bờ bên kia, lệch hai bên đầu cầu. Giữa cầu cách O03B 7,4 m và O03C 7,2 m: cả hai phát hiện khi player ra tới giữa cầu, đạn bay chéo từ hai phía trước mặt. Cầu rộng 3 m đủ bước ngang né một phát.
  - Không quả: hai con phát hiện lệch thời điểm nên nhịp bắn lệch nhau. Đứng ở đầu cầu Bắc (ngoài tầm) xem hai nhịp, vào giữa cầu để kích bắn, bước ngang né, băng nốt trong lúc cả hai hồi.
  - Một quả: Fear một con, còn một nhịp để đọc, đúng bằng nhịp 1.
  - Hai quả: Fear cả hai.
- Sang bờ, tuyến đi giữa hai tổ, cách mỗi tổ gần 4 m, rồi rời tầm bắn; N03 cách O03C 15 m.
- **Sai và sửa:** trúng đạn mất ½ tim và giật lùi; cầu có lan can nên không rơi nước. Lùi về đảo là ra khỏi tầm.
- **Giao xong:** N03 sửa BRIDGE_RETURN_01 (8.2), cánh cối xay quay lại. Lượt về qua cầu giữa: 97 m thay vì 147 m.

### D04 — "Lợn Lòi và hàng rào" (phát triển)

- **Câu hỏi:** "Đường bị rào. Ai phá được rào?"
- **Khách:** N04. **Tuyến:** PATH_D04, 121,0 m.
- **Nhịp 1, xem lợn lòi diễn:** tới OBS_H04, H04 tự lao vỡ rào mồi rồi ăn cám (8.3.1).
- **Nhịp 2, cú lao đầu tiên:** vào bãi 16 m, H04 phát hiện, tới cách 6 m thì cào chân và lao. Dải báo hướng vẽ đúng chiều dài cú lao. Bước ngang hoặc Dash ngang.
- **Nhịp 3, dẫn cú lao vào rào:** đứng trong vùng đất mòn trước FENCE_D04, chờ lợn lòi khóa hướng, né ngang. Lợn Lòi đâm vỡ rào, choáng 2 s, đủ để đi qua.
- **Không tốn quả** là lời giải chính. Cà chua làm lợn lòi chạy đi nhưng không phá rào; hết Fear nó quay lại nên vẫn thử tiếp được.
- **Sai và sửa:** né trễ khi đứng đúng vùng dụ → bị húc bay vào rào, rào vẫn đổ, mất ½ tim. Đứng lệch → rào không đổ, dụ lại.
- **Giao xong:** F04 giữ vỡ. N04 mở SHORTCUT_D04 và GATE_D04_S. Lượt về đi ngang cửa Đồi Đá còn đóng.

### D05 — "Dụ đúng con" (xoắn)

- **Câu hỏi:** "Hai chuồng, hai con lợn lòi, hai cái rào. Cái nào dẫn tới khách?"
- **Chuyện nền (anh chốt 01/12/2026):** hai chuồng là chuồng trống của trại, bị Lợn Lòi hoang vào chiếm. Lợn Lòi không phải thú nuôi của N05 (luật quái không phải gia súc, Master 6.11). Bao cám là để dành cho đàn gia súc sắp về. Chỉ đổi lời kể: tọa độ, quái, rào và lời giải giữ nguyên.
- **Khách:** N05. **Tuyến:** PATH_D05, 178,1 m, qua SHORTCUT_D04 nên không gặp lại H04. Ai đã mở FENCE_YARD có đường ngắn hơn qua Bãi Lợn Lòi Hoang.
- **Nhịp 1, đọc hai chuồng:** marker dừng ở OBS_05 cho tới khi một rào vỡ; nó không chỉ chuồng nào. Từ OBS_05 thấy: chuồng A bên Tây chỉ có lợn lòi H05A, sau rào FENCE_D05X là chuồng cũ cỏ mọc; chuồng B bên Nam có lợn lòi H05B và tổ ong O05, sau rào FENCE_D05 là nhà N05 có khói bếp và biểu tượng đơn. Chuồng trông dễ hơn là chuồng sai.
- **Nhịp 2, dụ lợn lòi dưới đạn ong:** vùng dụ trước FENCE_D05 nằm trong tầm bắn của O05 (4,5 m). Phải dụ H05B khóa hướng trong lúc đọc nhịp ong.
  - Không quả: chờ ong vừa bắn xong mới bước vào vùng dụ, né ngang khi lợn lòi lao.
  - Một quả: Fear ong trước, còn lại là bài D04.
- **Chọn nhầm chuồng A:** H05A phá FENCE_D05X, mở ra Chuồng Cũ là ngõ cụt có cây cà chua dại RES_M1_TOMATO_03. Không mất gì ngoài thời gian, được 2 quả, quay lại chuồng B. Hai chuồng ngăn nhau bằng kho rơm nên lợn lòi chuồng này không thấy player ở chuồng kia.
- **Sai và sửa:** như D04, thêm trúng đạn ong khi đang dụ.
- **Giao xong:** F05 giữ vỡ. N05 mở SHORTCUT_D05, đổ cám vào máng trong sân nhà chờ đàn gia súc về (trang trí).

### D06 — "Chuyến dài đầu tiên" (tổng kết, W7)

- **Câu hỏi:** không có câu hỏi mới. Ba đoạn quen trên đất mới, tự chọn tiêu quả ở đâu.
- **Khách:** N06. **Tuyến:** PATH_D06, 163,9 m, qua cầu giữa đã sửa.
- **Đoạn 1, Cổng Kho Cũ:** OBS_G06 → G06A, G06B chắn khe 3,4 m. Bài D02. Chúng bỏ rượt trước OBS_H06 (cách 11,5 m).
- **Đoạn 2, ruộng khoai:** OBS_H06 → H06 và FENCE_D06. Bài D04, không còn màn diễn.
- **Đoạn 3, bờ đê Ao Sen:** OBS_DIKE06 → bờ đê dài 20 m, 10 m cuối nằm trong tầm O06A và O06B đậu hai bên. Bài D03 trên quãng dài hơn: phải né hai lần thay vì một.
- **Kế hoạch:** người chơi có tối đa 11 quả từ thưởng nếu chưa tiêu gì, chưa kể quả hái; lời giải mẫu dùng 0–3 quả. Mỗi đoạn có điểm quan sát riêng và không đoạn nào ép tiêu quả.
- **Sai và sửa:** hết máu thì hồi sinh trong thành, rào đã vỡ giữ vỡ, làm lại từ đoạn chưa qua.
- **Giao xong:** 6 hạt cà chua, mở 6 ô farm, đạt Lv5 (+1 tim), hai cửa Rừng và Đồi Đá mở. Ruộng N06 từ đất trống thành luống xanh. N06 mở SHORTCUT_D06.

## 10.1 Khám phá: tài nguyên cố định và khu tùy chọn

Luật điểm tài nguyên: Master 7.6. Thời lượng tương tác và nội dung rương: Balance `INTERACT_01`. Không điểm nào nằm trên tim đường bắt buộc.

| ID | Loại | Vị trí (X; Z) | Nội dung | Có từ | Quái gần nhất | Vì sao ở đây |
|---|---|---|---|---|---|---|
| RES_M1_TOMATO_01 | Hái quả | (32; 44) | 2 cà chua | Đầu | G01, 14,0 m (ngoài leash) | Dạy hái ngay sau cú ném đầu |
| RES_M1_TOMATO_02A | Hái quả | (109; 6) | 2 cà chua | Đầu | G01 và GC1, hơn 60 m | Ruộng hoang không có quái: thưởng thuần cho người rẽ khỏi đường |
| RES_M1_TOMATO_02B | Hái quả | (115; 8) | 2 cà chua | Đầu | Như trên | Như trên |
| RES_M1_TOMATO_03 | Hái quả | (114; 90) | 2 cà chua | Sau khi F05X vỡ | H05A, 17,0 m | An ủi người chọn nhầm chuồng |
| RES_M1_CHEST_CAMP | Rương thường | (46; 14) | `chest_meadow_camp` | Đầu | GC6, 2,8 m | Rương trong trại 3 Goblin |
| RES_M1_CHEST_BEE | Rương thường | (18; 94) | `chest_common_pool` | Đầu | OV1, 4,5 m | Cạnh một thùng ong còn ong |
| RES_M1_CHEST_FOREST | Rương thường | (3; 50) | 3 hạt bơ | Giao D06 | G02A, 26,2 m | Trước cửa Rừng, nhá quả của vùng kế |
| RES_M1_CHEST_HILLS | Rương thường | (157; 51) | 2 bình máu | Giao D06 | H04, 29,2 m | Trước cửa Đồi Đá |

**Ba khu tùy chọn có quái và một ruộng hoang không quái:**

| Khu | Phạm vi | Quái | Phần thưởng | Lối vào |
|---|---|---|---|---|
| Trại Goblin | Hàng cọc X 40–64, Z 12–28 | GC1, GR1, GC6 | RES_M1_CHEST_CAMP | Cổng trại (63; 21) có GC1 gác; hoặc **khe sau (54; 12)** từ lối mép Bắc, cách rương 8,2 m, chỉ GC6 và GR1 trong tầm |
| Ruộng Cà Chua Hoang | X 104–120, Z 2–16 | Không có | 4 cà chua mỗi lần hồi | Từ đường Đông, thấy từ Gò Quan Sát |
| Vườn Ong | X 8–28, Z 86–104 | OV1 | RES_M1_CHEST_BEE | Bờ Nam suối, đi về Tây sau cầu gỗ |
| Bãi Lợn Lòi Hoang | X 94–116, Z 46–68 | HY2 | Lối tắt LANE_YARD (8.3.2) | Từ đường Nam (80; 56) |

Mở rương là tương tác Khóa 1 s, trúng đòn thì hủy (Master 3.6): ở trại và vườn ong, người chơi phải tạo khoảng trống trước khi mở. Đây là bài tự đặt, không có lời giải mẫu bắt buộc; rương thường hồi lại nên là lý do quay lại sau này.

## 10.2 Khách cho đơn bảng

**Luật (anh chốt 29/11): đơn bảng buộc qua một đoạn quen.** Trong lúc player mang đơn bảng gửi một khách, cổng sân do chính khách đó mở sau đơn chính sẽ đóng; giao hoặc hủy đơn thì mở lại (Master 12.10). Cầu đã sửa, rào đã vỡ và cổng của khách khác giữ nguyên. Vì vậy tuyến tới khách luôn đi qua ít nhất một nhóm quái đã học.

| Khách | Cổng đóng khi mang đơn | Tuyến dẫn | Quái chắc chắn gặp | Dài | Thời gian Gấp (`rush_time_factor`) |
|---|---|---|---|---:|---:|
| N01 Người làm vườn | SHORTCUT_D01 | PATH_D01 | G01 | 121,5 m | 2 × 22 + 60 = 104 s |
| N02 Người canh đồng | SHORTCUT_D02 | PATH_D02 | G02A, G02B | 124,2 m | 2 × 23 + 60 = 106 s |
| N03 Chủ cối xay | GATE_MILL_E | PATH_BOARD_N03 | O03C | 114,7 m | 2 × 21 + 60 = 102 s |
| N04 Người sửa rào | SHORTCUT_D04, GATE_D04_S | PATH_D04 | H04 | 121,0 m | 2 × 22 + 60 = 104 s |
| N05 Người trông chuồng | SHORTCUT_D05 | PATH_D05 | H05B, O05 | 178,1 m | 2 × 32 + 60 = 124 s |
| N06 Bác trồng cà chua | SHORTCUT_D06 | PATH_D06 | G06A, G06B, H06, O06A, O06B | 163,9 m | 2 × 30 + 60 = 120 s |
| CITY_WAREHOUSE_RECEIVER_01 | — | Trong thành | — | — | Không dùng biến tố Gấp |

- **N02:** vào vườn bằng cổng đá hoặc bằng SHORTCUT_D01 đều được; cặp G02 ở Lối Đá Đôi thì không tránh được.
- **N03:** cầu giữa vẫn dùng được, nhưng cổng Đông sân cối xay đóng nên phải vòng tường Bắc vào lối Tây, ngang qua tổ O03C cách 4,4 m. Một ong, đọc một nhịp.
- **N04, N05:** rào đã vỡ nên không phải dụ lợn lòi lại; chỉ phải băng bãi lợn lòi (N05 thêm đạn ong).
- **N06 là ngoại lệ nặng:** ruộng N06 chỉ có hai lối, nên đóng SHORTCUT_D06 nghĩa là đi lại cả ba đoạn của D06 (rào F06 đã vỡ). Đây là thẻ khó nhất Đồng Cỏ. Chưa có số thưởng riêng cho nó; nếu playtest thấy lệch, hoặc tăng thưởng thẻ N06 ở Balance, hoặc cho thẻ N06 chỉ xuất hiện kèm biến tố.
- Rào vỡ, cầu sửa không đóng lại, nên Bãi Lợn Lòi Hoang và LANE_YARD vẫn là đường tắt hợp lệ tới khu chuồng khi mang đơn N05.
- Thời gian Gấp tính theo tuyến dẫn ở bảng, tức tuyến có quái.

## 11. Action giao, marker và ném

- **Giao:** Master 12.3; bán kính và thời lượng ở Balance `DELIVERY_01`.
- **Marker:** Master 12.2. Pathfinder dùng trạng thái cầu, rào, cổng thật: không chỉ qua cầu gãy trước D03; trước khi rào vỡ thì dẫn tới điểm quan sát trước rào (D05: OBS_05); sau giao thì chỉ lối về vừa mở.
- **Ném:** Master 3.5 và 5.4–5.6.

## 12. Hiệu ứng quả

VFX cà chua và vòng đời dấu vết: Master 5.2.

## 13. Trạng thái lưu

| Cờ | Ban đầu | Đổi khi |
|---|---|---|
| current_delivery_id | D01 rồi tuần tự | Nhận, commit đơn |
| delivery_Dxx_completed, reward_Dxx_claimed (D01–D06) | false | Commit giao, cùng một transaction |
| d01_tomatoes_granted | false | Nhận D01 lần đầu; hủy rồi nhận lại không cấp thêm |
| shortcut_D01_open | false | Giao D01 |
| shortcut_D02_open, scarecrows_placed | false | Giao D02 |
| bridge_return_repair_pending | false | Commit giao D03, tới khi hoạt cảnh xong |
| bridge_return_repaired (kèm GATE_MILL_E mở) | false | Hoàn tất sửa hoặc load phục hồi |
| Cổng sân đóng tạm vì đơn bảng | — | Không lưu cờ riêng; suy ra từ danh sách đơn đang mang |
| boar_demo_seen | false | H04 diễn xong (8.3.1) |
| fence_D04_broken, fence_D05_broken, fence_D05X_broken, fence_D06_broken, fence_yard_broken | false | Cú lao chạm rào hợp lệ; ghi save ngay |
| shortcut_D04_open (gồm GATE_D04_S) | false | Giao D04 |
| shortcut_D05_open | false | Giao D05 |
| shortcut_D06_open, farm_unlock_granted, meadow_gate_chests_active | false | Commit giao D06, một lần |
| forest_exit_unlocked, hills_exit_unlocked | false | Player đạt Lv5 (thực tế: lúc commit D06) |
| Điểm tài nguyên | Có | Hồi theo `resource_respawn_play_time` |

Hết máu, hủy, hết hạn: Master 12.4–12.6. Load map: đọc cờ trước khi bật collision, nav và marker; không để một frame cầu hoặc rào sai trạng thái.

## 14. Art, camera và âm thanh

- Low-poly cel shading. Ba vùng khác nhau về màu nền: ruộng rau xanh đậm và đất nâu (Đồng Bắc), liễu và nước (Bờ Suối), rơm vàng và gỗ đỏ (Trang trại Đông).
- Ba mốc nhìn từ Gò Quan Sát phải đọc được với camera gameplay thật (camera BACK cách 5,5 m, cúi 18°). Kiểm ở greybox.
- Trại Goblin: hàng cọc, bếp lửa, đống rau trộm, cờ rách. Bù nhìn rơm sau D02 cùng kiểu với bù nhìn trong vườn N01.
- Rào yếu: gỗ mục, nứt, một ngoại hình. Cổng sân: chắc, có bản lề và chốt. Tường đá vườn và vách chuồng khác rõ với rào yếu.
- Tổ ong luôn nằm trên cọc hoặc cây, thấy được từ điểm quan sát.
- Âm thanh: !, Goblin lấy đà, ong tích và bắn, lợn lòi cào chân và lao, rào vỡ, cầu sửa, giao và nhận thưởng.
- Vật thuộc layer CameraBlock (Master 7.1): tán liễu trên đảo, cột cờ trại, cọc tổ ong, bù nhìn, biển hình.
- Không chốt ngân sách hiệu năng bằng concept. Đoạn cuối D06 (5 quái) là chỗ đông actor nhất, cần đo trên máy thật.

## 14.1 Art direction (cho họa sĩ)

Viết cho họa sĩ concept và môi trường. Nhãn A (30/11/2026): đề xuất, chưa có concept art để kiểm. Phong cách chung ở Master 14.1 (low poly cel shading). Mỗi map có **một thời điểm trong ngày cố định**, không có chu kỳ ngày đêm. Màu hiệu ứng trạng thái (Fear, Slow, Stun, Ướt, Sleep) giống nhau ở mọi map, nên nền map không dùng các tông đó ở độ bão hòa cao.

**Vibe một câu:** Buổi sáng đầu tiên đi làm ở một miền quê hiền: nắng ấm, gió nhẹ, mọi thứ đều mời mình bước tới.

**Ba hình ảnh phải có trong concept:**

1. Đứng trên Gò Quan Sát nhìn xuống: ruộng rau xanh chia ô, con suối có cối xay gió quay chậm, trang trại mái đỏ ở xa. Cả ba nằm trong một khung hình.
2. Một Goblin nhỏ thó đang chổng mông bới sọt rau trong cổng đá, chưa biết có người sau lưng. Buồn cười, không đáng sợ.
3. Trại Goblin: hàng cọc xiêu vẹo, bếp lửa, đống rau trộm chất cao, cờ rách. Trông như lũ trẻ nghịch dựng lên.

**Bảng màu (tỉ lệ diện tích trên màn hình):**

| Vai | Màu | Mã gợi ý | Tỉ lệ |
|---|---|---|---|
| Nền chính | Xanh cỏ non | #8CCB5E | 50% |
| Nền phụ | Vàng rơm, đất nâu ấm | #E9C46A, #A9743F | 30% |
| Điểm nhấn | Đỏ mái ngói và cà chua | #D9432F | 10% |
| Trời và nước | Xanh da trời nhạt | #BFE6F5 | 10% |

**Ánh sáng và thời điểm:** Tám, chín giờ sáng. Nắng vàng xiên từ Đông, bóng đổ mềm và dài vừa phải. Trời trong, vài cụm mây tròn. Không sương, không tối ở bất kỳ góc nào.

**Chất liệu và hình khối:** Hình khối tròn, thấp, bo góc: đống rơm, tán cây tròn, hàng rào gỗ thấp ngang hông. Gỗ sáng màu, đá cuội tròn, mái ngói đỏ. Tầm nhìn mở, thấy được đường chân trời.

**Khác các map kia ở đâu:** Đây là map duy nhất sáng, ấm và mở hoàn toàn. Mọi map sau đều lấy đi một thứ: Rừng lấy tầm nhìn xa, Đồi Đá lấy màu xanh, Đầm Lầy lấy mặt đất khô, Đỉnh Gió lấy hơi ấm.

**Không vẽ (để khỏi trùng map khác):** Cây cao che trời, vách đá dựng, nước tù, sương, tuyết, đèn đốt ban ngày.

**Ràng buộc đọc gameplay:** Rào yếu trông mục và nứt, khác hẳn tường đá. Quái nổi trên nền cỏ bằng màu thân: Goblin xanh ô liu sẫm hơn cỏ, Lợn Lòi nâu đỏ, Ong vàng sọc đen.

## 15. Ca nghiệm thu bắt buộc

1. Từ thành vào đúng (80; 3,5); không quái nào trong 12 m; không bị đuổi tới Gò Quan Sát.
2. Mọi NPC đứng ngoài móng; Action giao hoạt động.
3. D01: từ OBS_G01, một lần bấm cà chua là ném trúng G01; G01 chạy đủ xa để qua cổng. Lời giải không quả, không Dash làm được trên cảm ứng.
4. GATE_STONE_01, GAP_D02, GAP_D06: không lách qua được khi quái đứng ở anchor; không Dash xuyên thân.
5. D02: Fear một con rồi đi thẳng qua khe thì bị con còn lại đánh; dụ đòn rồi Dash thì qua.
6. D03: không có marker qua cầu gãy. Cầu gỗ qua được không quả. Giao D03 sửa cầu một lần; thoát giữa hoạt cảnh không mất sửa, không cấp trùng thưởng.
7. D04: lợn lòi diễn đúng một lần; cú lao giao cắt rào; rào đổ cả khi player bị húc bay vào.
8. D05: marker dừng ở OBS_05. Lợn Lòi chuồng A không phá được F05; lợn lòi chuồng B không phá được F05X. O05 gây sức ép thật ở vùng dụ nhưng có nhịp nghỉ.
9. D06: ba đoạn làm được không quả; hết máu ở đoạn 3 không dựng lại F06.
10. Mọi rào không vòng được; đất, đá, vách chặn nhìn thấy được.
11. Mọi lối về không vào tầm phát hiện của quái nào. Mọi lối tắt chỉ mở từ sự kiện của nó.
12. FENCE_YARD mở trước D04 không cho vào sân N04. Mang đơn bảng gửi khách nào thì cổng sân của khách đó đóng, giao hoặc hủy thì mở; cổng không đóng khi player đang đứng trong sân.
13. Giao khi bị đuổi không tự xóa mối đe dọa; Action bị đánh trước commit thì hủy đúng.
14. Thưởng, 3 cà chua D01, hạt và 6 ô farm chỉ cấp một lần qua save/load, chết, hủy và nhận lại.
15. 30 và 60 FPS cho cùng khoảng cách, thời gian, cú lao và đạn.
16. Không lùa được quái tới mép vùng rồi chạy thẳng bỏ mọi bài.
17. Trại Goblin: 3 con; vào bằng khe sau lấy được rương với một quả.

### 15.1 Kiểm chứng tiến bộ

- Người thử ném cú đầu tiên trong 2 phút kể từ lúc nhận D01.
- Sau D01, người thử kể được ba vùng mình đã thấy từ gò.
- Ở D02, người thử tự nhận ra một quả không đủ cho hai con.
- Ở D05, người thử giải thích được vì sao chọn chuồng B, hoặc chọn nhầm rồi tự sửa mà không bực.
- Ở D06, người thử tự quyết tiêu quả ở đoạn nào.
- Không bài nào chỉ giải được bằng đứng chịu đòn hoặc ném liên tục. Không kẹt vĩnh viễn vì hết quả.
- Ít nhất một nửa người thử tự lệch tuyến tới một khu tùy chọn trước D06.

## 16. Danh sách duyệt

**Đã duyệt về hướng (29/11):** làm lại sâu; đơn bảng buộc qua một đoạn quen (10.2); khung 160 × 120; ba vùng; sáu đơn ở Đồng Cỏ; hook cà chua ở D01; khoảng 28–32 quái đi theo nhóm; khám phá từ đầu; farm và Lv5 ở D06; không luật mới.

**Cần anh duyệt trong bản này:** tọa độ, tuyến, móng nhà; kiện và vai trò sáu khách; quyết định cho cả 20 quái có mặt từ đầu (9.2); thiết kế hai chuồng của D05; nội dung rương trại; Gold, XP và quả thưởng (Balance mục 8).

**Còn mở:**
1. Thẻ đơn bảng N06 nặng hơn hẳn các thẻ khác (10.2); chưa có số thưởng riêng.
2. Lối về D01 và D04 dài ngang lượt đi. Nếu playtest thấy chán, phương án là cho Portal mở sớm hơn; chưa đề xuất số.
3. Đồng Cỏ giờ là map lớn nhất và đông quái nhất. Rừng, Đồi Đá, Đầm Lầy, Đỉnh Gió vẫn theo khung 100–120 × 80–100 m; chưa rà lại.
4. Phụ thuộc Town Spec: điểm hồi sinh, bố cục farm.

Tài liệu là bản để duyệt, không phải tuyên bố đã nghiệm thu.
