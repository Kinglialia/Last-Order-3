# CHUYẾN HÀNG CUỐI CÙNG — DESIGN MASTER v2

**Godot 4.x · Mobile · Single-player · 3D Fantasy Delivery · Low poly cel shading**

**v2 · 26/11/2026, cập nhật 29/11/2026 cho Đồng Cỏ v3** (mục 12.8 viết lại thành sáu đơn; các chỗ ghi mốc D05 đổi sang D06). Viết lại từ Design Master gốc (27–28/10/2026) cho bộ design v2. Giữ nguyên mọi luật đã chặt hoặc đã playtest; áp các thay đổi đơn giản hóa (C1–C11), làm rõ (R1–R8) và bổ sung (N1–N8) ghi trong `00_README_Changelog.md`. Chỗ nào trong file này khác bản gốc đều dẫn mã thay đổi, ví dụ "(C2)".

**Quy ước giữ nguyên:** Master giữ luật; **mọi con số nằm ở `02_Balance_Master_v2.md`** và được dẫn bằng key (vd. `PLAYER_01.dash_distance`); Map Spec (`04`–`08`) giữ tọa độ, kích thước không gian, encounter và cờ lưu; `03_World_v2.md` giữ đồ thị thế giới, tiến trình và chuỗi đơn chính. Nhãn: K đã chốt · B baseline · A đề xuất cho build playtest · TBD chưa có.

Luật nhận/giao/hủy/thất bại ở mục 12 áp dụng toàn game.

**Quyết định cũ vẫn giữ (27/10/2026):** M1 mỗi vùng tác động mỗi quái một lần; M2 điểm hồi sinh trong thành phố dùng chung teleport về; M4 đánh dấu biểu tượng mọi đơn đã nhận; M5 lối tắt mở khi giao xong đơn. M3 (bán kính giao hàng) nay có số A ở Balance v2 `DELIVERY_01.delivery_interaction_radius`.

Trong file này, "Balance" luôn là `02_Balance_Master_v2.md`.

Tài liệu cùng bộ: `00_README_Changelog.md`, `02_Balance_Master_v2.md`, `03_World_v2.md`, Map Spec `04`–`08`; camera chi tiết dùng nguyên `../Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md`.

## Mục lục

1. VISION & CORE PILLARS
2. CORE LOOP
3. CHARACTER DESIGN
4. CONTROL
5. COMBAT SYSTEM
6. MONSTER SYSTEM
7. WORLD & MAP DESIGN
8. ITEM SYSTEM
9. FARM SYSTEM
10. CRAFT SYSTEM
11. ECONOMY
12. ĐƠN HÀNG
13. CAMERA SYSTEM
14. ART DIRECTION
15. AUDIO
16. OTHERS
17. CITY DESIGN NOTE
18. SAVE SYSTEM

---

# 1. VISION & CORE PILLARS

**Chuyến Hàng Cuối Cùng** là game mobile single-player 3D fantasy. Người chơi khởi đầu là một người giao hàng bình thường, sau đó phát triển năng lực, trang bị và tài sản để vừa giao hàng, vừa tự tạo ra những món hàng NPC cần.

Giao hàng là nhịp chính xuyên suốt: chuẩn bị trong thành → đi ra vùng ngoài thành → vượt quái và thử thách địa hình → giao khách → trở về, nhận tiến bộ và chuẩn bị chuyến tiếp theo. Ban đầu hàng có sẵn; về sau có nhiều đơn, công thức NPC, tìm nguyên liệu, trồng trọt, chăn nuôi, chế tạo và chế biến.

Combat phục vụ mở đường: dùng nông phẩm khống chế/gây hỗn loạn, chọn thời điểm, vị trí và combo; không lấy giết quái hoặc bào HP làm mục tiêu. Thao tác nhẹ bằng joystick, Dash, Action và nút nông phẩm trực tiếp.

Mỗi lần ném là **bữa tiệc thị giác về màu sắc**: quả lớn dần khi bay, bung mạnh khi chạm, để lại dấu vết đặc trưng trong lúc trạng thái còn hiệu lực. Chi tiết tại 5.2.

Đích trải nghiệm là một người giao hàng ngày càng giỏi và có khả năng tự sản xuất hàng hóa; không chuyển thành game farm tách rời các chuyến giao.

## 1.1 Core Pillars

1. **Giao hàng liên tục, định hướng rõ:** onboarding giới thiệu từng đơn/một đích; luật giữ đơn theo 12.1.
2. **Movement responsive, control nhẹ:** joystick, Dash, Action riêng; bấm quả để tự vào tầm và ném.
3. **Thử thách có lời giải:** sau một hai đơn hướng dẫn, mỗi đơn có tình huống mới và tiến bộ thấy được.
4. **Nông phẩm có công dụng ổn định:** khác nhau theo hiệu ứng; một số quái anti một số quả theo bảng sẽ duyệt.
5. **Combo liên tưởng được:** trượt ngã, hoảng lan, điện lan qua Ướt; không công thức biến hóa tùy ý.
6. **Sản xuất nối khám phá:** nguyên liệu/giống ngoài thành mở hàng giao và công cụ mới.
7. **Phản ứng hài và màu rõ:** chất liệu quả phong phú trên quái, tương ứng với trạng thái đang hoạt động.
8. **Mở scope theo progression:** farm sau D06; chăn nuôi và Bếp ở Lv6; Xưởng sau HIL_03; mỗi map mở một mảnh sản xuất (World v2 mục 3).

---

# 2. CORE LOOP

**Vòng một chuyến (2–5 phút):** gieo/cho ăn ở farm → nhận đơn → chuẩn bị quả, bình, món nấu → ra cổng (hoặc dịch chuyển tới trạm) → đọc tình huống, giải encounter bằng di chuyển/Dash/nông phẩm → giao → lối tắt hoặc Portal về thành (hồi đầy máu, C2) → thu hoạch → nấu/rèn → chuyến sau.

**Vòng dài hạn:** chuỗi 37 đơn chính (v3; bản trước 26) qua 5 map mở dần động từ mới (World v2 mục 5) → đơn bảng và đơn sản xuất lặp lại để lấy vàng → nâng cấp bằng vàng (trần ba lô, ô đất, chuồng) và trang bị → mở vùng mới theo level và đơn chính → "chuyến hàng cuối cùng" (PEA_05) → post-game đơn bảng khó.

**Vì sao vòng này giữ được người chơi (A):** mỗi chuyến kết thúc bằng một thứ thấy được ngay (vàng, quả chín, lối tắt mới), và mỗi lần về thành lại có việc "gieo trước khi đi" tạo lý do cho chuyến sau. Farm chỉ phục vụ chuyến giao (pillar 6), không thành game riêng.

- Luật giữ đơn: mục 12. Trồng trọt/chăn nuôi: mục 9. Craft: mục 10. Kinh tế: mục 11.

---

# 3. CHARACTER DESIGN

## 3.1 Phạm vi và trạng thái

Tập trung level/XP, chỉ số, di chuyển, hành động, nhận sát thương, portal và hồi sinh. Những phần chưa được duyệt chi tiết tiếp tục để TBD; không tự suy ra chỉ số tăng theo level hoặc khả năng mới.

## 3.2 Level, XP và phát triển năng lực

**Mở tính năng (K):** tính năng và nội dung chủ yếu mở theo level. Mở theo đơn (Dash sau D01, farm sau D06, Xưởng sau HIL_03, hạt chanh sau SWA_03, nho sau PEA_01) ghi trong `unlocks_on_complete` của đơn đó (12.7). Lịch mở đầy đủ: World v2 mục 4.1.

**XP (K, đơn giản hóa C10):** **chỉ giao đơn cho XP.** Farm, chăn nuôi, craft cho 0 XP. XP của các đơn bắt buộc được tính để chắc chắn đạt level L sau đơn bắt buộc thứ N trên con đường ít XP nhất (bảng: Balance v2 `XP_PROGRESSION_02`). Đơn bảng cho XP thấp hơn đơn chính; người làm thêm lên level sớm hơn là được phép. Nội dung không được mở sớm hơn một đơn cụ thể thì gắn vào đơn đó, không gắn level.

**Trục sức mạnh (K, cập nhật C3):** trục chính là **nâng cấp mua bằng vàng**: trần cộng dồn ba lô (8.5), ô đất (9.1), chuồng (9.2). Máu tối đa tăng theo level (3.3.3). Trang bị (8.4) cộng thuộc tính nhỏ. Không còn cấp nông phẩm (C3): hiệu ứng nhiều mục tiêu đến từ Bom quả (10.3).

Tốc độ chạy và Dash không tự tăng theo level; chỉ thay đổi qua thuộc tính trang bị và bình (8.3).

## 3.3 Di chuyển và máu

Thông số: Balance `PLAYER_01` (tốc độ chạy gốc, máu ban đầu, sát thương đòn quái cơ bản, bảo vệ/giật lùi sau trúng đòn) (gồm tốc độ thấp nhất, gia tốc tăng/giảm, deadzone, tốc độ xoay model). Không tự áp các giá trị P như đã duyệt.

Nhân vật xoay mượt theo di chuyển; phản ứng trúng đòn theo 3.3.2. Hồi máu khi vào thành theo 3.3.1; ngoài thành bằng bình máu theo 8.1.

**Chạy mặc định, không thêm nút chạy riêng (cập nhật 28/10/2026 theo bản đã playtest).** Tốc độ chạy theo độ nghiêng joystick: qua deadzone thì chạy từ tốc độ thấp nhất, nghiêng hết thì đạt tốc độ tối đa. Tăng và giảm tốc theo gia tốc riêng (`PLAYER_01.min_run_speed`, `run_speed`, `acceleration`, `deceleration`, `joystick_deadzone`). Hướng chạy lấy ngay theo joystick; model nhân vật xoay dần theo hướng chạy (`turn_speed_deg`). Chạy chéo tường bỏ thành phần vận tốc hướng vào tường, giữ thành phần dọc tường; chạy thẳng thì dừng. Góc kín dừng, không tự path vòng góc. Dash vẫn dừng khi đụng tường/thân quái.

### 3.3.1 Hồi máu khi vào thành (C2, thay ghế công viên)

- **Vào thành bằng bất kỳ đường nào** (đi bộ qua cổng, Portal, hồi sinh) thì máu **hồi đầy ngay** (`PLAYER_01.city_entry_full_heal`). Hiệu ứng: dải sáng xoắn quanh người từ chân lên một lần khi qua cổng/xuất hiện, tim phồng lần lượt.
- Ngoài thành chỉ hồi bằng bình máu (8.1).
- Công viên magic vẫn có trong thành làm trang trí và chỗ đứng ngắm; không có Action Nghỉ ngơi.
- **Lý do:** ghế 30 s/½ tim khiến cố tình chết là cách hồi máu nhanh hơn đi về; "về nhà là khỏe" là một luật một câu, và làm thành phố thành vùng an toàn có ý nghĩa.

### 3.3.2 Nhận sát thương và giật lùi — baseline đã đồng ý để thử

Thông số: `PLAYER_01.standard_enemy_hit_damage`, `hit_protection_after_damage`, `hit_recoil_distance`, `hit_recoil_duration`, `blocked_hit_extends_protection`, `blocked_hit_adds_recoil`.

- Đòn quái cơ bản hợp lệ gây mất máu theo thông số. Bảo vệ sau trúng đòn bắt đầu ngay thời điểm thực sự nhận sát thương.
- Đòn bị chặn trong cửa sổ này không gây thêm sát thương, không giật lùi thêm và không kéo dài/reset thời gian bảo vệ.
- Nhân vật giật lùi theo thông số, sau đó điều khiển lại ngay; không cộng thêm khóa thao tác hoặc recovery. Ngoại lệ: cú lao lợn lòi dùng quãng húc bay riêng và có thể phá rào yếu (6.3).
- Giật lùi và bảo vệ bắt đầu cùng lúc; không chờ hết giật lùi mới tính bảo vệ. Bảo vệ không cho xuyên thân quái.
- Giật lùi bị tường/vật cản chặn thì dừng ở phía đang tiếp cận; không xuyên vật cản, không bị đẩy/sửa chồng lấn sang bên kia quái. Hướng tính giật lùi cho đòn từ sau lưng/đạn và xử lý mép vực còn cần chốt cụ thể.
- Cửa sổ bảo vệ sau trúng đòn độc lập về định nghĩa với bảo vệ đầu Dash (3.4.2); cách gộp khi chồng nhau phải chốt trong bảng ưu tiên trạng thái, không tự cộng dồn.
- Dùng bình khi đang giật lùi: theo 8.1. Quy tắc ngắt ném/Action ở 3.5–3.8; ưu tiên giữa bình và hành động khác: 8.1.
- Cách nhấp nháy, màu và animation trúng đòn cần thiết kế trong animation/VFX nhân vật; chưa tự chốt chỉ từ thời gian bảo vệ.

### 3.3.3 Tăng máu tối đa theo level (K, số A)

- Máu tối đa tăng theo level: mỗi `PLAYER_01.levels_per_heart` level thêm 1 tim, tới `max_hearts_cap`. Với số A: 3 tim (Lv1) → 4 (Lv5) → 5 (Lv10) → 6 (Lv15). Mỗi mốc trùng lúc vào vùng mới (World v2 mục 4).
- Không trả vàng, không có tượng. Tim mới thêm ở trạng thái đầy (`new_heart_filled`).

## 3.4 Dash

Dash là cú lướt ngắn để đổi vị trí và né đòn. Input và phản hồi nút theo mục 4.3–4.4.

**Mở khóa Dash (28/10/2026, K):** Dash là **kỹ năng cốt lõi của nhân vật**, được mở khóa làm phần thưởng khi giao xong D01 (12.8). Trước đó nút Dash hiện ở trạng thái khóa; mở khóa xong nút mới sáng lên và dùng được (4.4). Đã mở thì giữ vĩnh viễn, không phụ thuộc vật phẩm đang mang. Vật phẩm chỉ có thể **cộng thêm** vào thông số Dash qua thuộc tính (8.3), không cấp hay lấy mất kỹ năng này. **Dash không có nâng cấp theo level hay mua bằng vàng**; thông số Dash chỉ thay đổi khi mang trang bị (thường là giày) có thuộc tính tăng Dash (28/10/2026, K).

### 3.4.1 Baseline

Thông số: `PLAYER_01.dash_distance`, `dash_duration`, `dash_cooldown_from_start`, `dash_damage_protection` (B, chưa là balance cuối). Tích trữ 1 lượt. Cooldown tính từ lúc bắt đầu Dash.

Không dùng stamina hoặc vật phẩm tiêu hao cho Dash. Không tự thêm penalty Dash Counter, choáng hoặc khóa Dash kéo dài.

### 3.4.2 Né sát thương

Trong cửa sổ `dash_damage_protection` ở đầu Dash, không nhận sát thương từ **mọi đòn quái gây sát thương** (đòn cận chiến, đạn, cú lao…). Mỗi đòn có cờ `dash_dodgeable`, mặc định là có; spec loài chỉ khai báo ngoại lệ không né được. Phần còn lại của Dash vẫn di chuyển nhưng nhận sát thương bình thường. Hiệu ứng biểu đạt bảo vệ phải hết đúng lúc cửa sổ bảo vệ hết.

Dash không tự xóa truy đuổi và không trực tiếp cấp trạng thái an toàn cho portal. Người chơi có thể né bằng việc ra khỏi đường đánh; cửa sổ bảo vệ hỗ trợ thao tác cảm ứng.

Ứng dụng: Đơn 2 dụ cặp Goblin lấy đà rồi Dash ngang; Đơn 4 dụ lợn lòi chốt hướng rồi Dash ngang để lợn lòi phá rào (12.8).

### 3.4.3 Collision và địa hình

| Đối tượng | Xử lý |
|---|---|
| Tường, rào, đá lớn, vật cản gỗ | Dừng tại va chạm; không xuyên |
| Thân quái có collision chắn đường, gồm Goblin/lợn lòi | Dừng tại va chạm, không xuyên, không đẩy quái đi để mở lối; sát thương vẫn theo cửa sổ bảo vệ |
| Đạn ong chạm trong cửa sổ bảo vệ | Hủy đạn, phản hồi né, không mất máu |
| Dốc đi bộ được | Bám mặt dốc |
| Thành cầu | Chặn như vật cản tĩnh |
| Vực/khoảng trống | Chưa dùng Dash làm kỹ năng nhảy qua vực ở giai đoạn đầu |

Thân quái luôn có tác dụng chắn đường, kể cả trong cửa sổ bảo vệ của Dash. Dùng kiểm tra va chạm theo quãng di chuyển để không xuyên ở tốc độ cao. Khi va chạm, dừng ở phía tiếp cận; nếu cần sửa chồng lấn thì giữ player ở phía vừa đi tới, không dịch qua sau quái hoặc xuyên rào. Fear khiến quái rời vị trí nên tạo lối thật; Slow/Stun không tự tắt collision của thân quái.

Bị vật cản tĩnh hoặc thân quái chặn thì kết thúc Dash sớm, cooldown vẫn tính từ lần kích hoạt và không hoàn lại. Không mất máu/choáng chỉ vì va chạm; đòn quái vẫn gây sát thương nếu trúng ngoài cửa sổ bảo vệ. Không tiếp tục lướt xuyên sau khi cửa sổ bảo vệ hết.

### 3.4.4 Kết thúc và hành động khác

Kết thúc Dash: còn joystick thì chạy theo hướng joystick hiện tại; đã thả thì dừng, không trượt thêm. Không tự quay về quái; không có recovery đứng khựng sau Dash.

| Trạng thái | Kết quả khi bấm Dash |
|---|---|
| Đang chạy hoặc đứng | Thực hiện ngay nếu sẵn sàng |
| Đang tương tác tài nguyên tuần tự | Bỏ input Dash, không xếp hàng; xem 3.6 |
| Đang diễn động tác ném | Không Dash; xem 3.5.3 |
| Đang tự tiếp cận để ném | Hủy tiếp cận, Dash ngay nếu sẵn sàng (3.5.1) |
| Đang mở portal | Hủy mở; xem 3.7.1 |
| Đang bị đẩy lùi do hit | Bỏ input, không giữ lại để chạy sau; hết giật lùi (3.3.2) phải bấm lại. Không thêm khóa kéo dài |
| Hội thoại hoặc trạng thái chết | Không Dash |
| Danh sách đổi vật phẩm đang mở | Chưa duyệt; xem 4.6 |

**Trong Dash** (nguồn duy nhất của luật này): bấm Ném/Tương tác/bình không thực hiện, không tiêu đồ và không xếp lệnh tự chạy sau. Nếu cùng nhịp nhận được Dash và Ném thì ưu tiên Dash, không tiêu vật phẩm. Một lần chạm UI không được đồng thời kích hoạt nhiều nút.

## 3.5 Hành động ném — đã chốt

### 3.5.1 Chọn và tiếp cận mục tiêu

- Không có nút chọn mục tiêu riêng. Mặc định chọn **quái hợp lệ gần nhất**; chạm trực tiếp quái để đổi lựa chọn, chỉ chọn chứ không ném/tự chạy. Giữ lựa chọn thủ công khi còn hợp lệ; mất hợp lệ thì trở về chọn gần nhất.
- Chỉ chọn quái cùng map, đang thấy trên màn hình, không bị che hoàn toàn. Quái sau tường kín/ngoài màn hình không chọn được. Thấy quái sau vật cản thấp vẫn có thể chọn, nhưng quỹ đạo phải vượt được vật cản.
- **Tầm ném là thông số riêng của từng loại quả** (key `throw_range` trong section của quả đó ở Balance, vd. `FRUIT_TOMATO_01.throw_range`), theo bảng tham số quả 5.4.4.
- **Phạm vi nhận mục tiêu và giới hạn tự tiếp cận là luật chung của nhân vật** (`PLAYER_01.target_acquisition_radius`, `auto_approach_path_limit`, `auto_approach_timeout`), áp dụng cho mọi quả. Phạm vi nhận mục tiêu phải lớn hơn tầm ném của mọi quả đang có.
- Bấm một quả: mục tiêu trong tầm của **quả đó** thì bắt đầu ném. Ngoài tầm nhưng trong phạm vi nhận: tự đi vào tầm của quả đó theo path hợp lệ, dừng khi chạm giới hạn đường đi hoặc thời gian nào trước; chưa ném được thì hủy.
- Không tự chạy xuyên thân quái/tường, qua cổng/chuyển map, ra ngoài thành tìm quái hoặc đuổi vô hạn. Joystick/Dash hủy auto-approach ngay.
- Có dấu chọn mục tiêu để user biết sẽ ném vào đâu; khác biệt solid trong tầm/dashed kèm dấu bước chân khi cần tiếp cận là hướng UI đã chọn, layout chi tiết còn cần duyệt.
- Không mục tiêu/quá xa/không có đường/hết quả: phản hồi ngắn, không tiêu quả: nút quả rung và mờ, biểu tượng lý do hiện trên đầu nhân vật (A, 30/11/2026); câu chữ production duyệt sau.

### 3.5.2 Động tác, thời điểm tiêu quả và đường bay

- Vừa chạy vừa ném: chân/thân dưới theo joystick, thân trên xoay và ném; không dừng hoặc giảm tốc vì ném. Đứng yên có phiên bản tại chỗ.
- Quả nhỏ một tay; **dưa hấu và bí ngô hai tay**. Khi chạy mà ném ra sau, hai quả lớn được hất hai tay qua đầu ra sau; chân vẫn chạy hướng cũ.
- Động tác ngắn nhưng đọc rõ lấy đà → thả quả → thu tay. Thời lượng nhịp vung là `throw_animation_duration`; quả rời tay ở cuối nhịp vung, phần thu tay là trình diễn và không khóa hành động (A, 30/11/2026). Không tự coi tốc độ bay hay timer impact là thời gian khóa hành động.
- Tầm/điều kiện nhìn thấy được kiểm tra lúc bắt đầu động tác. Đã bắt đầu hợp lệ thì tiếp tục dù quái chạy ra xa hoặc bị che sau đó; không tự đổi target giữa động tác.
- **Trừ đúng 1 quả khi rời tay**. Bị đánh trước lúc phóng: hủy, không trừ quả; đã phóng thì projectile tiếp tục và không hoàn quả.
- **Quả bám mục tiêu (29/11/2026, K):** sau khi rời tay, quả bay theo mục tiêu đã chọn cho tới khi chạm; quái di chuyển, chạy trốn hay ra khỏi tầm ném **không né được**. Áp dụng cho mọi loại quả và Bom quả. Thời gian bay chốt lúc rời tay (cự ly lúc đó chia `projectile_speed` của quả), không dài thêm khi quái chạy xa. Thay luật cũ "khóa điểm đến lúc rời tay, không homing". **Mục tiêu không còn hợp lệ (A, 30/11/2026):** trước lúc rời tay (mục tiêu bị gỡ khỏi scene, hoặc bị che kín trước khi động tác bắt đầu) thì hủy, không trừ quả. Sau khi rời tay mà mục tiêu bị gỡ khỏi scene, quả bay tới vị trí cuối cùng của mục tiêu và vỡ ở đó: quả đơn mục tiêu chỉ có VFX, quả vùng (Bơ, Dưa hấu, Bom) bung đúng phạm vi tại điểm vỡ; không hoàn quả. Mục tiêu chạy ra sau tường kín hoặc bụi rậm giữa đường bay: quả vỡ vào vật chặn theo hai gạch đầu dòng cuối mục này. Quái không bao giờ chết hay tự biến mất trong v2, nên trường hợp gỡ khỏi scene chỉ là lưới an toàn kỹ thuật.
- Quả nhỏ khi cầm, lớn dần sau khi rời tay theo VFX; phóng to hình không tự tăng collider.
- Kết thúc động tác là được ném tiếp hoặc Dash, **không chờ quả trước chạm/hết hiệu ứng**.
- Quả va quái đầu tiên thì xử lý tại đó; không xuyên thân để tới target phía sau. Tường chặn; vật cản thấp có thể bay qua theo quỹ đạo/collider thật, chạm thì vỡ. AOE xuyên tường chưa được duyệt.
- Quả không tới mục tiêu chỉ còn hai trường hợp: bị tường chặn hoặc va quái khác đứng chắn đường bay (gạch đầu dòng trên). Bị tường chặn: quả đơn mục tiêu chỉ vỡ/VFX, không áp sang quái xung quanh; quả AOE bung đúng phạm vi tại điểm vỡ. Quả tiêu hao, không nhặt lại. Không tự biến mọi AOE thành vùng tồn tại.

### 3.5.3 Một lệnh ném chờ

- Chỉ **1 lệnh ném chờ**, chỉ áp dụng cho ném quả. Đang ném A, bấm B thì lưu B; bấm C tiếp thay B bằng C, không thành lệnh thứ ba.
- Mỗi lệnh giữ loại quả và mục tiêu ở lúc bấm. Chạm chọn quái khác không sửa lệnh đang thực hiện hoặc lệnh đã chờ; chỉ ảnh hưởng lần bấm ném sau.
- Xong động tác hiện tại thì kiểm tra lại target/tầm/số quả của lệnh chờ. Hợp lệ thì ném ngay, không hợp lệ thì hủy, không tự đuổi theo. Chưa phóng chưa trừ vật phẩm.
- Joystick vẫn cho di chuyển/đổi hướng khi ném, **không xóa lệnh chờ**. Bị đánh trúng thì ngắt động tác và xóa lệnh chờ.
- Bấm Dash khi động tác ném còn diễn: xóa lệnh ném chờ, không ngắt động tác và không lưu Dash. Khi ném xong muốn Dash thì bấm lại. Trong pha auto-approach, Dash hủy tiếp cận và dùng ngay như 3.5.1.
- Slot có lệnh chờ hiển thị viền sáng nhẹ. Queue giúp nhận thao tác sớm, không tăng tốc độ ném.
- Ném trong Dash: theo 3.4.4.

## 3.6 Tương tác — tuần tự

- Đứng sát vùng tương tác riêng của đối tượng → highlight duy nhất đối tượng và đổi Action đúng ngữ cảnh. Ra khỏi vùng thì mất highlight. Thiết kế các điểm thao tác tránh chồng vùng; khi hai vùng chồng nhau thì chọn đối tượng gần nhất, bằng nhau thì chọn đối tượng nằm phía trước mặt nhân vật (A, 30/11/2026); không dùng bán kính rộng mặc định cho mọi đối tượng.
- Bấm Action thì nhân vật tự đi quãng ngắn tới điểm thao tác bằng path hợp lệ rồi thực hiện. Giới hạn tiếp cận: `INTERACT_01.action_approach_limit` (A), tách khỏi giới hạn auto-approach của ném.
- **Ba nhóm tương tác (28/10/2026, K):**

  | Nhóm | Gồm | Luật |
  |---|---|---|
  | Khóa | Hái quả, mở rương, khai thác mỏ, mở chuồng cứu thú, thao tác trên ô farm (gieo, tưới, thu hoạch), cho ăn/thu sản phẩm thú, quay cống (Đầm Lầy) | Theo các dòng dưới đây |
  | Hủy được | Giao hàng (12.3), mở Portal (3.7.1) | Đứng yên tới khi hoàn tất; di chuyển/Dash hủy theo luật riêng của từng loại |
  | Mở UI | Chợ, Bếp, Xưởng, bảng và NPC nhận đơn, điểm dịch chuyển, hộp thư | Chỉ có trong thành (vùng an toàn). NPC khách ngoài map chỉ thoại dạng bong bóng, không khóa điều khiển |

- Nhóm Khóa: **thực hiện tuần tự**, từ khi animation bắt đầu không nhận di chuyển, Dash hoặc hành động khác và không queue. Hoàn tất → nhận vật phẩm đúng một lần → điểm tài nguyên biến mất → trả điều khiển. Animation cần ngắn gọn.
- Bị quái đánh trúng được ưu tiên: ngắt thao tác để diễn trúng đòn. Chưa hoàn tất thì không nhận đồ, tài nguyên còn để làm lại từ đầu; đã hoàn tất thì giữ kết quả, không trao lại.
- Điểm tài nguyên ngoài thành: 7.6.
- Ném khi chạy là ngoại lệ rõ ràng, **không khóa chân** theo quy tắc tương tác tuần tự. Giao hàng có đoạn ăn mừng cuối được thoát bằng di chuyển sau khi đã giao.
- Commit nguyên liệu/tiền và hủy cho từng trạm craft, farm, shop còn phải ghi trong spec system; không tự suy từ các animation đề xuất.

## 3.7 Trở về và hồi sinh

### 3.7.1 Portal

- Nút **Teleport dưới minimap**; mở từ đầu game.
- **Điều kiện mở (K):** player **không đang bị tấn công** và **không đang làm hành động nào**.
  - Không bị tấn công: không có quái nào đang truy đuổi player, đang lấy đà/ra đòn nhắm vào player, và không có đạn đang bay tới player. Quái đang bị khống chế (Fear/Stun/Sleep/Blind…) nhưng vẫn ở trạng thái truy đuổi vẫn tính là đang tấn công.
  - Không làm hành động: đứng yên; không đang ném, Dash, giật lùi, uống bình, tương tác hay hội thoại.
- **Không có cooldown (C1).** Bấm khi chưa đủ điều kiện: phản hồi ngắn, không mở.
- Bấm hợp lệ bắt đầu animation mở trong `portal_channel_duration`. Đang mở bị tấn công: ngắt, portal biến mất, ở lại map. Joystick/Dash hủy ngay.
- Trong thành không dùng Portal: nút mờ. Mang kiện hàng và đồ theo người khi qua Portal.
- Mở thành công: nhân vật tự nhảy qua; về **điểm hồi sinh trong thành phố** (M2), dùng chung cho hồi sinh và teleport về; hồi đầy máu (3.3.1).
- **Lý do bỏ cooldown:** điều kiện "không bị tấn công" đã chặn dùng Portal để thoát trận; cooldown chỉ còn tác dụng phạt người chơi đã giao xong muốn về, và làm chết trở thành đường về tốt hơn.

### 3.7.2 Hết máu và hồi sinh

- Hết máu: báo giao hàng thất bại, hồi sinh tại điểm hồi sinh trong thành phố (3.7.1) với **đầy máu tối đa hiện có**.
- Không mất Gold/XP, không hoàn quả/bình đã tiêu (`death_gold_penalty`, `death_xp_penalty`, `refund_used_items_after_death`).
- Hậu quả với đơn hàng, kiện và thời hạn: 12.5–12.6.

### 3.7.3 Dịch chuyển từ thành ra trạm — một chiều (K, chi tiết A)

Portal là đường về thành, mở ở đâu cũng được; Dịch chuyển chỉ đưa từ thành ra trạm, không có chiều ngược lại.

- **K:** giữ cả Portal và Dịch chuyển; một chiều thành → trạm; phải tới **điểm dịch chuyển trong thành**; trạm ở cổng/đường vào của map mới; chỉ tới được trạm đã khám phá.
- **A (nâng từ P gốc):** điểm dịch chuyển đặt cạnh điểm hồi sinh/teleport về. Action → bản đồ → chọn trạm → hoạt cảnh `city_travel_sequence_duration` → xuất hiện tại trạm. Trạm tự kích hoạt khi người chơi lần đầu vào map qua cửa đó; bản đồ hiện bóng mờ trạm chưa khám phá. Miễn phí, không cooldown. Mang theo kiện và đồ. Trạm nằm ngoài vùng hoạt động của mọi quái (`map_entry_no_enemy_radius`). Đồng hồ biến tố Gấp vẫn chạy.
- Mỗi map M2–M5 có đúng một trạm (World v2 mục 2); Đồng Cỏ không có trạm.
- Trạm chỉ ở cửa vào nên không bỏ qua thử thách trong map.

## 3.8 Animation nhân vật và ưu tiên — nội dung đã duyệt

### 3.8.1 Nguyên tắc sản xuất

Diễn xuất vui nhộn, động tác rõ từ camera xa, đạo cụ hơi quá khổ và balo nảy có lực. Giữ thao tác gọn; không kéo dài thời gian gameplay bằng đoạn tạo dáng. Có thể chia sẻ clip và layer thân trên/thân dưới; người làm animation quyết định cách dựng, không tự thay luật hay thêm hành động gameplay.

| Nhóm | Mô tả đã duyệt |
|---|---|
| Idle | Thở, đổi trọng tâm nhẹ; đứng lâu thỉnh thoảng chỉnh quai balo/nhìn quanh. Input thoát ngay |
| Bắt đầu/chạy/tăng tốc/dừng | Nghiêng người vào chạy, bước dài hơn khi tăng tốc, bước hãm gọn; balo trễ rồi nảy theo. Khớp gia tốc tăng/giảm và tốc độ theo độ nghiêng joystick (Balance `PLAYER_01`) |
| Rẽ | Thân nghiêng vào hướng rẽ, chân trụ rõ khi đổi gấp; balo lắc trễ. Không khóa input hoặc thêm penalty |
| Tường | Thẳng vào tường thì chân dừng, tay tì nhẹ, người chúi/balo nảy; giữ hướng không chạy tại chỗ. Đi chéo thì trượt dọc tường, không tự tìm đường vòng góc |
| Chạy nhìn lại | Đầu nhìn qua vai, vai/thân trên xoay nhẹ, chân giữ hướng chạy; trở về mượt. 180° là camera, không phải góc cổ |
| Dash | Hạ người/đạp chân ngay → lao người, tay kéo sau, balo bật theo → nối chạy hoặc đứng. Va chạm khựng/tay bật trước/balo dồn lên; không té hay thêm recovery. Khớp `dash_duration` |
| Ném | Một tay quả nhỏ; hai tay dưa hấu/bí ngô. Đứng/chạy và ném sau qua đầu theo 3.5, clip ngắn nhưng rõ, không chờ projectile |
| Uống bình | Rút bình bên hông balo → ngửa đầu uống gọn → hạ tay/nhún vai. Bình thu nhỏ biến mất, không vứt rác. Đang chạy chân vẫn chạy; thời điểm có hiệu lực theo 8.1 |
| VFX uống bình | Dải sáng mảnh xoắn quanh người từ chân lên đầu rồi tan, hạt nhỏ, màu theo bình, không che đường. Không dùng độ dài VFX để suy ra thời gian buff |
| Trúng đòn | Giật theo hướng đòn, tay bung, balo nảy, chân trượt đúng quãng/thời gian giật lùi (3.3.2). Trong thời gian bảo vệ chớp sáng nhẹ; đòn bị chặn không lặp recoil |
| Hết máu/hồi sinh | Khuỵu gối, ngồi phịch/ngả dựa balo, mắt quay vòng; hồi sinh bật ngồi, lắc đầu, đứng/chỉnh balo. Tại điểm hồi sinh (3.7.1) |
| Gieo hạt | Túi hạt căng, chụm tay tung vòng cung như đầu bếp rắc gia vị vào ô đất, phủi tay |
| Lấy/bưng/tưới nước | Khuỵu gối nâng xô quá đầu bằng hai tay; di chuyển xô/nước sóng sánh. Action nghiêng xô, rướn người đổ dải nước vào ô rồi thu xô, vài giọt cuối. Chỉ nâng ban đầu, không lặp chuẩn bị dài mỗi ô. **Xô chỉ có trong thành** |
| Hái quả/thu hoạch | Hái hoặc nhổ (củ bật đất, người nảy nhẹ) → hai tay **nâng quá đầu → thả vào balo sau lưng**, balo phồng/nảy. Dùng cho farm và quả dọc đường |
| Nhận hàng lớn | Hai tay đỡ, chùng gối chịu lực rồi hất gói vào balo |
| Giao hàng | Hai tay lấy gói sau lưng, đưa qua đầu rồi trao NPC; NPC nhận đúng lúc chuyển hàng. Phủi tay/nhún vui một nhịp; sau giao có thể di chuyển để thoát phần ăn mừng |
| Chế biến/nấu | Lấy nguyên liệu từ balo, tung nhẹ rồi đặt bàn/cho nồi; muôi quá khổ khuấy bằng vai/hông, có thể nhào theo trạm; kết thúc tạo dáng đầu bếp, món bật lên |
| Craft/thợ rèn | Búa lớn lấy đà gõ, người nhún theo lực; lặp đúng thời gian trạm. Xong đỡ sản phẩm bằng hai tay, nâng quá đầu và bỏ balo |
| Mở rương | Chùng chân, hai tay bật nắp, người ngả nhẹ; ánh sáng/phần thưởng bật lên. Điểm rương biến mất khi hoàn tất nhận |
| Khai thác mỏ | Hai tay cầm cuốc, bổ rõ lực, balo/người nảy, khoáng/bụi màu bật tại chạm. Hai nhát cuốc trong `mine_action_duration` (A) |
| Portal | Hai tay vẽ vòng sáng mở cổng; thành công tự nhảy qua, balo theo sau; đến nơi hơi chúi/chỉnh balo. Ngắt thì vòng/cổng tan, hạ tay, không tự teleport |
| Lên level | Nảy người/giơ một tay, balo bật; vòng sáng dưới chân và sao màu, level mới trên đầu. Chạy vẫn tiếp tục; đang ném/uống/tương tác chỉ VFX/UI, không chen body clip. Unlock hiển thị gọn, không ép đóng popup giữa đường |
| Cứu thú | Cúi tháo chốt/kéo cửa; thú chạy ra nhảy mừng; nhân vật ngồi xổm/dang tay/vuốt đầu. Thú tự chạy khỏi map và xuất hiện ở farm, không hộ tống |
| Hội thoại NPC | Quay mặt, nghe/gật/nghiêng đầu, đáp bằng tay và biểu cảm, gật chào cuối; nhận/giao nối clip riêng |

**Chưa duyệt riêng:** animation mua hàng thanh toán rồi nâng đồ; mới là đề xuất trước khi chuyển chủ đề. Không tự coi đã chốt. Không thêm jump/swim/climb hay nhặt đồ rời vì cần clip.

### 3.8.2 Thứ tự và ngắt

- Tương tác tài nguyên tuần tự theo 3.6; ném theo 3.5, không dùng cùng khóa di chuyển.
- Đòn nhận sát thương ngắt ném/uống/tương tác; thời điểm trừ quả theo 3.5.2. Bình đã kích hoạt giữ hiệu lực và cooldown dù động tác ngắt.
- Luật riêng: queue ném 3.5.3, Dash 3.4.4, portal 3.7.1, nghỉ 3.3.1. Không suy ra một nút hủy chung cho mọi hành động.
- Đòn bị bảo vệ chặn không gây thêm phản ứng.

### 3.8.3 Còn phải chốt trước triển khai phần tương ứng

Đã điền A ngày 30/11/2026: thời lượng clip gameplay theo Balance (`throw_animation_duration`, `INTERACT_01`, `delivery_action_duration`, `portal_channel_duration`); ưu tiên bình so với ném/Action: 8.1; target biến mất: 3.5.2; AOE **không xuyên** tường, Bom bị tường chặn như quả thường. Còn lại cho người làm animation: marker từng clip trình diễn và vật cầm khi chuyển hành động. Mọi số A chờ playtest.

### 3.8.4 Cơ sở tham khảo

- Chuyển động: [SM64 — walking](https://github.com/n64decomp/sm64/blob/master/src/game/mario_actions_moving.c), [Celeste — Player](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs); trượt tường tham khảo [Quake III](https://github.com/id-Software/Quake-III-Arena/blob/master/code/game/bg_slidemove.c). Các số m/s và thời gian của movement trong Balance là **thiết kế riêng đã chốt để thử**, không phải số copy từ các game này.
- Diễn xuất: [Ooblets devlog](https://ooblets.com/2018/06/moving-into-an-office-e3-friendship-and-more-the-june-2018-devlog/), [Animal Crossing DIY](https://animalcrossing.nintendo.com/new-horizons/create/), [WarioWare: Move It!](https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/WarioWare-Move-It--2403866.html). Chỉ tham khảo hướng dễ đọc/vui nhộn; **xô trên đầu là ý tưởng của người dùng**, không khẳng định đã có clip giống hệt trong nguồn.

---


# 4. CONTROL

## 4.1 Thao tác chung

- Joystick bên trái điều khiển di chuyển.
- **Dash và Action gộp chung một nút (28/10/2026, K)** — nút lớn nhất ở góc dưới phải:
  1. Mặc định nút là **Dash**.
  2. Nút chỉ chuyển thành **Action** (hiển thị đúng hành động: Giao hàng, Mở rương, Cứu thú…) khi player đứng trong vùng tương tác của một đối tượng (3.6) **và không đang bị tấn công** — dùng đúng định nghĩa ở 3.7.1, tính cả pha "!" khi quái vừa phát hiện.
  3. Không đổi trạng thái khi ngón tay đang đặt trên nút; chỉ đổi sau khi ngón đã nhấc.
  4. Đổi có hiệu ứng rõ: icon và màu đổi hẳn, kèm nhãn ngắn. Nếu Dash đang hồi khi nút ở chế độ Action, cooldown hiện thành một chấm nhỏ ở mép nút.
  5. Hệ quả: đang bị tấn công thì không giao hàng/hái/mở rương được, phải thoát truy đuổi trước. Lúc an toàn đứng cạnh đối tượng thì không Dash được.
- Ở chế độ Dash: kích hoạt khi chạm nút, không chờ thả. Joystick và nút này nhận đa chạm độc lập. Trước khi mở khóa Dash (3.4), nút chỉ hiện khi có Action, còn lại hiện trạng thái khóa (4.4).
- Bấm trực tiếp nút quả cần dùng; mỗi nút dùng đúng loại quả đó. Trong tầm thì ném, ngoài tầm thì tự tiếp cận theo 3.5.1.
- Tính đơn mục tiêu, nhiều mục tiêu và phản ứng lan thuộc Combat System; người chơi không cần đặt tọa độ đất.

## 4.2 Bố cục và phản hồi

- Cụm bên phải: nút Dash/Action lớn ở góc, ba nút quả xếp vòng cung, các nút nhỏ phía ngoài (bố cục 4.8).
- Ba nút quả không giới hạn tổng số loại quả trong game; nhấn giữ để đổi quả theo 4.6.
- **2 slot vật phẩm hỗ trợ dùng nhanh**, hiển thị vật phẩm đang gắn, số lượng và cooldown theo loại.
- Input Dash: 4.3; input khác trong lúc Dash: 3.4.4.
- Kích thước, safe area và phản hồi khi bấm mà không làm được: 4.8.
- Luật chọn mục tiêu, tự tiếp cận, hủy lệnh và thời điểm tiêu quả: 3.5; không tự chốt các TBD từ layout.


## 4.3 Input và hướng Dash

| Tình huống | Hành vi |
|---|---|
| Joystick đang có hướng di chuyển hợp lệ | Lấy hướng joystick tại lúc bấm |
| Đã thả joystick | Theo hướng di chuyển cuối; khi chưa từng di chuyển, dùng hướng nhìn khởi tạo của nhân vật |
| Giữ nút Dash | Chỉ kích hoạt một lần; phải thả và bấm lại |
| Đổi joystick giữa cú Dash | Giữ hướng Dash ban đầu; hướng mới áp dụng khi kết thúc |
| Có mục tiêu ném | Không tự Dash về phía mục tiêu |
| Đang hồi cooldown | Phản hồi nút, không kích hoạt và không xếp lệnh Dash chờ |

**Không có bộ đệm input cho Dash** (28/10/2026, K): bấm khi chưa được phép thì mất lệnh, kể cả bấm sớm sát lúc hồi xong.

Hướng di chuyển cuối được lưu riêng với xoay thân khi ném. Chạy ra xa rồi ném ngược vào Goblin không làm Dash tiếp theo lao ngược vào quái.

## 4.4 Phản hồi nút Dash

Nút Dash/Action ở vị trí cố định góc dưới phải (luật gộp 4.1). Các trạng thái dưới đây áp dụng khi nút ở chế độ Dash.

- Chưa mở khóa (trước khi giao xong D01): nút hiện mờ kèm dấu khóa; chạm vào không Dash, chỉ phản hồi ngắn là đang khóa.
- Lúc mở khóa: nút **sáng lên** với hiệu ứng giới thiệu ngắn một lần, sau đó dùng bình thường.

- Sẵn sàng: biểu tượng sáng, đọc rõ.
- Cooldown: tối nhẹ, vòng tròn biểu thị phần hồi còn lại.
- Hồi xong: lóe nhẹ một lần; tránh âm báo lặp liên tục.
- Chạm lúc chưa hồi: phản hồi ngắn, không tự Dash khi đủ hồi.
- Khi dùng: tiếng gió, vệt ngắn, tư thế lao người; không rung camera mạnh liên tục.

Phản hồi cần làm rõ cú Dash có bắt đầu, bị vật cản dừng hay chưa hồi, tránh cảm giác bấm không ăn.

## 4.5 Kiểm chứng control

- Mỗi nút dùng đúng nông phẩm và không tiêu kiện hàng/đồ nguyên liệu không có công dụng ném.
- Không xuyên thân quái khi tự tiếp cận; không đi qua vùng cấm do tìm đường.
- Không tự chạy đuổi mục tiêu quá giới hạn đã duyệt.
- Kiểm tra ném khi có quái sau lưng, đứng gần NPC giao hàng, hết đồ và đổi mục tiêu.
- C01 tạo trượt ngã lâu rõ ràng; Bom cà chua không gây Fear ngoài bán kính; C03 chỉ lan theo quy tắc Ướt/anti đã chốt.
- Dưa hấu không tự Stun mọi con nhận nước; bí ngô phải có cả đẩy và té; ớt không lây Cay; Sleep được đồng bọn đánh thức.
- Kiểm tra miễn nhiễm trực tiếp và thứ cấp; không biến anti thành giảm hiệu lực tùy ý.
- Không cho mở Portal khi quái đang bị Sleep/Stun/Blind hoặc té nhưng vẫn ở trạng thái truy đuổi player (3.7.1).
- Có thể phân biệt Fear, Cay, Stun, Sleep, Blind, Ướt và té qua hình ảnh/âm thanh trên màn hình mobile.

---

## 4.6 Slot dùng nhanh và danh sách đổi — đã thống nhất

- Có **2 slot hỗ trợ** cho bình máu và vật phẩm hỗ trợ về sau. Mỗi slot dùng đúng vật phẩm được gắn; cơ chế cooldown theo Item System mục 8.2.
- **Đổi được bất cứ lúc nào, trong hoặc ngoài city:** nhấn giữ slot để hiện danh sách, sau đó chạm món muốn gắn. Áp dụng cho slot quả và slot hỗ trợ.
- Baseline đã đồng ý để thử: giữ đủ `SUPPORT_ITEM_01.quick_slot_hold_threshold` thì mở danh sách. Thả trước ngưỡng là chạm ngắn để dùng món đang gắn; trước khi phân biệt tap/hold không tự dùng ngay lúc vừa chạm xuống. Luật này không thay cách Dash kích hoạt on-press.
- Khi giữ tới ngưỡng, không ném quả hoặc dùng bình. Danh sách đã mở, thả tay không tự chọn; cần chạm một món để gắn. Gắn chỉ đổi slot, chưa sử dụng món vừa chọn.
- Danh sách mở **không tạm dừng gameplay**: quái, đồng hồ đơn và cooldown tiếp tục chạy theo gameplay. Pause khi mở menu toàn màn hình: 4.8; chạy nền/thoát app: 18.
- Đổi slot không reset cooldown theo loại bình, không cho né thời gian chờ bằng thay slot.
- Mỗi slot hỗ trợ hiển thị icon, số lượng, cooldown đúng loại; trạng thái đầy máu/hết đồ/đang bị chặn phản hồi bằng nút mờ và rung nhẹ khi bấm lúc không dùng được (A, 30/11/2026).

**Đã chốt thêm (28/10/2026, K):**
- Không cho gắn trùng một loại vào hai slot — áp dụng cho **cả 3 slot quả và 2 slot hỗ trợ**. Slot không cố định loại, người chơi tự chọn món gắn; chỉ cấm hai slot cùng một loại (vd. không gắn hai bình máu).
- Chạm ra ngoài danh sách thì đóng danh sách.
- Joystick vẫn điều khiển nhân vật khi danh sách đang mở.
- Bấm Dash thì đóng danh sách và Dash luôn nếu sẵn sàng.
- Bị trúng đòn, chết hoặc chuyển map thì danh sách tự đóng.

**A (30/11/2026):** danh sách xếp theo thứ tự nhận được, không lọc; không có thao tác xóa slot, chỉ đổi; hết đồ thì slot giữ icon mờ với số 0 và tự sáng lại khi có lại; kéo ngón ra ngoài danh sách rồi nhả là hủy, không đổi.

---

## 4.7 UI cần thể hiện từ quyết định mới

Danh mục UI phải có; luật nằm ở mục được dẫn:

- Highlight/Action sát đối tượng (3.6) và target marker (3.5.1); không thêm nút chọn mục tiêu riêng.
- Dấu lệnh ném chờ trên slot quả (3.5.3).
- Nút Teleport dưới minimap; không có cooldown, mờ khi chưa đủ điều kiện mở (3.7.1, C1).
- Hồi đầy máu khi vào thành (3.3.1).
- VFX uống bình và hồi máu khi vào thành (3.8.1, 3.3.1); feedback buff kéo dài hiển thị riêng, không suy từ VFX.
- **Cảnh báo (28/10/2026, K):**
  - Sắp chết: còn ½ tim thì viền màn hình đỏ nhẹ kèm tiếng tim đập; hết khi máu hồi lên trên ½ tim.
  - Nguy hiểm ngoài màn hình: quái ngoài màn hình đang lấy đà nhắm vào player thì hiện mũi tên ở mép màn hình chỉ hướng; mất khi đòn kết thúc hoặc quái vào màn hình.
  - Đơn sắp hết giờ: thẻ đơn có giờ nhấp nháy khi thời gian còn lại dưới ngưỡng (`order_timer_warning_threshold`).

## 4.8 Đề xuất UI/UX theo thông lệ mobile (28/10/2026, P)

**Mock HUD:** canvas "Bố cục HUD — Chuyến Hàng Cuối Cùng" (https://claude.ai/artifact/6zeoE6A2LKbfxg5vpBmmME); bản sao file trong thư mục `UI mockup/`. Bảng trên cùng là bố cục đã chốt; Tweaks › buttonMode chuyển nút gộp giữa Dash và Action.

Các mục dưới đây là đề xuất dựa trên các game mobile tham khảo (Stardew Valley mobile, Wild Rift, Brawl Stars) và hướng dẫn accessibility. Dùng cho greybox/mock UI; duyệt lại khi có mock. Số đo điền theo quy trình A.

- **Joystick nổi:** chạm vào đâu trong nửa trái màn hình thì joystick hiện tại đó; thả tay thì mờ về vị trí nghỉ. Cài đặt có tùy chọn joystick cố định. Deadzone: `PLAYER_01.joystick_deadzone`; bán kính: `ui_joystick_radius`.
- **Chạm chọn quái:** chỉ tính khi chạm vào vùng thế giới không có nút đè lên; chạm trúng nút thì nút luôn được ưu tiên.
- **Cụm phải (28/10/2026, K):** thang kích thước 3 bậc theo tần suất dùng.
  - Lớn (1,0): nút Dash/Action gộp, góc dưới phải.
  - Vừa (0,65): 3 nút quả trên vòng cung quanh nút lớn, cùng khoảng cách tới nút lớn.
  - Nhỏ (0,52, không dưới mức tối thiểu `ui_min_button_size`): 2 slot hỗ trợ xếp dọc sát mép phải phía trên vòng cung; nút 180° ở mép trong phía trái vòng cung.
  - Kích thước thực: `ui_action_button_size` (nút lớn), `ui_fruit_button_size`, `ui_min_button_size`.
- **Nút quả:** giữ cơ chế chạm ngắn để ném, giữ lâu để mở danh sách (4.6), nên ném xảy ra lúc nhả tay. Đo lại `quick_slot_hold_threshold` khi playtest để cân giữa ném nhanh và mở nhầm.
- **Kích thước:** nút nhỏ nhất không dưới 44 pt (iOS) / 48 dp (Android); mọi nút trong safe area. Key: `ui_min_button_size`, `ui_action_button_size`.
- **Tùy chỉnh HUD bản đầu:** chỉnh kích thước và độ mờ từng nhóm nút, và mức đẩy cụm nút ra sát mép. Kéo thả vị trí từng nút làm sau.
- **Nút 180° (13.4):** nằm ở mép trong của cụm phải (phía giữa màn hình), bên trái vòng cung quả, cách cụm khoảng `camera_cluster_gap_dp`. Lý do: ngón cái phải với tới được khi đang chạy (giữ nhìn ra sau trong lúc ngón trái giữ joystick) mà không lẫn với nút quả. Cỡ nút: `camera_button_size_dp`.
- **Nút Cài đặt:** biểu tượng bánh răng, góc trên phải, bên trái minimap.
- **HUD phía trên:** tim góc trên trái; minimap góc trên phải, Teleport ngay dưới; dưới tim là hàng tối đa 5 biểu tượng đơn đang nhận, mỗi đơn một màu khớp biểu tượng trên bản đồ (12.2); đơn đang theo dõi mở rộng thành một dòng gồm khách, khoảng cách, thời gian còn lại.
- **Pause (28/10/2026, K):** mở menu toàn màn hình (bản đồ lớn, ba lô, nhật ký đơn, cài đặt) thì **tạm dừng gameplay, kể cả đồng hồ đơn có giờ**. Danh sách đổi nhanh ở slot không dừng (4.6). Chuyển app xuống nền: theo Save System (18).
- **Rung phản hồi:** rung nhẹ khi Dash, khi trúng đòn, khi giao thành công; tắt được trong cài đặt.
- **Bấm mà không làm được** (không có mục tiêu, quá xa, hết quả): nút rung lắc nhẹ kèm biểu tượng nhỏ trên nút, không dùng chữ.

**Việc UI để làm sau khi các tính năng đã đầy đủ (28/10/2026)** — đề xuất đã nêu, chưa duyệt:
- Nâng 4.8 từ P lên K sau khi mock HUD được duyệt cùng các tính năng.
- Slot hết đồ: giữ món đang gắn, icon mờ, số 0; có thêm đồ thì tự sáng lại.
- Danh sách đổi nhanh: ô "Bỏ trống" đầu danh sách; chỉ hiện món đang có, sắp theo loại rồi số lượng; món đang gắn ở slot khác hiện mờ, không chọn được.
- Kéo ngón ra khỏi nút khi đang giữ: hủy, không ném/dùng/mở danh sách.
- Bấm bình khi đầy máu hoặc đang Dash/giật lùi: dùng chung phản hồi rung lắc + biểu tượng.
- Thiết kế menu toàn màn hình (bản đồ lớn, ba lô, nhật ký đơn), UI shop, trạm craft, hội thoại NPC — làm cùng Item, Economy, Craft, Đơn hàng. Bản đồ lớn phải có thông tin farm (9.1).

---

# 5. COMBAT SYSTEM

## 5.1 Hiệu ứng, combo và miễn nhiễm

### 5.1.1 Phạm vi và nguyên tắc

- Chiến đấu phục vụ mở đường giao hàng, vượt quái và giải thử thách; không thêm mục tiêu giết quái/loot từ quái vào hệ thống này.
- Mỗi nông phẩm có công dụng ổn định, không thay đổi công dụng theo từng loài. Một số quái miễn nhiễm một số nông phẩm là luật riêng đã được đồng ý, xem mục 5.4.
- Người chơi phải thấy tác dụng rõ, có phản hồi hình ảnh dễ hiểu. Màu sắc và phản ứng hài hước phục vụ đọc tình huống; không che tín hiệu tấn công hay đường đi.
- Combo phải liên tưởng được từ các thành phần. Không thêm công thức tùy ý không liên tưởng được từ thành phần.
- Bảng dưới chưa phải danh sách tất cả đều được cấp ở đầu game. Sáu đơn Đồng Cỏ chỉ dùng cà chua. Thời điểm mở từng nông phẩm theo World mục 3–5: Bơ ở FOR_01, Bí ngô ở HIL_01, Ớt ở rương Đồi Đá, Dưa hấu ở SWA_01, Chanh điện ở SWA_03, Nho tím ở PEA_01.
- Cơ chế của nông phẩm giả tưởng không phải tuyên bố rằng nông phẩm ngoài đời có tính chất đó.

### 5.1.2 Bảng ánh xạ nông phẩm

| Nông phẩm | Hiệu ứng | Hành vi đã chốt | Tình trạng |
|---|---|---|---|
| Cà chua | Fear — Hoảng sợ | Quái chạy tránh xa player, sau đó quay lại theo luật AI | Đã chốt |
| Bơ | Slow — Làm chậm | Trúng quái rồi chất bơ trôi nhanh xuống, tạo lớp nhầy xanh trên đất dưới chân; không phủ người. Quái di chuyển chậm với chân kéo sợi nhầy | Đã chốt; luật áp của vùng: 5.5 |
| Dưa hấu | Stun + Ướt | Trúng đầu gây Stun mục tiêu trực tiếp; nước văng ra gây Ướt các quái xung quanh | Đã chốt; điểm còn mở: 5.5 |
| Ớt | Cay cuống cuồng | Quái chạy loạn xạ, không cố định chạy tránh xa player; va vào quái khác thì con bị va té | Đã chốt; không lây Cay |
| Chanh điện | Blind — Làm lóa; Điện là tác nhân combo | **Quái không thấy player** (R1): mất dấu ngay, không phát hiện mới; thân vẫn chắn đường. Gặp Ướt thì điện lan gây Blind | Đã chốt; không thêm sát thương điện hoặc Stun |
| Bí ngô | Đẩy lùi + té ngã | Quái bị hất ra sau, té xuống rồi cần thời gian đứng dậy | Đã chốt; vai trò hiện hành là Đẩy lùi kèm té |
| Nho tím | Sleep — Ngủ | Ngủ lâu hơn Stun; quái còn thức ở gần sẽ đến đánh thức | Đã chốt (nho tím chốt 28/10/2026) |

Dưa hấu không đồng nghĩa Stun cả vùng: chỉ mục tiêu bị trúng đầu nhận Stun; nước văng có tác dụng Ướt. Không tự thêm đẩy lùi cho nước hoặc sát thương cho quả.

### 5.1.3 Gây hấn — bỏ khỏi v2 (C4)

Gây hấn và combo C02 không có trong v2 (chưa có quả, hành vi và combo hoàn chỉnh). Kết quả "cả nhóm hoảng" mà C02 nhắm tới nay do **Bom cà chua** (10.3) đảm nhận bằng luật có sẵn. Ý tưởng giữ trong backlog.

### 5.1.4 Các trạng thái phải phân biệt

- **Fear:** chạy tránh xa player có định hướng; không giống chạy loạn của ớt.
- **Stun:** tạm không hành động; cơ thể vẫn chắn đường.
- **Slow:** vẫn di chuyển, hành động được; không tự xóa va chạm thân.
- **Ướt:** **dấu trạng thái** chuẩn bị combo (R2): không gây Slow/trượt/Stun; sống song song với hiệu ứng điều khiển, không bị luật thay thế 5.5 xóa. Ếch đầm luôn Ướt (6.7).
- **Blind (R1):** quái **không thấy player** trong thời gian hiệu lực: đang đuổi thì mất dấu ngay (hiện ?, tìm quanh chỗ cũ), không phát hiện mới; đòn đã lấy đà vẫn ra theo hướng đã khóa; vẫn di chuyển (tìm kiếm) và thân vẫn chắn đường. Khác Fear: Fear làm quái rời chỗ, Blind để quái ở yên nhưng mù.
- **Té ngã:** phản ứng sau bí ngô, va chạm từ quái Cay hoặc combo trượt; không mặc định cả ba có cùng thời gian nằm. **Thân đang nằm vẫn chắn đường như lúc đứng** (v2.1, A): một luật chắn thân cho mọi trạng thái, xem 6.1.
- **Blind không báo bạn (v2.1, A):** quái đang Blind không đánh thức bạn ngủ, không thổi tù và; đang đi đánh thức thì dừng.
- **Sleep:** lâu hơn Stun; ngủ đứng gục đầu. Đồng bọn còn thức tới chạm nhẹ để đánh thức. Bị quả ném trúng hoặc nhận bất kỳ hiệu ứng mới (trực tiếp/AOE) thì tỉnh, xóa Sleep cũ rồi xử lý hiệu ứng mới; không có ngoại lệ riêng cho quả Sleep. Hiệu ứng mới cùng tên vẫn theo luật refresh. Người đánh thức: con thức gần nhất trong `EFFECT_CATALOG_02.ally_wake_detection_radius`, tối đa `simultaneous_wakers_limit`, đi bộ ở tốc độ tuần tới cách người ngủ 1 m rồi chạm `ally_wake_action_duration`. Trường hợp chỉ trúng AOE miễn nhiễm không nhận hiệu ứng còn TBD.

### 5.1.5 Không có cấp nông phẩm — Bom quả (C3)

- Mỗi quả có **một** phiên bản, tác động một mục tiêu (dưa hấu kèm nước văng, chanh kèm lan qua Ướt).
- Hiệu ứng nhiều mục tiêu đến từ **Bom quả** nấu ở Bếp (10.3): Bom cà chua (Fear mọi quái trong bán kính), Bom bơ (vùng nhầy lớn), Bom nho (Sleep mọi quái trong bán kính). Bán kính và số mục tiêu tối đa: Balance v2 `bomb_radius`, `bomb_max_targets`.
- Không có Bom dưa hấu, Bom bí ngô, Bom chanh, Bom ớt: Stun/đẩy diện rộng xóa bài đọc vị trí; chanh đã lan qua Ướt; ớt đã là hỗn loạn.
- **Lý do:** cấp quả mua vĩnh viễn làm mọi puzzle một mục tiêu mất giá trị; Bom là đồ tiêu hao có giá, người chơi tự chọn chỗ dùng, và nối farm + chăn nuôi + craft với combat.

## 5.2 Visual Effects

### 5.2.1 Ba nhịp của mỗi lần ném

1. **Rời tay:** quả ở kích thước cầm được.
2. **Đang bay:** quả lớn dần, có vệt màu và chuyển động giúp đọc đường bay; tới gần điểm chạm đủ lớn để cú ném nổi bật.
3. **Va chạm và dư hiệu ứng:** quả bung màu/chất liệu, quái phản ứng rồi giữ dấu vết đặc trưng trong thời gian hiệu ứng còn hoạt động.

Phóng đại quả là trình diễn hình ảnh; không tự tăng tầm, va chạm gameplay, AoE hay sức mạnh. Độ lớn đầu/cuối, độ cao vòng cung, thời gian lớn và nhịp va đã duyệt trên prototype web ngày 29/11/2026; bộ số của bốn nhịp vung, bay, trúng, diễn đã chuyển vào Balance `THROW_FEEL_01` ngày 30/11/2026 (nhãn A), cần thử lại trên cỡ quái và camera mobile thật. Không đặt một quãng bay tối thiểu khiến ném gần bị lỗi.

### 5.2.2 Dấu hiệu đặc trưng sau khi trúng

Người dùng đã duyệt hướng **chất quả phủ rõ và màu mạnh**, thay cho chỉ một vài đốm nhỏ hay biểu tượng trạng thái.

| Nông phẩm/trạng thái | Hình ảnh trên quái khi hiệu ứng đang hoạt động |
|---|---|
| Cà chua / Fear | Thịt quả và nước cà chua đỏ phủ rõ từ đỉnh đầu qua tai, vai xuống ngực; có hạt và mảnh vỏ để đọc thành cà chua. Mắt/miệng và tư thế hoảng sợ vẫn thấy rõ |
| Bơ / Slow | Bơ trôi nhanh xuống đất, tụ thành lớp nhầy xanh dưới chân. Mỗi bước kéo sợi nhầy ở chân. Mặt, đầu, ngực, tay không phủ bơ; không dùng mesh phủ người cho Slow |
| Dưa hấu / Stun | Mảnh vỏ sọc xanh vỡ trên đầu, thịt quả đỏ/hạt bám đầu-vai-ngực; mắt dazed và ngôi sao thể hiện Stun. Không đồng nhất với chỉ bị nước văng |
| Nước dưa / Ướt | Bề mặt bóng nước, nước trong có sắc cyan để dễ đọc chảy từ đầu/tai xuống áo, có giọt nước. Quái vẫn tỉnh nếu chỉ có Ướt, không tự thêm biểu cảm choáng |
| Ớt / Cay | Mặt đỏ bừng, **đầu bốc lửa hoạt hình**, quạt miệng/chạy loạn và va làm con khác té. Lửa chỉ là VFX, không damage hay cháy lan; hết Cay dọn mặt đỏ/lửa |
| Chanh điện / Blind | **Hai lát chanh tròn che hai mắt**, thấy múi/vỏ; nước chanh vàng chảy rõ từ đầu qua tai/vai xuống ngực. Tia điện và động tác dò đường/dụi mắt bổ trợ, không thay phần chất quả chủ đạo |
| Bí ngô / Đẩy lùi + té | Mảnh vỏ cam, thịt bí và hạt trên đầu-vai-ngực, quái hất ra sau rồi té và chống tay đứng dậy. Hình nằm là phản ứng gameplay; không thay bằng chỉ choáng đứng tại chỗ |
| Nho tím / Sleep | Nước nho tím và vỏ nho trên đầu rồi chảy xuống ngực, mắt nhắm thư giãn, bong bóng ngủ/Zzz; đồng bọn tới đánh thức |

Các lát chanh, mảnh vỏ trên đầu và lớp quả là trình diễn trạng thái, không tạo thêm vật phẩm nhặt được hoặc cơ chế trang bị. Giữ nhận diện mắt, miệng, tư thế và tín hiệu hành động cần thiết; hạn chế che toàn bộ silhouette bằng một khối màu.

### 5.2.3 Ba concept combo đã được duyệt

| Combo | Hình chuẩn bị | Hình kết quả |
|---|---|---|
| Bơ + Cà chua | Quái đang nhấc chân khỏi nhầy xanh; cà chua bay tới | Quái trượt, nằm quằn quại trên nhầy xanh; đầu-vai-ngực phủ đỏ. Hai màu và hai chất liệu giữ rõ |
| Bom cà chua (dùng lại concept C02 cũ) | Bom bay tới giữa một nhóm | Mọi con trong bán kính phủ đỏ, hoảng chạy tản ra lệch nhịp; con ngoài bán kính không có lớp cà chua |
| Dưa hấu + Chanh điện | Nhóm quái Ướt, chanh điện tới một mục tiêu hợp lệ | Tia vàng nối các quái theo luật lan; nước cyan đi cùng nước chanh vàng và lát chanh che mắt. Không thêm ngôi sao Stun cho tất cả các con nhận điện |

Concept mô tả hướng chất liệu, màu, chuyển động và biểu cảm; không dùng số quái vẽ trong hình, độ rộng vệt màu hoặc số tia điện để suy ra phạm vi/tham số gameplay.

Hai ảnh đã duyệt (Goblin dính quả và ba combo) đang thiếu file gốc. Mô tả tại mục 5.2 vẫn là yêu cầu triển khai; chưa nhúng ảnh giả hoặc dùng ảnh mới thay bản được duyệt.

### 5.2.4 Vòng đời dấu vết — quy tắc bắt buộc

**Khi hiệu ứng gameplay trên quái kết thúc hoặc được giải, toàn bộ dấu vết thị giác đại diện cho hiệu ứng đó trên quái cũng biến mất.**

- Cà chua/Fear hết → xóa lớp đỏ/mảnh quả và các cue Fear của lần đó.
- Blind hết → xóa hai lát chanh, lớp nước chanh và các cue Blind của lần đó.
- Ướt hết → xóa lớp bóng/chảy nước và cue giọt nước.
- Sleep được đánh thức/hết hạn → xóa cue ngủ và lớp quả minh họa Sleep.
- Slow hết → xóa dây nhầy ở chân và lớp nhầy hiển thị thuộc Slow đó. Lớp nhầy bơ dưới đất là ngoại lệ vị trí của dấu hiệu trạng thái, không phải lớp bám người.
- Các dấu vết Stun, Cay và té sau bí ngô cũng theo cùng nguyên tắc.
- Hiệu ứng điều khiển hành vi mới thay trạng thái cũ theo 5.5; dấu hiệu trạng thái bị thay phải dọn ngay. Chỉ giữ lớp thuộc trạng thái thực sự còn hiệu lực.
- Cue của combo theo đúng vòng đời kết quả combo. Thời gian ở Balance `COMBO_CATALOG_02`; kết quả combo thay hiệu ứng điều khiển đang có theo 5.5, còn Ướt là dấu trạng thái nên vẫn chạy hết thời gian của nó; hình ảnh phải theo dữ liệu trạng thái thực, không dùng timer tự suy đoán.
- Kết thúc hiệu ứng do hết hạn, giải, reset encounter, hồi sinh hoặc trả đối tượng về pool đều phải dọn đúng phần đã gắn. Không để đối tượng tái sử dụng còn lớp quả từ lần trước.
- Fade theo Balance `THROW_FEEL_01` (bã nhạt đi khi hết hiệu ứng rồi mờ hẳn); không để một lớp quả còn hiện lâu khi tác dụng tương ứng đã mất.
- Mảnh vỏ, giọt bắn và decal trang trí rơi ra môi trường có vòng đời riêng (`THROW_FEEL_01.ground_stain_lifetime`); không suy rằng vết trên đất luôn là vùng gây hiệu ứng.

### 5.2.5 Môi trường và tính dễ đọc

Nhầy bơ tạo vùng dưới chân; luật vòng đời và áp hiệu ứng của vùng: 5.5. Không tự suy thêm vùng nước dẫn điện, phá đồ hoặc cháy cây từ hình ảnh.

Hiệu ứng bung mạnh ở thời điểm chạm; lớp tồn tại sau đó nhận diện được từng quả và trạng thái. Màu đỏ cà chua, xanh nhầy bơ, cyan nước, vàng chanh, cam bí và tím Sleep phải giữ khác nhau khi chồng. Màu không là tín hiệu duy nhất: có chất liệu, biểu tượng hoặc biểu cảm hỗ trợ.

### 5.2.6 Checklist nghiệm thu

- Quả lớn dần khi bay, ném gần vẫn có nhịp chạm rõ; kích thước hình không tự đổi hitbox/tầm.
- Cà chua phủ từ đầu xuống ngực; chanh có hai lát che mắt và nước vàng chảy xuống.
- Bơ không bám đầu/ngực/tay, trôi xuống nhầy dưới chân.
- Dưa hấu phân biệt Stun trực tiếp với Ướt; điện lan chỉ gây các tác dụng đã chốt.
- Ba combo có biểu cảm, tư thế và chất liệu đúng thành phần; không thêm chất của combo khác.
- Hết từng hiệu ứng → dọn đúng lớp, không xóa nhầm lớp còn hoạt động.
- Sleep được đánh thức dọn cue ngủ; quái anti không hiện trạng thái nó không thật sự nhận.
- Load/reset/pool không để sót lát chanh, mảnh quả gắn người hoặc dây nhầy.
- Tia điện/giọt/mảnh quả không che tín hiệu tấn công, nút điều khiển hoặc đường đi.


## 5.3 Combo

### 5.3.1 Hai combo (C02 bỏ, C4)

| ID | Thành phần | Điều kiện/cách diễn ra đã duyệt | Kết quả |
|---|---|---|---|
| C01 | Slow + Fear (Bơ + Cà chua) | Quái dính hiệu ứng làm chậm bị gây Fear; cách chơi được mô tả là Bơ trước, Cà chua sau | Quái chạy cuống, trượt ngã và nằm quằn quại lâu. Không chỉ cộng Fear với tốc độ chạy chậm |
| C03 | Ướt + Điện (Dưa hấu trước, Chanh điện sau) | Điện tác động lên quái Ướt; các quái Ướt đứng gần nhau có thể bị điện lan | Các con bị lan trúng nhận Blind; phạm vi và số con tối đa: `C03.link_distance`, `C03.max_targets` |

- Không yêu cầu người chơi học một công thức mới không liên quan tới dấu hiệu trên màn hình: phải thấy lớp nhầy bơ dưới chân hoặc trạng thái Ướt trước khi kích hoạt.
- **Không có combo đảo thứ tự (R3):** Fear rồi Slow = Slow thay Fear; Điện rồi Ướt = Ướt mới, không lan.
- Thời gian nối combo dựa trên thời gian trạng thái thành phần; chưa có cửa sổ nhập lệnh nhanh riêng được chốt.
- Số của C01, C03: Balance v2 `COMBO_CATALOG_02`.
- **Quái hai quả (30/11/2026):** bốn loài buộc nối hai quả (6.10). Gấu Mật dùng C01, Cá Sấu Bùn dùng C03; Rùa Đá và Cú Tuyết dùng chuỗi riêng của loài, không phải combo hệ thống và không áp cho loài khác.
- Ướt không tự dẫn điện qua quái khô chỉ vì chúng đứng cạnh. Điện không lan qua vũng nước mặt đất và không lan xuyên khối WORLD (A, 30/11/2026): chỉ lan giữa các quái đang Ướt trong `C03.link_distance`.
- Quy tắc thay thế/làm mới: 5.5. Anti của điện lan và chống khống chế liên tục vẫn cần thiết kế cụ thể; không tự thêm miễn khống chế hoặc kháng tích lũy.

### 5.3.2 Công dụng riêng không tính thành combo

- Dưa hấu: Stun trực tiếp kèm nước văng gây Ướt.
- Ớt: con Cay chạy loạn, va con khác làm con đó té; con bị té không nhận Cay và không truyền Cay tiếp.
- Bí ngô: luôn Đẩy lùi kèm té ngã khi tác dụng hợp lệ, không cần phối thêm quả mới có té.

## 5.4 Miễn nhiễm và công việc balance

### 5.4.1 Quyết định đã chốt

- Một số loài miễn nhiễm một số quả, không phải giảm phần trăm. Ma trận loài × quả ở 5.4.2; ba loài onboarding không tự gán anti cà chua.
- Quả trực tiếp bay vào quái miễn nhiễm còn hành động được: **chụp → bỏ miệng ăn nhanh → nuốt**. Không cười/xoa bụng, không ném trả, không gây hiệu ứng hay AOE tại đó. Quả đã phóng vẫn tiêu hao.
- Quái đang rượt **vừa ăn vừa rượt**, không dừng/giảm tốc. Nếu chưa phát hiện thì ăn nhanh → **! → sau `initial_alert_duration` hành động truy đuổi**.
- Quái gần con ăn trong bán kính báo động cũng hiện ! và vào hành vi phát hiện của loài. Chỉ phát từ con ăn, **không lan dây chuyền**. Không đánh thức quái đang ngủ hoặc giải choáng/nằm ngã chỉ bằng báo động. Bán kính TBD.
- Đang Sleep/Stun/nằm ngã thì **không chụp ăn được**: quả vỡ, vẫn miễn nhiễm phần hiệu ứng tương ứng, AOE được bung để tác động con khác. Quái ngủ trúng trực tiếp thì tỉnh theo luật Sleep.
- Quái miễn nhiễm đứng cạnh điểm nổ hoặc bước vào vùng không diễn ăn; chỉ bỏ qua trạng thái miễn nhiễm. Không tự loại quái anti khỏi chọn target để giấu phản ứng này.

### 5.4.2 Ma trận miễn nhiễm v2

| Loài | Miễn nhiễm | Lý do |
|---|---|---|
| Goblin, Ong gác, Lợn Lòi, Sói, Ếch đầm, Lính gác | Không | Các loài dạy động từ mới phải nhận được động từ cũ |
| **Tê Giác Đá** | **Cà chua** (gồm Bom cà chua) | Bài dạy "công cụ cũ có giới hạn" ở Đồi Đá (World v2 3.1) |
| Gấu Mật (30/11) | Cà chua, **trừ lúc đang dính Slow** | Quái hai quả: bơ trước thì cà chua mới có tác dụng (6.10) |
| Rùa Đá (30/11) | Cà chua (ăn); mọi quả khi đang rụt trong mai | Quái hai quả: cà chua làm mồi, bí ngô đẩy lúc đầu thò ra |
| Nhím Rừng, Cua Đầm, Cá Sấu Bùn, Cú Tuyết (30/11) | Không ăn quả nào; bị **chặn** một số hiệu ứng theo tư thế (cuộn, che mắt, bùn, đang bay), số ở Balance 4.16–4.23 | Chặn khác miễn nhiễm: quả vỡ, không diễn ăn, không báo động con bên cạnh |

- Miễn nhiễm chỉ chặn hiệu ứng của chính quả đó; tác động thứ cấp (té do va quái Cay, điện lan, nước văng) vẫn áp. Lý do: một luật một câu, người chơi thấy tác động thứ cấp xảy ra trên con tê giác thì hiểu ngay.
- Nhiều quả bay tới cùng lúc vào con miễn nhiễm: mỗi quả diễn ăn riêng, không có giới hạn chụp.

### 5.4.3 Số hiệu ứng

Mọi số hiệu ứng và combo đã điền A ở Balance v2 `EFFECT_CATALOG_02`, `COMBO_CATALOG_02`, kèm lý do từng số.

### 5.4.4 Tham số phải có trong sheet từng quả

| Nhóm | Thông tin cần chốt |
|---|---|
| Nguồn cấp | Unlock, giống cơ bản/đặc biệt, giá, sản lượng, ô loadout |
| Ném | Tầm, tốc độ/đường bay, nhịp ném, điều kiện trúng, tầm tự tiếp cận tối đa |
| Hiệu ứng chính | Cường độ, thời gian, hành vi AI, điều kiện kết thúc |
| Phạm vi | Mục tiêu đơn/đa mục tiêu, bán kính, giới hạn số con, lan hoặc vùng tồn tại |
| Lặp lại | Cộng dồn/làm mới, chống spam, ưu tiên khi trùng nhiều trạng thái |
| Combo | Điều kiện, thứ tự, kết quả, thời gian, tiêu thụ trạng thái, ngắt giữa chừng |
| Miễn nhiễm | Loài anti, thành phần bị chặn, tác dụng thứ cấp và feedback |
| Va chạm | Thân đang nằm, va tường, mép vực/nước, quái khác và player |
| Phản hồi | Màu, biểu tượng, chuyển động/âm thanh, báo sắp hết hiệu lực |
| Kiểm chứng | Lời giải độc lập, combo, dùng sai, hết đồ, mục tiêu biến mất, save/load |

Baseline cũ của các ý tưởng Rừng (Slow 50%/6 giây, Stun 2 giây) đã được cân lại thành số A ở Balance `EFFECT_CATALOG_02`; mọi quả đã có đủ dòng trong Balance mục 5–7.

---

## 5.5 Thay thế, làm mới và vùng — đã chốt

- **Hiệu ứng điều khiển hành vi tới sau phủ định hiệu ứng trước**, không giữ trạng thái cũ chờ tiếp tục. Stun sau Fear kết thúc Fear, không đợi Stun hết mới chạy Fear tiếp.
- Cùng hiệu ứng: làm mới về thời gian đầy đủ của lần trúng mới; không cộng thời gian hoặc độ mạnh.
- Ngoại lệ: đúng cặp combo đã duyệt thì chuyển thành kết quả combo. C01 Bơ trước Cà chua; C03 Ướt trước Điện. Không mở cặp đảo thứ tự.
- Đang chịu combo mà nhận hiệu ứng mới thì thay combo, không tạo combo nối tầng. Xóa dấu hiệu combo cũ.
- Vùng đất có TTL riêng, không mất theo trạng thái bị thay; vùng hết hạn cũng không tự xóa trạng thái còn hiệu lực đã nhận. Vùng áp cả lúc vừa xuất hiện dưới chân quái.
- **Mỗi quái chỉ chịu tác động một lần từ cùng một vùng** trong cả vòng đời vùng (quyết định M1): ra rồi vào lại không áp nữa, đứng yên trong vùng không tick áp lại. Vùng mới từ lần ném khác vẫn tác động được. Bán kính/TTL: Balance `FX_SLOW.ground_radius`, `ground_lifetime`.
- Sleep kết thúc khi bị quả trúng hoặc nhận hiệu ứng mới: luật đầy đủ ở 5.1.4. Báo động ăn quả không tự đánh thức.
- **Đã chốt (R2):** dưa hấu trực tiếp cho mục tiêu chính cả Stun **và** Ướt; Ướt là dấu trạng thái sống song song với hiệu ứng điều khiển, nên luật thay thế không xóa đường tạo C03.

## 5.6 Animation phản ứng quái — đã duyệt

Bảng này chỉ mô tả diễn xuất; lớp chất quả/VFX trên quái theo 5.2.2, luật trạng thái theo 5.1.

| Hiệu ứng | Diễn xuất |
|---|---|
| Cà chua/Fear | Mắt mở/tay bật, giật mình rồi quay lưng chạy cuống xa player; hết thì ngoái nhìn/trở lại hành vi, không thêm choáng |
| Bơ/Slow | Bước ngắn, nhấc chân như gỡ dính, sợi nhầy chân kéo rồi đứt; không tự té |
| Dưa hấu/Stun | Vỏ úp lệch trên đầu; loạng choạng tại chỗ, mắt quay/ngôi sao. Con chỉ bị nước văng (Ướt) **không choáng** |
| Ướt | Không tự chậm hoặc ngã |
| Bí ngô | Cú bật → đẩy lùi **và té**, tay chân bung/bụi nhẹ; cựa quậy rồi chống tay dậy trong thời gian trạng thái, không cộng recovery. Tường chặn đẩy vẫn té |
| Ớt/Cay | Chạy loạn/tay quạt; đụng con khác làm con kia té, không truyền Cay |
| Chanh điện/Blind | Tay quờ, đầu tìm đường. Điện lóe ngắn, không co giật/choáng. C03 tia nối các quái đủ điều kiện, nhận Blind |
| Sleep | **Ngủ đứng, gục đầu**, thân đung nhẹ/Zzz; tỉnh thì ngẩng đầu, không animation đứng dậy |
| C01 trượt ngã | Fear trên nhầy → chân trượt/tay quơ → té ngửa, nằm quẫy/vặn quằn quại; đứng dậy nằm trong thời gian combo. Bị thay trạng thái thì chuyển ngay |
| Bom cà chua hoảng nhóm | Các con trong bán kính giật nảy/ôm đầu/la hoảng rồi bỏ chạy lệch nhịp. Không báo động ngoài bán kính |
| Miễn nhiễm | Quả nhỏ chụp một tay, dưa/bí hai tay → ăn một miếng nhanh/nuốt; không cười, không lớp màu trạng thái; chạy vẫn chạy (luật 5.4.1) |
| Đánh thức | Đồng đội tới **chạm nhẹ**, dùng được cho cả loài không tay; con ngủ ngẩng đầu, Zzz mất. Không bắt vỗ vai/hích riêng |

Các động tác tấn công riêng **TBD**, người làm animation được đề xuất sau khi có danh sách/tạo hình: ngắn gọn, vui nhộn, phù hợp cơ thể, rõ thời điểm tác động, không tự thêm cơ chế tấn công. Không dùng animation chung để suy ra sát thương chạm thân.

---

# 6. MONSTER SYSTEM

## 6.1 Quy tắc chung

- Quái tạo thử thách mở đường giao hàng; không có yêu cầu tiêu diệt hoặc thưởng Gold/XP vì ném quái.
- Mỗi loài có nhóm hành động riêng và có thể mở rộng; không coi một chuỗi trạng thái mẫu là toàn bộ hành vi cuối cùng.
- Phát hiện: **hiện !, sau `initial_alert_duration` của loài bắt đầu truy đuổi/hành vi phát hiện theo loài**; không bắt diễn thêm chỉ tay/khịt mũi trong pha báo động. Động tác và cơ chế ra đòn riêng TBD/baseline theo loài, không đổi mọi quái thành melee.
- Mất dấu có phản hồi như dấu ?, tìm rồi trở về theo luật loài. Tầm phát hiện, thời gian báo đòn, tốc độ, mất đuổi và leash tập trung ở Balance Master.
- **Mất tầm nhìn (v2.1, A):** quái chạy tới **điểm thấy player lần cuối**, tìm `search_duration` tại đó, nhìn quanh `look_around_before_return`, rồi về. Không đoán hướng chạy. Trong lúc tìm và nhìn quanh vẫn phát hiện lại nếu thấy player. Lý do: nấp sau bụi/vách phải là lời giải đọc được, người chơi đoán được quái sẽ đi đâu.
- **Đứng yên khi lấy đà (v2.1, A):** mọi loài đứng yên trong wind-up (`move_during_windup` = false), chỉ xoay theo player tới `aim_locked_last`. Ngoại lệ ghi ở spec loài: Sói bám theo 0,25 s đầu (6.6); lợn lòi/tê giác thì cú lao, cú húc là chính đòn.
- **Chắn thân (v2.1, A):** thân quái là hình tròn `body_radius` (Balance mục 4) chắn player như vách; khe giữa hai thân, hoặc giữa thân và vách, hẹp hơn `body_block_gap` (= 2 × `PLAYER_01.body_radius` = 0,7 m) thì không lọt. Dash không xuyên (3.4.3).
- **Tốc độ về chỗ:** `return_home_speed` chung; Tê Giác và Lính tuần có ngoại lệ ở Balance.
- Khống chế không tự xóa threat; giao xong không tự reset quái. Quan hệ với portal: 3.7.1.
- Tốc độ truy đuổi theo giai đoạn: 6.4. Ma trận miễn nhiễm: 5.4.

## 6.1.1 Vùng hoạt động và quay về — đã chốt

- Mỗi quái có vị trí canh ban đầu làm tâm vùng hoạt động. Ra khỏi vùng **hoặc** khoảng cách quái–player quá xa thì bỏ rượt; chỉ cần một điều kiện.
- Bán kính vùng và khoảng cách player là hai tham số riêng từng loài. Số ở Balance; phải vượt ngưỡng liên tục `give_up_distance_hold` mới bỏ rượt.
- Bỏ rượt: dừng, nhìn trái/phải ngắn rồi về vị trí ban đầu bằng đường hợp lệ, không teleport. Thời gian nhìn quanh: `look_around_before_return`.
- Đang về không tự phát hiện lại chỉ vì gặp player; tới vị trí ban đầu mới canh/phát hiện lại.
- **Ngoại lệ bị ném:** vẫn chịu hiệu ứng/miễn nhiễm; chuyển lại truy đuổi nếu còn trong vùng và player chưa quá xa. Hiệu ứng ngăn đuổi diễn trước, rồi mới rượt. Đã vượt một giới hạn thì vẫn xử lý quả nhưng tiếp tục quay về, tránh lặp rượt–về ngoài ranh.
- Không đổi vùng canh theo nơi bị ném. Khống chế và giao hàng không tự xóa threat.

## 6.2 Goblin

Goblin là quái đầu tiên trong chuỗi hướng dẫn. Mẫu hành vi hiện có: nghỉ/canh → phát hiện → tiếp cận → báo đòn → tấn công → hồi phục → đổi vị trí. Danh sách hành động sẽ còn thiết kế thêm.

Đơn 1 cho ném cà chua ngay: một Goblin chắn cổng hẹp, một quả tạo Fear là qua. Đơn 2 đặt hai Goblin chắn một lối, một quả không đủ, nên dạy đọc báo đòn và dụ đòn để đi qua bằng di chuyển và Dash. Hành vi, phản ứng với từng trạng thái và tương tác khác thuộc spec loài; không giới hạn thời gian chạm trán cố định.

## 6.3 Các loài Đồng Cỏ

- Ong gác: báo phát hiện, chuẩn bị và bắn đạn; thử thách đọc nhịp ở cầu.
- Lợn Lòi: hạ đầu/cào chân, khóa hướng rồi lao; dùng cú lao phá rào yếu theo Map Spec.
  - Dải báo hướng trên đất khi khóa hướng vẽ **đúng chiều dài cú lao** (`charge_distance`), để player tự thấy cú lao có tới vật cản hay không.
  - **Cú lao trúng player (28/10/2026, K):** lợn lòi **dừng tại người** (thân chắn đường, 3.4.3), player mất máu theo đòn quái cơ bản và bị **húc bay theo hướng cú lao** với quãng riêng (`BOAR_MEADOW_01.charge_knockback_distance`), dài hơn giật lùi thường. **Player bay va vào rào yếu thì rào vẫn đổ**, như lợn lòi tự phá. Hai cách phá rào, đều do hướng cú lao quyết định:
    - Player đứng đúng (gần rào, rào nằm trên đường lao) và **né được** → lợn lòi lao tiếp vào rào, rào đổ.
    - Player đứng đúng nhưng **không né được** → bị húc bay vào rào, rào đổ, player mất máu.
    - Player **đứng sai** (rào không nằm trên đường lao, hoặc đứng quá xa rào) → né được thì lợn lòi lao hụt; không né được thì player bay theo đường thẳng, không chạm rào. **Rào không đổ** trong cả hai trường hợp; player dụ lại.
    - Không có lực hút về phía rào, không bẻ hướng húc bay để rào luôn đổ. Kết quả theo đúng quỹ đạo thật.
  - Chỉ cú húc của lợn lòi (và quái có cờ húc tương tự trong spec loài) mới làm player phá rào yếu; giật lùi do đòn khác va vào rào thì rào không đổ.
  - Lần đầu gặp lợn lòi được dạy bằng **lợn lòi tự diễn phá rào mồi**, không dùng chữ; chi tiết theo Map Spec của map đó.
- **Ngôn ngữ hình ảnh rào yếu (toàn game, K):** mọi rào/vật cản phá được bằng cú lao có cùng một ngoại hình (gỗ mục, vết nứt, cùng màu nhận diện) và khác rõ với rào/cổng chắc. Không dùng ngoại hình này cho vật cản không phá được.
- Cả ba loài nhận Fear từ cà chua trong chuỗi đơn đầu (`tomato_immune = false`). Vị trí, số instance và lịch xuất hiện theo Map Spec; tham số theo Balance Master.


## 6.4 Tốc độ truy đuổi

Quái truy đuổi chủ lực ở giai đoạn đầu (Goblin, `GOBLIN_MEADOW_01.chase_speed`) phải nhanh hơn tốc độ trung bình lý thuyết của player khi chạy liên tục và Dash ngay mỗi lần hồi. Phép tính kiểm tra nằm ở Balance v2 mục 1. Phép tính chỉ kiểm tra cân bằng vận tốc lý tưởng; không thay thế playtest vì telegraph, recovery, pathfinding, collision và leash đều có thể tạo cách bỏ qua encounter.

### 6.4.1 Quái ở các giai đoạn sau

**Nguyên tắc đã chốt:** quái có vai trò truy đuổi tại các giai đoạn/vùng sau phải có tốc độ truy đuổi cao hơn quái chuẩn ở giai đoạn trước, để cách chạy thẳng kết hợp Dash đều đặn không tiếp tục vượt mọi tình huống.

- Tốc độ từng tier/loài được ghi thành dữ liệu cụ thể trong Enemy Spec khi thiết kế vùng đó; chưa tự chốt bảng tăng số m/s cho toàn game.
- Đối với quái truy đuổi chủ lực, kiểm tra tốc độ so với tốc độ di chuyển trung bình của player có Dash và các nâng cấp hợp lệ tại đúng giai đoạn đó, không chỉ so với tốc độ chạy thường.
- Khi player có vật phẩm mang thuộc tính tăng tốc chạy, giảm cooldown hoặc tăng quãng Dash (8.3), phải kiểm tra lại các encounter tương ứng. Không để một nâng cấp vô tình khôi phục lời giải spam cho toàn bộ phần sau.
- Quái khống chế tại chỗ như Ong gác có độ khó qua tầm/phạm vi bắn và nhịp tấn công; không ép chúng thành quái chạy đuổi chỉ để áp cùng một thông số.
- Tăng tốc truy đuổi phải đi cùng báo hiệu, vị trí quan sát và công cụ có hiệu lực rõ. Vẫn giữ cửa sổ né ngang khi quái đã chốt hướng; không dùng tốc độ cao để xóa khả năng phản ứng.

## 6.5 Nguyên tắc quái mới (N2)

Bốn loài gốc (Sói, Tê Giác Đá, Ếch đầm, Lính gác) mỗi loài thêm **đúng một luật** so với loài trước, và luật đó là lý do động từ mới của map tồn tại (World v2 3.2). **Từ 30/11/2026 anh bỏ nguyên tắc này cho các loài thêm:** mỗi map có thêm loài theo 6.10. Hành vi còn lại theo 6.1, 6.1.1. Số: Balance v2 mục 4. Mẫu chuỗi trạng thái giống Goblin/Ong/Lợn Lòi: canh → ! → hành vi phát hiện → báo đòn → đòn → hồi → đánh giá lại.

## 6.6 Sói (Rừng)

- Dựa trên Goblin: đuổi và cắn cận chiến, đi **một hoặc theo cặp** (`pack_size`). Nhanh hơn player kể cả khi spam Dash (6.4.1).
- Lấy đà: chạy theo player trong `windup_tracking` (0,25 s) rồi khóa hướng và vồ. Né bằng Dash ngang sau lúc khóa, không né bằng chạy thẳng.
- **Luật mới:** mất tầm nhìn tới player liên tục `WOLF_FOREST_01.give_up_los_lost` (ngắn) là mất dấu → ?, tìm, rồi về. Bụi rậm Rừng có collision và chặn LOS.
- Đọc: tai dựng + tiếng hú ngắn khi phát hiện; cúi người lấy đà trước cú cắn.
- Lời giải tự nhiên: Bơ để giãn khoảng cách → khuất sau bụi → Sói mất dấu. Fear, C01 cũng hợp lệ.

## 6.7 Tê Giác Đá (Đồi Đá)

- Dựa trên Lợn Lòi (húc) nhưng **húc ngắn** và **không rời lãnh thổ** (`home_leash_radius` rất nhỏ): luôn đứng chắn đèo, không đuổi. Húc trúng: đòn cơ bản + đẩy player lùi (`butt_knockback_distance`), không té.
- **Luật mới:** **miễn nhiễm cà chua** — chụp, ăn, nuốt (5.4.1, 5.6); báo động các con trong `immune_eating_alarm_radius`.
- Bí ngô đẩy tê giác ra khỏi đèo vào hốc vách; tê giác té, rồi **đi bộ chậm** về lãnh thổ (`return_walk_speed`, áp cho **mọi** lần về chỗ) → cửa sổ đi qua.
- Một tê giác (thân 1,1 m) bịt kín khe ≤ 2,4 m theo luật chắn thân 6.1; đèo rộng hơn cần nhiều tê giác (`herd_size` 1–4).
- Dụ húc cũng là lời giải không đồ: đứng ngoài tầm, để tê giác húc 3 m ra phía mình, Dash ngang, chạy vào đèo trong lúc tê giác hồi và đi về.
- Tê Giác không phá rào yếu (ngôn ngữ rào yếu chỉ dành cho cú lao lợn lòi, 6.3).
- Đọc: cúi sừng, cào đá; lãnh thổ có vòng đá cuội trên đất.

## 6.8 Ếch đầm (Đầm Lầy)

- Dựa trên Ong (đánh từ xa, ít di chuyển): **nhảy đập vùng**. Vòng bóng hiện trên đất tại vị trí player khi bắt đầu lấy đà (0 s), bám theo player tới 0,6 s rồi đứng yên, ếch bay `hop_travel_time` và đáp ở 1,5 s; trúng vòng là đòn cơ bản.
- Hệ quả có chủ đích: người đang chạy không bị trúng. Ếch đe dọa người **đang chậm lại** (quay cống, đi ván hẹp, ngắm ném). Map Spec phải tạo lý do chậm lại.
- Đàn 3–5; tối đa `max_simultaneous_hops_per_group` con nhảy cùng lúc, lệch nhịp `group_hop_stagger` → luôn có khoảng trống đọc được.
- **Luật mới:** **luôn Ướt** (`always_wet`): chanh điện lan Blind qua cả đàn ngay (C03), không cần dưa hấu. Lớp bóng nước luôn hiện trên da.
- Không đi bộ đuổi. Mỗi cú đập xong thì **nhảy về lá súng** trong `hop_recovery`, rồi mới nhảy đòn kế. Lý do: vùng nguy hiểm của ếch luôn là vòng quanh lá súng, đọc được từ xa, và lùi ra ngoài là an toàn ngay.

## 6.9 Lính gác (Đỉnh Gió)

- Dựa trên Goblin: đuổi + cận chiến, **đứng gác theo cặp** hoặc đi tuần.
- **Vòng đèn lồng:** vòng sáng trên đất quanh lính có bán kính đúng bằng `detection_radius`. Đây là cách **hiển thị** vùng phát hiện, không phải luật mới: thấy vòng là biết đứng đâu an toàn. Bình tàng hình thu nhỏ vòng; Sleep/Blind tắt vòng.
- **Luật mới:** hết pha ! thì **thổi tù và** trong `horn_duration`; xong thì mọi Lính gác trong `horn_radius` vào trạng thái phát hiện. Khống chế (Fear/Stun/Sleep/Blind/té) trúng trong lúc thổi **hủy** tù và; Slow **không** hủy (Slow không ngăn hành động).
- **Lính được gọi (v2.1, A):** chạy `chase_speed` tới chỗ lính thổi, được vượt leash cho lần chạy này (≤ `horn_radius`). Thấy player thì đuổi; không thấy thì tìm, nhìn quanh, về chỗ ở `patrol_speed`. Lính đã báo động không thổi lại: một lần gọi, không lan dây chuyền. Lý do: người chơi đếm được hậu quả của một lần sai.
- Lính tuần: tâm vùng hoạt động là trung điểm đoạn tuần.
- Đánh thức nhau theo luật Sleep (5.1.4).
- Bị gọi cả trại vẫn có lối thoát ra ngoài leash (Map Spec Đỉnh Gió); sai được sửa, không game over.

## 6.10 Chín loài thêm: nhìn là biết dùng quả gì (30/11/2026)

Anh chốt 30/11: bỏ nguyên tắc 6.5 cho các loài thêm, mỗi map có nhiều loài hơn với cùng số quái, **người chơi nhìn con quái là biết phải dùng quả gì**, và một số con **phải dùng hai quả nối nhau**. Số: Balance v2 4.14–4.23.

**Ngôn ngữ hình ảnh (áp cho mọi loài thêm, và cho concept art):**

| Dấu hiệu trên thân hoặc tư thế | Quả | Vì sao đọc được |
|---|---|---|
| Mắt to, giật mình, lùi một bước khi thấy người | Cà chua (Fear) | Con nhát thì dọa |
| Thân tròn, nằm ở đầu một rãnh dốc | Bơ (trượt) | Vật tròn trên dốc trơn thì lăn |
| Nặng, lùn, nằm cạnh hốc vách sơn trắng | Bí ngô (đẩy) | Hốc là chỗ để đẩy vào, như bài Tê Giác |
| Mai, mũ cứng hoặc lông khô xù | Dưa hấu (nước) | Thứ khô và cứng thì dội nước |
| Da ướt, đứng trong nước, vảy lấp lánh | Chanh (điện) | Như Ếch: ướt thì dẫn điện |
| Ngáp, mắt lim dim, nằm cạnh lửa | Nho (ngủ) | Con buồn ngủ thì ru |

Quái hai quả mang **hai dấu hiệu**, và quả thứ nhất **làm lộ** dấu hiệu thứ hai: bùn trôi lộ vảy ướt; rùa thò đầu ra khỏi mai; cú ướt lông đáp xuống cọc và nhắm mắt; gấu trượt bơ chống tay xuống đất, không chụp được quả. Không con nào đòi một công thức phải nhớ: sau quả thứ nhất, màn hình cho thấy quả thứ hai.

| Loài | Map | Dựng trên AI của | Lời giải bằng quả | Ném sai thì thấy gì |
|---|---|---|---|---|
| Sóc Trộm Hạt | Đồng Cỏ | Goblin | Cà chua: tót lên cây ngồi `SQUIRREL_MEADOW_01.fear_perch_duration` | — (mọi quả đều có tác dụng) |
| Nhím Rừng | Rừng | Tê Giác (giữ chỗ) | Bơ: trượt lăn theo rãnh dốc `HEDGEHOG_FOREST_01.avocado_roll_distance` | Cà chua vỡ trên gai, nó cuộn chặt hơn |
| Gấu Mật | Rừng | Goblin | **Bơ rồi cà chua** (C01) | Cà chua lẻ: chụp ăn, liếm mép |
| Tê Giác Non | Đồi Đá | Tê Giác | Cà chua: chạy mất, đi bộ về chậm | — |
| Rùa Đá | Đồi Đá | Tê Giác (giữ chỗ) | **Cà chua làm mồi rồi bí ngô** trong `TORTOISE_HILLS_01.bait_eat_duration` | Bí ngô lẻ nảy khỏi mai; cà chua lẻ chỉ làm nó thò đầu ăn |
| Cua Đầm | Đầm Lầy | Tê Giác (giữ chỗ) | Dưa hấu: lật ngửa `CRAB_SWAMP_01.flipped_duration`, bước qua được | Cà chua: giơ càng che mắt; chanh: mù nhưng vẫn bịt ván |
| Cá Sấu Bùn | Đầm Lầy | Lợn Lòi (lao) | **Dưa hấu rồi chanh** (C03) trong `CROC_SWAMP_01.mud_washed_duration` | Mọi quả khác vỡ trên lớp bùn |
| Cáo Tuyết | Đỉnh Gió | Sói, tầm và leash của Lính | Nho: ngủ `FOX_PEAK_01.sleep_duration` | Dưa hấu dập đèn cổ nhưng nó vẫn đánh hơi; bình tàng hình vô dụng |
| Cú Tuyết | Đỉnh Gió | Ong (đánh xa) | **Dưa hấu rồi nho** trong `OWL_PEAK_01.grounded_duration` | Đang bay thì lách mọi quả ném thẳng |

- **Thay vai, không thêm quân:** mỗi loài thêm đứng vào chỗ một quái cũ; tổng số quái mỗi map giữ 20 / 28 / 28 / 36 / 44. Instance nào đổi: mục "Loài thêm" trong từng Map Spec.
- **Quái hai quả không bao giờ là lối duy nhất** của một đơn (trừ rương tùy chọn): mỗi đơn có nó vẫn còn một lối khác loài (12.12). Lý do: hai quả là giá đắt, người chơi phải được chọn.
- **Hai quả chỉ bắt buộc với bộ quả của map đó.** Quay lại bằng quả của map sau thì các hiệu ứng khác vẫn áp theo luật chung, trừ các dòng `shell_blocks`, `mud_armor_blocks`, `airborne_dodges` ở Balance.
- **Chưa làm:** chưa mô phỏng, chưa playtest; cửa sổ nối hai quả (3 s cho Rùa, 6 s cho Cá Sấu và Cú) là số A cần thử trên cảm ứng thật.


## 6.11 Thẻ loài: tính cách và dấu hiệu khớp mechanic (30/11/2026)

Anh chốt 30/11, hai luật cho mọi quái:

1. **Quái là thú rừng hoặc quái vật, không phải gia súc, gia cầm hay thú nuôi trong nhà.** Người chơi nuôi Gà, cứu Bò và Cừu; quái trông giống chúng thì nhầm. Vì vậy Heo rừng thành **Lợn Lòi** (nanh, bờm gai, không bao giờ hồng tròn), họ Dê thành **Tê Giác Đá**, Gà Rừng thành **Sóc Trộm Hạt**, Chó Canh thành **Cáo Tuyết**. Mechanic và số không đổi.
2. **Mỗi loài có một tính cách, và tính cách đó là lý do của mechanic.** Dấu hiệu trên thân, việc nó làm lúc nghỉ và động tác báo trước đều phải kể cùng một câu chuyện với luật của nó. Loài mới chưa điền đủ thẻ này thì chưa vào Map Spec.

**Loài thường**

| Loài | Tính cách | Hình dáng và dấu hiệu luôn thấy | Lúc nghỉ làm gì | Mechanic mà dấu hiệu báo trước |
|---|---|---|---|---|
| Goblin | Tinh nghịch, tham vặt, một mình thì hèn, có bạn thì dạn | Lùn, tai to, túi đồ trộm sau lưng | Bới sọt, chia đồ trộm, cãi nhau | Tai cụp, ôm túi khi sợ: cà chua dọa là chạy. Đứng đôi thì một quả không đủ |
| Ong gác | Cần mẫn, cố chấp, chỉ lo giữ tổ | Bụng sọc to, lơ lửng sát tổ | Bay vòng quanh tổ theo nhịp đều | Bụng phồng sáng lên trước mỗi phát bắn: nhịp đọc được. Không bao giờ rời tổ |
| Lợn Lòi | Nóng tính, húc trước nghĩ sau | Nanh dài, bờm gai dựng, vai u, lông nâu sẫm | Ủi đất, cọ nanh vào gốc cây | Cào chân, hạ đầu rồi lao thẳng không bẻ lái: dụ được vào rào yếu |
| Sói | Kiêu, săn bằng mắt, mau chán | Gầy, chân dài, tai dựng, mắt sáng | Nằm ở miệng hang, thỉnh thoảng ngẩng đầu ngó | Tai xoay tìm, hiện "?" khi khuất tầm nhìn: bụi rậm cắt được cuộc đuổi |
| Tê Giác Đá | Lì, giữ chỗ, tham ăn | Thân lùn tròn màu đá, sừng ngắn, da nứt như đá; quanh chân là vòng đá cuội | Đứng nhai, gãi lưng vào vách | Há miệng đớp mọi thứ bay tới: ăn mất cà chua. Không bước khỏi vòng đá. Nặng: chỉ bí ngô xô được vào hốc |
| Ếch đầm | Lười, ngồi một chỗ, đánh hội đồng | Da bóng nước, bụng phồng, ngồi trên lá súng | Kêu ộp, đớp ruồi | Da luôn ướt: chanh lan cả đàn. Phồng má và vòng bóng trên đất trước cú nhảy |
| Lính gác | Kỷ luật, sợ cấp trên, gác đôi thì hay ngáp | Nón cao, đèn lồng, tù và đeo ngực | Đứng nghiêm, đổi chân, ngáp trộm | Vòng đèn là tầm nhìn. Tay đưa lên tù và trước khi thổi. Lay bạn đang ngủ dậy |
| Sóc Trộm Hạt | Tham ăn vặt nhưng nhát gan | Mắt to, đuôi xù, ôm khư khư hạt dẻ trộm | Gặm hạt, ngó quanh liên tục | Giật mình lùi một bước khi thấy người: cà chua dọa là tót lên cây ngồi lâu |
| Nhím Rừng | Nhút nhát, tự vệ kiểu "kệ đời": có ai tới là cuộn lại | Cục gai tròn, nằm ở đầu rãnh dốc | Duỗi ra đánh hơi, lăn qua lăn lại | Đã cuộn thì không sợ gì; tròn trên dốc: bơ dưới thân là lăn đi |
| Gấu Mật | Háu ăn, vụng về, hiền cho tới khi đụng tới đồ ăn | Mõm và tay dính mật, bụng to, chân to | Liếm tay, thò tay vào hũ mật | Thấy quả là há miệng đón: ăn mất cà chua. Bước lên chỗ trơn thì chống tay, không đón được nữa: bơ rồi cà chua |
| Tê Giác Non | Tò mò, nhát, bắt chước con lớn đứng chắn nhưng chưa đủ gan | Chưa mọc sừng, mắt to, da nhăn rộng thùng thình, chân run | Húc thử vào đá, giật mình vì tiếng động | Không sừng, mắt to là dấu hiệu "con này sợ": cà chua có tác dụng, khác con lớn |
| Rùa Đá | Chậm, đa nghi, nhưng không cưỡng được mùi quả | Mai đá nặng như tảng đá, nằm cạnh hốc trắng | Thò mũi hít không khí rồi rụt lại | Rụt thì quả nào cũng nảy. Có mùi cà chua là thò đầu ra ăn: lúc đó bí ngô mới xô được |
| Cua Đầm | Cáu kỉnh, sĩ diện, bị dọa thì che mắt | Mai cứng khô, hai càng to giơ trước mặt | Gõ càng lách cách, đi ngang một bước rồi về | Che mắt nên không sợ cà chua; tám chân bám ván nên không bị đẩy. Mai khô: dội dưa hấu là lật ngửa |
| Cá Sấu Bùn | Lười, phơi nắng, tự tin vào lớp bùn; mất bùn thì hoảng | Lưng phủ bùn khô nứt, kẽ nứt lộ vảy ướt lấp lánh | Nằm há miệng phơi, trét thêm bùn | Bùn chặn mọi quả: phải dưa hấu rửa trước. Vảy ướt lộ ra: chanh |
| Cáo Tuyết | Lười, ham ngủ, mũi rất thính; được lính nuôi bằng xúc xích | Lông trắng dày, cuộn tròn cạnh lửa, đèn nhỏ đeo cổ | Ngáp, chóp mũi hếch lên đánh hơi dù mắt nhắm | Ngáp là dấu hiệu nho. Mũi đánh hơi: tàng hình và dập đèn vô dụng, kiện có mùi bị phát hiện xa hơn |
| Cú Tuyết | Kiêu kỳ, chải chuốt, ghét ướt | Lông khô xù to gấp đôi thân, một mắt nhắm | Rỉa lông, xoay đầu | Đang bay thì lách mọi quả. Lông khô: dưa hấu làm ướt nặng, phải đáp xuống cọc. Mắt nhắm: nho |

**Mini Boss và Boss**

| Tên | Loài gốc | Tính cách | Dấu hiệu | Mechanic mà tính cách giải thích |
|---|---|---|---|---|
| Lợn Nanh (mini Boss Rừng) | Lợn Lòi | Hung hăng, không biết dừng | To hơn, nanh dài gấp đôi, sẹo trên vai | Lao xuyên cả bụi; đã lao thì không hãm được, nên bơ làm nó trượt dài và tự húc sập rào |
| Bạc Lưng (Boss Rừng) | Sói | Kiêu hãnh và khôn, hoảng thì mất khôn | Lưng bạc, to gấp rưỡi, ba vòng lông sáng ở cổ | Tỉnh táo thì nhảy qua vũng bơ; cà chua làm nó hoảng chạy mù, giẫm vũng và té. Mỗi vòng lông là một khóa |
| Tê Giác Đen (mini Boss Đồi Đá) | Tê Giác Đá | Ranh và lì hơn cả đàn, tham ăn gấp đôi | Da đen bóng, một sừng mẻ | Bị xô vào hốc thì trèo ra ngay; chỉ mồi cà chua trong hốc mới giữ nó đủ lâu |
| Sừng Đá (Boss Đồi Đá) | Tê Giác Đá | Tham ăn nhất đàn, coi đèo là của mình | To gấp rưỡi, sừng to màu đá, miệng luôn nhai | Ăn cả bí ngô ném thẳng; mải ăn mồi cà chua thì quay sườn, lúc đó mới xô được |
| Goblin Thầy Cúng (mini Boss Đầm Lầy) | Goblin | Ra vẻ, mê tín, lo cho đàn em, nhưng vẫn nhát như Goblin | Mặt nạ gỗ, quạt lá cọ | Phẩy quạt làm đàn em khô lại; cà chua vẫn dọa được nó chạy khỏi tầm quạt |
| Ộp Đại (Boss Đầm Lầy) | Ếch đầm | Lười, ì, chỉ biết kêu gọi đàn | To bằng cái nong, da dày sần, ngồi lên bánh xe cống | Không tự đánh; đàn em gặp nạn thì há miệng kêu, và miệng há là chỗ duy nhất điện vào được |
| Cặp Sói Tuyết (mini Boss Đỉnh Gió) | Sói | Gắn bó, thay nhau canh | Lông trắng, luôn nằm tựa lưng vào nhau | Con này ngủ thì con kia hú gọi dậy: phải ru cả hai cùng lúc, hoặc làm mù con thức |
| Đội Trưởng Đèn (Boss Đỉnh Gió) | Lính gác | Nghiêm, mẫu mực, không rời ghế, không chịu để đèn tắt | Áo choàng, đèn lớn, ngồi ghế trước bậc hải đăng | Quát lính ngủ dậy; đèn tắt là tự châm lại. Phải dập đèn, làm mù để không châm được, rồi mới ru |

---

## 6.12 Quái khắc chế lẫn nhau: ba luật (30/11/2026)

Anh chốt 30/11: quái phải khắc chế được nhau để người chơi tự tìm lời giải, ví dụ dụ gấu tới tổ ong; mỗi tương tác phải có dấu hiệu để người chơi nhận ra và muốn thử. Số: Balance v2 `MONSTER_INTERACT_01`.

**Nguyên tắc chặn loạn**

- **Chỉ cặp hoặc nhóm có trong bảng dưới mới tương tác.** Mọi cặp khác bỏ qua nhau như trước. T12 (chọc tổ ong) là dòng duy nhất khai theo nhóm loài thay vì từng cặp.
- **Chỉ xảy ra khi người chơi gây ra.** Quái để yên không tự xử nhau; nó phải đang đuổi, đang ra đòn hoặc đang sợ vì người chơi.
- **Là lời giải thêm, không thay lời giải cũ.** Mọi cách giải bằng quả và cách dụ né đã duyệt vẫn đúng. Tương tác cho thêm một cách **không tốn quả** nhưng đòi đọc tình huống.
- **Ba lớp dấu hiệu, lớp nào cũng không dùng chữ:**
  1. *Nhìn nhau lúc nghỉ:* hai con trong cặp có một động tác nghỉ hướng về nhau, thấy được từ điểm quan sát.
  2. *Vật nối:* một vật trên map nối hai con (vệt mật, cọc mục, giàn thịt, hạt dẻ rơi, vết sừng trên đá).
  3. *Lần đầu tự diễn:* lần đầu người chơi tới điểm quan sát của cặp đầu tiên thuộc mỗi luật, một con vật đạo cụ diễn thử một lần (như lợn lòi tự phá rào mồi ở Đồng Cỏ).

**Luật 1, đòn của quái trúng quái.** Cú lao của Lợn Lòi và Cá Sấu Bùn, cú đập của Ếch, đạn của Ong gây lên quái khác đúng tác dụng như lên người chơi. Người chơi đã biết dụ đòn từ Đồng Cỏ; giờ dụ sao cho đòn trúng con khác.

**Luật 2, thèm ăn thì bỏ chỗ.** Mỗi loài tham ăn có một món; thấy món đó là quên canh. Tê Giác Đá và Rùa Đá với cà chua là luật này từ trước.

**Luật 3, thù nhau thì quên mình.** Một số loài ghét hoặc săn loài khác; đưa hai con lại gần nhau thì chúng lo nhau trước.

| # | Luật | Cặp | Người chơi làm gì | Chuyện gì xảy ra | Nhìn nhau lúc nghỉ | Vật nối | Map |
|---|---|---|---|---|---|---|---|
| T1 | 1 | Lợn Lòi → cọc tổ Ong | Dụ cú lao đi qua cọc tổ | Cọc đổ, ong choáng `nest_down_duration` | Lợn Lòi cọ nanh vào cọc, tổ rung, ong bay ra dọa | Cọc gỗ mục, cùng ngoại hình rào yếu | Đồng Cỏ |
| T2 | 1 | Ong → Goblin | Kéo Goblin đang đuổi mình chạy ngang đường đạn | Goblin bị đốt, sợ `bee_sting_fear_duration` | Goblin đi ngang gần tổ thì rụt cổ, lấy tay che đầu | Gai ong cắm đầy một cọc gỗ gần tổ | Rừng, Đồi Đá |
| T3 | 1 | Ếch → cọc tổ Ong | Đứng dưới cọc cho ếch lấy đà, bước ra | Ếch đập gãy cọc, tổ rơi xuống nước | Ếch nhìn theo ong, thè lưỡi hụt | Cọc tre mục nghiêng trên mặt nước | Đầm Lầy |
| T4 | 1 | Ếch → Cua Đầm | Đứng sát cua cho ếch lấy đà, bước ra | Cua bị đập lật ngửa, bước qua được | Mỗi lần ếch gần đó nhảy, cua rụt càng và ngó lên trời | Vết lõm tròn trên ván quanh chỗ cua ngồi | Đầm Lầy |
| T5 | 2 | Gấu Mật → tổ Ong | Cho gấu đuổi rồi chạy ngang tổ | Gấu quay sang lấy mật, ong rượt cả hai đi `sting_flee_duration` | Gấu ngẩng mũi về phía tổ, liếm mép; ong bay vòng rộng hơn khi gấu nhìn | Vệt mật vàng nhỏ giọt thành đường từ tổ về phía gấu | Rừng |
| T6 | 2 | Sói → thịt khô | Lấy thịt ở giàn, ném về phía hang | Sói bỏ hang ra ăn `bait_eat_duration` | Sói hếch mũi về phía giàn mỗi khi gió đổi | Giàn phơi thịt của thợ săn, vệt mùi bay theo gió | Rừng |
| T7 | 2 | Cáo Tuyết → xúc xích | Lấy xúc xích ở giàn, ném ra xa lối vào | Cáo bỏ chốt chạy theo ăn | Cáo ngủ nhưng mũi giật về phía giàn | Giàn xúc xích hun khói; con chồn đạo cụ của PEA_01 tha đúng món này | Đỉnh Gió |
| T8 | 3 | Goblin ↔ Sóc Trộm Hạt | Dọa sóc (cà chua) | Sóc tót lên cây, đánh rơi hạt; Goblin bỏ chỗ ra nhặt `grudge_duration` | Goblin đếm túi rồi giơ nắm đấm về phía sóc | Hạt dẻ sóc ôm cùng màu với túi của Goblin | Đồng Cỏ |
| T9 | 3 | Lợn Lòi ↔ Tê Giác Đá | Dụ cú lao của Lợn Lòi vào vòng đá của tê giác | Hai con ghì sừng `duel_duration` | Hai con gườm nhau, cào chân khi con kia tới gần | Vết nanh và vết sừng trên tảng đá giữa hai con | Đồi Đá |
| T10 | 3 | Lính ↔ Sói | Cho sói đuổi rồi chạy ngang vòng đèn | Lính thổi tù và vì sói, cả cụm đuổi sói | Lính giật mình quay đèn khi sói hú; sói đi vòng mép vòng đèn | Bảng gỗ vẽ hình sói bị gạch chéo ở chốt lính | Đỉnh Gió |
| T11 | 3 | Cú Tuyết → Ếch | Dụ một con ếch nhảy trong tầm cú | Cú bổ xuống bắt hụt, đậu lại trên băng: ném nho được, không cần dưa hấu | Cú xoay đầu theo từng cú nhảy của ếch | Lông cú rơi trên các phiến băng ếch hay nhảy | Đỉnh Gió |
| T12 | 1 | Đàn ong tổ lớn → quái sau lưng người chơi | Ném một quả bất kỳ vào **tổ** (không phải ong canh), rồi chạy kéo đàn ong qua con quái khác | Đàn bám người chơi `swarm_follow_duration`, tối đa `swarm_max_distance` khỏi tổ; gặp quái trong `swarm_switch_radius` thì chuyển sang đốt nó, quái bỏ chạy `swarm_victim_flee_duration`. Không gặp con nào thì đốt người chơi | Tổ lớn phình ra co vào, rì rầm; bóng đàn ong lúc nhúc sau lớp sáp | Vỏ quả dập dưới gốc tổ, ong bu kín; quái quanh đó đi vòng xa tổ | Rừng, Đồi Đá, Đầm Lầy, Đỉnh Gió |

- **T12, ai bị đốt và ai không (anh thêm 30/11):** bị đốt và bỏ chạy: Goblin, Lợn Lòi, Sói, Gấu Mật, Cáo Tuyết, Sóc Trộm Hạt, Tê Giác Non. **Ếch** không chạy mà đớp ong: cả đàn ếch mải ăn `swarm_frog_feast_duration`. Không bị gì: loài có gai, mai, bùn (Nhím, Rùa, Cua, Cá Sấu), da dày (Tê Giác Đá, Tê Giác Đen), loài bay (Ong, Cú), Lính (khói đèn lồng xua ong), mọi Boss và mini Boss. Quy tắc nhìn: **da mềm thì sợ ong, vỏ cứng thì không**.
- **T12, tổ nhỏ và tổ lớn:** tổ ở Đồng Cỏ là tổ nhỏ (bằng nắm tay, một ong canh), ném trúng không có gì xảy ra. Từ Rừng, tổ lớn gấp ba, phình ra co vào: đó là kích thước báo "trong này có cả đàn".
- **T12, chặn lạm dụng:** tốn một quả; đàn chậm hơn người chạy nhưng đốt người đứng lại; chỉ đi xa tổ 25 m; tổ nghỉ `swarm_regrow` sau mỗi lần. Tổ rơi (T1, T3) thì ong choáng, không ùa ra: **đổ tổ là tắt ong, chọc tổ là thả ong**.
- **Vị trí và khoảng cách từng cặp:** mục "Quái khắc chế lẫn nhau" trong từng Map Spec; test tính lại.
- **Mồi không phải quả thứ bảy.** Thịt khô và xúc xích chỉ lấy ở giàn cạnh đúng chỗ dùng, mỗi lần một miếng, không mang đi xa (`bait_rack_stock`).
- **Chưa làm:** chưa mô phỏng, chưa playtest. AI "bỏ chỗ đi theo thứ khác" (Luật 2, 3) là hành vi mới của Gấu Mật, Sói, Cáo Tuyết, Goblin, Lính; cần prototype trước khi tin các con số.

---

# 7. WORLD & MAP DESIGN

## 7.1 Quy tắc thế giới và map

- Thế giới chia thành các map riêng, kết nối bằng đường ra/vào; qua cổng thị trấn sẽ chuyển sang map tương ứng.
- Có sơ đồ kết nối tổng thể; một map có thể có nhiều cửa dẫn sang map khác. Mở cửa theo progression cần được chỉ rõ.
- Thị trấn là điểm nhận đơn, chuẩn bị, sản xuất và trở về; kích thước theo Town Spec. Quy ước 1 unit = 1 m.
- Đồng Cỏ là map ngoài thành đầu tiên; kích thước, tọa độ và đường đi theo Map Spec Đồng Cỏ, vẫn là bản để duyệt/kiểm chứng greybox.
- Chuỗi đầu mở dần tuyến đi, khách và lối về ngắn; tránh lặp toàn bộ cùng một tuyến khứ hồi. Lối đã mở không bỏ qua thử thách chính của đơn mới.
- Một map có thể thay đổi lâu dài sau đơn (cầu được sửa, rào vỡ, cổng mở) và lưu trạng thái; ví dụ Đồng Cỏ tại 12.8 và Map Spec.
- Cổng chuyển map khác với portal trở về. Quy tắc an toàn portal thuộc Character Design.
- Mỗi map mới (trừ map nối thẳng với thành) có trạm dịch chuyển tại cổng/đường vào, khai báo trong Map Spec của map đó; luật tại 3.7.3.
- **Layer va chạm cho camera (28/10/2026, K):** mọi map gắn đúng layer: tường, mái, thân cây, tường ao và vật chặn nhân vật ở layer WORLD; tán cây và vật mảnh (cột đèn, biển báo…) ở layer CameraBlock — chỉ ảnh hưởng camera, không chặn nhân vật (13.5). Map Spec của từng map liệt kê vật thuộc CameraBlock.
- Từng Map Spec ghi kích thước, tọa độ, cửa/spawn, đường đi, quái, NPC, vật cản và event không gian; tham chiếu nội dung đơn tại mục 12 và tham số tại Balance Master.

Chi tiết vùng đầu: Map Spec Đồng Cỏ. Kết nối đã dùng trong chuỗi đầu: cổng Nam thị trấn ↔ cửa Bắc Đồng Cỏ; các cửa dự phòng sang Rừng/Đồi Đá theo Map Spec vẫn khóa. Sơ đồ kết nối toàn thế giới và điều kiện mở: `03_World_v2.md` mục 2.

## 7.2 Thiết kế đường đi và lời giải

Quái đứng chặn lối là vật cản thực sự. Chạy hoặc Dash thẳng vào không xuyên qua. Người chơi cần tạo khoảng trống bằng Fear, dụ quái rời vị trí/lao hụt, hoặc dùng hiệu ứng phù hợp để cắt đuổi và thực hiện mục tiêu.

Stun có thể ngắt đòn nhưng thân quái vẫn chặn lối. Slow giúp thoát cuộc đuổi nhưng không tự làm quái rời chỗ giữ đường. Puzzle địa hình như rào gỗ vẫn cần tác động lên vật cản; chỉ tới đích thật nhanh không tự mở được rào.

Giữ nguyên bài học đơn 2: player dụ Goblin khỏi chỗ chắn rồi Dash ngang và vượt lúc nó hồi phục. Không đặt bài bắt buộc Dash xuyên thân quái. Với nhiều quái, giải đúng phải tạo một khoảng trống sử dụng được; không bố trí kín mọi hướng và buộc tiêu một vật phẩm cho từng con.

- Bộ vật phẩm ở mô tả đơn dùng cho thử greybox. Nguồn cấp, giới hạn hành trang và xử lý đồ thừa của game thật chốt trong Economy/Item System.
- Không thiết kế lời giải cần nhiều quả hơn lượng chắc chắn có.
- Các đơn phải có cách hồi phục sai lầm hoặc bắt đầu lại rõ ràng.
- Không mặc định “dùng sai một món là thua”; lời giải khác hợp luật được công nhận.
- Công cụ có thể đơn giản hóa một đoạn; giới hạn số lần dùng toàn chuyến và địa hình tạo ra quyết định.
- Một Fear đúng ở bài giới thiệu phải đủ qua; không tăng số quái chỉ để bào nông sản. Khi một nhóm cần nhiều Fear hơn một quả (cặp Goblin ở Đồng Cỏ D02), bài phải có lời giải không tốn quả và phải cho thấy rõ vì sao một quả chưa đủ.

## 7.3 Kiểm chứng chống bỏ qua thử thách

1. Chạy thẳng, chỉ bấm Dash ngay mỗi lần hồi: không được là cách vượt ổn định mọi encounter.
2. Dash thẳng vào một hoặc nhiều thân quái: bị chặn, không lọt qua khe do tắt collision hoặc lỗi tốc độ cao.
3. Dùng Fear đúng: quái rời vị trí, tạo lối đủ dùng như mục tiêu đã thiết kế.
4. Dụ đòn rồi Dash sang khoảng trống: vẫn là lời giải hợp lệ, có yêu cầu đọc tình huống.
5. Kiểm tra cả lúc quái telegraph/recovery/RETURN_HOME: không chỉ đo đuổi trên đường thẳng.
6. Kiểm tra leash và đường nối vùng không cho bỏ qua liên tiếp chỉ bằng Dash và reset truy đuổi.
7. Với tier sau và nâng cấp movement hợp lệ, lặp lại phép đo tốc độ và bài chạy thẳng + spam Dash.
8. Các thông số phát hiện/mất dấu từng được nêu trong thảo luận vẫn chưa tự động được chốt bởi cập nhật này.

## 7.4 Tiến bộ và dẫn hướng

- Giữ thành phố và địa hình lớn ổn định. Mỗi đơn đầu có phần đất/hướng đi mới hoặc bài toán mới, không chỉ thay màu quái hoặc tên hàng.
- Lượt về mở lối ngắn, giữ cầu/rào đã thay đổi; không reset quái vì giao xong hoặc dựng lại rào đã phá để tạo độ khó giả.
- Các lời giải cục bộ cần quan sát được. Trước nguy hiểm có chỗ nhìn hiểu quái, vật cản và đường tiếp tục; không đặt đòn ngay sau góc mù hoặc lúc vừa load.
- Marker và đánh dấu đơn trên bản đồ: 12.2.
- Mỗi đơn phải trả lời được: thấy vấn đề gì, quyết định gì, cơ hội hành động nào, sai thì phản hồi và sửa thế nào, khác đơn trước ở kỹ năng/suy luận gì.
- Ghép đơn và sản xuất được thiết kế thêm theo progression; không tự đưa các hoạt động đó vào bài học sáu đơn đầu. **Khám phá nhẹ có từ D01 (Đồng Cỏ v3):** hái quả dại, rương sau đường vòng, lối tắt tự mở, khu quái tùy chọn; luôn nằm ngoài tuyến bắt buộc (7.6).

## 7.5 Map ngoài thành — xem World v2 và Map Spec

Đồ thị 5 map, vai trò mỗi map, động từ và quái mới, lịch mở và chuỗi 37 đơn chính: `03_World_v2.md`. Tọa độ và encounter: `04_Map_M1_Dong_Co_v3.md` … `08_Map_M5_Dinh_Gio_v2.md`.

Các ý tưởng Rừng R1–R4 của bản gốc đã được dùng làm nền cho đơn FOR_02 (giữ khoảng cách bằng Slow), SWA_02 (Stun để có thời gian thao tác, thay "chốt cầu" bằng cống), và đơn cuối mỗi map (R4: tự lên kế hoạch). Baseline của R2/R3 (Slow 50%/6 s, Stun 2 s) đã được cân lại ở Balance v2.

## 7.6 Tài nguyên và kho báu ngoài thành (cập nhật C9)

- Không nhặt nguyên liệu rời. Ba loại điểm: **hái quả dọc đường, rương kho báu, mỏ nguyên liệu**; thêm **chuồng nhốt thú** (9.2).
- **Điểm cố định do Map Spec đặt** (C9), làm phần thưởng khám phá (hốc, đường vòng, nhánh phụ), không trên đường bắt buộc, không cạnh NPC.
- Hoàn tất thì điểm biến mất; **hồi lại** khi player vào map từ thành và đã qua `resource_respawn_play_time` đồng hồ chơi kể từ lần lấy. Rương chứa hạt quý và chuồng nhốt thú là **một lần** (`chest_respawn`, C7).
- Animation theo 3.8; tương tác nhóm Khóa, trúng đòn ngắt theo 3.6.

---

# 8. ITEM SYSTEM

**Phạm vi chung đã thống nhất; bình máu và slot hỗ trợ được đặc tả dưới đây, các item khác thiết kế sau.**

- Định nghĩa từng loại vật phẩm và công dụng.
- Số lượng cộng dồn, giới hạn và quy tắc ba lô.
- Kiện hàng giao nằm trong ba lô; đơn có hàng sẵn tự đưa kiện vào khi nhận theo mục 12.
- Vật phẩm dùng được cho ném phải có định nghĩa tương ứng; không chọn ngẫu nhiên một món trong túi.
- Cách gắn vật phẩm vào nút sử dụng phối hợp với Control.
- Công thức tạo vật phẩm thuộc Craft System; giá và chi phí thuộc Economy.
- Danh mục v2: 8.6. Nguyên tắc thuộc tính: 8.3.

## 8.1 Bình máu — đã chốt

Thông số: Balance `SUPPORT_ITEM_01` (lượng hồi, số bình tiêu mỗi lần, cooldown, các cờ cho phép dùng).

| Thuộc tính | Quy định |
|---|---|
| Nguồn nhận | Mua ở Chợ (giá ở Balance mục 16); rương thường ngoài map |
| Nơi sử dụng | Ngoài city |
| Lượng hồi | `health_potion_heal`, không vượt máu tối đa |
| Lúc có hiệu lực | Chạm ngắn hợp lệ được xác nhận theo Control 4.6 → hồi ngay, tiêu bình và bắt đầu cooldown cùng thời điểm |
| Cooldown | `health_potion_cooldown`, theo loại bình máu, không theo slot (8.2) |
| Khi đầy máu | Không dùng, không tiêu bình, không chạy cooldown |
| Khi chỉ thiếu một phần | Được dùng, tiêu bình; hồi tới đầy, phần hồi dư không giữ lại |
| Khi chạy thường | Được dùng; hiệu ứng uống ngắn không buộc dừng di chuyển |
| Khi đang Dash hoặc giật lùi | Bỏ thao tác dùng, không tiêu bình/cooldown và không xếp lệnh dùng trễ; hết động tác thì có thể bấm dùng lại |

Bấm dùng hồi ngay, không có giai đoạn chờ uống xong mới hồi; animation/VFX uống là phần trình diễn đã duyệt tại 3.8; thời lượng là trình diễn, không thêm khóa input ngoài quy tắc đã duyệt.

**A (30/11/2026):** giá ở Balance mục 16; mang theo tới trần stack ba lô (8.5); mỗi lần bấm dùng một bình, không cộng dồn. Dùng được khi đang chạy và đang ném (không ngắt động tác ném). Không dùng được trong tương tác Khóa, Dash, giật lùi (K); bấm bình khi đang mở Portal thì hủy Portal rồi dùng bình. Cùng một frame vừa trúng đòn vừa bấm bình: tính sát thương trước; nếu máu về 0 thì hết máu, bình không được dùng và không bị trừ. Đồ ăn hồi máu ngoài thành vẫn là đề xuất riêng chưa được duyệt.

## 8.2 Hai slot vật phẩm hỗ trợ và cooldown

- Có **2 slot dùng nhanh** để gắn bình máu và các bình hỗ trợ sẽ thiết kế sau; tách khỏi các slot trái cây.
- Chạm ngắn slot sử dụng đúng loại đang gắn. Nhấn giữ để đổi bất cứ lúc nào, cùng cách chọn quả vào slot (Control 4.6).
- Cooldown **gắn với loại bình**, không gắn với vị trí slot. Nếu loại bình được đổi/gắn sang slot khác thì giữ thời gian chờ còn lại.
- Không gắn trùng một loại vào hai slot (K, 4.6).
- Bình khác loại dùng cooldown riêng. Không mặc định mọi bình hỗ trợ dùng cooldown của bình máu.
- Bình chạy nhanh, bình tàng hình đã chốt vào danh mục v0 (8.6.4); thông số ở Balance `SUPPORT_ITEM_01`.
- UI thể hiện icon, số lượng và cooldown theo loại; vị trí/kích thước thuộc Control/UI, không tự chốt layout từ yêu cầu 2 slot.
- Cooldown bình chạy theo đồng hồ chơi, giữ qua chuyển map, chết/hồi sinh, save/load (R6).

---

## 8.3 Thuộc tính vật phẩm — nguyên tắc chung (28/10/2026)

**Đã chốt (K):**
- Vật phẩm (đặc biệt là trang bị) có thể mang **thuộc tính**, cộng hoặc nhân vào **thông số gốc** của nhân vật trong Balance `PLAYER_01`. Ví dụ minh họa: một đôi giày cộng thêm 20% quãng Dash. Ví dụ này không phải item đã chốt.
- Thuộc tính chỉ **điều chỉnh thông số**, không cấp hay lấy mất kỹ năng cốt lõi. Kỹ năng cốt lõi (vd. Dash, 3.4) mở theo progression của nhân vật.
- Thông số gốc là chuẩn để cân encounter; giá trị thực tế = gốc + các thuộc tính đang có hiệu lực.

**A (nâng từ P):**
- Mỗi thuộc tính khai báo trong data: `stat_key` (trùng key Balance), kiểu (`add` hoặc `percent`), giá trị. Không hardcode theo từng item (16.4).
- Mỗi slot một món, mỗi món một thuộc tính khác slot khác → không có chồng cùng thuộc tính; trang bị + bình cùng loại (tốc chạy) cộng dồn, đã kiểm trần ở Balance v2 mục 1.
- Danh mục: 8.4 và Balance v2 mục 17.2. Không có độ hiếm.

**Ràng buộc thiết kế:**
- Tổng thuộc tính tăng tốc chạy không được đưa player vượt `chase_speed` của quái truy đuổi chủ lực cùng giai đoạn (6.4, 7.3).
- Thuộc tính tăng Dash (quãng, giảm cooldown) phải được kiểm lại với phép tính tốc độ trung bình ở Balance v2 mục 1 và kiểm chứng 7.3 (chạy thẳng + spam Dash).
- Thuộc tính không được làm một bài học đã thiết kế mất lời giải hoặc bị bỏ qua.

## 8.4 Trang bị (cập nhật C5)

- 4 slot: **mũ, áo, găng tay, giày**. Mỗi món **một** thuộc tính (8.3) và đổi ngoại hình nhân vật.
- 2 bậc: **đồng** (Lv5) và **sắt** (Lv10). Tổng 8 món, làm ở Xưởng (10.4). Danh sách và số: Balance v2 `CRAFT_02` mục 17.2.
- **Không có set bonus** (C5). Mỗi slot một món nên không có chồng thuộc tính cùng loại.
- Thay đồ trong menu ba lô (toàn màn hình, tạm dừng gameplay), ở đâu cũng được.

| Slot | Thuộc tính | Vì sao slot này mang thuộc tính này |
|---|---|---|
| Giày | +% quãng Dash | Giày ↔ chân ↔ lướt: liên tưởng ngay |
| Găng | +m tầm ném | Tay ném |
| Mũ | Quái phát hiện chậm hơn (+s báo động) | Mũ che mặt: hợp lối chơi lén ở Đỉnh Gió |
| Áo | +s bảo vệ sau trúng đòn | Áo dày đỡ đòn |

Ràng buộc 8.3 giữ nguyên: tổng tăng tốc không đưa player vượt quái truy đuổi chủ lực cùng giai đoạn (kiểm ở Balance v2 mục 1).

## 8.5 Ba lô (cập nhật C6)

- **Không giới hạn số loại đồ.** Mỗi loại cộng dồn tới **trần** hiện tại (`BACKPACK_02.stack_cap_by_tier`); nâng trần bằng vàng ở Chợ.
- Nhận thêm khi đã chạm trần: phần dư không nhận; điểm tài nguyên giữ phần còn lại (hái/rương chưa biến mất) và báo "Đầy". Thưởng đơn vượt trần: phần dư chuyển vào **hộp thư bưu cục** trong thành, lấy ra khi có chỗ. Lý do: không bao giờ mất phần thưởng đơn.
- Kiện hàng không tính trần (K).

## 8.6 Danh mục vật phẩm v2

### 8.6.1 Đồ ném

| Đồ | Hiệu ứng (5.1.2) | Nguồn hạt / nguồn | Chợ bán quả |
|---|---|---|---|
| Cà chua | Fear | Chợ | Có, giá cao hơn tự trồng |
| Bơ | Slow | Chợ | Có, giá cao hơn tự trồng |
| Dưa hấu | Stun + Ướt | Chợ | Không |
| Bí ngô | Đẩy lùi + té | Chợ | Không |
| Ớt | Cay | Rương Đồi Đá (tìm được) | Không |
| Chanh điện | Blind; lan qua Ướt | Thưởng SWA_03, cây ở Đầm Lầy | Không |
| Nho tím | Sleep | Thưởng PEA_01, cây ở Đỉnh Gió | Không |
| Bom cà chua / Bom bơ / Bom nho | Như quả, nhiều mục tiêu | Bếp (10.3) | Không |

Nguyên tắc (K): quả dễ dùng có hạt ở Chợ; quả mạnh hoặc dùng cho combo phải tìm. Mọi quả cũng dùng giao đơn và làm nguyên liệu.

### 8.6.2 Cây nguyên liệu và thức ăn gia súc (K)

Chỉ quả và bom ném được. Lúa mì, cà rốt: cây nguyên liệu không ném được, Chợ bán cả hạt và thành phẩm. Cỏ khô chỉ mua ở Chợ.

### 8.6.3 Sản phẩm chăn nuôi (cập nhật C7)

| Loài | Sản phẩm mỗi lượt | Nguồn thú |
|---|---|---|
| Gà | Trứng | Chợ |
| Bò | Sữa | Cứu ở Rừng |
| Cừu | Len | Cứu ở Đồi Đá |

Không có Thịt chung. Chợ không bán sản phẩm chăn nuôi.

### 8.6.4 Bình (K)

| Bình | Tác dụng | Nguồn | Level |
|---|---|---|---|
| Bình máu | 8.1 | Chợ | 1 |
| Bình chạy nhanh | Tăng tốc chạy trong thời gian ngắn | Chợ | 5 |
| Bình tàng hình | Quái phát hiện ở tầm gần hơn và chậm hơn; vòng đèn lồng của Lính gác thu nhỏ tương ứng | Chợ | 15 |

Số: Balance v2 `SUPPORT_ITEM_01`.

### 8.6.5 Quặng (K)

Quặng đồng (Đồi Đá), quặng sắt (Đồi Đá nhánh sâu, Đỉnh Gió). Dùng ở Xưởng. Chợ không bán quặng.

### 8.6.6 Kiện hàng (K)

Không tính trần ba lô. Không bán, không bỏ, không dùng ngoài giao đơn. Biến mất khi đơn bị hủy hoặc hết hạn. Ba lô có mục "Kiện hàng" theo màu đơn.

### 8.6.7 Món nấu

Bánh mì, Bánh cà rốt, Salad vườn, Súp bí ngô, Phô mai: dùng giao đơn sản xuất, bán được. Công thức: 10.3.

### 8.6.8 Bán đồ (cập nhật C6)

- Bán đồ cho Chợ lấy vàng; giá bán thấp hơn nhiều giá mua (`sell_price_ratio`). Kiện hàng không bán được.
- **Bỏ hủy đồ** (C6): không còn ô để giải phóng.
- **Ràng buộc (K):** bán sản phẩm farm/chăn nuôi/món nấu không được kiếm vàng hiệu quả hơn dùng cho đơn sản xuất (`ORDER_BOARD_01.production_bonus`).

# 9. FARM SYSTEM

## 9.1 Trồng trọt (28/10/2026)

**Vai trò:** farm là "kho đạn và kho hàng" phục vụ chuyến giao: (1) nguồn nông phẩm để ném, (2) nguồn hàng cho đơn sản xuất và nguyên liệu Bếp, (3) nơi dùng giống quý tìm được ngoài thành. Không thành game farm tách rời chuyến giao.

**Core loop — "Gieo trước khi đi, về thì hái" (K):**

```
Trong thành, trước chuyến giao: gieo hạt vào ô trống → tưới 1 lần (xô từ giếng)
  → đi giao hàng (cây tự lớn theo thời gian chơi)
  → về thành: thu hoạch → nông phẩm vào ba lô
  → dùng: gắn slot quả để ném / giao đơn / chế biến
  → gieo lại cho chuyến sau
```

**Luật đã chốt (K):**
- **Tưới 1 lần khi gieo.** Chưa tưới thì cây không lớn (tạm dừng, không chết). Ô chưa tưới hiện **biểu tượng giọt nước** để người chơi biết. Không có tưới hằng ngày, không héo.
- **Cây không bao giờ chết hay hư:** không sâu bệnh, không thối khi để lâu. Cây chín đứng chờ người chơi về hái.
- **Lớn theo thời gian chơi (đồng hồ chơi, 18.4):** cây chỉ lớn khi game đang chạy, ở bất kỳ map nào. **Tắt app hoặc đưa app xuống nền thì không tính**; mở menu toàn màn hình (game tạm dừng, 4.8) cũng không tính. Thời gian lớn từng loại điền theo quy trình A, mục tiêu khoảng bằng một chuyến giao.
- **Một hạt cho một lần thu**, sản lượng cố định theo loại. Thu hoạch không trả lại hạt.
- **Nguồn hạt và nông phẩm:**
  - Hạt cơ bản mua ở Chợ; giống đặc biệt (ớt, chanh, nho) tìm ngoài thành (rương, thưởng đơn — 7.6, 8.6.1).
  - Chợ **có bán nông phẩm cơ bản nhưng giá cao** hơn tự trồng. Nông phẩm quan trọng và đặc biệt **không bán**.
- **Ô đất:** bắt đầu **6 ô** khi mở farm sau D06; mở thêm bằng vàng theo bậc (Action vào ô khóa). Loại cây mở theo level (Balance v2 `FARM_02`).
- **Thao tác từng ô:** đi tới ô → bấm Action (gieo / tưới / thu hoạch theo trạng thái ô) → đi sang ô khác → bấm Action. Không có thao tác tự động chạy qua nhiều ô. Gieo, tưới, thu hoạch thuộc nhóm tương tác Khóa (3.6), animation theo 3.8.1.
- **Báo cây chín:** **không** hiện trên minimap. Ô có cây chín phát **hiệu ứng lấp lánh bay lên** để nhìn là biết.

**Trạng thái một ô:** Trống → Đã gieo, chưa tưới (giọt nước) → Đang lớn → Chín (lấp lánh) → thu hoạch → Trống.

**Người chơi biết bao lâu nữa cây chín (K):**
- Cây có **4 giai đoạn hình ảnh**: mầm → cây non → ra hoa → chín. Nhìn ruộng từ xa là biết.
- Đứng trong vùng tương tác của một ô đang lớn: phía trên ô hiện **bong bóng** gồm vòng tiến độ và thời gian còn lại (vd. "3:20"). Ô chưa tưới: bong bóng là icon giọt nước.
- Ở xa farm: xem trong **bản đồ lớn** (chạm khu farm: "Có X ô đã chín · ô tiếp theo chín sau 2:10"). Không hiện trên minimap. Làm cùng UI bản đồ lớn (4.8, việc UI làm sau).

**Số:** Balance v2 `FARM_02` (thời gian lớn ≈ một chuyến giao, sản lượng, giá, bậc ô). Farm cho 0 XP (C10). Bố trí ô theo Town Spec.

## 9.2 Chăn nuôi (cập nhật C7)

**Core loop — "Cho ăn trước khi đi, về thì thu" (K):** trong thành cho ăn (Action, 1 cỏ khô) → đi giao (thú làm theo đồng hồ chơi) → về thu sản phẩm → cho ăn lại.

- Cho ăn 1 lần mỗi lượt; chưa cho ăn thì không ra sản phẩm, trên đầu có icon bó cỏ. Thú không đói chết, không bệnh.
- **Thú ở lại vĩnh viễn (C7)**: không có N lượt, không Thịt chung, không kho thú.
- **Nguồn thú:** gà mua ở Chợ (Lv6); bò và cừu **cứu** từ chuồng nhốt cố định ngoài map (Rừng, Đồi Đá; Map Spec), một lần mỗi chuồng. Mở chốt (tương tác Khóa), vuốt đầu; thú tự chạy về farm, không hộ tống.
- **Sức chứa:** chuồng có `pen_capacity_start` chỗ, mở rộng bằng vàng (Action vào chuồng). Chuồng đầy thì chuồng nhốt ngoài map vẫn mở được nhưng Action hiện "Chuồng đầy" và thú **đứng chờ ở chuồng nhốt**, không mất; nâng chuồng rồi quay lại cứu. Lý do: không bao giờ mất thú, không cần kho.
- Hiển thị như farm: có sản phẩm thì lấp lánh; đứng gần hiện bong bóng thời gian; ở xa xem bản đồ lớn. Chăn nuôi cho 0 XP (C10).
- Mở chăn nuôi: Lv6 (World v2 4.1). Số: Balance v2 `LIVESTOCK_02`.

**Lý do bỏ vòng "thú rời đi":** vòng đó chỉ để buộc cứu lại, gây cảm giác mất mát và kéo theo kho thú; chuồng nhốt cố định biến mỗi lần cứu thành phần thưởng khám phá có tác dụng lâu dài.

### 9.2.1 Animation cho sản phẩm

- Gà nhún/xù lông/bật nhẹ, trứng nảy bên cạnh.
- Bò lắc người/vẫy tai, chai sữa bật cạnh thân.
- Cừu rung/giũ, lông phồng rồi bung thành cuộn len, còn lớp lông ngắn.

# 10. CRAFT SYSTEM

## 10.1 Luật chung (A)

- Công thức → đủ nguyên liệu trong ba lô → đúng trạm → Action → animation `craft_action_duration` → sản phẩm vào ba lô. **Tức thì sau animation**, không hàng đợi, không đồng hồ chờ.
- Trạm là đối tượng nhóm "Mở UI" (3.6): chỉ ở trong thành. UI hiện mọi công thức đã mở; công thức thiếu nguyên liệu hiện mờ kèm số còn thiếu; chạm "Làm" (giữ để làm nhiều cái liền).
- **Commit:** nguyên liệu trừ khi animation hoàn tất; đóng UI hoặc di chuyển trước đó thì không trừ, không tạo. Trong thành không có quái nên không có ngắt do trúng đòn.
- **Lý do:** sản xuất đã có thời gian chờ ở farm và chuồng; thêm thời gian ở trạm chỉ kéo dài thao tác mà không thêm quyết định.

## 10.2 Trạm

| Trạm | Mở | Làm gì |
|---|---|---|
| Bếp | Lv6 | Món giao đơn, Bom quả |
| Xưởng (thợ rèn kiêm may) | Giao HIL_03 | Trang bị đồng/sắt, áo len |

## 10.3 Bếp

Công thức và số lượng: Balance v2 `CRAFT_02` 17.1.

- **Món giao đơn:** Bánh mì (lúa mì), Bánh cà rốt (cà rốt + trứng), Salad vườn (cà chua + bơ), Súp bí ngô (bí ngô + sữa), Phô mai (sữa).
- **Bom quả:** 3 quả cùng loại + 1 trứng → 1 Bom. Có Bom cà chua, Bom bơ, Bom nho (5.1.5). Bom ném như quả lớn (hai tay), gắn vào slot quả, cùng luật chọn mục tiêu/queue; khi chạm quái hoặc đất thì nổ tại điểm chạm, áp hiệu ứng của quả cho mọi quái hợp lệ trong `bomb_radius` (tối đa `bomb_max_targets`), không xuyên tường. Bom bơ tạo vùng nhầy bán kính `bomb_radius` theo luật vùng 5.5.
- **Vì sao trứng là nguyên liệu chung của Bom:** gà là thú đầu tiên mua được (Lv6), nên Bom mở cùng chăn nuôi; mỗi Bom cần một trứng → số Bom bị giới hạn bởi chuồng gà, một nâng cấp bằng vàng → nối combat với sản xuất bằng đúng một luật. Ý tưởng gốc: Master 10 bản cũ ("trứng gà + cà chua → đạn gây Fear một nhóm").

## 10.4 Xưởng

- 8 món trang bị (8.4). Mỗi món: quặng/len + vàng. Làm món mới thay món cùng slot nếu người chơi chọn mặc; món cũ giữ trong ba lô, bán được.
- Bậc sắt cần Lv10 để mặc (Chợ/Xưởng vẫn hiện, báo yêu cầu level — luật K Master 11 gốc).

# 11. ECONOMY

**Tiền tệ (K):** chỉ **Vàng**. Không tiền cao cấp; mô hình kiếm tiền chưa thiết kế.

**Nguồn vàng (K):** giao hàng là nguồn chính (đơn chính, đơn bảng, đơn sản xuất); bán đồ là nguồn phụ. Rương không cho vàng; quái không rơi vàng.

**Chỗ tiêu vàng:**

| Nhóm | Gồm |
|---|---|
| Đồ dùng lặp lại | Hạt giống, quả/nguyên liệu cơ bản giá cao, bình, cỏ khô, gà, vàng làm trang bị |
| Nâng cấp vĩnh viễn (trục sức mạnh chính) | Trần ba lô (8.5), ô đất (9.1), chuồng (9.2) |

**Chợ (C8):** một NPC, một UI hai tab (Nông sản: hạt, quả cơ bản, cỏ khô, gà · Vật phẩm: bình, nâng trần ba lô). Mua lại đồ người chơi bán. Hàng không khóa theo level; món có yêu cầu level để dùng/trồng/mặc. Không giới hạn số lượng mua. Mở ô đất, nâng chuồng: Action vào chính đối tượng (A).

**Nguyên tắc cân giá (K):** giá nâng cấp vĩnh viễn đo bằng **số đơn phải giao** ở giai đoạn đó. Số A ở Balance v2 mục 13–16 đã theo thước đo này (vd. bậc ba lô đầu < 1 đơn tier 2; bậc cuối ≈ 4 đơn tier 4).

**Kiểm dòng tiền (A):** vàng từ 37 đơn chính (lớp v3) = 5.810; tổng chi nâng cấp vĩnh viễn và trang bị = 6.260 → thiếu 450, khoảng 5 đơn bảng tier M4 (bản 26 đơn: 3.750, thiếu 2.510, khoảng 23 đơn bảng tier M4). **Việc mở:** giá nâng cấp cần tăng nếu muốn giữ vai trò đơn bảng, xem Balance 8. Số cũ: hoặc 40 đơn bảng tier M2 (`tests/test_balance.py` tính lại). Đây là lượng nội dung lặp lại có chủ đích cho post-game, không phải bắt buộc để xong chuỗi chính (đơn chính không đòi nâng cấp nào ngoài Bếp/Xưởng miễn phí).

---

# 12. ĐƠN HÀNG

**26/10/2026. Mọi map spec phải dùng flow này**, chỉ điền nội dung đơn, NPC, tọa độ, hàng, thưởng và sự kiện riêng. Các map áp dụng cùng quy tắc, không tự định nghĩa flow khác.

## 12.1 Thông tin chung — nguồn, level và số lượng
- Hai nguồn: NPC trong thành phố/trên map và bảng đơn lớn gần tòa thị chính.
- Người chơi giữ tối đa **5 đơn chưa hoàn tất**, tính chung mọi nguồn. Muốn nhận thêm phải hoàn thành hoặc hủy; hết hạn cũng giải phóng slot.
- Đủ slot thì báo “Hoàn thành hoặc hủy một đơn để nhận thêm.”
- Đơn mới xuất hiện theo level nhân vật; level yêu cầu của từng đơn phải được khai báo: đơn chính theo World mục 4–5 (Lv1 Đồng Cỏ, Lv5 Rừng và Đồi Đá, Lv10 Đầm Lầy, Lv15 Đỉnh Gió); đơn bảng theo level mở map của khách.
- Các bài onboarding có thể giới thiệu tuần tự; đó là số đơn được cung cấp, không phải đổi giới hạn 5 slot.
- Mỗi đơn giữ ID và NPC/bảng nguồn ban đầu để trả đúng “chỗ cũ”.

## 12.2 Nhận, chuẩn bị và hiển thị
- Xem thẻ món/số lượng, người nhận/vùng đến, phần thưởng và thời hạn nếu có → Nhận.
- Đơn có hàng sẵn: kiện tự bay vào ba lô; đơn sản xuất: nhận yêu cầu/công thức, tự chế tạo/nấu rồi đi giao.
- Danh sách đơn trên màn hình phản ánh tối đa 5 đơn đang nhận; bấm xem lại chi tiết và tiến độ hàng. Cách thu gọn/bố trí 5 thẻ cần duyệt trong Control để tránh che màn hình.
- Bản đồ **đánh dấu biểu tượng của mọi đơn đã nhận** tại điểm giao (quyết định M4); chọn một đơn làm nổi bật hướng tới điểm đó. Phân biệt các đơn theo màu: P. Không hiện biểu tượng cho khách chưa nhận đơn.
- Đủ sản phẩm thì báo Sẵn sàng giao; dùng sản phẩm cho việc khác phải cập nhật lại số lượng.
- Hai cách chuẩn bị hàng không thay thế hai nguồn nhận đơn. Chưa bắt buộc thêm bước đóng kiện tại thành.

## 12.3 Giao và thưởng
- Đến đúng NPC, có đủ hàng, bấm Action Giao hàng → hàng tới khách → câu cảm ơn ngắn → nhận thưởng tại chỗ → giải phóng slot.
- Không phải quay về nguồn để trả nhiệm vụ. Không tự giao chỉ vì chạm trigger. Đứng gần NPC không tự chọn dùng quả thay Action.
- Giao cần đứng yên trong thời gian Action (`DELIVERY_01.delivery_action_duration`) rồi mới commit; di chuyển/Dash/nhận hit trước commit thì hủy, không mất kiện/reward.
- Commit một lần: bỏ kiện, đánh dấu đơn đã giao, cộng thưởng, cập nhật cờ không gian của map, ghi save. Event bị gọi lại/load lại không nhân reward hay trạng thái map.
- NPC sai/đơn sai: phản hồi ngắn, không tiêu kiện.
- Nhiều đơn cùng khách: chọn đơn giao, không trừ nhầm hàng; thiếu hàng thì báo số lượng, chưa trừ giao một phần.
- Map cung cấp sự kiện như sửa cầu/mở farm, không thay flow chung.
- Thời gian Action/bán kính là tham số balance; không hardcode khác nhau tùy map.
- Bán kính tương tác giao hàng: `DELIVERY_01.delivery_interaction_radius` (A). Vùng tương tác sát điểm thao tác theo 3.6.

## 12.4 Hủy
- Bấm Hủy trong chi tiết, xác nhận một lần: gỡ đơn, trống slot, trả đúng NPC/bảng gốc.
- Thu hồi kiện được cấp sẵn của đơn hủy. Nguyên liệu/sản phẩm tự làm giữ nguyên.
- Nhận lại thì cấp đúng một kiện, không nhân đồ. Đơn đã giao không hủy.
- Luật cung cấp lại đơn sau hoàn tất cần cấu hình riêng về sau, không mặc định tất cả đều lặp.

## 12.5 Hết máu
- Hiện “Giao hàng thất bại”; hồi sinh tại điểm hồi sinh trong thành phố; máu và không phạt theo 3.7.2.
- **Giữ các đơn chưa giao và kiện để đi giao lại**; không trả nguồn, không giải phóng slot, không yêu cầu nhận lại/cấp thêm kiện. Thời hạn theo 12.6.
- Giữ kết quả/thưởng của đơn đã giao và trạng thái không gian đã lưu (cầu/rào).
- Không tự thêm luật mất vật phẩm thường ngoài kiện giao từ cập nhật này.

## 12.6 Đơn có giờ — biến tố Gấp (cập nhật C11)

- Chỉ đơn bảng mang biến tố **Gấp** có đồng hồ; đơn chính không có giờ.
- Đếm từ lúc nhận thành công, chạy theo **đồng hồ chơi** (18.4). Thời hạn: `ORDER_BOARD_01.rush_time_factor`.
- Hết giờ chưa giao: báo thất bại, đơn biến mất, trống slot, thẻ trở lại bảng nguồn; thu hồi kiện của đúng đơn đó.
- Hết máu/về thành không reset thời gian. Nhận lại là lần nhận mới. Save/load không cấp lại thời hạn.
- Mở menu toàn màn hình, chạy nền hoặc tắt app thì đồng hồ dừng.

## 12.7 Dữ liệu và kiểm chứng
Mỗi đơn khai báo: order_id; is_mandatory (đơn bắt buộc trong chuỗi chính hay tùy chọn); required_level; prerequisite_orders; unlocks_on_complete (tính năng mở khi giao xong, nếu có); source_type/source_id; recipient/map/interaction_point; goods_mode; item/quantity/recipe; reward; time_limit; lời nhận/giao; completion_events.
Runtime lưu trạng thái, thời hạn đã nhận và completion_committed để chống thưởng/kiện lặp. Hết máu là thất bại chuyến đi, không tự chuyển đơn thành hủy/hết hạn.
Kiểm chứng: nhận mọi nguồn tổng 5 slot; hủy/hết hạn đúng nguồn/đúng kiện; chết giữ đơn/kiện; đồng hồ không reset; giao tại khách nhận thưởng một lần; load không nhân hàng; bản đồ và thẻ đơn khớp.

## 12.8 Mô tả các đơn hàng — sáu đơn đầu (Đồng Cỏ v3, 29/11/2026)

Sáu đơn D01–D06 đều giao ở Đồng Cỏ, giới thiệu tuần tự từng đơn một. Nhịp: giới thiệu (D01, D02) → phát triển (D03, D04) → xoắn (D05) → tổng kết (D06). Thay cho bản năm đơn của v2, trong đó D01 giao trong thành và không có combat.

**Mục này là khung của sáu đơn:** nhận, kiện, khách, câu hỏi, thưởng, thay đổi map. **Nhịp encounter, tuyến, lời giải và cách sai/sửa nằm ở Map Spec Đồng Cỏ mục 10**; tọa độ ở mục 4–9 của file đó; số thưởng ở Balance `DELIVERY_01`. Vai trò NPC và món hàng giữ nhãn P. Mọi đơn nhận tại CITY_DISPATCH_01 và dùng flow 12.1–12.7.

| Đơn | Kiện P | Khách | Câu hỏi | Quái trên tuyến | Học được | Thay đổi map sau giao |
|---|---|---|---|---|---|---|
| D01 | Bộ dụng cụ làm vườn | N01 Người làm vườn | "Con Goblin chắn cổng, mình có gì trong tay?" | 1 Goblin | Ném cà chua tạo Fear; đọc ! | Mở khóa Dash; N01 mở lối về bờ suối |
| D02 | Bó cọc và dây làm bù nhìn | N02 Người canh đồng | "Một quả chỉ đuổi được một đứa. Đứa còn lại thì sao?" | Cặp Goblin | Dụ đòn, Dash ngang; Dash không xuyên quái | Bù nhìn dựng khắp Đồng Bắc; lối về mép Bắc |
| D03 | Hộp đinh và bản lề | N03 Chủ cối xay | "Thứ này không đuổi mình. Nó bắn. Qua lúc nào?" | 1 Ong, rồi 2 Ong bắn chéo | Đọc nhịp đạn | Cầu giữa được sửa, lưu vĩnh viễn |
| D04 | Cuộn dây và phụ kiện sửa rào | N04 Người sửa rào | "Đường bị rào. Ai phá được rào?" | 1 Lợn Lòi | Dẫn cú lao vào rào yếu | Rào vỡ giữ vỡ; N04 mở hai cổng sân |
| D05 | Bao cám | N05 Người trông chuồng | "Hai chuồng, hai con lợn lòi, hai cái rào. Cái nào dẫn tới khách?" | 1 Lợn Lòi + 1 Ong (thêm 1 Lợn Lòi nếu chọn nhầm) | Chọn đúng mục tiêu dưới sức ép | Rào vỡ giữ vỡ; lối về mép Đông |
| D06 | Gói đồ ăn | N06 Bác trồng cà chua | Không có câu hỏi mới: ba đoạn quen, tự lên kế hoạch | 2 Goblin, 1 Lợn Lòi, 2 Ong | Tự chọn tiêu quả ở đâu | **Mở farm 6 ô, tặng hạt (K)**; đạt Lv5; hai cửa Rừng và Đồi Đá mở |

**Luật riêng của chuỗi này:**
- **D01 cấp 3 cà chua ngay khi nhận đơn**, cùng lúc với kiện. Cấp một lần; hủy rồi nhận lại không cấp thêm. Lý do: cú ném đầu tiên phải tới trong khoảng hai phút đầu.
- **Dash mở khi giao xong D01 (K, 3.4).** D01 vì thế phải làm được không cần Dash; lượt về của D01 là chỗ thử Dash an toàn.
- **Mọi đơn có lời giải không tốn quả** (7.2). Quả thưởng D02–D05 là để người chơi có lựa chọn, không phải điều kiện qua bài.
- Trước mỗi nhịp có một chỗ đứng nhìn ngoài tầm phát hiện; không có đòn lúc vừa load.
- Số quái trên tuyến bắt buộc tăng dần: 1 / 2 / 3 / 1 / 3 / 5. Hai đơn đầu giữ ở 1–2 con vì Goblin nhanh hơn player kể cả khi spam Dash (6.4) và player mới có 3 tim.
- Quái không bị xóa hay reset khi giao xong. Thay đổi map sau giao là thay đổi môi trường (cổng, cầu, rào, bù nhìn, ruộng), lưu vĩnh viễn.
- D06 mở **6 ô** farm (9.1), bố trí theo Town Spec; số hạt thưởng đủ trồng hết số ô (`seed_cost_first_plant`). Về thành giới thiệu farm bằng joystick và Action; không cần chờ cây mọc để kết thúc đơn. Thưởng D06 không mở Portal.
- **Chuyện nền D05 (anh chốt 01/12/2026):** hai chuồng là chuồng trống bị Lợn Lòi hoang chiếm; Lợn Lòi không phải thú nuôi của N05 (6.11). Bao cám là cho đàn gia súc sắp về. Không đổi bài.

## 12.9 Chuỗi đơn chính sau D06

FOR_01–05, HIL_01–05, SWA_01–05, PEA_01–05: khung (khách, kiện, câu hỏi, thưởng) ở `03_World_v2.md` mục 5; bài toán, tuyến và lời giải ở Map Spec từng map. Mọi đơn chính nhận ở CITY_DISPATCH_01, dùng flow 12.1–12.7.

## 12.10 Đơn bảng và đơn sản xuất (N3)

**Đơn bảng (A):**
- Bảng đơn lớn gần tòa thị chính luôn hiện `board_visible_cards` thẻ. Nhận một thẻ thì thẻ mới hiện ngay (`board_refill_delay`).
- Mỗi thẻ rút từ **mẫu** của các map đã mở: khách là NPC đã có trên map (danh sách "khách đơn bảng" trong Map Spec), kiện có sẵn hoặc hàng sản xuất. Tuyến dẫn của đơn bảng là tuyến tới khách đó đã khai báo trong Map Spec.
- Thưởng: `board_gold_ratio`, `board_xp_ratio` × đơn chính cùng tier.
- Không có hai thẻ cùng khách cùng lúc.
- **Buộc qua một đoạn quen (K, 29/11/2026):** trong lúc player mang đơn bảng gửi một khách, cổng sân do chính khách đó mở sau đơn chính sẽ đóng; giao hoặc hủy đơn thì mở lại. Cầu đã sửa, rào đã vỡ và cổng của khách khác giữ nguyên. Map Spec khai báo cổng nào đóng và nhóm quái nào chắc chắn gặp trên tuyến dẫn; thời hạn Gấp tính theo tuyến đó. Cổng không đóng khi player đang đứng trong sân. Lý do: vòng kiếm vàng dựa vào đơn bảng, nếu lối tắt né hết quái thì Gấp và Dễ vỡ không có sức nặng. Đã khai báo cho cả năm map (30/11/2026): Đồng Cỏ mục 10.2; Rừng, Đồi Đá, Đầm Lầy, Đỉnh Gió mục 11. Khách không có cổng thì tuyến dẫn phải qua ít nhất một nhóm quái đã học (tiều phu, quản kho, thợ đèn, người giữ hải đăng). Khách không có cổng và không có quái trên tuyến thì không vào pool đơn bảng (người gác cống Đầm Lầy).

**Đơn sản xuất (A):** đơn (chính hoặc bảng) có `goods_mode = production`: khách đặt món nấu, sản phẩm chăn nuôi, nông phẩm hoặc trang bị. Người chơi tự làm rồi giao. Thưởng cộng `production_bonus` để giao luôn lời hơn bán.

**Hai biến tố (A, tối đa một mỗi thẻ, xác suất `modifier_chance`):**

| Biến tố | Luật | Vì sao vui |
|---|---|---|
| **Gấp** | Có giờ (12.6), thưởng +`rush_gold_bonus` | Ép chọn tuyến tắt, dám đi qua encounter thay vì vòng |
| **Dễ vỡ** | Mỗi lần player nhận sát thương khi đang mang kiện, thưởng −`fragile_penalty_per_hit`, sàn `fragile_min_reward`; không làm hỏng đơn | Ép né sạch, đổi cách chơi một tuyến quen; không bao giờ mất trắng |

Biểu tượng biến tố hiện trên thẻ đơn và icon đơn HUD (đồng hồ / ly thủy tinh).

**Lý do:** bản gốc không có nội dung sau D05. Đơn bảng dùng lại khách và tuyến đã dựng (chi phí sản xuất thấp), hai biến tố tạo khác biệt mà không thêm thao tác.

## 12.11 Nội dung còn cần hoàn thiện

Lời nhận, nhắc thiếu hàng, giao thành công, hủy, thất bại của từng đơn cần duyệt; không tự viết lời thoại production.


## 12.12 Mạng đường, Boss và kiện có tính chất (A, 30/11/2026; mẫu ở Map Rừng)

Ba luật này anh chốt ngày 30/11. Đã áp cho cả bốn map sau (mục 6.1–6.3 và các mục Boss, mini Boss, kiện của từng Map Spec); Đồng Cỏ không áp. Anh duyệt mẫu Rừng rồi giao em tự quyết ba map còn lại; chỗ tự quyết ghi ở mục cuối từng Map Spec và Changelog 3.9.

- **Mạng đường, mở ở giữa và khóa ở nút:** từ đơn thứ hai của mỗi map, mỗi khách có ít nhất hai lối tới, mỗi lối qua nút canh của loài khác nhau; luôn có một lối không tốn quả; không có lối trống. Đơn đầu của map và bài dạy combo được giữ một nút bắt buộc.
- **Boss:** con đầu đàn của loài quái mới, canh đơn cuối của map. Không có máu, không bị giết. Có ba khóa, mỗi khóa mở bằng combo đúng lúc; mở đủ thì nó nhường đường và thành cảnh nền. Sân Boss có cây của đúng các quả cần dùng và mọc lại theo `INTERACT_01.boss_arena_regrow`, nên luật "đơn nào cũng có lời giải không tiêu đồ" không áp cho đơn Boss. Mini Boss có một khóa, canh rương hoặc thú cứu được, luôn tùy chọn.
- **Kiện có tính chất:** một kiện có thể mang đúng một hoặc hai tính chất, hiện bằng icon cạnh kiện trên HUD. Tính chất đầu tiên là **có mùi**: quái có mũi phát hiện xa gấp `PARCEL_01.smell_detection_factor`. **Nặng** (Đồi Đá 9.6): không Dash, tốc độ còn `PARCEL_01.heavy_speed_factor`. **Sợ ướt** (Đầm Lầy 9.8): không vào được lội nông. **Phát sáng** (Đỉnh Gió 9.7): vòng đèn của Lính rộng gấp `PARCEL_01.glow_detection_factor` và bóng đèn không che người mang.
- **Lội nông (địa hình mới, Đầm Lầy 3):** nước tới mắt cá, đi được, không Dash, tốc độ còn `INTERACT_01.ford_speed_factor`. Có ở Đầm Lầy và Ao Tuyết của Đỉnh Gió.
- **Đèn lồng của Lính tắt khi bị Ướt** (Đỉnh Gió 9.7): vòng nhìn co còn `GUARD_PEAK_01.dark_detection_radius` trong `lantern_out_duration`. Đây là việc của dưa hấu ở map cuối.
- **Lính tuần và bảng lối:** bảng "quái gặp" của Map Spec tính từ anchor; với Lính, lối lén qua khe giữa các vòng đèn được ghi "—" và vẫn tính là có nút canh.
- **Đi từ quả ra quái:** mỗi mánh của Boss, mini Boss và quái mới phải làm một quả đã có trở nên cần thiết hoặc vô dụng; không thêm quái mà không quả nào trả lời được.

---

# 13. CAMERA SYSTEM

**Viết lại 28/10/2026 từ bản đã playtest.** Thuật toán chi tiết (công thức, thứ tự cập nhật, mã giả, 43 check): `../Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md` — Claude Code làm theo tài liệu đó. **Con số trong tài liệu đó là giá trị lúc playtest; nguồn số chính thức là Balance `CAMERA_01`.** Không hardcode tham số camera (16.4).

## 13.1 Chế độ

- Bản phát hành chỉ có **"Sau lưng" (BACK)**: camera đứng sau lưng nhân vật, tự quay chậm có tăng/giảm tốc, giới hạn tốc độ quay (kiểu dây kéo của Super Mario 64). FOV không đổi trong lúc chơi.
- TOP, CHASE và Tự động là **công cụ dev**, tắt bằng cờ build, không hiện cho người chơi.

## 13.2 Mục tiêu bắt buộc

- Luôn thấy nhân vật; camera không nằm trong tường, không dán sát tường.
- Quay êm, không giật, không gây nhức đầu; không có cú quay nhanh mà người chơi không tự lái (góc lớn thì cắt cảnh thay vì quay nhanh).
- Nhân vật đứng yên thì camera đứng yên. Chạy về phía camera thì camera không quay vòng.
- **Khi camera quay, hướng joystick giữ nguyên:** nhân vật chạy thẳng, không bị lái theo cú quay của camera.

## 13.3 Hành vi

- **Bốn trạng thái quay:** Đứng (đứng yên, chạy về phía camera, hoặc đang nhìn ra sau); Dây kéo (chạy ngang thì kéo camera quay nhẹ); Quay về sau lưng (giữ một hướng chạy đủ lâu); Đích 180° (sau khi chạm nút 180° với góc nhỏ). Mọi cú quay tự động dùng chung một bộ điều khiển có giới hạn tốc độ và gia tốc.
- **Khung hướng của joystick:** khi đang giữ joystick, khung hướng đứng yên. Chỉ lấy khung mới theo camera khi có ý định mới: thả joystick đủ lâu, hoặc đẩy mạnh sang hướng lệch hẳn. Khung phải đổi **trước** khi nhân vật di chuyển trong cùng tick, để Dash bấm đúng frame đổi hướng không bị lệch.
- **Sau Dash và sau khi thả nút 180°:** camera chờ một khoảng trước khi tự quay về sau lưng.
- **Độ cao:** bám theo sàn nhân vật đứng lần cuối, không nhún theo cú rơi nhỏ; rơi sâu hoặc nhân vật sắp ra mép trên/dưới màn hình thì bám nhanh hơn.
- **Nhìn trước và lệch mục tiêu:** chạy theo hướng camera thì điểm bám dời lên trước; có mục tiêu ném thì điểm bám lệch về phía mục tiêu.

## 13.4 Nút 180°

- **Chạm:** camera về sau lưng nhân vật — lệch lớn thì cắt cảnh, lệch nhỏ thì quay êm.
- **Giữ:** nhìn ra sau (cắt cảnh); thả thì nhìn lại phía trước. Trong lúc nhìn ra sau, joystick vẫn lái như khi nhìn về trước (như gương); đầu/vai nhân vật quay theo clip 3.8, không quay ngược toàn thân.
- Vị trí nút: 4.8.

## 13.5 Va chạm

- Camera là một quả cầu, không phải tia. Tường kéo camera vào ngay rồi giãn ra từ từ sau một khoảng chờ; tán cây và **vật mảnh** (cột đèn, biển báo…) kéo vào từ từ và không kéo ngắn hơn tay đòn tối thiểu, để hình không giật.
- Tay đòn quá ngắn vì tường sau lưng thì camera nâng góc cúi, có giới hạn tốc độ nâng.
- Luật gắn layer va chạm cho mọi map: 7.1.

## 13.6 Hiệu ứng và chuyển cảnh

- Giật nhẹ theo hướng Dash; rung khi trúng đòn, **rung theo trục của camera** (không theo trục thế giới) để đọc được ở mọi hướng nhìn.
- Mọi lần dịch chuyển (Portal, dịch chuyển thành → trạm, hồi sinh, chuyển map): cắt cảnh về sau lưng nhân vật ở chỗ mới, không nội suy qua cú cắt.

## 13.7 Cài đặt cho người chơi

- Nút Cài đặt dạng **biểu tượng bánh răng**.
- Người chơi chỉ chỉnh được các thông số quan trọng (đánh dấu "Người chơi chỉnh" trong Balance `CAMERA_01`): khoảng cách, góc cúi, FOV, tốc độ quay tối đa, độ trễ quay về sau lưng. Có nút "Đặt lại" về mặc định. Các tham số khác giữ giá trị mặc định, chỉ dev chỉnh.
- Mở cài đặt thì game tạm dừng (4.8), camera vẫn cập nhật để thấy thay đổi ngay.

## 13.8 Nghiệm thu

- Camera chỉ đạt khi qua đủ bộ check trong tài liệu chi tiết (mục 11). Các check gắn với map cũ (cửa thân cây, cây thông trong town cũ) phải viết lại trên map hiện hành: thay "cửa thân cây" bằng check cắt cảnh khi dịch chuyển (13.6).
- **Giới hạn được chấp nhận, nhưng hình không được giật:** cột đèn kéo tay đòn (xử lý bằng luật vật mảnh 13.5); đổi phím giữa cú quay làm camera trôi thêm vài độ; giữ một hướng và chạm hướng vuông góc liên tục thì nhân vật chạy vòng. Ba trường hợp này phải qua các check chống giật: tốc độ quay không vượt giới hạn, không có bước nhảy vị trí camera lớn trong một frame.
- **Phải sửa khi code:** rung theo trục camera (13.6); vào lại chế độ BACK thì đặt lại toàn bộ trạng thái chờ/đồng hồ hướng (chỉ ảnh hưởng công cụ dev, ưu tiên thấp); đưa mọi hằng số còn trong code ra config.

---

# 14. ART DIRECTION

**Mục lớn độc lập, chứa cả định hướng hình ảnh và quy chuẩn kỹ thuật 3D.**

## 14.1 Phong cách

Low poly cel shading, fantasy thân thiện; hình khối gọn, silhouette và màu rõ trên mobile. **Hiện không có chu kỳ ngày đêm** (28/10/2026). Nếu sau này thêm, chỉ ở mức đổi ánh sáng (không ảnh hưởng gameplay) và phải giữ đọc rõ màu nông phẩm, dấu báo đòn và hiệu ứng; dùng đồng hồ chơi (18.4). Quy định màu sắc, nhân vật, môi trường, props, vật liệu, ánh sáng và animation sẽ đặc tả trong mục này.

**Art theo map (A, 30/11/2026):** mỗi map có một vibe, bảng màu và một thời điểm trong ngày cố định, đặc tả cho họa sĩ trong Map Spec (Đồng Cỏ 14.1, bốn map sau 11.1) và đặt cạnh nhau ở World 3.1. Thời điểm cố định theo map không phải chu kỳ ngày đêm. Màu hiệu ứng trạng thái giống nhau ở mọi map.

Hiệu ứng nông phẩm là bữa tiệc màu sắc nhưng phải đọc được hành động quái và đường đi. Mô tả hình ảnh từng quả/combo và vòng đời dấu vết nằm trong Combat System → Visual Effects, không định nghĩa lại ở đây.

Bố cục/kích thước thị trấn theo Town Spec; không tự coi một biến thể ảnh concept là thiết kế cuối.

## 14.2 Quy chuẩn 3D và hiệu năng

- Ngân sách tam giác theo loại model/scene, texture/kích thước/nén, vật liệu, rig và animation: cần duyệt cụ thể.
- Quy tắc LOD, collision, light/shadow, hiệu ứng trong suốt, pooling và import cần được xác định phù hợp Godot/mobile.
- Mục tiêu 60 FPS trên thiết bị phù hợp, fallback 30 FPS trên thiết bị yếu; đây là mục tiêu cần đo, không phải kết quả đã đạt.
- Town Spec có các budget tham chiếu; cần kiểm chứng trên scene/thiết bị thật trước khi đưa thành giới hạn cuối.
- Quy trình AI/Blender/Godot nằm trong Others; thông số và tiêu chuẩn asset nằm tại đây.

---

# 15. AUDIO

Nhóm âm thanh hiện có, chi tiết cần thiết kế tiếp:
- footsteps;
- Dash whoosh;
- Throw whoosh;
- Tomato impact;
- Goblin attack;
- Goblin hit/fear;
- pickup;
- delivery;
- coin;
- UI click;
- ambient city;
- music loop.
- v2 thêm: Sói hú/cắn, Tê Giác cào đá/húc/nhai quả, Ếch ộp/đáp, Lính gác tù và/đèn lồng, bom nổ, cống quay, hải đăng sáng; mỗi map một ambient và một music loop.


Quy tắc nhạc nền, âm thanh môi trường, hành động, quái, UI và ưu tiên khi chồng âm sẽ thiết kế tại đây. Công cụ/quy trình sản xuất nằm trong Others.

---

# 16. OTHERS

## 16.1 Quy trình sản xuất 3D

```text
ChatGPT
→ concept / character / environment / prop sheet
→ AI 3D generation hoặc artist model
→ Blender
→ cleanup / retopology / UV / material / rig
→ Godot
→ scene / collision / animation
```

Claude Code:
- Godot code;
- architecture;
- gameplay;
- UI;
- data;
- tooling;
- Blender Python automation khi cần;
- import/integration;
- optimization;
- debugging.

## 16.2 Quy trình âm thanh

SFX có thể generate bằng ElevenLabs Sound Effects hoặc nguồn asset phù hợp; sau đó trim/normalize và tích hợp trong Godot.

Music có thể dùng music generation/composer + DAW để loop/master.

Claude Code chịu trách nhiệm integration, không phải final audio composition.

## 16.3 Kỹ thuật triển khai

Engine: **Godot 4.x**

Platform:
- iOS
- Android

Code:
- class/file names bằng English;
- game UI/text bằng Vietnamese;
- data-driven missions/enemies/items;
- mọi tham số gameplay đọc từ file config sinh theo key của Balance Master; không hardcode, trừ ngoại lệ performance/độ phức tạp đã ghi và được duyệt (Balance v2 mục 0);
- reusable systems;
- không tạo một script khổng lồ;
- gameplay không hard-code UI;
- placeholder phải được registry.

Mobile target: mục tiêu FPS theo 14.2. Thêm cho code:
- hạn chế transparent particles;
- hạn chế realtime lights/shadows;
- collision đơn giản;
- pooling cho effect lặp.

## 16.4 Quy tắc làm việc với Claude Code

Claude là:
- Lead Gameplay Programmer;
- Technical Director;
- Pipeline/Automation Assistant.

Mỗi feature:

```text
READ DESIGN
↓
PLAN
↓
IDENTIFY FILES
↓
FILL TBD → "A" WITH ADVISOR (Balance v2 mục 0; ghi lý do vào changelog)
↓
IMPLEMENT (tham số qua config, không hardcode)
↓
RUN / TEST
↓
FIX
↓
DOCUMENT
```

Không tự ý:
- đổi core gameplay;
- đổi control scheme;
- đổi art direction;
- mở rộng scope.

Nếu requirement mơ hồ, hỏi trước.

**Nguyên tắc tham số và config (bắt buộc):**
- **Mọi tham số của toàn game phải nằm trong Balance Master** — không có con số gameplay nào chỉ tồn tại trong code, scene hay Map Spec mà không có key tương ứng ở Balance (riêng tọa độ/kích thước không gian map nằm ở Map Spec, cũng phải đưa ra data).
- Khi code, toàn bộ tham số được xuất ra **file config** (data-driven), đọc lúc chạy, để chỉnh balance nhanh mà không sửa code. Tên key trong config trùng tên key trong Balance.
- **Không được hardcode tham số.** Ngoại lệ duy nhất: đưa ra config gây đánh đổi đáng kể về performance hoặc độ phức tạp. Khi đó phải ghi rõ key, lý do và vị trí hardcode trong changelog Balance, và người dùng duyệt.

## 16.5 Checklist kiểm chứng theo tính năng đã duyệt

- [ ] Movement/joystick và camera đọc được.
- [ ] Dash đúng quãng/thời gian/cooldown thử, không xuyên thân quái.
- [ ] Action tương tác riêng; nút quả dùng trực tiếp và tự vào tầm theo spec đã duyệt.
- [ ] Không tự đi qua vật cản/vùng cấm hoặc giữ lệnh vô hạn.
- [ ] Nông phẩm đúng tác dụng, bơ đúng nhầy dưới chân, bí ngô đẩy kèm té.
- [ ] Combo đúng thành phần, quái anti có phản hồi đúng; chưa có data không tự bịa.
- [ ] Quả lớn khi bay, bung màu và dấu vết sau trúng theo concept.
- [ ] Trạng thái kết thúc xóa đúng lớp VFX, không xóa lớp của trạng thái còn hiệu lực.
- [ ] Sleep được đồng bọn đánh thức theo spec, không lẫn với Stun.
- [ ] Delivery/reward, respawn tại điểm chung trong thành và portal theo điều kiện đã duyệt.
- [ ] Năm đơn và mở farm được kiểm tra khi thuộc phạm vi build; không nhân đôi thưởng.
- [ ] Save/load và pooling không để sót trạng thái/dấu vết.


## 16.6 Tiêu chuẩn sheet thiết kế đơn hàng và map

Mỗi đơn sau khi được duyệt phải có một sheet gồm:

1. Đúng scene, điểm spawn, điểm nhận/giao và tuyến về.
2. Bố cục greybox với kích thước thực, khu đứng quan sát, lối tránh và ranh giới collision.
3. Quái nào, điểm spawn, hướng nhìn, tuyến tuần, khoảng phát hiện, điều kiện chốt đòn.
4. Chu kỳ vật cản, điều kiện trigger, trạng thái ban đầu và trạng thái được lưu.
5. Bộ đồ có thể sử dụng và ít nhất một lời giải kiểm chứng được.
6. Cửa sổ thao tác có biên cho touch input; không chỉ mô tả “ném đúng lúc”.
7. Trường hợp quả bị tường hoặc quái khác chặn, hết đồ, trúng đòn, bị ngắt tương tác, quay đầu, load lại và chết.
8. Trạng thái sau khi giao và cách trở về.
9. Feedback cần thiết để hiểu bài toán.
10. Checklist đạt, đo trên joystick mobile thật.

Con số Claude Code điền theo quy trình A chỉ dùng cho build playtest, không trở thành luật chính thức cho tới khi người dùng chốt B/K. Các tọa độ, hệ thống và greybox từng đơn vẫn cần được duyệt theo nhãn K/B/P/TBD trước triển khai.

## 16.7 Kiểm chứng Dash

1. Vừa giữ joystick vừa Dash không mất input.
2. Thả joystick rồi Dash đúng hướng di chuyển cuối.
3. Ném vào quái sau lưng không đổi hướng Dash.
4. Dash trên mặt phẳng đúng `dash_distance`/`dash_duration`; cooldown tính từ đầu, không từ cuối.
5. Hit trong cửa sổ `dash_damage_protection` không mất máu; hit trong phần còn lại xử lý bình thường.
6. Dash vào tường không xuyên, không kẹt; cooldown không reset.
7. Dash thẳng vào thân quái bị chặn cả trong cửa sổ bảo vệ; không xuyên, không đẩy quái và không sửa chồng lấn sang phía sau quái.
8. Đạn chạm khi được bảo vệ bị hủy và không gây damage.
9. Kết thúc tiếp tục chạy hoặc dừng đúng joystick, không có recovery thừa.
10. Ném/Tương tác bị bỏ qua trong Dash không tiêu đồ và không chạy trễ.
11. Input Dash và Ném cùng nhịp ưu tiên Dash.
12. Dụ lợn lòi rồi Dash ngang mở được rào với biên thao tác phù hợp trên mobile.
13. Chọn đồ/hội thoại/chết không kích hoạt Dash.
14. Thử ở 30 và 60 FPS: khoảng cách, cửa sổ bảo vệ và cooldown giữ đúng thời gian.


---

# 17. CITY DESIGN NOTE

Gom chức năng thành phố. Tọa độ/kích thước theo Town Spec (không có trong thư mục; phụ thuộc mở).

## 17.1 Công viên magic — trang trí (C2)

Công viên giữ làm trang trí và landmark; không có ghế hồi máu, không có tượng. Hồi máu khi vào thành: 3.3.1.

## 17.2 Khu sản xuất

- Giếng: lấy xô tưới cây. Farm tại nhà: 9.1. Chuồng: 9.2.
- **Bếp** và **Xưởng** (10.2) đặt cạnh nhau gần farm: một chuyến về thành làm xong thu hoạch → nấu → rèn mà không chạy xa.
- **Chợ** (11) đặt trên đường từ cổng Nam vào bưu cục: người chơi đi ngang khi về.

## 17.3 Nhận đơn, trở về và kết nối

- Bưu cục: CITY_DISPATCH_01 (đơn chính), bảng đơn lớn gần tòa thị chính (đơn bảng), kệ có **kiện niêm phong** (World v2 6), **hộp thư** nhận thưởng vượt trần ba lô (8.5).
- Điểm hồi sinh/teleport về và điểm dịch chuyển ra trạm đặt cạnh nhau (3.7).
- Cổng Nam thị trấn ↔ cửa Bắc Đồng Cỏ là kết nối duy nhất từ thành ra ngoài; các map khác đi qua Đồng Cỏ hoặc trạm.

## 17.4 Quy tắc bổ sung ghi chú

Mỗi quyết định mới liên quan city ghi rõ chức năng, hành động người chơi, phản hồi, phụ thuộc system, trạng thái và phần tọa độ còn thiếu.

## 17.5 Danh sách NPC (01/12/2026)

Mọi NPC của game (37 khách đơn chính, ba NPC trong thành, lính gác cổng Bắc Đồi Đá) và ba loài vật nuôi gộp ở `09_NPC_Toan_Game_v1.md`: chức năng lấy từ các file design, cá tính và ngoại hình là đề xuất chờ duyệt. NPC mới phải thêm vào file đó.

---

# 18. SAVE SYSTEM

## 18.1 Nơi lưu (R7)

**Lưu offline trên máy** cho bản đầu. Single-player, một loại tiền, chưa có mô hình kiếm tiền nên không cần server; cloud save thêm sau không đổi luật gameplay.

## 18.2 Luật lưu (A)

| Nội dung | Luật |
|---|---|
| Thời điểm tự lưu | Sau commit giao, sau chuyển map, sau nhận/hủy đơn, sau craft/mua/bán, và mỗi 60 s đồng hồ chơi |
| Thoát app ngoài thành (R8) | Mở lại ở cửa vào của map đang đứng; giữ máu, đơn, kiện, đồ; quái về chỗ canh; cầu/rào/cổng giữ trạng thái |
| Đồng hồ đơn Gấp, farm, chuồng, cooldown bình (R6) | Đồng hồ chơi; dừng khi pause/chạy nền/tắt app |
| Cờ trạng thái map | Lưu theo bảng cờ của từng Map Spec; load đọc cờ trước khi bật collision/nav/marker |
| Chống nhân thưởng | `completion_committed`, commit một lần (12.3, 12.7) |
| Điểm tài nguyên | Lưu thời điểm lấy theo đồng hồ chơi (7.6) |

## 18.3 Nguyên tắc đã có ở các mục khác

Commit giao một lần và idempotent khi load (12.3, 12.7); save/load không cấp lại thời hạn đơn (12.6); pooling/load không để sót trạng thái và dấu vết VFX (5.2.4).

## 18.4 Đồng hồ chơi (28/10/2026, K)

- Game có **một đồng hồ chơi duy nhất**, chỉ chạy khi gameplay đang chạy. Dừng khi tắt app, khi app chạy nền và khi mở menu toàn màn hình (4.8).
- Đồng hồ lưu theo save, **không lấy giờ của máy**, nên chỉnh giờ điện thoại không ảnh hưởng.
- Dùng cho: thời gian lớn của cây (9.1), đồng hồ đơn có giờ (12.6). Bộ đếm mới về sau mặc định dùng đồng hồ này.
- Không có chu kỳ ngày đêm (14.1).

---

# 19. CƠ SỞ THAM KHẢO v2

Nguồn dùng làm cơ sở lập luận cho các quyết định mới. Không sao chép nội dung, nhân vật, màn chơi hay hình ảnh của game nào.

| Nguồn | Quyết định dựa vào | Mức chắc |
|---|---|---|
| Kishōtenketsu trong level design Nintendo — [Nintendo Life tóm tắt video GMTK](https://www.nintendolife.com/news/2015/03/video_nintendos_four_step_stage_design_is_why_you_love_super_mario_games_so_much) | Nhịp 5 đơn mỗi map (giới thiệu → phát triển → xoắn → tổng kết) | Đã biết |
| MDA — [Hunicke, LeBlanc, Zubek (PDF)](https://users.cs.northwestern.edu/~hunicke/MDA.pdf) | Thiết kế mỗi đơn từ "câu hỏi/cảm giác" ngược về luật | Đã biết |
| Raph Koster, *A Theory of Fun* — [O'Reilly](https://oreilly.com/library/view/theory-of-fun/9781449363208) | Một pattern mới mỗi map; mỗi quái mới một luật | Đã biết |
| BotW chemistry engine, GDC 2017 — [Engadget](https://www.engadget.com/2017/03/12/breath-of-the-wild-gdc-talk/) | Trạng thái chung (Ướt) + loài mang sẵn trạng thái (Ếch) thay vì kịch bản riêng | Đã biết nguyên lý; áp dụng là suy ra |
| Death Stranding — [Game Developer](https://www.gamedeveloper.com/design/a-design-discussion-on-death-stranding) | Lối tắt mở sau giao, đơn lặp trên tuyến quen | Suy ra |
| Untitled Goose Game — [Road to the IGF](https://www.gamedeveloper.com/game-platforms/road-to-the-igf-house-house-s-i-untitled-goose-game-i-) | Lén có phản hồi hài, vùng nhìn đọc được (Lính gác) | Suy ra |
| Overcooked — [Develop post-mortem](https://mcvuk.com/development-news/the-develop-post-mortem-overcooked/) | Áp lực thời gian chỉ ở nội dung lặp (biến tố Gấp) | Suy ra |
| Super Mario 64 camera/movement (đã có ở 3.8.4, 13) | Giữ nguyên | Đã biết |
