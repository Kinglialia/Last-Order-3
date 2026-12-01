# CHUYẾN HÀNG CUỐI CÙNG · MAP M2 RỪNG (MAP_FOREST_01)

**Map Spec v2, lớp v3 "mạng đường" · 30/11/2026 · Bản mẫu để anh duyệt cách làm trước khi áp cho ba map còn lại.** Nâng từ v1 (lưu ở `_archive/truoc_hoan_thien_2026-11-30/`) theo chuẩn Đồng Cỏ v3. Hướng anh chọn 29/11: **giữ lõi, mở rộng quanh nó**.

**Thay đổi so với v1:**

| # | v1 | v2 | Lý do |
|---|---|---|---|
| V1 | Khung 120 × 100 m | **160 × 100 m**, ba vùng: Bìa Rừng (mới, Đông), Rừng Sói (Bắc), Thung Suối (Nam) | Có chỗ cho khu tùy chọn và một đoạn vào map có điểm nhìn toàn cảnh |
| V2 | Cửa và trạm sát Sân Trạm | Cửa (160;44), trạm (150;40), **Gò Kiểm Lâm** (136;44) nhìn ba vùng; PATH_HUB 40 m | Giống Gò Quan Sát ở Đồng Cỏ: thấy trước thứ mình sẽ gặp |
| V3 | 11 quái, bật dần theo đơn | **25 quái, có mặt từ lần vào đầu**: 10 trên tuyến bắt buộc (1 / 2 / 2 / 1 / 4), 15 ở bốn khu tùy chọn | Bỏ pop-in theo đơn; vùng sau khóa bằng địa hình (mương, khe, rào, cổng) |
| V4 | Một nhánh phụ (Bãi Bò Lạc) | Thêm ba khu tùy chọn: Trại Trộm Gỗ (7 Goblin), Hang Sói Đôi (2 cặp Sói), Vườn Bơ Ong (3 Ong) | Thưởng cho người lệch tuyến; mỗi khu là một bài tự đặt bằng luật đã học |
| V5 | Đơn bảng đi lối tắt, không gặp quái | Đơn bảng buộc qua một đoạn quen (Master 12.10): khai báo cổng đóng và quái gặp ở mục 11 | Anh chốt 29/11 |

**Lớp v3 (30/11/2026, anh chốt trong ngày): map mẫu cho "mở ở giữa, khóa ở nút", 7 đơn, Boss, mini Boss, kiện có tính chất.**

| # | v2 | v3 | Lý do |
|---|---|---|---|
| M1 | Khung 160 × 100 m | **160 × 135 m**; vùng thứ tư Rừng Nam và Trảng Bạc Lưng ở dải Z 100–135. Cửa map không dời | Map lớn dần (Đồng Cỏ 19.200 m², Rừng 21.600 m²); nới về Nam để không đụng tọa độ đã kiểm |
| M2 | Mỗi khách một tuyến dẫn | **Mạng đường** (mục 6.1, 6.2): từ đơn thứ hai, mỗi khách có 2–3 lối, mỗi lối qua nút canh của loài khác nhau; luôn có một lối không tốn quả | Anh chốt: không để đường đơn độc, cảm giác open world |
| M3 | 25 quái, 15 ở khu tùy chọn | **28 quái, bốn loài**: 12 Sói, 7 Goblin, 3 Lợn Lòi, 6 Ong. 20 con là nút canh trên mạng đường, 3 con ở sân Boss, 5 con ở hai khu tùy chọn | Quái tăng dần 20 → 28; quái thêm vào nằm ở nút canh, không rải cho đủ số |
| M4 | 5 đơn | **7 đơn**: thêm FOR_06 (kiện có mùi) và FOR_07 (Boss Bạc Lưng). Cửa Nam mở sau FOR_07 thay vì FOR_05 | Số đơn tăng dần 6 → 7 |
| M5 | Bãi Bò Lạc có một lợn lòi thường | H_SB thành mini Boss **Lợn Nanh** canh chuồng Bò | Anh chốt: mini Boss canh rương hoặc thú cứu được |
| M6 | Trại Trộm Gỗ 7 Goblin, Hang Sói Đôi 2 cặp, Vườn Bơ Ong 3 ong | Trại 3 Goblin, Hang một cặp; Vườn Bơ Ong thành nút canh trên Vành Đông | Cùng lý do giảm trại ở Đồng Cỏ; ong chuyển thành nút canh |

**Lệch so với khung đã duyệt:** đơn kiện có mùi là đơn thứ 6 chứ không phải thứ 4. Lý do: "tuyến quen thành tuyến cấm" chỉ có nghĩa khi người chơi đã đi hết mạng đường; và nhờ vậy ID đơn cũ FOR_01–FOR_05 không phải đánh lại. World và Balance chưa cập nhật chuỗi đơn và XP; làm khi anh duyệt mẫu này.

**Không đổi:** tọa độ, module bụi và mọi số đã mô phỏng của năm đơn FOR_01–05 (mục 3.3, 7, 9). Mọi tuyến cũ giữ nguyên hình, chỉ dài thêm 40 m PATH_HUB ở đầu. **v2 không thêm luật mới; lớp v3 thêm đúng hai: kiện có mùi (9.6) và Boss ba khóa (9.7).**

## 1. Trạng thái và nguồn tham chiếu

- Luật: `00_README_Changelog.md` (ghi đè), `03_World_v2.md` mục 3 và 5.1 (khung bắt buộc), Master gốc cho control, ném, Dash, AI quay về và flow đơn 12.x. Số: `02_Balance_Master_v2.md`, dẫn bằng key. Spec này không đặt số gameplay mới; số còn thiếu nằm ở mục 14.
- Mọi tọa độ, kích thước và vị trí là **A** (đề xuất). Mục "Đã kiểm bằng số" là kết quả script Python mô phỏng 2D (bước 0,01 s, LOS tính bằng giao đoạn thẳng với khối chặn). Các mục "Cần greybox" chưa được kiểm.
- Mô hình AI Sói khi mất LOS dùng giả định ở 3.3. Giả định này cần Master v2 xác nhận (mục 14).

## 2. Vai trò, câu hỏi lớn, vòng chơi, mục tiêu học

**Câu hỏi lớn (World 5.1):** "Thoát một kẻ đuổi nhanh hơn mình thế nào?" Sói chạy 7,2 m/s, player 5,5 m/s (spam Dash cũng chỉ đạt trung bình 6,21). Map trả lời bằng hai công cụ bổ trợ nhau: **bụi rậm** kết thúc cuộc đuổi, **Bơ** mua khoảng cách để kịp tới bụi. Map dạy một động từ mới (Bơ, rồi C01), một quái mới (Sói) và một luật địa hình mới (bụi chặn tầm nhìn), đúng World W1 và W2.

**Vòng chơi:** nhận kiện ở CITY_DISPATCH_01 → dịch chuyển tới STATION_FOREST (hoặc đi qua Đồng Cỏ) → Sân Trạm → nhánh của đơn → đoạn Sói/Goblin/Lợn Lòi → giao → lối tắt hoặc Portal về thành.

**Nhịp năm đơn (Kishōtenketsu, World 9):**

| Đơn | Vai trò nhịp | Người chơi học | Vì sao vui |
|---|---|---|---|
| FOR_01 | Giới thiệu | Bị thấy thì chạy vòng ra sau bụi; dấu ? nghĩa là Sói đã mất dấu | Cảm giác "lừa được kẻ nhanh hơn mình" ngay lần đầu |
| FOR_02 | Phát triển | Bơ lúc bị bám gần; một quả Bơ làm chậm cả cặp vì con sau giẫm nhầy | Một quả xử lý hai con là khoảnh khắc "à ha" |
| FOR_03 | Phát triển | Chọn đúng công cụ cho mục đích: Bơ để chạy, cà chua để đứng làm việc (mở chuồng) | Cứu được con bò đầu tiên |
| FOR_04 | Xoắn | Cầu một chiều nên không né ngang được; Fear đẩy Goblin **lên đúng đường mình đi**; C01 giữ nó nằm tại chỗ | Thất bại của cà chua là một cảnh hài dễ đọc |
| FOR_05 | Tổng kết (W7) | Ba đoạn quen: Sói + bụi, Lợn Lòi + rào yếu, Goblin + cầu | "Tốt nghiệp" vùng, mở cửa Đầm Lầy |

## 3. Hệ tọa độ, khung map, mặt đất, luật địa hình mới

### 3.1 Khung và mặt đất

| Thành phần | Đặc tả |
|---|---|
| Khung | **X = 0..160 m; Z = 0..135 m** (v3; v2 là Z 0..100). Gốc (0;0) ở góc Tây Bắc; +X hướng Đông, +Z hướng Nam. Dải X 120–160 là vùng Bìa Rừng thêm ở v2; phần X 0–120 giữ nguyên v1 |
| Lý do đổi từ 100 × 90 | Map có năm encounter đuổi, mỗi encounter cần khoảng 35 m đường (≈ 2 × leash Sói 18 m), và cần một túi đất cô lập cho tiều phu (FOR_04). v2 nới thêm 40 m về phía Đông cho Bìa Rừng (World 2 đã cập nhật khung 140–160 × 100–120) |
| Đường thường | Rộng 6 m. Lối vòng quanh bụi rộng 3 m. Cầu rộng 3 m |
| Nền | Y = 0. Suối Y = −0,3; không đi, không Dash qua nước |
| Suối lớn SUOI_LON | Tim (0;81) → (22;81) → (50;80) → (70;80) → (78;86) → (80;100), rộng 4 m. Ở X 6–22 suối phình thành **Khe Cây Đổ** rộng 10 m (Z 78–88) |
| Mương Gỗ | X 2–22, Z 46–49: mương nước phía Bắc trại gỗ, không qua được tới khi có BRIDGE_DITCH_FOR03 |
| Vách Đá Nam | X 22–56, Z 84–100: vách đá chặn hoàn toàn, tách túi tiều phu khỏi sân người gác rừng |
| Rìa rừng | Mọi vùng không phải đường hay bãi trống là rừng rậm (cây + bụi + đá cao), có collision và chặn LOS. Không dùng tường vô hình |

**Bốn vùng (v2, thêm Rừng Nam ở v3):**

| Vùng | Phạm vi | Chủ đề | Mốc nhìn từ Gò Kiểm Lâm |
|---|---|---|---|
| Bìa Rừng | X 120–160 | Cửa, trạm, gò, ba khu tùy chọn | Chòi kiểm lâm trên gò |
| Rừng Sói | X 0–120, Z 0–50 | Hang Sói, móc bụi, nhà thuốc | Vách hang đá xám phía Tây Bắc |
| Thung Suối | X 0–120, Z 50–100 | Trại gỗ, suối, chòi gác rừng | Khói lán cưa phía Tây Nam |
| Rừng Nam và Trảng Bạc Lưng (v3) | Z 100–135 | Lò than, bãi cạn, sân Boss trước cửa Nam | Khói lò than phía Nam |

Suối lớn chảy tiếp (80;100) → (80;135), rộng 4 m, chia dải Nam thành bờ Đông (Rừng Nam) và bờ Tây (Trảng Bạc Lưng). Phía Nam túi tiều phu (X 2–38, Z 100–135) là rừng rậm đặc: túi vẫn kín.

### 3.2 Luật địa hình mới: bụi rậm chặn tầm nhìn

**Luật một câu:** bụi rậm là khối rắn, cao hơn người; quái và player không nhìn xuyên qua nó, không đi xuyên, không Dash xuyên.

| Thuộc tính | Giá trị | Lý do |
|---|---|---|
| Chiều cao | **1,8–2,2 m** | > `PLAYER_01.courier_height` 1,6 m thêm biên 0,2 m, nên người chơi thấy rõ mình "khuất hẳn". ≤ 2,2 m để camera BACK vẫn nhìn được đỉnh bụi và đường phía sau |
| Độ dày | ≥ **2 m** | Đường LOS qua góc bụi bị cắt chắc chắn, không lọt qua khe mép khi thân actor có bán kính 0,45 m |
| Collision | Hộp theo footprint nhìn thấy, layer WORLD | Một nghĩa: bụi là vật cản thật (Master 3.4.3) |
| LOS | Mọi raycast phát hiện và chọn mục tiêu bị chặn | Quái sau bụi cũng không chọn làm mục tiêu ném được (Master 3.5.1: "không bị che hoàn toàn"). Luật hai chiều nên công bằng |
| Ngôn ngữ hình ảnh | Bụi lá sẫm, có chùm hoa trắng; khác hẳn **đá thấp 0,8 m** (có collision, **không** chặn LOS) | "Cao thì che, thấp thì thấy". Đá thấp được dùng ở bên trong khúc cua để chặn cắt góc mà vẫn giữ tầm nhìn |
| Camera | Bụi nằm giữa camera và player thì làm mờ theo Camera Spec 13.5 | **Cần greybox** |

**Hai module bụi chuẩn** (chỉ dùng hai loại để dễ đọc):

| Module | Kích thước | Công dụng |
|---|---|---|
| **Hàng bụi** (BUSH_HEDGE) | Dày 2 m, dài 4–12 m, chạy song song với đường | Che đường khỏi tầm nhìn của hang Sói. Chỉ để quái không thấy trước; tự nó **không** cắt được cuộc đuổi |
| **Móc bụi** (BUSH_HOOK) | Cụm 6 × 7 m chắn ngang đường; lối 3 m vòng qua **ba mặt** của cụm rồi đi tiếp. Đường tắt qua mặt thứ tư bị vách hoặc rừng chặn | Cắt cuộc đuổi. Đây là "bụi" mà người chơi dùng để thoát |

### 3.3 Vì sao phải là móc bụi: hình học và chứng minh bằng số

**Mô hình AI khi mất LOS (giả định, xem mục 14):** đang đuổi mà mất LOS thì Sói chạy thẳng tới **điểm cuối cùng nó thấy player (LKP)** bằng `chase_speed`. Thấy lại thì đếm lại từ đầu. Mất LOS liên tục `WOLF_FOREST_01.give_up_los_lost` = 1,0 s thì hiện ? và đứng tìm tại chỗ `search_duration` 2,0 s + `look_around_before_return` 1,0 s, trong lúc đó vẫn phát hiện bình thường, rồi về chỗ canh.

**Hệ quả hình học:**
1. Chạy qua một góc bụi thì LOS bị cắt, nhưng khi Sói chạy tới LKP (sát góc đó) nó nhìn dọc mặt sau của bụi và thấy lại player. Một góc là không đủ.
2. Khi player vòng qua **góc thứ hai** trước lúc Sói tới LKP, player nằm sau bụi so với cả LKP. Sói tới LKP vẫn không thấy, hết 1 s thì mất dấu.
3. Đường zigzag giữa nhiều bụi nhỏ **không** hiệu quả. Mô phỏng cho thấy Sói còn LOS thì đuổi thẳng, cắt chéo kênh hẹp, trong khi player phải đi đường dài hơn. Vì vậy móc bụi là một cụm lớn và đường vòng ôm sát cụm.

**Điều kiện thoát:** gọi g là khoảng cách Sói–player lúc player vào móc, ℓ ≈ 5,3 m là đoạn từ LKP tới góc thứ hai. Cần g / v_Sói ≥ thời gian player đi hết ℓ.

| Trường hợp | Phép tính | Lead tối thiểu g | Mô phỏng (cụm 6 × 7 m) |
|---|---|---:|---|
| Chỉ chạy | g ≥ 7,2 × 5,3 / 5,5 | 6,9 m | thoát mọi g ≥ **7 m**, không bị vồ |
| Dash khi vào móc | g ≥ 7,2 × (0,25 + (5,3 − 3,5) / 5,5) | 4,1 m | thoát mọi g ≥ **4 m** |
| Sói đang Slow (3,6 m/s) | g ≥ 3,6 × 5,3 / 5,5 | 3,5 m | thoát mọi g ≥ **4 m** |
| Slow + Dash | | 2 m | thoát mọi g ≥ **2 m** |

**Bơ tạo lead thế nào:** Slow 50% → 3,6 m/s, player 5,5 → lead tăng 1,9 m/s × `FX_SLOW.duration` 4 s = 7,6 m. Trong 4 s Slow, player chạy được 22 m, và chỉ cần lead 4 m là thoát ở móc. Kết luận: **Bơ trúng lúc Sói còn cách ≥ 2 m, móc bụi nằm trong 22 m phía trước thì chắc chắn thoát.** Số này khớp với dòng "Kiểm" của Balance 4.1 (≤ 15 m) và còn dư biên.

**Thêm một cái giá phải biết:** `home_leash_radius` 18 m và `give_up_player_distance` 14 m nghĩa là chạy thẳng **ra xa** hang thì Sói không bao giờ bắt kịp (mô phỏng xác nhận). Sói chỉ nguy hiểm khi tuyến đi **ngang qua hang**. Vì vậy mọi encounter Sói trong map đặt hang sát bên đường, ở giữa tuyến, không đặt ở đầu tuyến.

### 3.4 Luật mật độ bụi dọc tuyến

1. Mỗi hang Sói có **một móc bụi đầu tiên cách điểm bị phát hiện ≤ 15 m đường đi** và nằm trong vòng leash 18 m của anchor. Lý do: ở 15 m, kể cả người chơi chậm 0,3 s vẫn thoát nếu có Dash (mục 9.1).
2. Đoạn đường từ điểm quan sát tới hang được che bằng hàng bụi, chỉ để hở **cửa hang** (mouth). Người chơi biết chính xác chỗ mình sẽ bị thấy.
3. Không đặt bụi lẻ nhỏ hơn module chuẩn trên tuyến bắt buộc, để không tạo che khuất ngẫu nhiên.

## 4. Cửa map, spawn, trạm dịch chuyển

| ID | Tọa độ | Hướng | Quy tắc |
|---|---|---|---|
| ENTRY_FROM_MEADOW | (160;44), trigger rộng 6 m (Z 41–47) | | Nối EXIT_FOREST_W (0;56) của Đồng Cỏ. Mở ở Lv5 (World 2) |
| SPAWN_FROM_MEADOW | (156,5;44) | −X | Lùi 3,5 m khỏi trigger như Đồng Cỏ |
| STATION_FOREST | (150;40), mép Bắc Sân Bìa Rừng | −X | Tự kích hoạt khi vào map lần đầu (Master 3.7.3 P). Một chiều từ thành tới trạm |
| EXIT_TO_SWAMP | (56;135), cổng gỗ có khóa ở mép Nam, sau Trảng Bạc Lưng (v3; v2 ở (56;100)) | | Đóng tới khi `delivery_FOR_07_completed` và Lv10; người giữ cổng mở (mục 9.7) |
| Sân Bìa Rừng | Tâm (152;44), bán kính 7 m | | Vùng an toàn quanh cửa và trạm |
| OBS_HUB (Gò Kiểm Lâm) | (136;44), dốc thoải cao 2 m, không bậc | | Thấy ba mốc vùng, cờ Trại Trộm Gỗ (Nam) và vách Hang Sói Đôi (Bắc). Quái gần nhất NH2, 16,0 m |
| Sân Cây Bơ (Sân Trạm của v1) | Tâm (112;44), bán kính 7 m | | Ngã ba an toàn, có TREE_AVO_01. Điểm (116,5;44) là đầu mọi tuyến cũ |

**Đã kiểm bằng số (`map_entry_no_enemy_radius` = 12 m, và ngoài leash):**

| Điểm | Quái gần nhất | Khoảng cách | Kết quả |
|---|---|---:|---|
| SPAWN_FROM_MEADOW (156,5;44) | NH2 | 26,8 m | > 12; Nhím không đuổi |
| STATION_FOREST (150;40) | NH2 / WN2 | 25,0 / 34,7 m | > 12 và > leash Sói 18 |
| PATH_HUB | NH2 | 16,0 m | > detection 6; Nhím không đuổi; hub không có encounter |
| Sân Cây Bơ (116,5;44) | W05B / W05A | 22,9 / 24,8 m | Như v1 |
| Đường Gỗ (trục chính) | W05B / H_SB | 18,7 / 12,0 m | > detection 10 / 9; trục chính không có encounter |

**Nhìn thấy cổng vùng sau (World 8.6):** từ **Bờ Ngóng** (62;76), một điểm cuối đường đi được ngay từ đầu, người chơi nhìn qua suối thấy chòi gác rừng và EXIT_TO_SWAMP bị khóa. Có TREE_AVO_05 để thưởng người tò mò.

## 5. Khách và công trình

| ID | Vai trò | Tâm công trình (móng) | NPC đứng (X;Z) | Tiếp cận | Đơn |
|---|---|---|---|---|---|
| N_FOR01 | Thợ săn | Lều (80;10), 6 × 5 m | (78;18) | Từ Đông, đường Z 20 | FOR_01 |
| N_FOR02 | Bà lang | Nhà thuốc (14;12), 7 × 6 m | (20;18) | Từ Đông | FOR_02 |
| N_FOR03 | Trưởng trại gỗ | Lán cưa (6;60), 7 × 5 m, trong Trại Gỗ (X 2–22, Z 52–66) | (6;56) | Từ Đông qua cổng trại (22;60) | FOR_03 |
| N_FOR04 | Tiều phu | Chòi (22;98), 6 × 4 m, trong túi X 2–28, Z 88–100 | (20;95) | Từ Bắc, đầu Nam cầu thân cây | FOR_04 |
| N_FOR05 | Người gác rừng | Chòi gác (64;96), 6 × 5 m | (66;92) | Từ Đông, đầu Tây cầu ván | FOR_05 |
| N_FOR06 (v3) | Thợ đốt than | Lò than (94;123), 6 × 5 m | (98;118) | Từ Đông Bắc, ngã ba Rừng Nam (104;112) | FOR_06 |
| N_FOR07 (v3) | Người giữ cổng Nam | Chòi cổng (60;131), 4 × 4 m | (56;131) | Từ Bắc, qua Trảng Bạc Lưng | FOR_07 |

NPC đứng ngoài móng, nền trống 3 m (`npc_front_clear_radius`). Khoảng cách tới quái ở mục 8.2.

## 6. Tim đường và tuyến

| ID | Tim đường (X;Z) |
|---|---|
| PATH_HUB | (156,5;44) → (136;44) → (116,5;44) |
| MAIN (Đường Gỗ) | (116,5;44) → (100;45) → (80;45) → Bãi Cây Đa (66;44), bán kính 7 m |
| PATH_FOR01 | (116,5;44) → (114;40) → (114;26) → (97,5;26) → (97,5;30,5) → (88,5;30,5) → (88,5;20) → (82;20) → (78;18) |
| RETURN_FOR01 | (78;18) → cổng SHORTCUT_FOR01 (80;24) → (74;34) → (68;40) → (66;44) → MAIN về trạm |
| PATH_FOR02 | (66;44) → (66;26) → (39,5;26) → (39,5;30,5) → (30,5;30,5) → (30,5;20) → (24;20) → (20;18) |
| RETURN_FOR02 | (20;18) → cổng SHORTCUT_FOR02 (16;24) → (14;40) → (30;42) → (50;43) → (66;44) ("Lối Rìa Bắc") |
| PATH_FOR03 | (66;44) → (56;44) → (56;54) → (39,5;54) → (39,5;49,5) → (30,5;49,5) → (30,5;60) → cổng trại (22;60) → (12;58) → (6;56) |
| RETURN_FOR03 | (6;56) → (10;52) → BRIDGE_DITCH_FOR03 (10;49 → 10;46) → (12;42) → Lối Rìa Bắc → (66;44) |
| PATH_FOR04 (tuyến dẫn) | (66;44) → Lối Rìa Bắc → (12;42) → BRIDGE_DITCH_FOR03 → (10;52) → (5;56) → (5;66) cổng Nam trại → (10;72) → (14;76) → cầu thân cây (14;78 → 14;88) → (17;92) → (20;95) |
| PATH_FOR05 | (116,5;44) → (114;50) → (114;76,5) → (118,5;76,5) → (118,5;85,5) → (108;85,5) → (108;93) → bãi lợn lòi → FENCE_FOR05 (X 92) → (88;93) → cầu ván (83;93 → 75;93) → (66;92) |
| RETURN_FOR05 | (66;92) → cổng SHORTCUT_FOR05 (62;86) → BRIDGE_RANGER (62;82 → 62;78) → Bờ Ngóng (62;76) → (63;70) → (64;56) → (66;44) |

Mọi tuyến đi bắt đầu bằng PATH_HUB (40 m) rồi nối vào polyline cũ tại (116,5;44); mọi lượt về kết thúc bằng PATH_HUB ngược.

| Tuyến (tính từ SPAWN/trạm, đã cộng PATH_HUB) | Dài xấp xỉ | Chạy thuần 5,5 m/s | Số nhịp |
|---|---:|---:|---:|
| FOR_01 đi | 110 m | 20 s | 3 (gò, cửa hang + móc bụi, sân thợ săn) |
| FOR_01 về (lối tắt) | 122 m | 22 s | |
| FOR_02 đi (MAIN + nhánh) | 170 m | 31 s | 2 |
| FOR_02 về (lối tắt) | 166 m | 30 s | |
| FOR_03 đi | 177 m | 32 s | 3 (Sói, Goblin cổng trại, chuồng bò tùy chọn) |
| FOR_03 về (cầu mương) | 160 m | 29 s | |
| FOR_04 đi | 206 m | 37 s | 2 |
| FOR_04 về | Portal (mục 9.4) | `portal_channel_duration` 2 s | |
| FOR_05 đi | 147 m | 27 s | 3 |
| FOR_05 về (lối tắt) | 140 m | 25 s | |

Dải 110–206 m, ngang Đồng Cỏ v3 (121–178 m). FOR_04 dài nhất vì là đơn sản xuất, người chơi đi một lần.

### 6.1 Mạng đường (v3): đoạn mới

Luật: khung đã duyệt mục 5.1. **Nút canh** là đoạn đường hẹp do một nhóm quái giữ; **mở** là đoạn không quái nào phát hiện được người đi trên tim đường. `tests/test_maps.py` tính lại từ bảng này: đoạn mở phải ngoài tầm mọi quái, đoạn có nút phải lọt đúng tầm các quái đã khai.

| ID | Tim đường (X;Z) | Nút canh |
|---|---|---|
| E_RIA_BAC | (66;44) → (50;43) → (30;42) → (12;42) | Mở |
| E_N2B | (12;42) → (6;40) → (5;23,5) → (5;21) → (8;18) → (12;19) → (20;18) | H_N2 |
| PATH_FOR03_DAU | (66;44) → (56;44) → (56;54) → (39,5;54) → (39,5;49,5) → (30,5;49,5) → (30,5;60) → (28,5;60) | W03 |
| E_ONG_TRAI | (28,5;60) → (28;68) → (26;72) → (22;75) → (10;72) | OC1, OC2 |
| E_CONG_NAM | (10;72) → (5;66) → (10,5;64) → (10,5;57) → (6;56) | Mở |
| PATH_FOR04_CUOI | (10;72) → (14;76) → (14;78) → (14;88) → (17;92) → (20;95) | G04 |
| E_VANH_DONG | (156,5;44) → (152;48) → (156;54) → (156;78) | Mở |
| E_K1 | (156;78) → (154;98) → (146;108) | OB1, OB2 |
| E_K2 | (146;108) → (132;110) → (118;112) → (104;112) | WS1 |
| E_K3 | (146;108) → (140;126) → (112;128) → (104;120) → (104;112) | NH1 |
| E_N6 | (104;112) → (98;118) | Mở |
| PATH_FOR05_DAU | (116,5;44) → (114;50) → (114;76,5) → (118,5;76,5) → (118,5;85,5) → (108;85,5) → (108;93) | W05A, W05B, H05 |
| E_N6B | (108;93) → (102;98) → (100;100) → (100;106) → (104;112) | H05 |
| E_FORD | (104;112) → (90;118) → (86;118) → (74;118) → (72;110) | OF1, OF2 |
| E_N5B | (72;110) → (70;100) → (70;94) → (66;92) | Mở |
| E_BOSS | (72;110) → (66;110) → (56;112) → (56;131) | BL, WB1, WB2 |

Vành Đông dùng lại Lối Mép Đông của v2. Mọi đoạn mới rộng 6 m, trừ lối trong nút canh (3 m) và bãi cạn (đá bước, 3 m).

### 6.2 Lối tới từng khách (v3)

Cột "Tuyến" ghép các ID ở mục 6 và 6.1 theo thứ tự đi. Cột "Quái gặp" được test tính lại. "Không quả" nghĩa là có lời giải không tiêu quả nào.

| Khách | Đơn | Lối | Tuyến | Quái gặp | Loài | Không quả |
|---|---|---|---|---|---|---|
| N_FOR01 | FOR_01 | A | PATH_FOR01 | W01 | Sói | Có (móc bụi) |
| N_FOR02 | FOR_02 | A | PATH_FOR02 | W02A, W02B | Sói | Khó (dụ né) |
| N_FOR02 | FOR_02 | B | E_RIA_BAC, E_N2B | H_N2 | Lợn Lòi | Có (dụ lợn lòi phá rào) |
| N_FOR03 | FOR_03 | A | PATH_FOR03 | W03, G03 | Sói, Goblin | Khó (dụ Goblin khỏi cổng) |
| N_FOR03 | FOR_03 | B | PATH_FOR03_DAU, E_ONG_TRAI, E_CONG_NAM | W03, OC1, OC2 | Sói, Ong | Có (đọc nhịp ong) |
| N_FOR04 | FOR_04 | A | PATH_FOR04 | G04 | Goblin | Khó (dụ xuống cầu) |
| N_FOR04 | FOR_04 | B | PATH_FOR03_DAU, E_ONG_TRAI, PATH_FOR04_CUOI | W03, OC1, OC2, G04 | Sói, Ong, Goblin | Khó |
| N_FOR05 | FOR_05 | A | PATH_FOR05 | W05A, W05B, H05, GM1 | Sói, Lợn Lòi, Gấu Mật | Có |
| N_FOR05 | FOR_05 | B | E_VANH_DONG, E_K1, E_K2, E_FORD, E_N5B | OB1, OB2, WS1, OF1, OF2 | Ong, Sói | Có |
| N_FOR05 | FOR_05 | C | E_VANH_DONG, E_K1, E_K3, E_FORD, E_N5B | OB1, OB2, NH1, OF1, OF2 | Ong, Nhím | Không (bơ cho Nhím) |
| N_FOR06 | FOR_06 | A | E_VANH_DONG, E_K1, E_K2, E_N6 | OB1, OB2, WS1 | Ong, Sói | Có |
| N_FOR06 | FOR_06 | B | PATH_FOR05_DAU, E_N6B, E_N6 | W05A, W05B, H05 | Sói, Lợn Lòi | Có |
| N_FOR06 | FOR_06 | C | E_VANH_DONG, E_K1, E_K3, E_N6 | OB1, OB2, NH1 | Ong, Nhím | Không (bơ cho Nhím) |
| N_FOR07 | FOR_07 | A | E_VANH_DONG, E_K1, E_K3, E_FORD, E_BOSS | OB1, OB2, NH1, OF1, OF2, BL, WB1, WB2 | Ong, Nhím, Sói | Boss |
| N_FOR07 | FOR_07 | B | RETURN_FOR05, E_N5B, E_BOSS | BL, WB1, WB2 | Sói | Boss |

**Ba ngoại lệ có chủ đích:**
- **FOR_01 một lối:** đơn đầu dạy loài mới (khung 5.1).
- **FOR_04, G04 trên cầu thân cây là nút bắt buộc:** túi tiều phu chỉ vào được bằng cầu. Đây là bài dạy combo cà chua và bơ (C01), nên giữ một nút; cái mở ra là hai lối tới bãi đầu cầu.
- **FOR_07, Boss là nút bắt buộc** (khung 2).

FOR_03 lối A và B chung nút W03 và khác nhau ở nút cuối (Goblin giữ cổng Đông hay ong giữ hành lang tới cổng Nam). Lý do: trại gỗ nằm sau hang W03; lối thứ ba không qua W03 phải băng Mương Gỗ, mà cầu mương là phần thưởng của chính đơn này.

**Chọn lối là chọn tiêu quả nào:** lối Sói tốn bơ, lối Goblin tốn cà chua, lối Lợn Lòi và lối Ong không tốn quả nhưng dài hơn hoặc đòi đọc nhịp. Độ dài từ SPAWN: FOR_02 lối A 170 m, lối B 187 m; FOR_05 lối A 147 m, lối B 173 m, lối C 197 m; FOR_06 lối A 121 m, lối B 137 m, lối C 145 m.

### 6.3 Vùng mở: trảng rừng thưa (v3, em tự quyết 30/11 sau khi anh giao quyền)

Ảnh bố cục cho thấy bản mẫu vẫn giống hành lang: rừng đặc chiếm gần hết map. Quyết định: **rừng đặc chỉ còn là vành quanh từng nút canh và quanh sân khách; phần còn lại giữa các nút là trảng rừng thưa đi tự do**, cây cao thưa, không bụi che, nhìn xuyên được. Trong trảng không có tim đường bắt buộc; marker đơn chỉ hướng tới nút kế tiếp.

Giữ nguyên các khối đã mô phỏng: hang, hàng bụi, móc bụi, vách của W01, W02, W03, W05 và vành rừng đặc quanh chúng không đổi một mét nào, nên kết quả mô phỏng cũ còn nguyên. Sân khách vẫn chỉ vào được bằng các lối ở bảng 6.2.

| ID | Hộp (X0–X1; Z0–Z1) | Nối | Có gì |
|---|---|---|---|
| ZONE_BIA | (118–160; 34–51) | Cửa, trạm, Gò Kiểm Lâm, Sân Cây Bơ, đầu Vành Đông, lối vào trại và hang | Cây bơ TREE_AVO_01, biển chỉ ba vùng |
| ZONE_CAY_DA | (60–84; 30–47) | MAIN, lối về thợ săn, đầu PATH_FOR02 và PATH_FOR03 | Cây đa cổ thụ làm mốc, nấm cam hái được |
| ZONE_GIUA | (59–70; 47–68) | Trảng Cây Đa xuống Bờ Ngóng | Suối nhỏ trang trí, không chắn |
| ZONE_BO_NGONG | (60–76; 68–78) | Bờ Bắc suối, nhìn sang chòi gác và cửa Nam | TREE_AVO_05 |
| ZONE_RIA_BAC | (13–60; 36–45) | Bãi Cây Đa sang Tây: lối về bà lang, cầu mương, Vườn Thuốc Hoang | Cây thuốc trang trí |
| ZONE_LO_THAN | (91–109; 107–130) | Nút K2, K3, bãi cạn, lối xuống từ bãi lợn lòi | Lò than, đống củi |
| ZONE_DONG_NAM | (135–150; 105–132) | Nút K1 xuống K2 và K3 | Cây bơ dại TREE_AVO_11 (142;120) |

Tổng diện tích trảng khoảng 2.750 m², bằng 13% map; cộng đường, bãi và sân thì phần đi được khoảng một phần ba map (v2 khoảng một phần năm). Test kiểm: mọi điểm trong mỗi hộp nằm ngoài tầm phát hiện của mọi quái.

**Cái được và cái mất:** người chơi tự chọn đường đi trong trảng và nhìn thấy nhiều nút canh cùng lúc từ xa, nên việc chọn lối là quyết định có thật. Cái mất: rừng kém "bí ẩn, bị rình" hơn bản art ở mục 11.1; em giữ cảm giác đó ở vành rừng đặc quanh hang Sói, nơi tầm nhìn vẫn bị bụi cắt.

## 7. Địa hình, vật cản và vật thể đặc biệt

Hộp ghi theo (X0–X1; Z0–Z1).

### 7.1 Khu Sói

| Encounter | Hàng bụi che đường | Đá thấp (cửa sổ quan sát) | Cửa hang (mở) | Vách hang | Móc bụi | Lối vòng |
|---|---|---|---|---|---|---|
| W01 (FOR_01) | (104–110; 21–23) | (110–117; 21–23) | X 98–104 ở Z 21–23 | Tây (90–98; 12–23), Bắc (88–117; 2–12) | BUSH_HOOK_W01 (90–96; 22–29) | Đông X 96–99 → Nam Z 29–32 → Tây X 87–90, ra ở Z 20 |
| W02 (FOR_02) | (62–69; 21–23) | không có | X 46–62 ở Z 21–23 (rộng 16 m) | Tây (32–46; 10–23), Bắc (30–69; 2–10) | BUSH_HOOK_W02 (32–38; 22–29) | Đông X 38–41 → Nam Z 29–32 → Tây X 29–32, ra ở Z 20 |
| W03 (FOR_03) | (46–52; 57–59) | (52–59; 57–59) | X 40–46 ở Z 57–59 | Tây (32–40; 57–68), Nam (30–59; 68–78) | BUSH_HOOK_W03 (32–38; 51–58) | Đông X 38–41 → Bắc Z 48–51 → Tây X 29–32, ra ở Z 60 |
| W05 (FOR_05) | (109–111; 47–54) | không có | Z 54–70 ở X 109–111 | Nam (98–111; 70–84), lưng (90–98; 47–86) | BUSH_HOOK_W05 (110–117; 78–84) | Bắc Z 75–78 → Đông X 117–120 → Nam Z 84–87, ra ở X 108 |

W01 và W03 là **cùng một module** (W03 là ảnh gương của W01 qua trục Z). W02 và W05 là cùng một module cặp (W05 là W02 xoay 270°). Hình học đồng dạng nên kết quả mô phỏng giữ nguyên. Lý do: một module được chứng minh, dùng lại bốn lần; người chơi cũng nhận ra "kiểu hang Sói" ngay từ lần thứ hai (W5).

### 7.2 Cầu, rào, cổng

| ID | Vị trí | Đặc tả | Trạng thái |
|---|---|---|---|
| BRIDGE_LOG_FOR04 | (14;78) → (14;88) qua Khe Cây Đổ | Cầu thân cây, dài 10 m, mặt đi 3 m. Mép là gờ vỏ cây và cành gãy (collision nhìn thấy được), **không có chỗ né ngang** | Có từ đầu |
| APRON_FOR04 (bãi đầu cầu) | X 6–22, Z 72–78 | Bãi trống. Mọi điểm cách G04 ≤ 10 m (trong leash Goblin) | |
| STUMP_FOR04 | Tâm (18;75), bán kính 1,5 m | Gốc cây cao 2 m làm cột chạy vòng | |
| BRIDGE_PLANK_FOR05 | (83;93) → (75;93) | Cầu ván 8 m, mặt đi 3 m, có thành cầu | Có từ đầu |
| FENCE_FOR05 | X = 92; Z 89–97, hai đầu gắn vách | Rào yếu chung toàn game (Master 6.3). Vùng dụ X 92–95, phủ hết bề rộng | Vỡ khi bị lợn lòi húc |
| FENCE_SB | Z = 66; X 80–86 | Rào yếu che túi chuồng của nhánh phụ SB1 | Vỡ khi bị lợn lòi húc |
| BRIDGE_DITCH_FOR03 | (10;49) → (10;46) qua Mương Gỗ | Cầu ván 3 m. Trước khi giao FOR_03 chỉ có cọc móng | Dựng khi giao FOR_03 |
| BRIDGE_RANGER | (62;82) → (62;78) qua suối | Cầu ván người gác rừng | Hạ khi giao FOR_05 |
| SHORTCUT_FOR01 | Cổng sân thợ săn (80;24) | Cổng chốt | Mở khi giao FOR_01 |
| SHORTCUT_FOR02 | Cổng sân bà lang (16;24) | Cổng chốt | Mở khi giao FOR_02 |
| SHORTCUT_FOR05 | Cổng chòi gác (62;86) | Cổng chốt | Mở khi giao FOR_05 |
| FENCE_HERB (v3) | Z = 22; X 1–10, hai đầu gắn rừng rậm | Rào yếu, chắn lối từ Bãi Vườn Thuốc Hoang (X 1–10, Z 22–39) lên sân bà lang. Điểm dụ (5;23,5) | Vỡ khi bị lợn lòi húc |
| FENCE_S (v3) | Z = 100; X 97–103, thay một đoạn vách Nam bãi lợn lòi | Rào yếu, mở lối từ bãi lợn lòi xuống Rừng Nam. Điểm dụ (100;98,5) | Vỡ khi bị lợn lòi húc |
| FORD_S (v3) | (82;118) → (78;118) qua suối | Bãi cạn: đá bước, rộng 3 m | Có từ đầu |
| BUSH_HOOK_WS (v3) | (108–114; 109–116) | Module móc bụi W01 quay 90°, trên đoạn E_K2 | |
| GATE_STONE_S (v3) | (126;128) | Cổng đá 2 m trên E_K3, Nhím NH1 cuộn chắn bằng thân (module cổng đá Đồng Cỏ); nền dốc về Nam, có rãnh lăn 6 m thấy rõ | |
| ARENA_BOSS (v3) | X 38–64, Z 100–124 | Trảng Bạc Lưng: bãi trống, ba móc bụi BUSH_HOOK_B1 (58–64; 114–120), B2 (40–46; 102–108), B3 (40–46; 116–122); ba cây bơ và hai bụi cà chua dại ở mép (mục 9.7) | |

## 8. Quái

### 8.1 Bảng instance

| ID | Balance ID | Anchor (X;Z) | Khu trống | Hướng idle | Có từ |
|---|---|---|---|---|---|
| W01 | WOLF_FOREST_01 | (106;19) | Hang X 98–117, Z 12–21 | Nam, về cửa hang | Lần vào đầu |
| W02A / W02B | WOLF_FOREST_01 | (50;17) / (52,5;16,5) | Hang X 46–62, Z 10–21 | Nam | Lần vào đầu |
| W03 | WOLF_FOREST_01 | (48;61) | Hang X 40–59, Z 59–68 | Bắc | Lần vào đầu |
| G03 | GOBLIN_MEADOW_01 | (19;61), ngay trong cổng trại | Sân trại | Đông, về cổng | Lần vào đầu |
| G04 | GOBLIN_MEADOW_01 | (14;83), giữa cầu thân cây | Cầu + bãi đầu cầu | Bắc | Lần vào đầu |
| W05A / W05B | WOLF_FOREST_01 | (105;66) / (104,5;63,5) | Hang X 98–109, Z 54–70 | Đông | Lần vào đầu |
| H05 | BOAR_MEADOW_01 | (100;96) | Bãi lợn lòi X 92–110, Z 86–100 | Bắc, về tuyến vào | Lần vào đầu |
| GM1 | BEAR_FOREST_01 | (79;93), giữa cầu ván | Cầu: Gấu Mật (thêm 30/11) ngồi liếm mật giữa cầu | Đông | Lần vào đầu |
| H_SB | BOAR_TUSK_FOREST_01 | (83;57) | Bãi Bò Lạc X 76–90, Z 50–66. Mini Boss Lợn Nanh (v3, mục 9.8) | Bắc | Lần vào đầu |
| NH2 | HEDGEHOG_FOREST_01 | (135;60) | Trại Trộm Gỗ: Nhím Rừng (thêm 30/11) Goblin thả nằm chắn cổng trại | Bắc | Lần vào đầu |
| GT3 | GOBLIN_MEADOW_01 | (134;70) | Trại Trộm Gỗ: ngồi quanh đống lửa | Vào lửa | Lần vào đầu |
| GM2 | BEAR_FOREST_01 | (145;78) | Trại Trộm Gỗ: Gấu Mật (thêm 30/11) được Goblin nuôi bằng mật để giữ rương đồ trộm; mũi luôn hướng về tổ OB1 | Tây | Lần vào đầu |
| WN1 | WOLF_FOREST_01 | (132;10) | Hang Sói Đôi: hang ngoài | Nam | Lần vào đầu |
| WN2 | WOLF_FOREST_01 | (134,5;9) | Hang Sói Đôi: hang ngoài | Nam | Lần vào đầu |
| OB1 | BEE_GUARD_MEADOW_01 | (149;88) | Nút K1 Vườn Bơ Ong: tổ trong thân cây rỗng, Tây đường; vệt mật chảy về phía trại (mục 9.10) | Đông | Lần vào đầu |
| OB2 | BEE_GUARD_MEADOW_01 | (152;96) | Nút K1 Vườn Bơ Ong: tổ trên cành thấp | Bắc | Lần vào đầu |
| H_N2 | BOAR_MEADOW_01 | (5;31) | Bãi Vườn Thuốc Hoang: ủi củ thuốc | Nam | Lần vào đầu |
| OC1 | BEE_GUARD_MEADOW_01 | (24;69) | Hành lang sau trại gỗ: tổ trên gốc cây, mé Tây | Đông | Lần vào đầu |
| OC2 | BEE_GUARD_MEADOW_01 | (29;74) | Hành lang sau trại gỗ: tổ chân vách hang, mé Đông | Tây | Lần vào đầu |
| WS1 | WOLF_FOREST_01 | (120;104) | Nút K2: sói lạc đàn, hang Bắc đường Rừng Nam | Nam | Lần vào đầu |
| NH1 | HEDGEHOG_FOREST_01 | (126;127) | Nút K3: Nhím Rừng (thêm 30/11) cuộn tròn bịt cổng đá lối Nam, đầu rãnh dốc | Đông | Lần vào đầu |
| OF1 | BEE_GUARD_MEADOW_01 | (82;113) | Bãi cạn: tổ trên cọc bờ Đông | Nam | Lần vào đầu |
| OF2 | BEE_GUARD_MEADOW_01 | (78;123) | Bãi cạn: tổ trên cọc bờ Tây | Bắc | Lần vào đầu |
| BL | WOLF_ALPHA_FOREST_01 | (50;112) | Trảng Bạc Lưng: Boss nằm giữa trảng | Đông | Lần vào đầu |
| WB1 | WOLF_FOREST_01 | (48;108) | Trảng Bạc Lưng: sói con, chỉ nhập cuộc ở khóa 3 | Đông | Lần vào đầu |
| WB2 | WOLF_FOREST_01 | (52;106) | Trảng Bạc Lưng: sói con, chỉ nhập cuộc ở khóa 3 | Đông | Lần vào đầu |

Tổng 28: Sói 12 (kể cả Boss), Goblin 3, Lợn Lòi 3 (kể cả mini Boss), Ong 6, Nhím Rừng 2, Gấu Mật 2 (30/11: bốn Goblin đổi vai, mục 9.9; trước đó Goblin 7). Nút canh trên mạng đường 20 (mục 6.1 và H_SB); sân Boss 3; hai khu tùy chọn 5 (trại 3, hang 2). Bản v2 có 25: v3 bỏ GT2, GT4, GT5, GT7, WN3, WN4, OB3 và thêm 10 con.

Quyết định riêng:
- **Sói lẻ ở FOR_01 và FOR_03, cặp ở FOR_02 và FOR_05.** World 5.1 ghi "1 Sói" cho FOR_01 và FOR_03; Balance có `pack_size` = 2. Đọc thống nhất là: cặp là đội hình chuẩn, Sói lẻ là "sói lạc đàn" dùng cho bài giới thiệu (một biến mới) và cho bài có Goblin đi kèm (không quá ba mối đe dọa). Hai con trong cặp phát hiện độc lập, không có luật báo động nhóm (đúng luật "chỉ thêm một luật").
- **G03 đứng canh, không đi tuần.** World ghi "Goblin tuần" nhưng Balance không có tham số tuần cho Goblin. Thêm hành vi tuần là thêm cơ chế, nên G03 đứng canh như G01 ở Đồng Cỏ.
- **Cả 28 quái có mặt từ lần load đầu tiên (v2; số theo v3).** v1 bật quái theo đơn; v2 bỏ. Vùng của đơn sau khóa bằng địa hình: Mương Gỗ (tới khi có cầu mương), Khe Cây Đổ và Vách Đá Nam (túi tiều phu), FENCE_FOR05 và cổng chòi gác. Hang W02 và tuyến FOR_05 đi được từ đầu: người chơi được thử sớm, nhưng chỉ khách của đơn đang nhận mới nhận kiện (Đồng Cỏ 2.1).
- Quái chuẩn bị khi load scene, không pop-in. Giao xong không reset quái (Đồng Cỏ 9.2).

### 8.2 Ràng buộc đã kiểm bằng số

| Ràng buộc | Giá trị | Kết quả |
|---|---|---|
| Khách ngoài leash và ngoài give_up | Thợ săn – W01 28,0 m; Bà lang – W02A 30,0 m; Trưởng trại – G03 14,8 m; Tiều phu – G04 13,4 m; Gác rừng – GM1 13,0 m | Mọi khoảng cách > leash (Sói 18, Goblin 10) và > `give_up_player_distance` (Goblin 12) |
| Điểm quan sát ngoài detection, có LOS | OBS_W01 (116;24) 11,2 m; OBS_W02 (64;26) 14,9 m; OBS_W03 (58;56) 11,2 m; OBS_G03 (30,5;60) 11,5 m; OBS_G04 (12;70) 13,2 m; OBS_W05 (114;52) 14,9 m; OBS_H05 (108;89) 10,6 m; OBS_G05 (88;93) 9,0 m; OBS_H_SB (83;47) 10,0 m | Mọi điểm > detection của loài (Sói 10, Goblin 8, Lợn Lòi 9). OBS_G05 cũng cách H05 12,4 m (> leash Lợn Lòi 10) nên là điểm nghỉ thật giữa hai đoạn |
| Hàng bụi chặn đúng | Quét lưới 0,5 m trên lối W01 phía Đông cửa hang | Không có điểm nào cách W01 ≤ 10 m mà thấy được qua cửa sổ đá thấp. Người chơi chỉ bị phát hiện ở cửa hang |
| Tuyến mỗi đơn chỉ vào tầm phát hiện của quái thuộc đơn đó (v2; v3 tính lại với 28 quái, xem mục 6.2) | FOR_01: W01. FOR_02: W02A/B. FOR_03: W03, G03. FOR_04: G04. FOR_05: W05A/B, H05, GM1 | Quái khu tùy chọn gần mạng đường nhất: GM2 cách E_K1 và Vành Đông 11,0 m (> detection 8, có hàng bụi trại chắn) |
| Lượt về ngoài vùng quái | RETURN_FOR01 cách W05B 18,7 m; RETURN_FOR02 và RETURN_FOR03 cách W03 18,1 m; RETURN_FOR05 cách W03 15,6 m (sau vách hang) | Mọi lượt về > detection 10 m và có vách chắn |
| Lợn Lòi phá rào được | FENCE_FOR05 cách H05 8,9 m; FENCE_SB cách H_SB 9,0 m | < leash 10 m. Điểm dụ cách anchor 7,2 / 7,5 m (trong detection 9, ngoài `charge_start_distance` 6). Cú lao 10 m vượt rào 1,5 m sau player. Cùng ràng buộc Đồng Cỏ 8.3.1 |
| Đoạn của FOR_05 tách nhau | Hook W05 tới OBS_H05: W05A cách 23,2 m; bãi lợn lòi tới GM1: 12,4 m | Không có hai loài cùng tấn công một chỗ |

**Kiểm thêm cho lớp v3 (hình học, chưa mô phỏng đuổi bắt):**

| Ràng buộc | Giá trị | Kết quả |
|---|---|---|
| Đoạn mở ngoài tầm mọi quái | Biên nhỏ nhất: E_N5B cách GM1 9,1 m (tầm 8); E_RIA_BAC cách H_N2 13,0 m (tầm 9) | Đạt, test tính lại |
| Đoạn có nút lọt đúng tầm quái đã khai | 11 đoạn | Đạt, test tính lại |
| Khách mới ngoài leash | Thợ đốt than cách H05 22,1 m, WS1 26,1 m, OF1 16,8 m; Người giữ cổng cách BL 19,9 m, ngoài leash 18 m; người gác rừng cách sói con WB2 19,8 m | Đạt |
| Lượt về cũ không bị nút mới chạm | RETURN_FOR02 cách H_N2 10,0 m; PATH_FOR03 đoạn cổng trại cách OC1 9,0 m; RETURN_FOR05 cách BL hơn 25 m | Đạt |
| Kiện có mùi (tầm × 1,5) | Lối C của FOR_06: WS1 cách gần nhất 17,9 m (tầm 15), H05 cách 16,5 m (tầm 13,5) | Lối C sạch mùi |

## 9. Bảy đơn chính

Thưởng mỗi đơn: 100 Gold, 50 XP (Balance 8). Quà đặc biệt theo World 5.1.

### 9.1 FOR_01: "Sói nhanh hơn mình, giờ sao?"

- **Nhận:** CITY_DISPATCH_01. **Kiện:** bẫy và dây. **Khách:** N_FOR01 Thợ săn. **Tuyến dẫn:** PATH_FOR01. **Quái:** W01. **Thưởng:** 4 bơ.
- **Bố trí:** từ Sân Trạm đi lên lối L1 (X 111–117). Hàng bụi che hang Sói. Tại OBS_W01 có cửa sổ đá thấp, người chơi thấy W01 nằm ở 11,2 m kèm **biển hình** (sói → bụi → dấu ?), giống lớp 2 của Đồng Cỏ 8.3.1. Lối rẽ Tây chạy qua cửa hang (6 m), rồi **lập tức** gặp BUSH_HOOK_W01. Móc bắt đầu cách điểm bị phát hiện 1,5 m: đây là chỗ "bụi dày ở đoạn đầu".
- **Hình học vì sao chắc giải được không có Bơ:** cửa hang mở về phía **sau lưng** người chơi. Sói chỉ thấy player khi player đã qua tâm hang (điểm phát hiện (99;26), 9,9 m). Sói còn 0,8 s `initial_alert_duration` đứng yên, nên khi nó bắt đầu chạy, player đã vào chân móc (97,5;28,9) và cách Sói 13 m (cần lead ≥ 7 m, mục 3.3).
- **Đã kiểm bằng số (mô phỏng):**

| Người chơi làm | Kết quả |
|---|---|
| Chạy liền theo đường | Sói mất dấu sau 2,6 s, **không bị vồ** |
| Dash ngay khi thấy ! | Mất dấu, không bị vồ |
| Khựng 0,3 s rồi Dash | Mất dấu, không bị vồ |
| Khựng 0,3 s, không Dash | Bị vồ 1 lần (½ tim), Sói bỏ ở leash |
| Khựng ≥ 0,6 s | 1–2 lần (½–1 tim), bỏ ở leash. Không bao giờ quá 1 tim |

- **Lời giải không đồ:** chạy/Dash vòng ra sau móc bụi. **Có đồ:** cà chua Fear W01 (đứng hình 0,4 s rồi chạy trốn 2,6 s × 6 m/s = 15,6 m) cũng được, nhưng phí quả.
- **Sai và sửa:** đứng nhìn Sói thì bị vồ ½ tim và học được "đứng là chết". Chạy ngược về Sân Trạm thì Sói bỏ ở leash 18 m, an toàn nhưng phải làm lại.
- **Học được:** bị thấy không có nghĩa là thua; khuất hẳn sau bụi thì dấu ? hiện ra.
- **Thay đổi map sau giao:** SHORTCUT_FOR01 mở. **Lượt về:** RETURN_FOR01 qua sân thợ săn xuống Bãi Cây Đa, không đi lại cửa hang. Lý do thêm lối này (World ghi "—"): Đồng Cỏ 2.2 yêu cầu mỗi điểm giao có lối về ngắn, và lối này chỉ nối vào đất cũ (Bãi Cây Đa).

### 9.2 FOR_02: "Dùng chậm lúc nào?"

- **Kiện:** lọ thuốc. **Khách:** N_FOR02 Bà lang. **Tuyến dẫn:** PATH_FOR02. **Quái:** W02A, W02B. **Thưởng:** lối tắt sân bà lang.
- **Bố trí:** từ Bãi Cây Đa đi Bắc, rẽ Tây chạy dọc **cửa hang rộng 16 m**: một đoạn trống dài, không có chỗ núp. Cặp Sói ở 9–9,5 m cạnh đường, nên lần này không thể đi qua hết cửa trước khi chúng lao ra. Cuối cửa hang là BUSH_HOOK_W02, cách điểm phát hiện ≈ 15 m, nằm sát mép leash 18 m. Người chơi thấy cả cặp từ OBS_W02 (14,9 m).
- **Đã kiểm bằng số:**

| Người chơi làm | Kết quả |
|---|---|
| Chạy thẳng | 4 lần bị vồ (2 tim trên 4 tim của Lv5) |
| Spam Dash | 4 lần bị vồ: Dash không thay được Bơ |
| Dụ đòn, Dash né đúng 0,25 s khóa hướng | 1 lần bị vồ (½ tim), con thứ hai trượt |
| **1 quả Bơ** khi con gần nhất ở 4, 6 hoặc 8 m | **0 lần bị vồ**. Vùng nhầy 1,5 m dưới con trúng làm chậm luôn con theo sau (mỗi con một lần, Master 5.5) |

- **Lời giải không đồ:** dụ đòn và né (kỹ năng D02), chịu ½ tim, đi tiếp tới móc bụi. **Có đồ:** một quả Bơ vào con dẫn đầu khi nó vào tầm 8 m.
- **Sai và sửa:** ném Bơ quá sớm (Sói còn trong hang, chưa bám) thì vùng nhầy hết hạn trước khi chúng chạy qua, vẫn còn 3 quả. Ném vào con đi sau thì con đầu vẫn nhanh, bị vồ ½ tim.
- **Học được:** Slow dùng khi bị **bám gần**; quái đi thành hàng thì một vùng làm chậm cả hàng.
- **Thay đổi map:** SHORTCUT_FOR02 mở. **Lượt về:** RETURN_FOR02 (Lối Rìa Bắc), cách hang W02 > 30 m, chỉ nối vào Bãi Cây Đa.

### 9.3 FOR_03: "Làm sao có thời gian đứng mở chuồng?"

- **Kiện:** lưỡi cưa. **Khách:** N_FOR03 Trưởng trại gỗ. **Tuyến dẫn:** PATH_FOR03. **Quái:** W03, G03. **Thưởng:** lần đầu cứu thú; trại dựng BRIDGE_DITCH_FOR03.
- **Bố trí:** đoạn 1 là W03, module của FOR_01 lật gương. Đoạn 2: ra khỏi móc là OBS_G03 (11,5 m tới G03). G03 đứng ngay trong cổng trại, thân chắn lối 6 m như G01 ở D02. **CAGE_COW_01** (16;63,5) nằm sát G03 (3,9 m), nhìn thấy rõ từ cổng.
- **Phần bắt buộc (giao):** W03 thoát bằng móc như FOR_01 (đã kiểm: chạy, Dash, khựng 0,3 s + Dash đều mất dấu, không bị vồ). G03 dùng bài Đồng Cỏ (dụ đòn + Dash, hoặc Fear).
- **Phần tùy chọn (chuồng, cần Lv6):** mở chuồng là tương tác Khóa, đề xuất `cage_open_duration` 1,5 s (mục 14).

| Công cụ lên G03 | Tính | Kết quả |
|---|---|---|
| Bơ (Slow) | Goblin 3,25 m/s, cách 3,9 m: tới 1,8 m sau 0,65 s, lấy đà 0,7 s → đánh trúng ở 1,35 s < 1,5 s | **Hỏng**, ngắt tương tác (Master 7.2: Slow không làm quái rời chỗ) |
| Cà chua (Fear) | Đứng hình 0,4 s, chạy trốn 2,6 s × 5 m/s = 13 m, ra ngoài leash 10 m nên quay về | Cửa sổ ≥ 3 s > 1,5 s: **được** |
| C01 (Bơ rồi cà chua) | Nằm tại chỗ 4 s | **Được** |

- **Học được:** chọn công cụ theo mục đích. Bơ để chạy, Fear/C01 để đứng yên làm việc.
- **Sai và sửa:** dùng Bơ ở chuồng thì bị đánh ½ tim, tương tác bị hủy, chuồng còn nguyên (Master 3.6). Chuồng đầy (`pen_capacity_start` 2) thì Action báo "Chuồng đầy" và chuồng giữ nguyên.
- **Thay đổi map:** khi commit giao, trại dựng BRIDGE_DITCH_FOR03 (hoạt cảnh `bridge_repair_sequence` 3 s, cùng quy trình cầu gãy Đồng Cỏ 8.2). **Lượt về:** RETURN_FOR03 qua cầu mương, không đi lại W03 hay G03.

### 9.4 FOR_04: "Kẻ chắn trên cầu độc mộc" (đơn sản xuất, dạy C01)

- **Kiện:** **3 bánh mì tự nấu** (9 lúa mì, Bếp Lv6, Balance 17.1). **Khách:** N_FOR04 Tiều phu. **Tuyến dẫn:** PATH_FOR04, đi qua cầu mương nên không đi lại W03 (bài đã thạo); đi phía Tây sân trại, cách G03 14 m. **Quái:** G04. **Thưởng:** không có quà đặc biệt.
- **Bố trí:** OBS_G04 (12;70) nhìn dọc thân cây thấy G04 đứng giữa cầu. Cầu dài 10 m, rộng 3 m, không có chỗ né ngang. Bãi đầu cầu 16 × 6 m nằm trong leash G04, có STUMP_FOR04. Biển hình: bơ → cà chua → Goblin nằm ngửa.
- **Lời giải có đồ (C01):** đứng ở bãi đầu cầu cho G04 phát hiện (8 m). Nó rời cầu xuống bãi. Ném Bơ rồi cà chua: nó trượt ngã, nằm 4 s (`C01.down_duration`) **tại chỗ trên bãi**. Từ bãi tới đầu cầu 2,8 m + cầu 10 m + 5 m ra khỏi leash = 17,8 m → 3,2 s < 4 s, dư 0,8 s.
- **Vì sao Fear thất bại:** Fear làm quái chạy xa player. Player ở phía Bắc nên G04 chạy **lên cầu, về đúng hướng mình cần đi**. Hết 3 s nó quay lại đuổi trong khi player đang đứng trên cầu một chiều, không né được. Cảnh này hài và dễ đọc, đúng câu "Fear chỉ đẩy nó đi" của World.
- **Lời giải không đồ:** dụ G04 xuống bãi, chạy vòng gốc cây để mình đứng giữa nó và cầu, dụ một đòn, Dash né. Trong 1,0 s `attack_recovery` player chạy 5,5 m. Goblin đuổi lại với chênh lệch 1,0 m/s, cần ≈ 3,7 s để tới 1,8 m. Lúc đó player đã qua cầu; G04 vượt leash 10 m (Z 93) trước khi bắt kịp nên bỏ. **Cần greybox** vì biên hẹp.
- **Học được:** C01 giữ quái **tại chỗ**, khác Fear đẩy quái **đi**. Vị trí của mình quyết định hướng Fear.
- **Thay đổi map:** không có. **Lượt về: Portal.** Túi tiều phu bị Vách Đá Nam và Khe Cây Đổ cô lập, và Portal không còn cooldown (C1). Sân tiều phu cách G04 13,4 m, ngoài leash, nên đủ điều kiện mở Portal. Quyết định này giữ World "—" và không mở đường cho FOR_05.

### 9.5 FOR_05: tự lên kế hoạch (W7)

- **Kiện:** đèn dầu. **Khách:** N_FOR05 Người gác rừng. **Tuyến dẫn:** PATH_FOR05 từ Sân Trạm đi Nam. **Quái:** W05A/B, H05, GM1.
- **Ba đoạn, có điểm nghỉ quan sát giữa mỗi đoạn:**
  1. **Sói + bụi:** module cặp FOR_02 xoay 270°. Đã kiểm: chạy thẳng 4 lần bị vồ; dụ né 0–1 lần; 1 Bơ 0 lần.
  2. **Lợn Lòi + rào yếu:** OBS_H05 (10,6 m). Dụ H05 húc vỡ FENCE_FOR05 (bài D04, vùng dụ 3 m có dấu móng).
  3. **Gấu Mật + cầu (30/11, trước là Goblin):** OBS_G05 (9 m), cầu ván 8 m. Đây là bài thi C01 sau bài học FOR_04: cà chua lẻ thì gấu chụp ăn, phải Bơ rồi cà chua cho nó trượt nằm 4 s; hoặc dụ xuống bãi và né như FOR_04 (không tốn quả).
- **Bộ đồ gợi ý (không bắt buộc):** 1 bơ + 2 cà chua đủ giải sạch cả ba đoạn. Mọi đoạn có lời giải không đồ (né, dụ lợn lòi, dụ Goblin).
- **Thay đổi map:** SHORTCUT_FOR05 và BRIDGE_RANGER mở (lượt về qua Bờ Ngóng). Người gác rừng nói câu gợi đường lên đỉnh (World 6). **EXIT_TO_SWAMP:** nếu đã Lv10 thì mở ngay trong lần giao; nếu chưa, NPC nói "Đường xuống đầm còn nguy, khi nào anh vững hơn (Lv10) tôi mở", và cổng tự mở lần đầu player tới sân với Lv ≥ 10.
- **Kiểm lối tắt (Đồng Cỏ 2.2):** SHORTCUT_FOR01/02/05 và BRIDGE_DITCH_FOR03 chỉ nối sân khách với Bãi Cây Đa hoặc Sân Trạm, là đất cũ. Không lối nào chạm vào khu của đơn sau: túi tiều phu bị cô lập; khu FOR_05 chỉ vào được qua PATH_FOR05 (rào FENCE_FOR05 còn nguyên, cổng chòi gác đóng tới khi giao).

### 9.6 FOR_06 (v3): kiện có mùi

- **Kiện:** thịt hun khói, **có mùi**. **Khách:** N_FOR06 Thợ đốt than, Rừng Nam. **Nhận sau FOR_05.**
- **Luật kiện có mùi (một câu):** khi mang kiện có mùi, quái có mũi (Sói, Lợn Lòi) phát hiện xa gấp `PARCEL_01.smell_detection_factor`; Goblin và Ong không đổi. HUD hiện icon mũi cạnh kiện; vòng phát hiện của Sói và Lợn Lòi trên màn hình vẽ rộng ra tương ứng.
- **Câu hỏi:** "Tuyến quen giờ thành tuyến cấm, đi đường nào?" Người chơi đã biết cả mạng đường sau năm đơn; kiện này đổi giá của từng lối.
- **Ba lối (mục 6.2):**
  1. **Lối A, Vành Đông rồi K2 (ngắn nhất, 121 m):** Sói WS1 ngửi thấy từ 15 m thay vì 10 m, tức sớm hơn 5 m đường; móc bụi BUSH_HOOK_WS khi đó cách điểm bị phát hiện hơn 15 m, vượt luật mật độ bụi 3.4. Chạy thường thì bị vồ. Lời giải: đặt vũng Bơ trên đường **trước** khi vào tầm, hoặc Bơ lúc nó bám gần.
  2. **Lối B, qua hang W05 và bãi lợn lòi (137 m):** cặp Sói W05 và H05 đều có mũi. H05 thấy từ 13,5 m, sớm hơn điểm dụ rào. Chỉ đi được nếu FENCE_S đã vỡ từ trước (người đã khám phá được thưởng) và còn Bơ cho cặp Sói.
  3. **Lối C, Vành Đông rồi K3 (145 m):** chỉ có Ong và Nhím, không con nào có mũi. Dài nhất và phải qua Nhím NH1 cuộn trong cổng đá: một Bơ dưới thân cho nó lăn theo rãnh dốc; cà chua vỡ trên gai, vô dụng.
- **Sai và sửa:** đi lối A như mọi khi, bị WS1 phát hiện sớm, không kịp tới móc bụi. Hồi sinh ở trạm; lần sau thấy vòng phát hiện to hơn từ OBS_K2 và chọn lại.
- **Thưởng:** theo Balance DELIVERY_01 (chưa cân lại, xem mục 14). **Thay đổi map:** thợ đốt than dựng cầu ván cạnh FORD_S (flag `bridge_ford_built`): hai tổ ong OF1, OF2 vẫn ở đó nhưng cầu có thành che, đi qua không bị bắn. Lối tới sân Boss và chòi gác từ phía Đông thành lối mở.

### 9.7 FOR_07 (v3): Boss Bạc Lưng

- **Kiện:** chìa cổng Nam (kiện thường). **Khách:** N_FOR07 Người giữ cổng Nam. **Nhận sau FOR_06.** Thay FOR_05 làm đơn mở EXIT_TO_SWAMP.
- **Boss:** BL, Balance `WOLF_ALPHA_FOREST_01`, sói đầu đàn lưng bạc, to gấp rưỡi Sói thường. Nằm giữa Trảng Bạc Lưng, chắn lối tới cổng. Không thanh máu, không bị giết (khung 2).
- **Đi từ quả ra mánh (khung 1):** người chơi chắc chắn có cà chua và bơ. Bạc Lưng làm từng quả một mình vô dụng và làm combo của hai quả thành cần thiết:
  - Cà chua một mình: nó hoảng, chạy `WOLF_ALPHA_FOREST_01.fear_flee_distance` rồi quay lại ngay, vẫn chắn lối.
  - Bơ một mình: Slow chỉ còn `slow_duration_factor` của bình thường; khi tỉnh táo nó **nhảy qua vũng nhầy** không dính.
  - Bơ trước, cà chua sau: đang hoảng thì nó chạy mù, giẫm vũng nhầy, té và nằm `C01.down_duration` (combo C01). Đây là cách duy nhất mở khóa.
- **Ba khóa.** Mỗi lần Bạc Lưng té vì C01 là mở một khóa; nó lùi về móc bụi kế tiếp, cổ có ba vòng lông sáng tắt dần cho biết còn mấy khóa.
  1. **Khóa 1, học:** Bạc Lưng một mình. Người chơi thử Bơ, thấy nó nhảy qua vũng; thử cà chua, thấy nó chạy rồi quay lại. Vũng nhầy còn trên đất `FX_SLOW.ground_lifetime`: cà chua khi vũng nằm giữa nó và hướng chạy trốn thì té.
  2. **Khóa 2, đặt trước:** nó đổi chỗ sang móc bụi B2 và bắt đầu đuổi. Phải dùng móc bụi cắt đuôi (bài FOR_01) để có thời gian đặt vũng trên lối nó sẽ chạy trốn, rồi mới ném cà chua.
  3. **Khóa 3, cả đàn:** WB1 và WB2 nhập cuộc. Một vũng Bơ trên lối hẹp giữa hai móc bụi làm chậm cả hai sói con (bài FOR_02: con sau giẫm nhầy con trước); cà chua vào Bạc Lưng khi nó chạy qua đúng vũng đó.
- **Mở đủ ba khóa:** Bạc Lưng tru một tiếng, dẫn hai sói con về hang phía Tây trảng. Từ đó ba con nằm ở cửa hang làm cảnh nền, không tấn công. Lối tới N_FOR07 mở.
- **Ném sai quả:** bí ngô, dưa hấu, chanh, nho chưa có ở thời điểm này. Ớt (nếu đã tìm): nó hắt hơi, không tính khóa.
- **Không kẹt vì hết quả:** mép trảng có TREE_AVO_08 (60;104), TREE_AVO_09 (42;124), TREE_AVO_10 (62;122), mỗi cây 2 bơ, và hai bụi cà chua dại RES_M2_TOMATO_B1 (39;112), RES_M2_TOMATO_B2 (63;118), mỗi bụi 2 quả; hồi lại sau `INTERACT_01.boss_arena_regrow`. Luật "đơn nào cũng có lời giải không tiêu đồ" **không áp** cho đơn Boss (khung 2).
- **Thua:** hồi sinh ở OBS_BOSS; khóa đã mở giữ nguyên trong lần vào map đó, rời map thì đặt lại.
- **Điểm quan sát:** OBS_BOSS (72;110), cách BL 22,1 m và sói con gần nhất 20,4 m, ngoài leash 18 m.
- **Thưởng và thay đổi map:** EXIT_TO_SWAMP mở nếu đã Lv10 (nếu chưa: người giữ cổng nói điều kiện, cổng tự mở khi đủ level). XP đơn Boss gấp rưỡi đơn thường (chưa cân, mục 14).

### 9.8 Mini Boss Lợn Nanh (v3, tùy chọn)

- **Ở đâu:** H_SB, Bãi Bò Lạc, canh chuồng Bò thứ hai sau FENCE_SB. Không đơn nào bắt gặp.
- **Balance:** `BOAR_TUSK_FOREST_01`. To hơn lợn lòi thường, nanh dài.
- **Mánh (một):** cú lao **xuyên bụi**: hàng bụi không chặn được nó, nên chạy vòng bụi như với Sói không thoát.
- **Một khóa, đi từ Bơ:** vũng Bơ trên đường lao làm nó **trượt dài** thêm `BOAR_TUSK_FOREST_01.slide_extra_distance`, không dừng được, tự húc sập FENCE_SB và rào chuồng phía sau. Bò được cứu (cage_cow_02_opened). Cà chua: nó hoảng nhưng chạy vòng về đúng chỗ, không mở được chuồng.
- **Sau khi mở:** Lợn Nanh nằm thở ở góc bãi, thành lợn lòi thường.

### 9.9 Loài thêm: Nhím Rừng và Gấu Mật (30/11/2026)

Anh yêu cầu 30/11: nhiều loài hơn với cùng 28 quái, nhìn là biết dùng quả gì, có con phải dùng hai quả (Master 6.10). Bốn Goblin đổi vai, **anchor giữ nguyên**; Sói, Lợn Lòi, Ong không đổi.

| Instance | Loài | Thay cho | Ở đâu, đơn nào gặp | Dấu hiệu | Lời giải | Ném sai |
|---|---|---|---|---|---|---|
| NH1 | Nhím Rừng | Goblin GS1 | Cổng đá K3: lối C của FOR_05, FOR_06, lối A của FOR_07 | Cục gai tròn nằm ở đầu rãnh dốc | Bơ dưới thân: lăn 6 m, cổng trống 5,0 s | Cà chua vỡ trên gai, nó cuộn chặt hơn |
| NH2 | Nhím Rừng | Goblin GT1 | Cổng Trại Trộm Gỗ (tùy chọn) | Như trên | Như trên | Như trên |
| GM1 | Gấu Mật | Goblin G05 | Cầu ván: lối A của FOR_05 | Mõm dính mật, thấy quả là há miệng; bước lên chỗ trơn thì loạng choạng | **Bơ rồi cà chua** (C01), nằm 4 s | Cà chua lẻ: chụp ăn, liếm mép |
| GM2 | Gấu Mật | Goblin GT6 | Giữ rương Trại Trộm Gỗ (tùy chọn) | Như trên | Như trên | Như trên |

- **Thứ tự gặp:** Nhím không nằm trên đơn nào trước FOR_05; người chơi thấy NH2 ở cổng trại từ Gò Kiểm Lâm ngay lần vào đầu. Gấu Mật GM1 đứng sau bài FOR_04 (học C01 trên Goblin), nên là **bài thi** của C01 chứ không dạy mới.
- **Gấu Mật không bao giờ là lối duy nhất:** FOR_05 còn lối B (Ong, Sói) và lối C (Ong, Nhím). Rương trại là phần thưởng tùy chọn.
- **Lối C của FOR_05 và FOR_06 giờ tốn một Bơ** (trước là "Khó": cà chua hoặc dụ Goblin ra khỏi cổng). Lối C của FOR_06 vẫn là lối sạch mùi: Nhím không có mũi.
- **Hình học:** Nhím dùng tầm 6 m và leash 3 m (nhỏ hơn Goblin 8 và 10), Gấu dùng đúng số Goblin, nên mọi phép kiểm khoảng cách cũ vẫn đạt; test tính lại.
- **Chưa làm:** chưa mô phỏng, chưa playtest. Cổng đá K3 và cổng trại cần nền dốc và rãnh lăn (art và greybox chưa có). Câu chuyện "Goblin nuôi gấu giữ rương" là em tự đặt.

### 9.10 Quái khắc chế lẫn nhau (30/11/2026)

Anh yêu cầu 30/11: quái khắc chế lẫn nhau để người chơi tự tìm lời giải, có dấu hiệu để thử; rà lại vị trí quái. Luật: Master 6.12. Số: `MONSTER_INTERACT_01`. Mọi lời giải bằng quả đã duyệt vẫn đúng; các cặp dưới đây là **lời giải thêm, không tốn quả**.

Rừng có **ba cặp**, mỗi luật một cách dùng. Không dời con quái nào; thêm hai vật.

| Cặp | Luật | Con gây ra → con hoặc vật chịu | Khoảng cách [số] | Giới hạn | Người chơi làm gì | Dấu hiệu tại chỗ | Chỉnh map |
|---|---|---|---:|---|---|---|---|
| T2 | 1 | Ong OC1 → Goblin G03 | 9,4 m | ≤ leash Goblin 10 m + tầm bắn ong 8 m | Cho G03 đuổi rồi chạy ngang hành lang sau trại, giữ Goblin giữa mình và tổ. Đạn ong trúng Goblin: nó sợ `MONSTER_INTERACT_01.bee_sting_fear_duration` | G03 mỗi lần đi ngang phía tổ thì rụt cổ, lấy tay che đầu. Một cọc gỗ cạnh cổng cắm đầy gai ong | Không dời. Thêm cọc gai ong ở (21;65) |
| T5 | 2 | Gấu Mật GM2 → tổ ong OB1 | 10,8 m | ≤ leash Gấu 10 m + `MONSTER_INTERACT_01.honey_switch_radius` 4 m | Cho gấu đuổi rồi chạy về phía tổ. Cách tổ 4 m gấu bỏ người, thò tay lấy mật `honey_raid_duration`; ong ùa ra rượt gấu `sting_flee_duration`. **Một lần dụ mở cả rương trại lẫn nút K1** | Gấu ngẩng mũi về tổ, liếm mép; ong bay vòng rộng hơn khi gấu nhìn | Không dời (biên 3,2 m). Thêm vệt mật vàng nhỏ giọt từ tổ OB1 tới giữa đường về trại |
| T6 | 2 | Sói WN1 → thịt khô | Giàn tới WN1 14,6 m | > detection Sói 10 m và ≤ `bait_throw_range` 7 m + `bait_smell_radius` 10 m | Lấy miếng thịt ở giàn, ném về phía hang. Thịt rơi trong 10 m của sói: sói bỏ hang ra ăn `bait_eat_duration` | Sói hếch mũi về phía giàn mỗi khi gió đổi; vệt mùi vẽ bằng lá bay từ giàn về hang | Thêm giàn `RACK_MEAT_DEN` ở (128;24), ngay OBS_DEN, một miếng (`bait_rack_stock`) |

- **Lần đầu tự diễn, Luật 2:** lần đầu người chơi tới OBS_GROVE khi GM2 ở anchor, gấu đứng dậy đi về phía tổ, ong bắn một phát cảnh cáo, gấu ôm mũi quay về nằm. Cờ `honey_demo_seen`.
- **Rà vị trí:** em đã tính khoảng cách mọi cặp Ong, Gấu, Sói, Goblin, Lợn Lòi trên map. Ngoài ba cặp trên không cặp nào trong tầm, vì các nút vốn được đặt tách nhau. Em giữ nguyên để không phá các bài đã duyệt.
- **Rủi ro em thấy:** T5 mở nút K1 mà không tốn cà chua, tức làm rẻ đi nút ong của các đơn đi qua K1. Đổi lại người chơi phải vào Trại Trộm Gỗ (tùy chọn) để kéo gấu ra. Nếu anh thấy rẻ quá, giảm `sting_flee_duration` từ 20 s xuống 10 s.

**T12, chọc tổ ong lớn (anh thêm 30/11).** Cả sáu tổ của Rừng là tổ lớn, **to gấp ba tổ Đồng Cỏ**. Quái da mềm có anchor trong `MONSTER_INTERACT_01.swarm_max_distance` 25 m quanh từng tổ [số]:

| Tổ | Quái kéo đàn ong tới được (khoảng cách anchor tới tổ) |
|---|---|
| OC1 | Goblin G03 9 m, G04 17 m |
| OC2 | Goblin G03 16 m, G04 17 m, Sói W03 23 m |
| OB1 | Gấu Mật GM2 11 m, Goblin GT3 23 m |
| OB2 | Gấu Mật GM2 19 m |
| OF1 | Gấu Mật GM1 20 m, Lợn Lòi H05 25 m |
| OF2 | Không con nào |

- **Lần đầu tự diễn:** lần đầu người chơi tới OBS_ONG_TRAI, một quả thông rơi trúng tổ OC1, đàn ong ùa ra đuổi con Goblin G03 đang đi ngang; G03 ôm đầu chạy vào trại rồi quay lại. Cờ `swarm_demo_seen`.
- **Không dời quái:** các tổ đã có ít nhất một quái da mềm trong tầm, trừ OF2. Em để OF2 trống làm ca "chọc tổ mà không có ai để đổ sang thì mình lãnh".

## 10. Điểm tài nguyên cố định (C9)

Hồi lại theo `resource_respawn_play_time` 300 s. Rương thường hồi lại (`chest_respawn` = true).

| ID | Tọa độ | Vật phẩm (A, mục 14) | Lý do đặt ở đó |
|---|---|---|---|
| TREE_AVO_01 | (117;50), hốc Đông Nam Sân Trạm | 2 bơ | Vùng an toàn: ai hết bơ trước FOR_02 vẫn có nguồn, không phải về thành |
| TREE_AVO_02 | (72;50), mép Bãi Cây Đa | 2 bơ | Ngã ba của mọi nhánh, ngoài đường dẫn |
| TREE_AVO_03 | (86;8), sau lều thợ săn | 2 bơ | Thưởng cho người đi vòng ra sau nhà |
| TREE_AVO_04 | (4;64), góc Tây Nam trại gỗ | 2 bơ | Ngay trước FOR_04 (cần Bơ cho C01) |
| TREE_AVO_05 | (64;74), Bờ Ngóng | 2 bơ | Thưởng cho người đi xem cổng Đầm Lầy |
| CAGE_COW_01 | (16;63,5), trong cổng trại | 1 Bò (cứu một lần, C7) | Bài "đứng làm việc cạnh quái" của FOR_03 |
| CHEST_FOR_01 | (114;14), góc sâu hang W01 | 3 cà chua + 2 bơ | "Rương trong hang sói": phải dùng Fear/C01 hoặc dụ Sói ra rồi cắt đuôi ở móc, quay lại khi nó đang tìm |
| **Nhánh phụ SB1 "Bãi Bò Lạc"** | Rẽ Nam từ Đường Gỗ tại (83;46) | | Thấy từ trục chính: con bò sau rào nứt, tiếng bò kêu |
| H_SB + FENCE_SB | Mục 7–8 | | Bài D04 làm lại trong rừng, tùy chọn |
| CAGE_COW_02 | (83;69,5), sau FENCE_SB | 1 Bò | Con bò thứ hai: hai bò lấp đầy `pen_capacity_start` 2, đủ sữa cho súp bí ngô (SWA_05) và phô mai (PEA_03) |
| CHEST_FOR_02 | (87;71), cạnh CAGE_COW_02 | 4 hạt lúa mì + 1 bình máu | Hạt lúa mì nối thẳng vào FOR_04 |

SB1 có ngay từ lần đầu vào map (Lv5). Chuồng hiện khóa với icon "cần Lv6" cho tới khi chăn nuôi mở (World 4.1). Phá rào làm trước được và giữ trạng thái.

### 10.1 Bốn khu tùy chọn (v2)

Không đơn nào bắt vào. Mỗi khu là một bài tự đặt bằng luật đã học, không có lời giải mẫu bắt buộc. Mở rương là tương tác Khóa 1 s, trúng đòn thì hủy (Master 3.6), nên phải tạo khoảng trống trước khi mở. Vị trí là A, **chưa mô phỏng như năm đơn chính: cần greybox**.

| Khu | Phạm vi | Quái | Phần thưởng | Lối vào | Bài tự đặt |
|---|---|---|---|---|---|
| Trại Trộm Gỗ | X 124–150, Z 58–84, hàng cọc gỗ | NH2, GT3, GM2 | RES_M2_CHEST_CAMP (147;80): `chest_forest_camp` | Cổng trại (137;58) có Nhím NH2 nằm chắn (một Bơ là lăn đi); hoặc **khe sau (151;80)** từ Lối Mép Đông, sau hàng bụi BUSH_HEDGE_CAMP (150–152; 60–84), cách rương 4 m, chỉ GM2 trong tầm | Bụi chặn tầm nhìn áp cho Goblin: lẻn sau hàng bụi, Bơ rồi cà chua (C01) lên Gấu Mật GM2 rồi mở rương; cà chua lẻ thì nó ăn. Vào cổng chính thì cả nhóm đống lửa cùng đuổi |
| Hang Sói Đôi | X 124–158, Z 2–32 | WN1, WN2 (v3: bỏ cặp trong) | RES_M2_CHEST_DEN (157;6): `chest_forest_den` | Lối Hang (128;40) → OBS_DEN (128;24) | Hai cặp Sói, một móc bụi BUSH_HOOK_N1 (139–145; 9–16) ở giữa. Cắt đuôi cặp ngoài ở móc thì ra ngay trước miệng hang trong: phải còn Bơ hoặc Bom bơ cho cặp thứ hai |
| Vườn Bơ Ong (v3: thành nút K1 trên Vành Đông, không còn là ngõ cụt) | X 140–158, Z 86–99 | OB1, OB2 | TREE_AVO_06 (150;92), TREE_AVO_07 (154;93): 2 bơ mỗi cây, hồi lại | Lối Mép Đông (152;48) → (156;54) → OBS_GROVE (156;80) | Hái là Khóa 1 s giữa hai tổ ong bắn chéo (bài D03 nâng cấp): đọc nhịp, Fear một con, hoặc Bom cà chua |
| Bãi Bò Lạc (v1, SB1) | X 76–90, Z 50–66 | H_SB | CAGE_COW_02, CHEST_FOR_02 | Rẽ Nam từ Đường Gỗ tại (83;46) | Bài D04 trong rừng (bảng trên) |

| Điểm | Vị trí | Thấy gì | Quái gần nhất |
|---|---|---|---|
| OBS_HUB | (136;44) | Ba vùng, cờ trại, vách hang | NH2, 16,0 m |
| OBS_CAMP | (137;48) | Cổng trại, Nhím nằm chắn, khói lửa | NH2, 12,2 m |
| OBS_DEN | (128;24) | Hang ngoài, móc bụi, miệng hang trong; giàn thịt khô của thợ săn ngay cạnh (mục 9.10) | WN1, 14,6 m |
| OBS_GROVE | (156;78) | Hai cây bơ, hai tổ ong, khe sau trại | OB1, 12,2 m |
| OBS_HERB | (8;41) | Bãi Vườn Thuốc Hoang, lợn lòi, rào | H_N2, 10,4 m |
| OBS_ONG_TRAI | (28,5;62) | Hành lang sau trại, hai tổ ong | OC1, 8,3 m |
| OBS_K2 | (136;110) | Hang sói lạc, móc bụi | WS1, 17,1 m |
| OBS_K3 | (138;122) | Cổng đá, Nhím cuộn chắn, rãnh dốc | NH1, 13,0 m |
| OBS_FORD | (92;118) | Bãi cạn, hai tổ ong hai bờ | OF1, 11,2 m |
| OBS_BOSS | (72;110) | Trảng Bạc Lưng, Boss, ba móc bụi, cây bơ ở mép | WB2, 20,4 m |

Lối Mép Đông chạy sau hàng bụi của trại (cách GM2 11 m, có bụi chắn tầm nhìn). Trại và Hang Sói Đôi không nối tắt tới khách nào: Trại bị rừng rậm ngăn với tuyến FOR_05; Hang Sói Đôi bị vách Bắc hang W01 ngăn với sân thợ săn. Từ v3, Lối Mép Đông là đoạn Vành Đông của mạng đường (mục 6.1).

## 11. Khách cho đơn bảng

**Đơn bảng buộc qua một đoạn quen (Master 12.10, anh chốt 29/11).** Trong lúc player mang đơn bảng gửi một khách, cổng sân do chính khách đó mở sẽ đóng; giao hoặc hủy thì mở lại. Cầu, rào đã vỡ và cổng của khách khác giữ nguyên. Thời gian Gấp = `rush_time_factor` (2 × chạy thuần tuyến dẫn + 60 s), tính từ trạm.

| Khách | Cổng đóng khi mang đơn | Tuyến dẫn | Quái chắc chắn gặp | Dài | Thời gian Gấp |
|---|---|---|---|---:|---:|
| Thợ săn | SHORTCUT_FOR01 | PATH_HUB + PATH_FOR01 | W01 | 110 m | 2 × 20 + 60 = 100 s |
| Bà lang | SHORTCUT_FOR02 | PATH_HUB + MAIN + PATH_FOR02 | W02A, W02B | 170 m | 2 × 31 + 60 = 122 s |
| Trưởng trại gỗ | GATE_CAMP_N, cổng Bắc trại tại (10;52), sau cầu mương | PATH_HUB + MAIN + PATH_FOR03 | W03, G03 | 177 m | 2 × 32 + 60 = 124 s |
| Tiều phu | Không có cổng | PATH_HUB + PATH_FOR04 | G04 | 206 m | 2 × 37 + 60 = 134 s |
| Người gác rừng | SHORTCUT_FOR05 (BRIDGE_RANGER là cầu, giữ nguyên nhưng dẫn tới cổng này) | PATH_HUB + PATH_FOR05 | W05A, W05B, H05, GM1 | 147 m | 2 × 27 + 60 = 114 s |

- GATE_CAMP_N là cổng mới ở v2: cổng chốt của trại gỗ ở đầu Nam BRIDGE_DITCH_FOR03, mở cùng lúc dựng cầu. Khi mang đơn bảng gửi tiều phu, cổng này mở bình thường (đơn không gửi trưởng trại).
- FENCE_FOR05 đã vỡ giữ vỡ: ở đơn bảng, đoạn Lợn Lòi chỉ còn né cú lao.
- Mẫu đơn sản xuất hợp vùng: salad vườn (bà lang), bánh mì (tiều phu), phô mai (người gác rừng, sau khi có bò).

## 11.1 Art direction (cho họa sĩ)

Viết cho họa sĩ concept và môi trường. Nhãn A (30/11/2026): đề xuất, chưa có concept art để kiểm. Phong cách chung ở Master 14.1 (low poly cel shading). Mỗi map có **một thời điểm trong ngày cố định**, không có chu kỳ ngày đêm. Màu hiệu ứng trạng thái (Fear, Slow, Stun, Ướt, Sleep) giống nhau ở mọi map, nên nền map không dùng các tông đó ở độ bão hòa cao.

**Vibe một câu:** Bước vào một khu rừng già quá lớn so với mình: im, mát, và có thứ gì đó đang nhìn từ sau bụi.

**Ba hình ảnh phải có trong concept:**

1. Con đường mòn hẹp chui vào dưới tán, các tia nắng xuyên tán thành cột sáng, bụi lơ lửng trong cột sáng. Người chơi bé xíu dưới thân cây.
2. Hai con Sói xám bạc lướt giữa các thân cây ở xa, chỉ thấy lưng và mắt vàng. Trước mặt là một bụi rậm đủ to để nấp.
3. Trại Trộm Gỗ: gỗ xẻ chất đống, lưỡi cưa cắm trên gốc cây, lửa trại cam giữa nền xanh tối.

**Bảng màu (tỉ lệ diện tích trên màn hình):**

| Vai | Màu | Mã gợi ý | Tỉ lệ |
|---|---|---|---|
| Nền chính | Xanh rêu đậm | #2F5D3A | 50% |
| Nền phụ | Nâu thân gỗ, xanh ngọc tối của bóng | #5B4636, #1F3D36 | 30% |
| Điểm nhấn | Cam nấm, lửa trại, mắt sói | #F2994A | 8% |
| Ánh sáng | Vàng chanh của tia nắng | #E8F0A0 | 12% |

**Ánh sáng và thời điểm:** Giữa trưa nhưng tán che gần kín, nên ánh sáng là các cột nắng rời rạc trên nền bóng râm xanh. Độ tương phản sáng tối cao. Không thấy trời, trừ ở Gò Kiểm Lâm và các bãi trống.

**Chất liệu và hình khối:** Hình khối thẳng đứng và to: thân cây cỡ ba người ôm, rễ nổi, dương xỉ, nấm cam mọc trên gỗ mục. Bụi rậm có hình khối tròn đặc và màu xanh sáng hơn tán để người chơi nhận ra chỗ nấp.

**Khác các map kia ở đâu:** Map duy nhất không thấy đường chân trời. Đồng Cỏ là chiều ngang và mở; Rừng là chiều dọc và khép. Tông lạnh xanh, nhưng lạnh vì bóng râm chứ không vì thời tiết (khác Đỉnh Gió).

**Không vẽ (để khỏi trùng map khác):** Đồng cỏ rộng, đá trần, nước đọng, sương dày kiểu đầm lầy, ánh lân tinh.

**Ràng buộc đọc gameplay:** Nền tối nên Sói có lông xám bạc và viền sáng mỏng; mắt vàng là thứ thấy đầu tiên. Bụi nấp được phải khác màu với bụi trang trí. Khi người chơi khuất sau bụi, bụi mờ đi (Tóm tắt mục 5, điểm 1).

## 12. Cờ lưu

| Flag | Ban đầu | Khi đổi |
|---|---|---|
| station_forest_discovered | false | Lần đầu vào map |
| delivery_FOR_0x_completed / reward_FOR_0x_claimed | false | Commit giao (một transaction) |
| shortcut_FOR01_open / shortcut_FOR02_open / shortcut_FOR05_open | false | Giao FOR_01 / FOR_02 / FOR_05 |
| gate_camp_n_open | false | Cùng lúc `bridge_ditch_FOR03_built` |
| board_gate_closed_<khách> | false | Runtime, không ghi save: true khi đang mang đơn bảng gửi khách đó (Master 12.10) |
| chest_M2_camp_last_taken / chest_M2_den_last_taken / tree_avo_06/07_last_taken | null | Đồng hồ chơi lúc lấy |
| bridge_ditch_FOR03_pending → bridge_ditch_FOR03_built | false | Commit FOR_03 → hết hoạt cảnh (load giữa chừng thì hoàn tất, không cấp lại thưởng) |
| bridge_ranger_open | false | Giao FOR_05 |
| swamp_gate_open | false | FOR_07 đã giao **và** Lv ≥ 10 (v3; kiểm lúc giao và lúc vào Trảng Bạc Lưng) |
| fence_herb_broken / fence_s_broken (v3) | false | Cú húc hợp lệ |
| bridge_ford_built (v3) | false | Giao FOR_06 |
| boss_forest_locks_open (v3) | 0 | Runtime trong một lần vào map: 0–3; không ghi save |
| boss_forest_yielded (v3) | false | Mở đủ ba khóa; ghi save, Boss thành cảnh nền |
| miniboss_forest_done (v3) | false | Lợn Nanh húc sập rào chuồng |
| fence_FOR05_broken / fence_SB_broken | false | Cú húc hợp lệ |
| cage_cow_01_opened / cage_cow_02_opened | false | Hoàn tất tương tác Khóa (một lần, C7) |
| chest_FOR_0x_last_taken / tree_avo_0x_last_taken | null | Đồng hồ chơi lúc lấy |

Load: đọc flag trước khi bật collision, nav và marker, giống Đồng Cỏ 13.

## 13. Ca nghiệm thu bắt buộc

1. Vào từ Đồng Cỏ xuất hiện đúng (116,5;44); từ trạm xuất hiện đúng (108;40). Không quái nào trong 12 m, không bị đuổi tới Sân Trạm.
2. Bụi cao ≥ 1,8 m: player đứng sau bụi không bị phát hiện và không chọn được quái sau bụi làm mục tiêu ném. Đá thấp 0,8 m không chặn LOS.
3. FOR_01 không có Bơ: chạy liền vào móc thì W01 hiện ? trong ≤ 3 s, 10/10 lần không bị vồ. Khựng 0,3 s rồi Dash cũng thoát.
4. Đi lối trên L1 không bị phát hiện trước cửa hang (quét: không có điểm nào ≤ 10 m mà thấy được qua cửa sổ đá thấp).
5. FOR_02 chạy thẳng không Bơ bị vồ ≥ 3 lần; một Bơ đúng lúc thì 0 lần; vùng nhầy làm chậm cả con theo sau.
6. Spam Dash (30 và 60 FPS) không thoát được FOR_02 mà không bị vồ.
7. FOR_03: Bơ lên G03 khi đang mở chuồng thì bị ngắt; Fear hoặc C01 thì mở xong. Trúng đòn giữa chừng không mất chuồng.
8. FOR_04: Fear khi G04 ở giữa mình và cầu làm nó chạy lên cầu rồi quay lại; C01 trên bãi cho qua cầu kịp trước 4 s.
9. Không có điểm né ngang trên BRIDGE_LOG_FOR04 (Dash ngang bị gờ chặn, không rơi nước).
10. FENCE_FOR05 và FENCE_SB: đứng trong vùng dụ thì cú húc vỡ rào; rào giữ trạng thái qua load.
11. Mỗi khách nằm ngoài leash: Sói/Goblin đuổi tới gần khách đều bỏ trước khi player giao.
12. Lối tắt chỉ mở bằng commit giao tương ứng; đi ngược từ thành không tới được sau FENCE_FOR05 hay túi tiều phu.
13. EXIT_TO_SWAMP đóng khi Lv < 10 dù đã giao FOR_05; mở khi đạt Lv10 và vào sân chòi gác; thấy được từ Bờ Ngóng trước khi mở.
14. Chuồng đầy báo đúng, không mất bò; cứu bò idempotent khi save/load.
15. Đơn Gấp đúng thời gian bảng mục 11 tính từ trạm.
16. (v2) Lần vào đầu tiên: cả 28 quái có mặt; đứng ở OBS_HUB 10 s không bị phát hiện; chạy hết PATH_HUB không quái nào hiện !.
17. (v2) Mang đơn bảng gửi thợ săn: SHORTCUT_FOR01 đóng, marker dẫn qua cửa hang W01; giao hoặc hủy thì cổng mở lại. Đang đứng trong sân thì cổng không đóng.
18. (v2) Trại Trộm Gỗ: đi Lối Mép Đông sau hàng bụi không bị GT3, GM2 phát hiện; mở rương khi GM2 đang nằm vì C01 thì xong, khi nó còn đuổi thì nút Action không bật.
19. (v2; v3 chỉ còn một cặp) Hang Sói Đôi: cắt đuôi cặp WN1, WN2 ở BUSH_HOOK_N1 rồi mới tới rương. Câu cũ về hai cặp không còn áp dụng: hai cặp không cùng đuổi nếu player không chạy thẳng qua cả hai miệng hang.
20. (v2) Không khu tùy chọn nào cho đường tới khách mà bỏ qua thử thách của đơn (đi thử từ cả ba khu).
21. (v3) Mạng đường: từ SPAWN đi tới từng khách theo mọi lối ở bảng 6.2; mỗi lối chỉ hiện ! ở đúng các quái đã khai. Đi hết các đoạn "Mở" không quái nào hiện !.
22. (v3) FOR_02 lối B: dụ H_N2 húc vỡ FENCE_HERB từ điểm dụ; tới bà lang không tiêu quả nào.
23. (v3) FOR_03 lối B: qua hành lang hai tổ ong không trúng đạn khi đọc đúng nhịp; vào trại bằng cổng Nam mà G03 không hiện !.
24. (v3) FOR_05: giao được bằng cả ba lối A, B, C; lối B qua WS1 bằng móc bụi không tiêu quả.
25. (v3) FOR_06 kiện có mùi: trên lối A, WS1 hiện ! khi player cách 15 m; chạy thường không tới kịp móc bụi; đặt vũng Bơ trước thì qua. Trên lối C không Sói hay Lợn Lòi nào hiện !.
26. (v3) Boss khóa 1: Bơ một mình, Bạc Lưng nhảy qua vũng; cà chua một mình, nó chạy rồi quay lại; Bơ rồi cà chua, nó té và một vòng lông tắt.
27. (v3) Boss khóa 3: hai sói con cùng chậm trên một vũng; mở đủ ba khóa thì cả ba con về hang và không tấn công nữa, kể cả sau khi thoát và vào lại map.
28. (v3) Boss: dùng hết quả trong sân, chờ cây bơ và bụi cà chua mọc lại, vẫn hoàn thành được. Thua giữa chừng: khóa đã mở giữ nguyên.
29. (v3) Mini Boss Lợn Nanh: lao xuyên hàng bụi; vũng Bơ trên đường lao làm nó trượt, sập FENCE_SB và rào chuồng; Bò được cứu.
30. (v3) Sau FOR_06: cầu ván cạnh bãi cạn có mặt; đi qua không bị OF1, OF2 bắn.
31. (30/11, loài thêm) Cổng đá K3: cà chua vào NH1 không có tác dụng; Bơ dưới thân làm nó lăn 6 m và cổng trống đủ để đi qua.
32. (30/11, loài thêm) Cầu ván FOR_05: cà chua lẻ vào GM1 bị ăn; Bơ rồi cà chua làm nó nằm 4 s; dụ xuống bãi và né vẫn qua được không tốn quả.
33. (30/11, khắc chế) OC1 bắn trúng G03 đang đuổi: G03 sợ 3 s, người chơi không mất máu.
34. (30/11, khắc chế) GM2 đang đuổi mà vào 4 m quanh tổ OB1 thì bỏ người; 2 s sau ong rượt gấu, cả rương trại và nút K1 không còn quái trong 20 s.
35. (30/11, khắc chế) Thịt khô ném rơi trong 10 m của WN1: sói ra ăn 6 s. Đứng ở giàn (128;24) tay cầm thịt: sói không phát hiện.


## 14. Tham số cần thêm vào Balance và câu hỏi mở

> **Trạng thái 26/11 (v2.1):** mọi tham số và luật đề xuất dưới đây đã được gộp vào Balance v2.1 (mục 2, 4, 11.1 `INTERACT_01`) và Master v2. Số trong Balance thắng nếu khác bảng này.

### 14.1 Tham số cần thêm (đề xuất A)

| Key | Giá trị | Lý do |
|---|---|---|
| `INTERACT_01.harvest_action_duration` | 1,0 s | Hái là Khóa (Master 3.6) nhưng Balance chưa có số. Bằng "mở chốt 1 s" mà FX_STUN đã giả định |
| `INTERACT_01.chest_open_duration` | 1,0 s | Như trên |
| `INTERACT_01.cage_open_duration` | 1,5 s | Phải lớn hơn 1,35 s (thời gian Goblin bị Slow đánh trúng từ 3,9 m) để Slow **không** đủ, và nhỏ hơn cửa sổ Fear 3 s / C01 4 s để Fear và C01 đủ. Đây là lý do bài FOR_03 có nghĩa |
| `RESOURCE.avocado_tree_yield` | 2 bơ | Đủ cho một lần Bơ + dự phòng; 5 cây × 2 = 10 bơ/chu kỳ, ít hơn trồng (3/hạt) nên farm vẫn có giá trị |
| `RESOURCE.chest_common_forest` | Mục 10 | Balance chưa có bảng loot rương |
| `WOLF_FOREST_01.melee_hit_distance` | 2,0 m | Balance có cho Goblin nhưng thiếu cho Sói. Đặt bằng `attack_start_distance` như Goblin |

### 14.2 Luật cần Master v2 xác nhận

1. **Hành vi khi mất LOS** (mục 3.3): chạy tới LKP, không đoán hướng; khi search và nhìn quanh vẫn phát hiện được. Mọi chứng minh bụi dựa trên luật này. Nếu Master chọn "đoán hướng chạy", móc bụi phải sâu hơn (cần mô phỏng lại).
2. **Sói di chuyển trong lúc lấy đà:** mô phỏng giả định Sói vẫn bám theo ở `chase_speed` trong 0,25 s đầu của `attack_windup` rồi khóa hướng. Nếu quái đứng yên khi lấy đà thì chạy thẳng sẽ né được mọi đòn của Sói và Goblin, và phép kiểm tốc độ ở Balance 1 mất ý nghĩa.
3. **`return_home_speed` cho mọi loài:** Balance chỉ có cho Tê Giác. Spec này tránh dựa vào nó, nhưng cửa sổ "cắt đuôi rồi quay lại" (CHEST_FOR_01) phụ thuộc vào số này.

### 14.3 Mâu thuẫn và chỗ chưa đủ trong World/Balance

- `pack_size` = 2 so với "1 Sói" ở FOR_01/FOR_03 (World 5.1): xử lý ở 8.1.
- "Goblin tuần" ở FOR_03 không có tham số tuần: G03 đứng canh.
- Leash Sói 18 m + `give_up_player_distance` 14 m làm cuộc đuổi tự kết thúc sau ≈ 18 m khi chạy **ra xa** hang. Ở FOR_02/FOR_05, nếu dùng Bơ thì mô phỏng thường kết thúc bằng leash ngay tại móc, không phải bằng bụi. Móc bụi được đặt đúng mép leash nên người chơi vẫn thấy "khuất bụi là thoát". Nếu playtest muốn bụi đóng vai chính rõ hơn, nâng leash Sói lên 22–24 m (khách vẫn ngoài: gần nhất là 28 m).
- World 2 gợi ý khung 100 × 90; spec dùng 120 × 100 (vẫn trong khoảng World cho phép), lý do ở 3.1.

### 14.4 Ghi chú v2 (30/11/2026)

- Rương mới cần Balance: `chest_forest_camp` (4 bơ + 2 bình máu), `chest_forest_den` (4 bơ + 1 bình chạy nhanh). Đã thêm vào `INTERACT_01`.
- (Đã thay ở v3: Rừng 28 quái, Đồng Cỏ 20.) Ghi chú cũ: số quái 25 thấp hơn Đồng Cỏ (30) có chủ đích: Sói nguy hiểm hơn Goblin từng con (nhanh hơn player kể cả có bình), và cặp Sói đã lấy 2 tim nếu chạy thẳng.
- Ba khu tùy chọn mới chưa được mô phỏng 2D như năm đơn chính. Thứ cần đo ở greybox: hàng bụi trại có che hết Lối Mép Đông không; khoảng cách móc bụi N1 tới miệng hang trong có đủ để cặp trong chưa thấy player khi cặp ngoài còn đuổi.
- PATH_HUB thêm 40 m (7 s) vào mỗi chuyến. Nếu playtest thấy thừa, dời trạm lên Gò Kiểm Lâm (Master 3.7.3 chỉ yêu cầu trạm ở đường vào map).

### 14.4b Ghi chú lớp v3 (30/11/2026)

- **Chỉ kiểm hình học.** Mọi nút canh mới (H_N2, OC1/OC2, K1, K2, K3, bãi cạn, FENCE_S) và cả sân Boss chưa mô phỏng đuổi bắt như năm đơn lõi. Test chỉ chứng minh: đoạn mở ngoài tầm quái, đoạn có nút lọt đúng tầm quái đã khai, khách ngoài leash.
- **Biên mỏng:** RETURN_FOR02 cách H_N2 đúng 10,0 m (tầm 9); PATH_FOR03 cách OC1 9,0 m (tầm 8); E_N5B cách GM1 9,1 m (tầm 8); E_CONG_NAM cách G03 8,5 m (tầm 8). Đều có rừng rậm hoặc tường trại chắn tầm nhìn, nhưng cần xem lại trên greybox.
- **FENCE_S chưa theo module đã kiểm:** H05 chỉ cách rào 4 m (module chuẩn là 9 m, điểm dụ cách anchor 7,5 m). Cần mô phỏng riêng hoặc dời rào.
- **Lối B của FOR_05 có thể rẻ quá:** hai nút ong và một sói lẻ, so với lối A có cặp Sói, Lợn Lòi và Goblin. Nếu playtest thấy ai cũng đi lối B, thêm một ong ở K1 hoặc biến WS1 thành cặp.
- **Sau FOR_06 có cầu ở bãi cạn** nên lối Đông tới chòi gác và sân Boss thành lối mở. Đây là phần thưởng có chủ đích, nhưng nó làm FOR_05 dạng đơn bảng dễ đi; đơn bảng gửi người gác rừng vẫn đóng SHORTCUT_FOR05 (mục 11), chưa đóng cầu bãi cạn.
- **Boss:** thời lượng một khóa, cửa sổ ném cà chua khi vũng còn trên đất, và việc hai sói con có che mất Boss không đều là số đoán (Balance `WOLF_ALPHA_FOREST_01`, toàn nhãn A).
- **Chưa cập nhật:** World (chuỗi đơn, lịch mở cửa Nam theo FOR_07), XP và vàng của FOR_06, FOR_07 trong Balance, bảng đơn bảng mục 11 cho hai khách mới. Làm khi anh duyệt mẫu.

### 14.4c Ghi chú loài thêm (30/11/2026)

| Em tự quyết | Vì sao | Nếu anh muốn khác |
|---|---|---|
| Đổi vai bốn Goblin (GS1, GT1, G05, GT6), không đổi Sói | Sói của Rừng đều gắn với bài móc bụi và kiện có mùi đã kiểm; Goblin ở cổng đá, cầu và trại là các nút đơn giản, đổi không làm hỏng bài nào | Muốn bớt Sói thì phải thiết kế lại bài móc bụi của con đó |
| Gấu Mật dựng trên AI Goblin, không phải Lợn Lòi như em báo lúc đầu | Hai chỗ đặt gấu (cầu, rương) đều là chỗ của Goblin; dùng số Goblin thì không phải kiểm lại hình học | Dựng trên Lợn Lòi thì cần bãi lao 10 m, cầu không đủ chỗ |
| Goblin của Rừng còn 3 con (G03, G04, GT3) | Giữ tổng 28 | Thêm lại Goblin thì phải bỏ loài khác hoặc tăng tổng |

### 14.5 Cần greybox/playtest

Camera khi vòng qua móc bụi (bụi che player); biên 0,8 s của C01 ở FOR_04; lời giải dụ né không đồ ở FOR_04 (biên hẹp); cảm giác "khựng 0,3 s" ở FOR_01 trên cảm ứng thật; vùng nhầy Bơ có thật sự trúng con thứ hai khi hai con không chạy thẳng hàng; navmesh Sói có cắt góc móc bụi hay không (mô phỏng cho Sói đi đường thẳng khi còn LOS).
