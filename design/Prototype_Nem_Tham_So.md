# Tham số cảm giác ném — bản prototype 29/11/2026

**Trạng thái:** anh duyệt cảm giác ném trên prototype web ngày 29/11/2026 ("ổn rồi"). Anh xác nhận đã chơi bằng bộ số mặc định, không chỉnh slider nào, nên bảng dưới đây đúng là bộ số anh đã duyệt. **Đã ghi vào Balance Master mục 5.1 `THROW_FEEL_01` ngày 30/11/2026 (nhãn A); từ nay Balance là nguồn đúng, file này chỉ còn là biên bản của prototype.**

- Prototype: https://claude.ai/artifact/3i4d5CMmNNY2TQ8aBmroYV
- Mã nguồn: `prototype-nem/nem-ca-chua.html` trong thư mục dùng chung của project (một file HTML, three.js).
- Bối cảnh thử: một Goblin G01 bới sọt rau, 3 cà chua, người chơi xuất phát cách 9,5–10 m.

**Cột Nguồn:**

- **Balance** = đã có trong Balance Master v2 (kèm nhãn K/B/A của Balance).
- **Đề xuất** = số trong đề xuất 4 nhịp ném của thread "Làm lại mở đầu và map Đồng Cỏ", chưa có trong docs.
- **Tự đặt** = em tự chọn khi dựng prototype, chưa có ở đâu. Cần anh xác nhận trước khi đưa vào Balance.
- **Chỉ prototype** = phục vụ việc thử, không phải số của game.

## 1. Luật ném chung

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Tốc độ chạy người chơi | 5,5 | m/s | Balance (B) | run_speed. Ném khi chạy không giảm tốc |
| Tầm ném cà chua | 8 | m | Balance (K) | throw_range của cà chua |
| Phạm vi nhận mục tiêu | 11 | m | Balance (A) | target_acquisition_radius |
| Tự bước tới tối đa | 2 | m | Balance (K) | auto_approach_path_limit. Giới hạn thời gian 0,75 s (auto_approach_timeout) chưa làm trong prototype; ở 5,5 m/s đi 2 m mất 0,36 s nên không bao giờ chạm |
| Tốc độ bay của quả | 14 | m/s | Balance | projectile_speed của cà chua. Ném 8 m bay 0,57 s |
| Đích ném | **quả bám mục tiêu, không trượt** | — | **Anh quyết 29/11** | Thay luật cũ "khóa điểm đến lúc rời tay, không homing" (Master 3.5.2). Điểm đến cập nhật theo vị trí quái suốt đường bay; thời gian bay chốt lúc rời tay (cự ly lúc đó ÷ tốc độ bay), nên quái chạy trốn thì quả trông bay nhanh hơn chứ không tới muộn |
| Bán kính trúng | 0,55 | m | **Tự đặt** | Chỉ còn dùng khi tắt bám mục tiêu trong panel (để so sánh). Khi bám mục tiêu, quả luôn trúng |
| Lệnh ném chờ | 1 | lệnh | Master 3.5.3 | Bấm trong lúc vung thì ném tiếp ngay sau |
| Số quả | 3 | quả | Balance (D01) | |

## 2. Nhịp 1 — Vung

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Thời gian vung | 0,35 | s | Đề xuất | Từ lúc bấm (đã trong tầm) tới lúc quả rời tay |
| Vòng ngắm lúc đầu | 1,8 | m (bán kính) | **Tự đặt** | Vòng dưới chân quái |
| Vòng ngắm lúc cuối | 0,6 | m (bán kính) | **Tự đặt** | Co lại theo đường cong bậc hai (chậm đầu, nhanh cuối) |
| Thời gian chớp | 0,10 | s | **Tự đặt** | Chớp trắng/vàng đúng lúc quả rời tay |

## 3. Nhịp 2 — Bay

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Độ cao đỉnh vòng cung | 3,0 | m ở cự ly 8 m | **Anh duyệt 29/11** | Tỉ lệ theo cự ly (ném 4 m thì đỉnh 1,5 m). Đề xuất gốc ghi "vòng cung thấp" (bản đầu 0,9 m), anh thấy bay thẳng quá nên nâng lên 3 m |
| Bóng quả trên đất | có | — | **Tự đặt** | Cần có để đọc được vòng cung dưới camera nhìn xuống |
| Scale đầu | 1,0 | × | Đề xuất | |
| Scale cuối | 2,5 | × | Đề xuất | |
| Độ dồn scale về nửa đầu | 2,2 | số mũ ease-out | **Tự đặt** | scale = 1 + 1,5 × (1 − (1 − u)^2,2). Tới giữa đường bay đã đạt khoảng 78% mức phóng to |
| Tốc độ xoay | 14 | rad/s | **Tự đặt** | Khoảng 2,2 vòng/giây, xoay quanh trục vuông góc hướng bay |
| Số lần phồng cuối | 3 | lần | Đề xuất | |
| Thời gian phồng cuối | 0,05 | s | Đề xuất | Ở 60 fps chỉ là 3 khung hình, mỗi lần phồng 1 khung |
| Biên độ phồng | 0,25 | × (cộng 25%) | **Tự đặt** | |
| Bán kính quả | 0,15 | m | **Tự đặt** | Kích thước gốc trước khi scale |
| Vệt bay | bật | — | Master 5.2.1 | Chấm đỏ mờ dần trong 0,18 s |

## 4. Nhịp 3 — Trúng

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Hitstop | 0,06 | s | Đề xuất | Dừng toàn bộ mô phỏng |
| Rung camera | 0,16 | m (biên độ) | **Tự đặt** | Đề xuất chỉ ghi "nhẹ" |
| Thời gian rung | 0,20 | s | **Tự đặt** | Giảm dần tuyến tính |
| Bã phủ mặt trước quái | 65 | % | Đề xuất (60–70) | Phủ phía quay về người ném |
| Thời gian bã loang | 0,15 | s | Đề xuất | Loang từ điểm chạm ra ngoài |
| Số giọt bắn | 8–12 | giọt | Đề xuất | |
| Giọt bắn xa | 0,5–1,5 | m | Đề xuất | Văng về phía sau quái theo hướng bay, xòe ±45° |
| Vệt đất | 1,2 | m (đường kính) | Đề xuất | Dưới chân quái |
| Rau tung lên | 3 củ, vận tốc lên 6–8,5 m/s | — | Đề xuất + **tự đặt** | Đề xuất chỉ ghi "tung rau lên trời"; vận tốc em tự đặt |

## 5. Nhịp 4 — Diễn

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Đứng hình | 0,4 | s | Đề xuất | Tính trong tổng Fear |
| Tổng Fear | 3,0 | s | Balance (A) | Còn 2,6 s chạy trốn, đi được 13 m |
| Tốc độ chạy trốn của Goblin | 5,0 | m/s | Balance (A) | |
| Tốc độ về chỗ | 3,0 | m/s | Balance (A) | return_home_speed |
| Bã trong lúc Fear | đậm 100% | — | Đề xuất | |
| Độ đậm bã khi hết Fear | 50 | % | Đề xuất | Chuyển xuống trong 0,3 s (0,3 s là **tự đặt**) |
| Bã mờ hết trong | 5 | s | Đề xuất | Tính từ lúc hết Fear |
| Vệt đất tồn tại | 8 | s | Đề xuất | Mờ dần trong 1,5 s cuối (**tự đặt**) |

## 6. Trượt

Với quả bám mục tiêu, prototype không còn tình huống trượt. Ba số dưới đây chỉ chạy khi tắt bám mục tiêu; giữ lại vì game vẫn cần hình ảnh quả vỡ dưới đất cho trường hợp bị tường chặn (xem mục 9).

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Vệt đỏ khi trượt | 1,8 | m (đường kính) | **Tự đặt** | Đề xuất chỉ ghi "vệt đỏ to" |
| Quái quay phắt trong | 0,12 | s | **Tự đặt** | |
| Quái nhìn chằm chằm | 1,5 | s | **Tự đặt** | Hiện dấu chấm than, sau đó đi về sọt. Prototype không cho G01 đuổi; hành vi thật sau khi bị ném trượt cần chốt |

## 7. G01 (kiểu D01)

| Tham số | Giá trị | Đơn vị | Nguồn | Ghi chú |
|---|---|---|---|---|
| Cúi bới sọt | 2,0 | s | Đề xuất | |
| Ôm rau đi | 3,0 | m | Đề xuất | Đi ra 3 m rồi quay về sọt, lặp lại |
| Tốc độ đi ôm rau | 1,4 | m/s | **Tự đặt** | Xem mục 9 |

## 8. Chỉ prototype

| Tham số | Giá trị | Đơn vị | Ghi chú |
|---|---|---|---|
| Camera cao / lùi | 13 / 6 | m | Không theo tài liệu camera của game |
| FOV | 40 | ° | |
| Camera nhìn về phía quái | 0,4 | tỉ lệ | Dịch tâm nhìn 40% quãng tới quái khi quái trong phạm vi nhận |
| Tốc độ game | 1,0 | × | Có nút Chậm ×0,25 để soi |
| Âm lượng | 0,8 | — | Âm thanh tổng hợp, chỉ để giữ chỗ |

## 9. Quả bám mục tiêu: chỗ trong docs bị ảnh hưởng

Chưa sửa file nào; đây là danh sách cần sửa khi anh cho ghi vào docs. Em hiểu quyết định áp cho **mọi loại quả và Bom quả**, vì tất cả đều ném vào một mục tiêu đã chọn.

| Chỗ | Nội dung hiện tại | Cần đổi |
|---|---|---|
| Master 3.5.2, gạch đầu dòng 3 | "Khóa điểm đến tại vị trí mục tiêu lúc quả rời tay, không homing. Quái di chuyển có thể né." | Viết lại thành quả bám mục tiêu, quái không né được bằng di chuyển. Mục 3.5 đang gắn nhãn "đã chốt" nên cần ghi vào Changelog |
| Master 3.5.2, gạch đầu dòng 1 | Đã bắt đầu hợp lệ thì tiếp tục dù quái chạy ra xa hoặc bị che | Giữ, nhưng cần nói rõ quả có bám tiếp khi quái đã ra ngoài tầm ném không. Prototype: có bám, luôn trúng |
| Master 3.5.2, gạch đầu dòng 6 | Quả va quái đầu tiên thì xử lý tại đó; tường chặn | Giữ được. Đây là hai cách duy nhất còn lại để quả không tới mục tiêu: quái khác đứng chắn đường bay, hoặc tường |
| Master 3.5.2, gạch đầu dòng 7 | "Trượt rơi đất: quả đơn mục tiêu chỉ vỡ/VFX…" | Thu hẹp thành trường hợp bị tường chặn hoặc mục tiêu biến mất giữa đường bay (hiện TBD) |
| Master 5.2.1 | Độ lớn đầu/cuối, thời gian lớn, nhịp va còn TBD | Điền từ mục 3–4 của file này |
| Map Đồng Cỏ, đoạn "Sai và sửa" của D01 (dòng 342) | "ném trượt cả ba quả → vẫn còn lời giải trên" | Bỏ ý ném trượt; cách phí quả còn lại là ném khi không cần |
| Map Đầm Lầy, dòng 238 và 381 | "Ném hụt dưa → còn 3 dưa"; cây chanh cho 2 quả, "một dự phòng ném hụt" | Bỏ lý do ném hụt. Số quả dự phòng ở các map (và `wild_pick_yield` 2 quả/lần ở Balance, "một dùng, một dự phòng") cần xem lại vì không còn hao hụt do trượt |
| Balance, bảng quả | Chưa có tham số nào cho bám mục tiêu | Không cần thêm số nếu mọi quả đều bám. `projectile_speed` giờ chỉ quyết định thời gian chờ quả tới, không còn quyết định trúng/trượt |

Không thấy lời giải nào trong năm map dựa vào việc quái né quả, nên các bài không vỡ. Thay đổi chỉ làm mọi bài dễ hơn một nấc.

**Hệ quả thiết kế cần anh biết:**

1. Ném trở thành hành động chắc chắn trong phạm vi 8 m (10 m với tự bước tới). Giới hạn duy nhất của người chơi là số quả. Hợp với trụ cột "control nhẹ", nhưng mất khoảng kỹ năng "chọn lúc quái đứng yên" mà vòng lặp cúi 2 s của G01 từng dạy.
2. Vòng lặp cúi/đi của G01 ở D01 giờ chỉ còn giá trị trình diễn (trúng lúc ôm rau thì rau tung lên), không còn là bài học về thời điểm.
3. Quái đang Fear chạy 5 m/s vẫn bị ném trúng tiếp, nên có 3 quả là giữ một quái Fear liên tục 9 s.

## 10. Việc còn mở

1. **Các số "Tự đặt"** ở trên, nhất là tốc độ đi 1,4 m/s của G01.
2. **Mục tiêu biến mất hoặc bị tường che giữa đường bay** thì quả làm gì: prototype chưa có tường nên chưa thử.
3. **Chưa thử trên máy thật:** âm thanh và thao tác chạm trên điện thoại em chưa kiểm được; prototype dùng hình khối nên tỉ lệ phủ bã cần thử lại trên model Goblin thật.
