# CHUYẾN HÀNG CUỐI CÙNG — BỘ DESIGN v2 · README & CHANGELOG

**26/11/2026, cập nhật 29/11 (Đồng Cỏ v3, mục 3.6) và 30/11/2026 (M2–M5 và hệ thống, mục 3.8).** Bộ design v2 hoàn chỉnh, đặt trong thư mục riêng. Bộ gốc (`../Chuyen_Hang_Cuoi_*.md`, `../Camera design docs/`, `../UI mockup/`) giữ nguyên, không sửa.

Tiêu chí của đợt này: **vui, thú vị, chặt chẽ, đơn giản**. Mọi thay đổi so với bản gốc nằm ở mục 3, mỗi dòng ghi đổi gì, ở đâu, vì sao. Nội dung không có trong mục 3 thì giữ như bản gốc.

## 1. Các file trong bộ v2

| File | Vai trò | Quan hệ với bản gốc |
|---|---|---|
| `00_TOM_TAT_Duyet_Nhanh.md` | **Đọc đầu tiên.** Tóm tắt để duyệt trong 10 phút: quyết định chính, vui đến từ đâu, đã test gì, còn phải playtest gì | Mới |
| `00_README_Changelog.md` | File này: danh sách file, quy ước, mọi thay đổi | Mới |
| `01_GDD_Master_v2.md` | Luật của mọi system (không chứa số) | Viết lại từ `Chuyen_Hang_Cuoi_GDD_Master.md`: bỏ trùng, áp các thay đổi ở mục 3 |
| `02_Balance_Master_v2.md` | **Nơi duy nhất chứa số** | Viết lại từ `Chuyen_Hang_Cuoi_Balance_Master.md`: điền TBD thành A, thêm quái/quả/economy mới |
| `03_World_v2.md` | Đồ thị 5 map, tiến trình level, chuỗi 26 đơn chính | Mới (bản gốc chưa có) |
| `04_Map_M1_Dong_Co_v3.md` | Map Đồng Cỏ | **Viết lại sâu 29/11** (mục 3.6). Bản v2 và mọi file trước khi sửa lưu ở `_archive/v2_truoc_Dong_Co_v3/` |
| `05_Map_M2_Rung_v2.md` | Map Rừng | Nâng lên chuẩn Đồng Cỏ v3 ngày 30/11 (mục 3.8) |
| `06_Map_M3_Doi_Da_v2.md` | Map Đồi Đá | Như trên |
| `07_Map_M4_Dam_Lay_v2.md` | Map Đầm Lầy | Như trên |
| `08_Map_M5_Dinh_Gio_v2.md` | Map Đỉnh Gió | Như trên |
| `09_NPC_Toan_Game_v1.md` | Danh sách NPC toàn game: chức năng (từ design), cá tính và ngoại hình (đề xuất) | Mới 01/12 (mục 3.13) |
| Camera | Dùng nguyên `../Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md` | Không đổi; số ở `02_Balance_Master_v2.md` mục CAMERA_01 |
| `tests/` | 3 script Python kiểm số và nhất quán: `test_balance.py`, `test_consistency.py`, `test_maps.py`. Chạy `python3 tests/<file>` | Mới |
| HUD mock | Dùng nguyên `../UI mockup/` | Không đổi bố cục; bỏ ý "nút 5 thẻ đơn" không đổi |

## 2. Quy ước (giữ từ bản gốc)

- Master giữ luật, Balance giữ số (dẫn bằng key, vd. `PLAYER_01.dash_distance`), Map Spec giữ tọa độ, kích thước không gian, encounter và cờ lưu.
- Nhãn trạng thái: **K** đã chốt · **B** baseline đã playtest/đồng ý thử · **A** giá trị đề xuất cho build playtest, kèm lý do · **TBD** chưa có. Khác bản gốc: trong v2, phần lớn TBD đã được điền thành **A** kèm lý do để bộ design dùng được ngay; A vẫn cần playtest rồi anh nâng thành B/K.
- Mọi tham số gameplay xuất ra config, không hardcode (giữ Master 16.4 gốc).
- Tọa độ (X; Z), 1 unit = 1 m, gốc Tây Bắc mỗi map.

## 3. Thay đổi so với bản gốc

### 3.1 Đơn giản hóa (bỏ hoặc gộp)

| # | Bản gốc (mục) | v2 | Lý do |
|---|---|---|---|
| C1 | Portal cooldown 600 s (Balance 13) | **Bỏ cooldown.** Giữ nguyên điều kiện mở (không bị tấn công, không làm hành động) và thời gian mở cổng | Hồi sinh đầy máu không phạt nên cooldown dài khiến **cố tình chết** là cách về thành tốt hơn (chính Balance gốc đã ghi rủi ro này). Điều kiện "không bị tấn công" đã đủ chặn dùng Portal để thoát trận |
| C2 | Ghế công viên hồi ½ tim mỗi 30 s (Master 3.3.1, 17.1) | **Bỏ ghế hồi máu. Vào thành (đi bộ qua cổng, Portal, hồi sinh) thì hồi đầy máu ngay.** Công viên giữ làm trang trí | Ghế 30 s/½ tim = 3 phút ngồi cho 3 tim: vừa chán vừa làm chết trở nên lợi hơn đi về. Thành là vùng an toàn duy nhất, "về nhà là khỏe" là luật một câu ai cũng hiểu. Bình máu vẫn là công cụ hồi ngoài thành |
| C3 | Ba cấp nông phẩm mua bằng vàng (Master 5.1.5) | **Bỏ cấp quả.** Hiệu ứng nhiều mục tiêu đến từ **Bom quả** nấu ở Bếp (trứng + quả) — ý tưởng "trứng + cà chua → đạn Fear nhóm" có sẵn ở Master 10 gốc | Cấp 2 "nhiều mục tiêu" làm hỏng mọi puzzle đã cân cho một mục tiêu (vd. một quả hoảng cả O02 và H02 ở D05). Bom quả là vật phẩm tiêu hao có giá, người chơi chọn dùng ở đâu, và nối Farm + Chăn nuôi + Craft vào Combat bằng một luật |
| C4 | Hiệu ứng Gây hấn + combo C02 (Master 5.1.3, 5.3) | **Bỏ khỏi v2** (ghi backlog) | Chưa có quả, chưa có hành vi, chưa có combo hoàn chỉnh; giữ lại chỉ làm tài liệu dài hơn. Bom cà chua đã cho "hoảng cả nhóm" — kết quả người chơi thấy của C02 |
| C5 | Set bonus trang bị (Master 8.4) | **Bỏ.** Giữ 4 slot (mũ, áo, găng, giày), mỗi món **một** thuộc tính, 2 bậc (đồng, sắt) | Set bonus nhân số tổ hợp cần cân và bắt người chơi so bảng. Trang bị là nguồn sức mạnh phụ (K gốc), một thuộc tính/món đủ đọc ngay trên icon |
| C6 | Ba lô giới hạn theo số ô, nâng số ô bằng vàng; hủy đồ (Master 8.5, 8.6.8) | **Ba lô không giới hạn số loại; mỗi loại có trần cộng dồn**, nâng trần bằng vàng. Bỏ hủy đồ (bán vẫn giữ) | Sắp ô đồ trên mobile là việc vặt, không phải quyết định thú vị. Trần cộng dồn vẫn giữ trục nâng cấp bằng vàng và chặn tích trữ vô hạn đạn |
| C7 | Thú chăn nuôi N lượt rồi rời đi + Thịt chung; kho thú (Master 9.2) | **Thú ở lại vĩnh viễn**, cho sản phẩm mỗi lượt khi được cho ăn. Bỏ Thịt chung, bỏ kho thú. Chuồng nhốt ngoài map là **điểm cố định**, cứu một lần | Vòng "thú rời đi" chỉ tồn tại để buộc cứu lại, nhưng gây cảm giác mất mát và thêm kho thú để quản lý. Cứu cố định biến mỗi chuồng thành phần thưởng khám phá rõ ràng, dễ đặt trong Map Spec |
| C8 | Hai shop (nông sản, vật phẩm) (Master 11) | **Một Chợ, hai quầy cạnh nhau** (một NPC mở một UI có 2 tab) | Ít địa điểm phải nhớ trong thành; nội dung bán giữ nguyên |
| C9 | Điểm tài nguyên xuất hiện ngẫu nhiên (Master 7.6) | **Điểm cố định do Map Spec đặt**, hồi lại sau mỗi lần player vào map từ thành nếu đã đủ thời gian chơi | Ngẫu nhiên mâu thuẫn với luật "không spawn lên đường bắt buộc" và khó cân. Điểm cố định để designer đặt phần thưởng đúng chỗ khám phá (hốc, đường vòng) |
| C10 | XP từ farm/chăn nuôi/craft "không đáng kể" (Master 3.2) | **Chỉ giao đơn cho XP.** Hoạt động khác 0 XP | Cùng mục tiêu với bản gốc nhưng không cần tham số `side_xp_share_max` và script kiểm riêng |
| C11 | Đơn có giờ là một loại đơn riêng (Master 12.6) | Có giờ chỉ là biến tố **Gấp** trên đơn bảng; đơn chính không có giờ | Đơn chính là bài học, không nên thêm áp lực giờ. Luật đồng hồ giữ nguyên cho biến tố Gấp |

### 3.2 Làm rõ (luật mơ hồ → luật một câu)

| # | Bản gốc | v2 | Lý do |
|---|---|---|---|
| R1 | Blind: "mất khả năng nhìn và nhắm, vẫn di chuyển, ra đòn"; mức suy giảm TBD (Master 5.1.4) | **Blind = quái không thấy player.** Đang đuổi thì mất dấu ngay (hiện ?, tìm quanh chỗ cũ); không phát hiện mới trong thời gian Blind; đòn đang lấy đà vẫn ra theo hướng đã khóa. Thân vẫn chắn đường | Một câu, đọc được bằng mắt (lát chanh che mắt), và khác hẳn Fear: Fear làm quái **rời chỗ**, Blind để quái **ở yên** nhưng không thấy mình — người chơi phải đi vòng qua thân nó |
| R2 | Dưa hấu trúng trực tiếp: mục tiêu chính có Ướt không? (Master 5.5) | **Có.** Ướt là **dấu trạng thái**, không phải hiệu ứng điều khiển: sống song song với Stun/Fear/…, không bị luật "đến sau thay thế" xóa | Giữ đường tạo C03 lên chính con bị choáng; luật thay thế chỉ áp cho hiệu ứng điều khiển hành vi |
| R3 | Combo đảo thứ tự TBD (Master 5.3.1) | **Không có combo đảo.** Fear rồi Slow = Slow thay Fear; Điện rồi Ướt = Ướt mới, không lan | Đúng luật thay thế đã có; không để người chơi đoán |
| R4 | Ớt có hành vi ngẫu nhiên | **Ớt không bao giờ là lời giải bắt buộc**; là quả "tìm được", dùng cho lời giải nhanh tùy chọn | Ngẫu nhiên vui khi chơi tự do nhưng không đáng tin cho bài bắt buộc |
| R5 | Đẩy bí ngô: hướng đẩy chưa rõ (Master 5.4.3) | **Hướng đẩy = hướng từ player tới quái lúc quả rời tay** | Người chơi điều khiển được bằng chỗ đứng, giống bài dụ lợn lòi — đứng đâu quyết định kết quả |
| R6 | Cooldown bình qua chết/chuyển map (Master 8.2) | Cooldown bình **chạy theo đồng hồ chơi**, giữ qua chết, chuyển map, save/load | Một luật cho mọi bộ đếm (đồng hồ chơi đã là K) |
| R7 | Lưu ở server hay client (Master 18.1) | **Lưu offline trên máy** cho bản đầu; tự lưu sau mỗi lần giao, chuyển map, nhận/hủy đơn | Single-player, chỉ một loại tiền, chưa có mô hình kiếm tiền → không cần server; thêm cloud save sau không đổi luật gameplay |
| R8 | Thoát app ngoài thành (Master 18.2, P) | **Mở lại ở cửa vào của map đang đứng**, giữ máu, đơn, kiện, đồ; quái về chỗ canh; cầu/rào/cổng giữ trạng thái | Duyệt đề xuất P có sẵn; đơn giản, không cho lợi dụng (quái reset nhưng player cũng về cửa) |

### 3.3 Thêm mới (lấp chỗ trống)

| # | Nội dung | Ở đâu | Lý do |
|---|---|---|---|
| N1 | 4 map mới: Rừng, Đồi Đá, Đầm Lầy, Đỉnh Gió; đồ thị thế giới hai nhánh | `03_World_v2.md`, `05`–`08` | Yêu cầu 5 map ngoài thành |
| N2 | 4 quái mới: Sói, Tê Giác Đá, Ếch đầm, Lính gác — mỗi loài thêm đúng một luật so với quái cũ | Master v2 mục 6, Balance v2 | Mỗi quả mới cần một "câu hỏi" làm nó cần thiết (World 3.2) |
| N3 | Chuỗi 26 đơn chính (25 ở bản 26/11; Đồng Cỏ v3 thêm D06), đơn bảng lặp lại, đơn sản xuất, biến tố Gấp/Dễ vỡ | World 5, Master v2 mục 12 | Bản gốc không có gì để chơi sau D05 |
| N4 | Craft đầy đủ v1: Bếp (món giao + Bom quả), Thợ rèn (trang bị) | Master v2 mục 10, Balance v2 | Bản gốc gần trống |
| N5 | Danh mục trang bị v1 (8 món) | Master v2 mục 8, Balance v2 | Bản gốc chưa có món nào |
| N6 | Bảng XP/level 1–20, tim theo level, economy (giá, thưởng, nâng cấp) | Balance v2 | Bản gốc toàn TBD |
| N7 | Mọi tham số hiệu ứng/combo điền A | Balance v2 | Cần số để greybox và cân puzzle của 4 map mới |
| N8 | Sợi chỉ cốt truyện nhẹ "kiện niêm phong" | World 6 | Tên game hứa một chuyến hàng cuối; chi phí thấp, cho mục tiêu dài hạn |

### 3.4 Luật chung gộp từ 4 Map Spec (v2.1)

Khi viết map, người viết phải tính khoảng cách và thời gian bằng số, và gặp những chỗ luật gốc chưa đủ. Các luật dưới đây được nâng thành luật chung cho mọi map để không map nào tự quyết khác map khác.

| # | Luật | Ở đâu | Lý do |
|---|---|---|---|
| L1 | Mất tầm nhìn: quái chạy tới **điểm thấy player lần cuối**, tìm ở đó, rồi về; không đoán hướng | Master 6.1, Balance 2 | Nấp sau bụi/vách là lời giải đọc được. Mọi bài Rừng dựa trên luật này |
| L2 | Mọi quái **đứng yên khi lấy đà**; riêng Sói bám theo 0,25 s đầu rồi khóa | Master 6.1, 6.6, Balance 2, 4.1 | Đòn đọc được. Nếu Sói cũng đứng yên thì chạy thẳng né mọi cú vồ và luật "Sói nhanh hơn player" mất nghĩa |
| L3 | **Chắn thân:** thân quái là hình tròn; khe < 0,7 m (vai player) không lọt; quái đang nằm vẫn chắn | Master 5.1.4, 6.1, Balance 1, 2 | Cần để đo "một tê giác bịt khe 2 m" bằng số; một luật cho đứng và nằm |
| L4 | `return_home_speed` 3 m/s chung; Tê Giác 2 m/s cho mọi lần về | Balance 2, 4.2 | Bản gốc chỉ có số cho Tê Giác; cửa sổ "cắt đuôi rồi quay lại" cần số |
| L5 | Tù và: lính được gọi chạy tới chỗ thổi (được vượt leash), không gọi dây chuyền; Slow không hủy tù và; Blind không báo bạn | Master 6.9, 5.1.4, Balance 4.4 | Người chơi đếm được hậu quả của **một** lần sai; Slow không ngăn hành động nên không hủy là nhất quán |
| L6 | Ếch: vòng khóa ở 0,6 s, đập ở 1,5 s; nhảy về lá súng sau mỗi đòn | Master 6.8, Balance 4.3 | Vùng nguy hiểm luôn là vòng quanh lá súng, đọc từ xa. Hệ quả: người đang chạy không bị trúng, map phải tạo lý do để chậm lại |
| L7 | Thời lượng tương tác Khóa: hái 1,0 s, rương 1,0 s, mỏ 1,2 s, chuồng 1,5 s, cống 1,0 s. Hái dại cho 2 quả. **Rương không cho vàng** | Balance 11.1 `INTERACT_01` | Chuồng 1,5 s là con số làm bài FOR_03 có nghĩa: Slow không đủ, Fear đủ |
| L8 | W6 từ M4 trở đi: lời giải chỉ dùng quả **Chợ luôn bán** (cà chua, bơ, dưa hấu, bí ngô) cũng tính là an toàn | World 1 | Quả mua được thì không thể kẹt. Ép thêm lời giải tay không ở map cuối làm bài gượng |
| L9 | Sói đi 1–2 con, Tê Giác 1–4 con | Balance 4.1, 4.2 | Một con ở bài dạy, nhiều con ở bài thi |

### 3.5 Giữ nguyên có chủ đích

Control (joystick, nút Dash/Action gộp, ném chạm/giữ, queue 1 lệnh), Dash, luật ném và chọn mục tiêu, luật hiệu ứng/thay thế/vùng, VFX và vòng đời dấu vết, AI quay về, camera BACK, đồng hồ chơi, flow nhận/giao/hủy/chết của đơn. Đây là các phần đã chặt hoặc đã playtest; sửa chúng không làm game đơn giản hơn.

### 3.6 Đồng Cỏ v3 (29/11/2026) — làm lại mở đầu game và map M1

Anh duyệt phương án "Làm lại sâu" sau buổi review 29/11. Lý do: bản v2 cả map 5 quái, mỗi đơn một encounter, tuyến chạy thuần 11–19 s, cú ném đầu tiên chờ tới đơn thứ ba, mỗi bài học hỏi một lần, cấm khám phá.

| # | Quyết định cũ bị ghi đè | v3 | Ở đâu |
|---|---|---|---|
| V1 | Khung Đồng Cỏ 100 × 80 m | 160 × 120 m, ba vùng: Đồng Bắc, Bờ Suối Cối Xay, Trang trại Đông | Map Đồng Cỏ 3 |
| V2 | D01 giao trong thành, không combat; cà chua đầu tiên là thưởng D02 | Sáu đơn D01–D06 đều ở Đồng Cỏ; nhận D01 được 3 cà chua; Goblin trộm rau ở cổng vườn, cú ném đầu cách cổng thành 68 m | Master 12.8, Map Đồng Cỏ 10, Balance 8 |
| V3 | 5 quái, bật dần theo đơn | 30 quái (14 Goblin, 9 Ong, 7 Lợn Lòi) có mặt từ đầu; 15 trên tuyến bắt buộc (1/2/3/1/3/5), 15 ở bốn khu tùy chọn | Map Đồng Cỏ 9 |
| V4 | Không thu thập, không nhánh phụ trong chuỗi đầu | Khám phá từ D01: cà chua dại, rương trong trại Goblin và vườn ong, lối tắt tự mở qua bãi lợn lòi | Map Đồng Cỏ 10.1, Master 7.4 |
| V5 | Farm và Lv5 ở D05 | Ở D06. Chuỗi chính 26 đơn; mọi mốc "đảm bảo sau đơn thứ N" từ Lv5 lùi một đơn; Lv4 = 60 XP | Balance 8, 12; World 4 |
| V6 | Thưởng D01–D05: 20/30/40/50/60 Gold, 10/15/20/25/30 XP | D01–D06: 20/30/35/40/45/60 Gold, 10/15/15/20/20/20 XP; 2 cà chua mỗi đơn D02–D05 | Balance 8 |
| V7 | EXIT_HILLS_E (100;50), EXIT_TOWN_N (50;0) | (160;56) và (80;0); EXIT_FOREST_W giữ (0;56) | Map Đồng Cỏ 4, World 2, Map Đồi Đá 4 |
| V8 | G01 không chắn nổi hành lang 5,5 m (lỗi đã ghi trong v2) | Cổng đá 2 m và lối đá đôi 3,4 m: thân Goblin chắn kín, kiểm bằng luật chắn thân | Map Đồng Cỏ 8.3 |

Không thêm luật nào. Báo động cả nhóm vẫn là luật riêng của Lính gác.

**Bốn map còn lại** đã nâng lên cùng chuẩn ngày 30/11 (mục 3.8).

**Đơn bảng buộc qua một đoạn quen (anh chốt 29/11):** mang đơn bảng gửi khách nào thì cổng sân của khách đó đóng tới khi giao hoặc hủy. Luật ở Master 12.10; Đồng Cỏ đã khai báo cổng và nhóm quái cho từng khách (Map Đồng Cỏ 10.2). Bốn map còn lại khai báo ngày 30/11 (mục 3.8).

### 3.8 Hoàn thiện M2–M5 và các hệ thống (30/11/2026)

Anh chọn phương án "Giữ lõi, mở rộng quanh nó": encounter lõi đã kiểm bằng mô phỏng giữ nguyên tọa độ, khung map nới rộng, thêm khu tùy chọn và nhóm quái, mọi quái có mặt từ lần tải đầu. Bản trước khi sửa lưu ở `_archive/truoc_hoan_thien_2026-11-30/`.

| # | Trước | Sau | Ở đâu |
|---|---|---|---|
| H1 | Bốn map khung 100–120 × 80–100 m, 9–17 quái, bật dần theo đơn | Rừng 160 × 100 (25 quái), Đồi Đá 150 × 120 (30), Đầm Lầy 140 × 120 (32), Đỉnh Gió 140 × 120 (33). Mọi quái có mặt từ đầu | Map M2–M5 mục 3, 8; World "Chuẩn map" |
| H2 | Không có khu tùy chọn | Mỗi map ba khu tùy chọn có rương, điểm tài nguyên hoặc lối tắt (Rừng: Trại Trộm Gỗ, Hang Sói Đôi, Vườn Bơ Ong; Đồi Đá: Thung Lũng Tê Giác, Mỏ Đá Cũ, Mỏm Cần Trục; Đầm Lầy: Đầm Sen, Gò Hoang; Đỉnh Gió: Tiền Đồn Đông, Rừng Thông Sói, Ao Tuyết) | Map M2–M5 mục 9–10; bảng rương ở Balance INTERACT_01 |
| H3 | Không có điểm quan sát | Mỗi map có điểm quan sát đầu map (OBS_HUB) và trước mỗi khu tùy chọn, đều ngoài tầm phát hiện | Map M2–M5 |
| H4 | Luật đơn bảng (Master 12.10) chỉ khai báo ở Đồng Cỏ | Cả năm map có bảng khách, cổng đóng, nhóm quái phải qua, thời gian Gấp | Map M2–M5 mục 11; Master 12.10 |
| H5 | Fear: chạy trốn ngay 15 m | Fear: đứng hình 0,4 s rồi chạy trốn 13 m, tổng thời gian không đổi (nhãn A; có ảnh hưởng gameplay) | Balance FX_FEAR, THROW_FEEL_01 |
| H6 | Số cảm giác ném chỉ nằm trong `Prototype_Nem_Tham_So.md` | Balance mục 5.1 `THROW_FEEL_01`, toàn bộ nhãn A | Balance 5.1; Master 5.2.1 |
| H7 | Chưa có luật khi mục tiêu biến mất hoặc khuất tường lúc quả đang bay | Quả vẫn bay tới vị trí cuối của mục tiêu; tường hoặc thân quái khác chắn thì vỡ tại đó; mục tiêu hết hợp lệ thì quả rơi tại chỗ, không hoàn quả (nhãn A) | Master 3.5.2 |
| H8 | Khoảng 30 chỗ TBD hoặc lệch nhau trong Master (3.5, 3.6, 3.8.3, 4.5–4.7, 5.x, 6.1.1, 8.1–8.2, 11, 12.x) | Đã điền hoặc sửa cho khớp Balance; thêm `INTERACT_01.action_approach_limit` | Master, Balance |
| H9 | Người gác cống nằm trong nhóm khách đơn bảng Đầm Lầy | Bỏ khỏi nhóm đơn bảng (sân không có cổng để đóng) | Map Đầm Lầy 11 |
| H10 | Đồng Cỏ 30 quái (15 bắt buộc, 15 tùy chọn) | 20 quái: tuyến bắt buộc giữ 15, khu tùy chọn còn 5 (trại 3 Goblin, vườn 1 ong, bãi 1 lợn lòi, ruộng hoang không quái). Anh chốt 30/11: map mở đầu chỉ 15–20 con | Map Đồng Cỏ 9.1, 10.1; World "Chuẩn map" |

**Chưa mô phỏng:** các khu tùy chọn mới chỉ kiểm hình học (ngoài tầm phát hiện của mọi tuyến đơn chính và lối về), chưa chạy mô phỏng đuổi bắt như encounter lõi. Cần greybox.

### 3.9 Lớp v3: 37 đơn, mạng đường, Boss, kiện có tính chất (30/11/2026)

Anh chốt trong ngày 30/11: số đơn tăng dần **6/7/7/8/9 = 37**; map lớn dần, quái nhiều và đa dạng dần; mỗi map có màu art riêng; bốn map sau có Boss canh đơn cuối và mini Boss canh rương hoặc gia súc, mánh đi từ các quả đang có; Đồng Cỏ không Boss và chỉ 15–20 quái; đường đi là mạng "mở ở giữa, khóa ở nút". Anh duyệt khung (`Khung_37_don_Boss.md`) và mẫu Rừng, rồi giao em tự quyết ba map còn lại.

| # | Trước (bản 3.8) | Sau | Ở đâu |
|---|---|---|---|
| L1 | 26 đơn (6/5/5/5/5) | **37 đơn (6/7/7/8/9)** | World 4, 5; Balance 8, 12; Map M2–M5 mục 9 |
| L2 | Khung 160×100, 150×120, 140×120, 140×120 | Rừng 160×135, Đồi Đá 180×120, Đầm Lầy 200×130, Đỉnh Gió 220×120 | Map M2–M5 mục 3 |
| L3 | Quái 25/30/32/33 | **28/28/36/44**, số loài 4/4/5/7 | Map M2–M5 mục 8; World 2 |
| L4 | Mỗi khách một tuyến dẫn | **Mạng đường**: bảng đoạn (6.1), bảng lối tới từng khách (6.2), vùng mở (6.3) ở cả bốn map | Master 12.12; Map M2–M5 mục 6 |
| L5 | Không Boss | Boss: Bạc Lưng (Rừng), Sừng Đá (Đồi Đá), Ộp Đại (Đầm Lầy), Đội Trưởng Đèn (Đỉnh Gió). Không máu, ba khóa, sân có quả mọc lại | Map mục 9; Balance 4.5, 4.8, 4.10, 4.12 |
| L6 | Không mini Boss | Lợn Nanh, Tê Giác Đen, Goblin Thầy Cúng, Cặp Sói Tuyết: một khóa, canh rương | Map mục 9; Balance 4.6, 4.9, 4.11, 4.13 |
| L7 | Kiện không có tính chất | Có mùi, nặng, sợ ướt, phát sáng; map cuối ghép hai tính chất | Master 12.12; Balance 4.7 |
| L8 | Không có lội nông | Địa hình lội nông (đi được, không Dash, chậm 20%) ở Đầm Lầy và Ao Tuyết | Map Đầm Lầy 3; Balance 11.1 |
| L9 | Lính bị Ướt không đổi gì | Lính bị Ướt thì đèn lồng tắt 6 s, vòng nhìn còn 3 m | Balance 4.4; Map Đỉnh Gió 9.7 |
| L10 | Cửa vùng mở sau FOR_05, HIL_05, SWA_05 | Mở sau đơn Boss: **FOR_07**, **HIL_07 và SWA_08** | World 2 |
| L11 | Mốc XP Lv6–20: 200…1850 | 250…2950; XP mỗi đơn theo tier giữ nguyên | Balance 12; World 4 |
| L12 | Không có art direction theo map | Mỗi map một mục 11.1 (Đồng Cỏ 14.1) và bảng so sánh năm map | Map Spec; World 3.1 |
| L13 | Không có ảnh bố cục | Bốn ảnh sinh từ chính bảng tọa độ: `anh/Bo_cuc_Map_*_v3.png` | Thư mục `anh/` |

**Các chỗ em tự quyết (anh giao 30/11), gom lại. Chi tiết và cách đảo ở mục cuối từng Map Spec (Rừng 14.4b, Đồi Đá 14.6, Đầm Lầy 14.4, Đỉnh Gió 14.1).**

| Map | Em chọn | Khác khung đã duyệt ở đâu |
|---|---|---|
| Cả bốn | Đơn mới nối **sau** năm đơn cũ, giữ ID cũ (riêng Đỉnh Gió: bốn đơn mới nằm giữa PEA_04 và PEA_05) | Khung xếp đơn kiện đặc biệt xen giữa các đơn cũ |
| Cả bốn | Đơn Boss không thưởng thêm vàng; thưởng là mở vùng và lối tắt | Khung chưa nói |
| Đồi Đá | Khung 180 × 120; 28 quái (v2 có 30) với Goblin là loài thứ tư; cửa Bắc mở sau Boss; xe goòng làm lối tắt | Khung ghi 21.600 m², em giữ diện tích |
| Đồi Đá | Boss chỉ đòi cà chua và bí ngô (không Bơ) | Khung có Bơ; người đi Đồi Đá trước có thể chưa có |
| Đầm Lầy | Thêm **lội nông**; kiện sợ ướt chỉ chặn lội nông | Khung ghi "không lội nước" khi map chưa có nước lội được |
| Đầm Lầy | SWA_06 là bài "chuẩn bị đường khô trước khi nhận kiện" với một cống | Khung ghi "chọn thứ tự hạ ba cống"; cống một chiều nên bài thứ tự vô nghĩa hoặc gây kẹt |
| Đầm Lầy | SWA_07 khó vì mất Dash, không phải vì ếch đập trúng | **Khung ghi sai:** mang nặng còn 4,4 m/s, vẫn thoát vòng bóng (cần 2,1 m/s) |
| Đầm Lầy | Boss không đòi bí ngô; bị điện thì tự nhảy khỏi bánh xe | Khung có bước bí ngô; người tới Đầm Lầy có thể chưa đi Đồi Đá |
| Đầm Lầy | Bỏ đàn 5 ếch Đầm Sen, GH3, GH4, OH1; ba chuyến đò làm lối tắt | Để giữ đúng 36 quái |
| Đỉnh Gió | Khung 220 × 120 | Khung ghi 220 × 140; cửa Đồi Đá đã nằm ở mép Nam |
| Đỉnh Gió | Kiện phát sáng: vòng đèn × 1,5 và bóng đèn không che | Khung chỉ ghi "thấy xa hơn" |
| Đỉnh Gió | Dốc Đông nối tầng A lên C (khóa tới PEA_06); PEA_05 có lối vòng Đông | Mới |
| Đỉnh Gió | Boss ba khóa theo nhóm, khóa giữ tới khi rời map; khóa cuối là dưa → chanh → nho | Khung ghi ba bước liền nhau; ngủ chỉ 8 s nên không làm liền được |
| Đỉnh Gió | Rút tuyến tuần GE3; rương hạt nho dời về ổ Sói Tuyết | Mới |

**Chưa mô phỏng, chỉ kiểm hình học:** toàn bộ đoạn đường mới, mọi Boss và mini Boss. Ba chỗ rủi ro nhất cho prototype: (1) AI "bước tới mồi rồi quay sườn" của Sừng Đá; (2) ếch con đáp cạnh Ộp Đại ở Khóa 2; (3) thời gian đổi quả thật ở Khóa 3 của Đội Trưởng Đèn. Mỗi chỗ đã ghi phương án lùi trong Map Spec.

**Việc mở cần anh quyết:** vàng đơn chính lên 5.810 so với tổng chi 6.260, đơn bảng gần như không còn cần cho nâng cấp (Balance 8). Em khuyên tăng giá nâng cấp khoảng 1,5 lần; chưa đổi vì là số anh đã duyệt.

**Chưa làm:** bảng đơn bảng (mục 11 mỗi map) cho 11 khách mới; quà đồ riêng cho 11 đơn mới.

### 3.10 Chín loài thêm: nhìn là biết dùng quả gì (30/11/2026)

Anh chốt 30/11: quái mỗi map chưa đa dạng; giữ số quái, thêm loài; **bỏ nguyên tắc "mỗi map một loài mới, mỗi loài một luật"** (quyết định lớn số 1 của bản v2, phần quái); thêm chín loài kể cả một loài cho Đồng Cỏ; nhìn là biết dùng quả gì; một số con phải dùng hai quả.

| Map | Loài thêm | Nhìn thấy gì | Quả | Số con | Thay vai cho |
|---|---|---|---|---:|---|
| Đồng Cỏ | Sóc Trộm Hạt | Mắt to, giật mình | Cà chua | 1 | Goblin bếp lửa trại (tùy chọn) |
| Rừng | Nhím Rừng | Cục tròn đầu rãnh dốc | Bơ | 2 | Goblin cổng đá K3, Goblin cổng trại |
| Rừng | Gấu Mật | Mõm dính mật, há miệng đón quả | **Bơ rồi cà chua** | 2 | Goblin cầu ván FOR_05, Goblin giữ rương trại |
| Đồi Đá | Tê Giác Non | Chưa có sừng, mắt to | Cà chua | 2 | Tê Giác khe V1, Goblin cổng đá Bãi Chăn |
| Đồi Đá | Rùa Đá | Mai nặng cạnh hốc, thò đầu hít | **Cà chua rồi bí ngô** | 2 | Tê Giác khe V2, Tê Giác khe Ớt |
| Đầm Lầy | Cua Đầm | Mai cứng, càng che mắt | Dưa hấu | 2 | Hai Ếch trên ván đơn |
| Đầm Lầy | Cá Sấu Bùn | Bùn khô nứt, lộ vảy ướt | **Dưa hấu rồi chanh** | 1 | Lợn Lòi Bãi Bùn |
| Đỉnh Gió | Cáo Tuyết | Ngáp, lim dim cạnh lửa | Nho | 2 | Hai Lính Tiền Đồn Đông |
| Đỉnh Gió | Cú Tuyết | Lông khô xù, nhắm một mắt | **Dưa hấu rồi nho** | 2 | Hai Ong Ao Tuyết (tùy chọn) |

| # | Thay đổi | Ở đâu |
|---|---|---|
| S1 | Ngôn ngữ hình ảnh sáu dấu hiệu ứng với sáu quả; bảng chín loài | Master 6.10 |
| S2 | Số của chín loài, mỗi loài dùng lại bộ số của một loài gốc | Balance 4.14–4.23 |
| S3 | Bảng "quái hai quả"; **không thêm combo hệ thống** (C01 và C03 vẫn là hai combo duy nhất) | Balance 7, Master 5.3.1, 5.4.2 |
| S4 | 16 quái đổi vai, anchor giữ nguyên, tổng mỗi map không đổi | Mục "Loài thêm" trong năm Map Spec (M1 9.5, M2 9.9, M3 9.9, M4 9.12, M5 9.12) |
| S5 | Năm phép kiểm mới: đủ 9 loài và 16 con; không đơn nào mà mọi lối đều qua quái hai quả; cửa sổ đi qua và cửa sổ nối quả | `tests/test_maps.py` |

**Chỗ em làm khác với bảng đã báo anh trước khi viết:** Gấu Mật dựng trên AI Goblin (không phải Lợn Lòi); Cáo Tuyết dùng tầm và leash của Lính (không phải Sói); Rùa Đá và Cú Tuyết dùng chuỗi hai quả riêng của loài thay vì thêm combo vào catalog, vì combo hệ thống sẽ áp cho mọi loài và phải cân lại cả game; Rừng bớt Goblin chứ không bớt Sói. Lý do từng chỗ ở mục ghi chú cuối mỗi Map Spec.

**Còn mở:** 16 trên 156 quái là ít; ba loài mới chỉ có ở khu tùy chọn hoặc một con (Sóc Trộm Hạt, Cú Tuyết, Cá Sấu Bùn). Muốn dày hơn thì phải viết lại một số bài lõi đã duyệt, hoặc đưa loài thêm vào đơn bảng. Chưa mô phỏng, chưa playtest; chưa có concept art cho chín loài.

### 3.11 Quái không dùng gia súc, gia cầm; thẻ tính cách cho mọi loài (30/11/2026)

Anh chốt 30/11: quái phải là thú rừng hoặc quái vật, vì người chơi nuôi Gà và cứu Bò, Cừu về nuôi nên dễ nhầm; mỗi loài phải có tính cách và dấu hiệu khớp mechanic. Anh duyệt Lợn Lòi cho Heo rừng.

| Tên cũ | Tên mới | Balance ID cũ → mới | Ở đâu |
|---|---|---|---|
| Heo rừng | **Lợn Lòi** | BOAR_MEADOW_01 (giữ) | Cả năm map |
| Mini Boss Heo Nanh | **Lợn Nanh** | BOAR_TUSK_FOREST_01 (giữ) | Rừng |
| Dê núi | **Tê Giác Đá** | GOAT_HILLS_01 → RHINO_HILLS_01 | Đồi Đá, Đỉnh Gió |
| Dê Non | **Tê Giác Non** | KID_HILLS_01 → RHINO_CALF_HILLS_01 | Đồi Đá |
| Mini Boss Dê Đen | **Tê Giác Đen** | GOAT_BLACK_HILLS_01 → RHINO_BLACK_HILLS_01 | Đồi Đá |
| Boss Sừng Đá | Sừng Đá (giữ tên, nay là tê giác chúa) | GOAT_ALPHA_HILLS_01 → RHINO_ALPHA_HILLS_01 | Đồi Đá |
| Gà Rừng | **Sóc Trộm Hạt** | CHICKEN_MEADOW_01 → SQUIRREL_MEADOW_01 | Đồng Cỏ |
| Chó Canh | **Cáo Tuyết** | HOUND_PEAK_01 → FOX_PEAK_01 | Đỉnh Gió |

- **Chỉ đổi tên, hình và mô tả.** Mechanic, số, tọa độ và mọi bài đã duyệt giữ nguyên; mã instance (G01, H05, GR1, CC1…) giữ nguyên. Vì thay tên hàng loạt, các dòng lịch sử ở mục 3.1–3.10 trên đây cũng hiện tên mới.
- **Thẻ loài:** Master 6.11, một dòng cho mỗi trong 16 loài, 4 mini Boss, 4 Boss: tính cách, dấu hiệu luôn thấy, việc làm lúc nghỉ, mechanic mà dấu hiệu báo trước.
- **Em tự quyết:** khách HIL_02 "Người chăn dê" thành **Người chăn cừu** và cột chuông Bãi Chăn thành chuông chăn cừu, vì không còn dê và Đồi Đá là nơi cứu Cừu; Thung Lũng Dê thành Thung Lũng Tê Giác; ba vật thể GOAT_PASS, GOAT_NICHE, GOAT_BULGE ở Đỉnh Gió thành RHINO_*.
- **Còn lệch, chưa sửa:** ở Đồng Cỏ D05 Lợn Lòi vẫn đứng trong "chuồng A, chuồng B". Lợn rừng trong chuồng đọc ra vật nuôi; nên đổi thành "bãi quây" hoặc "hố bẫy" nhưng đó là bài anh đã duyệt nên em để nguyên chờ anh.

### 3.12 Quái khắc chế lẫn nhau: ba luật và chọc tổ ong (30/11/2026)

Anh yêu cầu 30/11: quái phải khắc chế được nhau để người chơi tìm lời giải (ví dụ dụ gấu tới tổ ong), có dấu hiệu để người chơi thử, và rà lại vị trí quái. Sau đó anh thêm: ném quả vào tổ ong thì đàn ong bám theo người chơi và đốt quái ở gần hoặc chạy sau lưng.

| Việc | Ở đâu |
|---|---|
| Ba luật, ba lớp dấu hiệu, bảng T1–T12, ai bị ong đốt và ai không | Master 6.12 |
| 33 con số (`MONSTER_INTERACT_01`) | Balance 4.24 |
| Từng cặp: instance, khoảng cách, dấu hiệu tại chỗ, vật thêm, lần đầu tự diễn | Map Spec: M1 9.6, M2 9.10, M3 9.10, M4 9.13, M5 9.13 |
| Phép kiểm khoảng cách từng cặp | `tests/test_maps.py`, khối "Quái khắc chế lẫn nhau" |

**Đổi trên map:**

- **Dời một con:** Đầm Lầy, ếch M2 từ (111;68) ở ván trạm cân sang (90;93) sát cua CU1 ở ván đơn, đổi mã thành EV1. Số quái và số loài của map không đổi.
- **Đổi kích thước:** tổ ong từ Rừng trở đi là tổ lớn, gấp ba tổ Đồng Cỏ (báo "có cả đàn").
- **Thêm vật:** cọc tổ mục ở O05 (Đồng Cỏ) và OS1 (Đầm Lầy); giàn thịt khô ở (128;24) Rừng; giàn xúc xích ở (102;108) Đỉnh Gió; vệt mật, cọc gai ong, tảng đá vết sừng, bảng gỗ hình sói, lông cú làm dấu hiệu.
- **Không dời** con nào khác: 10 cặp còn lại đã nằm trong tầm sẵn.

**Em tự quyết, anh chưa duyệt:**

- Chọn cặp nào ở map nào; mỗi luật chỉ một cách dùng mỗi map.
- T9 dùng mini Boss Tê Giác Đen (6 s, bằng lời giải mồi của nó); Boss không tham gia luật nào.
- T12: tổ Đồng Cỏ là tổ nhỏ không có đàn; Lính, Tê Giác, loài có mai, gai, bùn không bị đốt; ếch đớp ong thay vì chạy; đàn đi tối đa 25 m, tổ nghỉ 60 s.
- Gấu Mật ở Trại Trộm Gỗ đổi mô tả từ "bị xích" sang "được nuôi bằng mật" để nó chạy được khi bị ong rượt.

**Chưa làm:** chưa mô phỏng, chưa playtest. AI "bỏ chỗ đi theo thứ khác" và đàn ong bám người là hành vi mới, cần prototype. Chưa tính lại độ khó từng đơn sau khi có lời giải không tốn quả.

### 3.13 Danh sách NPC toàn game và ba điểm cốt truyện (01/12/2026)

Anh yêu cầu gộp mọi NPC thành một danh sách có chức năng, cá tính và ngoại hình. File mới `09_NPC_Toan_Game_v1.md`: 41 nhân vật người (37 khách, ba NPC trong thành, một lính gác cổng) và ba loài vật nuôi.

**Anh chốt ba điểm, đều chỉ đổi lời kể:**

| Điểm | Nội dung | Ghi ở |
|---|---|---|
| Trại Canh | Hải đăng tắt thì trại có lệnh "không ai được lên đỉnh"; lính làm đúng lệnh, khách trong trại lén đặt hàng | Map Đỉnh Gió mục 2, World 6 |
| Kiện niêm phong | Chứa thấu kính đèn hải đăng | World 6, Map Đỉnh Gió mục 2 |
| Chuồng của N05 | Chuồng trống bị Lợn Lòi hoang chiếm; cám cho đàn gia súc sắp về; bỏ chi tiết thả lợn lòi con | Map Đồng Cỏ D05, Master 12.8 |

**Em tự đề xuất, anh chưa duyệt:** toàn bộ cá tính và ngoại hình; sáu dáng gốc dùng chung; thợ săn Đỉnh Gió là chị của thợ săn Rừng; khăn đỏ bưu cục cho thú đã cứu; giới và tuổi của NPC. Bảy chỗ hở còn lại ở mục 8 của file NPC.

Không đổi luật, số, tọa độ hay lời giải nào; kết quả test giữ nguyên.

## 4. Kết quả test tự động (30/11, sau khi hoàn thiện M2–M5)

| Script | Kiểm gì | Kết quả |
|---|---|---|
| `test_balance.py` | XP đủ mốc level trên cả 252 thứ tự đơn với chuỗi 26 đơn; Lv5 rơi đúng D06; cổng Đầm Lầy buộc chơi hai nhánh; Bếp mở trước đơn sản xuất; tốc độ quái so với player tối đa; D01 làm được không Dash; mô phỏng Sói vs player tới bụi; cửa sổ bí ngô qua đèo; thời gian hiệu ứng đủ cho bài; economy | **31/31 PASS** |
| `test_consistency.py` | Mọi ID và key được dẫn đều có trong Balance; 26 đơn có ở World và đúng map; ID và tọa độ cửa map khớp hai phía; không còn mốc của Đồng Cỏ v2; thưởng D01–D06 khớp giữa Balance và test; không còn luật đã bỏ; Ớt không bị ghi là bắt buộc | **12/12 PASS** |
| `test_maps.py` | Như bản 26/11 cho bốn map sau, cộng 12 phép kiểm Đồng Cỏ đọc từ chính Map Spec và 18 phép kiểm lớp v2 của M2–M5 (số quái khớp World; quái tùy chọn và điểm quan sát ngoài tầm phát hiện của mọi tuyến; bảng đơn bảng đúng thời gian Gấp và quái đã khai; Fear có đứng hình): khách, spawn, điểm quan sát và lối về so với leash và tầm phát hiện; tuyến mỗi đơn không lọt vào tầm quái ngoài đơn; số quái 1/2/3/1/3/5; tuyến 120–220 m; cổng chắn bằng thân; sáu rào yếu; tuyến đơn bảng của từng khách có đi qua quái đã khai | **42/42 PASS** |

**Sau khi thêm quái khắc chế lẫn nhau (mục 3.12): 31/31, 12/12, 95/95 = 138 phép kiểm.** Sau khi thêm chín loài (mục 3.10): 31/31, 12/12, 90/90 = 133 phép kiểm. Trước đó, sau lớp v3 (mục 3.9): 31/31, 12/12, 85/85 = 128 phép kiểm. `test_balance.py` chạy 3.432 thứ tự đơn với chuỗi 37 đơn; `test_maps.py` thêm khối "v3" cho từng map (đoạn mở và nút canh đúng như khai, quái gặp trên từng lối, không lối trống, mỗi khách hai lối khác loài, Boss là nút bắt buộc, vùng mở ≥ 10% diện tích, khách ngoài vùng nguy hiểm, và phép kiểm riêng của từng tính chất kiện). Bản 26/11 là 28/28, 9/9, 12/12 (49 phép kiểm); bản 29/11 là 67; bản 3.8 là 85 phép kiểm. Test chỉ kiểm số và logic. Cảm giác (camera, độ khó trên cảm ứng, navmesh thật) cần greybox và playtest; danh sách ở `00_TOM_TAT_Duyet_Nhanh.md` mục 5.

## 5. Việc còn mở sau v2

- Playtest mọi giá trị A; anh nâng thành B/K.
- (3.9) Prototype ba AI Boss rủi ro; quyết giá nâng cấp; viết đơn bảng và quà đồ cho 11 khách mới.
- Greybox các khu tùy chọn mới của M2–M5 (chưa mô phỏng đuổi bắt).
- SWA_05 đoạn 2: ngoại lệ W6 (lời giải an toàn bằng quả Chợ) vẫn chờ anh quyết.
- Town Spec (bố cục thành phố) không có trong thư mục; vị trí Chợ, Bếp, Thợ rèn, Chuồng, farm, điểm hồi sinh/dịch chuyển vẫn phụ thuộc Town Spec.
- Lời thoại production (Master 12.9 gốc).
- Art/Audio chi tiết (Master 14–15 giữ mức định hướng).
