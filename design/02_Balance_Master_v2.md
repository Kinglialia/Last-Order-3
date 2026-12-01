# CHUYẾN HÀNG CUỐI CÙNG — BALANCE MASTER v2

**v2.4 · 30/11/2026 (hoàn thiện M2–M5, cảm giác ném) · Nơi duy nhất chứa con số.** Luật ở `01_GDD_Master_v2.md`, tọa độ ở Map Spec. Thay đổi so với bản gốc: `00_README_Changelog.md`.

## 0. Cách dùng

- Nhãn: **K** đã chốt · **B** baseline đã playtest/đồng ý thử · **A** đề xuất cho build playtest, có lý do ở cột cuối · **TBD** chưa có.
- Giá trị K/B của bản gốc được giữ nguyên trừ khi cột Lý do ghi "đổi" kèm mã Changelog (C#/R#).
- Vòng đời: A → playtest → anh nâng B/K. Claude Code không tự nâng A lên B/K.
- Đơn vị: m, s, m/s, %, Gold, XP. Khoảng cách đo ngang XZ giữa gốc actor (không cộng độ cao bay).
- Mọi key xuất ra config, tên key trùng bảng này (Master v2 16.4).

---

## 1. Player — PLAYER_01

| Key | Giá trị | Đơn vị | Nhãn | Lý do |
|---|---:|---|---|---|
| courier_height | 1,6 | m | K | |
| body_radius | 0,35 | m | A | Vai 0,7 m. Dùng cho luật chắn thân (mục 2): khe giữa hai thân/vách < 0,7 m thì player không lọt |
| min_run_speed | 2 | m/s | B | bản đã playtest |
| run_speed | 5,5 | m/s | B | thông số gốc; trang bị/bình cộng thêm |
| acceleration | 18 | m/s² | B | |
| deceleration | 22 | m/s² | B | |
| turn_speed_deg | 720 | °/s | B | |
| joystick_deadzone | 0,15 | tỷ lệ | B | |
| dash_distance | 3,5 | m | B | |
| dash_duration | 0,25 | s | B | |
| dash_cooldown_from_start | 3,0 | s | B | |
| dash_damage_protection | 0,20 | s | B | |
| dash_pass_through_enemy | false | | K | |
| target_acquisition_radius | 11 | m | A (đổi từ 10 K) | Phải lớn hơn tầm ném lớn nhất có trang bị: cà chua 8 + Găng sắt 2 = 10 → 11 |
| auto_approach_timeout | 0,75 | s | K | |
| auto_approach_path_limit | 2 | m | K | |
| health_hearts_start | 3 | tim | K | đổi tên từ health_hearts_meadow (giá trị không đổi) |
| levels_per_heart | 5 | level | A | +1 tim ở Lv5/10/15 = đúng lúc vào vùng mới (World 4) |
| max_hearts_cap | 6 | tim | A | 6 tim vừa một hàng HUD trên mobile; Lv20 không thêm |
| new_heart_filled | true | | A | Tim mới thêm vào ở trạng thái đầy; lên level là phần thưởng, không phải khoảng trống |
| standard_enemy_hit_damage | 0,5 | tim/đòn | K | |
| hit_protection_after_damage | 0,5 | s | B | |
| hit_recoil_distance | 0,5 | m | B | |
| hit_recoil_duration | 0,15 | s | B | |
| blocked_hit_extends_protection | false | | K | |
| blocked_hit_adds_recoil | false | | K | |
| city_entry_full_heal | true | | A (C2) | Vào thành bằng mọi đường → hồi đầy. Thay toàn bộ key city_park_* |
| respawn_heal_to_current_max | true | | K | |
| death_gold_penalty | 0 | Gold | K | |
| death_xp_penalty | 0 | XP | K | |
| refund_used_items_after_death | false | | K | |
| fruit_damage_to_enemy | 0 | | K | |
| low_health_warning_threshold | 0,5 | tim | K | Master 4.7 gốc: ½ tim thì viền đỏ |

**Kiểm tốc độ (giữ phép tính gốc):** tốc độ trung bình lý thuyết = (dash_distance + run × (cooldown − duration)) / cooldown.

| Cấu hình player | Trung bình | Quái chủ lực cần nhanh hơn |
|---|---:|---|
| Gốc | 6,21 m/s | Goblin 6,5 (M1) |
| Giày sắt (+20% Dash → 4,2 m) | 6,44 m/s | Goblin 6,5 (M1) — vẫn chậm hơn |
| Giày sắt + bình chạy nhanh (+12% → 6,16) | 7,05 m/s | Sói 7,2 (M2) · Lính gác 7,4 (M5) |

Bình chạy nhanh vẫn làm player **nhanh hơn Goblin M1** (7,05 > 6,5). Chấp nhận có chủ đích: bình tốn vàng, có thời hạn, và Đồng Cỏ là vùng đã "tốt nghiệp" khi người chơi có tiền mua bình; các vùng mới vẫn thỏa ràng buộc.

## 2. Nhận biết chung

| Key | Giá trị | Nhãn | Lý do |
|---|---|---|---|
| distance_metric | XZ giữa gốc actor | A | nâng từ P; một luật đo |
| detection_los_required | true | B | |
| initial_detection_angle | 360° | A | nâng từ P: chưa có stealth theo góc; Lính gác dùng vòng đèn lồng = bán kính phát hiện (Master v2 6.7) |
| alert_can_attack | false | B | |
| search_duration | 2,0 s | A | nâng từ P |
| look_around_before_return | 1,0 s | A | Thời gian nhìn trái/phải trước khi về (Master 6.1.1) |
| give_up_distance_hold | 1,0 s | A | Mọi loài: ngưỡng phải vượt liên tục 1 s mới bỏ rượt, tránh rượt–bỏ lặp ở mép ranh |
| attack_after_status_end | wind-up mới | B | |
| npc_damage | 0 | A | không quái nào gây damage NPC |
| enemy_gold_or_xp_drop | 0 | K | |
| immune_eating_alarm_radius | 6 m | A | Gần bằng tầm phát hiện các loài (6–9 m): báo động nhóm đang đứng cạnh, không cả map |
| map_entry_no_enemy_radius | 12 m | A | Điểm spawn/trạm không có quái trong 12 m (> mọi detection) |
| lost_los_behavior | chạy tới điểm thấy player lần cuối (LKP), search tại đó | A | Không đoán hướng chạy: nấp sau bụi/vách là lời giải đọc được. Trong lúc search và nhìn quanh vẫn phát hiện lại nếu thấy player (Master 6.1.1) |
| return_home_speed | 3,0 m/s | A | Mọi loài khi về chỗ (sau bỏ rượt, sau hiệu ứng). Ngoại lệ: Tê Giác 2,0 (`RHINO_HILLS_01.return_walk_speed`), Lính tuần về ở `patrol_speed` |
| move_during_windup | false (đứng yên khi lấy đà) | A | Mọi loài đứng yên trong wind-up để đòn đọc được. Ngoại lệ: Sói bám theo trong `WOLF_FOREST_01.windup_tracking` rồi khóa; lợn lòi chạy húc là chính đòn |
| body_block_gap | 0,7 m | A | = 2 × `PLAYER_01.body_radius`. Thân quái là vật cản tròn bán kính `body_radius`; khe hẹp hơn thì chắn. Quái đang nằm (té, ngủ) vẫn chắn như lúc đứng |
| blind_cannot_alert_allies | true | A (R1) | Quái đang Blind không thấy gì nên không đánh thức bạn ngủ và không thổi tù và; đang đi đánh thức thì dừng |
| dash_dodgeable | true (mặc định mọi đòn) | K | Cờ từng đòn (Master 3.4.2); spec loài chỉ khai báo ngoại lệ. v2 chưa có đòn ngoại lệ |

## 3. Quái Đồng Cỏ

### 3.1 GOBLIN_MEADOW_01 (dùng lại ở Rừng và Đầm Lầy với cùng số)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | B | |
| initial_alert_duration | 1 s | K | |
| chase_speed | 6,5 m/s | B | |
| attack_start_distance | 1,8 m | B | |
| melee_hit_distance | 1,8 m | A | nâng từ P |
| attack_windup | 0,7 s | B | |
| aim_locked_last | 0,3 s | B | |
| attack_recovery | 1,0 s | B | |
| give_up_player_distance | 12 m | B | |
| give_up_los_lost | 3,0 s | A | nâng từ P |
| home_leash_radius | 10 m | A | Đồng Cỏ v3: khách gần Goblin nhất cách anchor 22,0 m, mọi lối về ngoài tầm phát hiện → 10 m bỏ rượt trước khi tới khách (tính lại ở `tests/test_maps.py`) |
| body_radius | 0,45 m | A | |
| tomato_immune | false | K | |

### 3.2 BEE_GUARD_MEADOW_01 (dùng lại ở Đồi Đá, Đầm Lầy, Đỉnh Gió)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | B | |
| initial_alert_duration | 1 s | K | |
| normal_roam_radius | 2 m | B | |
| home_leash_radius | 6 m | A | Ong không đuổi (B); 6 m chỉ để quay về sau Fear |
| firing_range | 8 m | B | |
| shot_windup | 0,9 s | B | |
| aim_locked_last | 0,3 s | B | |
| shot_recovery | 1,5 s | B | |
| projectile_speed | 7 m/s | B | |
| projectile_max_distance | 10 m | B | |
| give_up_player_distance | 11 m | B | |
| hover_height | 1,2 m | A | |
| body_radius | 0,35 m | A | |
| projectile_hit_radius | 0,18 m | A | |
| tomato_immune | false | K | |

### 3.3 BOAR_MEADOW_01 (dùng lại ở Rừng, Đồi Đá, Đỉnh Gió)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 9 m | B | |
| initial_alert_duration | 1 s | K | |
| approach_speed | 6,2 m/s | A | |
| charge_start_distance | 6 m | B | |
| charge_windup | 1,1 s | B | |
| aim_locked_last | 0,4 s | B | |
| charge_distance | 10 m | A | Ràng buộc gốc ≥ 6 + 3 + 0,6 = 9,6 m; làm tròn lên có biên 0,4 m |
| charge_speed | 11 m/s | B | |
| charge_knockback_distance | 4 m | A | Vùng dụ sâu 3 m + body 0,6 → 4 m đưa player từ mọi điểm vùng dụ chạm rào |
| recovery_after_miss | 1,5 s | B | |
| recovery_after_break_fence | 2,0 s | B | |
| recovery_after_solid_collision | 2,0 s | A | |
| give_up_player_distance | 14 m | B | |
| home_leash_radius | 10 m | A | Đồng Cỏ v3: mọi rào yếu cách anchor lợn lòi 9,0 m (trong); khách gần lợn lòi nhất cách 20,0 m (N05 với H05B), ngoài. Biên hẹp 1,7 m của bản v2 không còn |
| body_radius | 0,6 m | A | |
| tomato_immune | false | K | |
| weak_fence_break_hits | 1 | A | |

## 4. Quái mới

Bốn loài gốc 4.1–4.4 mỗi loài thêm một luật so với loài trước (World 3.2). Từ 30/11/2026 nguyên tắc "một loài mới mỗi map" đã bỏ: chín loài thêm ở 4.14–4.23, quái khắc chế lẫn nhau ở 4.24. Số được chọn từ ràng buộc ở cột Lý do.

### 4.1 WOLF_FOREST_01 — Sói (M2 Rừng, M5)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| pack_size | 1–2 | A | Một con ở bài dạy (FOR_01, FOR_03), cặp ở bài thi. Cặp đủ tạo áp lực, vẫn đọc được trên màn hình nhỏ |
| detection_radius | 10 m | A | Rừng có bụi chặn LOS nên bán kính lớn hơn Goblin vẫn công bằng |
| initial_alert_duration | 0,8 s | A | Nhanh hơn Goblin 0,2 s: "thú săn" phản ứng nhanh hơn; vẫn đủ một nhịp đọc |
| chase_speed | 7,2 m/s | A | > 7,05 (player trang bị tối đa + bình) → luật tier sau nhanh hơn (Master 6.4.1) |
| attack_start_distance | 2,0 m | A | |
| melee_hit_distance | 2,0 m | A | Bằng attack_start_distance như Goblin |
| attack_windup | 0,5 s | A | Ngắn hơn Goblin; bù bằng recovery ngắn → đòn nhanh, dễ né ngang |
| windup_tracking | 0,25 s | A | Ngoại lệ của `move_during_windup`: Sói chạy theo player ở chase_speed trong 0,25 s đầu rồi khóa hướng và vồ. Nếu đứng yên thì chạy thẳng né được mọi cú vồ và phép kiểm tốc độ mục 1 vô nghĩa |
| aim_locked_last | 0,25 s | A | |
| attack_recovery | 0,8 s | A | |
| give_up_los_lost | 1,0 s | A | **Luật mới của Sói:** mất tầm nhìn 1 s là mất dấu (Goblin 3 s). Bụi rậm là lời giải chính |
| give_up_player_distance | 14 m | A | |
| home_leash_radius | 18 m | A | Lớn hơn Goblin: cuộc đuổi dài là bản chất bài Rừng. Móc bụi đặt ở mép leash nên bụi và leash cùng kết thúc cuộc đuổi; nếu playtest muốn bụi là lý do chính, nâng 22 m (khách gần nhất cách 28 m) |
| body_radius | 0,45 m | A | |
| tomato_immune | false | A | |
| fear_flee_speed | 6,0 m/s | A | |

**Kiểm:** Slow 50% → 3,6 m/s, player 5,5 → hơn 1,9 m/s × 4 s Slow ≈ 7,6 m khoảng cách; đủ chạy tới bụi cách ≤ 15 m.

### 4.2 RHINO_HILLS_01 — Tê Giác Đá (M3 Đồi Đá, M5)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| herd_size | 1–4 | A | Một tê giác (thân 1,1 m) bịt kín khe ≤ 2,4 m; đèo 3–4 m cần 2 tê giác, dốc 5,4 m cần 3 (Map Đồi Đá 3.1) |
| detection_radius | 6 m | A | Nhỏ: tê giác chỉ giữ lãnh thổ, không săn |
| initial_alert_duration | 1 s | A | |
| home_leash_radius | 3 m | A | **Luật mới của Tê Giác:** không rời lãnh thổ → luôn chắn đèo; phải dời thân nó đi |
| butt_start_distance | 2,5 m | A | |
| butt_windup | 0,8 s | A | |
| aim_locked_last | 0,3 s | A | |
| butt_dash_distance | 3 m | A | Húc ngắn, khác lợn lòi 10 m |
| butt_dash_speed | 9 m/s | A | |
| butt_knockback_distance | 2,5 m | A | Đẩy player ra khỏi đèo (không gây té), đòn quái cơ bản ½ tim |
| butt_recovery | 1,2 s | A | |
| return_walk_speed | 2,0 m/s | A | Mọi lần về lãnh thổ (sau bị đẩy, sau húc, sau hiệu ứng). Đi về chậm tạo cửa sổ đi qua; lời giải dụ húc dựa vào số này |
| breaks_weak_fence | false | A | Chỉ lợn lòi phá rào (giữ ngôn ngữ hình ảnh rào yếu một nghĩa) |
| body_radius | 0,55 m | A | |
| tomato_immune | **true** | A | Bài dạy miễn nhiễm (ăn cà chua) |

**Kiểm cửa sổ đi qua sau bí ngô:** đẩy 3 m + té 2,0 s + đi về 3 m / 2 m/s = 1,5 s → ≈ 3,5 s đèo trống. Player 5,5 m/s qua đèo ≤ 12 m mất ≈ 2,2 s → biên 1,3 s cho cảm ứng.

### 4.3 FROG_SWAMP_01 — Ếch đầm (M4 Đầm Lầy, M5)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| group_size | 3–5 | A | |
| detection_radius | 7 m | A | |
| initial_alert_duration | 1 s | A | |
| home_leash_radius | 4 m | A | Ếch không đi bộ đuổi. Nhảy ra đập rồi **nhảy về lá súng (anchor) trong hop_recovery** trước đòn kế. Vì vậy vùng nguy hiểm tính từ anchor = max(detection 7, hop_attack_start_distance 6) = 7 m; khách và lượt về chỉ cần > 7 m (kiểm ở `tests/test_maps.py`) |
| hop_attack_start_distance | 6 m | A | |
| hop_attack_windup | 1,0 s | A | Vòng bóng hiện trên đất ngay từ đầu wind-up |
| aim_locked_last | 0,4 s | A | Vòng đứng yên 0,4 s cuối: đủ nhịp chạy ra |
| hop_impact_radius | 1,5 m | A | Nhỏ hơn hẳn quãng Dash 3,5 m: một Dash hoặc 0,3 s chạy là ra khỏi vòng |
| hop_travel_time | 0,5 s | A | Tính **sau** wind-up: vòng hiện ở 0 s, khóa vị trí ở 0,6 s, đập ở 1,5 s. Người đứng yên có 0,9 s từ lúc khóa để chạy ra; người đang chạy không bị trúng nên Map Spec phải tạo lý do để player chậm lại (thao tác, ván hẹp) |
| hop_recovery | 1,5 s | A | |
| max_simultaneous_hops_per_group | 2 | A | Không cho cả đàn đập cùng lúc → luôn có khoảng trống đọc được |
| group_hop_stagger | 0,5 s | A | |
| always_wet | true | A | **Luật mới của Ếch:** luôn mang trạng thái Ướt → điện lan ngay (C03 không cần dưa hấu) |
| body_radius | 0,4 m | A | |
| tomato_immune | false | A | |
| swim_back_duration | 4,0 s | A | Bị bí ngô đẩy khỏi ván hoặc lá: bơi về sau 4 s (dài hơn Fear 2,6 s; bí ngô là quả đắt hơn) |

### 4.4 GUARD_PEAK_01 — Lính gác (M5 Đỉnh Gió)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 7 m | A | Bằng bán kính **vòng đèn lồng** vẽ trên đất: thấy vòng là thấy vùng phát hiện |
| initial_alert_duration | 1 s | A | |
| horn_duration | 1,2 s | A | **Luật mới:** hết ! thì thổi tù và; khống chế trong lúc thổi hủy tù và |
| horn_radius | 20 m | A | Gọi cả cụm trại, không cả map |
| horn_cancelled_by | Fear, Stun, Blind, Sleep, té (bí ngô, C01) | A | Slow không hủy vì Slow không ngăn hành động (Master 5.1.4) |
| horn_called_behavior | chạy chase_speed tới điểm thổi (được vượt leash, ≤ 20 m) → thấy player thì đuổi; không thấy thì search 2 s, nhìn quanh 1 s, về ở patrol_speed | A | Một lần gọi, không lan dây chuyền: lính đã báo động không thổi lại |
| patrol_leash_center | trung điểm đoạn tuần | A | Master 6.1.1 chỉ định nghĩa tâm cho quái đứng |
| ally_wake_walk_speed | = patrol_speed | A | Người đánh thức đi tới cách người ngủ 1 m rồi chạm `EFFECT_CATALOG_02.ally_wake_action_duration` |
| chase_speed | 7,4 m/s | A | Map cuối nhanh nhất (> 7,05) |
| attack_start_distance | 1,8 m | A | |
| attack_windup | 0,6 s | A | |
| aim_locked_last | 0,3 s | A | |
| attack_recovery | 0,9 s | A | |
| give_up_player_distance | 14 m | A | |
| give_up_los_lost | 2,0 s | A | |
| home_leash_radius | 16 m | A | Gấp đôi vòng 7 m nên trại thưa; giữ, kiểm ở greybox (Map Đỉnh Gió 14). Nếu giảm thì giảm give_up_player_distance cùng lúc |
| patrol_speed | 2,0 m/s | A | |
| body_radius | 0,45 m | A | |
| tomato_immune | false | A | |
| lantern_out_duration | 6,0 s | A | Lính bị Ướt (dưa hấu) thì đèn lồng tắt 6 s, bằng `FX_WET.duration` |
| dark_detection_radius | 3 m | A | Vòng nhìn khi đèn tắt; nhỏ hơn nửa lối 5,5 m nên áp vách là qua |

### 4.5 WOLF_ALPHA_FOREST_01 — Boss Bạc Lưng (M2 Rừng, 30/11/2026)

Dùng mọi số của WOLF_FOREST_01 trừ các dòng dưới. Luật: Map Rừng 9.7. Không có máu.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 10 m | A | Bằng Sói thường: người chơi đọc vòng quen |
| home_leash_radius | 18 m | A | Bằng Sói thường; OBS_BOSS cách 22,1 m nên là điểm nghỉ thật |
| lock_count | 3 | A | Ba khóa: học, đặt trước, cả đàn |
| slow_duration_factor | 0,5 | A | Bơ một mình chỉ Slow 2 s: không đủ tạo lead thoát ở móc bụi (cần 4 m, Map Rừng 3.3) |
| slime_jump | true | A | Tỉnh táo thì nhảy qua vũng nhầy; đang Fear thì không |
| fear_flee_distance | 8 m | A | Ngắn hơn Fear thường 13 m: chạy rồi quay lại ngay, vẫn chắn lối |
| lock_retreat_duration | 3,0 s | A | Sau mỗi khóa nó lùi về móc bụi kế; người chơi có một nhịp thở và hái quả |
| body_scale | 1,5 | A | Đọc được là con đầu đàn từ OBS_BOSS |

### 4.6 BOAR_TUSK_FOREST_01 — Mini Boss Lợn Nanh (M2 Rừng, 30/11/2026)

Dùng mọi số của BOAR_MEADOW_01 trừ các dòng dưới. Luật: Map Rừng 9.8.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 9 m | A | Bằng lợn lòi thường |
| home_leash_radius | 10 m | A | Bằng lợn lòi thường; FENCE_SB cách anchor 9,0 m |
| charge_through_bush | true | A | Mánh duy nhất: hàng bụi không chặn cú lao |
| slide_extra_distance | 4 m | A | Trượt trên vũng Bơ thêm 4 m: đủ vượt FENCE_SB (1,5 m sau điểm dụ) và rào chuồng sau đó 2 m |
| lock_count | 1 | A | Mini Boss một khóa |

### 4.7 Kiện có tính chất — PARCEL_01 (30/11/2026)

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| smell_detection_factor | 1,5 | A | Sói 10 → 15 m, Lợn Lòi 9 → 13,5 m. Ở nút K2 Rừng, điểm bị phát hiện lùi ra 5 m nên móc bụi vượt giới hạn 15 m của luật mật độ bụi: chạy thường không thoát, phải dùng Bơ |
| smell_affects | Sói, Lợn Lòi | A | Loài có mũi. Goblin, Ong, Lính không đổi |
| heavy_speed_factor | 0,8 | A | 5,5 → 4,4 m/s. Đạn ong 7 m/s và lợn lòi lao 11 m/s đều nhanh hơn rõ: không Dash thì không né được, đúng câu hỏi của HIL_06. Tê Giác 2,0 m/s đi về vẫn chậm hơn nên cửa sổ sau bí ngô còn dùng được (đèo 12 m mất 2,7 s < 3,5 s) |
| heavy_blocks_dash | true | A | Kiện nặng khóa Dash; ném quả không đổi |
| glow_detection_factor | 1,5 | A | Kiện phát sáng: vòng đèn Lính 7 → 10,5 m. Lớn hơn tầm ném 7–8 m nên phải dập đèn con gần nhất rồi mới tiến |
| glow_ignores_shadow | true | A | Bóng đèn sau lều, đá không che người mang kiện phát sáng |
| glow_affects | Lính | A | Loài canh bằng mắt và đèn |
| wet_blocks_ford | true | A | Kiện sợ ướt không vào được lội nông (Map Đầm Lầy 3, 9.8). Không có trạng thái "kiện hỏng" |

### 4.8 RHINO_ALPHA_HILLS_01 — Boss Sừng Đá (M3 Đồi Đá, 30/11/2026)

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Luật: Map Đồi Đá 9.7. Không có máu.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Bằng Tê Giác thường |
| home_leash_radius | 3 m | A | Bằng Tê Giác thường: không đuổi, chỉ chắn đèo |
| lock_count | 3 | A | Ba khóa: học, chọn chỗ đặt mồi, cả đàn |
| eats_pumpkin_front | true | A | Bí ngô ném từ phía trước bị ăn; chỉ đẩy được khi trúng sườn |
| bait_reach_distance | 4 m | A | Mồi cà chua trên đất trong 4 m thì nó bước tới ăn; xa hơn thì bỏ qua. Tê Giác con dùng 3 m nên có dải 1 m chỉ Boss với tới (Khóa 3) |
| bait_eat_duration | 3,0 s | A | Cửa sổ quay sườn. Ném bí ngô 8 m ở 14 m/s mất 0,6 s, còn 2,4 s để ngắm góc |
| flank_arc | 120° | A | Nửa thân mỗi bên tính là sườn; rộng để góc ném không đòi chính xác tới từng độ |
| lock_retreat_duration | 3,0 s | A | Trèo ra khỏi hốc rồi lùi lên bậc trên; nhịp thở để hái quả |
| body_scale | 1,5 | A | Thân 1,65 m: một mình bịt kín đèo 4 m cùng hai mép đá |

### 4.9 RHINO_BLACK_HILLS_01 — Mini Boss Tê Giác Đen (M3 Đồi Đá, 30/11/2026)

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Luật: Map Đồi Đá 9.8.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Bằng Tê Giác thường |
| home_leash_radius | 3 m | A | Bằng Tê Giác thường |
| niche_recover_duration | 1,5 s | A | Tê Giác thường nằm trong hốc tới khi người chơi đi qua; Tê Giác Đen trèo ra sau 1,5 s, cộng đi về 1,5 s là 3,0 s: không đủ chạy 5 m tới rương rồi mở khóa |
| bait_eat_duration | 6,0 s | A | Cà chua ném vào hốc giữ nó 6 s: chạy tới rương 1 s, mở 1 s, lùi ra 2 s, biên 2 s |
| lock_count | 1 | A | Mini Boss một khóa |

### 4.10 FROG_KING_SWAMP_01 — Boss Ộp Đại (M4 Đầm Lầy, 30/11/2026)

Không dùng đòn nhảy của Ếch. Luật: Map Đầm Lầy 9.10. Không có máu.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 7 m | A | Bằng Ếch thường: vào tầm thì nó quay nhìn, ếch con vào thế |
| home_leash_radius | 0 m | A | Không rời bánh xe trừ khi bị điện |
| attacks | false | A | Nguy hiểm đến từ ếch con; Boss chỉ chắn bánh xe |
| lock_count | 3 | A | Ba bánh xe: học, đặt trước, Boss là mắt xích |
| thick_skin | true | A | Mọi quả ném thẳng vô hiệu khi miệng ngậm |
| call_trigger | Ếch con trong 8 m bị Stun | A | Dưa hấu là quả mở miệng nó |
| call_duration | 3,0 s | A | Cửa sổ miệng há. Đổi slot và ném chanh 7 m ở 14 m/s mất khoảng 1,2 s; biên 1,8 s |
| conducts_when_calling | true | A | Miệng há thì tính như một ếch ướt trong chuỗi C03 (link 3 m) |
| blind_leaves_wheel | true | A | Bị Blind thì nhảy khỏi bánh xe hết thời gian Blind 4 s: đủ Khóa 1 s cộng chạy tới 1,5 s |
| lock_retreat_duration | 3,0 s | A | Bơi sang bánh xe kế; nhịp thở để hái quả |
| body_scale | 2,5 | A | Thân 2 m: nhìn từ OBS_BOSS 17 m vẫn rõ |

### 4.11 GOBLIN_SHAMAN_SWAMP_01 — Mini Boss Goblin Thầy Cúng (M4 Đầm Lầy, 30/11/2026)

Dùng mọi số của GOBLIN_MEADOW_01 trừ các dòng dưới. Luật: Map Đầm Lầy 9.11.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | A | Bằng Goblin thường |
| home_leash_radius | 10 m | A | Bằng Goblin thường |
| dry_fan_radius | 6 m | A | Phủ hai Goblin cách 4,6–4,8 m; Fear đưa nó ra 13 m là ngoài tầm |
| dry_fan_windup | 1,0 s | A | Ngắn hơn thời gian đổi slot và ném chanh (khoảng 1,2 s): dưa rồi chanh luôn hụt nếu không xử lý nó trước |
| dry_fan_cancelled_by | Fear, Stun, Blind | A | Cùng họ với hủy tù và của Lính |
| lock_count | 1 | A | Mini Boss một khóa |

### 4.12 GUARD_CAPTAIN_PEAK_01 — Boss Đội Trưởng Đèn (M5 Đỉnh Gió, 30/11/2026)

Dùng mọi số của GUARD_PEAK_01 trừ các dòng dưới. Luật: Map Đỉnh Gió 9.5. Không có máu.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 7 m | A | Bằng Lính thường: cùng một vòng đèn, chỉ sáng hơn |
| home_leash_radius | 8 m | A | Không rời ghế xa; Người giữ hải đăng đứng cách 12,6 m |
| lock_count | 3 | A | Cặp lò lửa, cặp gờ, Đội Trưởng |
| sleep_immune_while_lit | true | A | Đèn sáng thì nho bị gạt |
| shout_wake_radius | 8 m | A | Bằng `ally_wake_detection_radius`: phủ cặp gờ (5,5 và 8,0 m), không tới cặp lò lửa (10,5 m trở lên) |
| shout_wake_delay | 0,5 s | A | Quát dậy tức thì, không cần đi tới chạm như Lính thường |
| lantern_out_duration | 6,0 s | A | Ở Khóa 2: đủ ném bom nho vào cặp gờ |
| relight_duration | 1,0 s | A | Ở Khóa 3 ông châm lại đèn sau 1 s, ngắn hơn đổi quả và ném (khoảng 1,2 s): buộc phải chanh làm mù trước khi nho |
| dark_detection_radius | 3 m | A | Như Lính thường |
| body_scale | 1,3 | A | Đọc được là chỉ huy từ OBS_SUMMIT 26 m |

### 4.13 WOLF_SNOW_PEAK_01 — Mini Boss Cặp Sói Tuyết (M5 Đỉnh Gió, 30/11/2026)

Dùng mọi số của WOLF_FOREST_01 trừ các dòng dưới. Luật: Map Đỉnh Gió 9.11.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 10 m | A | Bằng Sói thường |
| home_leash_radius | 18 m | A | Bằng Sói thường; lán thợ săn cách 23 m |
| howl_wake_delay | 1,0 s | A | Con thức hú, con ngủ dậy sau 1 s: ngắn hơn Khóa mở rương cộng chạy tới |
| howl_blocked_by | Blind, Sleep, Stun | A | Cùng họ với `blind_cannot_alert_allies` |
| lock_count | 1 | A | Mini Boss một khóa |

### 4.14 Chín loài thêm (30/11/2026): ngôn ngữ hình ảnh

Ngày 30/11 anh bỏ nguyên tắc "mỗi map một loài mới, mỗi loài một luật" và yêu cầu thêm loài sao cho **nhìn là biết dùng quả gì**, trong đó một số loài **phải dùng hai quả nối nhau**. Chín loài dưới đây thay vai cho quái đã có (tổng số quái mỗi map không đổi). Luật: Master 6.10. Mỗi loài dùng lại bộ số của một loài gốc, chỉ ghi các dòng khác.

### 4.15 SQUIRREL_MEADOW_01 — Sóc Trộm Hạt (M1 Đồng Cỏ)

Dùng mọi số của GOBLIN_MEADOW_01 trừ các dòng dưới. Dấu hiệu: mắt to, ôm khư khư hạt dẻ, giật mình lùi một bước khi thấy người → cà chua.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | A | Bằng Goblin: thay vai tại chỗ, hình học không đổi |
| home_leash_radius | 10 m | A | Bằng Goblin |
| fear_perch_duration | 20 s | A | Dính Fear thì tót lên cây ngồi 20 s rồi mới xuống (Goblin quay lại ngay khi hết 3 s). Đủ mở rương trại và đi ra |
| tomato_immune | false | A | |
| body_radius | 0,35 m | A | Nhỏ: không dùng để chắn cổng |

### 4.16 HEDGEHOG_FOREST_01 — Nhím Rừng (M2 Rừng)

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Không húc: cuộn tròn chắn lối, chạm vào gai là đòn cơ bản và bị đẩy lùi `butt_knockback_distance`. Dấu hiệu: cục tròn nằm ở đầu một rãnh dốc → bơ.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Bằng Tê Giác: người chơi tới gần mới cuộn |
| home_leash_radius | 3 m | A | Bằng Tê Giác: không đuổi |
| curled_blocks | Fear, Stun | A | Đã cuộn thì không thấy gì để sợ; cà chua vỡ trên gai, không diễn ăn |
| avocado_roll_distance | 6 m | A | Vũng bơ dưới thân làm nó trượt lăn theo rãnh dốc 6 m, xa hơn bí ngô đẩy 3 m |
| uncurl_delay | 2,0 s | A | Lăn xong nằm 2 s mới duỗi ra |
| return_walk_speed | 2,0 m/s | A | Cửa sổ = 2 s + 6 m / 2 m/s = 5,0 s; cổng đá 2 m và hành lang 6 m đều qua kịp |
| body_radius | 0,55 m | A | Bằng Tê Giác: một con bịt khe ≤ 2,4 m |
| tomato_immune | false | A | Không ăn; chỉ bị chặn khi đang cuộn |

### 4.17 BEAR_FOREST_01 — Gấu Mật (M2 Rừng), quái hai quả

Dùng mọi số của GOBLIN_MEADOW_01 trừ các dòng dưới. Dấu hiệu: mõm và tay dính mật, thấy quả là há miệng (ăn được cà chua); chân to, đi trên đất trơn thì loạng choạng → bơ rồi cà chua (C01).

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | A | Bằng Goblin: thay vai tại chỗ |
| home_leash_radius | 10 m | A | Bằng Goblin |
| tomato_immune | true | A | Cà chua lẻ: chụp ăn (Master 5.4.1) |
| eats_while_slowed | false | A | Đang dính Slow thì hai tay chống đất, không chụp được: cà chua lúc này gây Fear và ra C01 (nằm `C01.down_duration`) |
| body_radius | 0,6 m | A | To hơn Goblin: một con bịt cầu 3 m cùng lan can |

### 4.18 RHINO_CALF_HILLS_01 — Tê Giác Non (M3 Đồi Đá)

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Dấu hiệu: mắt to, chưa có sừng, chân run → cà chua (khác tê giác lớn ăn cà chua).

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Bằng Tê Giác |
| home_leash_radius | 3 m | A | Bằng Tê Giác |
| tomato_immune | false | A | Chưa biết ăn cà chua: dính Fear |
| fear_flee_speed | 5,0 m/s | A | Chạy 2,6 s ra 13 m rồi đi bộ về 2,0 m/s: khe trống khoảng 9 s |
| butt_knockback_distance | 1,5 m | A | Húc yếu hơn tê giác lớn |
| body_radius | 0,55 m | A | Bằng Tê Giác lớn nhờ lớp da nhăn rộng thùng thình: giữ luật một con bịt khe |

### 4.19 TORTOISE_HILLS_01 — Rùa Đá (M3 Đồi Đá), quái hai quả

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Không húc: nằm rụt trong mai chắn khe, đớp khi người chơi chạm (đòn cơ bản, đẩy lùi `butt_knockback_distance`). Dấu hiệu: mai đá nặng nằm cạnh hốc vách (bí ngô), cái đầu thò ra hít khi có mùi quả (cà chua) → cà chua làm mồi rồi bí ngô.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Bằng Tê Giác |
| home_leash_radius | 3 m | A | Bằng Tê Giác |
| shell_blocks | mọi quả | A | Đang rụt: quả vỡ trên mai, bí ngô không đẩy nổi (bốn chân bám đất) |
| tomato_immune | true | A | Cà chua: thò đầu ra ăn |
| bait_eat_duration | 3,0 s | A | Thời gian thò đầu ăn. Trong lúc này bí ngô đẩy được như Tê Giác; đủ đổi slot và ném quả thứ hai |
| flipped_duration | 6,0 s | A | Bị đẩy vào hốc thì lật ngửa 6 s rồi mới bò về 2,0 m/s: khe trống khoảng 7,5 s |
| body_radius | 0,55 m | A | Bằng Tê Giác |

### 4.20 CRAB_SWAMP_01 — Cua Đầm (M4 Đầm Lầy)

Dùng mọi số của RHINO_HILLS_01 trừ các dòng dưới. Kẹp thay húc. Dấu hiệu: mai cứng khô, giơ càng che mắt → dưa hấu.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 6 m | A | Nhỏ hơn Ếch 7 m; ngồi ngay trên ván nên vẫn là nút canh |
| home_leash_radius | 3 m | A | Không đuổi |
| shell_blocks | Fear, Đẩy lùi | A | Càng che mắt; tám chân bám ván nên bí ngô không đẩy được |
| flipped_duration | 4,0 s | A | Dưa hấu làm nó lật ngửa 4 s (gấp đôi Stun thường) |
| flipped_body_block | false | A | Ngoại lệ luật chắn thân: cua lật ngửa nằm dẹt, bước qua được. Ván 1,5 m không có chỗ để dời thân nó đi |
| body_radius | 0,55 m | A | Một con bịt kín ván 1,5 m |
| tomato_immune | false | A | Không ăn; bị `shell_blocks` chặn |

### 4.21 CROC_SWAMP_01 — Cá Sấu Bùn (M4 Đầm Lầy), quái hai quả

Dùng mọi số của BOAR_MEADOW_01 trừ các dòng dưới. Dấu hiệu: lớp bùn khô nứt phủ kín lưng (cần nước), dưới bùn là vảy ướt lấp lánh → dưa hấu rồi chanh (C03).

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 9 m | A | Bằng Lợn Lòi: thay vai tại chỗ |
| home_leash_radius | 10 m | A | Bằng Lợn Lòi |
| mud_armor_blocks | mọi hiệu ứng trừ Ướt | A | Quả vỡ trên lớp bùn. Dưa hấu không Stun được nó, chỉ rửa bùn |
| mud_washed_duration | 6,0 s | A | Bằng `FX_WET.duration`. Trong 6 s này nó nhận mọi hiệu ứng; chanh cho Blind theo C03 |
| breaks_weak_fence | false | A | Ngôn ngữ rào yếu chỉ dành cho Lợn Lòi |
| tomato_immune | false | A | Bị bùn chặn chứ không ăn |

### 4.22 FOX_PEAK_01 — Cáo Tuyết (M5 Đỉnh Gió)

Dùng mọi số của WOLF_FOREST_01 trừ các dòng dưới. Dấu hiệu: lông trắng, cuộn tròn cạnh lửa, ngáp, mũi hếch đánh hơi → nho.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 7 m | A | Bằng vòng đèn Lính: đèn nhỏ đeo cổ vẽ cùng một vòng |
| home_leash_radius | 16 m | A | Bằng Lính: không rời tiền đồn |
| chase_speed | 7,4 m/s | A | Bằng Lính |
| give_up_los_lost | 2,0 s | A | Đánh hơi nên không mất dấu nhanh như Sói |
| ignores_lantern_out | true | A | Dưa hấu dập đèn cổ nhưng vòng phát hiện không thu lại |
| ignores_invisibility | true | A | Bình tàng hình không qua mặt được mũi cáo |
| has_nose | true | A | Kiện có mùi nhân `PARCEL_01.smell_detection_factor` |
| blows_horn | false | A | Không thổi tù và; vẫn bị tù và gọi như Lính |
| sleep_duration | 12 s | A | 1,5 lần `FX_SLEEP.duration`: nho là quả đúng. Vẫn bị đồng đội đánh thức theo luật Sleep |
| tomato_immune | false | A | |

### 4.23 OWL_PEAK_01 — Cú Tuyết (M5 Đỉnh Gió), quái hai quả

Dùng mọi số của BEE_GUARD_MEADOW_01 trừ các dòng dưới (bổ nhào theo vệt thẳng, cùng nhịp và tầm với đạn ong). Dấu hiệu: bộ lông khô xù to gấp đôi thân (dưa hấu), mắt nhắm một bên (nho) → dưa hấu rồi nho.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| detection_radius | 8 m | A | Bằng Ong: thay vai tại chỗ |
| normal_roam_radius | 2 m | A | Bằng Ong |
| firing_range | 8 m | A | Bằng Ong |
| airborne_dodges | mọi quả trừ dưa hấu | A | Đang bay thì lách được quả ném thẳng; nước dưa hấu văng rộng nên vẫn ướt |
| watermelon_stuns | false | A | Trúng dưa hấu chỉ bị Ướt, không Stun |
| grounded_duration | 6,0 s | A | Bằng `FX_WET.duration`: lông ướt nặng, phải đáp xuống cọc. Trong 6 s này nó nhận mọi hiệu ứng; nho cho Sleep 8 s là dài nhất |
| tomato_immune | false | A | |

### 4.24 Quái khắc chế lẫn nhau — MONSTER_INTERACT_01 (30/11/2026)

Luật: Master 6.12. Chỉ các cặp có trong bảng Master 6.12 mới tương tác; mọi cặp khác bỏ qua nhau như trước.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| whitelist_only | true | A | 16 loài là 256 cặp: không khai thì không kiểm được và người chơi không đoán được |
| player_triggered_only | true | A | Tương tác chỉ xảy ra khi quái đang trong trạng thái do người chơi gây ra (đang đuổi, đang ra đòn, đang sợ). Để yên thì chúng không tự xử nhau |
| charge_hits_monster_knockback | 4 m | A | Luật 1. Bằng `BOAR_MEADOW_01.charge_knockback_distance`: cùng một cú lao, cùng một kết quả |
| charge_hits_monster_down | 2,0 s | A | Bằng `FX_KNOCKBACK_FALL.down_duration` |
| hop_hits_monster_stun | 2,0 s | A | Luật 1. Cú đập của Ếch trúng quái khác: bằng `FX_STUN.duration`. Cua thì lật ngửa theo `CRAB_SWAMP_01.flipped_duration` |
| bee_sting_fear_duration | 3,0 s | A | Luật 1. Đạn Ong trúng quái đang đuổi: bằng `FX_FEAR.duration`, tức một phát đạn bằng một quả cà chua |
| weak_nest_post_break_hits | 1 | A | Cọc tổ ong mục (cùng ngoại hình rào yếu) đổ sau một cú lao hoặc một cú đập |
| nest_down_duration | 8,0 s | A | Tổ rơi: ong choáng, không bắn. Bằng `FX_SLEEP.duration`; cọc dựng lại theo `INTERACT_01.boss_arena_regrow` |
| honey_switch_radius | 4 m | A | Luật 2. Gấu Mật đang đuổi mà đi ngang tổ ong trong 4 m thì bỏ người, quay sang tổ |
| honey_raid_duration | 2,0 s | A | Thò tay lấy mật 2 s rồi ong mới ùa ra: đủ để người chơi kịp lùi khỏi tầm ong |
| sting_flee_duration | 20 s | A | Gấu bị ong rượt chạy 20 s; ong của tổ đó bỏ tổ đuổi theo cùng thời gian. Cả hai nút mở 20 s |
| bait_smell_radius | 10 m | A | Luật 2. Thịt khô hoặc xúc xích rơi trong 10 m của quái có mũi (Sói, Cáo Tuyết) thì nó bỏ chỗ ra ăn. Nhỏ hơn leash của cả hai |
| bait_eat_duration | 6,0 s | A | Bằng `RHINO_BLACK_HILLS_01.bait_eat_duration`: một con số cho mọi mồi |
| bait_rack_stock | 1 | A | Mỗi giàn một miếng, mọc lại như điểm tài nguyên. Không mang theo sang chỗ khác: miếng mồi hỏng khi rời vùng 30 m quanh giàn |
| bait_throw_range | 7 m | A | Bằng tầm ném ngắn nhất của quả |
| grudge_radius | 10 m | A | Luật 3. Sóc Trộm Hạt bị dọa đánh rơi hạt: Goblin trong 10 m bỏ chỗ chạy ra nhặt |
| grudge_duration | 6,0 s | A | Goblin nhặt hạt và dọa sóc 6 s rồi về |
| duel_duration | 6,0 s | A | Luật 3. Lợn Lòi lao vào vòng đá của Tê Giác: hai con ghì sừng 6 s, không con nào để ý người chơi |
| guard_hunts_wolf | true | A | Luật 3. Sói bước vào vòng đèn thì Lính coi nó là kẻ xâm nhập: thổi tù và, cả cụm đuổi sói |
| wolf_flee_guard_duration | 10 s | A | Sói bỏ chạy về hang 10 s; lính đuổi tới hết leash rồi đi bộ về |
| owl_dive_radius | 8 m | A | Luật 3. Ếch nhảy trong 8 m của Cú Tuyết thì cú bổ xuống bắt, hụt, và đậu lại trên băng `OWL_PEAK_01.grounded_duration` |
| big_nest_from_map | Rừng | A | Chọc tổ (T12). Tổ ở Đồng Cỏ là tổ nhỏ, chỉ có ong canh, không có đàn: map dạy không phạt người ném trượt. Từ Rừng trở đi mọi tổ là tổ lớn |
| swarm_trigger_fruits | mọi quả | A | Quả nào trúng **tổ** (không phải ong canh) cũng làm đàn ong ùa ra. Tốn một quả: đây không phải lời giải miễn phí |
| swarm_follow_duration | 8,0 s | A | Đàn bám người chơi 8 s rồi về tổ. Bằng `nest_down_duration` |
| swarm_speed | 5,0 m/s | A | Chậm hơn `PLAYER_01.run_speed` 5,5: chạy thẳng thì không bị đốt, đứng lại hoặc vướng thì bị |
| swarm_max_distance | 25 m | A | Xa tổ quá 25 m thì đàn bỏ về. Đây là con số giới hạn chỗ dùng được: chỉ quái có anchor quanh tổ mới bị kéo tới |
| swarm_switch_radius | 4 m | A | Quái không miễn nhiễm ở trong 4 m của đàn (thường là con đang đuổi sau lưng người chơi) thì đàn chuyển sang nó. Bằng `honey_switch_radius` |
| swarm_cloud_radius | 3 m | A | Mọi quái không miễn nhiễm trong 3 m quanh con bị chọn cùng bị đốt |
| swarm_victim_flee_duration | 6,0 s | A | Quái bị đốt bỏ chạy về anchor 6 s. Bằng `grudge_duration`, `duel_duration`, `bait_eat_duration`: một con số cho mọi lần "quái bận" |
| swarm_player_sting_interval | 1,0 s | A | Đàn đuổi kịp người chơi thì mỗi giây đốt một phát, sát thương bằng một đạn ong |
| swarm_frog_feast_duration | 6,0 s | A | Ếch trong 4 m của đàn thì đớp ong: cả đàn ếch mải ăn 6 s không nhảy, đàn ong tan |
| swarm_regrow | 60 s | A | Tổ vừa bị chọc 60 s sau mới có đàn mới |
| swarm_immune_count | 9 | A | Ong, Cú Tuyết (bay), Nhím Rừng, Rùa Đá, Cua Đầm, Cá Sấu Bùn (gai, mai, bùn), Tê Giác Đá và Tê Giác Đen (da dày), Lính (khói đèn lồng xua ong), mọi Boss và mini Boss |

## 5. Nông phẩm và Bom quả — FRUIT_*_01

Cột đầu là `throw_range` (tầm ném riêng từng quả, Master 3.5.1), rồi `projectile_speed`, số mục tiêu.

| ID | throw_range | projectile_speed | targets | Lý do |
|---|---:|---:|---:|---|
| FRUIT_TOMATO_01 | 8 m (K) | 14 m/s | 1 | K gốc |
| FRUIT_AVOCADO_01 | 8 m | 14 m/s | 1 | Quả nhỏ, cùng nhịp cà chua |
| FRUIT_WATERMELON_01 | 7 m | 11 m/s | 1 + nước văng | Quả lớn hai tay: tầm ngắn hơn là cái giá của Stun |
| FRUIT_PUMPKIN_01 | 7 m | 11 m/s | 1 | Như trên |
| FRUIT_CHILI_01 | 8 m | 14 m/s | 1 | |
| FRUIT_LEMON_01 | 8 m | 14 m/s | 1 + lan qua Ướt | |
| FRUIT_GRAPE_01 | 8 m | 14 m/s | 1 | |
| BOMB_TOMATO_01 / BOMB_AVOCADO_01 / BOMB_GRAPE_01 | 7 m | 11 m/s | ≤ 6 trong bán kính 3 m | Bom nặng hơn quả (Master v2 10.3) |

| Key chung | Giá trị | Nhãn |
|---|---:|---|
| fruit_hit_radius | 0,25 m | A |
| fruit_consumption | 1 khi rời tay | K |
| throw_animation_duration | 0,35 s quả nhỏ / 0,5 s quả lớn và bom | A — ngắn hơn Dash cooldown, quả lớn chậm hơn là cái giá |
| fruit_pending_command_capacity | 1 | K |
| fruit_can_throw_while_running | true | K |
| bomb_radius | 3 m | A — bằng ~2 thân quái + khoảng cách đứng nhóm điển hình trong Map Spec |
| bomb_max_targets | 6 | A |

### 5.1 Cảm giác ném — THROW_FEEL_01

Số trình diễn của bốn nhịp ném (Master 5.2.1), chuyển từ `Prototype_Nem_Tham_So.md`. Anh đã duyệt cảm giác trên prototype web ngày 29/11/2026 với đúng bộ số này; nhãn A vì chưa thử trên model quái và camera mobile thật. **Không số nào ở đây đổi kết quả gameplay** (tầm, trúng, thời gian hiệu ứng), trừ `hit_freeze_duration` có ghi rõ.

| Nhịp | Key | Giá trị | Nhãn | Lý do |
|---|---|---:|---|---|
| Vung | aim_ring_start_radius | 1,8 m | A | Vòng ngắm dưới chân quái lúc bắt đầu vung |
| Vung | aim_ring_end_radius | 0,6 m | A | Co theo đường cong bậc hai trong `throw_animation_duration` |
| Vung | release_flash_duration | 0,10 s | A | Chớp trắng vàng đúng lúc quả rời tay |
| Bay | arc_peak_height_ratio | 0,375 × cự ly | A | Đỉnh vòng cung 3 m ở cự ly 8 m, tỉ lệ theo cự ly. Bản 0,9 m anh thấy bay thẳng quá |
| Bay | fruit_shadow | true | A | Cần bóng trên đất để đọc vòng cung dưới camera nhìn xuống |
| Bay | flight_scale_start | 1,0 × | A | |
| Bay | flight_scale_end | 2,5 × | A | Quả to dần để cú ném nổi bật; không tăng collider (Master 3.5.2) |
| Bay | flight_scale_ease_exponent | 2,2 | A | Dồn phóng to về nửa đầu: giữa đường bay đã đạt khoảng 78% |
| Bay | fruit_spin_speed | 14 rad/s | A | Khoảng 2,2 vòng mỗi giây |
| Bay | end_pulse_count | 3 lần | A | Phồng ba lần ngay trước chạm |
| Bay | end_pulse_duration | 0,05 s | A | Ba khung hình ở 60 fps |
| Bay | end_pulse_amplitude | +25% | A | |
| Bay | fruit_visual_radius | 0,15 m | A | Cà chua trước khi scale; quả lớn hai tay 0,25 m |
| Bay | trail_fade_duration | 0,18 s | A | Vệt màu sau quả |
| Trúng | hitstop_duration | 0,06 s | A | Dừng hình cả cảnh; đồng hồ gameplay dừng cùng nên không đổi cửa sổ thời gian nào |
| Trúng | hit_shake_amplitude | 0,16 m | A | Khác `camera_hit_shake` (rung khi player trúng đòn) |
| Trúng | hit_shake_duration | 0,20 s | A | Giảm dần tuyến tính |
| Trúng | splat_cover_ratio | 65% | A | Bã phủ mặt trước thân quái, phía quay về người ném |
| Trúng | splat_spread_duration | 0,15 s | A | Loang từ điểm chạm |
| Trúng | droplet_count | 8–12 | A | |
| Trúng | droplet_distance | 0,5–1,5 m | A | Văng ra sau quái theo hướng bay, xòe ±45° |
| Trúng | ground_stain_diameter | 1,2 m | A | Vệt dưới chân quái, chỉ là trang trí (Master 5.2.4) |
| Diễn | hit_freeze_duration | 0,4 s | A | Quái đứng hình sau khi trúng, **tính trong** thời gian hiệu ứng. Với Fear: còn 2,6 s chạy trốn (Goblin, Lợn Lòi 13 m; Sói 15,6 m). Hiệu ứng khác quái vốn đã đứng yên hoặc nằm |
| Diễn | splat_end_opacity | 50% | A | Khi hiệu ứng hết, bã nhạt xuống mức này trong 0,3 s |
| Diễn | splat_fade_out_duration | 5 s | A | Từ lúc hết hiệu ứng tới lúc sạch |
| Diễn | ground_stain_lifetime | 8 s | A | Mờ dần trong 1,5 s cuối |
| Chặn | wall_splat_diameter | 1,8 m | A | Vệt khi quả vỡ vào tường hoặc bụi (trường hợp duy nhất quả không tới mục tiêu, Master 3.5.2) |

## 6. Hiệu ứng — EFFECT_CATALOG_02

| ID | Key | Giá trị | Nhãn | Lý do |
|---|---|---:|---|---|
| FX_FEAR | duration | 3,0 s | A | Gồm `THROW_FEEL_01.hit_freeze_duration` 0,4 s đứng hình + 2,6 s chạy trốn × 5 m/s = 13 m > mọi detection và > leash Goblin/Lợn Lòi 10 m → tạo khoảng trống đủ đi qua một đoạn rồi quái mới quay lại |
| FX_FEAR | flee_speed | Goblin 5,0 · Lợn Lòi 5,0 · Sói 6,0 · Ếch 4,0 · Lính 5,0 m/s | A | Chậm hơn chase để player đuổi theo được nếu muốn |
| FX_FEAR | bee_retreat | 3,0 m/s, tối đa 6 m | A | Ong lùi khỏi đường bắn rồi về |
| FX_SLOW | duration | 4,0 s | A | |
| FX_SLOW | movement_speed_reduction | 50% | A | Baseline R2 gốc, kiểm ở 4.1 |
| FX_SLOW | ground_radius | 1,5 m | A | |
| FX_SLOW | ground_lifetime | 4,0 s | A | Bằng duration: vùng và trạng thái hết cùng lúc, dễ đọc |
| FX_STUN | duration | 2,0 s | A | Baseline R3 gốc: mở chốt 1 s + đi 0,5 s + biên 0,5 s |
| FX_WET | duration | 6,0 s | A | Đủ ném dưa → chuyển slot/chờ queue → ném chanh |
| FX_WET | splash_radius | 2,5 m | A | |
| FX_WET | max_splash_targets | 4 | A | |
| FX_BLIND | duration | 4,0 s | A | Lâu hơn Stun vì quái vẫn chắn đường và vẫn có thể va trúng |
| FX_CHILI | duration | 3,0 s | A | |
| FX_CHILI | run_speed | 5,0 m/s | A | |
| FX_CHILI | direction_change_interval | 0,6 s | A | |
| FX_CHILI | collision_trigger_range | 0,8 m | A | |
| FX_FALL_COLLISION | down_duration | 1,5 s | A | |
| FX_KNOCKBACK_FALL | push_distance | 3,0 m | A | Bằng độ sâu hốc vách trong Map Spec Đồi Đá |
| FX_KNOCKBACK_FALL | push_duration | 0,3 s | A | |
| FX_KNOCKBACK_FALL | down_duration | 2,0 s | A | |
| FX_SLEEP | duration | 8,0 s | A | 4 × Stun: đủ đi qua cả một trại nhỏ |
| FX_SLEEP | ally_wake_detection_radius | 8 m | A | |
| FX_SLEEP | ally_wake_action_duration | 1,0 s | A | |
| FX_SLEEP | simultaneous_wakers_limit | 1 | A | |

## 7. Combo — COMBO_CATALOG_02

| ID | Key | Giá trị | Nhãn | Lý do |
|---|---|---:|---|---|
| C01 | down_duration | 4,0 s | A | Hơn Fear 3 s một giây và quái nằm tại chỗ: người chơi chọn "đẩy đi" (Fear) hay "giữ nằm" (C01) |
| C03 | link_distance | 3,0 m | A | |
| C03 | max_targets | 6 | A | Một đàn ếch tối đa 5 + 1 |
| C03 | blind_duration | 4,0 s | A | Bằng FX_BLIND |
| C03 | step_delay | 0,1 s | A | Tia lan thấy được từng con |
| C02 | — | — | Bỏ (C4) | |

**Quái hai quả (30/11/2026).** Không thêm combo hệ thống: C01 và C03 vẫn là hai combo duy nhất áp cho mọi loài. Bốn loài buộc người chơi nối hai quả, hai loài dùng combo sẵn có và hai loài dùng chuỗi riêng của loài (không áp cho loài khác, nên không phải cân lại cả game):

| Loài | Quả 1 | Quả 2 | Cửa sổ nối | Kết quả |
|---|---|---|---|---|
| Gấu Mật | Bơ (Slow) | Cà chua | `FX_SLOW.duration` | C01, nằm `C01.down_duration` |
| Cá Sấu Bùn | Dưa hấu (rửa bùn) | Chanh | `CROC_SWAMP_01.mud_washed_duration` | C03, Blind `C03.blind_duration` |
| Rùa Đá | Cà chua (mồi) | Bí ngô | `TORTOISE_HILLS_01.bait_eat_duration` | Đẩy vào hốc, lật ngửa `TORTOISE_HILLS_01.flipped_duration` |
| Cú Tuyết | Dưa hấu (Ướt) | Nho | `OWL_PEAK_01.grounded_duration` | Sleep `FX_SLEEP.duration` |

## 8. Giao hàng và thưởng đơn chính — DELIVERY_01

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| delivery_interaction_radius | 1,5 m | A | Sát NPC; nhỏ hơn npc_front_clear_radius 3 m để không chồng vùng |
| delivery_action_duration | 0,6 s | A | |
| npc_front_clear_radius | 3 m | A | |
| bridge_repair_sequence | 3 s | A | |
| seed_cost_first_plant | 1 hạt/ô | A | Thưởng D06 6 hạt = 6 ô |

| Đơn | Gold | XP | Đồ/Mở | Lý do |
|---|---:|---:|---|---|
| D01 | 20 | 10 | 3 cà chua **khi nhận đơn**; Dash khi giao (K) | Đồng Cỏ v3: cú ném đầu tiên ngay D01 |
| D02 | 30 | 15 | 2 cà chua | |
| D03 | 35 | 15 | 2 cà chua | |
| D04 | 40 | 20 | 2 cà chua | |
| D05 | 45 | 20 | 2 cà chua | |
| D06 | 60 | 20 | 6 hạt cà chua, 6 ô farm (K) | Mốc farm và Lv5 dời từ D05 sang D06 |
| FOR_01–07, HIL_01–07 | 100 mỗi đơn | 50 | xem World 5 | Đơn cùng tier cùng thưởng (World 4). v3: thêm FOR_06, 07 và HIL_06, 07 |
| SWA_01–08 | 180 | 100 | xem World 5 | v3: thêm SWA_06–08 |
| PEA_01–04, PEA_06–09 | 280 | 150 | xem World 5 | v3: thêm PEA_06–09 |
| PEA_05 | 500 | 150 | kết thúc | Thưởng lớn một lần cho cột mốc; là đơn cuối (thứ 37) |

**Đơn Boss (FOR_07, HIL_07, SWA_08, PEA_05) không thưởng thêm vàng.** Thưởng của Boss là thay đổi map (cửa vùng mới, lối tắt lớn) và cảnh Boss rời đi. Lý do: giữ luật "đơn cùng tier cùng thưởng" để bảng XP một cột vẫn đúng với mọi thứ tự nhánh.

**Vàng đơn chính sau lớp v3:** 230 + 14 × 100 + 8 × 180 + 8 × 280 + 500 = **5.810** (bản 26 đơn: 3.750). Tổng chi nâng cấp và trang bị vẫn 6.260, nên chỉ còn thiếu 450, khoảng 5 đơn bảng tier M4. **Việc mở cho anh quyết:** nếu muốn đơn bảng vẫn là nguồn vàng cần thiết như trước (thiếu khoảng 40%), tăng giá nâng cấp khoảng 1,5 lần hoặc thêm một bậc nâng cấp nữa. Em chưa đổi giá vì đó là số anh đã duyệt.

Sáu đơn Đồng Cỏ: tổng 230 Gold, 100 XP, 11 cà chua (v2: năm đơn, 200 Gold, 100 XP, 7 cà chua). Quả thưởng không bao giờ là điều kiện qua bài: mọi đơn có lời giải không tốn quả (Map Đồng Cỏ mục 10).

Quà đồ đặc biệt: FOR_01 4 bơ; HIL_01 4 bí ngô; SWA_01 4 dưa hấu; SWA_03 3 hạt chanh điện + 3 chanh; PEA_01 4 nho + 3 hạt nho.

## 9. Đơn bảng, đơn sản xuất, biến tố — ORDER_BOARD_01

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| max_active_orders | 5 | K | |
| board_visible_cards | 3 | A | Đủ chọn, không phải đọc danh sách |
| board_refill_delay | 0 s | A | Nhận thẻ thì thẻ mới hiện ngay: không chờ, không timer |
| board_gold_ratio | 0,6 | A | × Gold đơn chính cùng tier: M1 30 (0,6 × trung bình D04–D06 ≈ 48) · M2/M3 60 · M4 110 · M5 170 |
| board_xp_ratio | 0,4 | A | Đơn chính vẫn là đường lên level chính |
| production_bonus | 2 × giá shop nguyên liệu | A | Cộng vào Gold đơn sản xuất → dùng hàng cho đơn luôn lời hơn bán (ràng buộc K gốc 8.6.8) |
| modifier_chance | 40% | A | Đa số thẻ thường; biến tố là gia vị |
| rush_time_factor | 2,0 × thời gian chạy thuần tuyến dẫn + 60 s | A | Thời gian tuyến ở Map Spec; +60 s cho encounter |
| rush_gold_bonus | +50% | A | |
| fragile_penalty_per_hit | −15% Gold | A | |
| fragile_min_reward | 40% | A | Không bao giờ mất trắng: biến tố là thử thách, không phải trừng phạt |
| order_timer_warning_threshold | 20 s | A | |

## 10. Vật phẩm hỗ trợ — SUPPORT_ITEM_01

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| quick_support_slot_count | 2 | K | |
| health_potion_heal | 1 tim | K | |
| health_potion_cooldown | 5 s | K | |
| health_potion_use_at_full_health | false | K | |
| health_potion_allow_partial_heal | true | K | |
| health_potion_use_while_running | true | K | |
| health_potion_use_during_dash_or_recoil | false | K | |
| speed_potion_duration | 12 s | A | Đủ một đoạn đuổi |
| speed_potion_run_bonus | +12% | A | Kiểm mục 1: giữ dưới Sói/Lính gác |
| speed_potion_cooldown | 30 s | A | |
| stealth_potion_duration | 15 s | A | Đủ băng một trại nhỏ ở Đỉnh Gió |
| stealth_potion_detection_scale | 0,6 | A | Vòng đèn lồng 7 m → 4,2 m |
| stealth_potion_alert_delay_bonus | +0,5 s | A | |
| stealth_potion_cooldown | 45 s | A | |
| quick_slot_hold_threshold | 0,35 s | B | |
| support_cooldown_clock | đồng hồ chơi | A (R6) | Giữ qua chết/chuyển map/load |

## 11. Portal, dịch chuyển, chung

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| portal_cooldown | 0 | A (đổi C1) | |
| portal_channel_duration | 2,0 s | A (đổi từ 3 P) | Không còn cooldown làm "giá", nên channel ngắn đủ để bị ngắt nếu quái tới; 2 s là đọc được |
| city_travel_cooldown | 0 | A | |
| city_travel_cost | 0 | A | |
| city_travel_sequence_duration | 1,5 s | A | |
| resource_respawn_play_time | 300 s | A (C9) | Điểm hái/rương/mỏ hồi khi player vào map từ thành và đã ≥ 300 s chơi kể từ lần lấy |
| chest_respawn | false cho rương có hạt quý, true cho rương thường | A | Hạt quý là phần thưởng khám phá một lần |

### 11.1 Tương tác và tài nguyên cố định — INTERACT_01 (C9)

Mọi tương tác dưới đây là thao tác Khóa (Master 3.6): đứng yên, bị đánh trúng thì hủy.

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| boss_arena_regrow | 30 s | A | Cây và bụi quả trong sân Boss mọc lại nhanh để đơn Boss không kẹt vì hết quả (Map Rừng 9.7) |
| harvest_action_duration | 1,0 s | A | Bằng "mở chốt 1 s" mà FX_STUN 2 s đã giả định |
| chest_open_duration | 1,0 s | A | Như hái; hợp nhất số Rừng và Đồi Đá |
| mine_action_duration | 1,2 s | A | Dài hơn hái một nhịp: mỏ là phần thưởng Xưởng |
| cage_open_duration | 1,5 s | A | > 1,35 s (Goblin bị Slow đánh trúng từ 3,9 m) để Slow không đủ, < Fear 3 s để Fear đủ. Đây là lý do bài FOR_03 |
| wild_pick_yield | 2 quả/lần | A | Cây cà chua, bơ, chanh, giàn nho dại. Một dùng, một để dành cho lần sau (quả bám mục tiêu nên không còn hao do ném trượt, Master 3.5.2); ít hơn farm (3/hạt) nên farm vẫn có giá trị |
| chest_gold | 0 | K | Rương không cho vàng: vàng chỉ đến từ đơn và bán hàng (C10, kinh tế mục 16) |
| chest_common_pool | 1 bình máu + 2 quả của động từ map | A | Thưởng khám phá giúp ngay bài kế tiếp, không thay farm |
| chest_meadow_camp | 4 cà chua + 2 bình máu | A | Rương trong trại 3 Goblin ở Đồng Cỏ (v3, giảm từ 7 ngày 30/11): gấp đôi rương thường vì rủi ro cao nhất map. Rương thường, hồi lại |
| chest_chili | 3 ớt + 3 hạt ớt | A | Rương một lần ở Đồi Đá; cùng khuôn với thưởng chanh |
| chest_swamp_seed | 4 hạt dưa hấu | A | Một lần; ≈ 60 G giá hạt, không vượt một đơn M4 (180) |
| chest_swamp_common | 2 dưa hấu + 1 bình máu | A | Thay chest_common_pool ở Đầm Lầy: dưa là động từ map |
| ford_speed_factor | 0,8 | A | Lội nông (Map Đầm Lầy 3): 5,5 → 4,4 m/s; mang nặng 3,5 m/s, vẫn trên 2,1 m/s cần để thoát vòng bóng ếch |
| ford_allows_dash | false | A | Không Dash trong nước; ném quả bình thường |
| sluice_turn_duration | 1,0 s | A | Quay cống `SLUICE_SWAMP_01` (Đầm Lầy). Vừa trong cửa sổ Stun 2 s cộng đi 1 m |
| sluice_interaction_offset | 1,0 m | A | Điểm đứng trước bánh xe cống |
| lighthouse_light_sequence | 3 s | A | Hoạt cảnh thắp hải đăng PEA_05, bằng `bridge_repair_sequence` |
| action_approach_limit | 1,5 m | A | Bấm Action thì tự bước tối đa quãng này tới điểm thao tác (Master 3.6). Ngắn hơn `auto_approach_path_limit` của ném vì vùng tương tác vốn sát đối tượng |
| chest_forest_camp | 4 bơ + 2 bình máu | A | Rương Trại Trộm Gỗ (Rừng v2), cùng khuôn `chest_meadow_camp`. Rương thường, hồi lại |
| chest_forest_den | 4 bơ + 1 bình chạy nhanh | A | Rương Hang Sói Đôi (Rừng v2): bình chạy nhanh là đồ đúng bài Sói. Hồi lại |
| chest_hills_valley | 3 quặng đồng + 2 bí ngô | A | Rương Thung Lũng Tê Giác (Đồi Đá v2). Hồi lại |
| chest_hills_crane | 2 quặng sắt + 1 bình máu | A | Rương Mỏm Cần Trục (Đồi Đá v2). Hồi lại |
| chest_swamp_lemon_seed | 3 hạt chanh điện | A | Rương Gò Hoang (Đầm Lầy v2), một lần; cùng khuôn `chest_swamp_seed` |
| chest_peak_outpost | 4 nho + 1 bình tàng hình | A | Rương Tiền Đồn Đông (Đỉnh Gió v2). Hồi lại |
| chest_peak_grape_seed | 3 hạt nho | A | Rương Ao Tuyết (Đỉnh Gió v2), một lần |

### 11.2 UI — UI_01

| Key | Giá trị | Nhãn | Lý do |
|---|---:|---|---|
| ui_joystick_radius | 60 pt | A | Ngón cái nghiêng hết trong ~1,5 cm |
| ui_min_button_size | 44 pt iOS / 48 dp Android | A | Hướng dẫn nền tảng (Master 4.8) |
| ui_action_button_size | 84 pt | A | Mock HUD đã dùng |
| ui_fruit_button_size | 56 pt | A | Mock HUD (≈ 0,65 nút lớn) |
| ui_support_button_size | 46 pt | A | ≈ 0,55 nút lớn, không dưới tối thiểu |

## 12. Tiến trình — XP_PROGRESSION_02

| Key | Giá trị | Nhãn |
|---|---|---|
| level_cap | 20 | A |
| side_xp | 0 (C10) | A |

| Level | XP cộng dồn | Đảm bảo sau đơn bắt buộc thứ |
|---:|---:|---|
| 2 | 10 | 1 (D01) |
| 3 | 40 | 3 (D03 = 40) |
| 4 | 60 | 4 (D04 = 60) |
| 5 | 100 | 6 (D06 = 100) |
| 6 | 250 | 9 |
| 7 | 400 | 12 |
| 8 | 550 | 15 |
| 9 | 700 | 18 |
| 10 | 800 | 20 |
| 11 | 1000 | 22 |
| 12 | 1200 | 24 |
| 13 | 1400 | 26 |
| 14 | 1500 | 27 |
| 15 | 1600 | 28 |
| 16 | 1900 | 30 |
| 17 | 2200 | 32 |
| 18 | 2500 | 34 |
| 19 | 2800 | 36 |
| 20 | 2950 | 37 |

**Lớp v3 (30/11/2026): chuỗi chính 37 đơn (6/7/7/8/9).** XP mỗi đơn theo tier giữ nguyên (50 / 100 / 150); mốc Lv6–20 giãn ra để Lv10 vẫn rơi vào đơn tier 2 cuối cùng (thứ 20), Lv15 vào đơn Đầm Lầy cuối (thứ 28), Lv20 vào đơn cuối (thứ 37). Bảng bản 26 đơn: Lv6–10 = 200/300/400/500/600, Lv11–15 = 700…1100, Lv16–20 = 1250…1850. Đồng Cỏ v3 (29/11) có sáu đơn; mọi mốc từ Lv5 trở đi đã lùi một đơn so với v2. Lv4 hạ từ 70 xuống 60 XP để vẫn rơi vào đơn thứ tư.

XP mỗi đơn: mục 8. Script kiểm (giữ yêu cầu gốc): với mọi L, tổng XP đơn bắt buộc tới đơn đảm bảo ≥ xp_to_level[L]. Bảng trên thỏa đúng bằng (đường ít XP nhất).

## 13. Farm — FARM_02

| Cây | Hạt (Gold) | Sản lượng/hạt | Thời gian lớn (đồng hồ chơi) | Shop bán quả? | Level | Lý do |
|---|---:|---:|---:|---|---:|---|
| Cà chua | 6 | 3 | 180 s | Có, 8/quả | 1 | Tự trồng 2 G/quả, mua 8: farm rẻ gấp 4 → farm có giá trị |
| Bơ | 9 | 3 | 240 s | Có, 12/quả | 5 | |
| Bí ngô | 12 | 2 | 300 s | Không | 5 | Quả mạnh: phải trồng |
| Dưa hấu | 15 | 2 | 300 s | Không | 10 | |
| Ớt | chỉ tìm được | 3 | 240 s | Không | 5 | |
| Chanh điện | chỉ tìm được | 3 | 300 s | Không | 10 | |
| Nho tím | chỉ tìm được | 2 | 360 s | Không | 15 | |
| Lúa mì | 3 | 3 | 120 s | Có, 3 | 5 | Nguyên liệu bánh |
| Cà rốt | 3 | 3 | 150 s | Có, 3 | 5 | |

| Key | Giá trị | Nhãn | Lý do |
|---|---|---|---|
| farm_plot_start | 6 | K | |
| farm_plot_upgrade_step | +3 ô | A | |
| farm_plot_upgrade_cost | 120 / 300 / 600 / 1000 | A | Tối đa 18 ô; mỗi bậc ≈ 2–4 đơn ở tier lúc đó (luật cân giá K) |
| sell_price_ratio | 0,3 | A | Bán = 30% giá mua → không lời bằng giao |
| seed_from_world_shop_sellable | false | K | |

Ràng buộc K gốc giữ: produce_shop_price > seed_price / yield — thỏa ở bảng.

## 14. Chăn nuôi — LIVESTOCK_02

| Loài | Nguồn | Sản phẩm/lượt | Thời gian lượt | Giá | Lý do |
|---|---|---|---:|---:|---|
| Gà | Shop | 1 trứng | 180 s | 60 Gold | Trứng là nguyên liệu Bom quả → cần ngay từ Lv6 |
| Bò | Cứu ở Rừng | 1 sữa | 300 s | — | |
| Cừu | Cứu ở Đồi Đá | 1 len | 360 s | — | |

| Key | Giá trị | Nhãn |
|---|---|---|
| hay_per_feed | 1 cỏ khô | A |
| hay_shop_price | 2 Gold | A |
| pen_capacity_start | 2 | A |
| pen_upgrade | +2 chỗ: 150 / 400 / 800 | A — tối đa 8 |
| animal_permanent | true (C7) | A |
| rescue_cage_fixed | true (C7) | A |

## 15. Ba lô — BACKPACK_02

| Key | Giá trị | Nhãn | Lý do |
|---|---|---|---|
| stack_cap_by_tier | 10 / 20 / 30 / 50 / 99 | A (C6) | |
| stack_cap_upgrade_cost | 80 / 250 / 600 / 1200 | A | Bậc 1 < 1 đơn tier 2; bậc cuối ≈ 4 đơn tier 4 |
| delivery_package_uses_stack | false | K | |

## 16. Shop (Chợ) — SHOP_02

| Món | Giá mua | Level dùng | Ghi chú |
|---|---:|---:|---|
| Hạt, quả cơ bản | mục 13 | mục 13 | |
| Cỏ khô | 2 | 6 | |
| Gà | 60 | 6 | |
| Bình máu | 20 | 1 | |
| Bình chạy nhanh | 35 | 5 | |
| Bình tàng hình | 50 | 15 | |
| Nâng ba lô | mục 15 | 1 | |

Bán lại: giá mua × `sell_price_ratio`; đồ không có giá mua (sản phẩm chăn nuôi, quặng, quả tìm được, món nấu) bán theo `sell_value` ở mục 17.

## 17. Craft — CRAFT_02

Thời gian mọi công thức: `craft_action_duration` = 1,5 s (A), tương tác nhóm Khóa. Lý do: craft tức thì sau một animation, không có hàng đợi/đồng hồ chờ — sản xuất đã có thời gian ở farm và chuồng.

### 17.1 Bếp (mở Lv6)

| Món | Nguyên liệu | sell_value | Dùng cho |
|---|---|---:|---|
| Bánh mì | 3 lúa mì | 6 | Đơn (FOR_04 và bảng) |
| Bánh cà rốt | 2 cà rốt + 1 trứng | 10 | Đơn (HIL_04 và bảng) |
| Salad vườn | 1 cà chua + 1 bơ | 10 | Đơn bảng |
| Súp bí ngô | 1 bí ngô + 1 sữa | 14 | Đơn (SWA_05 và bảng) |
| Phô mai | 2 sữa | 12 | Đơn (PEA_03 và bảng) |
| Bom cà chua | 3 cà chua + 1 trứng | — | Ném (Fear nhóm) |
| Bom bơ | 3 bơ + 1 trứng | — | Ném (vùng nhầy 3 m) |
| Bom nho | 3 nho + 1 trứng | — | Ném (Sleep nhóm), mở khi có nho |

Giá trị nguyên liệu Bom cà chua ≈ 3 × 2 + trứng ≈ 10 Gold tự làm: rẻ với người có farm, đắt với người mua quả (3 × 8 = 24) → thưởng người chơi dùng hệ sản xuất.

### 17.2 Xưởng (thợ rèn kiêm may; mở khi giao HIL_03)

| Món | Slot | Thuộc tính | Nguyên liệu + Gold | Level |
|---|---|---|---|---:|
| Giày đồng | Giày | dash_distance +10% | 3 quặng đồng + 40 | 5 |
| Giày sắt | Giày | dash_distance +20% | 3 quặng sắt + 150 | 10 |
| Găng đồng | Găng | throw_range +1 m | 2 quặng đồng + 40 | 5 |
| Găng sắt | Găng | throw_range +2 m | 2 quặng sắt + 150 | 10 |
| Mũ đồng | Mũ | initial_alert_duration của quái +0,2 s | 2 quặng đồng + 40 | 5 |
| Mũ sắt | Mũ | initial_alert_duration của quái +0,4 s | 2 quặng sắt + 150 | 10 |
| Áo len | Áo | hit_protection_after_damage +0,25 s | 3 len + 40 | 5 |
| Áo len dày | Áo | hit_protection_after_damage +0,5 s | 3 len + 1 quặng sắt + 150 | 10 |

Cộng thuộc tính: mỗi slot một món → không có chồng cùng thuộc tính (đã đơn giản hóa câu hỏi "cộng dồn hay lấy cao nhất" của bản gốc).

| Nguồn quặng | Map | Mỗi lần khai thác | Hồi |
|---|---|---:|---|
| Quặng đồng | Đồi Đá | 2 | resource_respawn_play_time |
| Quặng sắt | Đồi Đá (sâu), Đỉnh Gió | 2 | như trên |

## 18. Camera — CAMERA_01 (giữ nguyên bản gốc)

Luật: Master v2 mục 13. Thuật toán: `../Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md`. Giá trị mặc định lấy từ bản đã playtest (B). Cột "Người chơi chỉnh": có thì hiện thanh trượt trong Cài đặt với khoảng ghi kèm; trống thì chỉ dev chỉnh.

### 18.1 Camera BACK

| Key | Mặc định | Đơn vị / ý nghĩa | Người chơi chỉnh | Trạng thái |
|---|---:|---|---|---|
| camera_back_distance | 5,5 | m từ điểm bám tới camera | 2–12 | B |
| camera_back_pitch_deg | 18 | ° góc cúi | 0–60 | B |
| camera_back_fov | 55 | ° | 30–110 | B |
| camera_back_yaw_speed | 40 | °/s tốc độ quay tối đa; cũng là giới hạn tốc độ nâng góc | 10–120 | B |
| camera_back_recenter_delay | 0,8 | s giữ hướng chạy trước khi quay về sau lưng | 0–3 | B |
| camera_back_yaw_ease | 0,3 | s tăng tới tốc độ tối đa | | B |
| camera_back_leash_smooth | 0,3 | s làm mượt góc dây kéo | | B |
| camera_back_leash_dead_deg | 3 | ° vùng chết dây kéo | | B |
| camera_back_action_delay | 1,2 | s chờ sau Dash / sau khi thả nút 180° | | B |
| camera_back_away_deg | 110 | ° lệch quá mức này là chạy về phía camera | | B |
| camera_back_cut_deg | 30 | ° chạm 180°: lệch quá thì cắt cảnh | | B |
| camera_back_look_back_hold | 0,2 | s giữ nút 180° để nhìn ra sau | | B |
| camera_back_input_resync | 0,2 | s thả joystick để lấy khung mới | | B |
| camera_back_input_turn_deg | 30 | ° đẩy mạnh lệch quá mức này thì lấy khung mới | | B |
| camera_back_input_firm | 0,5 | độ dài joystick tính là đẩy mạnh | | B |
| camera_back_height_lerp | 3 | /s bám độ cao sàn | | B |
| camera_back_drop_band | 1,5 | m rơi quá mức này thì độ cao đi theo | | B |
| camera_back_screen_band | 0,25 | phần màn hình trên/dưới coi là gần mép | | B |
| camera_back_height_max_speed | 3 | m/s đổi độ cao tối đa | | B |
| camera_back_look_ahead | 2 | m nhìn trước tối đa | | B |
| camera_back_look_ahead_speed | 1 | m/s đổi độ nhìn trước | | B |
| camera_back_arm_hold | 0,25 | s tay đòn chờ sau khi bị kéo vào | | B |
| camera_back_arm_return | 0,8 | s tay đòn giãn ra 95% | | B |
| camera_back_min_arm | 2,5 | m tay đòn ngắn nhất trước khi nâng góc | | B |
| camera_back_foliage_speed | 6 | m/s tán cây và vật mảnh (CameraBlock) kéo tay đòn vào | | B |

### 18.2 Dùng chung

| Key | Mặc định | Đơn vị / ý nghĩa | Trạng thái |
|---|---:|---|---|
| camera_look_height | 1,6 | m độ cao điểm bám và pivot (code cũ: camera_chase_look_height) | B |
| camera_max_pitch_deg | 65 | ° góc cúi tối đa khi nâng vì tường (code cũ: camera_chase_max_pitch_deg) | B |
| camera_lift_lerp | 6 | /s nâng/hạ góc (code cũ: camera_chase_lift_lerp) | B |
| camera_follow_lerp | 9 | /s bám ngang; bám độ cao gần mép; tắt giật Dash | B |
| camera_collision_radius | 0,35 | m bán kính quả cầu camera, không lớn hơn capsule nhân vật | B |
| camera_target_bias_max | 2 | m lệch tối đa về mục tiêu ném | B |

Tốc độ chạy, deadzone, tốc độ xoay model: `PLAYER_01`.

### 18.3 Hằng số phải đưa ra config (trước đây hardcode)

| Key | Mặc định | Ý nghĩa | Trạng thái |
|---|---:|---|---|
| camera_back_rest_deg | 1 | ° vùng nghỉ bộ điều khiển quay; ngưỡng kết thúc cú quay | B |
| camera_back_heading_tolerance_deg | 10 | ° lệch hướng chạy vẫn tính là giữ hướng | B |
| camera_moving_speed_ratio | 0,5 | × min_run_speed: ngưỡng "đang chạy" | B |
| courier_chest_height | 1 | m độ cao ngực: điểm nhìn khi tay đòn ngắn, điểm đo mép màn hình | B |
| camera_back_arm_return_tau_count | 3 | số hằng số thời gian khi tay đòn giãn ra | B |
| camera_push_iterations | 3 | lần đẩy camera ra khỏi tường | B |
| camera_back_leash_min_arm | 0,01 | m dây kéo ngắn hơn thì bỏ qua cập nhật tick đó | B |
| camera_back_leash_smooth_floor | 0,001 | s mức sàn làm mượt dây kéo | B |

Layer va chạm (WORLD = 1, CameraBlock = 6) là thiết lập dự án, khai báo một chỗ dưới dạng hằng có tên; luật gắn layer tại Master 7.1.

### 18.4 Hiệu ứng và HUD

| Key | Mặc định | Ý nghĩa | Trạng thái |
|---|---:|---|---|
| camera_dash_impulse | 0,05 | m giật theo Dash | B |
| camera_hit_shake | 0,1 | m rung khi trúng đòn (theo trục camera) | B |
| camera_shake_duration | 0,25 | s thời gian rung | B |
| camera_button_size_dp | 56 | dp cỡ nút 180° | B |
| camera_cluster_gap_dp | 32 | dp khoảng cách nút 180° tới cụm nút hành động | B |

### 18.5 Công cụ dev (TOP, CHASE, Tự động)

Tham số `camera_top_*`, `camera_chase_*` (trừ các key đã đổi tên ở 18.2), `camera_auto_*`, `camera_mode_duration`, `camera_flip_duration` giữ nguyên giá trị như tài liệu camera mục 10.3; chỉ dùng trong công cụ dev, không ảnh hưởng bản phát hành.


## 19. Changelog Balance

| Version | Ngày | Nội dung |
|---|---|---|
| 2.4 | 30/11/2026 | Thêm mục 5.1 `THROW_FEEL_01` (số cảm giác ném từ prototype đã duyệt); Fear tính cả 0,4 s đứng hình (quãng chạy trốn 15 → 13 m); thêm `action_approach_limit` và bảy bảng rương của M2–M5 v2. Không đổi số combat, thưởng hay XP |
| 2.3 | 29/11/2026 | Quả bám mục tiêu (Master 3.5.2): không đổi số nào; `projectile_speed` chỉ còn quyết định thời gian bay, không quyết định trúng/trượt; sửa lý do `wild_pick_yield` |
| 2.2 | 29/11/2026 | Đồng Cỏ v3: thưởng D01–D06 (thêm D06, 3 cà chua cấp khi nhận D01, farm sang D06); bảng XP 26 đơn, Lv4 = 60 XP; thêm `chest_meadow_camp`; cập nhật lý do leash Goblin và Lợn Lòi theo tọa độ mới |
| 2.1 | 26/11/2026 | Gộp đề xuất từ 4 Map Spec: PLAYER_01.body_radius; luật chung mục 2 (LKP, return_home_speed, đứng yên khi lấy đà, chắn thân, Blind không báo bạn); Sói pack 1–2, melee_hit_distance, windup_tracking; Tê Giác herd 1–4; mốc thời gian đập của Ếch; luật tù và và tuần của Lính; mục 11.1 INTERACT_01 (thời lượng tương tác, sản lượng hái, nội dung rương, cống, hải đăng) |
| 2.0 | 26/11/2026 | Viết lại cho bộ v2: điền TBD thành A; thêm 4 quái, 7 quả + 3 bom, hiệu ứng, combo, XP 1–20, farm, chăn nuôi, ba lô, chợ, craft, trang bị, đơn bảng; bỏ key ghế công viên, portal cooldown, max_health_upgrade, side_xp_share_max, C02. Chi tiết lý do ở `00_README_Changelog.md` |
