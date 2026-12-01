# Khung 37 đơn, Boss và mini Boss — bản đề xuất để duyệt

**30/11/2026. Chưa sửa file design nào.** Đây là khung: đơn nào, câu đố gì, kiện gì, quái gì, Boss nào. Anh duyệt xong em mới viết tọa độ, số và test. Mọi thứ ở đây là đề xuất (nhãn A), chưa mô phỏng.

## 1. Đi từ quả ra quái

Mỗi quả và combo phải có một hành vi quái làm nó **cần thiết**, và một hành vi làm nó **vô dụng** (để người chơi phải đổi quả). Cột in đậm là thứ mới.

| Quả / combo | Hiệu ứng (Balance) | Quái làm quả này cần thiết | Quái làm quả này vô dụng |
|---|---|---|---|
| Cà chua | Fear: đứng hình rồi chạy trốn | Goblin chắn cổng hẹp | Tê Giác ăn mất; **Boss nào cũng không sợ cà chua khi ném thẳng** |
| Bơ | Slow và vũng nhầy trên đất | Sói nhanh hơn người chơi | Ếch nhảy qua vũng; **Sói đầu đàn nhảy qua vũng khi tỉnh táo** |
| Cà chua + Bơ (C01) | Chạy trốn qua nhầy thì té, nằm lâu | Goblin trên cầu độc mộc; **Sói đầu đàn** | Tê Giác (không sợ nên không chạy) |
| Bí ngô | Đẩy lùi và té | Tê Giác chắn đèo, cần hốc vách | Lợn Lòi (nặng, lao xuyên); **Tê Giác chúa ăn cả bí ngô nếu ném từ phía trước** |
| Dưa hấu | Stun ngắn, làm Ướt cả nhóm | Goblin canh bánh xe cống; **dập đèn lồng** | Ếch (đã Ướt sẵn, Stun ngắn) |
| Chanh điện | Blind, lan qua mọi con đang Ướt (C03) | Đàn ếch; nhóm Goblin sau khi làm Ướt | Quái đứng khô và đứng lẻ; **Ếch vua da dày, chỉ nhiễm khi há miệng** |
| Nho tím | Sleep dài, bạn đánh thức | Cặp lính gác | **Đội trưởng không ngủ khi đèn của nó còn sáng** |
| Ớt | Chạy loạn, ngẫu nhiên | Không bao giờ bắt buộc (giữ luật cũ) | — |
| Bom quả | Bản nhóm của cà chua, bơ, nho | Khu tùy chọn đông quái, mini Boss | — |

Hai thay đổi nhỏ cho quái thường để mỗi quả có thêm chỗ dùng:
- **Dưa hấu dập đèn lồng của Lính** trong lúc lính đang Ướt: vòng nhìn thu nhỏ. Dưa hấu có việc ở Đỉnh Gió, không chỉ ở Đầm Lầy.
- **Bí ngô đẩy được Ếch khỏi lá sen** xuống nước: ếch bơi về chỗ cũ, mở lối ván trong lúc đó. Bí ngô có việc ở Đầm Lầy.

## 2. Luật Boss và mini Boss

**Boss (canh đơn cuối mỗi map):**
- Là con đầu đàn có tên riêng của loài quái mới ở map đó. To hơn, có một mánh.
- Không có thanh máu, không bị giết. Có **ba khóa**; mỗi khóa mở bằng một quả hoặc combo đúng lúc. Mở đủ ba khóa thì nó nhường đường (bỏ chạy, kẹt, ngủ) và từ đó thành cảnh nền hiền lành của map.
- Ném sai quả thì có phản ứng buồn cười và đọc được (ăn mất, hắt hơi, ngáp), không phạt thêm.
- Chỉ đòi các quả người chơi **chắc chắn đã có** ở thời điểm đó. Rừng và Đồi Đá là hai nhánh song song, nên Boss Rừng không đòi bí ngô và Boss Đồi Đá không đòi bơ.
- **Ghi đè luật "đơn nào cũng có lời giải không tiêu đồ" cho riêng đơn Boss.** Để không kẹt: sân Boss có cây của đúng các quả cần dùng, hái được và mọc lại. Thua thì hồi sinh ở cửa sân, khóa đã mở giữ nguyên.

**Mini Boss (tùy chọn, canh rương hoặc chuồng thú):** một con to của loài cũ, một mánh, một khóa. Bỏ qua được. Thưởng là rương quý hoặc thú cứu được.

## 3. Bốn Boss

**Đồng Cỏ không có Boss và không có mini Boss (anh chốt 30/11):** đây là map giới thiệu và hướng dẫn, giữ nguyên bản v3, D06 không đổi. Boss bắt đầu từ Rừng.

| Map | Boss | Quả có trong tay | Mánh | Ba khóa |
|---|---|---|---|---|
| Rừng | **Bạc Lưng**, sói đầu đàn | Cà chua, Bơ | Slow hết nhanh gấp đôi; khi tỉnh táo nó nhảy qua vũng nhầy | 1. Chạy tới bụi, học rằng Bơ một mình không đủ. 2. Đặt vũng Bơ **trước** trên lối nó sẽ chạy trốn, rồi mới cà chua: nó hoảng, chạy qua nhầy, té (C01). 3. Làm lại khi có hai sói con chen vào; con sau giẫm nhầy con trước. Bạc Lưng lùi về hang |
| Đồi Đá | **Sừng Đá**, tê giác chúa chắn đèo trạm | Cà chua, Bí ngô | Ăn mọi quả ném từ phía trước, kể cả bí ngô | 1. Ném cà chua xuống đất làm mồi, nó cúi ăn và quay sườn. 2. Bí ngô vào sườn, đẩy nó lùi một bậc về phía hốc. 3. Hai tê giác con chạy tới chắn; phải chọn góc để một bí ngô đẩy Sừng Đá vào hốc mà không trúng tê giác con |
| Đầm Lầy | **Ộp Đại**, ếch vua ngồi trên bánh xe cống lớn | Thêm Dưa hấu, Chanh | Da dày: điện không vào, trừ lúc nó há miệng gọi đàn | 1. Dưa hấu làm choáng ếch con, Ộp Đại há miệng gọi. 2. Chanh vào đàn đang Ướt, điện lan qua đàn vào miệng nó: Blind. 3. Bí ngô đẩy nó khỏi bánh xe trong lúc mù, rồi quay cống |
| Đỉnh Gió | **Đội Trưởng Đèn**, canh cửa hải đăng với hai cặp lính | Thêm Nho | Không ngủ khi đèn của nó còn sáng; lính quanh nó sẽ đánh thức | 1. Xử lý hai cặp lính (ru cả cặp, hoặc ru một Blind một). 2. Dưa hấu dập đèn của Đội Trưởng. 3. Nho ru nó trong lúc đèn tắt, bước qua, thắp hải đăng |

Độ khó Boss tăng bằng số quả phải phối: 2 quả, 2 quả và góc ném, 3 quả, 4 quả.

## 4. Mini Boss

| Map | Mini Boss | Canh gì | Mánh | Lời giải |
|---|---|---|---|---|
| Rừng | Lợn Nanh | Chuồng Bò | Lao xuyên bụi | Vũng Bơ trên đường lao: nó trượt dài, tự húc sập rào chuồng |
| Đồi Đá | Tê Giác Đen | Chuồng Cừu | Bị đẩy vào hốc thì leo ra rất nhanh | Mở chuồng ngay trong khoảng ngắn đó, hoặc đẩy hai lần |
| Đầm Lầy | Goblin Thầy Cúng | Rương hạt dưa quý | Phẩy quạt làm khô đồng bọn | Stun nó trước, rồi mới làm Ướt và ném Chanh |
| Đỉnh Gió | Cặp Sói Tuyết | Rương hạt nho | Con này ngủ thì con kia hú đánh thức ngay | Bom nho, hoặc Nho một con và Chanh con kia |

## 5. Tính chất kiện

| Tính chất | Xuất hiện từ | Luật một câu | Đụng quái nào |
|---|---|---|---|
| Có mùi | Rừng | Quái có mũi (Sói, Lợn Lòi) phát hiện xa hơn | Sói, Lợn Lòi |
| Nặng | Đồi Đá | Không Dash và chạy chậm hơn khi mang | Tê Giác, Ếch (ếch giờ đập trúng được) |
| Sợ ướt | Đầm Lầy | Không lội nước, phải đi ván và hạ cống | Địa hình, Ếch |
| Phát sáng | Đỉnh Gió | Quái có mắt canh gác (Lính) thấy xa hơn | Lính |

Bảng này là phương án em khuyên; anh duyệt khung là chốt luôn.

## 5.1 Mạng đường: mở ở giữa, khóa ở nút (anh chốt 30/11)

Mỗi map là một mạng đường, không phải một hành lang.

- **Mỗi khách có 2 đến 3 lối tới.** Mỗi lối đi qua đúng một **nút canh**: một chỗ hẹp do một nhóm quái giữ. Các lối tới cùng một khách do **loài khác nhau** canh, nên chọn đường là chọn tiêu quả nào.
- **Luôn có một lối dài không tốn quả** (trừ đơn Boss): vòng xa, qua một nút giải được bằng địa hình hoặc thời điểm. Đơn Gấp thì lối này không kịp giờ.
- **Không có lối trống.** Mọi đường từ cửa map tới khách phải qua ít nhất một nút canh. Đây là phép kiểm mới thay cho "tuyến chỉ lọt tầm quái của đúng đơn đó".
- **Giữa các nút là vùng mở:** bãi, rừng thưa, đồi, đi tự do, có điểm tài nguyên và điểm quan sát. Quái ở vùng mở đứng theo cụm có lý do, thấy được từ xa, vòng qua được.
- **Đơn đầu mỗi map vẫn một lối** để dạy loài quái mới. Từ đơn thứ hai trở đi mới mở lối.
- **Boss là nút bắt buộc** của đơn cuối, không có lối vòng.
- **Lối đã mở thì ở lại:** rào vỡ, cầu sửa, cống hạ là thay đổi vĩnh viễn, nên mạng đường dày dần theo số đơn đã giao. Đơn bảng vẫn theo luật đóng cổng sân khách (Master 12.10).
- **Đồng Cỏ chưa áp dụng.** Giữ bản v3 với 20 quái cho prototype; xét lại sau greybox.

Số nút canh dự kiến: Rừng 12, Đồi Đá 12, Đầm Lầy 15, Đỉnh Gió 18 (hiện mỗi map 5 đến 8). Phần lớn quái tăng thêm theo đường cong 28/28/36/44 nằm ở các nút mới này, không rải cho đủ số.

## 6. Khung 37 đơn

ID sẽ đánh lại theo thứ tự chơi, đơn cuối luôn là đơn Boss. Cột "Nguồn" ghi đơn cũ được giữ lõi.

### Đồng Cỏ — 6 đơn, 160 × 120 m, 20 quái (anh giảm từ 30 ngày 30/11), 3 loài

| # | Nguồn | Câu đố | Kiện |
|---|---|---|---|
| 1–6 | D01–D06, giữ nguyên | Như bản v3, không Boss | Thường |

### Rừng — 7 đơn, 180 × 120 m, 28 quái, 4 loài (thêm Ong)

| # | Nguồn | Câu đố | Kiện | Quái |
|---|---|---|---|---|
| 1 | FOR_01 | Sói nhanh hơn mình: dùng bụi | Thường | Sói |
| 2 | FOR_02 | Dùng Bơ lúc nào | Thường | 2 Sói |
| 3 | FOR_03 | Mua thời gian để mở chuồng. Mini Boss Lợn Nanh tùy chọn | Thường | Goblin, Sói |
| 4 | **Mới** | Tuyến quen thành tuyến cấm: Sói ngửi thấy từ xa, phải đi chuỗi bụi và đặt Bơ trước | **Có mùi** (thịt hun khói) | Sói, Lợn Lòi |
| 5 | FOR_04 | Goblin trên cầu độc mộc (C01); bánh mì tự nấu cũng có mùi | Có mùi, tự làm | Goblin, Sói |
| 6 | FOR_05 | Ba đoạn tự lên kế hoạch | Thường | Sói, Lợn Lòi, Goblin |
| 7 | **Mới** | **Boss Bạc Lưng**. Mở cửa Nam | Thường | Sói đầu đàn, 2 Sói |

### Đồi Đá — 7 đơn, 180 × 120 m, 28 quái, 4 loài (thêm Goblin)

| # | Nguồn | Câu đố | Kiện | Quái |
|---|---|---|---|---|
| 1 | HIL_01 | Tê Giác ăn mất cà chua | Thường | Tê Giác, Ong |
| 2 | HIL_02 | Đẩy tê giác vào đâu | Thường | Tê Giác |
| 3 | HIL_03 | Làm lợn lòi thôi đuổi để đào quặng | Tự đào | Lợn Lòi |
| 4 | **Mới** | Không Dash được: phải dọn đèo bằng bí ngô **trước**, rồi mới quay lại mang hàng qua | **Nặng** (đe sắt) | Tê Giác, Goblin |
| 5 | HIL_04 | Đàn ba tê giác dưới tầm ong. Mini Boss Tê Giác Đen tùy chọn | Tự làm | Tê Giác, Ong |
| 6 | HIL_05 | Ba đoạn tự lên kế hoạch | Thường | Tê Giác, Ong, Lợn Lòi |
| 7 | **Mới** | **Boss Sừng Đá**. Mở cửa Bắc | Thường | Tê Giác chúa, 2 Tê Giác |

### Đầm Lầy — 8 đơn, 200 × 130 m, 36 quái, 5 loài (thêm Lợn Lòi, Sói)

| # | Nguồn | Câu đố | Kiện | Quái |
|---|---|---|---|---|
| 1 | SWA_01 | Đọc vòng tròn trên đất | Thường | Ếch |
| 2 | SWA_02 | Choáng để quay cống | Thường | Goblin |
| 3 | SWA_03 | Điện chạy qua nước | Thường | Ếch |
| 4 | SWA_04 | Tự làm ướt (C03) | Thường | Goblin |
| 5 | **Mới** | Không lội được: chọn thứ tự hạ ba cống để có lối khô tới khách | **Sợ ướt** (bao muối) | Ếch, Ong |
| 6 | **Mới** | Chạy chậm nên ếch đập trúng: phải làm mù hoặc đẩy cả đàn trước khi bước lên ván | **Nặng** (dùng lại) | Ếch, Lợn Lòi |
| 7 | SWA_05 | Ba đoạn tự lên kế hoạch | Tự làm | Ếch, Goblin, Ong |
| 8 | **Mới** | **Boss Ộp Đại**. Mở lối tắt về Rừng | Thường | Ếch vua, đàn ếch |

### Đỉnh Gió — 9 đơn, 220 × 140 m, 44 quái, 7 loài

| # | Nguồn | Câu đố | Kiện | Quái |
|---|---|---|---|---|
| 1 | PEA_01 | Bị thấy thì cả trại biết | Thường | Lính |
| 2 | PEA_02 | Ngủ thì bạn đánh thức | Thường | Cặp Lính |
| 3 | PEA_03 | Lén mang hàng vào kho | Tự làm | 3 Lính |
| 4 | **Mới** | Vòng đèn rộng ra: đường vòng cũ không còn tối, phải dập đèn bằng dưa hấu hoặc ru ngủ | **Phát sáng** (đèn bão) | Lính |
| 5 | PEA_04 | Quái của mọi vùng, mỗi đoạn một bài cũ | Thường | Sói, Tê Giác, Ếch, Lợn Lòi |
| 6 | **Mới** | Hai giác quan: sói ngửi, lính nhìn. Tránh con này thì lọt vào con kia | **Có mùi** (dùng lại) | Sói, Lính |
| 7 | **Mới** | Qua Ao Tuyết không Dash và không lội: bí ngô đẩy ếch khỏi băng, ong bắn chéo | **Nặng và Sợ ướt** | Ếch, Ong |
| 8 | **Mới** | Tiền đồn bốn lính: Bom nho, hoặc tách cặp | **Phát sáng và Nặng** | Lính, Goblin |
| 9 | PEA_05 | Chuyến hàng cuối cùng, kết bằng **Boss Đội Trưởng Đèn** ở cửa hải đăng | Kiện niêm phong | Mọi loài |

## 7. Cái giá

- **Nội dung:** 11 đơn mới, 4 Boss, 4 mini Boss; Đồng Cỏ không đổi, 4 luật mang hàng, 2 tương tác quả mới (dưa dập đèn, bí ngô đẩy ếch).
- **Sản xuất:** 8 model có animation riêng (4 Boss, 4 mini Boss), 4 icon HUD cho tính chất kiện, khung map nới ở bốn map.
- **Balance:** giữ nguyên các mốc level, chia lại XP mỗi đơn; đơn Boss XP gấp rưỡi đơn thường. Vàng chuỗi chính tăng khoảng 40%, giá nâng cấp và số đơn bảng cần tính lại.
- **Mạng đường:** mỗi đơn cần 2 đến 3 nút canh thay vì 1, khối lượng encounter gần gấp đôi; viết lại phần lớn test_maps; các biên an toàn đã mô phỏng của M2–M5 phải tính lại quanh lối mới.
- **Luật bị ghi đè:** "đơn nào cũng có lời giải không tiêu đồ" không áp cho đơn Boss; "mỗi map 5 đơn kishōtenketsu" thành nhịp dài hơn: giới thiệu, phát triển, kiện có tính chất, tổng kết, Boss.

## 8. Chỗ em lo nhất

1. **Boss đầu tiên người chơi gặp tùy nhánh họ chọn** (Rừng hoặc Đồi Đá), nên cả Bạc Lưng lẫn Sừng Đá đều phải tự dạy luật "ba khóa" từ đầu.
2. **Kiện nặng làm Ếch nguy hiểm thật.** Bản cũ cố ý để ếch không trúng người đang chạy. Đây là thay đổi độ khó lớn nhất của đợt này.
3. **Đỉnh Gió 220 × 140 m với 9 đơn** là map dài nhất; PEA_05 cũ đã 376 m. Có thể cần trạm dịch chuyển giữa map.
4. **Khối lượng:** khung này gần bằng làm lại nửa bộ design. Sau khi anh duyệt, em cần làm theo từng map và giao từng map, không giao một lần.

## 9. Sau khi làm xong (30/11/2026): chỗ bản thật khác khung này

Khung này là bản anh duyệt; bản thật nằm ở bốn Map Spec. Danh sách chỗ khác và lý do: `00_README_Changelog.md` mục 3.9. Ba chỗ lớn nhất: đơn mới nối sau các đơn cũ thay vì xen giữa; Đầm Lầy thêm địa hình lội nông để "sợ ướt" có nghĩa; SWA_07 đổi lý do khó từ "ếch đập trúng" sang "mất Dash" vì phép tính trong khung sai.
