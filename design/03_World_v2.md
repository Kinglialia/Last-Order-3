# CHUYẾN HÀNG CUỐI CÙNG — WORLD v2 (5 map, tiến trình, chuỗi đơn chính)

**v2 · 26/11/2026, cập nhật 29/11/2026 cho Đồng Cỏ v3 (sáu đơn D01–D06, chuỗi chính 26 đơn); cập nhật 30/11/2026 cho lớp v3: **37 đơn (6/7/7/8/9)**, Boss ở bốn map sau.** Nguồn chung cho cấu trúc thế giới của bộ v2. Luật ở `01_GDD_Master_v2.md`, số ở `02_Balance_Master_v2.md`, tọa độ và encounter ở Map Spec `04`–`08`. Thay đổi so với bản gốc: `00_README_Changelog.md`. Mọi nội dung mới mang nhãn **A** (đề xuất cho build playtest) trừ khi dẫn lại K.

---

## 1. Nguyên tắc dựng thế giới

Mỗi nguyên tắc dưới đây là một ràng buộc dùng để kiểm mọi map. Nội dung nào không thỏa thì sửa nội dung, không sửa nguyên tắc.

| # | Nguyên tắc | Lý do |
|---|---|---|
| W1 | **Mỗi map dạy đúng một "động từ" mới** (một quả hoặc một combo) và **một quái mới làm động từ đó trở nên cần thiết** | Pillar 3–5: thử thách có lời giải, công dụng ổn định. Quái mới là "câu hỏi", quả mới là "câu trả lời"; nếu dạy hai thứ mới cùng lúc người chơi không biết mình thắng nhờ gì |
| W2 | **Mỗi map có một luật địa hình mới, đọc được bằng mắt** | Giữ tinh thần Đồng Cỏ (cầu gãy, rào yếu): đổi cách nhìn không gian mà không thêm nút |
| W3 | **Không thêm thao tác mới cho player** (không nhảy, bơi, leo) | Master 3.8.1 đã cấm thêm jump/swim/climb; control nhẹ là pillar 2 |
| W4 | **Mỗi map mở một mảnh sản xuất** (nguồn giống, thú, quặng, trạm) | Pillar 6: sản xuất nối khám phá; đi xa có lý do kinh tế, không chỉ lý do cốt truyện |
| W5 | **Quái cũ quay lại trong địa hình mới** thay vì bị bỏ | Học một lần, dùng lâu; giảm chi phí sản xuất và giữ nhịp "mình đã giỏi hơn" |
| W6 | **Một lời giải không dùng đồ** luôn tồn tại cho đơn bắt buộc (ngoại trừ bài dạy miễn nhiễm, xem 3.3). **Từ M4 trở đi (v2.1):** lời giải chỉ dùng quả mà Chợ luôn bán quả hoặc hạt (cà chua, bơ, dưa hấu, bí ngô) cũng được tính là an toàn | Master 7.2: không softlock vì hết đồ. Quả mua được thì không thể kẹt; ép thêm lời giải tay không ở map cuối làm bài nhạt và gượng |
| W7 | **Đơn cuối của mỗi map là bài tự lên kế hoạch** (kiểu R4: 3 đoạn quen, không luật mới) | Kiểm tra người chơi đã hiểu, tạo cảm giác "tốt nghiệp" vùng |
| W8 | **Hai nhánh song song, một đích chung** | Cho người chơi tự chọn thứ tự (cảm giác tự do) mà không làm loạn độ khó, vì hai nhánh đầu cùng một tier |

---

## 2. Đồ thị thế giới

```
                    [M5 ĐỈNH GIÓ]  (cổng Bắc của Đồi Đá, mở khi xong M3 + M4)
                          |
[M4 ĐẦM LẦY]         [M3 ĐỒI ĐÁ]
     |                    |
[M2 RỪNG] —— Tây ——[M1 ĐỒNG CỎ]—— Đông —— (M3)
                          |
                      [THÀNH PHỐ]  (hub, không tính trong 5 map)
```

| Cạnh | Cửa phía A | Cửa phía B | Điều kiện mở | Lý do |
|---|---|---|---|---|
| Thành ↔ M1 | Cổng Nam thị trấn | EXIT_TOWN_N (80;0) | Có sẵn (K) | Đã chốt |
| M1 ↔ M2 | EXIT_FOREST_W (0;56) | Cửa Đông Rừng | Level 5 | D06 đảm bảo Lv5 (mục 4); dùng luật "mở chủ yếu theo level" (Master 3.2) |
| M1 ↔ M3 | EXIT_HILLS_E (160;56) | Cửa Tây Đồi Đá | Level 5 | Như trên; hai cổng mở cùng lúc để người chơi chọn (W8) |
| M2 ↔ M4 | Cửa Nam Rừng | Cửa Bắc Đầm Lầy | Giao xong **FOR_07** (Boss Bạc Lưng; v2 là FOR_05) + Level 10 | Đầm Lầy cần Slow/C01 đã học ở Rừng làm nền; Lv10 đảm bảo đã xong cả hai nhánh tier 2 trên đường ít XP nhất (mục 4) |
| M3 ↔ M5 | Cửa Bắc Đồi Đá | Cửa Nam Đỉnh Gió | Giao xong **HIL_07 và SWA_08** (hai Boss; v2 là HIL_05 và SWA_05) + Level 15 | Đỉnh Gió là bài tổng kết, cần mọi quả; đặt ở nhánh Đồi Đá để người chơi phải đi qua cả hai phía thế giới |

**Trạm dịch chuyển (Master 3.7.3, giữ nguyên luật một chiều thành → trạm):** mỗi map M2–M5 có đúng một trạm ở cửa vào đầu tiên. Đồng Cỏ không có trạm (K). Lý do chỉ một trạm/map: map 140–160 m, chạy xuyên hết ≈ 30 s; thêm trạm giữa map là ngoại lệ Master đã để dành cho trường hợp map quá lớn.

**Kích thước:** Đồng Cỏ v3 là 160 × 120 m với tuyến 121–178 m (Map Đồng Cỏ mục 3, 7). Bốn map sau (lớp v3, 30/11/2026): Rừng 160 × 135 m, Đồi Đá 180 × 120 m, Đầm Lầy 200 × 130 m, Đỉnh Gió 220 × 120 m (diện tích 19.200 → 21.600 → 21.600 → 26.000 → 26.400 m² tính cả Đồng Cỏ); cùng quy ước 1 unit = 1 m, gốc Tây Bắc. Tuyến đơn chính 45–206 m (riêng PEA_04, PEA_05 là 322 và 376 m). Lý do: giữ chuyến giao 2–5 phút, đủ để cây ở farm chín sau khoảng một chuyến (Master 9.1).

**Chuẩn map (áp cho cả năm map từ 30/11/2026):**

| Tiêu chí | Chuẩn | Đồng Cỏ v3 | Rừng v2 | Đồi Đá v2 | Đầm Lầy v2 | Đỉnh Gió v2 |
|---|---|---|---|---|---|---|
| Quái, có mặt từ lần vào đầu | Tăng dần; map mở đầu 15–20 | 20 | 28 | 28 | 36 | 44 |
| Trên tuyến bắt buộc / ở khu tùy chọn | Khoảng một nửa tùy chọn (Đồng Cỏ ít hơn vì là map hướng dẫn) | 15 / 5 | 23 trên mạng đường và sân Boss / 5 | 24 / 4 | 33 / 3 | 42 / 2 |
| Khu tùy chọn có thưởng | 3–4 | 4 (một khu không quái) | 4 | 5 | 3 | 3 và hai rương lẻ |
| Vùng sau khóa bằng địa hình, không bật quái theo đơn | Bắt buộc | Có | Có | Có | Có | Có |
| Điểm quan sát trước mỗi nhịp, ngoài tầm phát hiện | Bắt buộc | Có | Có | Có | Có | Có |
| Mỗi đơn có lời giải không tốn quả (W6) | Bắt buộc, ngoại lệ đã ghi | Có | Có | Có | SWA_05 đoạn 2 cần cà chua hoặc dưa | Có |
| Đơn bảng buộc qua một đoạn quen (Master 12.10) | Khai báo ở Map Spec | 10.2 | 11 | 11 | 11 | 11 |

Bốn map sau **giữ nguyên lõi** năm đơn chính đã kiểm bằng mô phỏng và mở rộng quanh nó (anh chọn 29/11): thêm khung, khu tùy chọn dùng lại module đã chứng minh, và luật đơn bảng. Khu tùy chọn mới chưa được mô phỏng, cần greybox.

---

## 3. Bảng vai trò 5 map

| | M1 Đồng Cỏ | M2 Rừng | M3 Đồi Đá | M4 Đầm Lầy | M5 Đỉnh Gió |
|---|---|---|---|---|---|
| ID | MAP_MEADOW_01 | MAP_FOREST_01 | MAP_HILLS_01 | MAP_SWAMP_01 | MAP_PEAK_01 |
| Level vào | 1 | 5 | 5 | 10 | 15 |
| Đơn chính | D01–D06 | FOR_01–05 | HIL_01–05 | SWA_01–05 | PEA_01–05 |
| Động từ mới | Cà chua (Fear) | Bơ (Slow) → C01 | Bí ngô (đẩy + té) | Dưa hấu (Stun + Ướt), Chanh điện → C03 | Nho tím (Sleep) |
| Quái mới (câu hỏi) | Goblin, Ong gác, Lợn Lòi | **Sói** — đuổi nhanh theo cặp | **Tê Giác Đá** — đứng chắn đèo theo đàn, **miễn nhiễm cà chua** | **Ếch đầm** — nhảy đập vùng, theo đàn, **luôn Ướt** | **Lính gác** — gác theo cặp, thổi tù và gọi đồng bọn |
| Luật địa hình mới | Cổng hẹp chắn bằng thân quái, cầu gãy, rào yếu | **Bụi rậm chặn tầm nhìn**: khuất sau bụi thì quái mất dấu nhanh | **Đèo hẹp và hốc vách**: chỗ đẩy quái vào | **Lối ván và cống**: cần đứng thao tác để hạ/nâng ván | **Trại canh**: vùng nghe tù và, đường vòng sau lưng trại |
| Quái cũ quay lại | — | Goblin, Lợn Lòi | Ong, Lợn Lòi | Goblin, Ong | Sói, Tê Giác, Ếch, Lợn Lòi, Ong |
| Mảnh sản xuất mở | Farm 6 ô (K) | Chuồng nhốt **Bò** (cứu); cây bơ dọc đường | Mỏ **đồng/sắt**; chuồng nhốt **Cừu**; **Xưởng** | Cây **chanh điện** (giống tìm được); rương hạt dưa hấu quý | Cây **nho tím** (giống tìm được) |
| Quả "tìm được" | — | — | Ớt (rương, tùy chọn) | Chanh điện | Nho tím |

### 3.1 Vì sao động từ này ở map này

- **Bơ ở Rừng:** Sói là quái đầu tiên **nhanh hơn player kể cả khi spam Dash** (Master 6.4.1). Câu hỏi "thoát cuộc đuổi thế nào" chỉ có hai câu trả lời: làm nó chậm (Bơ) hoặc cắt tầm nhìn (bụi). Bơ và bụi bổ trợ nhau: Bơ mua khoảng cách, bụi kết thúc cuộc đuổi. C01 (Bơ → Cà chua) xuất hiện tự nhiên vì người chơi đã cầm cà chua từ Đồng Cỏ.
- **Bí ngô ở Đồi Đá:** Tê Giác Đá **ăn cà chua** (miễn nhiễm, Master 5.4.1 — animation chụp/ăn/nuốt đã duyệt) nên công cụ cũ thất bại một cách buồn cười, ép người chơi tìm công cụ mới. Tê Giác đứng chắn đèo hẹp: thứ cần là **dời thân nó ra khỏi đèo**, đúng việc Bí ngô làm (đẩy lùi + té). Hốc vách là "lỗ để đẩy vào", đọc bằng mắt như rào yếu ở Đồng Cỏ.
- **Dưa hấu + Chanh điện ở Đầm Lầy:** đây là cặp combo C03, phải dạy cùng nơi. Ếch **luôn Ướt** (sống trong nước) nên Chanh điện có tác dụng lan ngay từ lần đầu, không cần Dưa hấu — người chơi thấy luật "điện lan qua Ướt" trước, rồi mới học **tự tạo Ướt** bằng Dưa hấu cho quái khô (Goblin đầm). Thứ tự này đi từ quan sát tới chủ động.
- **Nho ở Đỉnh Gió:** Lính gác đi theo cặp và **đánh thức nhau** (luật Sleep K). Sleep chỉ mạnh khi người chơi tách được mục tiêu hoặc ru cả hai — đúng loại suy nghĩ "lên kế hoạch" cần ở map cuối. Báo động tù và làm việc bị phát hiện có giá, nên lén đi qua (Sleep, Blind, bình tàng hình) đáng giá hơn chạy thẳng.

### 3.2 Vì sao quái mới có hành vi này

Mỗi quái mới **chỉ thêm một luật** so với quái cũ, và luật đó là lý do động từ mới tồn tại:

| Quái | Dựa trên | Luật thêm | Đọc bằng gì |
|---|---|---|---|
| Sói | Goblin (đuổi + cận chiến) | Đi theo cặp, chase_speed cao hơn tier trước; **mất dấu nhanh khi khuất tầm nhìn** | Tai dựng/hú khi phát hiện; ? khi mất dấu |
| Tê Giác Đá | Lợn Lòi (húc) nhưng ngắn | **Không rời chỗ canh** (lãnh thổ nhỏ), húc ngắn đẩy player ra, **ăn cà chua** | Cúi sừng, cào đá; vòng lãnh thổ là đá cuội xếp vòng |
| Ếch đầm | Ong (đánh từ xa, ít di chuyển) | Nhảy đập **vùng** đã báo trước trên mặt đất; **luôn Ướt** | Vòng tròn bóng trên đất; da bóng nước |
| Lính gác | Goblin | **Tù và:** phát hiện xong thổi tù và, mọi lính gác trong bán kính chuyển sang báo động; đứng gác theo cặp | Đèn lồng; nón cao; vòng âm thanh khi thổi |

### 3.2b Chín loài thêm (30/11/2026)

Anh bỏ nguyên tắc "mỗi map một loài mới, mỗi loài một luật" (W1, phần quái) vì chơi chán: map nào cũng chỉ thêm một con. Phần "mỗi map dạy một quả mới" của W1 giữ nguyên. Luật chọn loài thêm: nhìn là biết dùng quả gì, và mỗi map từ Rừng có một loài phải dùng hai quả (Master 6.10).

| Map | Loài thêm | Quả | Số con | Thay vai cho |
|---|---|---|---:|---|
| Đồng Cỏ | Sóc Trộm Hạt | Cà chua | 1 | Goblin trại |
| Rừng | Nhím Rừng | Bơ | 2 | Goblin cổng đá K3, Goblin cổng trại |
| Rừng | Gấu Mật | Bơ rồi cà chua | 2 | Goblin cầu ván FOR_05, Goblin giữ rương trại |
| Đồi Đá | Tê Giác Non | Cà chua | 2 | Tê Giác khe V1, Goblin cổng đá Nam Bãi Chăn |
| Đồi Đá | Rùa Đá | Cà chua rồi bí ngô | 2 | Tê Giác khe V2, Tê Giác khe Ớt |
| Đầm Lầy | Cua Đầm | Dưa hấu | 2 | Hai Ếch trên ván đơn |
| Đầm Lầy | Cá Sấu Bùn | Dưa hấu rồi chanh | 1 | Lợn Lòi Bãi Bùn |
| Đỉnh Gió | Cáo Tuyết | Nho | 2 | Hai Lính ở Tiền Đồn Đông |
| Đỉnh Gió | Cú Tuyết | Dưa hấu rồi nho | 2 | Hai Ong ở Ao Tuyết |

Tổng 16 trên 156 quái. Số loài mỗi map sau khi thêm: 4 / 6 / 6 / 6 / 9.

### 3.3 Ngoại lệ W6 — bài dạy miễn nhiễm

HIL_01 dạy "Tê Giác ăn cà chua". Thực ra bài **không phải ngoại lệ**: có hai lời giải không đồ, (1) **dụ tê giác húc** rồi Dash ngang và chạy qua lúc tê giác hồi và đi về chậm (Master 6.7), (2) một **đường vòng dài hơn** quanh đàn tê giác có Ong gác (lời giải được dẫn). Bài không bắt dùng bí ngô vì bí ngô được thưởng sau HIL_01 (người chơi chưa có). Lý do: người chơi học "công cụ cũ có giới hạn" mà không bị kẹt.

---

### 3.1 Năm map đặt cạnh nhau (cho họa sĩ, nhãn A 30/11/2026)

Mục art đầy đủ nằm trong từng Map Spec (Đồng Cỏ 14.1, bốn map sau 11.1). Bảng này để kiểm rằng không có hai map nào giống nhau ở quá một cột.

| | Đồng Cỏ | Rừng | Đồi Đá | Đầm Lầy | Đỉnh Gió |
|---|---|---|---|---|---|
| Vibe | Ấm, an toàn | Bí ẩn, bị rình | Khô, chênh vênh | Ẩm, lạ, hơi rợn | Lạnh, vắng, trang nghiêm |
| Màu chủ đạo | Xanh cỏ non, vàng rơm | Xanh rêu đậm | Đất nung cam đỏ | Tím than | Tuyết xanh lạnh |
| Điểm nhấn | Đỏ mái ngói | Cam nấm, mắt sói | Trời xanh ngọc | Xanh lân tinh | Cam đèn lồng |
| Thời điểm | Sáng sớm | Trưa dưới tán | Giữa trưa | Sau hoàng hôn | Chạng vạng, tuyết rơi |
| Nguồn sáng | Nắng mềm | Cột nắng xuyên tán | Nắng gắt từ đỉnh | Sinh vật phát sáng, từ dưới lên | Lửa và đèn do người thắp |
| Hình khối | Tròn, thấp | Thẳng đứng, to | Góc cạnh, phân tầng | Cong, rủ, phản chiếu | Nhọn, vươn cao |
| Tầm nhìn | Mở tới chân trời | Khép, không thấy trời | Mở theo độ cao | Sương nuốt phần xa | Thấy đích từ chân núi |
| Thứ bị lấy đi so với Đồng Cỏ | — | Tầm nhìn xa | Màu xanh lá | Mặt đất khô | Hơi ấm |

Trình tự cảm xúc qua năm map đi từ ấm và sáng xuống lạnh và tối, rồi kết bằng ánh hải đăng ấm ở cuối Đỉnh Gió. Hai nhánh song song (Rừng lạnh, Đồi Đá nóng) cố ý trái nhau để người chơi chọn nhánh nào cũng thấy đổi cảnh rõ.

## 4. Tiến trình level

Luật K giữ nguyên (Master 3.2): giao đơn là nguồn XP chính, XP đơn bắt buộc đảm bảo mốc level trên con đường ít XP nhất. Đề xuất số (A, bảng đầy đủ ở Balance v2 mục 12):

| Đơn bắt buộc thứ | Đơn | XP/đơn | XP cộng dồn | Đảm bảo level |
|---|---|---:|---:|---|
| 1 | D01 | 10 | 10 | 2 |
| 2 | D02 | 15 | 25 | — |
| 3 | D03 | 15 | 40 | 3 |
| 4 | D04 | 20 | 60 | 4 |
| 5 | D05 | 20 | 80 | — |
| 6 | D06 | 20 | 100 | **5** → mở cổng Rừng/Đồi Đá, +1 tim |
| 9 / 12 / 15 / 18 | đơn tier 2 thứ 3 / 6 / 9 / 12 bất kỳ | 50 | 250 / 400 / 550 / 700 | 6 / 7 / 8 / 9 |
| 20 | đơn tier 2 thứ 14 | 50 | 800 | **10** → mở Đầm Lầy (cùng FOR_07), +1 tim |
| 21–28 | SWA_01–08 | 100 | 900 → 1600 | 11 (đơn 22), 12 (24), 13 (26), 14 (27), **15** (28), +1 tim |
| 29–37 | PEA_01–04, PEA_06–09, PEA_05 | 150 | 1750 → 2950 | 16 (đơn 30), 17 (32), 18 (34), 19 (36), **20** (37, cap) |

Bảng trên là lớp v3 (37 đơn). Bản 26 đơn: tier 2 mười đơn tới 600 XP, SWA năm đơn tới 1100, PEA năm đơn tới 1850.

- **Vì sao mọi đơn tier 2 cùng XP:** hai nhánh Rừng/Đồi Đá đi thứ tự tùy ý; đơn cùng tier cùng XP thì "đơn bắt buộc thứ N" luôn cho cùng level dù đi nhánh nào. Không cần hai bảng.
- **Máu tối đa:** `levels_per_heart` = 5, `max_hearts_cap` = 6 → 3 tim (Lv1), 4 (Lv5), 5 (Lv10), 6 (Lv15). Lý do: mỗi lần vào vùng mới có thêm 1 tim đúng lúc quái mạnh hơn; Lv20 không thêm tim để HUD hàng tim không quá dài trên mobile.
- **Đơn bảng (tùy chọn)** cho XP bằng 40% đơn chính cùng tier. Người chăm làm có thể lên level sớm — được phép (K). Cổng vùng mới vẫn gắn đơn chính (v3: đơn Boss FOR_07, HIL_07, SWA_08) nên không vào sớm được nội dung đòi kỹ năng chưa học.

### 4.1 Lịch mở tính năng

| Mốc | Mở | Cách gắn | Lý do |
|---|---|---|---|
| D01 | Dash | `unlocks_on_complete` (K) | Đã chốt |
| D06 | Farm 6 ô (K) | `unlocks_on_complete` | Dời từ D05 sang D06 ở Đồng Cỏ v3 |
| Lv5 | Cổng Rừng + Đồi Đá; hạt bơ, bí ngô dùng được | level | Đồng bộ với D06 |
| Lv6 | **Chăn nuôi** (gà ở Chợ; chuồng nhốt Bò/Cừu mở được ở M2/M3); **Bếp** | level | Lv6 đảm bảo sau 3 đơn tier 2 (v3; v2 là 2), đúng lúc người chơi gặp chuồng nhốt đầu tiên ở FOR_03/HIL_04. Bếp mở cùng vì Bom quả và bánh cà rốt cần trứng (Master v2 mục 10) |
| HIL_03 | **Xưởng** (thợ rèn kiêm may) + trang bị bậc đồng | `unlocks_on_complete` | Xưởng cần quặng; quặng chỉ có từ Đồi Đá. Gắn đơn thay vì level để không mở xưởng khi người chơi chưa từng thấy mỏ |
| Lv10 | Hạt dưa hấu dùng được; trang bị sắt | level | Dưa hấu là quả của Đầm Lầy |
| SWA_03 | Hạt chanh điện (thưởng) | `unlocks_on_complete` | Quả "tìm được" (K 8.6.1); giao đơn vườn chanh là lần tìm thấy |
| Lv15 | Bình tàng hình dùng được | level | Đỉnh Gió là map lén; bình có từ trước sẽ làm nhạt bài Sói ở Rừng |
| PEA_01 | Nho tím (thưởng quả + hạt) | `unlocks_on_complete` | Quả tìm được |
| PEA_05 | Kết thúc chuỗi chính; bảng đơn post-game | `unlocks_on_complete` | Mục 6 |

Bình chạy nhanh: Lv5 (cùng lúc gặp Sói thì người chơi có một lựa chọn trả bằng vàng thay vì bằng Bơ; kiểm tốc độ ở Balance v2 mục 1).

---

## 5. Chuỗi 37 đơn chính (v3; bản trước 26)

**Nguồn:** mọi đơn chính nhận tại CITY_DISPATCH_01 (giữ nguyên chỗ nhận của D01–D06, dễ tìm). Mỗi đơn có một **câu hỏi gameplay** (Master 7.4). Bảng dưới là khung; Map Spec từng vùng điền tuyến, tọa độ, instance quái, lời giải và cách sai/sửa. D01–D06 (Đồng Cỏ v3): khung ở Master 12.8, nhịp và lời giải ở Map Đồng Cỏ mục 10.

### 5.1 Rừng — FOR (câu hỏi lớn: "thoát một kẻ đuổi nhanh hơn mình thế nào?")

| ID | Khách / kiện (P) | Câu hỏi | Bài toán | Thưởng đặc biệt / thay đổi map |
|---|---|---|---|---|
| FOR_01 | Thợ săn / bẫy và dây | "Sói nhanh hơn mình, giờ sao?" | 1 Sói đuổi trên lối có bụi rậm; khuất sau bụi đủ lâu thì nó mất dấu. Chưa có Bơ | 4 quả bơ |
| FOR_02 | Bà lang / lọ thuốc | "Dùng chậm lúc nào?" | Đoạn chữ S dài với 2 Sói; Bơ lúc chúng bám gần, chạy tới bụi cuối | Lối tắt sân bà lang |
| FOR_03 | Trại gỗ / lưỡi cưa | "Làm sao có thời gian đứng mở chuồng?" | Chuồng Bò (tương tác Khóa 1,5 s) gần Goblin đứng canh + 1 Sói; Slow không đủ thời gian, Fear/C01 đủ; mua thời gian bằng Fear/Slow rồi mở chuồng. Mở chuồng là tùy chọn, giao là bắt buộc | Lần đầu cứu thú; trại gỗ mở cầu gỗ tắt |
| FOR_04 | Tiều phu / **3 bánh mì tự nấu** (đơn sản xuất đầu tiên) | "Kẻ chắn trên cầu độc mộc" | Goblin đứng giữa cầu thân cây dài; Fear chỉ đẩy nó đi rồi quay lại khi mình còn trên cầu; **C01** khiến nó nằm đủ lâu. Lời giải khác: dụ nó xuống khỏi cầu | — |
| FOR_05 | Người gác rừng / đèn dầu | Tự lên kế hoạch (W7) | 3 đoạn: Sói + bụi, Lợn Lòi + rào yếu, Goblin + cầu | v3: lối tắt chòi gác (cửa Nam chuyển sang FOR_07) |
| FOR_06 (v3) | Thợ đốt than / thịt hun khói, **kiện có mùi** | "Tuyến quen thành tuyến cấm" | Sói, Lợn Lòi ngửi thấy từ xa gấp rưỡi; ba lối, một lối sạch mùi | Cầu bãi cạn |
| FOR_07 (v3) | Người giữ cổng Nam / chìa cổng | **Boss Bạc Lưng** | Sói đầu đàn, ba khóa: Bơ trước rồi cà chua (C01) | Mở cửa Nam sang Đầm Lầy (cần Lv10) |

### 5.2 Đồi Đá — HIL (câu hỏi lớn: "khi công cụ cũ vô dụng thì làm gì?")

| ID | Khách / kiện (P) | Câu hỏi | Bài toán | Thưởng đặc biệt / thay đổi map |
|---|---|---|---|---|
| HIL_01 | Thợ mỏ / cuốc và đèn | "Sao con tê giác ăn mất cà chua?" | Đàn 2 Tê Giác chắn đèo ngắn; ném cà chua thì tê giác ăn. Đường vòng dài có Ong gác | 4 bí ngô |
| HIL_02 | Người chăn cừu / chuông | "Đẩy nó đi đâu?" | Đèo hẹp có hốc vách; đứng đúng góc để bí ngô đẩy Tê Giác vào hốc rồi đi qua lúc nó còn té | Lối tắt dốc |
| HIL_03 | Thợ rèn / **4 quặng đồng tự đào** | "Làm lợn lòi thôi đuổi để đứng đào" | Mỏ (tương tác Khóa) trong bãi Lợn Lòi; người chơi không thể đào khi đang bị đánh, nên phải làm lợn lòi thôi đuổi: dụ lợn lòi phá rào yếu mở lối tới gờ mỏ đồng nằm ngoài leash của nó, hoặc Fear rồi đào trong khoảng trống. Sau đơn thợ rèn chuyển lên thành mở Xưởng | **Mở Xưởng** (`unlocks_on_complete`) |
| HIL_04 | Chủ trại len / **2 bánh cà rốt tự nấu** | "Đàn đông, đèo hẹp" | Dốc có 3 Tê Giác, người ném phải đứng trong tầm Ong trên mỏm đá; một bí ngô đúng góc mở một làn trong đàn 3 (tê giác té nằm vẫn chắn thân, nên góc quyết định làn nào mở); Ớt (nếu đã tìm) là lời giải nhanh tùy chọn. Chuồng Cừu tùy chọn | — |
| HIL_05 | Lính trạm đèo / thư niêm | Tự lên kế hoạch (W7) | 3 đoạn: Tê Giác + hốc, Ong + đèo, Lợn Lòi + rào | v3: lối tắt trạm đèo (cửa Bắc chuyển sang HIL_07) |
| HIL_06 (v3) | Thợ mỏ đá / đe sắt, **kiện nặng** | "Không né được nữa, đi qua loài nào?" | Không Dash, chạy chậm 20%; ba lối, một lối không Lợn Lòi không Ong | Xe goòng |
| HIL_07 (v3) | Người giữ đèo / dầu đèn hiệu | **Boss Sừng Đá** | Tê Giác chúa ăn cả bí ngô; mồi cà chua cho nó quay sườn rồi bí ngô đẩy vào hốc, ba khóa | Mở cửa Bắc (đóng tới khi đủ điều kiện M5) |

### 5.3 Đầm Lầy — SWA (câu hỏi lớn: "biến một con thành cả nhóm")

| ID | Khách / kiện (P) | Câu hỏi | Bài toán | Thưởng đặc biệt / thay đổi map |
|---|---|---|---|---|
| SWA_01 | Ngư dân / đèn lồng | "Đọc vòng tròn trên đất" | Đàn 3 Ếch trên lối ván; né vòng đập bằng chạy/Dash | 4 dưa hấu |
| SWA_02 | Người gác cống / bánh xe cống | "Choáng để làm việc" | Cần quay cống (Khóa ~1 s) hạ lối ván; một Goblin đứng canh sát bánh xe; Dưa hấu làm nó vừa Stun vừa Ướt (người chơi thấy Ướt lần đầu trên chính con bị Stun, R2). Kiện là bánh xe cho cống Đông. Không đặt con thứ hai: con đứng cạnh sẽ thấy player trước khi quả tới (tầm dưa 7 m < phát hiện Goblin 8 m) | Lối ván hạ vĩnh viễn |
| SWA_03 | Người trồng chanh / kéo tỉa | "Điện chạy qua nước" | Đàn 4 Ếch luôn Ướt chặn bờ; một chanh điện lan Blind cả đàn → đi qua khi chúng mất dấu | **Hạt chanh điện** |
| SWA_04 | Trạm cân / quả cân đồng | "Tự làm ướt" (C03 đầy đủ) | 3 Goblin đầm đứng khô trên gò; Dưa hấu tạo Ướt cả nhóm → Chanh lan Blind → đi qua | — |
| SWA_05 | Bà đồng nhà sàn / **súp bí ngô tự nấu** | Tự lên kế hoạch (W7) | 3 đoạn: Ếch + ván, Goblin + cống, Ong + nhóm Ướt | Bà đồng kể về "kiện hàng niêm phong" (mục 6); mở lối tắt về Rừng |
| SWA_06 (v3) | Người muối cá / bao muối, **kiện sợ ướt** | "Tay không thì lội được. Mang muối thì đi đường nào?" | Không vào được lội nông; chuẩn bị đường khô (quay cống trước) hoặc vòng Bắc qua Sói | Đò ngang Gò Muối |
| SWA_07 (v3) | Thợ đóng thuyền / cối đá, **kiện nặng** | "Không Dash được, qua ván nào?" | Ván đơn bị ếch ngồi bịt (cà chua hoặc bí ngô), hoặc lội qua bãi lợn lòi | Ván đơn thành ván đôi |
| SWA_08 (v3) | Người giữ Cống Cái / trục bánh xe | **Boss Ộp Đại** | Ếch vua da dày: dưa hấu vào ếch con cho nó há miệng, chanh lan điện vào miệng, quay cống; ba khóa | Đò dọc về Bến Bắc; một nửa điều kiện mở M5 |

### 5.4 Đỉnh Gió — PEA (câu hỏi lớn: "đi qua mà không bị ai thấy")

| ID | Khách / kiện (P) | Câu hỏi | Bài toán | Thưởng đặc biệt / thay đổi map |
|---|---|---|---|---|
| PEA_01 | Đầu bếp trại / gia vị | "Bị phát hiện thì cả trại biết" | 2 Lính gác cách xa; một con thấy mình → thổi tù và → con kia tới. Học đọc tầm nhìn, đi đường vòng | Nho tím (quả + hạt) |
| PEA_02 | Lính trực đêm / chăn len | "Ngủ thì bạn đánh thức" | Cặp lính gác đứng cạnh nhau; ru một con thì con kia đánh thức; phải ru cả hai, hoặc Blind con thức, hoặc đợi chúng tách khi đổi ca | — |
| PEA_03 | Kho lương / **2 phô mai tự nấu** | "Lén mang hàng vào kho" | Kho giữa trại; 3 lính gác tuần; bình tàng hình + Sleep; sai thì tù và nhưng có lối thoát xuống dốc | — |
| PEA_04 | Thợ sửa đèn / bánh răng sắt | "Quái của mọi vùng" | Lối lên có Sói (bụi), Tê Giác (hốc), Ếch (vũng), Lợn Lòi (rào) — mỗi đoạn một bài cũ, gọn | Mở lối lên ngọn hải đăng |
| PEA_06 (v3) | Người giữ kho dầu / đèn bão, **kiện phát sáng** | "Đường tối không còn tối" | Vòng đèn lính rộng gấp rưỡi, bóng không che; dưa hấu dập đèn | Mở Cổng Dốc Đông |
| PEA_07 (v3) | Thợ săn / thịt hun khói, **kiện có mùi** | "Sói ngửi, lính nhìn" | Chờ nhịp lính thì sói tới; xử lý một trong hai trước | Sói WE5 bỏ đi |
| PEA_08 (v3) | Người đục băng / muối đá, **nặng và sợ ướt** | "Không Dash, không lội" | Phiến băng dưới ong và ếch, hoặc đèo hai tê giác | Đường băng |
| PEA_09 (v3) | Người gác cáp treo / ắc quy, **phát sáng và nặng** | "Bị thấy từ xa mà không chạy được" | Tiền đồn bốn lính hoặc Khe Đèn, rồi hai Goblin: chỉ còn khống chế trước | Cáp treo |
| PEA_05 | **Người giữ hải đăng / kiện niêm phong** | **Chuyến hàng cuối cùng** (đơn thứ 37) | Đường dài nhất game; hai đường lên; kết bằng **Boss Đội Trưởng Đèn**: dưa hấu dập đèn, chanh làm mù, nho ru ngủ | Kết thúc chuỗi chính (mục 6) |

### 5.5 Vì sao đơn sản xuất bắt buộc đặt ở vị trí 4

FOR_04, HIL_04 (bánh mì, bánh cà rốt), SWA_05 (súp bí ngô), PEA_03 (phô mai) bắt hàng tự làm. Lý do: Lv6 (mở bếp, chăn nuôi) được đảm bảo sau đơn bắt buộc thứ 9 (v3; bản trước là 8); đơn thứ 4 của nhánh đầu tiên luôn là đơn bắt buộc thứ ≥ 10, nên bếp chắc chắn đã mở. Nguyên liệu (lúa mì, cà rốt shop; trứng từ gà shop) không phụ thuộc nhánh còn lại → không có phụ thuộc chéo giữa Rừng và Đồi Đá. Súp bí ngô cần sữa (Bò, Rừng) và bí ngô (Đồi Đá): đặt ở SWA_05 vì tới đó chắc chắn đã đi cả hai nhánh. Phô mai cần sữa: PEA_03 cũng sau cả hai nhánh.

---

## 6. Sợi chỉ "Chuyến hàng cuối cùng" (P, cốt truyện nhẹ)

- Từ D01, trên kệ bưu cục cạnh CITY_DISPATCH_01 có một **kiện niêm phong phủ bụi** ghi "chưa giao được". Chạm vào: bong bóng thoại một câu "Kiện này gửi lên Đỉnh Gió, chưa ai đi tới được." Không có marker, không quest.
- Cuối mỗi map, khách cuối nói một câu gợi về con đường lên đỉnh (người gác rừng, lính trạm đèo, bà đồng).
- PEA_05 là lúc nhận kiện đó. Giao xong: hoạt cảnh ngắn đèn hải đăng sáng lại; các khách cũ ở mọi map có câu thoại mới; bảng đơn post-game mở các đơn khó (mục 7).
- **Trong kiện là thấu kính của đèn hải đăng (anh chốt 01/12/2026).** Bánh răng của thợ sửa đèn (PEA_04), đèn bão của kho dầu (PEA_06) và ắc quy cáp treo (PEA_09) vì thế thành một chuỗi gom đồ để thắp lại đèn; kiện niêm phong là mảnh cuối.
- **Vì sao Lính gác chặn người giao hàng (anh chốt 30/11/2026):** từ khi hải đăng tắt, Trại Canh giữ lệnh "không ai được lên đỉnh". Lính chỉ làm đúng lệnh. Các khách trong trại là người muốn đèn sáng lại nên lén đặt hàng. Đèn sáng thì lệnh hết hiệu lực, Đội Trưởng đứng nghiêm chào.
- **Lý do:** tên game hứa một "chuyến hàng cuối cùng"; chi phí thấp (một đạo cụ, vài câu thoại), cho người chơi mục tiêu dài hạn nhìn thấy từ phút đầu, không thêm hệ thống. Lời thoại production vẫn cần duyệt (Master 12.9).

---

## 7. Vòng chơi sau đơn chính (tóm tắt, luật ở Master v2 mục 12)

- **Đơn bảng:** bảng đơn lớn gần tòa thị chính luôn có 3 thẻ, rút từ mẫu theo các map đã mở; thẻ được nhận thì thay ngay thẻ mới. Khách là NPC đã có trên map (không thêm NPC). Đi lại các tuyến cũ với mục tiêu mới, nhiều khi cùng lúc 2–3 đơn khác vùng → bài tối ưu tuyến.
- **Đơn sản xuất:** khách trong thành và trên map đặt món ăn/sản phẩm chăn nuôi/trang bị.
- **Hai biến tố đơn** (tối đa một biến tố mỗi đơn): **Gấp** (có giờ, thưởng cao hơn) và **Dễ vỡ** (mỗi lần trúng đòn trừ một phần thưởng, không làm hỏng đơn).
- **Lý do:** đây là phần đang thiếu hoàn toàn trong tài liệu gốc (sau D05 không có gì làm). Hai biến tố đổi cách chơi lại một tuyến quen mà không thêm luật điều khiển: Gấp ép chọn đường tắt và mạo hiểm; Dễ vỡ ép né thay vì chịu đòn.

---

## 8. Kiểm chứng cấp thế giới

1. Mỗi map trả lời được: động từ mới là gì, quái nào hỏi câu hỏi đó, luật địa hình nào, mảnh sản xuất nào (bảng mục 3 không ô trống).
2. Đi Rừng trước hay Đồi Đá trước đều không gặp đơn đòi đồ từ nhánh kia (5.5).
3. Script XP (Balance v2 mục 12) chạy trên bảng mục 4: mọi mốc level đảm bảo đúng đơn.
4. Không đơn bắt buộc nào đòi quả "tìm được" chưa cấp trước nó (Ớt không bao giờ bắt buộc).
5. Cổng/lối tắt đã mở không đưa người chơi ra sau thử thách chính của đơn đang mở (giữ luật Map Spec Đồng Cỏ 2.2 cho mọi map).
6. Mỗi map có ít nhất một chỗ người chơi nhìn thấy cửa/cổng vùng tiếp theo trước khi được mở (tạo mong muốn).

---

## 9. Cơ sở tham khảo cho cấu trúc thế giới

Chỉ dùng làm cơ sở lập luận; không sao chép nội dung, nhân vật hay màn chơi của game nào.

| Nguồn | Dùng vào đâu | Đã biết / suy ra |
|---|---|---|
| Kishōtenketsu trong level design Nintendo (Mark Brown, GMTK; tóm tắt: [Nintendo Life](https://www.nintendolife.com/news/2015/03/video_nintendos_four_step_stage_design_is_why_you_love_super_mario_games_so_much), [Wikipedia](https://en.wikipedia.org/wiki/Kish%C5%8Dtenketsu)) | Nhịp 5 đơn mỗi map: giới thiệu (đơn 1) → phát triển (2–3) → xoắn (4, thêm điều kiện) → tổng kết (5, W7) | Đã biết: cấu trúc 4 bước của Mario 3D. Suy ra: áp cho chuỗi đơn thay vì một màn |
| MDA (Hunicke, LeBlanc, Zubek — [PDF](https://users.cs.northwestern.edu/~hunicke/MDA.pdf)) | Bảng "câu hỏi gameplay" mỗi đơn: thiết kế từ cảm giác mong muốn (aesthetics) ngược về luật (mechanics) | Đã biết |
| Raph Koster, *A Theory of Fun* ([O'Reilly](https://oreilly.com/library/view/theory-of-fun/9781449363208)) | W1: vui = học một pattern mới; mỗi map đúng một pattern mới, rồi trộn ở đơn 5 và M5 | Đã biết luận điểm chính |
| Zelda: Breath of the Wild, GDC 2017 "chemistry engine" ([Engadget](https://www.engadget.com/2017/03/12/breath-of-the-wild-gdc-talk/)) | Ếch luôn Ướt → điện lan: luật hệ thống tương tác thay vì kịch bản riêng | Đã biết: BotW dùng luật trạng thái chung. Suy ra: một trạng thái cố hữu của loài là cách rẻ để dạy combo |
| Death Stranding (thảo luận thiết kế: [Game Developer](https://www.gamedeveloper.com/design/a-design-discussion-on-death-stranding)) | Lối tắt do khách mở sau giao, đường cũ ngắn dần; đơn bảng đi lại tuyến cũ với mục tiêu mới | Suy ra; Last Order nhẹ hơn nhiều, không mượn hệ quản lý hàng nặng |
| Untitled Goose Game (Road to the IGF: [Game Developer](https://www.gamedeveloper.com/game-platforms/road-to-the-igf-house-house-s-i-untitled-goose-game-i-)) | Đỉnh Gió: lén bằng vùng nhìn đọc được và phản ứng hài của NPC khi phát hiện | Suy ra từ thể loại stealth-comedy; vòng đèn lồng là thiết kế riêng |
| Overcooked (Develop post-mortem: [MCV](https://mcvuk.com/development-news/the-develop-post-mortem-overcooked/)) | Biến tố Gấp: áp lực thời gian chỉ ở nội dung lặp lại, không ở bài học | Suy ra |
