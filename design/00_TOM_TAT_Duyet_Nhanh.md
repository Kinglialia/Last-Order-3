# CHUYẾN HÀNG CUỐI CÙNG v2 — TÓM TẮT DUYỆT NHANH

**26/11/2026, cập nhật 29/11 (Đồng Cỏ v3, mục 8) và 30/11/2026 (M2–M5 và hệ thống, mục 9).** Trang này để anh duyệt trong khoảng 10 phút. Chi tiết và lý do đầy đủ nằm trong các file được dẫn. Thứ tự đọc nếu muốn đi sâu: `03_World_v2.md` → một map bất kỳ (gợi ý `05_Map_M2_Rung_v2.md`) → `00_README_Changelog.md` → Master và Balance khi cần tra luật hoặc số.

## 1. Kết quả

Bộ design v2 gồm 9 file và 3 script test:
- Luật toàn game ở Master.
- Mọi con số ở Balance.
- Đồ thị thế giới và 26 đơn chính ở World.
- 5 map spec có tọa độ, tuyến, quái, 5 đơn mỗi map (Đồng Cỏ 6 đơn), điểm tài nguyên, cờ lưu và ca nghiệm thu.

Các test tự động đều qua: **31/31, 12/12 và 42/42** (30/11, sau khi hoàn thiện M2–M5). Bộ gốc giữ nguyên, không sửa file nào.

## 2. Năm quyết định lớn và lý do

| # | Quyết định | Lý do |
|---|---|---|
| 1 | **Mỗi map dạy đúng một động từ mới (quả hoặc combo) và một quái mới làm động từ đó cần thiết. Quái mới chỉ thêm đúng một luật so với quái cũ.** *30/11: anh bỏ phần "một quái mới, một luật"; xem mục 11* | Vui là học một pattern mới (Koster). Dạy hai thứ mới cùng lúc thì người chơi không biết mình thắng nhờ gì. Một luật cho mỗi quái cũng là chi phí sản xuất thấp nhất, vì quái mới dựng trên AI của Goblin, Ong và Lợn Lòi |
| 2 | **Thế giới hai nhánh rồi hợp lại.** Rừng và Đồi Đá mở cùng lúc ở Lv5. Đầm Lầy nằm sau Rừng. Đỉnh Gió cần xong cả Đồi Đá lẫn Đầm Lầy | Người chơi tự chọn thứ tự mà độ khó không loạn. Test chứng minh XP đủ mốc level trên cả 252 thứ tự chơi có thể |
| 3 | **Đơn giản hóa 11 chỗ của bản gốc (C1–C11).** Nặng nhất là: bỏ cooldown Portal; vào thành thì hồi đầy máu (bỏ ghế); bỏ cấp quả, thay bằng Bom quả; thú ở lại vĩnh viễn; chỉ giao đơn mới cho XP | Mỗi chỗ bị bỏ hoặc là việc vặt (ngồi ghế 3 phút, sắp ô đồ), hoặc làm hỏng puzzle (quả cấp 2 trúng nhiều mục tiêu), hoặc thưởng cho việc cố tình chết (Portal cooldown 600 s) |
| 4 | **Không giết quái, không loot từ quái. Đơn nào cũng có ít nhất một lời giải không tiêu đồ** (từ M4 trở đi, quả Chợ luôn bán cũng tính là an toàn) | Giữ đúng pillar của bản gốc và không bao giờ softlock. Ớt không bao giờ là lời giải bắt buộc, vì hành vi của nó ngẫu nhiên |
| 5 | **Phần lớn TBD được điền thành A, kèm lý do bằng số** | Để bộ design dùng được ngay cho greybox. A vẫn là giá trị đề xuất, cần anh nâng thành B hoặc K sau playtest |

## 3. Vui đến từ đâu, theo từng map

| Map | Câu hỏi lớn | Khoảnh khắc chính |
|---|---|---|
| Đồng Cỏ (v3, làm lại 29/11) | "Có gì trong tay để mở đường?" | Cú ném cà chua đầu tiên vào Goblin trộm rau, 68 m sau cổng thành. Một quả không đủ cho hai Goblin. Chọn nhầm chuồng thì lợn lòi phá sai rào |
| Rừng | "Thoát một kẻ nhanh hơn mình thế nào?" Sói chạy 7,2 m/s, nhanh hơn cả player spam Dash | Chạy vòng ra sau bụi và thấy dấu ?: lừa được kẻ nhanh hơn mình. Một quả Bơ làm chậm cả cặp Sói vì con sau giẫm nhầy |
| Đồi Đá | "Công cụ cũ vô dụng thì làm gì?" Tê Giác **ăn** cà chua rồi báo động cả đàn | Cà chua thất bại một cách buồn cười. Sau đó người chơi đứng đúng góc để bí ngô đẩy tê giác vào hốc vách |
| Đầm Lầy | "Biến một con thành cả nhóm" | Một quả chanh lan điện qua cả đàn ếch luôn Ướt. Sau đó người chơi tự tạo Ướt bằng dưa hấu cho Goblin khô (combo C03) |
| Đỉnh Gió | "Đi qua mà không bị ai thấy" | Vòng đèn lồng cho thấy vùng nhìn của lính. Ru ngủ một cặp lính, hoặc ru một con rồi Blind con kia để nó không đánh thức bạn. Thấy được hải đăng ngay từ phút đầu |

Mỗi map đi theo nhịp 5 đơn của kishōtenketsu:
- Đơn 1 giới thiệu.
- Đơn 2–3 phát triển.
- Đơn 4 xoắn (thêm một điều kiện, đồng thời là đơn hàng tự làm).
- Đơn 5 tổng kết, không có luật mới.

PEA_05 là "chuyến hàng cuối cùng": tuyến 376 m, dài gấp 2,1 lần đơn dài nhất Đồng Cỏ, đi qua mọi loài quái. Sợi chỉ "kiện niêm phong" trên kệ bưu cục từ D01 nối tới đơn đó.

## 4. Đã biết, suy ra, đoán

**Đã biết, kiểm bằng số hoặc test:**
- Mọi khoảng cách từ khách, lượt về và spawn tới quái so với leash và tầm phát hiện. Script đọc tọa độ từ chính map spec rồi tự tính lại, không dùng số tác giả ghi sẵn.
- Tốc độ quái so với player ở mọi cấu hình trang bị.
- Cửa sổ thời gian của từng bài: bí ngô qua đèo, Stun để quay cống, chuồng FOR_03 mở được khi Fear nhưng không đủ thời gian khi Slow, ếch khóa vòng rồi mới đập.
- XP và cổng level trên mọi thứ tự đơn.
- Economy: vàng từ đơn chính không đủ nâng tối đa, nên đơn bảng có giá trị. Tự trồng rẻ hơn mua.

**Suy ra từ lý thuyết và game tham khảo (nguồn ở World 9):**
- Nhịp kishōtenketsu.
- Mỗi map một pattern.
- Luật trạng thái chung kiểu BotW: ếch luôn Ướt.
- Stealth đọc được kiểu Untitled Goose Game.
- Áp lực thời gian chỉ đặt ở nội dung lặp lại (Overcooked).

**Đoán, cần playtest:**
- Mọi giá trị nhãn A, nhất là cảm giác thời gian trên cảm ứng: biên 0,3–0,8 s ở vài bài.
- Độ vui thực tế của từng khoảnh khắc ở mục 3.

## 5. Phải greybox hoặc playtest (test số không thay được)

1. **Camera khi player khuất sau bụi ở Rừng.** Bụi che cả nhân vật; có thể cần hiệu ứng xuyên thấu (x-ray) hoặc làm mờ bụi.
2. **Leash Sói 18 m.** Cuộc đuổi thường kết thúc bằng leash đúng ở móc bụi. Nếu muốn người chơi cảm thấy chính bụi đã cứu mình, nâng lên 22 m; khách gần nhất cách 28 m nên vẫn an toàn.
3. **Leash Lính gác 16 m**, gấp đôi vòng đèn 7 m, nên trại khá thưa. Nếu greybox thấy trại trống, giảm leash và `give_up` cùng lúc.
4. **Độ dài PEA_05** với người chơi chậm. Nếu playtest quá 8 phút, thêm trạm giữa map sau PEA_04.
5. **Navmesh và avoidance thật:** Sói có cắt góc móc bụi không; ba Goblin ở SWA_04 có hội tụ như tính không.
6. **Collider quả bí ngô thật ở HIL_04.** Đường bay đi sát một con tê giác khác 1,4 m.
7. **Ếch không trúng được người đang chạy.** Đây là chủ đích; map tạo lý do để chậm lại. Cần xem cảm giác có quá dễ không.
8. **Hiệu năng:** 15 con ếch và tiếng ộp trong cùng màn hình ở Đầm Lầy.

## 6. Ba chỗ anh có thể muốn quyết khác em

| Chỗ | Em đã chọn | Phương án khác | Khi nào nên đổi |
|---|---|---|---|
| Bỏ ghế công viên, vào thành là hồi đầy máu (C2) | Bỏ ghế | Giữ ghế làm trang trí có hoạt cảnh ngồi | Nếu anh muốn thành có nhịp "nghỉ" mang tính cảm xúc. Không nên giữ ghế làm nguồn hồi máu |
| Bỏ cấp quả, thay bằng Bom quả (C3) | Bom nấu ở Bếp (3 quả + 1 trứng) | Giữ cấp quả nhưng chỉ tăng thời gian hiệu ứng | Nếu mô hình kiếm tiền cần một trục nâng cấp quả |
| W6 từ M4: quả mua được ở Chợ tính là lời giải an toàn | Có | Mọi đơn đều phải có lời giải tay không | Nếu anh muốn giữ tuyệt đối pillar "không tiêu đồ". Khi đó SWA_05 đoạn 2 phải dời Goblin G5 và đo lại |

## 7. Chưa làm (ngoài phạm vi đợt này)

- **Town Spec.** Vị trí Chợ, Bếp, Xưởng và Chuồng trong thành chưa có file gốc.
- **Lời thoại production.**
- **Art và audio chi tiết.**
- **Mô hình kiếm tiền.**
- **Gây hấn và combo C02.** Đã đưa vào backlog có lý do.

## 8. Đồng Cỏ v3 (29/11)

Chi tiết: `04_Map_M1_Dong_Co_v3.md`; danh sách quyết định bị ghi đè: `00_README_Changelog.md` mục 3.6.

- **Mở đầu:** nhận D01 là có 3 cà chua. Ra cổng, lên Gò Quan Sát thấy cả ba vùng, rồi ném quả đầu tiên vào Goblin đang bới sọt rau trong cổng đá. Dash vẫn mở sau D01.
- **Map 160 × 120 m, ba vùng:** Đồng Bắc (Goblin), Bờ Suối Cối Xay (Ong), Trang trại Đông (Lợn Lòi).
- **Sáu đơn, tuyến 121–178 m, mỗi đơn 2–3 nhịp:** một Goblin → cặp Goblin → một ong rồi hai ong bắn chéo → lợn lòi và rào → hai chuồng, chọn đúng con → ba đoạn tự lên kế hoạch.
- **20 quái, có mặt từ đầu (anh giảm từ 30 ngày 30/11 vì là map mở đầu):** 15 trên tuyến bắt buộc (1/2/3/1/3/5), 5 ở ba khu tùy chọn (trại 3 Goblin, vườn 1 ong, bãi 1 lợn lòi; ruộng cà chua hoang không còn quái). Bản 29/11: trại 7 Goblin có rương, ruộng cà chua hoang 2 Goblin, vườn 3 ong có rương, bãi 3 lợn lòi có lối tắt tự mở.
- **Đoán, cần playtest:** D01 không Dash có quá khó không; trại 3 Goblin cùng đuổi; ba mốc nhìn từ gò có đọc được với camera thật; lối về D01 và D04 dài ngang lượt đi.
- **Đơn bảng buộc qua một đoạn quen (anh chốt 29/11):** mang đơn bảng gửi khách nào thì cổng sân của khách đó đóng, nên luôn gặp ít nhất một nhóm quái đã học. Thẻ N06 nặng hơn hẳn vì phải đi lại cả ba đoạn.

## 9. Hoàn thiện M2–M5 và hệ thống (30/11)

Chi tiết: `00_README_Changelog.md` mục 3.8.

- **Bốn map lên chuẩn Đồng Cỏ v3 theo hướng "giữ lõi, mở rộng quanh nó":** Rừng 160 × 100 m, 25 quái; Đồi Đá 150 × 120, 30 quái; Đầm Lầy 140 × 120, 32 quái; Đỉnh Gió 140 × 120, 33 quái. Mọi quái có mặt từ lần tải đầu.
- **Mỗi map thêm 2–3 khu tùy chọn** có rương, điểm tài nguyên hoặc lối tắt, và điểm quan sát trước mỗi khu.
- **Đơn bảng buộc qua đoạn quen** đã khai báo cho cả năm map.
- **Hệ thống:** Balance có mục `THROW_FEEL_01` (số cảm giác ném từ prototype anh duyệt); Master hết TBD cũ và có luật khi mục tiêu biến mất lúc quả đang bay.

**Em tự quyết, nhãn A, anh có quyền phủ quyết:**

| Chỗ | Em đã chọn | Vì sao | Rủi ro |
|---|---|---|---|
| Fear có đứng hình | Đứng hình 0,4 s rồi chạy 13 m (trước là chạy ngay 15 m) | Đúng cảm giác anh duyệt trên prototype; tổng thời gian Fear không đổi | PEA_01 lời giải Fear còn biên 1 m (13 so với 12 m cần) |
| Mục tiêu biến mất lúc quả đang bay | Quả bay tới vị trí cuối, không hoàn quả | Một luật, không cần UI riêng | Có thể thấy oan khi quái chui vào hang |
| Rừng chỉ 25 quái | Không độn cho đủ 30 | Sói cần khoảng trống để chạy; thêm nữa thì tuyến về không còn sạch | Rừng có thể thấy thưa hơn Đồng Cỏ |
| Người gác cống | Bỏ khỏi nhóm khách đơn bảng | Sân không có cổng để đóng | Đầm Lầy còn ít khách đơn bảng hơn |
| Lõi v1 | Không thêm nhịp bắt buộc thứ hai vào đơn chính | Đúng phương án anh chọn | Đơn chính M2–M5 vẫn ít nhịp hơn Đồng Cỏ; mật độ đến từ khu tùy chọn và đơn bảng |

**Đoán, cần greybox:** mọi khu tùy chọn mới chỉ kiểm hình học, chưa mô phỏng đuổi bắt. Biên mỏng nhất: tuyến PEA_01 cách tầm phát hiện của GU07 đúng 1,0 m.

## 10. Lớp v3: 37 đơn, mạng đường, Boss (30/11)

Chi tiết và bảng đầy đủ các chỗ em tự quyết: `00_README_Changelog.md` mục 3.9. Ảnh bố cục: `anh/Bo_cuc_Map_*_v3.png`.

| Map | Đơn | Khung | Quái, loài | Kiện mới | Boss (quả cần) | Mini Boss |
|---|---:|---|---|---|---|---|
| Đồng Cỏ | 6 | 160 × 120 | 20, 4 | — | Không | Không |
| Rừng | 7 | 160 × 135 | 28, 6 | Có mùi | Bạc Lưng (bơ rồi cà chua) | Lợn Nanh |
| Đồi Đá | 7 | 180 × 120 | 28, 6 | Nặng | Sừng Đá (cà chua làm mồi, bí ngô đẩy) | Tê Giác Đen |
| Đầm Lầy | 8 | 200 × 130 | 36, 6 | Sợ ướt | Ộp Đại (dưa hấu mở miệng, chanh) | Goblin Thầy Cúng |
| Đỉnh Gió | 9 | 220 × 120 | 44, 9 | Phát sáng; ghép hai tính chất | Đội Trưởng Đèn (dưa hấu, chanh, nho) | Cặp Sói Tuyết |

- **Đã biết (test tính lại từ bảng tọa độ, 128/128 lúc đó; nay 133/133):** mọi đoạn "mở" nằm ngoài tầm mọi quái; mỗi lối gặp đúng quái đã khai; từ đơn thứ hai mỗi khách có hai lối khác loài (trừ PEA_02, PEA_04); Boss là nút bắt buộc của đơn cuối; XP đủ mốc level trên 3.432 thứ tự đơn.
- **Suy ra, chưa mô phỏng:** mọi mánh Boss và mini Boss; nhịp lính tuần trên các đoạn mới; cú lao lợn lòi trong nước nông.
- **Đoán:** các số của Boss (thời gian há miệng, châm đèn, ăn mồi) đặt theo thời gian đổi quả ước 1,2 s; phải đo trên máy.
- **Ba chỗ em khuyên anh xem trước khi dựng prototype:** (1) giá nâng cấp, vì vàng đơn chính đã gần đủ mua hết; (2) kiện phát sáng làm bóng đèn hết che, đây là luật LOS mới; (3) Đầm Lầy thêm địa hình lội nông.
- **Chỗ em sửa khung đã duyệt vì khung sai:** SWA_07 trong khung ghi "chạy chậm nên ếch đập trúng"; tính lại thì người mang nặng vẫn thoát vòng bóng. Bài đổi thành "mất Dash".

## 11. Chín loài thêm: nhìn là biết dùng quả gì (30/11)

Chi tiết: Master 6.10, Balance 4.14–4.23, `00_README_Changelog.md` mục 3.10.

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

- **Đã biết (test tính lại):** tổng quái mỗi map không đổi; 16 con đổi vai giữ nguyên anchor nên mọi phép kiểm hình học cũ vẫn đạt; không đơn nào mà mọi lối đều phải qua quái hai quả.
- **Suy ra, chưa thử:** người chơi đọc được dấu hiệu mà không cần chữ; cửa sổ nối hai quả (3 s cho Rùa, 6 s cho Cá Sấu và Cú) đủ trên cảm ứng.
- **Yếu nhất:** mới 16 trên 156 quái, và Sóc Trộm Hạt, Cú Tuyết, Cá Sấu Bùn gần như chỉ gặp một lần. Em giữ nguyên các bài lõi đã duyệt nên chỉ đổi vai được quái ở lớp v3 và khu tùy chọn.
- **Đắt hơn trước:** HIL_06 lối an toàn tốn ba quả; SWA_07 cả hai lối đều cần dưa hấu; rương ớt Đồi Đá cần hai quả.

## 12. Quái không dùng gia súc, gia cầm; thẻ tính cách (30/11)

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

Chỉ đổi tên, hình và mô tả; mechanic và các bài đã duyệt giữ nguyên. Thẻ tính cách và dấu hiệu của cả 16 loài, 4 mini Boss, 4 Boss: Master 6.11. Chỗ em tự quyết và chỗ còn lệch (chuồng Lợn Lòi ở D05): `00_README_Changelog.md` mục 3.11.

## 13. Quái khắc chế lẫn nhau (30/11)

Ba luật (Master 6.12): **đòn của quái trúng quái**, **thèm ăn thì bỏ chỗ**, **thù nhau thì quên mình**. Chỉ cặp có khai mới tương tác, chỉ khi người chơi gây ra, và là lời giải thêm bên cạnh lời giải bằng quả.

| Map | Cặp | Người chơi làm gì |
|---|---|---|
| Đồng Cỏ | Lợn Lòi → cọc tổ ong; Sóc ↔ Goblin | Dụ cú lao qua cọc; dọa sóc cho Goblin ra nhặt hạt |
| Rừng | Ong → Goblin; Gấu Mật → tổ ong; Sói → thịt khô | Kéo Goblin qua đường đạn; dụ gấu tới tổ; ném thịt |
| Đồi Đá | Lợn Lòi ↔ Tê Giác Đen; Ong → Goblin | Dụ lợn lao vào vòng đá cho hai con ghì sừng |
| Đầm Lầy | Ếch → cọc tổ ong; Ếch → Cua | Cho ếch đập đổ cọc; cho ếch đập lật cua |
| Đỉnh Gió | Cáo → xúc xích; Lính ↔ Sói; Cú → Ếch | Ném mồi; kéo sói vào vòng đèn; dụ ếch nhảy cho cú bổ xuống |
| Rừng trở đi | **Chọc tổ ong lớn** (anh thêm) | Ném một quả vào tổ, kéo đàn ong qua quái da mềm sau lưng; ếch thì đớp ong |

**Đổi trên map:** dời một ếch ở Đầm Lầy (M2 thành EV1 sát cua CU1); tổ ong từ Rừng to gấp ba; thêm hai giàn mồi, hai cọc tổ mục và các vật làm dấu hiệu. Mười cặp còn lại không phải dời. Chi tiết và phần em tự quyết: `00_README_Changelog.md` mục 3.12.

**Chưa biết:** chưa playtest; T12 có thể quá mạnh ở Rừng (một quả đuổi được cả cụm Goblin). Núm chỉnh: `swarm_max_distance`, `swarm_victim_flee_duration`.

## 14. Danh sách NPC toàn game (01/12)

File mới `09_NPC_Toan_Game_v1.md`: **41 nhân vật người** (37 khách, người giao kiện bưu cục, chủ Chợ, thủ kho, lính gác cổng Bắc Đồi Đá; thợ rèn vừa là khách vừa đứng Xưởng) và **ba loài vật nuôi**. Chức năng chép từ design; cá tính và ngoại hình là đề xuất, theo luật "tính cách là lý do của vai trò" anh đặt cho quái.

**Anh đã chốt:** Trại Canh có lệnh "không ai được lên đỉnh" từ khi hải đăng tắt; kiện niêm phong chứa thấu kính đèn; chuồng của N05 là chuồng trống bị Lợn Lòi hoang chiếm. Cả ba chỉ đổi lời kể.

**Chờ anh:** duyệt cá tính và ngoại hình; bảy chỗ hở ở mục 8 của file (thành ít người, Bếp không NPC, đò không người chèo, hai thợ săn, 11 khách v3 chưa có đơn bảng, tên riêng, nhân vật người chơi). 41 model riêng là nặng; đề xuất sáu dáng gốc.
