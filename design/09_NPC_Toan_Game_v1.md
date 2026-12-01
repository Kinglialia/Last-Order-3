# CHUYẾN HÀNG CUỐI CÙNG · DANH SÁCH NPC TOÀN GAME v1

**30/11/2026, cập nhật 01/12/2026.** Anh đã chốt ba điểm cốt truyện (mục 8, điểm 1 đến 3) và cho đưa file vào bộ design. **Cá tính và ngoại hình vẫn là đề xuất của em, anh chưa duyệt từng dòng.** Gộp từ Master v2 (mục 9, 10, 11, 12, 17), World v2 (mục 4, 5, 6, 7) và năm Map Spec 04 đến 08 (bảng "Khách và công trình", các mục đơn, bảng "Khách cho đơn bảng").

## 0. Cách đọc

- **Cột "Chức năng" là nội dung đã có trong design.** Em chỉ chép lại và gộp: vai trò, đơn, kiện, việc NPC làm sau khi nhận hàng.
- **Cột "Cá tính" và "Ngoại hình" là đề xuất của em**, trừ chỗ có ghi (D) là lấy từ design. Design hiện chỉ có tên vai trò (nhãn P), chưa có tính cách hay hình dáng cho bất kỳ NPC nào.
- Lời thoại trong ngoặc kép có ghi (D) là câu đã nằm trong Map Spec. Em không viết thêm lời thoại production (Master 12.11).
- Bốn Boss, bốn mini Boss và Lính gác là quái, đã có thẻ ở Master 6.11, không lặp lại ở đây.

### 0.1 Nguyên tắc em dùng để đề xuất (theo luật anh đặt cho quái ngày 30/11)

1. **Tính cách là lý do của vai trò.** Mỗi khách gắn với một bài học của đơn. Tính cách của họ phải kể cùng câu chuyện với bài đó: bà lang chậm rãi ở bài dạy Slow, lính trực đêm ngáp ở bài dạy Sleep, người muối cá sợ nước ở kiện sợ ướt.
2. **Một đạo cụ quá khổ cho mỗi người.** Camera gameplay ở xa, mặt không đọc được. Mỗi NPC nhận ra bằng dáng người cộng một món đồ to bất thường, và món đó chính là nghề hoặc kiện hàng của họ.
3. **Nổi trên nền map, không trùng màu quái.** Mỗi map đã có bảng màu (Map Spec 14.1 và 11.1). Trang phục NPC dùng tông ấm sáng ở map tối và tông sẫm ở map sáng, tránh màu thân quái của map đó và tránh màu hiệu ứng trạng thái ở độ bão hòa cao.
4. **Người thì không giống quái.** Không NPC nào cầm đèn lồng có vòng sáng trên đất hay tù và: hai thứ đó chỉ thuộc về Lính gác thù địch.

### 0.2 Tổng số

| Nhóm | Số | Ghi chú |
|---|---:|---|
| Khách của 37 đơn chính | 37 | Đồng Cỏ 6, Rừng 7, Đồi Đá 7, Đầm Lầy 8, Đỉnh Gió 9. Đã đối chiếu đủ với World mục 5 và bảng khách của năm Map Spec |
| NPC chỉ có trong thành | 3 | Người giao kiện bưu cục, chủ Chợ, thủ kho |
| NPC khác trên map | 1 | Lính gác cổng Bắc Đồi Đá |
| **Tổng nhân vật người** | **41** | Thợ rèn (khách HIL_03) cũng là người đứng Xưởng trong thành, tính một lần |
| Vật nuôi | 3 loài | Gà, Bò (2 con cứu được), Cừu (2 con cứu được) |

**Phản biện của em về con số 41:** 41 model người riêng là nặng cho một game mobile low poly. Em đề xuất dựng **6 dáng gốc** (cao gầy, lùn chắc, to tròn, trung bình nam, trung bình nữ, già còng) rồi mỗi NPC là một dáng gốc cộng đạo cụ, mũ và bảng màu. Cột Ngoại hình bên dưới đều mở đầu bằng dáng gốc để họa sĩ đếm được.

---

## 1. NPC trong thành

Design (Master 17, 10, 11) chỉ nêu chức năng. Chưa có Town Spec nên chưa có tọa độ ngoài bưu cục.

| NPC | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|
| **Người giao kiện bưu cục** (CITY_DISPATCH_01) | Giao kiện của cả 37 đơn chính. Đứng cạnh bảng đơn và kệ có kiện niêm phong phủ bụi. Tọa độ (−7; −31) | Kiệm lời, tin việc làm hơn lời nói. Là người chơi gặp nhiều nhất game (37 lần) nên phải ít tiếng ồn: mỗi lần chỉ một cái gật và tiếng đóng dấu. Phản ứng ấm dần theo tiến trình: gật, rồi mỉm cười, rồi đứng dậy tiễn ở PEA_05 | Già còng. Mũ lưỡi trai bưu cục đỏ, tạp dề da, con dấu gỗ to bằng nắm tay. Sau lưng treo một đôi giày giao hàng đã mòn: ông từng đi giao và không còn đi nổi |
| **Chủ Chợ** | Một NPC, một UI hai tab: Nông sản (hạt, quả cơ bản, cỏ khô, gà từ Lv6) và Vật phẩm (bình, nâng trần ba lô). Mua lại đồ người chơi bán. Nằm trên đường từ cổng Nam vào bưu cục | Mau miệng, chào từ xa, nhớ mọi món người chơi từng bán. Thích mặc cả cho vui nhưng giá không đổi. Lý do: đây là NPC người chơi đi ngang mỗi lần về thành, cần gây chú ý mà không chặn đường | Trung bình nữ. Đứng giữa hai quầy, tạp dề hai túi hai màu khớp hai tab (xanh lá cho nông sản, xanh dương cho vật phẩm). Cân đĩa treo trên đầu. Từ Lv6 có lồng gà con cạnh quầy |
| **Thủ kho** (CITY_WAREHOUSE_RECEIVER_01) | Khách đơn bảng duy nhất ở trong thành. Không bao giờ có biến tố Gấp | Tỉ mỉ, đếm đi đếm lại, không vội được. Đây là lý do đơn của ông không bao giờ Gấp | Cao gầy. Kính tròn, sổ kẹp bìa cứng, bút dắt tai, chùm chìa khóa kho. Đứng trước cửa kho hai cánh |
| **Thợ rèn kiêm may** (Xưởng) | Là khách HIL_03 ở Đồi Đá. Sau HIL_03 chuyển xuống thành mở Xưởng: 8 món trang bị từ quặng, len và vàng. Lò rèn trên đồi để biển "Đã xuống thành" | Xem N_HIL03, mục 4 | Xem N_HIL03, mục 4 |

**Chức năng trong thành không có NPC (theo design, là vật thể):** bảng đơn lớn gần tòa thị chính, hộp thư, điểm dịch chuyển và điểm hồi sinh, giếng, Bếp, farm, chuồng, công viên.

---

## 2. Đồng Cỏ: 6 khách (D01 đến D06)

Nền map xanh cỏ non và vàng rơm. Quái: Goblin xanh ô liu, Lợn Lòi nâu đỏ, Ong vàng sọc đen. Trang phục khách dùng trắng ngà, xanh chàm và đỏ ngói.

| ID | Vai trò | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|---|
| N01 | Người làm vườn | D01, bộ dụng cụ làm vườn. Bài ném cà chua đầu tiên vào Goblin đang bới sọt rau ở cổng. Sau giao: dựng lại sọt rau, mở cổng sân, người chơi được Dash | Hiền, hay lo, sợ Goblin tới mức không dám ra cổng nhà mình. Là khách đầu tiên nên lời cảm ơn phải thật lòng nhất game | Trung bình nữ. Mũ rơm rộng vành, găng tay vườn to quá khổ, kéo tỉa, ủng xanh chàm, tạp dề lấm đất |
| N02 | Người canh đồng | D02, bó cọc và dây làm bù nhìn. Bài cặp Goblin. Sau giao: dựng hàng bù nhìn khắp Đồng Bắc, mở lối mép Bắc | Mất ngủ kinh niên, cảnh giác thái quá, đếm mọi thứ theo cặp ("lại hai đứa"). Tự hào về bù nhìn như về con | Cao gầy, lênh khênh như chính bù nhìn. Áo vá, mắt thâm quầng, kẻng gõ treo cổ. Bù nhìn dựng sau giao mặc đúng bộ áo của ông |
| N03 | Chủ cối xay | D03, hộp đinh và bản lề. Bài đọc nhịp đạn Ong. Sau giao: sửa cầu giữa, cánh cối xay quay lại | Thợ khéo, sốt ruột vì cối đứng im, nói và làm đều nhanh. Quen sống theo nhịp cánh quạt nên hay gõ nhịp bằng tay: khớp bài đọc nhịp | To tròn. Phủ bột trắng từ đầu tới chân, tạp dề trắng, búa cài thắt lưng, bút chì dắt tai |
| N04 | Người sửa rào | D04, cuộn dây và phụ kiện sửa rào. Bài dụ Lợn Lòi húc sập rào yếu. Sau giao: mở hai cổng sân | Cam chịu một cách hài hước. Người chơi vừa phá rào để tới được ông, và ông là người đi sửa rào: ông thở dài "lại nữa" rồi vẫn cảm ơn | Lùn chắc. Cuộn dây thép khoác chéo vai, kìm to, đinh ngậm ở mép, ngón tay quấn băng, quần yếm |
| N05 | Người trông chuồng | D05, bao cám. Bài chọn đúng con Lợn Lòi trong hai chuồng. Hai chuồng là chuồng trống bị Lợn Lòi hoang chiếm; cám là để dành cho đàn gia súc sắp về (chốt 01/12). Sau giao: mở cổng mép Đông | Thương thú nuôi, nói chuyện với thú nhiều hơn với người. Bực vì chuồng mình dọn sẵn lại bị Lợn Lòi vào nằm, nhưng không dám tự đuổi | To tròn, hiền. Ủng cao su, xô cám, khăn vắt cổ, rơm dính tóc |
| N06 | Bác trồng cà chua | D06, gói đồ ăn. Bài tự lên kế hoạch. Sau giao: tặng 6 hạt, mở farm 6 ô, ruộng thành luống xanh | Rộng rãi, thích dạy, coi người chơi như con cháu. Là người trao nghề trồng, nên là NPC duy nhất ở Đồng Cỏ có dáng người thầy | Già còng. Mũ rơm, khăn đỏ ngói quàng cổ (màu nhấn của map và màu cà chua), túi hạt giống đeo hông, tay lúc nào cũng cầm một quả cà chua |

---

## 3. Rừng: 7 khách (FOR_01 đến FOR_07)

Nền xanh rêu đậm, tối. Quái: Sói xám bạc mắt vàng. Trang phục khách dùng tông ấm sáng (vàng nghệ, đỏ sẫm, kem) để nổi trong bóng râm.

| ID | Vai trò | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|---|
| N_FOR01 | Thợ săn | FOR_01, bẫy và dây. Bài mất dấu Sói sau bụi rậm. Thưởng 4 bơ. Sau giao: mở lối tắt sân | Kiên nhẫn, nói thì thầm, đọc dấu chân. Nể Sói, chỉ bẫy và đuổi chứ không giết (game không giết quái) | Cao gầy. Áo choàng gắn lá trông như một bụi rậm biết đi: nhắc đúng luật địa hình của map. Cuộn dây bẫy khoác vai, một chiếc lông vũ đỏ trên mũ |
| N_FOR02 | Bà lang | FOR_02, lọ thuốc. Bài dùng Bơ làm chậm đúng lúc. Sau giao: mở lối tắt sân | Chậm rãi, điềm, câu cửa miệng là "từ từ thôi". Khớp bài Slow | Già còng. Gùi thảo dược cao hơn đầu, chuỗi lọ thủy tinh treo quanh gùi, khăn choàng vàng nghệ |
| N_FOR03 | Trưởng trại gỗ | FOR_03, lưỡi cưa. Bài mua thời gian để đứng mở chuồng Bò trong cổng trại. Sau giao: dựng cầu gỗ tắt, mở cổng Bắc trại | Oang oang, quyết đoán, sốt ruột tiến độ. Xót con bò kéo gỗ bị Goblin nhốt | To tròn, vai rộng. Râu rậm dính mùn cưa, áo ca rô đỏ sẫm, cưa dài vác vai, bao tay da |
| N_FOR04 | Tiều phu | FOR_04, 3 bánh mì tự nấu (đơn sản xuất đầu tiên). Bài Goblin chắn cầu thân cây, dạy C01. Không có cổng lối tắt | Sống một mình ở túi rừng sau cầu, ít lời, háu ăn, ngại nhờ vả. Cảm ơn bằng việc làm chứ không bằng lời | Cao gầy. Rìu nhỏ, gùi củi, miệng lúc nào cũng đang nhai, bàn ăn là một gốc cây |
| N_FOR05 | Người gác rừng | FOR_05, đèn dầu. Bài tự lên kế hoạch. Nói câu gợi đường lên đỉnh (D). Sau giao: mở lối tắt chòi gác và cầu ván | Nghiêm, có trách nhiệm, nhìn xa. Là người "chấm tốt nghiệp" của vùng | Trung bình nam, đứng thẳng. Đồng phục kem có phù hiệu, mũ rộng vành, ống nhòm, đèn dầu treo đầu gậy |
| N_FOR06 | Thợ đốt than | FOR_06, thịt hun khói, kiện có mùi. Sau giao: cầu bãi cạn | Xuề xòa, cười to. Hít khói cả đời nên không còn ngửi thấy gì, và không hiểu vì sao Sói cứ kéo tới lò: khớp kiện có mùi | Lùn chắc. Đen nhẻm bồ hóng, chỉ thấy răng và lòng trắng mắt. Khăn bịt mũi kéo xuống cổ, xẻng than, một vệt khói bám theo |
| N_FOR07 | Người giữ cổng Nam | FOR_07, chìa cổng, sau Boss Bạc Lưng. Mở cửa sang Đầm Lầy khi đủ Lv10. "Đường xuống đầm còn nguy, khi nào anh vững hơn tôi mở" (D) | Thận trọng, giữ luật, nhiều năm không dám mở cổng vì Bạc Lưng | Trung bình nam. Chùm chìa khóa to bằng bàn tay đeo trước ngực, áo choàng dài, tấm khiên gỗ có ba vết cào của Bạc Lưng dựng cạnh chòi |

---

## 4. Đồi Đá: 7 khách và 1 lính gác cổng (HIL_01 đến HIL_07)

Nền cam đỏ, trời xanh ngọc. Quái: Tê Giác trắng ngà, Lợn Lòi nâu sẫm. Trang phục khách dùng xanh chàm, trắng len và be, tránh trắng ngà trơn của Tê Giác.

| ID | Vai trò | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|---|
| N_HIL01 | Thợ mỏ | HIL_01, cuốc và đèn. Bài Tê Giác ăn mất cà chua. Thưởng 4 bí ngô. "Cái cổng sau nhà tôi mở rồi, lần sau khỏi qua lũ tê giác" (D) | Bỗ bã, thực tế, cười khà khi nghe chuyện ném cà chua cho tê giác. Là người trao bí ngô | Lùn chắc. Mũ mỏ gắn đèn, mặt phủ bụi đỏ, cuốc chim vác vai. Bí ngô chất đống trước nhà |
| N_HIL02 | Người chăn cừu | HIL_02, chuông. Bài đẩy Tê Giác vào hốc vách. "Đường dốc sau chuồng tôi đi tắt xuống trạm, tôi mở cho anh" (D) | Mơ màng, kiên nhẫn. Cả đời lùa đàn nên giỏi nhất một việc: biết nên đẩy con vật về phía nào. Khớp bài "đẩy nó đi đâu" | Cao gầy. Gậy móc cao quá đầu, áo choàng len xù trắng khiến nhìn xa giống một con cừu đứng, chuông đeo hông |
| N_HIL03 | Thợ rèn kiêm may | HIL_03, 4 quặng đồng tự đào trong bãi Lợn Lòi. Sau giao: xuống thành mở Xưởng, không còn là khách trên map | Ít nói, cục mịch mà khéo tay. Sợ Lợn Lòi nên không tự đi đào được: đó là lý do của đơn | To tròn. Tạp dề da cháy sém. Một tay đeo găng rèn, tay kia đeo đê khâu: đọc ra ngay "kiêm may". Cuộn len cài thắt lưng |
| N_HIL04 | Chủ trại len | HIL_04, 2 bánh cà rốt tự nấu. Bài đàn 3 Tê Giác trên Dốc Len. Chuồng Cừu tùy chọn ở gần | Đảm đang, chu đáo, tay không lúc nào ngừng đan. Kỹ tính với hàng tự làm | Trung bình nữ. Khăn len nhiều màu quấn mấy vòng, que đan cài tóc, giỏ len |
| N_HIL05 | Lính trạm đèo | HIL_05, thư niêm. Bài tự lên kế hoạch. "Thư niêm này lên Đỉnh Gió đó. Bên kia cổng, đường còn dốc lắm" (D) | Trẻ, kỷ luật, chán vì gác chỗ vắng, tò mò mọi tin từ dưới thành. Nghiêm hẳn khi cầm thư | Trung bình nam. Áo khoác đồng phục xanh chàm, khăn trắng, giáo có lá cờ nhỏ |
| N_HIL06 | Thợ mỏ đá | HIL_06, đe sắt, kiện nặng. Sau giao: cho xe goòng chạy | Chậm, chắc, nói từng tiếng một. Khỏe nhất vùng mà vẫn chê cái đe nặng | To tròn, to nhất map. Tay trần, búa tạ, phủ bụi đá trắng (khác bụi đỏ của thợ mỏ đồng) |
| N_HIL07 | Người giữ đèo | HIL_07, dầu đèn hiệu, sau Boss Sừng Đá. Thắp đèn hiệu ở Chòi Gió để trạm mở cổng Bắc | Cô độc, kiên định, ít lời, mắt nheo vì gió. Đã chờ dầu nhiều năm | Cao gầy. Áo choàng bay ngang trong gió, kính chắn gió, khăn che nửa mặt, bình dầu |
| NPC_GATE_GUARD | Lính gác cổng Bắc | Không phải khách. Sau HIL_07 đứng chắn lối lên Đỉnh Gió tại (104;3) và nói điều kiện còn thiếu (D), tránh sang khi đủ SWA_08 và Lv15 | Lì, đúng luật, không ác ý. Câu "Anh còn non tay" (D) cho thấy ông trêu chứ không dọa | To tròn, thân đủ chắn lối 3 m. Cùng đồng phục xanh chàm với lính trạm đèo, già hơn, khoanh tay |

---

## 5. Đầm Lầy: 8 khách (SWA_01 đến SWA_08)

Nền tím than, điểm nhấn xanh lân tinh, ánh sáng từ dưới lên. Trang phục khách dùng vàng ấm, cam nhạt và trắng để tách khỏi nền.

| ID | Vai trò | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|---|
| NPC_SWA01 | Ngư dân | SWA_01, đèn lồng câu đêm. Bài đọc vòng đập của Ếch. Thưởng 4 dưa hấu | Lầm lì, kiên nhẫn, ghét Ếch vì làm động cá. Nói khẽ và muốn người khác cũng khẽ | Trung bình nam. Nón rộng rủ vành, áo tơi, cần câu dài, ngồi vắt chân trên sàn cọc. Dưa hấu ngâm trong lưới dưới sàn |
| NPC_SWA02 | Người gác cống | SWA_02, bánh xe cống. Bài làm choáng Goblin để đứng quay cống. Sau giao: lắp bánh xe vào Cống Đông. Không nằm trong pool đơn bảng | Mê máy móc, coi cống như con, càu nhàu Goblin nghịch bánh xe. Chuyện gì cũng quy về mực nước | Lùn chắc. Áo lấm dầu, ủng lội cao tới đùi, cờ lê to, thước đo nước vạch đỏ |
| NPC_SWA03 | Người trồng chanh | SWA_03, kéo tỉa. Bài điện lan qua đàn Ếch ướt. Thưởng hạt chanh điện | Lanh lợi, nói nhanh, hay giật mình, thích thử nghiệm. Sống giữa chanh điện nên lúc nào cũng tích điện | Trung bình nữ. Tóc dựng đứng vì tĩnh điện, găng và ủng cao su dày, kéo cán gỗ, giỏ chanh thỉnh thoảng lóe tia nhỏ |
| NPC_SWA04 | Người trạm cân | SWA_04, quả cân đồng. Bài C03 đầy đủ: làm ướt rồi mới điện | Công bằng tới mức khó tính, cân đo cả lời nói. "Đủ hai bên thì mới xong": khớp combo hai bước | Cao gầy. Cân đòn vác vai, chuỗi quả cân đeo cổ, kính một mắt, áo ghi lê |
| NPC_SWA05 | Bà đồng nhà sàn | SWA_05, súp bí ngô tự nấu. Bài tự lên kế hoạch. Soi chén nước thấy kiện niêm đi lên ngọn núi có đèn đã tắt, chỉ tay về hải đăng (D) | Bí ẩn mà ấm, nói nửa câu, biết trước người chơi sẽ tới (bát đã dọn sẵn) | Già còng. Áo nhiều lớp treo bùa và xương cá, chén nước soi, tóc bạc dài, vài con đom đóm bay quanh đầu |
| NPC_SWA06 | Người muối cá | SWA_06, bao muối, kiện sợ ướt. Sau giao: mở đò ngang Gò Muối | Cẩn thận quá mức với nước, che chắn mọi thứ, ghét mưa. Khớp kiện sợ ướt | Trung bình nam. Tay và tạp dề trắng muối, lúc nào cũng giương một cái dù vải dầu, cá khô treo dây quanh lều |
| NPC_SWA07 | Thợ đóng thuyền | SWA_07, cối đá, kiện nặng. Sau giao: ván đơn thành ván đôi | Hào sảng, làm gì cũng làm cho rộng, cho chắc. Chính ông là người đóng thêm tấm ván thứ hai | To tròn. Bào gỗ, vỏ bào dính râu, bút chì thợ mộc, khung thuyền dở sau lưng |
| NPC_SWA08 | Người giữ Cống Cái | SWA_08, trục bánh xe, sau Boss Ộp Đại. Mở đò dọc về Bến Bắc. "Nước rút rồi, đêm nay thấy được đèn trên núi. Mà sao hải đăng vẫn tối?" (D) | Trầm, nhìn nước đoán trời, đã sống cạnh Ộp Đại nhiều năm mà không oán | Cao gầy như cây sào. Áo mưa dài tới gót, mũ trùm, sào đo nước. Phải khác hẳn người gác cống SWA_02 vì cùng nghề: một người thấp lấm dầu, một người cao khoác áo mưa |

---

## 6. Đỉnh Gió: 9 khách (PEA_01 đến PEA_09, PEA_05 là đơn cuối)

Nền tuyết xanh lạnh, điểm nhấn cam đèn lồng. Trang phục khách dùng tông ấm sẫm (nâu, đỏ gạch, vàng đất). **Không khách nào có vòng đèn trên đất**: vòng đèn là dấu của Lính gác thù địch.

| ID | Vai trò | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|---|
| NPC_PEAK_COOK | Đầu bếp trại | PEA_01, gói gia vị. Bài đọc vòng đèn và hiểu tù và. Thưởng nho tím. Sau giao: mở lối gánh nước | Nóng tính, to tiếng với lính mà thương lính. Biết lính ăn nho xong là ngủ gật, nên là người trao nho | To tròn. Tạp dề, mũ lông, muôi dài như vũ khí, đòn gánh nước dựng cạnh bếp |
| NPC_PEAK_WATCH | Lính trực đêm | PEA_02, chăn len. Bài Sleep và luật đánh thức nhau | Thiếu ngủ, ngáp giữa câu, tốt bụng. Lén đặt chăn. Khớp bài Sleep | Trung bình nam. Quấn chăn ngoài áo lính, mũ lệch, quầng mắt, cốc nước nóng bốc khói. Bỏ đèn và tù và ở góc tháp |
| NPC_PEAK_QM | Quản kho lương | PEA_03, 2 phô mai tự nấu. Bài lén mang hàng vào kho giữa trại. Giữ cổng tiếp tế | Keo kiệt, đa nghi, đếm từng miếng. Muốn hàng vào kho mà không ai thấy để khỏi phải chia: lý do của bài lén | Cao gầy. Áo lông nhiều túi, bàn tính, chùm chìa khóa, đứng nép ở sân sau kho |
| NPC_PEAK_LAMP | Thợ sửa đèn | PEA_04, bánh răng sắt. Bài ôn bốn loài cũ. Sau giao: mở lối lên hải đăng | Mê máy, lơ đãng, lẩm bẩm một mình, lạc quan rằng đèn sắp sáng lại | Lùn chắc. Kính lúp đẩy lên trán, thắt lưng dụng cụ, bánh răng xâu dây đeo cổ, tay lấm dầu |
| NPC_PEAK_OIL | Người giữ kho dầu | PEA_06, đèn bão, kiện phát sáng. Sau giao: mở Cổng Dốc Đông | Sợ lửa tới ám ảnh, nói thì thào, cấm mọi tia lửa quanh kho. Nhận một cái đèn đang cháy là cực hình với ông: khớp kiện phát sáng | Trung bình nam. Áo dày, xô cát cầm tay, biển cấm lửa. Là người duy nhất trong trại không mang đèn |
| NPC_PEAK_HUNTER | Thợ săn | PEA_07, thịt hun khói, kiện có mùi. Sau giao: Sói WE5 bỏ đi | Lạnh, thực dụng, ít lời. Em đề xuất là **chị của thợ săn ở Rừng** để hai "Thợ săn" không bị nhầm mà còn nối hai vùng | Cao gầy (dùng lại dáng thợ săn Rừng). Áo lông trắng, giày lưới đi tuyết, cùng chiếc lông vũ đỏ trên mũ như người em |
| NPC_PEAK_ICE | Người đục băng | PEA_08, muối đá, kiện nặng và sợ ướt. Sau giao: đường băng | Vui tính, lì, nói to vì gió, ngã thì cười | To tròn. Cưa băng dài, móc băng, xe trượt chở khối băng, râu đóng đá, má đỏ |
| NPC_PEAK_CABLE | Người gác cáp treo | PEA_09, ắc quy, kiện phát sáng và nặng. Sau giao: cáp treo chạy. "Kiện phủ bụi trên kệ bưu cục dưới thành, tới lúc mang lên rồi đó" (D) | Lắm lời, cô đơn giữa vực, biết hết chuyện dưới thành. Là người nhắc tới kiện niêm phong nên phải là người hay chuyện | Trung bình nữ. Mũ lưỡi trai có kính, còi, đai an toàn móc dây, tay quay cáp |
| NPC_PEAK_KEEPER | Người giữ hải đăng | PEA_05, kiện niêm phong, đơn thứ 37, sau Boss Đội Trưởng Đèn. Giao xong đèn hải đăng sáng lại | Già, đã chờ nhiều năm, không ngạc nhiên khi người chơi tới. Nhận kiện như nhận lại một lời hứa | Già còng. Áo choàng dài bạc màu, râu trắng, tay cầm một cây đèn đã tắt, đứng ở chân cầu thang |

---

## 7. Vật nuôi

Số liệu từ Master 9.2 và Balance mục 14. Animation ra sản phẩm đã có ở Master 9.2.1. Phần tính cách và dấu hiệu là đề xuất.

| Loài | Chức năng (từ design) | Cá tính (đề xuất) | Ngoại hình đặc trưng (đề xuất) |
|---|---|---|---|
| **Gà** | Mua ở Chợ từ Lv6, 60 vàng. Mỗi lượt 180 s cho 1 trứng. Trứng là nguyên liệu của mọi Bom quả và bánh cà rốt | Lăng xăng, tò mò, chạy theo chân người chơi trong chuồng | Tròn, trắng kem, mào đỏ nhỏ. Nhún và xù lông trước khi trứng nảy ra (D) |
| **Bò** | Cứu ở Rừng, hai con: chuồng trong Trại Gỗ (FOR_03) và chuồng ở Bãi Bò Lạc sau mini Boss Lợn Nanh. Mỗi lượt 300 s cho 1 sữa (súp bí ngô, phô mai) | Chậm, hiền, biết ơn: lúc được cứu dụi đầu vào người chơi rồi mới chạy về | To, khoang trắng nâu, mắt to, lục lạc ở cổ. Con thứ hai khoang đen để phân biệt. Lắc người, vẫy tai trước khi chai sữa bật ra (D) |
| **Cừu** | Cứu ở Đồi Đá, hai con: chuồng trong hốc khuất gần Dốc Len (HIL_04) và con buộc sau rương của mini Boss Tê Giác Đen. Mỗi lượt 360 s cho 1 len (áo len ở Xưởng) | Nhát, hay giật mình, đi đâu cũng dính nhau | Một cục bông trắng, mặt và chân sẫm. Lông phồng lên rồi bung thành cuộn len, còn lại lớp lông ngắn (D) |

**Dấu hiệu chung em đề xuất để không nhầm với quái (luật anh đặt 30/11):** thú nuôi luôn tròn, màu sáng, mắt to, và **mỗi con đeo một dải khăn đỏ bưu cục sau khi được cứu**. Quái không bao giờ có khăn. Con Bò và con Cừu còn trong chuồng nhốt chưa có khăn; mở chốt, vuốt đầu (D) thì người chơi buộc khăn cho nó.

---

## 8. Chỗ hở và mâu thuẫn em thấy khi gộp

Xếp theo mức ảnh hưởng. Mỗi mục kèm một khuyến nghị.

1. **Trại Canh ở Đỉnh Gió chưa có lý do truyện.** Lính gác là quái, phát hiện là đánh người chơi. Nhưng đầu bếp, lính trực đêm và quản kho của chính trại đó lại là khách, và sau Boss thì Đội Trưởng đứng nghiêm chào. Design không nói vì sao lính đánh người đang giao hàng cho trại mình. **Anh đã chốt 30/11/2026:** thêm một câu nền: từ khi hải đăng tắt, trại có lệnh "không ai được lên đỉnh". Lính chỉ làm đúng lệnh; các khách trong trại là những người muốn đèn sáng lại nên lén đặt hàng. Cách này không đổi luật nào, giải thích luôn vì sao phải lén và vì sao Đội Trưởng chào khi đèn sáng. Cá tính của chín khách Đỉnh Gió ở mục 6 viết theo hướng này. Đã ghi ở Map Đỉnh Gió mục 2 và World mục 6.
2. **Kiện niêm phong chưa có nội dung.** World mục 6 chỉ nói giao xong thì đèn sáng. **Anh đã chốt 01/12/2026:** kiện chứa thấu kính của đèn hải đăng. Đã ghi ở World mục 6 và Map Đỉnh Gió mục 2. Thợ sửa đèn (bánh răng), người giữ kho dầu (dầu), người gác cáp (ắc quy) khi đó thành một chuỗi "gom đủ đồ để thắp lại đèn", và người giao kiện ở bưu cục là người từng bỏ dở chuyến này.
3. **Người trông chuồng N05 vướng luật 30/11.** Luật mới: quái không phải gia súc. Nhưng N05 nhận bao cám, hai con Lợn Lòi đứng trong "chuồng", và sau giao ông thả lợn lòi con ra sân. Điểm này đã treo từ lần đổi tên loài. **Anh đã chốt 01/12/2026:** giữ bài, đổi chuyện: hai chuồng là chuồng trống bị Lợn Lòi chiếm, cám là cho đàn gia súc sắp về, bỏ chi tiết thả lợn lòi con. Dòng N05 ở mục 2 đã viết theo hướng này. Đã ghi ở Map Đồng Cỏ mục 10 (D05) và Master 12.8.
4. **Hai "Thợ săn" (FOR_01 và PEA_07).** Trùng tên vai trò, cùng dính tới Sói và thịt hun khói. **Khuyến nghị:** hai chị em, như đã ghi ở mục 6.
5. **Trong thành gần như không có người.** Design chỉ có ba NPC cố định cộng thợ rèn. World mục 7 lại nói "khách trong thành và trên map đặt món" cho đơn sản xuất, nhưng trong thành chỉ có thủ kho. **Khuyến nghị:** chưa thêm NPC lúc này; quyết khi viết Town Spec. Nếu cần sớm thì thêm đúng hai cư dân làm khách đơn sản xuất.
6. **Bếp không có NPC, Xưởng thì có.** Master 10 coi cả hai là trạm, nhưng Xưởng có thợ rèn đứng. **Khuyến nghị:** giữ Bếp là bếp nhà của người chơi, không NPC, để tiết kiệm một nhân vật và hợp với việc Bếp nằm cạnh farm.
7. **Đò ngang và đò dọc ở Đầm Lầy chưa nói ai chèo.** Xe goòng và cáp treo cũng là lối tắt nhưng cáp treo có người gác. **Khuyến nghị:** đò tự kéo bằng dây, không NPC, giống xe goòng.
8. **11 khách của lớp v3 chưa có dòng trong bảng đơn bảng** (FOR_06, 07; HIL_06, 07; SWA_06 đến 08; PEA_06 đến 09). Việc này đã ghi là còn mở từ trước, em nhắc lại vì nó quyết định các NPC này có đời sống sau đơn chính hay không.
9. **Chưa NPC nào có tên riêng, tuổi hay giới.** Design chỉ cố định ba người qua cách gọi: bà lang, bà đồng, bác trồng cà chua. Giới và tuổi ở các bảng trên là em tự chia cho đều. Tên riêng em chưa đặt vì đó là nội dung production cần anh duyệt.
10. **Nhân vật người chơi chưa có mô tả.** Master mục 3 chỉ có chỉ số. Các câu thoại đã viết đều gọi người chơi là "anh". Không thuộc danh sách NPC nhưng họa sĩ sẽ cần cùng lúc.

## 9. Trạng thái (01/12/2026)

- File này nằm trong bộ design, dẫn từ Master 17.5, Changelog 3.13 và Tóm tắt mục 14.
- Ba điểm anh chốt đã ghi vào Map Đỉnh Gió, World, Map Đồng Cỏ và Master. Không đổi luật, số, tọa độ hay lời giải nào.
- Còn mở: bảy điểm 4 đến 10 ở mục 8, và việc anh duyệt cá tính, ngoại hình từng NPC.
