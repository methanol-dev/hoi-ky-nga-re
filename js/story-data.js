// Auto-generated canonical Visual Novel script & graph data from approved Story Bible.
(function (root) {
  'use strict';
  root.StoryData = {
  "meta": {
    "title": "Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ",
    "subtitle": "Interactive Visual Novel · 5 Chương · 22 Cờ Hiệu Ứng Cánh Bướm · 12 Kết Thúc"
  },
  "initialState": {
    "stats": {
      "tinh_than": 40,
      "gia_dinh": 45,
      "cong_dong": 30,
      "doc_lap": 35,
      "tai_chinh": 45
    },
    "flags": {
      "scandal_took_nda": false,
      "scandal_whistleblew": false,
      "past_truth_confessed_mom": false,
      "past_truth_told_vy": false,
      "mom_debt_discovered": false,
      "mom_loan_paid_clean": false,
      "mom_hospital_neglected": false,
      "father_journal_read": false,
      "signed_land_broker_deal": false,
      "exposed_land_scam": false,
      "co_hai_shop_saved": false,
      "took_khanh_freelance_gig": false,
      "vy_reconciled": false,
      "vy_romance_spark": false,
      "cun_muc_adopted": false,
      "khanh_bridge_burned": false,
      "coop_digital_built": false,
      "coop_rejected_city_offer": false,
      "accepted_city_return": false,
      "rural_escapism_loop": false,
      "chu_bay_hostile": false,
      "frost_harvest_survived": false
    }
  },
  "characters": {
    "minh": {
      "id": "minh",
      "name": "Phạm Quang Minh",
      "role": "Cựu Product/Tech Lead · 28 tuổi",
      "color": "#2f6b55",
      "bio": "Rời Sài Gòn sau biến cố công ty, mang theo 65 triệu, vết thương lòng 7 năm và bản hợp đồng đầy day dứt."
    },
    "me_lan": {
      "id": "me_lan",
      "name": "Bà Nguyễn Thị Lan",
      "role": "Mẹ của Minh · 57 tuổi",
      "color": "#a15c38",
      "bio": "Một mình giữ 6 sào vườn dốc suốt 10 năm sau khi chồng mất; giàu lòng tự trọng đến mức giấu nhẹm khoản nợ 140 triệu."
    },
    "thao_vy": {
      "id": "thao_vy",
      "name": "Trần Thảo Vy",
      "role": "Kỹ sư Khuyến nông · 28 tuổi",
      "color": "#3f7a38",
      "bio": "Bạn thuở nhỏ ở lại quê gồng gánh Tổ hợp tác nông sản sạch, sắc sảo, thực tế và ghét sự phông bạt."
    },
    "khanh_pho": {
      "id": "khanh_pho",
      "name": "Lê Quốc Khánh",
      "role": "Bạn thân phố / Giám đốc Tăng trưởng",
      "color": "#645796",
      "bio": "Nhanh nhạy, hào nhoáng, mang dự án Đồi Thông Xanh Resort về Xóm Đồi trong lúc tự gánh khoản nợ 2 tỷ sau sụp đổ startup."
    },
    "chu_bay": {
      "id": "chu_bay",
      "name": "Ông Bảy Hùng",
      "role": "Chú họ / Trưởng thôn Xóm Đồi",
      "color": "#8c5b2b",
      "bio": "Thực dụng và khôn ngoan; vừa là đầu mối thương lái vừa đứng sau đường dây gom sổ đỏ chia hoa hồng."
    },
    "co_hai": {
      "id": "co_hai",
      "name": "Bà Hai Hạnh",
      "role": "Chủ tiệm tạp hóa đầu dốc · 62 tuổi",
      "color": "#7b4e43",
      "bio": "Người giữ ký ức Xóm Đồi và cuốn sổ tay di vật của cha Minh suốt 10 năm; đang đối mặt nguy cơ giải tỏa tiệm."
    },
    "cun_muc": {
      "id": "cun_muc",
      "name": "Cún Mực",
      "role": "Chú chó cỏ 4 tuổi nhà ông Tư cũ",
      "color": "#374151",
      "bio": "Gầy gò, vết sẹo chân sau do sập bẫy rào dự án. Không hiểu lời hứa, chỉ tin vào sự kiên nhẫn không điều kiện."
    }
  },
  "statsMeta": {
    "tinh_than": {
      "id": "tinh_than",
      "label": "Bình An",
      "icon": "🕊️",
      "desc": "Sự tĩnh tại, giấc ngủ và khả năng đứng vững trước khủng hoảng."
    },
    "gia_dinh": {
      "id": "gia_dinh",
      "label": "Gia Đình",
      "icon": "🏠",
      "desc": "Độ tin cậy và thấu cảm giữa Minh với Mẹ Lan."
    },
    "cong_dong": {
      "id": "cong_dong",
      "label": "Xóm Làng",
      "icon": "🤝",
      "desc": "Uy tín với Thảo Vy, Cô Hai và bà con Xóm Đồi."
    },
    "doc_lap": {
      "id": "doc_lap",
      "label": "Bản Lĩnh",
      "icon": "🧭",
      "desc": "Tự chủ kiến tạo hay trốn chạy làm quân cờ."
    },
    "tai_chinh": {
      "id": "tai_chinh",
      "label": "Tài Chính",
      "icon": "💰",
      "desc": "Vốn liếng đối mặt khoản nợ 140 triệu và mùa đông."
    }
  },
  "flagsMeta": {
    "scandal_took_nda": "Đã ký NDA nhận 60tr bịt miệng",
    "scandal_whistleblew": "Đã gửi hồ sơ tố cáo sai phạm cũ",
    "past_truth_confessed_mom": "Đã thú thật với Mẹ Lan chuyện mất việc",
    "past_truth_told_vy": "Đã nói thật với Thảo Vy về sai phạm cũ",
    "mom_debt_discovered": "Phát hiện khoản nợ 140tr của mẹ",
    "mom_loan_paid_clean": "Tất toán nợ bằng tiền sạch",
    "mom_hospital_neglected": "Mẹ Lan kiệt sức nhập viện đêm rét",
    "father_journal_read": "Đọc cuốn sổ tay di vật của cha",
    "signed_land_broker_deal": "Ký hợp đồng môi giới gom đất (150tr)",
    "exposed_land_scam": "Lật tẩy hợp đồng quy hoạch trước thôn",
    "co_hai_shop_saved": "Bảo vệ được tiệm tạp hóa Cô Hai",
    "took_khanh_freelance_gig": "Nhận làm website dự án cho Khánh (25tr)",
    "vy_reconciled": "Hòa giải vết thương 7 năm với Thảo Vy",
    "vy_romance_spark": "Mở lời đồng hành lâu dài cùng Thảo Vy",
    "cun_muc_adopted": "Cún Mực tự bước vào hiên nhà ở lại",
    "khanh_bridge_burned": "Cắt đứt hoàn toàn với Khánh",
    "coop_digital_built": "Dựng hệ thống QR & Pre-order cho HTX",
    "coop_rejected_city_offer": "Từ chối lời mời về phố lương 70tr",
    "accepted_city_return": "Chấp nhận quay lại thành phố sau Tết",
    "rural_escapism_loop": "Rơi vào vòng xoáy trốn chạy khóa cửa",
    "chu_bay_hostile": "Chú Bảy cắt xe thu mua & đối đầu trực diện",
    "frost_harvest_survived": "Cứu trọn vụ thu hoạch đêm sương muối"
  },
  "nodes": {
    "ch1_01_night_bus_arrival": {
      "id": "ch1_01_night_bus_arrival",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Bến Đợi Bốn Giờ Sáng",
      "location": "Ngã ba Xóm Đồi, xã Tân Lâm — 04:15 sáng. Đèn cao áp vàng vọt rọi xuống mặt đường nhựa sứt mẻ còn ướt sương đêm.",
      "atmosphere": "Tiếng máy xe khách giường nằm gầm lên rồi xa dần về phía đèo. Tiếng dế tàn cuối thu, mùi khói bếp củi thoang thoảng từ nhà nào thức sớm nấu cám, hòa với vị đất đỏ ẩm lạnh.",
      "bg": "misty_road",
      "mood": "dawn_mist",
      "characters": [
        "minh"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Chiếc xe khách thả Minh xuống vệ đường nhanh đến mức phụ xe còn chưa kịp đóng hẳn cốp sau. Một chiếc ba lô nặng trĩu laptop, hai bộ đồ tối màu và chiếc túi nhựa đựng đôi giày chạy bộ bám đầy bụi công trường thành phố nằm lăn lóc bên chân anh.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Trong sương mù đặc quánh, dãy cột điện bê tông đứng im lìm như những dấu chấm than câm lặng. Điện thoại trong túi quần rung nhẹ một nhịp — rồi tắt hẳn. Minh rút ra nhìn. Màn hình sáng lên thông báo: \"Tài khoản Slack workspace đã bị thu hồi quyền truy cập.\" Bên dưới là 17 tin nhắn chưa đọc từ nhóm chat công ty cũ đã bị khóa bình luận từ tối qua.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "tired",
          "stage": "Thở ra một làn khói trắng đục trong gió sớm",
          "text": "Bảy năm... quay lại vẫn đúng cái ngã ba không có mái che này.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cậu có nhận ra mình trông thảm hại thế nào không? 28 tuổi, cựu Product Lead từng được lên trang tin khởi nghiệp, giờ đứng co ro lúc 4 giờ sáng cạnh đống rơm rạ với một cái ba lô và cái tên đang bị réo trong group ẩn danh.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Ngửi kỹ đi. Khói rơm pha vỏ bưởi khô đấy. Bảy năm trước lúc mẹ tiễn cậu lên xe ra phố, mùi này cũng bám đầy gấu áo khoác.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Từ phía con dốc đất dẫn vào xóm Đồi, một bóng đèn xe đạp lờ mờ quét qua rồi tắt ngấm — có lẽ ai đó đi chợ sớm. Minh hít một hơi thật sâu, cảm nhận cái lạnh thấm qua lớp áo gió mỏng vốn chỉ quen điều hòa văn phòng 22 độ.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_01_a",
          "label": "Ngồi xuống băng ghế đá ven đường, tắt chuông điện thoại và hít thở cho qua cơn choáng váng.",
          "condition": null,
          "statsDelta": {
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch1_02_laptop_and_nda",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": "Cất điện thoại vào ngăn sâu nhất của ba lô, đặt hai lòng bàn tay lên đầu gối đang run vì thiếu ngủ.",
              "text": "Đừng mở màn hình nữa. Trước mắt chỉ cần đi bộ hết con dốc này thôi.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_01_b",
          "label": "Mở trình duyệt kiểm tra lại toàn bộ tin tức và diễn đàn ngành xem tên mình đã bị lôi lên chưa.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 5,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch1_02_laptop_and_nda",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": "Ngón tay lướt nhanh trên màn hình lạnh buốt; ba bài bóc phốt nặc danh đã có hàng trăm bình luận suy đoán về đội kỹ thuật ký duyệt luồng dữ liệu.",
              "text": "Không chạy được đâu. Phải biết tụi nó đang đẩy hết sang đầu ai trước khi về gặp mẹ.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_02_laptop_and_nda": {
      "id": "ch1_02_laptop_and_nda",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Chữ Ký Cuối Cùng",
      "location": "Hiên nhà cũ bà Lan — 06:30 sáng. Nền gạch tàu mát lạnh, chiếc bàn gỗ ép tróc sơn đặt cạnh ấm tích ủ chè xanh. Mẹ Lan đã ra đồi chè từ lúc tờ mờ sáng, để lại trên bàn tờ giấy dặn con ngủ thêm và tô cháo trắng đậy lồng bàn.",
      "atmosphere": "Tiếng gà gáy muộn sau rặng tre, tiếng nước nhỏ giọt từ máng tôn, xen với tiếng chuông cuộc gọi Zalo rung dồn dập trên bàn gỗ.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh mở laptop lên — pin còn 38%. Hai tab trình duyệt mở sẵn từ đêm trên xe khách: một bên là email hợp đồng thỏa thuận chấm dứt lao động và bảo mật thông tin (NDA) trị giá 60 triệu đồng, hạn ký hết 7 giờ sáng nay; bên kia là hộp thư nháp đính kèm bản trích xuất log hệ thống chứng minh chiến dịch làm giả GMV và bán dữ liệu người dùng vay tiêu dùng trước vòng gọi vốn Series B.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Điện thoại rung lên cái tên quen thuộc: Khánh.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": null,
          "text": "Alo, tới nhà chưa ông bạn? Nghe nói dưới đó sáng sớm sương dày lắm hả? Mà này, bên pháp chế nhắc tao hỏi mày bấm nút ký DocuSign chưa đấy.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "guarded",
          "stage": null,
          "text": "Mày gọi lúc sáu rưỡi sáng chỉ để nhắc cái giấy bịt miệng đó thôi à, Khánh?",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "guarded",
          "stage": "Giọng Khánh hạ xuống, mất hẳn vẻ cợt nhả thường ngày",
          "text": "Đừng nói nặng lời thế Minh. Tao lo cho mày mới giữ được suất 60 triệu này trước khi công ty đóng băng tài khoản. Mày biết rõ chữ ký duyệt luồng API là tên mày mà. Giờ mày im lặng cầm 60 củ về lo cho bác gái, hồ sơ sạch sẽ. Còn mày định làm anh hùng rơm gửi file cho báo chí... tin tao đi, cả ngành Tech sẽ đóng cửa với mày trước khi hội đồng quản trị bị sờ gáy.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Khánh nói không sai một chữ. 65 triệu tiết kiệm hiện tại sẽ bốc hơi rất nhanh nếu ở nhà có biến. Cầm thêm 60 triệu, mày mua được thời gian và sự im lặng.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Và mỗi lần nhìn cái file PDF NDA ấy, mày sẽ tự nhắc mình rằng cái giá của sự im lặng là 60 triệu, rẻ hơn một chiếc xe máy tầm trung — trong khi hàng ngàn người dùng bị gọi đòi nợ suốt đêm vì dữ liệu mày ký duyệt.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Con trỏ chuột nhấp nháy giữa hai cửa sổ sáng xanh trên màn hình. Ngoài ngõ có tiếng bước chân bà Lan sắp quay về.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_02_a",
          "label": "Bấm xác nhận ký điện tử NDA và nhận 60 triệu đồng hỗ trợ thôi việc để giữ hồ sơ sạch.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": 20,
            "doc_lap": -10,
            "tinh_than": -5
          },
          "setFlags": {
            "scandal_took_nda": true
          },
          "next": "ch1_03_awkward_lunch",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "warm",
              "stage": null,
              "text": "Đấy, thế mới là thằng Minh tỉnh táo tao biết! Tiền về trong sáng nay nhé. Nghỉ ngơi đi, cần gì cứ ới tao.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Gập màn hình laptop xuống, nhìn vết ố nước mưa trên vách tường vôi",
              "text": "Xong rồi. Tự nhủ đây là tiền công mấy năm thức trắng... dù nghe thế nào cũng giống tiền bán mình.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_02_b",
          "label": "Từ chối hợp đồng NDA, nhấn gửi ẩn danh toàn bộ tài liệu sai phạm cho phóng viên và thanh tra.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": -10,
            "doc_lap": 15,
            "tinh_than": 5
          },
          "setFlags": {
            "scandal_whistleblew": true
          },
          "next": "ch1_03_awkward_lunch",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Tao không ký, Khánh. Mày tự lo phần của mày đi.",
              "condition": null,
              "group": null
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "angry",
              "stage": "Tiếng tút dài vang lên khi Minh cúp máy và xóa lịch sử trình duyệt",
              "text": "Mày điên thật rồi Minh! Đừng có hối hận khi cái xóm khỉ ho cò gáy nhà mày cũng không chứa nổi mày nhé!"
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_03_awkward_lunch": {
      "id": "ch1_03_awkward_lunch",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Mâm Cơm Gà Luộc Giữa Tuần",
      "location": "Gian bếp nhà bà Lan — 11:45 trưa. Ánh nắng nhạt lọt qua khe cửa sổ gỗ, rọi lên chiếc bàn ăn phủ tấm nhựa in hoa đã ngả vàng.",
      "atmosphere": "Tiếng nồi canh sôi lục bục, mùi gừng giã nước mắm quyện mùi khói củi nhãn thơm dịu.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Giữa mâm cơm chỉ có hai mẹ con ngày thường, bà Lan đặt một đĩa gà luộc chặt miếng đầy đặn, bên cạnh bát canh cải đắng nấu tôm khô. Minh vừa ngồi xuống đã thấy ngay phần ức nạc và hai cái đùi bị gắp đẩy gọn về phía bát mình, còn bên bát mẹ chỉ có miếng cổ và chân gà.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "warm",
          "stage": null,
          "text": "Ăn đi con, gà vườn mẹ nuôi từ tháng Năm đấy. Mấy năm trên phố chắc toàn ăn đồ hộp lạnh lẽo, gầy sọp cả người rồi.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "tired",
          "stage": null,
          "text": "Mẹ cũng ăn đi, sao toàn gắp phần con thế...",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Bà Lan cười xòa, nhưng bàn tay bà đặt xuống cạnh bàn hơi run nhẹ ở khớp ngón tay sưng to vì thấp khớp. Bà gắp một cọng rau cải, mắt nhìn lướt qua chiếc áo thun cũ Minh đang mặc rồi hỏi dò rất khẽ:",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "anxious",
          "stage": null,
          "text": "À... đợt này con xin nghỉ phép được mấy tuần hả Minh? Sáng mẹ ra ngõ gặp bà Tám, bà ấy cứ hỏi thằng Minh làm trưởng phòng trên Sài Gòn chắc thưởng cuối năm to lắm, đợt này về chắc chuẩn bị mua đất ngoài thị trấn hay dẫn bạn gái về ra mắt hả con?",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Mẹ đang chờ một câu để khoe lại với bà Tám chiều nay. Suốt 7 năm cô độc trong căn nhà này, danh xưng \"thằng Minh làm sếp Sài Gòn\" là chiếc áo giáp duy nhất của mẹ trước xóm giềng.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Trong tài khoản vừa ting ting thêm 60 triệu tiền bịt miệng đấy. Nói đại là nghỉ phép đi, càng nói nhiều càng lộ thôi.",
          "condition": "scandal_took_nda == true",
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Tài khoản còn đúng 65 triệu trừ đi đủ thứ chi phí dọn phòng trọ. Nói thật lúc này mẹ chịu nổi không?",
          "condition": "scandal_whistleblew == true",
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_03_a",
          "label": "Hùa theo lời mẹ, diễn tiếp vai trưởng phòng đang xin nghỉ phép xả hơi sau dự án lớn.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -5,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch1_04_slope_grocery_rumors",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Vâng, bên con mới chốt xong quý lớn nên sếp cho nghỉ dài chút. Tiền nong vẫn ổn mà mẹ, mẹ đừng nghe hàng xóm đồn.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": "Mắt bà sáng lên thấy rõ, nhưng rồi lại khẽ cụp xuống",
              "text": "Ừ... ổn là mẹ mừng rồi. Cứ nghỉ cho lại sức, đừng lo chuyện ở nhà.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_03_b",
          "label": "Nói lấp lửng thật nhẹ: con muốn xin nghỉ dài hẳn một thời gian để về gần mẹ, rồi gắp thịt sang bát mẹ.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch1_04_slope_grocery_rumors",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Trên ấy ồn lắm mẹ ạ, làm mấy năm đầu óc cứ quay cuồng. Đợt này con về nghỉ hẳn vài tháng cho đỡ mệt, mẹ ăn miếng thịt đi đừng để con ăn một mình.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "guarded",
              "stage": "Bà khựng đũa nửa giây, nhìn sâu vào quầng thâm dưới mắt Minh rồi gật khẽ",
              "text": "Ừ... mệt thì cứ về với mẹ. Nhà rộng, thêm đôi đũa có tốn kém gì đâu.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_03_c",
          "label": "Phản ứng hơi gắt vì áp lực câu hỏi chuyện phố: mẹ đừng bận tâm chuyện bà Tám hỏi nữa.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -10,
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch1_04_slope_grocery_rumors",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": "Đặt đũa xuống cạnh bát rất khẽ",
              "text": "Thì... mẹ hỏi thăm thế thôi chứ có ý ép gì con đâu. Con ăn đi kẻo nguội.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": null,
              "text": "(Chợt thấy cổ họng đắng ngắt, muốn xin lỗi nhưng câu nói cứ nghẹn lại giữa mâm cơm.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_04_slope_grocery_rumors": {
      "id": "ch1_04_slope_grocery_rumors",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Cuốn Sổ Ghi Nợ Đầu Dốc",
      "location": "Tiệm tạp hóa Cô Hai Hạnh — 15:00 chiều. Căn quán gỗ mái ngói rêu nằm ngay khúc cua đầu dốc Xóm Đồi, treo lủng lẳng vài dây dầu gội gói, xô nhựa và mấy thúng bưởi nhỏ gửi bán.",
      "atmosphere": "Tiếng radio cũ phát bản tin nông nghiệp rè rè, mùi nước mắm chắt, kẹo lạc, dầu hỏa và hương trà xanh mới hãm.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh đi bộ ra đầu dốc mua cho mẹ chai dầu gió và hộp pin đồng hồ treo tường. Khi anh bước qua bậc cửa gỗ mòn vẹt, hai người đàn ông đi xe máy dừng ngoài rìa đường đang chỉ trỏ về phía sườn đồi chè đối diện, nói oang oang: \"Đoạn này cắt vào mặt bằng cổng khu Đồi Thông Xanh rồi, sang tháng có giấy đo đạc đấy!\" rồi phóng vụt đi.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Trong quầy hàng tối mờ, Cô Hai Hạnh đang cặm cụi dùng thước kẻ gạch từng dòng vào cuốn sổ học sinh bìa xanh sờn gáy. Bà ngẩng lên qua gọng kính lão trễ xuống sống mũi.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "neutral",
          "stage": null,
          "text": "Thằng Minh nhà chị Lan đấy hả? Tưởng đi luôn trên Sài Gòn quên đường về dốc này rồi chứ.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "warm",
          "stage": null,
          "text": "Cháu chào cô Hai. Cô vẫn khỏe chứ ạ? Hồi nhỏ cháu hay ăn chịu kẹo mạch nha của cô mãi.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "guarded",
          "stage": "Đẩy hộp dầu gió qua quầy gỗ, ánh mắt lướt xuống đôi giày sneaker dính bùn đỏ và hai mắt trũng sâu của Minh",
          "text": "Cũng tàm tạm, đủ sức ngồi giữ cái sạp gỗ này trước khi người ta hốt đi làm đường du lịch. Mà này... về chơi ít hôm hay tính chuyện gì ở cái xóm đang sốt đất này đấy?",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Dự án du lịch sinh thái? Nếu khu này sắp giải tỏa mở đường, giá đất sẽ biến động dữ dội. Khoan, đám thanh niên ngoài kia nhắc tới \"Đồi Thông Xanh\" — cái tên đó nghe quen quen trong bài pitch của ngành bất động sản nghỉ dưỡng.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_04_a",
          "label": "Kéo ghế nhựa ngồi xuống uống chén nước vối với Cô Hai, hỏi thăm tình hình làm ăn và chuyện quy hoạch của xóm.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 10
          },
          "setFlags": {},
          "next": "ch1_05_old_road_encounter_vy",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "warm",
              "stage": "Hơi bất ngờ, rồi rót cho Minh chén nước vối nóng",
              "text": "Ngồi xuống đi cháu. Bảy năm mới thấy một đứa học cao chịu ngồi cái ghế sứt chân này nghe bà già kể chuyện xóm... Dự án thì chưa thấy mặt mũi đâu, chỉ thấy cò đất đi rải cọc làm bà con mất ngủ cả tháng nay rồi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "(Gật đầu ghi nhớ từng cái tên bà nhắc, lòng bắt đầu thấy bất an cho mảnh vườn nhà mình.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_04_b",
          "label": "Trả tiền nhanh, cười lịch sự rồi xin phép về sớm để tránh bị soi mói đời tư.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch1_05_old_road_encounter_vy",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "guarded",
              "stage": "Đặt tiền thừa ngay ngắn lên mặt kính quầy",
              "text": "Ừ, đường dốc trơn, cháu về nghỉ sớm đi. Ở trên phố quen chỗ sạch sẽ, dưới này toàn chuyện lặt vặt thôi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "(Cầm túi đồ bước vội ra ngoài nắng chiều, cảm giác ánh mắt cô Hai vẫn nhìn theo sau lưng mình.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_05_old_road_encounter_vy": {
      "id": "ch1_05_old_road_encounter_vy",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Con Đường Đất Đỏ Sau Bảy Năm",
      "location": "Đoạn đường đất đỏ ngang Trạm Khuyến nông xã Tân Lâm — 16:30 chiều. Hàng keo lá tràm đổ bóng dài vắt ngang vũng nước đọng từ trận mưa tuần trước.",
      "atmosphere": "Tiếng máy nổ bơm nước tưới vườn từ xa, tiếng xào xạc của gió luồn qua tán cây, mùi đất ướt và mùi phân hữu cơ thoang thoảng.",
      "bg": "town_hall",
      "mood": "tense_day",
      "characters": [
        "minh",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Đang mải nhìn lại tấm biển sắt rỉ sét của Trạm Khuyến nông xã, Minh nghe tiếng phanh xe máy rít nhẹ ngay sau lưng. Một chiếc Wave Alpha cũ bạc màu chở hai bao mẫu đất thí nghiệm buộc dây cao su chằng chịt dừng sát mép cỏ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Người cầm lái chống chân xuống đất, tháo chiếc mũ bảo hiểm nửa đầu dính bụi. Mái tóc buộc cao bằng dây chun đen, gò má hơi sạm nắng, chiếc áo bảo hộ xanh công nhân xắn tới khuỷu tay lộ cổ tay gầy nhưng chắc nịch. Thảo Vy nhìn Minh chằm chằm ba giây — không reo lên, cũng không né tránh.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "guarded",
          "stage": null,
          "text": "Nhìn mãi mới ra đấy, anh Minh. Về quay vlog chữa lành hay đi khảo sát đất cho công ty nào thế?",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Câu chào như gáo nước giếng giữa buổi chiều lạnh. Minh sững lại một nhịp, nhận ra ở khóe miệng Vy vẫn còn nét sắc sảo của cô bạn từng đứng nhất lớp Hóa năm nào — chỉ khác là giờ nó bọc thêm lớp gai phòng thủ rất dày.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "neutral",
          "stage": null,
          "text": "Chào Vy. Vẫn nhớ cái giọng cà khịa đó đấy... Anh mới về sáng nay, không quay vlog nào cả.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "tired",
          "stage": "Quay đi tháo dây ràng trên yên xe, giọng đều đều",
          "text": "Thế à? Xin lỗi nếu nói quá. Tuần trước có hai cậu mặc vest cũng về bảo 'tìm lại giá trị nguyên bản', xong hôm sau rao bán lô đất đồi chè bên xã dưới trên TikTok. Tiện đường thì tránh sang bên giùm tôi cái, xe nặng không chống lâu được.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Bốn cái Tết trước, chính cậu buột miệng bảo Vy 'cứ bám lấy cái trạm xã thì cả đời chỉ quanh quẩn tư duy ao làng'. Nhìn vết chai ở ngón cái bàn tay đang tháo dây thun của cô ấy đi — cô ấy chưa từng quên câu đó.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_05_a",
          "label": "Không nói nhiều, bước tới đỡ một bên bao đất nặng đặt xuống thềm trạm giúp Vy.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 5,
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch1_06_chu_bay_tea_probe",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "guarded",
              "stage": "Hơi giật mình khi Minh xắn tay áo đỡ bao đất dính bùn thẳng vào chiếc áo thun sạch",
              "text": "Bẩn hết áo người phố bây giờ... Cảm ơn. Ít ra tay anh vẫn chưa quên cách bê đồ nặng.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Áo giặt được mà. Giờ em làm hết cả cụm khuyến nông này một mình à?",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": null,
              "text": "Làm quen rồi. Để đấy, tôi còn đi nộp báo cáo độ chua đất trước năm giờ.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_05_b",
          "label": "Lùi sang vệ cỏ nhường đường, giữ khoảng cách xã giao: vất vả quá nhỉ, rảnh anh qua chào hỏi sau.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -5
          },
          "setFlags": {},
          "next": "ch1_06_chu_bay_tea_probe",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Nhấc mạnh bao đất xuống thềm một mình không chút chần chừ",
              "text": "Ừ, chào anh Minh. Đường làng tối hay trơn, anh đi cẩn thận kẻo bẩn giày.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "(Nhìn cánh cửa sắt trạm khuyến nông đóng khép sau lưng Vy, bỗng thấy mình đúng nghĩa là một người khách lạ.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_06_chu_bay_tea_probe": {
      "id": "ch1_06_chu_bay_tea_probe",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Chén Trà Đặc Ngoài Sân Gạch",
      "location": "Sân nhà Chú Bảy — 18:15 tối. Ngôi nhà mái thái khang trang nhất xóm Đồi, đèn tuýp sáng trưng rọi xuống chiếc bàn đá hoa cương ngoài hiên.",
      "atmosphere": "Tiếng thời sự tivi vọng ra từ phòng khách, mùi thuốc lá thơm đắt tiền quyện với hương trà móc câu đậm chát.",
      "bg": "tea_hill_rain",
      "mood": "mist",
      "characters": [
        "minh",
        "chu_bay"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Trên đường đi bộ về nhà, Minh bị Chú Bảy gọi giật lại từ cổng sắt. Chú mặc áo phông có cổ gọn gàng, tay cầm chùm chìa khóa xe bán tải, nụ cười hào sảng nhưng cặp mắt sau đuôi chân chim luôn quan sát rất kỹ.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "warm",
          "stage": null,
          "text": "Ấy chà, thằng cháu đích tôn trí thức của xóm Đồi về mà không qua chào chú một câu à? Ngồi xuống uống với chú chén trà nóng cho ấm bụng!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Chú Bảy rót trà đầy tràn chén sứ, đẩy đĩa lạc rang tới trước mặt Minh rồi hạ giọng thân mật kiểu đàn ông với nhau:",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": null,
          "text": "Chú nghe mẹ mày nói trên Sài Gòn dạo này kinh tế khó lắm phải không? Đất cát trên phố đứng hình cả rồi. Nhưng chỗ mình lại khác nhé Minh. Sắp tới tập đoàn ngoài Bắc đổ về làm khu nghỉ dưỡng Đồi Thông Xanh sát chân dốc. Cháu dân công nghệ đầu óc nhanh nhạy, có quen đội nào làm truyền thông hay đầu tư trên ấy không? Mấy mảnh sườn đồi ở đây giá đang còn mềm lắm...",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Khắp từ đầu dốc tới sân nhà chú Bảy đều xoay quanh một chữ \"đất\". Ông chú họ này nắm đường dây cả thôn — muốn biết tình hình tài chính thực sự của xóm này và nhà mình, đây là nguồn tin trực tiếp nhất.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cẩn thận cái giọng vỗ vai \"người nhà\" này. Ở Sài Gòn tao nghe kiểu chào mời cơ hội này trước khi ai đó bị đem ra làm mồi nhiều rồi.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_06_a",
          "label": "Tỏ vẻ hiểu biết thị trường bất động sản phố để dò ngược xem quy hoạch đã chốt tới đâu.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch1_07_porch_dusk_dog",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Trên ấy giờ dòng tiền cũng soi pháp lý kỹ lắm chú ạ. Dự án dưới này đã có quyết định thu hồi mặt bằng hay mới đi gom sổ của dân thôi?",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "warm",
              "stage": "Cười khà khà, vỗ mạnh lên vai Minh",
              "text": "Khá! Hỏi đúng trọng tâm của dân làm ăn rồi đấy! Mới gom rải thảm thôi cháu ạ, ai nhanh tay đi trước mới có phần. Vài hôm nữa có cậu em bên đối tác truyền thông từ Sài Gòn về, chú giới thiệu cho mày gặp làm quen!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_06_b",
          "label": "Nói thẳng mình về quê nghỉ ngơi lấy lại sức, không hiểu và không có ý định dính dáng chuyện đất cát.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 5
          },
          "setFlags": {},
          "next": "ch1_07_porch_dusk_dog",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": "Nụ cười trên môi Chú Bảy tắt chậm lại nửa giây, rồi vẫn gật gù nhấp ngụm trà",
              "text": "À, ừ... Thì chú cũng nói chuyện thời sự thế cho vui cửa vui nhà. Mày giữ sức khỏe đi, trên nhà mẹ mày dạo này cũng hay trái gió trở trời lắm đấy.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": null,
              "text": "(Câu nhắc khéo cuối cùng của Chú Bảy khiến Minh chợt khựng lại: sao chú biết rõ chuyện sức khỏe của mẹ mình như vậy?)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_07_porch_dusk_dog": {
      "id": "ch1_07_porch_dusk_dog",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Ánh Mắt Bên Hàng Rào Râm Bụt",
      "location": "Hiên sau nhà bà Lan, giáp ranh mảnh đất bỏ hoang nhà ông Tư cũ — 20:00 tối. Trời tối đen, chỉ có ngọn đèn sợi đốt vàng đục hắt ra từ cửa bếp.",
      "atmosphere": "Tiếng gió thổi lùa qua hàng râm bụt rậm rạp, tiếng ếch nhái râm ran sau trận mưa cũ, mùi tro bếp nguội.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Sau bữa tối im lặng, Minh bưng tô cơm nguội còn thừa định mang ra góc chuồng gà cũ thì dừng bước. Ở khoảng tối sát hàng rào râm bụt giáp mảnh vườn mọc đầy cỏ dại bên cạnh, hai đốm sáng nhỏ phản chiếu ánh đèn vàng đang nhìn anh không chớp.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Đó là một con chó mực lai cỏ gầy trơ xương sườn, lông bết bùn khô. Chân sau bên trái của nó co khẽ lên khỏi mặt đất — có một vết sẹo dài đã lên da non chạy dọc cổ chân. Minh nhớ Cô Hai từng buột miệng ban chiều: nhà ông Tư cuối dốc bán vườn đi khu công nghiệp, bỏ lại con chó già không ai nuôi, hễ thấy người lạ đi giày hay cầm gậy là nó lẩn mất.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "cun_muc",
          "expression": "guarded",
          "stage": null,
          "text": "(Đứng bất động giữa bụi cỏ, tai dỏng lên căng thẳng, sẵn sàng vọt vào bóng đêm chỉ với một tiếng động nhỏ.)",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Ở thành phố, muốn kết bạn với ai cũng phải có lý do, có giá trị trao đổi. Còn con vật này chỉ đang nhìn xem bàn tay cậu sắp đưa ra là nắm đấm, ống kính điện thoại, hay một ít thức ăn không có bẫy.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_07_a",
          "label": "Ngồi thấp xuống bậc thềm, nhẹ nhàng đặt tô cơm nguội cách ba bước chân rồi nhìn đi chỗ khác cho nó tự quyết định.",
          "condition": null,
          "statsDelta": {
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch1_08_altar_drawer_cliffhanger",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "(Ngồi yên ngắm sương rơi xuống lá chè, không huýt sáo gọi cũng không đưa tay ra.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "anxious",
              "stage": null,
              "text": "(Sau gần năm phút im phăng phắc, nó bước khập khiễng lại gần, ngửi thật lâu quanh mép tô rồi ăn vội vài miếng, mắt vẫn liếc chừng Minh trước khi lùi về bụi râm bụt.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_07_b",
          "label": "Bật đèn flash điện thoại soi rõ vết thương ở chân nó hoặc xua nhẹ để nó khỏi bới rác ban đêm.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch1_08_altar_drawer_cliffhanger",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "angry",
              "stage": null,
              "text": "(Ánh đèn LED trắng lóa khiến con vật giật thót; nó gầm khẽ một tiếng đứt quãng rồi lủi biến mất qua lỗ hổng hàng rào.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "Chỉ định xem chân nó ra sao thôi mà... Nhạy cảm y như mình lúc mới bị sa thải.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch1_08_altar_drawer_cliffhanger": {
      "id": "ch1_08_altar_drawer_cliffhanger",
      "act": 1,
      "chapter": "1 — Khởi Điểm Trong Sương Mù",
      "title": "Ngăn Kéo Dưới Chân Đèn Thờ",
      "location": "Gian giữa phòng thờ nhà bà Lan — 23:30 đêm. Không gian tĩnh mịch, ánh nến đỏ từ bàn thờ hắt lên bức ảnh đen trắng của người cha quá cố.",
      "atmosphere": "Tiếng đồng hồ quả lắc tích tắc nặng nề, xen lẫn tiếng ho khan đứt quãng vọng ra từ phòng ngủ của bà Lan bên vách ngăn mỏng.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "23 giờ 30 mà mắt Minh vẫn mở trừng trừng vì lệch nhịp sinh học tăng ca. Nghe tiếng ho nặng từ buồng mẹ, anh dậy rót cốc nước ấm đặt ngoài bàn gỗ để sáng mai mẹ uống. Lúc đi ngang bàn thờ cha, ánh đèn đỏ khẽ rọi xuống một góc phong bì màu hồng nhạt thò ra từ ngăn kéo tủ gỗ lim khóa hờ — chiếc chìa khóa đồng nhỏ vẫn kẹp quên dưới đế chân nến.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh chợt nhớ lại câu nói lấp lửng lúc tối của Chú Bảy về sức khỏe của mẹ, và đĩa gà luộc chỉ toàn phần ngon dành cho anh ban trưa.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Dữ liệu không nói dối đâu Minh. Mẹ nói \"nhà còn khỏe, còn đủ ăn\", nhưng thuốc giảm đau đâu có tự mọc ra, và ánh mắt Chú Bảy tối nay không hề vô tư.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Đó là đồ riêng của mẹ. Nếu mẹ cố giấu, nghĩa là mẹ còn đang gồng giữ chút thể diện cuối cùng trước mặt con trai.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch1_08_a",
          "label": "Cầm chìa khóa mở nhẹ ngăn kéo kiểm tra xem mẹ đang giấu chuyện gì.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5,
            "gia_dinh": 5
          },
          "setFlags": {
            "mom_debt_discovered": true
          },
          "next": "ch2_01_cold_dawn_orchard",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": "Tay anh khựng lại khi rút ra xấp giấy gồm: ba vỉ thuốc tim mạch và điều trị thoái hóa khớp, một bản photo công chứng Sổ đỏ 6 sào vườn, và tờ giấy viết tay \"Hợp đồng vay hỗ trợ sản xuất\" ghi con số 140.000.000 VNĐ lãi suất thỏa thuận — tên người làm chứng bên dưới là Bảy Hùng.",
              "text": "Một trăm bốn mươi triệu... Mẹ ơi, tại sao mẹ không gọi cho con một câu nào?",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch1_08_b",
          "label": "Khép ngăn kéo lại ngay ngắn, đặt chiếc chìa khóa về chỗ cũ để tôn trọng sự riêng tư của mẹ.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -5
          },
          "setFlags": {},
          "next": "ch2_01_cold_dawn_orchard",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": "Nhấn nhẹ mép phong bì vào trong rồi khép cánh tủ.",
              "text": "Ngày mai mình sẽ tự hỏi thẳng mẹ. Không nên lén lút như kẻ trộm trong chính nhà mình.",
              "condition": null,
              "group": null
            },
            {
              "type": "narration",
              "text": "Trong buồng, tiếng bà Lan trở mình trên chiếc giường gỗ cót két, vẫn hoàn toàn giữ im lặng.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_01_cold_dawn_orchard": {
      "id": "ch2_01_cold_dawn_orchard",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Đất Đỏ Trên Bàn Tay Bàn Phím",
      "location": "Sườn vườn dốc 6 sào chè & bưởi sau nhà — 06:00 sáng. Sương muối đầu mùa phủ trắng mép lá, đất sườn dốc trơn trượt sau sương đêm.",
      "atmosphere": "Tiếng kéo cắt cành tách tách, tiếng chim sâu gọi bầy trong tán bưởi, mùi nhựa cây hăng hắc lẫn mùi mồ hôi lạnh.",
      "bg": "frost_bridge",
      "mood": "frost_night",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Gần một tuần sau khi về quê, nhịp đồng hồ sinh học của Minh vẫn chông chênh. Hôm nay anh dậy từ lúc gà mới gáy, khoác chiếc áo lao động cũ của cha quá cố theo mẹ Lan lên sườn vườn tỉa cành và vun gốc bưởi chuẩn bị vụ Tết.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Chỉ sau bốn mươi phút cầm kéo cộng lực và cuốc cỏ, hai lòng bàn tay quen gõ bàn phím cơ của Minh đã đỏ rộp, một vết phồng vỡ ra rát buốt. Cách đó vài luống, bà Lan vẫn lom khom đều tay dù thi thoảng phải dừng lại chống tay vào thắt lưng thở dốc.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "warm",
          "stage": null,
          "text": "Ấy chết, buông kéo ra đi Minh! Tay con chảy nước rồi kìa. Về nhà rửa nước muối đi, việc đồi dốc này mẹ làm quen từ nhỏ rồi, không sao đâu.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Mười bốn cây số đường mòn không bằng gánh nợ 140 triệu trên vai bà ấy. Mẹ đang cố đuổi mình vào nhà để khỏi nhìn thấy bà thở dốc.",
          "condition": "mom_debt_discovered == true",
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Nhìn dáng mẹ còng lưng giữa sương thế kia, có thật là \"vườn vẫn ổn\" như mẹ nói hôm đầu không?",
          "condition": "mom_debt_discovered == false",
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_01_a",
          "label": "Quấn mảnh vải sạch quanh vết phồng, kiên quyết làm trọn buổi sáng cùng mẹ để hiểu thực tế mảnh vườn.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": 10,
            "doc_lap": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch2_02_hidden_loan_papers",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Phồng tí da chứ có gãy tay đâu mẹ. Mẹ chỉ con cách nhận biết cành sâu bưởi đi, mai con ra cắt nốt dãy dưới cho mẹ đỡ phải leo dốc.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": "Đôi mắt bà ánh lên vẻ xúc động xen lẫn xót xa, nhẹ nhàng chỉ từng mắt cây như dạy đứa trẻ năm xưa",
              "text": "Ừ... cành vượt hướng này phải bấm đi thì quả mới giữ được tới Tết...",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_01_b",
          "label": "Dừng tay vào nhà sớm, mở mạng định tìm thuê thợ làm vườn theo ngày thay sức cho mẹ.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": -5,
            "gia_dinh": -5,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch2_02_hidden_loan_papers",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "guarded",
              "stage": "Nhìn Minh phủi tay bước xuống dốc",
              "text": "Thuê thợ ngày bây giờ bốn trăm nghìn một công đấy con ạ, cả xóm đi làm khu công nghiệp hết rồi lấy đâu ra người...",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "(Cúi nhìn vết phồng đỏ rát trong lòng bàn tay, bỗng thấy khoảng cách giữa tư duy \"mua dịch vụ bằng tiền\" và thực tế nông thôn mênh mông đến lạ.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_02_hidden_loan_papers": {
      "id": "ch2_02_hidden_loan_papers",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Hạn Cuối Trên Tờ Giấy Nợ",
      "location": "Hiên nhà & đầu ngõ bà Lan — 10:30 sáng. Nắng hanh yếu ớt xuyên qua giàn gấc khô trước sân.",
      "atmosphere": "Tiếng xe máy côn gầm nhẹ dừng ngay cổng sắt, tiếng chó sủa vọng từ nhà bên.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "chu_bay",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh đang phơi chiếc áo ướt sương ngoài hiên thì thấy Chú Bảy đi cùng một người đàn ông mặc áo da đen, cổ đeo dây chuyền to bản dừng xe ngay ngõ. Bà Lan vội vàng chạy từ bếp ra, hai tay chùi liên tục vào vạt áo, nét mặt thoáng tái đi.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": null,
          "text": "Chị Lan à, tiện qua xem lại ranh giới mương nước, anh Tuấn bên quỹ tín dụng tư nhân nhắc khéo cuối tháng này đến kỳ tất toán gốc đợt hai rồi đấy. Chị xoay được chưa, hay để tôi nói khó bên dự án người ta ứng trước tiền đặt cọc hai sào mặt dốc?",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "anxious",
          "stage": null,
          "text": "Chú Bảy cho chị khất thêm tới lúc bán xong lứa bưởi Tết với lứa chè đông... Chứ đất ông nhà chị để lại...",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Đúng như tờ hợp đồng 140 triệu dưới ngăn tủ thờ! Lão Bảy giới thiệu chủ nợ cho mẹ vay đúng lúc mổ gối, giờ tính bài ép siết đúng 2 sào mặt tiền cổng dự án với giá bèo.",
          "condition": "mom_debt_discovered == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Khoan đã... \"tất toán gốc đợt hai\"? Cầm cố hai sào mặt dốc? Tại sao mẹ vay tiền mà giấu mình tới tận lúc người ta tới tận cổng nhắc thế này?!",
          "condition": "mom_debt_discovered == false",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Gã áo da đứng sau im lặng bật bật lửa tạch tạch, ánh mắt liếc qua chiếc laptop đặt trên bàn trong nhà. Bà Lan co vai lại, sợ Minh bước ra nhìn thấy cảnh mất thể diện.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_02_a",
          "label": "Bước thẳng ra hiên, nhận mặt nói chuyện sòng phẳng với Chú Bảy để gánh phần áp lực cho mẹ.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 10,
            "gia_dinh": 10
          },
          "setFlags": {
            "mom_debt_discovered": true
          },
          "next": "ch2_03_middleman_price_cut",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Chào chú Bảy. Cháu là Minh, con trai mẹ Lan. Khoản vay 140 triệu với bảng tính lãi từ tháng Ba năm ngoái cháu nắm rồi — để cháu đứng ra làm việc trực tiếp lộ trình trả nợ, chú không cần gợi ý bán đất của mẹ cháu đâu ạ.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": "Nhướng mày ngạc nhiên, liếc nhanh sang gã áo da ra hiệu im lặng rồi cười gượng",
              "text": "À... hóa ra cháu Minh biết cả rồi à? Tốt quá, có thằng cháu làm sếp trên phố lo thì chị Lan nhẹ gánh rồi! Tháng sau đúng hẹn là được nhé.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": "Đợi xe đi khuất, bà ngồi thụp xuống bậc thềm, mắt đỏ hoe",
              "text": "Mẹ xin lỗi... Mẹ sợ con lo...",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_02_b",
          "label": "Đứng nấp sau cánh cửa khép hờ nghe trọn câu chuyện, giữ thể diện cho mẹ và tránh đối đầu ngay lúc chưa có phương án.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -10,
            "tinh_than": -10,
            "doc_lap": -5
          },
          "setFlags": {
            "mom_debt_discovered": true
          },
          "next": "ch2_03_middleman_price_cut",
          "reactions": [
            {
              "type": "narration",
              "text": "Bà Lan gật đầu lia lịa hứa hẹn một cái hẹn mơ hồ để hai người đàn ông chịu quay xe. Khi bước vào nhà thấy Minh đứng lặng sau rèm vải, cả hai mẹ con đều sững người.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "anxious",
              "stage": null,
              "text": "Con... con nghe thấy hết rồi à?",
              "condition": null,
              "group": null
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Không khí giữa hai người bỗng chùng xuống nặng nề suốt cả buổi trưa",
              "text": "Mẹ cứ giấu con mãi thế thì làm sao con giúp được..."
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_03_middleman_price_cut": {
      "id": "ch2_03_middleman_price_cut",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Bàn Cân Ép Giá Đầu Xã",
      "location": "Bãi tập kết nông sản đầu xã Tân Lâm — 14:00 chiều. Bốn chiếc xe tải nhỏ đỗ sát nhau, sọt nhựa bưởi và bao chè xếp ngổn ngang trên nền xi măng ẩm.",
      "atmosphere": "Tiếng máy còi xe inh ỏi, tiếng mặc cả ồn ào xen lẫn tiếng thở dài của mấy bác nông dân lớn tuổi. Mùi bưởi dập lẫn mùi dầu diesel khét nồng.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "thao_vy",
        "chu_bay"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh cùng mẹ chở hai sọt bưởi đầu vụ ra bãi tập kết. Mới tới nơi, không khí đã căng như dây đàn. Tay tài xế xe tải thu mua do Chú Bảy đứng ra điều phối vừa bóc một quả bưởi rồi hất hàm quát lớn: \"Lô này vỏ rám hết rồi, chỉ tính giá hàng dạt tám nghìn một ký thôi! Bán thì cân, không thì chở về mà ăn cho hết!\"",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Thảo Vy đứng chắn trước sọt hàng của hai cụ già cùng tổ hợp tác, trên tay cầm thiết bị đo độ ngọt cầm tay:",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "angry",
          "stage": null,
          "text": "Anh ăn nói cho đàng hoàng! Độ Brix đo tại chỗ đạt 11.5, tuần trước bên anh mới ký cam kết thu mua loại 1 mười tám nghìn, giờ trời mới chớm lạnh anh đánh tụt xuống quá nửa là cướp công người ta à?",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": "Khoanh tay đứng cạnh cabin xe, giọng bình thản đến lạnh người",
          "text": "Thị trường trên phố nó rớt giá theo ngày cô Vy ạ. Xe tôi chạy dầu chạy cầu đường, chở lên không bán được thì ai bù? Bà con cứ ký đi, có tiền mặt cầm về đong gạo còn hơn để thối ngoài vườn.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Cũng một giuộc như cái startup cũ của mày thôi Minh: kẻ nắm đầu ra luôn tự viết lại luật chơi vào phút chót khi người yếu thế không có dữ liệu dự phòng.",
          "condition": "scandal_whistleblew == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Mấy người nông dân này trông thảm y như người dùng vay tiêu dùng bị tụi mày bán data ấy. Cậu định đứng nhìn hay định xía vào?",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch2_03_a",
          "label": "Bước lên dùng tư duy số liệu phân loại lại lô hàng ngay tại bãi cân và bóc lỗi chiêu trò ép giá của thương lái.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 10,
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch2_04_bamboo_mist_dog",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Nếu anh bảo cả lô hỏng vỏ, vậy mình tách riêng 30% trái đẹp nhất cân đúng giá loại 1, phần còn lại mới tính loại 2. Cân điện tử xã ngay bên kia, kéo sang đối chiếu xem cân xe anh có bị hụt lạng không?",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": "Mặt sầm xuống thấy rõ, hất hàm ra hiệu cho tài xế nhượng bộ phân loại",
              "text": "Được lắm, thằng cháu trí thức biết soi cân cơ đấy! Cân tách cho nó ba phần đi, lần sau đừng trách xe tôi không ưu tiên xóm này.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": null,
              "text": "(Liếc nhìn Minh đầy bất ngờ giữa đám đông đang xôn xao bàn tán.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_03_b",
          "label": "Lặng lẽ đứng bên phụ Vy ghi chép khối lượng từng hộ để học cách vận hành thực tế trước khi đối đầu.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch2_04_bamboo_mist_dog",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": "Cầm cây bút bi ghi lại từng mã cân của 6 hộ dân đưa cho Vy",
              "text": "Để anh chép giùm sổ, lát đối chiếu lại với giá thị trường đầu mối bên huyện.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Gật đầu ngắn gọn",
              "text": "Cảm ơn. Ít ra anh không nhảy vào cãi suông.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_03_c",
          "label": "Móc tiền túi bù thẳng phần chênh lệch cho mẹ Lan rồi khuyên mẹ chở hàng về khỏi bán cho bọn ép giá.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": -10,
            "cong_dong": -5,
            "doc_lap": -5
          },
          "setFlags": {},
          "next": "ch2_04_bamboo_mist_dog",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": null,
              "text": "Mẹ đừng bán rẻ mạt thế nữa, con bù tiền lứa này cho mẹ, mình chở về cho hàng xóm.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": "Nhìn sấp tiền Minh rút ra, giọng lạnh đi",
              "text": "Anh có tiền bù cho mẹ anh cả đời được không, Minh? Thế còn mười mấy hộ khác ngoài kia thì sao?",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_04_bamboo_mist_dog": {
      "id": "ch2_04_bamboo_mist_dog",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Điều Không Thể Quay Lại Trong Sương",
      "location": "Rặng tre cuối vườn nhà bà Lan — 07:00 sáng hôm sau. Sương mù giăng ngang tầm ngực, giọt nước đọng nặng trên đầu lá tre rơi lộp bộp xuống đất.",
      "atmosphere": "Không gian yên ắng tuyệt đối của sớm mùa đông vùng đồi; tiếng lá tre cọ vào nhau kẽo kẹt, mùi đất ẩm tinh khiết.",
      "bg": "tea_hill_rain",
      "mood": "mist",
      "characters": [
        "minh",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh bước ra góc vườn hít thở sau một đêm trằn trọc. Gần rặng tre sát bờ rào râm bụt, Cún Mực đang đứng lấp ló.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Con chó mực không còn nép sâu trong bụi rậm nữa; nó đứng cách chỗ Minh năm bước chân, cái đuôi cụp nhẹ nhưng không còn run.",
          "condition": "hasChoice('ch1_07_a')",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Con chó đứng tít bên kia hàng rào nhà bỏ hoang, cổ hạ thấp đầy cảnh giác, chỉ một cử động mạnh của Minh là nó sẽ chạy mất.",
          "condition": "hasChoice('ch1_07_b')",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Trong túi áo khoác Minh là chiếc điện thoại vừa nhận một tin nhắn từ nhóm bạn cũ ở Sài Gòn khoe đang đi glamping Đà Lạt và hỏi: \"Ê Minh, về quê có ảnh nào chill chill cảnh đồng quê chó mèo up story tao xem với.\"",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Một tấm ảnh hay đoạn clip 10 giây quay con chó giữa sương sớm với caption nhẹ tênh — dễ kiếm hàng trăm tim, chứng minh với thiên hạ là mày ổn, mày đang sống cuộc đời thanh cao.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Chỉ một ánh ống kính giơ lên hay một cái vồ tay giả tạo thôi, nó sẽ nhận ra ngay mày cũng giống hệt đám người thành phố tuần trước mang máy ảnh vào xóm quay rồi đá nó ra vệ đường.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_04_a_adopt",
          "label": "Tắt hẳn điện thoại, ngồi bệt xuống bậc đá ẩm 20 phút và đẩy nhẹ bát cháo ấm không ép buộc.",
          "condition": "hasChoice('ch1_07_a') && tinh_than >= 35",
          "statsDelta": {
            "tinh_than": 10
          },
          "setFlags": {
            "cun_muc_adopted": true
          },
          "next": "ch2_05_station_reunion",
          "reactions": [
            {
              "condition": "cun_muc_adopted == true",
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "warm",
              "stage": "Lần đầu tiên nó đặt lưng xuống phần đất có hơi người",
              "text": "(Sau hồi lâu nghe tiếng thở đều đặn của Minh, con vật nhón từng bước dè dặt đi qua hàng rào râm bụt, ăn sạch bát cháo ấm rồi lặng lẽ nằm cuộn tròn cách đầu gối Minh một sải tay.)"
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": "Khẽ cười một mình trong sương lạnh, không chạm tay ép buộc nó.",
              "text": "Ừ, ở đây gió đỡ lùa hơn bên kia đấy."
            }
          ]
        },
        {
          "id": "ch2_04_a_calm",
          "label": "Tắt hẳn điện thoại, ngồi bệt xuống bậc đá ẩm 20 phút và đẩy nhẹ bát cháo ấm không ép buộc.",
          "condition": "!hasChoice('ch1_07_a') || tinh_than < 35",
          "statsDelta": {
            "tinh_than": 10
          },
          "setFlags": {},
          "next": "ch2_05_station_reunion",
          "reactions": [
            {
              "condition": "cun_muc_adopted == true",
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "warm",
              "stage": "Lần đầu tiên nó đặt lưng xuống phần đất có hơi người",
              "text": "(Sau hồi lâu nghe tiếng thở đều đặn của Minh, con vật nhón từng bước dè dặt đi qua hàng rào râm bụt, ăn sạch bát cháo ấm rồi lặng lẽ nằm cuộn tròn cách đầu gối Minh một sải tay.)"
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": "Khẽ cười một mình trong sương lạnh, không chạm tay ép buộc nó.",
              "text": "Ừ, ở đây gió đỡ lùa hơn bên kia đấy."
            },
            {
              "condition": "cun_muc_adopted == false",
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "guarded",
              "stage": null,
              "text": "(Nó chịu bước tới ăn phần cháo Minh để lại rồi lùi ra mép rào nằm canh — khoảng cách vẫn còn nhưng ánh mắt gầm ghè đã dịu đi nhiều.)"
            }
          ]
        },
        {
          "id": "ch2_04_b",
          "label": "Rút điện thoại quay đoạn clip ngắn bỏ phố về quê hoặc cố bước tới vuốt đầu nó cho thân thiết nhanh.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -15,
            "cong_dong": -5
          },
          "setFlags": {},
          "next": "ch2_05_station_reunion",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "angry",
              "stage": null,
              "text": "(Vừa thấy Minh giơ camera bước tới, vết sẹo chân sau như giật lên ký ức gậy gỗ. Nó nhe răng gừ một tiếng khô khốc, quay phắt đầu phóng xuyên qua bụi gai biến mất vào rặng keo.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "(Màn hình điện thoại chỉ thu lại được một mảng sương trắng xóa và tiếng cành khô gãy rắc. Minh tắt video, tự thấy ghê tởm bàn tay vừa giơ máy lên của chính mình.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_05_station_reunion": {
      "id": "ch2_05_station_reunion",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Mực Đỏ Trên Sổ Hợp Tác Xã",
      "location": "Bên trong Trạm Khuyến nông xã Tân Lâm — 15:30 chiều. Căn phòng nhỏ quét vôi vàng bong tróc, kệ sắt xếp đầy lọ mẫu đất, bản đồ thổ nhưỡng xã dán tường và một chiếc máy tính bàn cũ chạy ì ạch.",
      "atmosphere": "Tiếng quạt trần quay lọc xọc dù trời lạnh, tiếng giấy lật sột soạt, mùi sách cũ và thuốc thử đất chua.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh mang trả lại bộ dụng cụ đo độ ẩm đất mẹ Lan mượn tuần trước. Trong phòng, Thảo Vy đang gục trán lên tay trước chồng sổ sách viết tay chi chít số liệu của 12 hộ dân trong Tổ hợp tác. Tờ giấy tính toán lỗ lãi bị gạch xóa đỏ lòm.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "tired",
          "stage": "Không ngẩng đầu lên, giọng khàn đi vì thiếu ngủ",
          "text": "Để ngoài hiên đi anh Minh, hôm nay tôi không tiếp khách...",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "neutral",
          "stage": null,
          "text": "Đừng tự tính bằng tay nữa Vy. 12 hộ, mỗi hộ 3 giống cây và lịch thu hoạch khác nhau, em cộng tay thế này sai một cột là mất trắng tiền đối ứng.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Vy ngẩng lên, mắt hơi đỏ nhưng ánh nhìn sắc lẻm.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "angry",
          "stage": null,
          "text": "Anh tưởng tôi thích làm khổ mình bằng sổ giấy lắm à? Bảy năm trước anh hứa lên phố ổn định rồi kéo tôi đi học nâng cao, xong biệt tích. Bốn năm trước anh về bảo tư duy ở đây là 'ao làng'. Giờ anh đứng đây dạy tôi phải dùng phần mềm gì để thay đời nông dân à?",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Không khí đóng băng. Minh nhìn thấy cạnh khuỷu tay Vy có một cuốn từ điển Nông học cũ mà hồi lớp 12 chính anh đã viết dòng chữ tặng cô ở trang đầu — vẫn còn giữ lại dù gáy sách đã dán băng keo trong.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Nếu mày kể thật chuyện mày ký duyệt hệ thống gian lận rồi lại cầm 60 triệu NDA, cô ấy sẽ khinh mày tới mức nào? Giúp phần sổ sách thôi, giấu quá khứ đi.",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Mày đã trả giá bằng việc từ chối tiền bẩn rồi. Đứng trước người từng tin mình nhất, mày còn định diễn vai kẻ thành đạt nữa sao?",
          "condition": "scandal_whistleblew == true",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch2_05_a",
          "label": "Đặt lòng tự ái xuống, giúp Vy sắp xếp bảng dữ liệu VÀ kể thật toàn bộ phần sai phạm đã ký ở Sài Gòn.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 10,
            "cong_dong": 10,
            "tinh_than": 5
          },
          "setFlags": {
            "past_truth_told_vy": true
          },
          "next": "ch2_06_co_hai_veranda",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "Anh không về để dạy đời ai cả Vy ạ. Công ty anh sập rồi — vì bọn anh làm giả số liệu và bán dữ liệu người dùng, còn chính anh là người ký duyệt kỹ thuật... Anh về đây vì không còn mặt mũi nào ở lại phố nữa.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "guarded",
              "stage": "Im lặng hồi lâu, bàn tay đang nắm chặt bút bi từ từ thả lỏng",
              "text": "Ít nhất lần này anh không nói dối tôi... Ngồi xuống đi. Máy tính bàn bên kia bật chậm lắm, anh giúp tôi gom lại bảng chi phí 12 hộ trước năm giờ được không?",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_05_b",
          "label": "Nhận lỗi chuyện năm xưa và giúp sắp xếp sổ dữ liệu miễn phí cho Tổ hợp tác, nhưng giấu nhẹm biến cố công ty cũ.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 5,
            "cong_dong": 10,
            "tinh_than": -5
          },
          "setFlags": {
            "past_truth_told_vy": false
          },
          "next": "ch2_06_co_hai_veranda",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Chuyện cũ anh sai với em thật. Cho anh ngồi gõ lại đống số liệu này lên bảng tính cho gọn, coi như anh trả nợ một phần lời hứa năm xưa — anh đang nghỉ dài hạn nên rảnh mà.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "tired",
              "stage": "Nheo mắt nhìn anh thoáng nghi ngại, rồi cũng đẩy chồng sổ qua",
              "text": "Tùy anh. Nhưng ở đây làm việc bằng kết quả thật, không có thưởng cuối quý đâu đấy.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_05_c",
          "label": "Chỉ hỏi nhanh thông số phân bón cho mảnh vườn nhà rồi rời đi, giữ đúng ranh giới người dưng.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -5,
            "doc_lap": -5
          },
          "setFlags": {
            "past_truth_told_vy": false
          },
          "next": "ch2_06_co_hai_veranda",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Anh không có ý dạy em đâu. Em gửi anh bảng lịch phun phòng sương muối cho vườn mẹ anh là được rồi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Rút tờ giấy photo kẹp sẵn trên bàn đưa qua",
              "text": "Đây. Về chăm bác gái cẩn thận, dạo này bác hay xuống đây mua thuốc khớp lắm đấy.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_06_co_hai_veranda": {
      "id": "ch2_06_co_hai_veranda",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Hộp Sắt Gỉ Và Nét Chữ Của Cha",
      "location": "Hiên sau tiệm tạp hóa Cô Hai Hạnh — 17:30 chiều. Mưa phùn lất phất rơi xuống khoảng sân gạch đỏ đầy rêu, mấy chậu địa lan cũ đặt sát chân cột gỗ.",
      "atmosphere": "Tiếng mưa gõ đều trên tàu lá chuối sau nhà, tiếng ấm đất sôi lách tách trên bếp than tổ ong nhỏ, mùi trà cổ thụ và mùi giấy cũ lâu năm.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Trời đổ mưa bụi bất chợt khi Minh đi ngang dốc nên anh ghé hiên sau tiệm Cô Hai trú tạm. Cô Hai Hạnh đang ngồi gói từng lạng chè khô vào giấy báo cũ. Thấy Minh, bà chỉ hất cằm ra chiếc ghế gỗ thấp đối diện.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "neutral",
          "stage": null,
          "text": "Ngồi đấy lau nước mưa đi. Dạo này nhìn mày bớt cái vẻ hối hả của thằng mới ở bến xe xuống rồi đấy.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Bà chậm rãi đứng dậy, mở cánh tủ gỗ mun bên trong góc nhà và lấy ra một chiếc hộp bánh bích quy bằng sắt đã gỉ sét. Bên trong là một cuốn sổ tay bìa da màu nâu sờn rách gáy cùng phong thư chưa dán tem ghi dòng chữ: \"Gửi thằng Minh khi nó ra trường.\"",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "hurt",
          "stage": null,
          "text": "Bố mày gửi tao giữ từ mùa thu mười năm trước, trước đêm bão làm gãy giàn bưởi hai tuần. Ông ấy dặn: đừng đưa cho thằng Minh khi nó còn đang hận cái nghèo của đất, chỉ đưa khi nào nó chịu ngồi xuống nghe chuyện làng mà không sốt ruột.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Bố mất vì kiệt sức trong cơn bão năm ấy. Mười năm qua Minh luôn tin bố chết vì làm nông là con đường cùng, nên mới thề sống chết rời khỏi Xóm Đồi.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_06_a_journal",
          "label": "Tắt chuông điện thoại, ngồi xuống phụ Cô Hai buộc dây túi chè và lắng nghe trọn vẹn câu chuyện của cha không ngắt lời.",
          "condition": "cong_dong >= 25",
          "statsDelta": {
            "cong_dong": 10,
            "gia_dinh": 10
          },
          "setFlags": {
            "father_journal_read": true
          },
          "next": "ch2_07_rainy_night_kitchen",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "warm",
              "stage": "Đẩy cuốn sổ da qua bàn trà cho Minh",
              "text": "Bố mày không thua cái cây đâu Minh ạ. Ông ấy lai được giống chè chịu sương muối cực giỏi — thứ giết ông ấy là bọn thương lái câu kết ép nợ lúc giáp Tết để cướp lứa thu hoạch, y hệt cách thằng Bảy đang làm với mẹ mày bây giờ.",
              "condition": "father_journal_read == true",
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "(Mở từng trang sổ tay ố vàng ghi chép chi tiết độ ẩm, cách ủ gốc qua rét và tên một công ty trung gian cũ ở phố; tay Minh siết chặt cuốn sổ mà mắt nhòe đi.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "guarded",
              "stage": null,
              "text": "Cảm ơn cháu phụ giúp. Cuốn sổ này... để khi nào cháu thật sự hiểu người xóm này sống chết vì điều gì, cô sẽ trao tận tay cháu.",
              "condition": "cong_dong < 35",
              "group": null
            }
          ]
        },
        {
          "id": "ch2_06_a_listen",
          "label": "Tắt chuông điện thoại, ngồi xuống phụ Cô Hai buộc dây túi chè và lắng nghe trọn vẹn câu chuyện của cha không ngắt lời.",
          "condition": "cong_dong < 25",
          "statsDelta": {
            "cong_dong": 10,
            "gia_dinh": 10
          },
          "setFlags": {},
          "next": "ch2_07_rainy_night_kitchen",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "warm",
              "stage": "Đẩy cuốn sổ da qua bàn trà cho Minh",
              "text": "Bố mày không thua cái cây đâu Minh ạ. Ông ấy lai được giống chè chịu sương muối cực giỏi — thứ giết ông ấy là bọn thương lái câu kết ép nợ lúc giáp Tết để cướp lứa thu hoạch, y hệt cách thằng Bảy đang làm với mẹ mày bây giờ.",
              "condition": "father_journal_read == true",
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "(Mở từng trang sổ tay ố vàng ghi chép chi tiết độ ẩm, cách ủ gốc qua rét và tên một công ty trung gian cũ ở phố; tay Minh siết chặt cuốn sổ mà mắt nhòe đi.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "guarded",
              "stage": null,
              "text": "Cảm ơn cháu phụ giúp. Cuốn sổ này... để khi nào cháu thật sự hiểu người xóm này sống chết vì điều gì, cô sẽ trao tận tay cháu.",
              "condition": "cong_dong < 35",
              "group": null
            }
          ]
        },
        {
          "id": "ch2_06_b",
          "label": "Nôn nóng hỏi ngay xem trong sổ có giấy tờ đất hay giá trị gì không, hoặc xin phép về sớm vì trời sắp tối.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -10,
            "gia_dinh": -5
          },
          "setFlags": {},
          "next": "ch2_07_rainy_night_kitchen",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "guarded",
              "stage": "Đóng phập nắp hộp sắt gỉ lại, khóa chốt đồng rất gọn",
              "text": "Không có sổ đỏ hay tiền bạc gì trong này đâu cháu ạ. Trời sắp tối rồi, cháu về kẻo mẹ chờ cơm.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "(Bước ra dưới mưa phùn mà lòng hụt hẫng — biết rõ mình vừa đóng sầm một cánh cửa trước mặt.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_07_rainy_night_kitchen": {
      "id": "ch2_07_rainy_night_kitchen",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Bếp Lửa Đêm Mưa",
      "location": "Gian bếp củi nhà bà Lan — 21:00 tối. Mưa đầu đông nặng hạt gõ rào rào lên mái tôn.",
      "atmosphere": "Tiếng lửa củi nổ lép bép trong bếp kiềng, mùi khói củi ẩm nồng ấm, mùi dầu gió xanh thoa khớp gối.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh bê rổ khoai lang vừa vùi tro ra góc hiên bếp. Dưới ánh lửa đỏ chập chờn hắt lên những nếp nhăn sâu quanh khóe mắt, Mẹ Lan đang xắn ống quần xoa dầu gió lên đầu gối phải sưng to bằng quả cam. Thấy Minh nhìn, bà vội kéo gấu quần xuống.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "tired",
          "stage": null,
          "text": "Đừng nhìn thế, trời trở gió khớp già nó nhức tí thôi. Mà này... Minh à...",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Bà cầm que cời khều nhẹ cục than hồng, giọng nhỏ hẳn xuống giữa tiếng mưa rơi:",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "hurt",
          "stage": null,
          "text": "Ở trên phố... có chuyện gì khó nói lắm hả con? Mẹ tuy ít chữ, nhưng mẹ nuôi con từ tấm bé — cả tháng nay con ngủ chẳng yên giấc, điện thoại cứ úp sấp xuống bàn, đến người ta tới đòi nợ trước ngõ mẹ cũng thấy con gồng lên như sắp đứt dây. Nếu ở đây khổ quá, hay con cứ quay lại thành phố đi, mẹ xoay xở một mình được...",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Tất cả lớp mặt nạ \"trưởng phòng nghỉ phép\" vừa rụng hết trước ánh lửa bếp rồi. Mẹ biết từ lâu — mẹ chỉ chờ một câu thật lòng từ chính miệng cậu.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Nếu nói ra cậu mất việc, đang mang vết nhơ và chẳng còn cái danh sếp to để mẹ tự hào, biết đâu mẹ lại càng suy sụp hơn thì sao?",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_07_a",
          "label": "Ngồi sà xuống cạnh bếp tro, nắm lấy bàn tay chai sạn của mẹ và nói thật toàn bộ chuyện sụp đổ ở phố.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": 15,
            "tinh_than": 10,
            "doc_lap": 5
          },
          "setFlags": {
            "past_truth_confessed_mom": true
          },
          "next": "ch2_08_khanh_midnight_call",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "Con không nghỉ phép đâu mẹ ạ. Công ty sụp rồi, con cũng có phần lỗi kỹ thuật trong đó nên bị cho nghỉ... Con sợ mẹ thất vọng nên mới không dám nói.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": "Nước mắt bà lăn dài qua gò má sạm nắng, rơi xuống mu bàn tay Minh nóng hổi; rồi bà bỗng bật cười qua tiếng nấc",
              "text": "Thằng dại này! Mẹ chỉ cần con lành lặn ngồi ăn cơm với mẹ thôi chứ mẹ cần gì cái chức trưởng phòng trên tivi! Mất việc thì làm lại, nhà còn mảnh vườn đây, hai mẹ con mình cùng cày trả nợ...",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "(Lần đầu tiên sau hơn một năm trời, lồng ngực Minh nhẹ bẫng đi một nhịp thật sâu.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_07_b",
          "label": "Tiếp tục né tránh sự thật, nói mình chỉ đang chuyển sang làm dự án tự do vài tháng ở quê cho đỡ căng thẳng.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -10,
            "tinh_than": -10,
            "doc_lap": -5
          },
          "setFlags": {},
          "next": "ch2_08_khanh_midnight_call",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Mẹ nghĩ nhiều rồi, con chuyển sang làm tự do từ xa mấy tháng để phụ mẹ lo khoản 140 triệu thôi. Không có chuyện gì nghiêm trọng đâu.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "guarded",
              "stage": "Ánh lửa phản chiếu nét thất vọng lặng lẽ trong mắt bà; bà gật đầu nhẹ rồi quay vào buồng",
              "text": "Ừ, con đã nói thế thì mẹ tin... Ngủ sớm đi con.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_07_c",
          "label": "Đứng dậy cắt ngang cuộc trò chuyện vì không chịu nổi cảm giác bị thương hại: chuyện trên phố tự con lo được.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -15,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch2_08_khanh_midnight_call",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": null,
              "text": "(Bà thu hai bàn tay lại vào vạt áo, ngồi lặng trước bếp tro sắp tàn.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": null,
              "text": "(Đóng sầm cửa phòng lại sau lưng, nhưng tiếng mưa trên mái tôn cứ vang lên như tiếng trách móc suốt đêm.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch2_08_khanh_midnight_call": {
      "id": "ch2_08_khanh_midnight_call",
      "act": 2,
      "chapter": "2 — Những Vết Nứt Dưới Mái Nhà",
      "title": "Kèo Ngọt Lúc Nửa Đêm",
      "location": "Phòng ngủ cũ của Minh — 23:50 đêm. Bức tường vôi ẩm loang vết ố mưa, trên tường vẫn còn tấm lịch cũ và giá sách thời học sinh.",
      "atmosphere": "Tiếng mưa rơi đều bên ngoài cửa chớp gỗ, tiếng quạt laptop chạy khẽ, màn hình điện thoại bỗng sáng lóa lên tên Khánh.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh vừa nằm xuống giường thì điện thoại đổ chuông liên hồi. Trên màn hình là khuôn mặt rạng rỡ của Khánh ngồi trong quán bar ánh đèn neon ấm áp ở Sài Gòn, phía sau có tiếng nhạc jazz nhẹ.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": null,
          "text": "Nghe này Minh, tao vừa ký xong hợp đồng làm truyền thông tổng thể cho dự án Đồi Thông Xanh ngay xã Tân Lâm nhà mày đấy! Trái đất tròn thật, chú Bảy bên ngoại mày giới thiệu luôn. Tuần sau tao lái xe về khảo sát.",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "guarded",
          "stage": null,
          "text": "Đừng cúp máy vội Minh. Vụ mấy bài báo phanh phui công ty cũ đang làm sếp tổng điên đầu điều tra IP đấy — may cho mày là tao chưa chỉ đích danh ai từng giữ quyền admin. Nể tình bạn cũ tao vẫn chia cho mày một đường sống, nhân tiện tuần sau tao về thẳng Xóm Đồi nhà mày làm dự án Đồi Thông Xanh cùng ông Bảy.",
          "condition": "scandal_whistleblew == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Khánh gửi qua Zalo một file hợp đồng ngắn: dựng gấp hệ thống landing page thu thập thông tin khách đầu tư bất động sản + phễu chạy quảng cáo cho dự án trong 5 ngày, trả nóng 25 triệu đồng tiền mặt trước lúc đoàn của Khánh về tới xã.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "neutral",
          "stage": null,
          "text": "Làm nhanh 5 đêm cho tao thôi. Chẳng ảnh hưởng tới ai ở làng mày đâu, chỉ là trang web giới thiệu nghỉ dưỡng. Mày đang kẹt lo tiền thuốc men với nợ nhà bác gái đúng không? Cầm 25 củ trước đi rồi anh em mình bàn tiếp.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "25 triệu cho 5 ngày code landing page — đúng chuyên môn, không đụng chạm tới sổ đỏ nhà ai ngay lúc này. Nếu từ chối, tháng sau lấy gì xoay khoản lãi 140 triệu của mẹ? Vả lại, nhận làm vẫn giữ được đường dây theo dõi xem Khánh và Chú Bảy định bày trò gì.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Mỗi trang web đẹp đẽ mày dựng cho Khánh sẽ là cái phễu hút tiền đầu cơ đổ ập xuống đầu xóm Đồi — y như cách mày từng nghĩ chỉ ký một dòng API vô hại ở Sài Gòn vậy.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch2_08_a",
          "label": "Nhận kèo làm landing page 25 triệu của Khánh để giải tỏa áp lực tài chính trước mắt và giữ chân trong dự án.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": 15,
            "tinh_than": -10
          },
          "setFlags": {
            "took_khanh_freelance_gig": true
          },
          "next": "ch3_01_khanh_suv_arrival",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Gửi spec kỹ thuật qua đi. Đúng 5 ngày tao giao code, tiền chuyển đủ một cục trước khi tụi mày về tới ngã ba.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "warm",
              "stage": null,
              "text": "Quá chuẩn! Đúng thằng Minh biết điều. Hẹn tuần sau anh em mình làm chầu cá hồ dưới huyện nhé!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch2_08_b",
          "label": "Từ chối thẳng kèo 25 triệu và cảnh cáo Khánh đừng đưa chiêu trò đầu cơ về phá nát Xóm Đồi.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 10,
            "tai_chinh": -5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch3_01_khanh_suv_arrival",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "angry",
              "stage": null,
              "text": "Giữ 25 triệu của mày lại đi Khánh. Tao về đây không phải để mở đường cho tụi mày kéo dân phố về phân lô vườn nhà mẹ tao đâu.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "angry",
              "stage": "Tiếng cười lạnh khẽ qua loa điện thoại",
              "text": "Thanh cao thế thì đừng trách sao tuần sau ra ngõ gặp mặt nhau hơi ngượng đấy Minh ạ. Cứ giữ lấy mấy sào đất dốc của mày cho chặt vào!",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_01_khanh_suv_arrival": {
      "id": "ch3_01_khanh_suv_arrival",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Chiếc Xe Bảy Chỗ Giữa Con Dốc Đất Đỏ",
      "location": "Đầu dốc Xóm Đồi trước tiệm Cô Hai Hạnh — 09:30 sáng. Trời âm u nhiều mây, gió bấc đầu mùa thổi tung bụi đỏ quanh khúc cua hẹp.",
      "atmosphere": "Tiếng động cơ xe SUV đen bóng rì trầm, tiếng đóng cửa xe đầm chắc khác hẳn tiếng xe máy nổ giòn của xóm, tiếng loa phát thanh xã xa xa đọc lịch tiêm phòng gia súc.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "khanh_pho",
        "chu_bay",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Mới hơn chín giờ sáng, cả khúc cua đầu dốc đã xôn xao khác thường. Một chiếc SUV màu đen bóng loáng vừa đỗ xịch ngay trước bậc gỗ tiệm Cô Hai, làm hai thúng bưởi đặt sát lề phải dịch vội vào trong. Cửa ghế phụ bật mở: Khánh bước xuống trong chiếc áo khoác dạ xám dáng dài, kính râm gác lên trán, tay xách hai hộp bánh quy ngoại nhập bọc nơ vàng.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Chú Bảy chạy ra từ sớm, bắt tay Khánh lắc mạnh như tri kỷ lâu năm. Cách đó hai mươi bước chân, Thảo Vy vừa dắt xe đạp thồ chở túi phân vi sinh đi ngang qua thì khựng lại — ánh mắt cô chạm thẳng vào Khánh rồi quét sang Minh đang đứng ở mép hiên nhà đối diện.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": "Nhác thấy Minh, Khánh giơ tay vẫy lớn cố tình cho cả xóm nghe thấy",
          "text": "Ơ kìa Minh! Trùng hợp quá, website chạy mượt lắm ông bạn, bên quỹ đầu tư khen suốt hôm qua đấy! Lại đây chụp chung với chú Bảy kiểu ảnh kỷ niệm ngày khởi công khảo sát nào!",
          "condition": "took_khanh_freelance_gig == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "angry",
          "stage": null,
          "text": "(Sắc mặt Vy tối sầm trong chớp mắt — tên miền trang web quảng cáo dự án resort hôm qua cô vừa soi mã nguồn hóa ra là do chính tay Minh dựng!)",
          "condition": "took_khanh_freelance_gig == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "guarded",
          "stage": "Khánh nhướng mày khi thấy Minh đứng giữa đám bà con, nụ cười bớt tự nhiên đôi chút nhưng vẫn vẫy tay lịch sự",
          "text": "Chào Minh. Hôm nọ gọi mày bận quá nhỉ? Không sao, hôm nay anh em lại gặp nhau giữa xóm Đồi rồi.",
          "condition": "took_khanh_freelance_gig == false",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Đội thanh tra đang sờ tới dữ liệu cũ đấy, liệu hồn mà giữ cái miệng cho khéo.",
          "condition": "(took_khanh_freelance_gig == false) && (scandal_whistleblew == true)",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Áo lạnh dưới này mỏng thế? Có 60 củ trong tài khoản sao không mua cái áo tử tế mà mặc?",
          "condition": "(took_khanh_freelance_gig == false) && (scandal_took_nda == true)",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Mỗi cái vỗ vai của Khánh đều là một đòn đánh dấu lãnh thổ trước mặt cả làng. Hoặc là bước ra vạch ranh giới ngay lúc này, hoặc là lùi vào phòng đóng cửa cho xong.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Khánh không đi một mình — phía sau xe còn hai người cầm máy đo địa chính và flycam. Hắn tính làm truyền thông đè dư luận trước khi dân kịp hiểu giá đất thật.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_01_a",
          "label": "Chủ động bước tách khỏi tầm tay của Khánh, sang đứng hẳn về phía hàng ghế bà con trước tiệm Cô Hai.",
          "condition": "tinh_than >= 35",
          "statsDelta": {
            "cong_dong": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch3_02_stray_shelter_rain",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Chào Khánh. Mày bận tiếp khách với chú Bảy đi, tao qua phụ cô Hai khuân mấy bao cám vào kho kẻo ướt.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": null,
              "text": "(Nụ cười trên môi Khánh cứng lại một giây, rồi nhanh chóng quay sang bắt chuyện với Chú Bảy.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "guarded",
              "stage": null,
              "text": "(Ánh nhìn của Vy bớt gay gắt hơn một chút, nhưng vẫn đầy dấu hỏi khi nhìn sang Minh.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_01_b",
          "label": "Bước lại đứng gần nhóm Khánh để quan sát bản đồ quy hoạch và dò xem ai đứng sau dòng tiền.",
          "condition": "tinh_than >= 35",
          "statsDelta": {
            "doc_lap": 5,
            "cong_dong": -10
          },
          "setFlags": {},
          "next": "ch3_02_stray_shelter_rain",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Đoàn khảo sát đi những khu vực nào thế? Cho tao ngó qua bản đồ ranh giới xem có cắt vào đường nước tưới trên đồi không.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "warm",
              "stage": null,
              "text": "Ấy, cháu Minh hỏi chuẩn quá! Vào đây chú chỉ cho!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": null,
              "text": "(Vy lẳng lặng dắt xe quay đi xuống dốc, không thèm ngoái đầu nhìn lại một lần nào nữa.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_01_c",
          "label": "Choáng ngợp trước cả Khánh lẫn ánh mắt dò xét của Vy; lặng lẽ quay lưng đi tắt đường sau về đóng cửa phòng.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5,
            "cong_dong": -5
          },
          "setFlags": {},
          "next": "ch3_03_locked_room_drift",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": "Tim đập thình thịch trong lồng ngực như hồi sắp vào phòng họp báo cáo số liệu lỗ; Minh rảo bước thật nhanh vào con ngõ hẹp sau lưng tiệm tạp hóa.",
              "text": "Không phải việc của mình... Đừng dính vào bất cứ phe nào hết.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_02_stray_shelter_rain": {
      "id": "ch3_02_stray_shelter_rain",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Mái Hiên Trong Cơn Mưa Rét",
      "location": "Bờ rào sau vườn nhà bà Lan — 16:00 chiều. Mưa bấc kéo về bất chợt, gió quất từng hạt lạnh buốt vào vách ván chuồng củi.",
      "atmosphere": "Tiếng máy phát điện chạy thử ngoài đầu dốc vọng vào, tiếng mưa đổ rào rào trên mái ngói cũ và lá chè, mùi bùn ướt lạnh.",
      "bg": "tea_hill_rain",
      "mood": "rain",
      "characters": [
        "minh",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Buổi chiều, nhóm người đi phát quang cắm cọc ranh giới cho dự án đã chặt trụi bụi tre bên mảnh đất hoang nhà ông Tư cũ. Tấm bạt che mưa duy nhất bị gió lật tung.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Cún Mực đã nằm sẵn trên tấm bao tải khô dưới hiên bếp nhà bà Lan, nghe tiếng gió giật từ phía hàng rào cũ thì ngóc đầu nhìn Minh như muốn báo ngoài kia vừa có kẻ chặt phá rào.",
          "condition": "cun_muc_adopted == true && hasChoice('ch2_04')",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Con chó mực đứng co ro ướt sũng bên đống củi mục sát bờ rào, cái chân sau có vết sẹo run lên từng chặp vì rét buốt. Nó không còn chỗ trốn nào khác sau khi bụi tre bị phát sạch.",
          "condition": "cun_muc_adopted == false && !hasChoice('ch2_04_b')",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Con vật đứng tít ngoài rìa đống đất mới ủi, lông xù lên ướt nhẹp, vừa thấy bóng Minh cầm áo mưa bước ra là nó lùi ngay ba bước, đôi mắt tối đen đầy đề phòng.",
          "condition": "hasChoice('ch2_04_b')",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Một mảnh đất hoang vừa bị dọn trắng trong một buổi chiều để cắm cọc sắt. Thứ duy nhất còn sót lại của người chủ cũ giờ chỉ là một sinh vật nhỏ không biết kêu cứu bằng tiếng người.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_02_a_already",
          "label": "Gia cố thêm tấm che gió cho Cún Mực dưới hiên bếp và kiểm tra lại hàng rào sau vườn.",
          "condition": "cun_muc_adopted == true",
          "statsDelta": {
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch3_04_tea_hill_rain",
          "reactions": [
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "warm",
              "stage": "Nó cọ nhẹ đầu vào ống quần ướt mưa của Minh",
              "text": "(Cún Mực lững thững quay vào nằm gọn trên tấm bao tải khô cạnh bếp củi — chỗ trú quen thuộc của nó suốt mấy hôm nay.)"
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Yên tâm, bụi tre bên kia bị chặt rồi thì cứ ở hẳn trong hiên nhà mình."
            }
          ]
        },
        {
          "id": "ch3_02_a_adopt",
          "label": "Kéo bao tải khô và tấm ván kê góc kín gió dưới hiên bếp, đặt chén nước ấm rồi lùi vào nhà.",
          "condition": "cun_muc_adopted == false && !hasChoice('ch2_04_b')",
          "statsDelta": {
            "tinh_than": 15
          },
          "setFlags": {
            "cun_muc_adopted": true
          },
          "next": "ch3_04_tea_hill_rain",
          "reactions": [
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "warm",
              "stage": "Nó khẽ vẫy đuôi rồi cuộn tròn bên hơi ấm bếp củi",
              "text": "(Đợi khi cánh cửa gỗ khép hờ và tiếng bước chân Minh xa dần, nó rón rén bước qua bậc thềm, hít nhẹ mùi tro ấm rồi nằm gọn trên tấm bao tải khô — cuối cùng cũng chọn tin vào mái nhà này.)"
            }
          ]
        },
        {
          "id": "ch3_02_a_regret",
          "label": "Kéo bao tải khô kê góc kín gió dưới hiên bếp và đặt chén nước ấm trong lặng lẽ.",
          "condition": "cun_muc_adopted == false && hasChoice('ch2_04_b')",
          "statsDelta": {
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch3_04_tea_hill_rain",
          "reactions": [
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "cun_muc",
              "expression": "hurt",
              "stage": null,
              "text": "(Nó đứng nhìn chỗ trú ấm hồi lâu dưới mưa, nhưng vết sẹo cũ khiến nó không dám bước qua ngưỡng hiên — chỉ ăn vội miếng cơm rồi mất hút vào màn mưa xám.)"
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "Xin lỗi... Có những niềm tin một lần giơ máy lên là mất thật."
            }
          ]
        },
        {
          "id": "ch3_02_b",
          "label": "Kệ nó tự tìm chỗ trú vì còn đang rối đầu chuyện đất đai, vả lại nhà cũng không dư sức nuôi thêm miệng ăn.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch3_04_tea_hill_rain",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Đóng chặt cửa sổ gỗ ngăn gió lùa",
              "text": "Mùa đông năm nay người còn chưa lo nổi thân, lấy đâu ra lòng thương mà rước thêm gánh nặng.",
              "condition": null,
              "group": null
            },
            {
              "type": "narration",
              "text": "Ngoài hiên, tiếng mưa át đi tiếng chân nhỏ bước chậm rãi rời khỏi bờ rào.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_03_locked_room_drift": {
      "id": "ch3_03_locked_room_drift",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Bốn Bức Tường Mùi Vôi Ẩm",
      "location": "Phòng ngủ cũ của Minh — suốt 3 ngày mưa rét liên tiếp. Cửa chớp gỗ khép kín ban ngày, màn hình laptop sáng trắng giữa căn phòng tối.",
      "atmosphere": "Tiếng mưa gõ đều đặn đến phát điên trên mái tôn, tiếng thìa chạm bát nhẹ ngoài cửa phòng khi Mẹ Lan đặt khay cơm rồi lẳng lặng bước đi.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Ba ngày trôi qua lúc nào Minh cũng không nhớ rõ. Ngoài đầu dốc, đoàn của Khánh và Chú Bảy rục rịch đo đạc. Còn trong này, Minh trượt dài vào thói quen cũ những ngày cuối ở Sài Gòn: ngủ từ 5 giờ sáng tới 2 giờ chiều, nửa đêm mở hàng chục tab tuyển dụng rồi lại tắt sạch trước khi bấm nộp hồ sơ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngoài khe cửa gỗ, có tiếng bước chân chậm chạp dừng lại. Không tiếng gõ cửa. Chỉ có tiếng khay nhôm đặt nhẹ xuống chiếc ghế đẩu trước phòng.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "hurt",
          "stage": "Giọng mẹ vọng qua ván cửa mỏng, cố giữ bình tĩnh nhưng hơi run",
          "text": "Minh ơi... chiều nay mẹ hâm lại nồi cá kho, con dậy ăn nóng kẻo đau dạ dày nhé. Ngoài ngõ họ dựng biển dự án rồi đấy... nhưng con mệt thì cứ nghỉ thêm đi, đừng cố.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Thấy chưa? Không ai bắt cậu phải làm anh hùng cả. Cứ khóa cửa thêm vài tuần nữa đi. Mẹ vẫn nấu cơm, tiền tiết kiệm vẫn còn cầm cự được — thế giới ngoài kia tự nó quay cũng chẳng cần cậu.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Nghe giọng mẹ đi: bà ấy đang sợ chính đứa con trai trong căn phòng này hơn cả bọn đòi nợ ngoài ngõ. Cậu còn định giam mình sau cánh cửa gỗ này tới bao giờ?",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_03_a",
          "label": "Kéo chăn trùm qua đầu, tắt đèn bàn và tự nhủ chờ qua đợt mưa bão rồi tính tiếp.",
          "condition": null,
          "statsDelta": {
            "doc_lap": -15,
            "tinh_than": -15,
            "gia_dinh": -10
          },
          "setFlags": {
            "rural_escapism_loop": true
          },
          "next": "ch3_05_grocery_standoff",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Quay mặt vào bức tường ẩm mốc, nghe tiếng bước chân mẹ lùi xa dần ngoài hành lang.",
              "text": "Thêm một ngày nữa thôi... Ngày mai mình sẽ tính.",
              "condition": null,
              "group": null
            },
            {
              "type": "narration",
              "text": "Nhưng ba ngày nối tiếp ba ngày, ngoài tiệm Cô Hai bắt đầu vang lên tiếng còi xe tải đo đường mà Minh không hay biết.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_03_b",
          "label": "Bật dậy mở toang cửa chớp cho gió lạnh tạt vào mặt, ăn sạch bát cơm rồi chạy ngay ra tiệm Cô Hai.",
          "condition": null,
          "statsDelta": {
            "tinh_than": 10,
            "doc_lap": 10
          },
          "setFlags": {},
          "next": "ch3_05_grocery_standoff",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Rửa mặt bằng nước giếng lạnh cóng đến buốt óc, khoác vội chiếc áo mưa chạy thẳng xuống dốc.",
              "text": "Mẹ ơi lát con về! Con không trốn trong cái phòng này nữa đâu!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": null,
              "text": "(Đứng bên cửa bếp nhìn bóng con trai chạy dưới mưa, bà chớp mắt gạt vội giọt nước trên gò má.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_04_tea_hill_rain": {
      "id": "ch3_04_tea_hill_rain",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Cơn Mưa Trên Đồi Chè Tân Lâm",
      "location": "Chòi canh bằng gỗ tạp giữa sườn đồi chè — 17:15 chiều. Mưa trút xối xả, bầu trời sà xuống sát ngọn đồi xanh sẫm.",
      "atmosphere": "Tiếng mưa đập ầm ầm lên mái lá cọ dột hai góc, tiếng sấm rền xa, mùi lá chè bị dập hòa với mùi đất đỏ bốc hơi.",
      "bg": "tea_hill_rain",
      "mood": "rain",
      "characters": [
        "minh",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh lên sườn đồi phụ bà con thu tấm bạt che phân hữu cơ thì mắc kẹt giữa trận mưa xối xả. Dưới mái chòi gỗ chỉ vừa hai người đứng, Thảo Vy đang ngồi vắt gấu áo mưa ướt sũng, đầu gối trầy một vệt dài do trượt dốc.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Không khí trong chòi đặc quánh sự đối đầu. Vy nhìn thẳng vào mắt Minh, không né tránh nửa ly.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "hurt",
          "stage": null,
          "text": "Anh từng kể thật chuyện anh ký bậy ở Sài Gòn làm tôi tưởng anh hối cải thật rồi cơ đấy! Thế cái trang web quảng cáo dự án Đồi Thông Xanh sáng nay tên Khánh vừa khoe — tại sao mã nguồn và tên miền phụ lại trùng hệt cấu trúc anh vừa dựng cho tôi tuần trước?!",
          "condition": "took_khanh_freelance_gig == true && past_truth_told_vy == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "angry",
          "stage": null,
          "text": "Giờ thì tôi hiểu sao anh về đây rồi! Làm việc cho tên Khánh đúng không? Sáng nay hắn đứng giữa đầu dốc cảm ơn anh như người nhà, còn tôi thì như con ngốc ngồi đưa sổ sách Tổ hợp tác cho anh gõ lại!",
          "condition": "took_khanh_freelance_gig == true && past_truth_told_vy == false",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "guarded",
          "stage": null,
          "text": "Sáng nay thấy đoàn của bạn anh kéo vào xóm, sao anh cứ lảng tránh ánh mắt tôi thế? Rốt cuộc anh về đây trốn chuyện gì trên phố, hay vẫn giữ cái thói thấy dân quê tụi tôi ngây thơ nên giấu nhẹm hết?",
          "condition": "took_khanh_freelance_gig == false && past_truth_told_vy == false",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "tired",
          "stage": null,
          "text": "Sáng nay thấy anh tự tách khỏi tên Khánh, tôi biết anh không cùng phe với hắn... Nhưng Minh à, bảy năm trước anh bỏ tôi lại giữa những lời hứa dở dang. Đợt này anh giúp Tổ hợp tác được mấy bữa rồi lại bỏ đi tiếp?",
          "condition": "took_khanh_freelance_gig == false && past_truth_told_vy == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Tiếng sấm rền vang cắt ngang câu nói. Minh nhìn giọt nước mưa chảy dọc từ đuôi tóc Vy xuống cổ áo bảo hộ bạc màu — nhận ra nếu không đặt hết bài ngửa ra ngay dưới mái chòi này, anh sẽ vĩnh viễn mất người bạn thật sự duy nhất ở xóm Đồi.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_04_a",
          "label": "Xin lỗi trọn vẹn về sự ngạo mạn 7 năm qua, thú nhận mọi sự thật chưa kể và cam kết sát cánh đến cùng.",
          "condition": null,
          "statsDelta": {
            "cong_dong": 10,
            "tinh_than": 10
          },
          "setFlags": {
            "vy_reconciled": true,
            "past_truth_told_vy": true
          },
          "next": "ch3_05_grocery_standoff",
          "reactions": [
            {
              "condition": "took_khanh_freelance_gig == true",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "Anh sai suốt từ hồi bốn năm trước lẫn lúc mới về đây. Anh nhận 25 triệu dựng trang web đó vì quá hoảng trước giấy nợ 140 triệu của mẹ, anh hèn nhưng anh không hề bán dữ liệu của Tổ hợp tác. Anh chưa từng coi thường công việc của em — anh chỉ ghen tị vì em dám ở lại giữ điều tử tế trong khi anh tự bán mình ở phố."
            },
            {
              "condition": "took_khanh_freelance_gig == false",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "Anh sai suốt từ hồi bốn năm trước lẫn lúc mới về đây. Anh chưa từng coi thường công việc của em — anh chỉ ghen tị vì em dám ở lại giữ điều tử tế trong khi anh tự bán mình ở phố."
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": "Vy im lặng nhìn màn mưa gần một phút, vai khẽ run rồi từ từ lấy chiếc khăn mùi soa khô trong túi ném sang cho Minh",
              "text": "Lau mặt đi... Lần cuối tôi tin lời anh đấy Minh. Nếu anh lại chạy trốn hoặc đâm sau lưng bà con thêm lần nữa, tôi không tha thứ đâu.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_04_b",
          "label": "Biện minh cho lựa chọn thực dụng của mình và phản bác rằng lý tưởng của Vy đang đẩy dân làng vào cảnh đói khổ.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -10,
            "doc_lap": 5
          },
          "setFlags": {
            "vy_reconciled": false
          },
          "next": "ch3_05_grocery_standoff",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "angry",
              "stage": null,
              "text": "Đừng lúc nào cũng đứng trên bục đạo đức mà phán xét anh như thế Vy! Em giữ nông sản sạch nhưng đến kỳ đáo hạn nợ 140 triệu của mẹ anh hay tiền thuốc của bà con, lý tưởng có trả thay được không?",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "angry",
              "stage": "Vy đứng phắt dậy đội mũ áo mưa, bất chấp trời vẫn còn xối xả",
              "text": "Ít nhất tôi không giẫm lên mảnh đất nuôi mình lớn để kiếm tiền! Đường ai nấy đi đi, anh Minh!",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_05_grocery_standoff": {
      "id": "ch3_05_grocery_standoff",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Ngưỡng Cửa Tiệm Tạp Hóa",
      "location": "Trước tiệm tạp hóa Cô Hai Hạnh — 10:00 sáng hôm sau. Dây đo địa chính màu cam chăng ngang hàng rào gỗ trước quán; hai thanh niên mặc áo bảo hộ đang đóng cọc tre sát chân cột hiên.",
      "atmosphere": "Tiếng búa đóng cọc chát chúa, tiếng cãi cọ xôn xao của mấy bà hàng xóm tụ tập xem, mùi vôi vữa cũ.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "co_hai",
        "chu_bay",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Khi Minh vừa bước tới đầu dốc, cảnh tượng trước tiệm Cô Hai đã náo loạn. Một cái cọc sơn đỏ được đóng cách thềm cửa tiệm chưa đầy hai gang tay. Cô Hai Hạnh đứng chắn trước quầy gỗ, tay ôm chặt hộp bánh sắt gỉ đựng giấy tờ viết tay năm 1998.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": "Cầm cuộn bản vẽ vẫy trước mặt Cô Hai",
          "text": "Bà Hai thông cảm, tuyến đường mở rộng dự án Đồi Thông Xanh đi thẳng qua đúng nền sạp này. Đất bà hồi xưa mua giấy tay chưa ra sổ, bên dự án hỗ trợ cho bốn mươi triệu dọn hàng về nhà ở, ký luôn sáng nay cho đỡ lằng nhằng!",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "angry",
          "stage": null,
          "text": "Tôi bán quán góc dốc này ba mươi năm rồi ông Bảy! Cái quán là cần câu cơm của cả tôi lẫn mấy chục cụ già gửi rau gửi bưởi. Bốn mươi triệu mua nổi góc tường nào ngoài kia mà ông bảo hỗ trợ?!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Khánh đứng nép dưới tán dù bên cạnh xe, nhấp ngụm cà phê lon rồi liếc sang Minh như đang chờ xem Minh sẽ chọn đứng bên nào.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Hợp đồng giấy viết tay năm 1998 nếu ở ổn định không tranh chấp trước năm 2004 vẫn đủ điều kiện pháp lý xin cấp quyền hoặc bồi thường theo giá thị trường — Chú Bảy đang lợi dụng sự thiếu hiểu biết luật của Cô Hai để ép ký non trước cuộc họp thôn!",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cứng đầu đối đầu công khai thì Chú Bảy sẽ cắt sạch đường xe thu mua của vườn mẹ mày ngay lập tức. Còn nếu khéo léo đặt cọc giữ chân thì có khi cứu được quán mà không phải tuyên chiến.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_05_a",
          "label": "Đứng chắn trước mũi cọc tre đối đầu công khai với Chú Bảy và góp 15 triệu quỹ bảo chứng pháp lý giữ tiệm cho Cô Hai.",
          "condition": "tai_chinh >= 20",
          "statsDelta": {
            "tai_chinh": -15,
            "cong_dong": 20,
            "doc_lap": 5
          },
          "setFlags": {
            "co_hai_shop_saved": true,
            "chu_bay_hostile": true
          },
          "next": "ch3_06_lakeside_banquet",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "angry",
              "stage": null,
              "text": "Nhổ cái cọc này ra đi! Luật Đất đai quy định đất sử dụng ổn định trước năm 2004 không tranh chấp không thể cưỡng chế bằng tờ giấy viết miệng thế này đâu chú Bảy. Cháu bỏ trước 15 triệu làm chi phí mời công chứng viên và đo đạc độc lập cho cô Hai!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "angry",
              "stage": "Ném mạnh cuộn bản vẽ xuống thùng xe bán tải, chỉ thẳng tay vào mặt Minh",
              "text": "Mày giỏi lắm thằng Minh! Hôm nay mày dám làm bẽ mặt tao giữa dốc làng, từ mai đừng hòng có chiếc xe buôn nào thèm bén mảng vào vườn nhà mẹ mày nữa!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "warm",
              "stage": null,
              "text": "(Cô Hai rưng rưng nắm lấy cánh tay Minh, ánh mắt cả xóm nhìn anh thay đổi hẳn.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_05_b",
          "label": "Đàm phán khéo giữ thể diện cho Chú Bảy: dùng 15 triệu đặt cọc kỹ thuật hoãn đo đạc tới sau cuộc họp thôn.",
          "condition": "(doc_lap >= 45 || took_khanh_freelance_gig == true) && tai_chinh >= 20",
          "statsDelta": {
            "tai_chinh": -15,
            "cong_dong": 10,
            "doc_lap": 5
          },
          "setFlags": {
            "co_hai_shop_saved": true
          },
          "next": "ch3_06_lakeside_banquet",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Chú Bảy với cô Hai đều là người một xóm, cãi nhau giữa đường mất hay. Cháu xin ứng trước 15 triệu làm tiền bảo chứng thiện chí — giữ nguyên hiện trạng quán cho tới sau cuộc họp thôn tuần sau, để bà con bàn kỹ phương án bồi thường hoặc hợp tác cho đẹp lòng cả hai bên.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": "Nhướn mày tán thưởng chiêu lùi một bước của Minh, gật nhẹ ra hiệu cho Chú Bảy đồng ý",
              "text": "Hợp lý đấy chú Bảy, cứ để cậu Minh lo phần thủ tục hoãn, đừng làm to chuyện ảnh hưởng tiến độ.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": "Hừ khẽ một tiếng nhưng vẫn rút đội đo đạc lại",
              "text": "Nể mặt thằng Minh đứng ra bảo lãnh tao cho khất tới ngày họp thôn. Rút dây đi!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_05_c",
          "label": "Khuyên Cô Hai đừng cố chống lại quy hoạch, nhận tiền đền bù rồi thu dọn hàng hóa cho an toàn.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -15,
            "tinh_than": -10
          },
          "setFlags": {
            "co_hai_shop_saved": false
          },
          "next": "ch3_06_lakeside_banquet",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "Cô Hai à, kiện tụng tốn kém mà mình không thắng nổi đâu. Cô giữ lại 40 triệu dưỡng già còn hơn mất trắng...",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "hurt",
              "stage": "Cô Hai nhìn Minh bằng ánh mắt lạnh băng xa lạ, rồi lặng lẽ buông tay khỏi quầy gỗ quay vào trong",
              "text": "Tôi không nhờ cậu dạy tôi cách bỏ cuộc, cậu Minh ạ.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "warm",
              "stage": "Vỗ vai Minh cười đắc ý",
              "text": "Thế mới phải đạo chứ cháu! Lát rảnh qua hồ ăn cơm với chú và thằng Khánh!",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_06_lakeside_banquet": {
      "id": "ch3_06_lakeside_banquet",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Bàn Tiệc Ven Hồ Huyện",
      "location": "Phòng VIP quán cá lăng ven hồ huyện — 19:30 tối. Đèn vàng ấm áp, mặt hồ ngoài cửa kính đen thẫm, trên bàn bày toàn món đặc sản đắt tiền và chai rượu ngoại mở sẵn.",
      "atmosphere": "Tiếng cụng ly lanh canh, tiếng nhạc nhẹ phát từ loa quán, mùi cá nướng riềng mẻ quyện mùi nước hoa đắt tiền của Khánh.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "khanh_pho",
        "chu_bay"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Bất chấp căng thẳng ban sáng, Khánh vẫn nhắn tin mời bằng được Minh ra quán cá ven hồ nói chuyện \"như hai thằng đàn ông trưởng thành\". Trên bàn chỉ có ba người: Minh, Khánh, và Chú Bảy.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Khánh đẩy qua mặt bàn kính một tập hợp đồng dày cộp đóng gáy xoắn bóng loáng và tờ séc mẫu.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": null,
          "text": "Nghe tao nói hết đã Minh. Dự án cần 3 hộ cuối cùng ngay dốc cổng chính — trong đó có mảnh vườn 6 sào nhà bác Lan. Nếu mày đứng tên 'Cố vấn Cộng đồng' cho dự án và quay một series 3 video kể chuyện 'người trẻ giúp quê hương chuyển mình', bên quỹ duyệt thẳng cho mày 150 triệu hoa hồng, cộng thêm giá mua vườn nhà bác Lan cao hơn mặt bằng 20% để bác trả đứt 140 triệu nợ và lên phố dưỡng già.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "warm",
          "stage": null,
          "text": "Nói thật với cháu, làm nông giờ chỉ có lỗ với sương muối. Mẹ mày khớp gối sưng vù quanh năm, chú nhìn còn xót! Ký một nét bút là cả nhà mày đổi đời trước Tết, việc gì phải đâm đầu vào chỗ chết cùng con Vy?",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "150 triệu hoa hồng + bán được mảnh vườn dốc = hết sạch nợ 140 triệu của mẹ, mẹ không phải lê lết ngoài sương muối nữa, tài khoản mày lập tức sung túc.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Nhìn kỹ trang phụ lục số 4 kìa: điều khoản \"chuyển đổi mục đích sử dụng toàn khu\" đồng nghĩa với việc 3 hộ cuối ký xong, đường nước tưới trên đồi sẽ bị chặn vĩnh viễn — 12 hộ còn lại của Tổ hợp tác sẽ chết khô buộc phải bán tháo.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_06_a",
          "label": "Cầm bút ký thỏa thuận cố vấn môi giới, chấp nhận đổi mảnh đất và lương tâm để giải thoát gánh nặng tiền bạc cho mẹ.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": 30,
            "cong_dong": -30,
            "tinh_than": -20,
            "gia_dinh": -10
          },
          "setFlags": {
            "signed_land_broker_deal": true
          },
          "next": "ch3_08_city_vs_soil_clash",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Đầu bút bi lạnh ngắt chạm xuống dòng chữ \"Bên B\". Chữ ký của Minh hơi run, giống hệt lúc ký luồng API ở Sài Gòn hai tháng trước.",
              "text": "Chuyển trước phần đặt cọc vào tài khoản mẹ tao. Và đừng làm nhục cô Hai thêm nữa.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "warm",
              "stage": "Cười lớn nâng ly rượu lên",
              "text": "Hoan hô! Thế mới là thằng Minh không để cảm xúc dắt mũi! Ngày mai mình xuống quay cảnh đầu tiên nhé!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_06_b",
          "label": "Đẩy tập hợp đồng trả lại giữa bàn, từ chối dứt khoát kèo 150 triệu và đứng dậy bỏ về.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 15,
            "cong_dong": 10,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch3_07_coop_prototype",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Cái giá cao hơn 20% của tụi mày thực chất là ép mua trọn khu rồi cắt đường nước của 12 hộ còn lại. Tao không bán vườn mẹ tao, cũng không bán đứng bà con lần thứ hai đâu.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "angry",
              "stage": "Đập mạnh cốc rượu xuống bàn",
              "text": "Thằng ngu! Mày cứ giữ lấy cái sĩ diện rỗng tuếch đó mà gặm qua mùa đông nhé!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": null,
              "text": "(Không cản, chỉ nhìn theo bóng Minh khuất sau cửa kính quán cá bằng ánh mắt lạnh lẽo.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_07_coop_prototype": {
      "id": "ch3_07_coop_prototype",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Mã QR Trên Thúng Chè Sạch",
      "location": "Trạm Khuyến nông xã Tân Lâm — 14:00 chiều. Bàn làm việc dài phủ kín bao bì mẫu, cân điện tử và chiếc laptop của Minh nối mạng bằng cục phát 4G chập chờn.",
      "atmosphere": "Tiếng gõ phím lách cách liên tục, tiếng máy in nhiệt rè rè nhả từng tem nhãn giấy, mùi trà sao khô thơm nức và mùi cà phê đen đặc.",
      "bg": "town_hall",
      "mood": "tense_day",
      "characters": [
        "minh",
        "thao_vy",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Trở về sau bữa tiệc ven hồ, Minh hiểu rằng nếu chỉ nói đạo đức suông mà không mang lại đầu ra thật trước Tết, chính bà con cũng sẽ quay lưng bán đất cho Chú Bảy. Anh mang chiếc laptop duy nhất sang Trạm Khuyến nông, ngồi cùng Thảo Vy và Cô Hai.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "warm",
          "stage": "Mở cuốn sổ bìa da cũ của cha đặt cạnh laptop",
          "text": "Vy nhìn trang này đi: bố anh ghi từ 2015 công thức ủ phân hữu cơ từ vỏ trấu trộn men vi sinh giữ nhiệt gốc chè qua đợt rét đậm, và giống trà tuyết cổ thụ sau đồi chịu lạnh tới 2 độ C! Mình đưa câu chuyện canh tác thật này kèm ảnh vườn từng hộ vào mã QR truy xuất nguồn gốc — không nói dối, không nổ chỉ số ảo!",
          "condition": "father_journal_read == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "warm",
          "stage": "Mắt bà sáng rực",
          "text": "Bố mày mà nhìn thấy thằng con trai ngồi ghép từng trang sổ cũ vào cái máy tính này chắc ông ấy mừng khóc dưới suối vàng mất!",
          "condition": "father_journal_read == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "neutral",
          "stage": null,
          "text": "Đất của 12 hộ sạch thật, độ Brix bưởi đạt chuẩn, nhưng không có thương hiệu thì dân phố cứ nghĩ mình bán hàng chợ đội lốt. Anh định làm thế nào trong ba tuần?",
          "condition": "father_journal_read == false",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Đây là sản phẩm đầu tiên trong đời mày làm không phải để lừa nhà đầu tư: đặt hàng trực tiếp từ vườn tới nhóm khách chung cư quen ở phố, thu cọc 50% trước Tết để bà con có vốn xoay vòng. Nhưng nếu dồn hết sức vào Tổ hợp tác, công việc tự do kiếm tiền trả nợ riêng của mẹ mày có kịp không?",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_07_a_journal",
          "label": "Dốc toàn lực dựng trọn hệ thống Pre-order Tết & QR truy xuất thật tích hợp kỹ thuật trong sổ cha cho 12 hộ Tổ hợp tác.",
          "condition": "doc_lap >= 45 && tai_chinh >= 10 && father_journal_read == true",
          "statsDelta": {
            "doc_lap": 10,
            "cong_dong": 20,
            "tai_chinh": -5,
            "tinh_than": 5
          },
          "setFlags": {
            "coop_digital_built": true
          },
          "next": "ch3_08_city_vs_soil_clash",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Lần này mình làm sản phẩm thật. Mỗi mã QR quét ra đúng mặt chủ vườn, đúng ngày hái, đúng nhật ký phân bón. Chiều nay test 50 đơn đầu tiên gửi nhóm khách quen của anh.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": "Lần đầu tiên sau bảy năm, Vy nở một nụ cười rạng rỡ thật sự — nụ cười làm cô trông trẻ lại như thời còn ngồi chung bàn học.",
              "text": "Được! Tôi đi gom danh sách sản lượng từng vườn ngay đây!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_07_a_clean",
          "label": "Dốc toàn lực dựng trọn hệ thống Pre-order Tết & QR truy xuất thật cho 12 hộ Tổ hợp tác, trích 5 triệu chi phí in ấn.",
          "condition": "doc_lap >= 45 && tai_chinh >= 10 && father_journal_read == false",
          "statsDelta": {
            "doc_lap": 10,
            "cong_dong": 15,
            "tai_chinh": -5
          },
          "setFlags": {
            "coop_digital_built": true
          },
          "next": "ch3_08_city_vs_soil_clash",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Lần này mình làm sản phẩm thật. Mỗi mã QR quét ra đúng mặt chủ vườn, đúng ngày hái, đúng nhật ký phân bón. Chiều nay test 50 đơn đầu tiên gửi nhóm khách quen của anh.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": "Lần đầu tiên sau bảy năm, Vy nở một nụ cười rạng rỡ thật sự — nụ cười làm cô trông trẻ lại như thời còn ngồi chung bàn học.",
              "text": "Được! Tôi đi gom danh sách sản lượng từng vườn ngay đây!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_07_b",
          "label": "Từ chối gánh hệ thống chung; chỉ hướng dẫn Vy cơ bản rồi rút về nhận job freelance kỹ thuật hợp pháp tự trả nợ cho mẹ.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": 15,
            "doc_lap": 5,
            "cong_dong": -5,
            "tinh_than": 5
          },
          "setFlags": {
            "coop_digital_built": false
          },
          "next": "ch3_08_city_vs_soil_clash",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "Anh gửi em mẫu file Google Sheet tự động này. Thú thật anh đang treo khoản nợ 140 triệu trên đầu mẹ, anh phải nhận dự án code ngoài giờ cho khách quốc tế mới kịp rút tiền trước Tết.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Thở dài rất khẽ nhưng gật đầu thông cảm",
              "text": "Tôi hiểu. Không ai bắt anh phải ôm hết cả xóm đâu Minh. Cảm ơn cái file này.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch3_07_c",
          "label": "Dựng giao diện qua loa cho có rồi bỏ dở giữa chừng khi thấy kết nối mạng yếu và dữ liệu lộn xộn.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -10,
            "tinh_than": -10,
            "doc_lap": -5
          },
          "setFlags": {
            "coop_digital_built": false
          },
          "next": "ch3_08_city_vs_soil_clash",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": "Nhìn chiếc laptop gập lại giữa đống giấy ngổn ngang",
              "text": "Mất kiên nhẫn rồi à? Thôi để đấy tôi tự tính tay tiếp vậy, ít ra sổ giấy không bị rớt mạng.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_08_city_vs_soil_clash": {
      "id": "ch3_08_city_vs_soil_clash",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Ranh Giới Trên Bờ Đập Đất Đỏ",
      "location": "Bờ đập hồ chứa nước tưới cuối Xóm Đồi — 21:00 tối. Gió bấc thổi rít qua mặt nước đen kịt, ánh đèn pha xe SUV của Khánh quét sáng rực một góc bờ đập.",
      "atmosphere": "Tiếng gió rít ù ù bên tai, tiếng sóng nước vỗ vào bờ đá hộc, tiếng cửa xe đóng sập nặng nề.",
      "bg": "town_hall",
      "mood": "night",
      "characters": [
        "minh",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Khánh chặn đầu xe ngay đoạn đường Minh hay đi bộ buổi tối. Hắn đứng tựa vào nắp ca-pô còn nóng, điếu thuốc cháy đỏ lập lòe giữa gió lạnh.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": null,
          "text": "Chuẩn bị trang phục chỉnh tề đi, sáng mai 8 giờ ê-kíp quay xuống dựng cảnh trước tiệm bà Hai và vườn nhà mày. Chú Bảy đã cho người khóa sẵn tin nhắn nhắc hai hộ kia rồi — chỉ cần mày nói một câu trước ống kính là xong!",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Chữ ký trên hợp đồng còn chưa khô mực. Tiếp tục diễn để lấy trọn tiền xóa nợ rồi biến khỏi đây, hay lật bàn ngay lúc này khi vẫn còn chưa quay clip?",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "angry",
          "stage": null,
          "text": "Tao đã cho mày đường sống mà mày chọn làm anh hùng rơm à? Đừng quên trong két nhà tao vẫn giữ bản hợp đồng NDA có chữ ký nhận 60 triệu tiền bẩn của mày đấy! Ngày mai tao gửi bản scan về cho con Vy với hội đồng xã xem cái thằng 'sạch sẽ' nhà tụi nó ở Sài Gòn làm trò gì!",
          "condition": "signed_land_broker_deal == false && scandal_took_nda == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "angry",
          "stage": null,
          "text": "Tao biết chính mày tuồn file log ra báo chí rồi Minh! Tưởng chạy về cái xó này là thoát à? Chỉ cần tao gõ một tin nhắn, cả mấy đầu mối thu mua nông sản trên huyện sẽ đồng loạt hủy kèo với cái Tổ hợp tác nửa mùa của tụi mày!",
          "condition": "signed_land_broker_deal == false && scandal_whistleblew == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Đứng trước đúng con người từng biến mày thành đồng lõa. Nếu chặt đứt ngay đây thì hết đường quay lại thế giới cũ — còn nếu chừa một khe hở im lặng, liệu đó là khôn ngoan đàm phán hay sự hèn nhát?",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch3_08_a",
          "label": "Ném trả toàn bộ mối quan hệ, chặn số thẳng mặt và tuyên chiến sòng phẳng với Khánh.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 15,
            "tinh_than": 5
          },
          "setFlags": {
            "khanh_bridge_burned": true
          },
          "next": "ch3_09_red_notice_frost_alert",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "angry",
              "stage": null,
              "text": "Muốn tung NDA hay phá kèo thì cứ việc làm đúng pháp luật đi Khánh! Từ giây này mày không còn là bạn tao nữa. Cút khỏi bờ đập này ngay!",
              "condition": null,
              "group": null
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "angry",
              "stage": "Chiếc SUV rồ ga phóng đi, hắt bụi mù mịt",
              "text": "Được lắm! Để tao xem cái xóm rách này nuôi nổi thằng vô ơn như mày qua nổi mùa đông này không!"
            }
          ]
        },
        {
          "id": "ch3_08_b",
          "label": "Giữ vẻ mặt lạnh lùng không cắt đứt hẳn: không cãi tay đôi, giữ kênh liên lạc lửng lơ để quan sát bước tiếp theo.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5
          },
          "setFlags": {
            "khanh_bridge_burned": false
          },
          "next": "ch3_09_red_notice_frost_alert",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": "Nhìn thẳng vào ánh đèn pha chói mắt",
              "text": "Làm ăn lớn mà dùng mấy chiêu dọa trẻ con thế không bền đâu Khánh. Để rồi xem tới ngày họp thôn ai mới là người cần đường lui.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": "Hơi khựng lại trước sự điềm tĩnh khó đoán của Minh, rồi nhún vai bước lên xe",
              "text": "Mày khôn đấy. Đừng để tới lúc quá muộn mới gọi lại cho tao.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch3_09_red_notice_frost_alert": {
      "id": "ch3_09_red_notice_frost_alert",
      "act": 3,
      "chapter": "3 — Cơn Sốt Đất & Kẻ Phản Bội",
      "title": "Thông Báo Đỏ Và Cơn Gió Mùa Đông Bắc",
      "location": "Sân nhà bà Lan — 07:00 sáng hôm sau. Gió bấc thổi mạnh làm rụng đầy lá bưởi vàng quanh giếng nước.",
      "atmosphere": "Tiếng loa truyền thanh xã rè rè trên cột điện phát bản tin thời tiết khẩn cấp; tiếng cổng sắt kẽo kẹt khi nhân viên tín dụng nhét phong bì kẹp ở khe cửa.",
      "bg": "country_kitchen",
      "mood": "dawn_mist",
      "characters": [
        "minh",
        "me_lan",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Hai biến cố cùng đổ xuống sân nhà bà Lan trong vòng chưa đầy mười phút. Trên loa xã, giọng phát thanh viên liên tục lặp lại: \"Cảnh báo không khí lạnh tăng cường rất mạnh kèm sương muối nghiêm trọng trong 5 đến 7 ngày tới, bà con khẩn trương che chắn vườn cây...\"",
          "condition": null,
          "group": null
        },
        {
          "condition": "vy_reconciled == true || coop_digital_built == true",
          "group": "cg_vy_notice",
          "type": "narration",
          "text": "Cùng lúc đó, Thảo Vy hớt hải chạy tới cổng rồi nhặt lên từ khe cửa một phong bì viền đỏ đóng dấu \"THÔNG BÁO ĐÁO HẠN NỢ QUÁ HẠN — HẠN CHÓT 23 THÁNG CHẠP\"."
        },
        {
          "condition": "vy_reconciled == false && coop_digital_built == false",
          "group": "cg_vy_notice",
          "type": "narration",
          "text": "Cùng lúc đó, Thảo Vy chỉ đứng ngoài ngõ gửi vội tờ khuyến cáo chống rét cho bà Lan, rồi ánh mắt cô khựng lại khi thấy một phong bì viền đỏ kẹp ở khe cửa đóng dấu \"THÔNG BÁO ĐÁO HẠN NỢ QUÁ HẠN — HẠN CHÓT 23 THÁNG CHẠP\"."
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "anxious",
          "stage": "Chạy từ bếp ra thấy tờ giấy trên tay Minh, sắc mặt trắng bệch",
          "text": "Đưa... đưa cho mẹ xem nào con... Sao nó báo thu hồi trước Tết sớm hơn nửa tháng thế này?!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh không bị bất ngờ về con số 140 triệu, nhưng thời hạn rút ngắn trước 23 tháng Chạp rõ ràng là đòn ép của Chú Bảy.",
          "condition": "mom_debt_discovered == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Chú Bảy gọi nhắc khéo chỉ cần xong clip sáng nay là giấy đỏ này biến mất.",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch3_09_a",
          "label": "Không giấu giếm gì thêm: ngồi xuống cùng Mẹ Lan và mọi người đặt thẳng tờ giấy nợ lên bàn để cùng lên phương án.",
          "condition": "past_truth_confessed_mom == true || gia_dinh >= 40",
          "statsDelta": {
            "gia_dinh": 5,
            "cong_dong": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch4_01_cold_front_morning",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Đòn ép tâm lý của họ thôi mẹ ạ. Con có kế hoạch rồi, hai mẹ con mình không ký bán vườn đâu.",
              "condition": null,
              "group": null
            },
            {
              "condition": "vy_reconciled == true",
              "group": null,
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": "Đặt nhẹ tay lên mép bàn, ánh mắt kiên quyết",
              "text": "Tôi với cô Hai sẽ phụ anh đẩy nhanh lô đơn hàng Tết, đủ gom lại vốn xoay trước 23."
            }
          ]
        },
        {
          "id": "ch3_09_b",
          "label": "Nhét vội tờ thông báo đỏ vào túi áo khoác, gượng cười bảo chỉ là giấy nhắc bình thường rồi tự gánh một mình.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 5,
            "gia_dinh": -10,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch4_01_cold_front_morning",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Giấy đối chiếu định kỳ thôi mẹ, để con chạy ra ngoài tính toán chút.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "anxious",
              "stage": null,
              "text": "(Bà nhìn chằm chằm vào túi áo phồng lên của Minh, tay bấu chặt lấy gấu áo len sờn chỉ.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_01_cold_front_morning": {
      "id": "ch4_01_cold_front_morning",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Đợt Gió Mùa Chín Độ C",
      "location": "Đường liên thôn dẫn ra kho tạm tiệm Cô Hai — 06:30 sáng. Gió mùa đông bắc tràn về thật, hơi thở phả ra khói trắng xóa, bầu trời xám chì nặng nề.",
      "atmosphere": "Tiếng gió rít qua rặng thông, tiếng bước chân lạo xạo trên lớp cỏ khô đóng sương, tiếng bà con gọi nhau í ới mang bạt ni-lông và trấu ra vườn.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "thao_vy",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Nhiệt độ sáng nay tụt thẳng xuống 9 độ C và dự báo đêm cuối tuần sẽ chạm ngưỡng đóng băng sương muối trên sườn đồi cao. Trước hiên tiệm Cô Hai, Thảo Vy và Cô Hai đang trải bản đồ chia ca trực đốt trấu, bọc quả và phân luồng thu gom cho đơn hàng giáp Tết.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh lết bước tới muộn hơn nửa tiếng khi mọi người đã phân công gần xong. Ánh nhìn của mấy bác nông dân quay đi đầy ái ngại.",
          "condition": "rural_escapism_loop == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "tired",
          "stage": null,
          "text": "Bọn tôi chia xong ca rồi. Anh về nghỉ đi kẻo cảm lạnh.",
          "condition": "rural_escapism_loop == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Cả khoảng sân bỗng im bặt khi Minh bước tới. Cô Hai quay hẳn lưng lại đếm bao tải không thèm gật đầu chào.",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "warm",
          "stage": null,
          "text": "Minh ra đúng lúc lắm! Tối qua điện thoại báo về tới 180 đơn đặt cọc bưởi với chè Tết rồi đấy, cả xóm đang mừng rơn cả lên!",
          "condition": "coop_digital_built == true",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch4_01_a",
          "label": "Chủ động nhận phần việc nặng nhất: phụ trách điều phối xe vận tải và đăng ký ca trực đêm trên sườn đồi cao.",
          "condition": "signed_land_broker_deal == false",
          "statsDelta": {
            "cong_dong": 10,
            "doc_lap": 10
          },
          "setFlags": {},
          "next": "ch4_02_first_harvest_order",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Phần sườn đồi gió lùa mạnh nhất để cháu với anh Hùng lo bạt phủ. Còn bảng chốt đơn và giờ xe bốc hàng cháu canh đêm làm cho khớp.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "warm",
              "stage": null,
              "text": "Có người đứng mũi chịu sào thế này bà con yên tâm hẳn!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_01_b",
          "label": "Xin phép đứng ngoài phần việc chung của xóm để tập trung lo cho mảnh vườn và khoản nợ riêng nhà mình.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -10,
            "gia_dinh": 5
          },
          "setFlags": {},
          "next": "ch4_02_first_harvest_order",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Đợt này nhà cháu cũng đang kẹt hạn nợ nặng quá, xin phép cô Hai với Vy cho cháu tập trung thu hoạch riêng vườn nhà trước.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Gật đầu lạnh nhạt",
              "text": "Tùy anh. Mỗi người tự giữ lấy phần mình vậy.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_02_first_harvest_order": {
      "id": "ch4_02_first_harvest_order",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Chuyến Hàng Bốn Trăm Ký Bị Chặn Cửa",
      "location": "Kho tạm sau tiệm Cô Hai — 13:00 trưa. Hơn 400kg bưởi da xanh và chè đóng gói xếp cao thành từng chồng thùng các-tông ngay ngắn.",
      "atmosphere": "Tiếng băng keo dán thùng rột roạt, tiếng điện thoại đổ chuông liên hồi giữa trời lạnh, mùi vỏ bưởi tươi thơm ngát gian kho.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [
        "minh",
        "co_hai",
        "thao_vy",
        "chu_bay"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "13 giờ đúng, cả kho đã đóng xong 400kg hàng chuẩn bị xuất lên phố đúng hẹn giao cho nhóm khách đầu tiên. Nhưng đúng 13 giờ 15, chiếc xe tải 1,5 tấn quen thuộc của huyện vẫn bặt vô âm tín. Khi Cô Hai gọi lại, tài xế ngập ngừng báo: \"Xe hỏng hộp số đột xuất không lên dốc được đâu cô ơi!\"",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Cùng lúc đó, phía đầu dốc vọng lại tiếng còi xe bán tải quen thuộc. Chú Bảy hạ kính xe xuống, ánh mắt nhìn thẳng vào đống thùng hàng trước sân.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "warm",
          "stage": "Cười khẩy",
          "text": "Úi giời, sao giờ này hàng vẫn nằm phơi sương ngoài sân thế này? Tôi nghe nói toàn bộ đội xe tải quanh huyện hôm nay bận chạy hàng công trình hết rồi! Thôi mang cân đổ đống cho tôi giá 9 nghìn đi kẻo thiu mất!",
          "condition": "chu_bay_hostile == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": null,
          "text": "Đội xe tuyến huyện kẹt lịch rồi. Muốn đi kịp chiều nay thì để tôi gọi xe quen bên tôi chở giúp — trích 15% phí điều xe thôi, coi như chỗ quen biết.",
          "condition": "chu_bay_hostile == false",
          "group": "cg_1"
        },
        {
          "condition": "coop_digital_built == true",
          "group": null,
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Đơn hàng này thu cọc 50% từ khách chung cư ngoài phố rồi! Không cần lụy đội xe quanh huyện — có thể đặt thẳng chuyến xe ghép lạnh từ tuyến quốc lộ hoặc huy động quỹ cọc trả phụ phí cao hơn để cứu toàn bộ uy tín lô đầu tiên!"
        }
      ],
      "choices": [
        {
          "id": "ch4_02_a_shop",
          "label": "Dùng mạng lưới khách trực tiếp từ hệ thống số và trạm đóng hàng Cô Hai gọi xe vận tải tuyến ngoài bốc thẳng ra phố.",
          "condition": "coop_digital_built == true && co_hai_shop_saved == true",
          "statsDelta": {
            "tai_chinh": 25,
            "cong_dong": 10,
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch4_03_frost_health_crisis",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Bấm gọi thẳng cho đầu mối vận tải logistics trên app ghép chuyến",
              "text": "Cảm ơn chú Bảy đã quan tâm, xe tải lạnh từ quốc lộ 20 phút nữa rẽ vào tới nơi rồi ạ!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": null,
              "text": "(Vỗ tay cái bộp vào chồng thùng hàng khi thấy đèn xe tải ngoài tỉnh rẽ vào đầu dốc đúng 25 phút sau đó — tiền chuyển khoản thanh toán đợt 1 về ngay trong buổi chiều.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_02_a_base",
          "label": "Dùng mạng lưới khách hàng trực tiếp và quỹ đặt cọc từ hệ thống số gọi xe vận tải tuyến ngoài vào bốc hàng.",
          "condition": "coop_digital_built == true && co_hai_shop_saved == false",
          "statsDelta": {
            "tai_chinh": 20,
            "cong_dong": 10,
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch4_03_frost_health_crisis",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Bấm gọi thẳng cho đầu mối vận tải logistics trên app ghép chuyến",
              "text": "Cảm ơn chú Bảy đã quan tâm, xe tải lạnh từ quốc lộ 20 phút nữa rẽ vào tới nơi rồi ạ!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": null,
              "text": "(Vỗ tay cái bộp vào chồng thùng hàng khi thấy đèn xe tải ngoài tỉnh rẽ vào đầu dốc đúng 25 phút sau đó — tiền chuyển khoản thanh toán đợt 1 về ngay trong buổi chiều.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_02_b",
          "label": "Nhờ xe trung gian của Chú Bảy chở giúp và chấp nhận chia 15% phí điều xe để hàng kịp đi trước lúc tối trời.",
          "condition": "chu_bay_hostile == false",
          "statsDelta": {
            "tai_chinh": 10,
            "cong_dong": 5
          },
          "setFlags": {},
          "next": "ch4_03_frost_health_crisis",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Được chú ạ, mình cứ làm đúng tỷ lệ 15% ghi rõ trên phiếu, miễn hàng lên phố nguyên vẹn trước sáu giờ.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "warm",
              "stage": null,
              "text": "Thế có phải dễ nói chuyện hơn không! Đứng ở giữa mà biết điều thì ai cũng có phần.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_02_c",
          "label": "Bó tay trước đòn cắt xe, đành bán tháo toàn bộ hàng cho thương lái tại chỗ với giá rẻ mạt hoặc để tồn kho hư hỏng.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": -15,
            "tinh_than": -10,
            "cong_dong": -10
          },
          "setFlags": {},
          "next": "ch4_03_frost_health_crisis",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "hurt",
              "stage": "Ngồi bệt xuống chiếc ghế gỗ nhìn đống thùng các-tông bị rạch ra cân lại giá hàng dạt",
              "text": "Cả tháng trời bà con thức khuya dậy sớm...",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "(Cúi gằm mặt nhìn số tiền hụt mất hơn nửa so với dự tính — cơn hoảng loạn trước hạn nợ 23 tháng Chạp lại ập về.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_03_frost_health_crisis": {
      "id": "ch4_03_frost_health_crisis",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Ánh Đèn Pin Trên Sườn Dốc Lạnh",
      "location": "Sườn đồi vườn nhà bà Lan — 17:45 chiều. Trời sập tối rất nhanh, màn sương muối trắng đục phủ kín ngọn cỏ và cành bưởi.",
      "atmosphere": "Tiếng gió bấc hú qua tán cây, tiếng lá khô xào xạc, tiếng gọi nhau thất thanh vang vọng giữa khoảng đồi vắng.",
      "bg": "frost_bridge",
      "mood": "frost_night",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Gần sáu giờ tối, Minh từ đầu dốc tất tả chạy về nhà tìm mẹ để kiểm tra lại bạt phủ bưởi thì thấy gian bếp lạnh tanh, nồi cơm chưa bật nút. Chiếc áo mưa rách vai mẹ hay mặc biến mất khỏi móc treo.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Sáu giờ tối sương đã xuống tới tầm gối rồi. Mẹ lại lên sườn dốc một mình!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh vơ lấy chiếc đèn pin chạy hộc tốc men theo lối đất đỏ trơn trượt lên sườn đồi 6 sào. Khi ánh đèn pin quét qua gốc cây chè cổ thụ sát mép dốc, bóng dáng nhỏ bé của Mẹ Lan hiện ra đang cúi gập người gom từng bó lá khô ủ gốc.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh kịp chạy tới khi mẹ vừa khuỵu gối xuống vì cơn buốt khớp. Vì hai mẹ con đã mở lòng từ trước, bà không giấu cơn mệt nữa mà bám vào vai con trai thở dốc.",
          "condition": "gia_dinh >= 35 || past_truth_confessed_mom == true",
          "group": null
        },
        {
          "type": "narration",
          "text": "Vì suốt nhiều tuần Minh giữ khoảng cách hoặc lao vào kèo bán đất hay trốn tránh trong phòng, Mẹ Lan tự gồng mình dầm sương từ 2 giờ chiều để kịp giữ lứa quả trả nợ. Lúc Minh tới nơi, bà đã ngất lịm bên gốc chè, môi tím tái và hơi thở ngắt quãng — phải gọi xe cấp cứu đưa thẳng lên bệnh viện tuyến tỉnh!",
          "condition": "gia_dinh < 35 && past_truth_confessed_mom == false",
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch4_03_a",
          "label": "Dìu mẹ về nhà ngay lập tức, đun nước gừng ngâm chân và đưa đi trạm xá kiểm tra huyết áp, nhận phần trực vườn về mình.",
          "condition": "gia_dinh >= 35 || past_truth_confessed_mom == true",
          "statsDelta": {
            "gia_dinh": 10,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch4_04_khanh_ultimatum",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Mẹ cứ để đống lá đấy, con gánh nốt cho! Đời nào con lại để mẹ ngồi ngoài sương gió một mình thế này nữa.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": "Tựa đầu vào vai con trai, giọng run nhưng nhẹ nhõm lạ thường",
              "text": "Ừ... có con về đây, mẹ đỡ sợ cái lạnh này nhiều lắm...",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_03_b",
          "label": "Bàng hoàng cõng mẹ xuống đồi gọi xe cấp cứu tuyến tỉnh trong cơn hoảng loạn và tự trách tột độ.",
          "condition": "gia_dinh < 35 && past_truth_confessed_mom == false",
          "statsDelta": {
            "gia_dinh": -15,
            "tai_chinh": -10,
            "tinh_than": -15
          },
          "setFlags": {
            "mom_hospital_neglected": true
          },
          "next": "ch4_04_khanh_ultimatum",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": "Chạy liêu xiêu dưới màn sương lạnh, cảm nhận bàn tay mẹ buông thõng bên cổ mình lạnh ngắt.",
              "text": "Mẹ ơi mở mắt ra đi! Sao mẹ không nói với con một lời nào hết vậy?!",
              "condition": null,
              "group": null
            },
            {
              "type": "narration",
              "text": "Tại phòng cấp cứu huyện, bác sĩ cảnh báo bà bị suy kiệt nặng kèm tăng huyết áp do nhiễm lạnh kéo dài, phải chuyển lên bệnh viện tỉnh theo dõi qua Tết.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_04_khanh_ultimatum": {
      "id": "ch4_04_khanh_ultimatum",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Tấm Vé Trở Lại Ánh Đèn",
      "location": "Quán cà phê kính sát đường quốc lộ ngoài thị trấn — 20:30 tối. Bên ngoài cửa kính mưa bụi bay qua ánh đèn đường cao áp trắng lạnh; bên trong điều hòa bật ấm sực đối lập hoàn toàn với cái rét Xóm Đồi.",
      "atmosphere": "Tiếng máy pha cà phê xì hơi, tiếng nhạc indie thành phố khe khẽ, mùi hạt cà phê rang trộn mùi nước hoa gỗ tuyết tùng.",
      "bg": "town_hall",
      "mood": "night",
      "characters": [
        "minh",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "condition": "mom_hospital_neglected == false",
          "group": null,
          "type": "narration",
          "text": "Sau một ngày kiệt sức, Minh gặp Khánh theo tin nhắn hẹn khẩn. Trên bàn đá cẩm thạch không có rượu, chỉ có hai ly espresso nóng và một bản hợp đồng tuyển dụng mới cứng mang logo một tập đoàn công nghệ lớn ở Sài Gòn."
        },
        {
          "condition": "mom_hospital_neglected == true",
          "group": null,
          "type": "narration",
          "text": "Sau một ngày kiệt sức vừa từ bệnh viện trở về, Minh gặp Khánh theo tin nhắn hẹn khẩn. Trên bàn đá cẩm thạch không có rượu, chỉ có hai ly espresso nóng và một bản hợp đồng tuyển dụng mới cứng mang logo một tập đoàn công nghệ lớn ở Sài Gòn."
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "neutral",
          "stage": null,
          "text": "Tao nói thẳng một lần cuối trước ngày họp thôn. Đây là thư mời làm Engineering Manager bên công ty mới của bạn tao — lương cứng 70 triệu, qua Tết nhận việc ngay. Hồ sơ cũ tao dàn xếp rút tên mày khỏi danh sách liên đới rồi.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Khánh gõ nhẹ đầu ngón tay lên tờ giấy.",
          "condition": null,
          "group": null
        },
        {
          "condition": "mom_hospital_neglected == false",
          "group": null,
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "guarded",
          "stage": null,
          "text": "Nhìn thực tế đi Minh. Ngoài kia trời 5 độ C, mẹ mày đau khớp, nợ 140 triệu treo lơ lửng, còn cái đám nông dân kia có chắc nuôi nổi mày sau Tết không? Một là cầm tờ này quay lại thế giới dành cho tụi mình. Hai là chết chìm cùng cái xóm Đồi đấy."
        },
        {
          "condition": "mom_hospital_neglected == true",
          "group": null,
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "guarded",
          "stage": null,
          "text": "Nhìn thực tế đi Minh. Ngoài kia trời 5 độ C, mẹ mày vừa phải nhập viện, nợ 140 triệu treo lơ lửng, còn cái đám nông dân kia có chắc nuôi nổi mày sau Tết không? Một là cầm tờ này quay lại thế giới dành cho tụi mình. Hai là chết chìm cùng cái xóm Đồi đấy."
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "70 triệu một tháng. Máy lạnh văn phòng, bảo hiểm sức khỏe tốt nhất cho mẹ, trả hết nợ trong 3 tháng. Mày còn chứng minh cái gì ở xóm đất đỏ này nữa?",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Khoan — Khánh đang gồng áp lực phải chốt dự án trước Tết để giải ngân trả nợ margin 2 tỷ của chính hắn. Hắn cần một giải pháp có thật để trình cổ đông không kém gì dân làng cần giữ đất.",
          "condition": "took_khanh_freelance_gig == true && khanh_bridge_burned == false",
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch4_04_a",
          "label": "Cầm lấy bản hợp đồng, chấp nhận quay lại thành phố sau Tết để bảo toàn sự nghiệp và tài chính.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": 15,
            "cong_dong": -15,
            "tinh_than": -5
          },
          "setFlags": {
            "accepted_city_return": true
          },
          "next": "ch4_05_debt_deadline",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Gấp tờ hợp đồng cất vào túi áo khoác",
              "text": "Đúng là tao không hợp sống mãi ở đây đâu Khánh. Qua Tết tao lên phố nhận việc — nhưng tao không làm thêm điều gì hại tới bà con xóm Đồi nữa.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "warm",
              "stage": null,
              "text": "Thông minh lên rồi đấy! Yên tâm, chỉ cần mày không cản đường tụi tao ở cuộc họp thôn sắp tới là được.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_04_b",
          "label": "Đẩy trả hợp đồng tuyển dụng, dứt khoát từ chối lời mời quay lại phố và cắt đứt hẳn mọi ân tình với Khánh.",
          "condition": "signed_land_broker_deal == false",
          "statsDelta": {
            "doc_lap": 15,
            "cong_dong": 10,
            "tinh_than": 5
          },
          "setFlags": {
            "coop_rejected_city_offer": true,
            "khanh_bridge_burned": true
          },
          "next": "ch4_05_debt_deadline",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Lương 70 triệu mà phải nhắm mắt làm ngơ khi mày cướp sạch đất sống của người thân tao thì tao không nuốt nổi đâu Khánh. Giữ lấy vé về phố của mày đi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "angry",
              "stage": "Xé đánh rẹt tờ giấy mời ngay trên bàn cà phê",
              "text": "Tốt! Vậy ngày mai tại nhà văn hóa thôn, đừng trách tao không nể chút tình bạn cuối cùng nào!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_04_c",
          "label": "Từ chối quay lại phố làm thuê, giữ thái độ điềm tĩnh đặt lên bàn phương án chuyển đổi Nông trại Du lịch Sinh thái giữ sổ đỏ cho dân.",
          "condition": "took_khanh_freelance_gig == true && khanh_bridge_burned == false && signed_land_broker_deal == false",
          "statsDelta": {
            "doc_lap": 10,
            "tai_chinh": 10,
            "tinh_than": 5
          },
          "setFlags": {
            "coop_rejected_city_offer": true,
            "khanh_bridge_burned": false
          },
          "next": "ch4_05_debt_deadline",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Tao biết mày đang kẹt chỉ tiêu giải ngân trước Tết Khánh ạ. Nếu dân xóm Đồi đồng loạt kiện quy hoạch treo, cả dự án của mày đóng băng luôn. Thay vì phân lô đuổi dân, để tao đưa mô hình nông trại trải nghiệm giữ nguyên đất vườn & tiệm cô Hai — mày có câu chuyện ESG thật để báo cáo nhà đầu tư, còn bà con giữ được đất.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": "Khánh sững người nhìn Minh gần mười giây không chớp, đầu ngón tay dừng gõ trên bàn",
              "text": "Mày... dám mang số liệu ra mặc cả ngược lại với tao cơ đấy? Được. Trình bày thử ở cuộc họp thôn xem mày thuyết phục nổi ông Bảy không!",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_05_debt_deadline": {
      "id": "ch4_05_debt_deadline",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Hạn Chót Trước Bàn Gỗ",
      "location": "Gian nhà chính bà Lan — 09:00 sáng hôm sau. Trời lạnh cắt da, ánh sáng xám lạnh lọt qua khung cửa gỗ chiếu lên tờ hợp đồng vay 140 triệu đặt giữa bàn.",
      "atmosphere": "Tiếng đồng hồ treo tường tích tắc chậm rãi, tiếng bước chân nặng nề đi vào sân, mùi mực bút bi và mùi dầu gió.",
      "bg": "country_kitchen",
      "mood": "dusk",
      "characters": [
        "minh",
        "me_lan",
        "chu_bay"
      ],
      "nextType": "choice",
      "beats": [
        {
          "condition": "mom_hospital_neglected == true",
          "group": null,
          "type": "narration",
          "text": "Chú Bảy cùng tay đại diện tín dụng quay lại đúng hẹn trước 23 tháng Chạp. Bà Lan vẫn đang nằm viện nên chỉ mình Minh đối mặt với chiếc bàn gỗ trống lạnh lẽo."
        },
        {
          "condition": "mom_hospital_neglected == false",
          "group": null,
          "type": "narration",
          "text": "Chú Bảy cùng tay đại diện tín dụng quay lại đúng hẹn trước 23 tháng Chạp. Bà Lan ngồi bên cạnh Minh, hai bàn tay đan chặt vào nhau nhưng ánh mắt nhìn sang con trai đầy tin cậy."
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "neutral",
          "stage": null,
          "text": "Đúng ngày đúng giờ rồi đấy cháu Minh. Gốc lẫn lãi đáo hạn đợt này cộng đủ 85 triệu trước Tết để gia hạn phần còn lại, hoặc ký sang tên luôn hai sào mặt dốc là xóa trắng cả 140 triệu. Tính sao nói một câu cho dứt?",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch4_05_a",
          "label": "Chồng đủ tiền tiết kiệm và doanh thu sạch tất toán dứt điểm phần đáo hạn, giữ nguyên vẹn sổ đỏ vườn nhà.",
          "condition": "tai_chinh >= 45 && signed_land_broker_deal == false",
          "statsDelta": {
            "tai_chinh": -25,
            "gia_dinh": 20,
            "tinh_than": 10,
            "doc_lap": 5
          },
          "setFlags": {
            "mom_loan_paid_clean": true
          },
          "next": "ch4_06_lantern_bridge_talk",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Đặt xấp tiền mặt cùng biên nhận chuyển khoản ngay trước mặt người đại diện tín dụng và Chú Bảy",
              "text": "Đủ từng nghìn một, không thiếu một xu tiền lãi quá hạn. Phiền các anh ký xác nhận tất toán đợt này và trả lại bản sao công chứng sổ đỏ của mẹ cháu ngay tại đây.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": "Khuôn mặt Chú Bảy giật nhẹ một nhịp đầy bất ngờ, nhưng trước đủ mặt nhân chứng đành gật đầu ký xác nhận",
              "text": "Khá lắm... Để xem mày giữ nổi mấy sào vườn qua đợt sương muối đêm nay không!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": null,
              "text": "(Bà Lan ôm chặt tờ biên nhận vào ngực, nước mắt trào ra nhẹ bẫng.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_05_b",
          "label": "Dùng tiền hoa hồng từ kèo môi giới đất đã ký trả sạch món nợ trong im lặng nặng nề.",
          "condition": "signed_land_broker_deal == true",
          "statsDelta": {
            "gia_dinh": -15,
            "tinh_than": -10
          },
          "setFlags": {
            "mom_loan_paid_clean": false
          },
          "next": "ch4_06_lantern_bridge_talk",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "warm",
              "stage": null,
              "text": "Thế mới gọn việc chứ! Tiền công đứng tên cố vấn trừ thẳng vào nợ luôn, nhà mình xí xóa hết nhé chị Lan!",
              "condition": null,
              "group": null
            },
            {
              "condition": null,
              "group": null,
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": "Minh không dám nhìn thẳng vào mắt mẹ",
              "text": "Minh... con đã hứa gì với chú Bảy để có chừng này tiền ngay vậy con?"
            }
          ]
        },
        {
          "id": "ch4_05_c",
          "label": "Không đủ tiền trả sạch; buộc phải cúi đầu ký phụ lục gia hạn kèm điều khoản thế chấp siết chặt toàn bộ 6 sào.",
          "condition": "signed_land_broker_deal == false",
          "statsDelta": {
            "tai_chinh": -10,
            "gia_dinh": -10,
            "tinh_than": -10
          },
          "setFlags": {
            "mom_loan_paid_clean": false
          },
          "next": "ch4_06_lantern_bridge_talk",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "guarded",
              "stage": null,
              "text": "Thiếu thì phải ký phụ lục gia hạn tới mùng 5 Tết. Quá ngày đấy mà lứa chè bưởi mất trắng thì tự động chuyển nhượng cả vườn, không nói nhiều!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": null,
              "text": "(Đầu ngón tay tê buốt khi ký vào tờ phụ lục — toàn bộ 6 sào đất giờ treo trên sợi tóc trước trận sương muối đêm mai.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_06_lantern_bridge_talk": {
      "id": "ch4_06_lantern_bridge_talk",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Đèn Vàng Trên Cầu Treo",
      "location": "Cây cầu treo bắc qua suối nhỏ nối hai sườn Xóm Đồi — 21:00 tối. Sương bốc lên từ mặt suối lạnh buốt, hai bóng đèn vàng treo ở trụ cầu hắt ánh sáng rung rinh trong gió.",
      "atmosphere": "Tiếng suối chảy róc rách qua ghềnh đá, tiếng dây cáp cầu khẽ kẽo kẹt khi gió thổi, không gian tách biệt hẳn khỏi ồn ào ngoài dốc.",
      "bg": "frost_bridge",
      "mood": "frost_night",
      "characters": [
        "minh",
        "thao_vy"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Đêm trước cuộc họp toàn thôn quyết định số phận Xóm Đồi, Minh và Thảo Vy tình cờ gặp nhau giữa nhịp cầu treo.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "angry",
          "stage": null,
          "text": "Đừng đứng đây với tôi nữa Minh! Tin anh ký làm cố vấn cho dự án lan khắp xã rồi. Ngày mai ở hội trường, tôi không muốn nhìn thấy mặt anh giả vờ đứng về phía bà con đâu.",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "warm",
          "stage": "Đứng tựa vào thành cầu sắt lạnh, rút từ túi áo khoác ra một nắm hạt giống trà cổ thụ",
          "text": "Gió rét thế này mà ngày mai lại phải đấu với cả ông Bảy lẫn bạn anh... Này Minh, thật lòng đi: xong vụ này và hết mùa sương muối, có điều gì đủ giữ anh ở lại cái xóm nhỏ này không, hay rồi anh cũng lại xách ba lô lên chuyến xe 4 giờ sáng như bảy năm trước?",
          "condition": "signed_land_broker_deal == false && vy_reconciled == true && past_truth_told_vy == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "guarded",
          "stage": null,
          "text": "Ngày mai họp thôn rồi. Tôi chỉ hỏi một câu chuyên môn thôi: phần anh giấu ở Sài Gòn có ảnh hưởng gì tới tư cách phản biện của Tổ hợp tác trước ủy ban không?",
          "condition": "vy_reconciled == false || past_truth_told_vy == false",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Bảy năm trước hai đứa từng đứng đúng nhịp cầu này hứa hẹn mơ hồ rồi lạc mất nhau. Đêm nay không còn là tuổi hai mươi mộng mơ nữa — mọi lời nói ra lúc này đều là cam kết thực tế của hai người trưởng thành.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch4_06_a",
          "label": "Nắm nhẹ bàn tay lạnh cóng của Vy trên thành cầu, nói rõ lòng mình và cam kết đi đường dài cùng cô tại Xóm Đồi.",
          "condition": "vy_reconciled == true && past_truth_told_vy == true && signed_land_broker_deal == false && accepted_city_return == false",
          "statsDelta": {
            "tinh_than": 15,
            "cong_dong": 5
          },
          "setFlags": {
            "vy_romance_spark": true
          },
          "next": "ch4_07_village_hall_showdown",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Bảy năm trước anh bỏ đi vì tưởng hạnh phúc nằm ở chỗ sáng đèn nhất. Nhưng suốt mùa đông này anh mới biết, nơi nào có người sẵn sàng đứng cùng mình giữa gió 5 độ mà không cần diễn vai gì cả — nơi đó mới là nhà. Sau Tết anh không đi đâu nữa, Vy ạ.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": "Gò má ửng đỏ vì gió lạnh, Vy khẽ siết lại các ngón tay Minh một cái thật chắc",
              "text": "Đừng hứa suông như năm hai mươi mốt nhé... Sáng mai thắng thua gì cũng phải cùng nhau trụ qua đêm sương muối đấy.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_06_b",
          "label": "Chọn giữ tình bạn tri kỷ sòng phẳng, không ràng buộc tình cảm lúc mọi thứ còn ngổn ngang.",
          "condition": "signed_land_broker_deal == false",
          "statsDelta": {
            "doc_lap": 5,
            "tinh_than": 5
          },
          "setFlags": {
            "vy_romance_spark": false
          },
          "next": "ch4_07_village_hall_showdown",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": "Cười nhẹ nhưng ánh mắt rất chân thành",
              "text": "Anh chưa dám hứa đường dài tình cảm lúc nợ nần và chuyện phố còn chưa dứt hẳn, sợ lại làm em tổn thương như xưa. Nhưng dù anh ở lại hay làm gì, anh luôn đứng cạnh Tổ hợp tác như một người bạn thật sự của em.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "neutral",
              "stage": "Gật đầu tôn trọng",
              "text": "Nói được thế là anh trưởng thành thật rồi. Vậy giữ sức mai chiến đấu, đồng chí kỹ thuật.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_06_c",
          "label": "Im lặng né tránh ánh mắt của Vy hoặc quay lưng bỏ đi trước lời trách móc vì những điều đã giấu giếm.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -10,
            "cong_dong": -5
          },
          "setFlags": {
            "vy_romance_spark": false
          },
          "next": "ch4_07_village_hall_showdown",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "Anh không có tư cách hứa hẹn gì đêm nay đâu... Sáng mai gặp ở hội trường.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": null,
              "text": "(Nhìn bóng Minh bước khuất vào màn sương bên kia cầu, bàn tay Vy buông thõng nắm hạt giống rơi lả tả xuống mặt cầu gỗ.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_07_village_hall_showdown": {
      "id": "ch4_07_village_hall_showdown",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Bỏ Phiếu Tại Nhà Văn Hóa Thôn",
      "location": "Hội trường Nhà văn hóa Xóm Đồi — 08:30 sáng. Không gian chật kín gần năm mươi hộ dân mặc áo bông, áo len dày; máy chiếu hắt sáng lên bức tường vôi treo lá cờ Tổ quốc.",
      "atmosphere": "Tiếng bàn tán xì xào không ngớt, tiếng micro hú nhẹ, mùi trà nóng từ phích nước cộng đồng và mùi áo ấm ẩm sương.",
      "bg": "town_hall",
      "mood": "tense_day",
      "characters": [
        "minh",
        "chu_bay",
        "khanh_pho",
        "thao_vy",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Cả Xóm Đồi dồn về đây sáng nay. Trên bục gỗ, Khánh trình chiếu hàng loạt ảnh 3D khu nghỉ dưỡng Đồi Thông Xanh lộng lẫy với lời hứa \"giải quyết việc làm cho con em địa phương\". Chú Bảy đứng cạnh micro, tay cầm xấp biên bản đồng thuận chỉ chờ bà con giơ tay thông qua việc chuyển đổi đất nông nghiệp dốc.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "warm",
          "stage": null,
          "text": "Bà con thấy đấy! Ai muốn còng lưng cày cuốc đợi sương muối cướp sạch thì cứ giữ đất. Còn ai muốn có tiền tỷ lo cho con cháu thì hôm nay giơ tay ký biên bản quy hoạch ngay!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Hội trường bắt đầu dao động. Mấy cụ già nhìn nhau lo lắng, còn Cô Hai và Thảo Vy quay xuống nhìn Minh giữa hàng ghế gỗ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Chú Bảy mời Minh lên phát biểu ủng hộ theo hợp đồng đã ký.",
          "condition": "signed_land_broker_deal == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Khánh nhếch mép gõ vào tập hồ sơ dưới bàn để nhắc Minh rằng nếu anh đứng lên phanh phui, Khánh sẽ lập tức bóc trần quá khứ nhận tiền bịt miệng của Minh ngay tại đây!",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch4_07_a",
          "label": "Bước thẳng lên bục, công khai toàn bộ điều khoản thu hồi đất bóc lột và bản đồ cắt đường nước của dự án trước dân làng.",
          "condition": "signed_land_broker_deal == false",
          "statsDelta": {
            "cong_dong": 20,
            "doc_lap": 15
          },
          "setFlags": {
            "exposed_land_scam": true,
            "chu_bay_hostile": true
          },
          "next": "ch4_08_frost_night_vigil",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Bà con đừng ký vội! Xin mọi người nhìn thẳng lên màn hình trang phụ lục 4 hợp đồng chuyển nhượng đây: giá 'tiền tỷ' chỉ áp dụng cho 5 hộ đầu dốc, còn toàn bộ vườn phía trong sẽ bị xếp loại đất rừng sản xuất bồi thường chưa tới một phần năm, lại còn bị cắt đường dẫn nước!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "angry",
              "stage": null,
              "text": "Bãi họp! Đứa nào cản bước phát triển thì tự gánh lấy hậu quả đêm sương này!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_07_b",
          "label": "Trình bày phương án hợp tác trung dung: Nông trại Du lịch Trải nghiệm Cộng đồng — dân giữ sổ đỏ, chia doanh thu minh bạch.",
          "condition": "coop_digital_built == true && khanh_bridge_burned == false && chu_bay_hostile == false && signed_land_broker_deal == false",
          "statsDelta": {
            "cong_dong": 15,
            "tai_chinh": 20,
            "doc_lap": 10
          },
          "setFlags": {
            "exposed_land_scam": false
          },
          "next": "ch4_08_frost_night_vigil",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Bà con không cần bán đứt đất tổ tiên, mà dự án cũng không bị tắc nghẽn kiện tụng. Đây là bản đối chiếu tài chính 3 bên: các hộ giữ nguyên sổ đỏ vườn sạch và tiệm đầu dốc của cô Hai, liên kết đón khách trải nghiệm của phía anh Khánh với mức chia cổ tức minh bạch theo từng đơn hàng QR.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": "Nhìn bản biểu đồ số liệu chuẩn xác đến từng đồng trên màn chiếu, Khánh thở ra một hơi dài rồi gật đầu trước mặt cả làng",
              "text": "Được... Quỹ của tôi chấp nhận đàm phán lại theo khung hợp tác này nếu chú Bảy và bà con đồng ý!",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "chu_bay",
              "expression": "neutral",
              "stage": "Vừa giữ được thể diện trưởng thôn vừa tránh được cuộc biểu tình, Chú Bảy gật gù hạ micro",
              "text": "Nghe cũng có lý có tình đấy. Cho lập tổ công tác thử nghiệm qua mùa Tết!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_07_c",
          "label": "Ngồi im trên hàng ghế gỗ không phát biểu phản đối hoặc đọc bài ủng hộ theo hợp đồng đã ký với Chú Bảy.",
          "condition": null,
          "statsDelta": {
            "cong_dong": -20,
            "tinh_than": -15
          },
          "setFlags": {
            "exposed_land_scam": false
          },
          "next": "ch4_08_frost_night_vigil",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": null,
              "text": "(Đứng một mình giữa hội trường cãi lại Chú Bảy trong tiếng ồn ào át mất giọng nói, rồi nhìn về phía Minh đang cúi gằm mặt.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "co_hai",
              "expression": "hurt",
              "stage": null,
              "text": "(Lặng lẽ gấp tờ giấy sở hữu viết tay nhét vào túi áo, bước ra khỏi cửa nhà văn hóa trước khi biên bản được giơ tay thông qua.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_08_frost_night_vigil": {
      "id": "ch4_08_frost_night_vigil",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Trắng Đêm Giữ Nhiệt Cho Đất",
      "location": "Sườn đồi chè & vườn bưởi Xóm Đồi — 01:00 đến 05:00 sáng. Nhiệt độ tụt xuống mức khắc nghiệt 2 độ C, màn sương muối trắng xóa phủ dày đặc đến mức đèn pin chỉ soi xa được ba mét.",
      "atmosphere": "Tiếng gió rít lạnh buốt xương, tiếng củi trấu cháy âm ỉ nổ lách tách dưới hàng chục ụ khói hun ấm, tiếng bước chân chạy gấp trên sườn dốc trơn.",
      "bg": "frost_bridge",
      "mood": "frost_night",
      "characters": [
        "minh",
        "thao_vy",
        "co_hai",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Đêm quyết định đã tới. Nếu trận sương muối cực đoan lúc rạng sáng đóng băng trên nụ hoa và búp chè, toàn bộ vụ thu hoạch Tết trị giá hàng trăm triệu của cả nhà Minh lẫn các hộ xung quanh sẽ cháy đen chỉ sau một bình minh.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Khoảng 02:15 sáng, nhiệt độ giảm đột ngột dưới 2 độ C và gió đổi hướng thổi tốc bạt che sườn bưởi phía tây — đồng thời có bóng người lạ lảng vảng gần rãnh thoát nước định tháo cọc giữ bạt.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "cun_muc",
          "expression": "angry",
          "stage": null,
          "text": "(Con chó mực đang nằm gác đầu rào bỗng bật dậy sủa vang dội từng hồi gắt gỏng hướng về phía rãnh nước và tấm bạt bị gió lật — báo động sớm đúng 15 phút trước khi sương đóng vảy băng!)",
          "condition": "cun_muc_adopted == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Minh áp dụng ngay mẹo trong sổ cha: trộn trấu ẩm với lá ngải khô đốt tạo tầng khói ấm là là mặt đất kết hợp tưới phun sương rửa băng trước lúc mặt trời lên thay vì để nắng chiếu trực tiếp làm cháy lá.",
          "condition": "father_journal_read == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Hơn chục hộ hàng xóm cùng Thảo Vy và Cô Hai cầm đèn đội đầu chạy ùa lên sườn đồi tiếp ứng bạt phủ và gánh trấu cứu vườn cho cả nhà Minh!",
          "condition": "cong_dong >= 50",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch4_08_a",
          "label": "Dốc hết sức cùng mọi người giữ nhiệt trọn đêm cứu vườn chè và vườn bưởi qua trận sương muối.",
          "condition": "father_journal_read == true || cun_muc_adopted == true || cong_dong >= 50",
          "statsDelta": {
            "tai_chinh": 15,
            "tinh_than": 10,
            "cong_dong": 10
          },
          "setFlags": {
            "frost_harvest_survived": true
          },
          "next": "ch4_09_winter_dawn_aftermath",
          "reactions": [
            {
              "condition": "father_journal_read == true",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Tay lấm đầy tro trấu đen nhẻm, cổ họng rát bỏng vì khói nhưng mắt rực sáng",
              "text": "Kéo bạt phía tây lên! Đốt thêm hai ụ trấu dọc chân dốc theo đúng ghi chép trong sổ cha — không để băng đóng lên nụ bưởi!"
            },
            {
              "condition": "father_journal_read == false",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Tay lấm đầy tro trấu đen nhẻm, cổ họng rát bỏng vì khói nhưng mắt rực sáng",
              "text": "Kéo bạt phía tây lên! Đốt thêm hai ụ trấu dọc chân dốc giữ tầng khói ấm — không để băng đóng lên nụ bưởi!"
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "warm",
              "stage": "Đưa Minh cốc nước chè gừng nóng hổi lúc 4 giờ sáng",
              "text": "Ổn rồi Minh! Nhiệt độ gốc giữ được trên 5 độ rồi, vườn mình thoát nạn rồi!",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch4_08_b",
          "label": "Đơn độc chống chọi hoặc kiệt sức bất lực nhìn lớp sương muối đóng băng trắng sườn đồi trong đêm.",
          "condition": null,
          "statsDelta": {
            "tai_chinh": -20,
            "tinh_than": -15
          },
          "setFlags": {
            "frost_harvest_survived": false
          },
          "next": "ch4_09_winter_dawn_aftermath",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Chạy hụt hơi một mình trong màn sương đặc quánh khi nửa số bạt phủ đã bị gió xé toạc và lớp băng mỏng bắt đầu đóng trắng mặt lá chè.",
              "text": "Không kịp nữa rồi... Nhiều luống quá, một mình mình không kéo hết được!",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch4_09_winter_dawn_aftermath": {
      "id": "ch4_09_winter_dawn_aftermath",
      "act": 4,
      "chapter": "4 — Đêm Sương Muối & Cuộc Họp Thôn",
      "title": "Ánh Mặt Trời Lúc Sáu Giờ Ba Mươi",
      "location": "Đỉnh đồi Xóm Đồi — 06:30 sáng. Bầu trời phía đông hửng một vệt nắng cam nhạt xuyên qua lớp sương đang loãng dần.",
      "atmosphere": "Tiếng chim chích choè hót ríu rít báo ngày hửng nắng, tiếng xoong nồi chuẩn bị bữa sáng vọng lên từ dưới xóm, mùi khói trấu bám đầy cổ áo khoác.",
      "bg": "tea_hill_rain",
      "mood": "golden_dawn",
      "characters": [
        "minh",
        "thao_vy",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Mặt trời lên hẳn, xua tan cơn rét kỷ lục của đêm qua. Minh đứng tựa vào thân cây bưởi già, hai bàn tay đen nhẻm tro trấu và nhựa cây — đôi bàn tay khác hẳn đôi tay trắng bệch hồi mới bước xuống chuyến xe khách 4 giờ sáng hai tháng trước.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Những chùm bưởi và búp chè vẫn xanh mướt dưới lớp sương tan thành giọt nước long lanh. Dù kết cục cuộc họp thôn ra sao, vụ Tết vẫn còn nguyên.",
          "condition": "frost_harvest_survived == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Hàng loạt tán lá chè táp đen lại dưới ánh nắng gắt, rũ xuống xơ xác như màu tro tàn.",
          "condition": "frost_harvest_survived == false",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Điện thoại trong túi rung lên cuộc gọi từ khoa Hồi sức bệnh viện tỉnh nhắc ký giấy gia hạn viện phí.",
          "condition": "mom_hospital_neglected == true",
          "group": "cg_1"
        },
        {
          "condition": "mom_hospital_neglected == false && signed_land_broker_deal == false",
          "group": "cg_1",
          "type": "narration",
          "text": "Dưới chân dốc, Mẹ Lan cầm phích nước nóng và gói xôi đậu xanh đi chậm rãi lên đồi cùng Thảo Vy."
        },
        {
          "condition": "mom_hospital_neglected == false && signed_land_broker_deal == true",
          "group": "cg_1",
          "type": "narration",
          "text": "Dưới chân dốc, Mẹ Lan lặng lẽ cầm phích nước nóng và gói xôi đậu xanh đi chậm rãi lên đồi đón con trai."
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Mười tuần đã trôi qua kể từ ngày cậu trốn khỏi Sài Gòn. Mọi lựa chọn dối trá hay chân thành từ hôm ấy giờ đang xếp hàng chờ ở tuần cuối cùng trước Giao thừa.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch4_09_a",
          "label": "Hít sâu luồng khí lạnh tinh khiết buổi bình minh, bước xuống đồi đối diện tuần cuối cùng trước Tết.",
          "condition": null,
          "statsDelta": {},
          "setFlags": {},
          "next": "ch5_01_audit_and_aftermath",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Còn một tuần nữa tới Giao thừa... Mọi chuyện cũ lẫn chuyện mới, phải khép lại cho sòng phẳng trong năm nay.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_01_audit_and_aftermath": {
      "id": "ch5_01_audit_and_aftermath",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Bóng Ma Từ Tháng Chín",
      "location": "Sân nhà bà Lan và Trụ sở UBND xã Tân Lâm — 23 tháng Chạp, 10:00 sáng. Nắng hanh vàng rực rỡ kỳ lạ sau đợt rét buốt, nhưng gió vẫn buốt nơi đầu dốc.",
      "atmosphere": "Tiếng chổi tre quét sân chuẩn bị tiễn ông Công ông Táo, tiếng xe máy rì rì ngoài ngõ, mùi khói nhang trầm thoang thoảng từ nhà bên.",
      "bg": "town_hall",
      "mood": "tense_day",
      "characters": [
        "minh",
        "thao_vy",
        "khanh_pho"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Ngày 23 tháng Chạp, đúng hai tháng rưỡi kể từ buổi sáng sương mù Minh bước xuống ngã ba Xóm Đồi, những nút thắt từ Sài Gòn quay trở lại gõ cửa lần cuối.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Trên bảng tin nhóm Zalo xã Tân Lâm lan truyền bản scan hợp đồng NDA có chữ ký của Minh kèm tin đồn \"cựu trưởng phòng ăn 60 triệu tiền bịt miệng rồi về quê diễn vai thanh cao\".",
          "condition": "(scandal_took_nda == true) && (exposed_land_scam == true)",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Khánh gửi bản scan hợp đồng NDA vào tin nhắn riêng kèm tối hậu thư cuối trước Tết buộc Minh im lặng hoàn toàn.",
          "condition": "(scandal_took_nda == true) && (exposed_land_scam == false)",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Thảo Vy đứng ngoài cổng gỗ, trên tay cầm điện thoại đang mở bức ảnh scan ấy.",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "hurt",
          "stage": null,
          "text": "Nói tôi nghe một câu thôi Minh... Lúc anh đứng giữa trời mưa trên đồi chè xin lỗi tôi, cái tờ giấy 60 triệu này đã nằm sẵn trong cặp anh rồi đúng không?",
          "condition": "scandal_took_nda == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Hai cán bộ đoàn thanh tra liên ngành từ tỉnh bất ngờ có mặt tại UBND xã Tân Lâm, mời Minh lên đối chiếu hồ sơ — luồng giao dịch ẩn danh anh tố giác ở Chương 1 hóa ra dẫn thẳng tới công ty tài chính trung gian đang bơm vốn cho dự án Đồi Thông Xanh của Khánh!",
          "condition": "scandal_whistleblew == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "angry",
          "stage": "Chặn Minh ngay bậc thềm trụ sở xã, mắt thâm quầng vì mất ngủ",
          "text": "Mày đâm dao sau lưng tao tận hai lần liền à Minh?! Nếu tụi nó khui tiếp dòng vốn từ công ty cũ sang đây, cả tao lẫn dự án đi tù mọt gông hết!",
          "condition": "scandal_whistleblew == true",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Mọi con số đều có vết lưu trữ. Tiền từng cầm không tự bốc hơi, và bức thư tố giác từng gửi cũng đang quay về đòi chữ ký xác thực cuối cùng.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch5_01_a_confess",
          "label": "Tự thú công khai toàn bộ chuyện hợp đồng NDA, nộp trả 60 triệu vào quỹ giữ vườn của xóm và chấp nhận rủi ro kiện tụng.",
          "condition": "scandal_took_nda == true",
          "statsDelta": {
            "tinh_than": 15,
            "cong_dong": 10,
            "doc_lap": 15,
            "tai_chinh": -15
          },
          "setFlags": {},
          "next": "ch5_02_crossroads_packing",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Đúng, anh từng hèn nhát ký tờ giấy đó lúc vừa bị đẩy ra đường. Tiền ấy không sạch, anh không giữ cho mình nữa — anh chuyển toàn bộ về quỹ giữ đất của xóm và sẵn sàng chịu kiện dân sự nếu công ty cũ đòi lại.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "guarded",
              "stage": "Im lặng rất lâu, rồi khẽ thở hắt ra",
              "text": "Làm sai rồi dám đứng ra trả tiền lại... ít nhất anh không cãi chối như mấy người trên phố.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_01_b_deny",
          "label": "Đóng vai nạn nhân, cãi chối rằng đó là thỏa thuận nghỉ việc bình thường hoặc giữ im lặng cho qua chuyện.",
          "condition": "scandal_took_nda == true",
          "statsDelta": {
            "tinh_than": -15,
            "cong_dong": -15,
            "doc_lap": -5
          },
          "setFlags": {},
          "next": "ch5_02_crossroads_packing",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "guarded",
              "stage": null,
              "text": "Đó là quyền lợi lao động hợp pháp lúc anh nghỉ việc, không ai có quyền phán xét cả.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "thao_vy",
              "expression": "hurt",
              "stage": "Cất điện thoại vào túi áo, lùi một bước",
              "text": "Ừ... hợp pháp. Giống hệt cách anh luôn có lý lẽ đẹp đẽ cho mọi việc anh làm.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_01_c_journal",
          "label": "Phối hợp với đoàn thanh tra, ghép dữ liệu tố giác cũ với sổ tay cha để phanh phui trọn vẹn đường dây tài chính bẩn.",
          "condition": "scandal_whistleblew == true && father_journal_read == true",
          "statsDelta": {
            "doc_lap": 10,
            "cong_dong": 15,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch5_02_crossroads_packing",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Tao không cứu mày bằng cách chôn vùi thêm một ngôi làng nữa đâu Khánh. Cái gì sai từ Sài Gòn thì kết thúc luôn ở đây đi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "hurt",
              "stage": null,
              "text": "(Lùi lại tựa vào lan can đá, lần đầu tiên lộ rõ vẻ hoảng loạn của kẻ đường cùng.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_01_c_base",
          "label": "Phối hợp toàn diện với đoàn thanh tra cung cấp phần dữ liệu tố giác cũ tại Sài Gòn.",
          "condition": "scandal_whistleblew == true && father_journal_read == false",
          "statsDelta": {
            "doc_lap": 10,
            "cong_dong": 10,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch5_02_crossroads_packing",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": null,
              "text": "Tao không cứu mày bằng cách chôn vùi thêm một ngôi làng nữa đâu Khánh. Cái gì sai từ Sài Gòn thì kết thúc luôn ở đây đi.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "hurt",
              "stage": null,
              "text": "(Lùi lại tựa vào lan can đá, lần đầu tiên lộ rõ vẻ hoảng loạn của kẻ đường cùng.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_01_d_stay_out",
          "label": "Chỉ xác nhận đúng phần trách nhiệm kỹ thuật cũ tại Sài Gòn, không đào sâu thêm sang chuyện vốn của dự án Xóm Đồi.",
          "condition": "scandal_whistleblew == true",
          "statsDelta": {
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch5_02_crossroads_packing",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Tôi chỉ làm chứng đúng phần dữ liệu tôi trực tiếp ký ở công ty cũ. Phần đầu tư tại địa phương không thuộc phạm vi tôi nắm.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "khanh_pho",
              "expression": "guarded",
              "stage": null,
              "text": "(Liếc nhìn Minh đầy nghi ngại nhưng thở phào nhẹ nhõm được một phần, quay bước rời trụ sở xã.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_02_crossroads_packing": {
      "id": "ch5_02_crossroads_packing",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Chiếc Ba Lô Trước Cửa Sổ",
      "location": "Phòng ngủ cũ của Minh — 25 tháng Chạp, 14:30 chiều. Bàn học gỗ cũ kê sát khung cửa sổ nhìn thẳng ra sườn vườn bưởi đang lác đác chồi non sau sương.",
      "atmosphere": "Tiếng chẻ lạt gói bánh ngoài sân nhà hàng xóm, tiếng gió trưa hanh khô thổi qua khe cửa gỗ.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Minh mở tủ lấy ra đúng chiếc ba lô bạc màu đã theo anh xuống xe khách hồi đầu mùa thu. Bên cạnh chiếc ba lô là tập sổ tay ghi chép nông sản, mấy tờ hóa đơn phân bón, và chiếc laptop từng chứa cả thế giới cũ của anh.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Cún Mực lững thững đi từ bếp lên thềm phòng, đặt hai chân trước lên bậu cửa gỗ thấp, ngẩng đầu nhìn thẳng vào động tác tay của Minh bên chiếc ba lô. Đôi tai nó vểnh nhẹ — như nó từng nhìn người chủ cũ thu dọn đồ đạc ra đi hai năm trước.",
          "condition": "cun_muc_adopted == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Khung cửa sổ chỉ có khoảng sân trống im lìm và vết cào mờ trên ván gỗ cũ.",
          "condition": "cun_muc_adopted == false",
          "group": "cg_1"
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Xếp ba lô lại và mua vé xe mùng 6 Tết trở về phố. Ở đó cậu có lương, có điều hòa, có những quán cà phê sáng đèn không ai hỏi chuyện nợ nần cũ.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Hay treo chiếc ba lô lên móc tường, lau sạch cái bàn gỗ này đi — và thử xem một người từng viết phần mềm nghìn người dùng có thể sống tử tế từ chính mảnh đất dưới chân mình không.",
          "condition": null,
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch5_02_a_pack",
          "label": "Gấp quần áo xếp gọn vào ba lô, nhắn đặt vé xe khách rời quê sau Tết quay lại thành phố làm lại.",
          "condition": "signed_land_broker_deal == true || accepted_city_return == true || (coop_digital_built == false && vy_romance_spark == false)",
          "statsDelta": {
            "cong_dong": -5
          },
          "setFlags": {
            "accepted_city_return": true,
            "coop_rejected_city_offer": false
          },
          "next": "ch5_03_kitchen_confession",
          "reactions": [
            {
              "condition": "cun_muc_adopted == true",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Kéo khóa ba lô cái xoẹt rất gọn. Con chó mực lặng lẽ lùi một bước xuống bậc thềm, cúi đầu nhìn mũi giày Minh.",
              "text": "Xin lỗi... Đường của tao có lẽ vẫn ở phía đầu bên kia đèo."
            },
            {
              "condition": "cun_muc_adopted == false",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": "Kéo khóa ba lô cái xoẹt rất gọn trước khoảng sân vắng lặng.",
              "text": "Xin lỗi... Đường của tao có lẽ vẫn ở phía đầu bên kia đèo."
            }
          ]
        },
        {
          "id": "ch5_02_b_root",
          "label": "Treo hẳn chiếc ba lô trống lên móc đinh sau cửa, lau sạch bàn gỗ bên cửa sổ để cắm rễ ở lại.",
          "condition": "accepted_city_return == false",
          "statsDelta": {
            "doc_lap": 5,
            "tinh_than": 5
          },
          "setFlags": {},
          "next": "ch5_03_kitchen_confession",
          "reactions": [
            {
              "condition": "cun_muc_adopted == true",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Xếp cuốn sổ vườn và chiếc laptop ngay ngắn cạnh cửa sổ sáng. Cún Mực khẽ vẫy đuôi một nhịp rồi nằm bệt xuống đúng dải nắng trước ngưỡng cửa.",
              "text": "Ở đây ánh sáng tốt hơn văn phòng tầng mười hai nhiều."
            },
            {
              "condition": "cun_muc_adopted == false",
              "group": null,
              "type": "dialogue",
              "speaker": "minh",
              "expression": "determined",
              "stage": "Xếp cuốn sổ vườn và chiếc laptop ngay ngắn cạnh khung cửa sổ sáng.",
              "text": "Ở đây ánh sáng tốt hơn văn phòng tầng mười hai nhiều."
            }
          ]
        },
        {
          "id": "ch5_02_c_freeze",
          "label": "Để mặc chiếc ba lô nằm chỏng chơ giữa nền nhà, không thu dọn để đi cũng không lau bàn để ở lại.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5,
            "doc_lap": -5
          },
          "setFlags": {},
          "next": "ch5_03_kitchen_confession",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "anxious",
              "stage": "Ngồi bệt xuống mép giường, nhìn ánh nắng chiều dịch chuyển chậm chạp trên tường vôi mà không nhấc nổi ngón tay.",
              "text": "Để qua Tết rồi tính... Bây giờ đầu óc chẳng còn sức quyết định điều gì nữa.",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_03_kitchen_confession": {
      "id": "ch5_03_kitchen_confession",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Ánh Đèn Khuya Bên Mẹ",
      "location": "27 tháng Chạp, 22:00 đêm.",
      "atmosphere": "Đêm cuối năm lặng gió; dù bên bếp lửa đỏ hồng hay ngoài hành lang phòng bệnh tĩnh mịch, đây là khoảnh khắc cuối cùng để hai mẹ con đối diện sự thật.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "characters": [
        "minh",
        "me_lan"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Qua ô cửa kính hẹp phòng hồi sức, Mẹ Lan nằm nghiêng người, ống truyền dịch cắm trên mu bàn tay gầy guộc nổi rõ gân xanh. Bác sĩ vừa dặn bà cần tránh hoàn toàn cú sốc tinh thần trong dịp Tết. Minh ngồi trên băng ghế inox lạnh ngắt, bên cạnh là tờ biên lai đóng viện phí còn nợ một nửa.",
          "condition": "mom_hospital_neglected == true",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "tired",
          "stage": "Khi y tá mở cửa cho Minh vào năm phút, bà hé mắt nhìn con trai với cái nhìn mệt mỏi xa vắng",
          "text": "Minh đấy à... Ngoài nhà vườn tược giờ ai trông... hay người ta siết mất rồi con?",
          "condition": "mom_hospital_neglected == true",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Bên ánh lửa bếp đỏ hồng, Mẹ Lan ngồi bó gối nhìn nồi bánh chưng sôi đều, gương mặt giãn ra rất nhiều so với ngày Minh mới về.",
          "condition": "mom_hospital_neglected == false",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Trên bàn gỗ cạnh bếp đặt cuốn sổ đỏ gốc đã được bà lấy lại và bọc cẩn thận trong túi ni-lông mới.",
          "condition": "(mom_hospital_neglected == false) && (mom_loan_paid_clean == true)",
          "group": "cg_1"
        },
        {
          "type": "narration",
          "text": "Giữa hai mẹ con có khoảng im lặng gượng gạo quanh xấp tiền trả nợ không rõ nguồn gốc mà bà chưa dám hỏi lại.",
          "condition": "(mom_hospital_neglected == false) && (signed_land_broker_deal == true)",
          "group": "cg_1"
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "warm",
          "stage": null,
          "text": "Mai là hai mươi tám Tết rồi. Dù sang năm con chọn ở nhà với mẹ hay lại lên phố làm việc, con cũng nhớ một câu này: đừng bao giờ phải gồng lên làm người thành đạt cho mẹ vui nữa nhé.",
          "condition": "mom_hospital_neglected == false",
          "group": "cg_1"
        }
      ],
      "choices": [
        {
          "id": "ch5_03_a",
          "label": "Ngồi sát lại bên mẹ, trải lòng trọn vẹn mọi điều suốt 7 năm qua và đặt xuống hết mọi mặc cảm giữa hai mẹ con.",
          "condition": "mom_hospital_neglected == false || gia_dinh >= 30",
          "statsDelta": {
            "gia_dinh": 10,
            "tinh_than": 10
          },
          "setFlags": {},
          "next": "ch5_04_hilltop_reckoning",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "warm",
              "stage": null,
              "text": "Con cảm ơn mẹ vì vẫn giữ gian bếp này đợi con quay về khi con chẳng còn gì trong tay. Sau này dù làm to hay làm nhỏ, con cũng không giấu mẹ bất cứ chuyện gì nữa.",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "warm",
              "stage": null,
              "text": "(Bà khẽ vỗ nhẹ lên mu bàn tay lấm vết chai mới của Minh, nụ cười móm mém ánh lên dưới ngọn lửa hồng.)",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_03_b",
          "label": "Giữ sự im lặng nặng nề hoặc nói câu xã giao ngắn gọn cho qua đêm rồi rời đi.",
          "condition": null,
          "statsDelta": {
            "gia_dinh": -10,
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch5_04_hilltop_reckoning",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "hurt",
              "stage": null,
              "text": "(Cổ họng nghẹn cứng không cất nổi lời xin lỗi, chỉ lẳng lặng kéo lại mép chăn cho mẹ rồi quay bước.)",
              "condition": null,
              "group": null
            },
            {
              "type": "dialogue",
              "speaker": "me_lan",
              "expression": "hurt",
              "stage": null,
              "text": "(Bà nhắm mắt lại quay mặt vào phía tường, nghe tiếng bước chân con xa dần ngoài hành lang.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_04_hilltop_reckoning": {
      "id": "ch5_04_hilltop_reckoning",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Đồi Thông Chiều Hai Mươi Tám Tết",
      "location": "Bãi cỏ trống trên đỉnh đồi thông cũ ranh giới Xóm Đồi — 28 tháng Chạp, 16:00 chiều. Nơi nhìn bao quát toàn bộ thung lũng vườn chè, con đường đất đỏ và mái ngói tiệm Cô Hai dưới chân dốc.",
      "atmosphere": "Tiếng gió thông reo vi vu rất đặc trưng, tiếng xe cộ tấp nập ngoài quốc lộ xa báo hiệu dòng người về quê ăn Tết.",
      "bg": "tea_hill_rain",
      "mood": "dusk",
      "characters": [
        "minh",
        "khanh_pho",
        "chu_bay",
        "co_hai"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Trước ngày cuối cùng của năm, mọi con người từng giằng co số phận Xóm Đồi cùng hiện diện trên sườn đồi gió lộng này.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Dưới chân đồi, dãy tường tôn xanh đã quây kín khu đất tiệm Cô Hai vừa giải tỏa. Khánh đứng cạnh xe SUV với phong thái đắc thắng; Chú Bảy đếm lại phong bì trong túi áo; còn Cô Hai đang ngồi sau thùng xe ba gác chở đống đồ tạp hóa cũ rời khỏi dốc làng, quay đi không nhìn Minh một cái.",
          "condition": "signed_land_broker_deal == true",
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": null,
          "text": "Xong xuôi hết rồi Minh! Qua Tết về Sài Gòn nhận căn hộ mới đi, ở đây bụi bặm lắm.",
          "condition": "signed_land_broker_deal == true",
          "group": null
        },
        {
          "type": "narration",
          "text": "UBND huyện vừa gửi văn bản tạm đình chỉ toàn bộ hồ sơ chuyển nhượng dự án Đồi Thông Xanh để rà soát đơn phản ánh. Chú Bảy đứng thu mình bên gốc thông, già đi trông thấy; Khánh khoác áo lên xe chuẩn bị chạy về phố lo vụ thanh tra. Cô Hai đứng cạnh Minh, tay cầm cành đào phai nhỏ.",
          "condition": "exposed_land_scam == true",
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "hurt",
          "stage": null,
          "text": "Tao làm trưởng thôn nửa đời người, cuối cùng lại thua thằng cháu bỏ làng đi bảy năm...",
          "condition": "exposed_land_scam == true",
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "warm",
          "stage": null,
          "text": "Ông Bảy ạ, thắng thua gì đâu — người ta chỉ giữ lại chỗ cho con cháu còn có đường mà quay về thôi.",
          "condition": "exposed_land_scam == true",
          "group": null
        },
        {
          "type": "narration",
          "text": "Không có chiến tranh, không có tường tôn. Trên tay Khánh là bản phụ lục hợp tác Nông trại Du lịch Trải nghiệm Cộng đồng, Chú Bảy giữ thể diện người chủ trì lễ ký kết thử nghiệm đầu xuân, còn tiệm Cô Hai được sơn sửa lại mái ngói làm trạm đón khách & trưng bày nông sản.",
          "condition": "coop_digital_built == true && exposed_land_scam == false && chu_bay_hostile == false && khanh_bridge_burned == false",
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "neutral",
          "stage": null,
          "text": "Lần đầu tiên trong đời tao ký một cái deal mà không phải tắt chuông điện thoại lúc nửa đêm, Minh ạ.",
          "condition": "coop_digital_built == true && exposed_land_scam == false && chu_bay_hostile == false && khanh_bridge_burned == false",
          "group": null
        },
        {
          "condition": "exposed_land_scam == false && signed_land_broker_deal == false && co_hai_shop_saved == false && !(coop_digital_built == true && chu_bay_hostile == false && khanh_bridge_burned == false)",
          "group": null,
          "type": "narration",
          "text": "Xe ủi đầu dốc đã bắt đầu san mặt bằng quanh xóm. Cô Hai lặng lẽ khóa cánh cửa gỗ tiệm tạp hóa lần cuối; Chú Bảy gật đầu chào Minh xã giao rồi quay đi. Mảnh vườn nhà bà Lan còn lại trơ trọi giữa vành đai công trường."
        },
        {
          "condition": "exposed_land_scam == false && signed_land_broker_deal == false && co_hai_shop_saved == true && !(coop_digital_built == true && chu_bay_hostile == false && khanh_bridge_burned == false)",
          "group": null,
          "type": "narration",
          "text": "Xe ủi đầu dốc đã bắt đầu san mặt bằng quanh khu đất ngoài mép làng. Cô Hai đứng nép dưới mái ngói tiệm tạp hóa giữ lại được từ tuần trước, ánh mắt buồn bã nhìn theo vệt bụi công trường; Chú Bảy gật đầu chào Minh xã giao rồi quay đi."
        }
      ],
      "choices": [
        {
          "id": "ch5_04_a",
          "label": "Đứng thẳng người đối mặt trọn vẹn với ánh nhìn của cả ba người (Khánh, Chú Bảy, Cô Hai) và thừa nhận phần trách nhiệm của mình.",
          "condition": null,
          "statsDelta": {
            "doc_lap": 5
          },
          "setFlags": {},
          "next": "ch5_05_tet_eve_threshold",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "Con đường nào mình tự vẽ lấy trên bản đồ thì mình đi nốt tới cuối con đường đó. Chào mọi người.",
              "condition": null,
              "group": null
            }
          ]
        },
        {
          "id": "ch5_04_b",
          "label": "Cúi mặt tránh ánh nhìn của những người quanh đồi thông, lặng lẽ quay lưng bước xuống dốc sớm.",
          "condition": null,
          "statsDelta": {
            "tinh_than": -5
          },
          "setFlags": {},
          "next": "ch5_05_tet_eve_threshold",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "tired",
              "stage": null,
              "text": "(Tiếng gió thông sau lưng nghe như tiếng thở dài kéo ngang triền đồi lúc hoàng hôn tắt nắng.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_05_tet_eve_threshold": {
      "id": "ch5_05_tet_eve_threshold",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Ngưỡng Cửa Chiều Ba Mươi Tết",
      "location": "Hiên nhà bà Lan — Chiều 30 Tết, 17:30. Mặt trời cuối năm lặn sau dãy đồi phía tây, nhuộm tím cả khoảng trời Xóm Đồi.",
      "atmosphere": "Tiếng nồi lá mùi già thơm ngát bốc khói từ gian bếp, tiếng loa xã thử nhạc xuân xa xa, mùi hương trầm đầu năm quyện với khí lạnh thanh sạch.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "characters": [
        "minh",
        "me_lan",
        "thao_vy",
        "cun_muc"
      ],
      "nextType": "choice",
      "beats": [
        {
          "type": "narration",
          "text": "Ba tháng mùa đông khép lại ngay trước bậc thềm gạch cũ. Minh đứng ở đúng khoảng hiên nơi sáng hôm đầu tiên anh mở laptop nhận cuộc gọi từ Sài Gòn. Chiếc điện thoại trong túi giờ nằm yên lặng — không còn là tiếng chuông báo nợ hay thông báo sa thải, mà chỉ là vật dụng bình thường của một con người đã bước qua cơn bão.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Không còn chạy theo chỉ số ảo nữa. Mọi hệ thống cậu dựng — hoặc từ chối dựng — trong mùa đông này đều có giá bằng chính cuộc đời thật của người thân cậu.",
          "condition": "doc_lap >= 60",
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cuối cùng thì cậu vẫn mang cái giá lạnh của phố quay về đây — hoặc tự nhốt mình trong bóng tối cũ ngay giữa mùi hương trầm chiều cuối năm.",
          "condition": "tinh_than <= 35 || signed_land_broker_deal == true",
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Nghe tiếng nước sôi trong bếp và tiếng bước chân quen ngoài ngõ đi. Hai mươi tám tuổi — lần đầu tiên cậu không còn cảm thấy mình là kẻ đi mượn chỗ đứng trên cuộc đời này nữa.",
          "condition": "gia_dinh >= 60 || cun_muc_adopted == true",
          "group": null
        }
      ],
      "choices": [
        {
          "id": "ch5_05_a",
          "label": "Bước qua ngưỡng cửa chiều 30 Tết để đón nhận chương kết do chính tay mình viết nên.",
          "condition": null,
          "statsDelta": {},
          "setFlags": {},
          "next": "ch5_06_ending_router",
          "reactions": [
            {
              "type": "dialogue",
              "speaker": "minh",
              "expression": "neutral",
              "stage": null,
              "text": "(Hít trọn một lồng ngực hương lá mùi già cuối năm và mở cánh cửa gỗ bước ra.)",
              "condition": null,
              "group": null
            }
          ]
        }
      ],
      "endingRoutes": null
    },
    "ch5_06_ending_router": {
      "id": "ch5_06_ending_router",
      "act": 5,
      "chapter": "5 — Hồi Ký Ngã Rẽ",
      "title": "Hồi Kết Đang Mở Ra",
      "location": "Ngã rẽ tổng kết hành trình tại Xóm Đồi.",
      "atmosphere": "",
      "bg": "grocery_porch",
      "mood": "dusk",
      "characters": [],
      "nextType": "ending_router",
      "beats": [],
      "choices": [],
      "endingRoutes": [
        {
          "tier": 1,
          "endingId": "end_10",
          "condition": "father_journal_read == true && scandal_whistleblew == true && exposed_land_scam == true && co_hai_shop_saved == true && cong_dong >= 70 && doc_lap >= 70 && tinh_than >= 55"
        },
        {
          "tier": 1,
          "endingId": "end_11",
          "condition": "scandal_took_nda == true && cun_muc_adopted == true && father_journal_read == true && past_truth_confessed_mom == true && vy_reconciled == true && frost_harvest_survived == true && tinh_than >= 75 && gia_dinh >= 75"
        },
        {
          "tier": 1,
          "endingId": "end_12",
          "condition": "coop_digital_built == true && took_khanh_freelance_gig == true && khanh_bridge_burned == false && exposed_land_scam == false && chu_bay_hostile == false && frost_harvest_survived == true && tai_chinh >= 65 && cong_dong >= 60 && doc_lap >= 65"
        },
        {
          "tier": 2,
          "endingId": "end_07",
          "condition": "signed_land_broker_deal == true && khanh_bridge_burned == false && tai_chinh >= 75 && cong_dong <= 25 && tinh_than <= 35"
        },
        {
          "tier": 2,
          "endingId": "end_08",
          "condition": "mom_hospital_neglected == true && mom_loan_paid_clean == false && past_truth_confessed_mom == false && gia_dinh <= 25 && tai_chinh <= 30"
        },
        {
          "tier": 2,
          "endingId": "end_09",
          "condition": "rural_escapism_loop == true && coop_digital_built == false && accepted_city_return == false && doc_lap <= 25 && tinh_than <= 25"
        },
        {
          "tier": 3,
          "endingId": "end_01",
          "condition": "coop_digital_built == true && vy_romance_spark == true && exposed_land_scam == true && frost_harvest_survived == true && cong_dong >= 65 && gia_dinh >= 65 && tinh_than >= 60"
        },
        {
          "tier": 3,
          "endingId": "end_02",
          "condition": "coop_digital_built == true && vy_romance_spark == false && co_hai_shop_saved == true && mom_loan_paid_clean == true && doc_lap >= 65 && cong_dong >= 60 && gia_dinh >= 55"
        },
        {
          "tier": 3,
          "endingId": "end_03",
          "condition": "coop_digital_built == false && past_truth_confessed_mom == true && mom_loan_paid_clean == true && cun_muc_adopted == true && signed_land_broker_deal == false && gia_dinh >= 75 && tinh_than >= 70"
        },
        {
          "tier": 4,
          "endingId": "end_04",
          "condition": "accepted_city_return == true && signed_land_broker_deal == false && mom_loan_paid_clean == true && scandal_whistleblew == true && doc_lap >= 50 && gia_dinh >= 50"
        },
        {
          "tier": 4,
          "endingId": "end_05",
          "condition": "coop_rejected_city_offer == true && exposed_land_scam == false && signed_land_broker_deal == false && co_hai_shop_saved == false && mom_loan_paid_clean == true && tai_chinh >= 45"
        },
        {
          "tier": 4,
          "endingId": "end_06",
          "condition": "accepted_city_return == false && vy_reconciled == false && scandal_took_nda == true && exposed_land_scam == true && cong_dong >= 45 && tinh_than >= 35"
        },
        {
          "tier": 5,
          "endingId": "end_07",
          "condition": "signed_land_broker_deal == true"
        },
        {
          "tier": 5,
          "endingId": "end_08",
          "condition": "mom_hospital_neglected == true && gia_dinh < 40"
        },
        {
          "tier": 5,
          "endingId": "end_04",
          "condition": "accepted_city_return == true"
        },
        {
          "tier": 5,
          "endingId": "end_09",
          "condition": "doc_lap < 35 && tinh_than < 35"
        },
        {
          "tier": 5,
          "endingId": "end_06",
          "condition": "exposed_land_scam == true && cong_dong >= 45"
        },
        {
          "tier": 5,
          "endingId": "end_05",
          "condition": null
        }
      ]
    }
  },
  "endings": {
    "end_01": {
      "id": "end_01",
      "title": "Mùa Sương Tan Trên Đồi Chè",
      "group": "tot_dep",
      "groupLabel": "Tốt đẹp",
      "condition": "coop_digital_built == true && vy_romance_spark == true && exposed_land_scam == true && frost_harvest_survived == true && cong_dong >= 65 && gia_dinh >= 65 && tinh_than >= 60",
      "summary": "Hợp tác xã nông sản sạch giao xong chuyến hàng QR đầu xuân không qua cò lái; Mẹ Lan khỏi lo nợ nần, Minh và Thảo Vy chính thức sánh bước bên hiên tiệm Cô Hai.",
      "theme": "Bình yên bền vững không sinh ra từ việc rời bỏ thế giới, mà từ việc tìm thấy đúng công việc khiến bàn tay mình sạch sẽ và trái tim mình có chỗ dựa.",
      "bg": "tea_hill_rain",
      "mood": "golden_dawn",
      "beats": [
        {
          "type": "narration",
          "text": "Sáng mùng 4 Tết, sương mù tan nhanh hơn thường lệ trên sườn đồi Tân Lâm, để lộ từng luống chè non mơn mởn vươn mầm sau đêm sương muối sinh tử hồi cuối năm. Trước sân tiệm Cô Hai Hạnh, chiếc xe tải nhỏ của đơn vị vận chuyển quen vừa xếp đầy ba trăm hộp trà tuyết và bưởi da xanh dán tem QR truy xuất nguồn gốc — lô hàng khai xuân đầu tiên của Tổ hợp tác nông sản sạch đi thẳng tới tay người mua phố mà không phải qua bất kỳ tay thương lái ép giá nào.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "warm",
          "stage": "Đeo chiếc túi vải chéo bên hông, tay cầm bảng kiểm kê mới tinh, ghé sát vai Minh dưới nắng sớm",
          "text": "Chuyến này trễ có hai phút so với lịch hẹn trên app thôi đấy nhé, cựu Product Lead.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "warm",
          "stage": "Cười khẽ, nắm nhẹ cổ tay lấm vết nhựa cây của Vy khi hai người đứng nhìn xe lăn bánh khỏi dốc",
          "text": "Chậm hai phút nhưng không có con số nào phải vẽ láo là mừng rồi.",
          "condition": null,
          "group": null
        },
        {
          "condition": null,
          "group": null,
          "type": "narration",
          "text": "Ở hiên nhà cuối ngõ, Mẹ Lan mặc chiếc áo len đỏ thẫm Minh mua tặng hôm tất niên, chân bà bước đi nhẹ nhõm hẳn nhờ đều đặn thuốc men và sự chăm lo của con trai suốt mùa đông. Cuốn sổ đỏ gốc nằm bình yên trong tủ thờ, không còn giấy nợ nào kẹp dưới chân nến."
        },
        {
          "condition": "cun_muc_adopted == true",
          "group": null,
          "type": "narration",
          "text": "Dưới bậc thềm gạch ấm, Cún Mực nằm duỗi dài sưởi nắng sớm, lim dim mắt nhìn hai con người đứng trước hiên tiệm."
        },
        {
          "condition": null,
          "group": null,
          "type": "narration",
          "text": "Cô Hai đứng ở quầy gỗ cũ vừa được bà con góp công lợp lại mái ngói mới, rót chén chè xanh tiễn khách. Ở một góc xã dưới, Chú Bảy đành lùi bước hẳn khỏi danh sách ứng cử trưởng thôn nhiệm kỳ mới, còn Khánh đã rút hết đoàn khảo sát về thành phố sau lệnh đình chỉ dự án."
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Bảy năm trước cậu bỏ đi để chứng minh mình xứng đáng với ánh đèn thành phố. Phải mất một mùa đông giá rét ở nơi tưởng chừng chỉ dành cho người cũ kỹ, cậu mới hiểu: về quê không phải là trốn chạy thất bại, mà là mang phiên bản tỉnh táo và tử tế nhất của mình cắm rễ đúng vào mảnh đất đang cần nó.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_02": {
      "id": "end_02",
      "title": "Ngọn Đèn Tiệm Nhỏ Đầu Dốc",
      "group": "tot_dep",
      "groupLabel": "Tốt đẹp",
      "condition": "coop_digital_built == true && vy_romance_spark == false && co_hai_shop_saved == true && mom_loan_paid_clean == true && doc_lap >= 65 && cong_dong >= 60 && gia_dinh >= 55",
      "summary": "Dự án đầu cơ bị tạm dừng, tiệm Cô Hai trở thành điểm trung chuyển nông sản của cả xã; Minh làm kỹ thuật từ xa tự chủ tài chính và giữ tình đồng chí trong sáng với Thảo Vy.",
      "theme": "Giá trị của sự trở về nằm ở năng lực tự chủ không phụ thuộc — đứng vững trên đôi chân mình để làm chỗ tựa cho cộng đồng xung quanh.",
      "bg": "grocery_porch",
      "mood": "warm_hearth",
      "beats": [
        {
          "type": "narration",
          "text": "Tối mùng 6 Tết, khi cả xóm Đồi đã vãn khách chúc xuân, ánh đèn vàng ấm trong tiệm tạp hóa đầu dốc của Cô Hai Hạnh vẫn sáng đều đặn tới chín giờ tối. Cái sạp gỗ ba mươi năm tuổi không bị máy xúc san phẳng như người ta từng dọa — trái lại, gian kho phía sau được gia cố thành điểm đóng gói và cân hàng sạch cho cả 12 hộ Tổ hợp tác.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh ngồi trên chiếc ghế nhựa quen thuộc trước quầy, gõ nốt dòng báo cáo sản lượng tháng Giêng song song với hai tiếng làm kỹ thuật từ xa cho khách hàng công nghệ nước ngoài — công việc mang lại thu nhập tự chủ giúp anh trả xong phần gốc lẫn lãi vay của mẹ mà không cần dựa dẫm vào bất cứ kèo mờ ám nào.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "co_hai",
          "expression": "warm",
          "stage": "Đặt xuống cạnh laptop của Minh cốc nước chè xanh nóng",
          "text": "Uống đi rồi nghỉ sớm cháu ạ. Hôm qua hai cụ nhà ông Tám khen nức nở lần đầu tiên bán chục bưởi được nhận tiền chuyển khoản đúng giá ngay trong ngày.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngoài cửa tiệm, Thảo Vy dừng chiếc Wave Alpha ghé giao tập phiếu kiểm nghiệm đất đầu xuân. Giữa hai người không có sự gượng ép phải nối lại tình cảm thuở học trò — thay vào đó là thứ tình đồng chí trong sáng, tôn trọng ranh giới và tin cậy tuyệt đối.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "neutral",
          "stage": null,
          "text": "Sáng mai bảy giờ họp nhóm hộ trồng chè mới đấy nhé. Anh Minh nhớ ngủ đủ, đừng thức khuya như hồi mới về nữa.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "warm",
          "stage": null,
          "text": "Nhất trí. Mời kỹ sư Vy về nghỉ kẻo sương xuống.",
          "condition": null,
          "group": null
        },
        {
          "condition": null,
          "group": null,
          "type": "narration",
          "text": "Mẹ Lan giữ nguyên mảnh vườn xanh tốt ở cuối xóm; Chú Bảy và Khánh buộc phải chuyển hướng sang vùng khác khi vấp phải liên minh cộng đồng gắn kết chặt chẽ quanh tiệm Cô Hai."
        },
        {
          "condition": "cun_muc_adopted == true",
          "group": null,
          "type": "narration",
          "text": "Còn Cún Mực vẫn chạy theo Minh mỗi chiều ra đầu dốc như một phần quen thuộc không thể thiếu của xóm nhỏ."
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Không cần danh xưng trưởng phòng, cũng chẳng cần một câu chuyện tình ngôn tình để chữa lành. Tự do thật sự là khi sáng mở mắt ra, mọi con số trong đời cậu đều sòng phẳng và không có cái tên nào phải trốn tránh.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_03": {
      "id": "end_03",
      "title": "Bữa Cơm Nguội Hiên Sau",
      "group": "tot_dep",
      "groupLabel": "Tốt đẹp",
      "condition": "coop_digital_built == false && past_truth_confessed_mom == true && mom_loan_paid_clean == true && cun_muc_adopted == true && signed_land_broker_deal == false && gia_dinh >= 75 && tinh_than >= 70",
      "summary": "Minh không dựng dự án lớn nhưng giữ trọn 6 sào vườn, trả hết nợ cho Mẹ Lan bằng công việc tự do sạch, hàn gắn hoàn toàn tình mẹ con và có Cún Mực bầu bạn nơi hiên nhà.",
      "theme": "Không nhất thiết phải cứu cả thế giới mới chứng tỏ mình có giá trị; chữa lành được mái nhà nhỏ nhất của chính mình đã là lòng dũng cảm phi thường.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "beats": [
        {
          "type": "narration",
          "text": "Chiều mùng 5 Tết, ngoài đầu xã tiếng xe công trình san nền khu nghỉ dưỡng ở các triền đồi lân cận vẫn rì rầm vọng lại từ xa. Minh không xây dựng được một hợp tác xã vĩ mô làm đổi thay cả vùng đất, cũng không ngăn được làn sóng đô thị hóa tràn qua vùng lân cận — nhưng hàng rào râm bụt quanh 6 sào vườn nhà anh vẫn đứng nguyên vẹn xanh rì.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Trong gian bếp củi ám khói cũ kỹ, Mẹ Lan dọn ra mâm cơm chiều đơn giản chỉ có đĩa rau cải luộc chấm nước mắm trứng, nồi cá kho tộ ăn dở từ trưa và bát canh gừng nóng. Khác hẳn mâm cơm gà luộc đầy gượng gạo hồi tháng Chín, hôm nay bà tự nhiên gắp phần thịt ngon vào bát mình trước rồi cười móm mém mắng yêu Minh ăn chậm kẻo nguội.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "warm",
          "stage": null,
          "text": "Tháng Giêng này con làm việc máy tính ở nhà có vất vả quá thì trưa ra vườn hít thở với mẹ một tí nhé. Mẹ thấy dạo này sắc mặt con hồng hào hơn hồi mới về gấp mấy lần rồi đấy.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "warm",
          "stage": "Nhìn bàn tay mẹ đã thôi run khi cầm đũa, lòng bình lặng lạ thường",
          "text": "Vâng mẹ. Con nhận làm kỹ thuật tự do vừa sức thôi — đủ tiền thuốc men cho mẹ và để con còn có thời gian nhổ cỏ vườn với mẹ chứ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngoài bậc thềm hiên sau, Cún Mực gác mõm lên hai chân trước nằm sưởi nắng muộn, cái đuôi khẽ đập nhịp mỗi khi nghe tiếng cười nói từ trong bếp vọng ra. Thảo Vy vẫn bận rộn với những chuyến đi xuống hộ dân, thỉnh thoảng ghé ngang ngõ gửi mẹ Lan ít hạt giống mới và trao đổi vài câu thân tình với Minh. Khánh bặt tin sau Tết, còn Chú Bảy không còn cớ gì để chạm vào giấy tờ sổ đỏ nhà bà Lan nữa.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Người ta hay đòi hỏi một cuộc đời về quê phải thật ồn ào thành công mới bõ công từ bỏ thành phố. Nhưng cậu đã hiểu ra một điều giản dị hơn nhiều: đôi khi chỉ cần cứu được giấc ngủ ngon của mẹ mình và sự bình an trong chính lồng ngực mình đã là một cuộc cách mạng trọn vẹn.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_04": {
      "id": "end_04",
      "title": "Chuyến Xe Khách Lúc Bốn Giờ Sáng",
      "group": "ngot_dang",
      "groupLabel": "Ngọt đắng",
      "condition": "accepted_city_return == true && signed_land_broker_deal == false && mom_loan_paid_clean == true && scandal_whistleblew == true && doc_lap >= 50 && gia_dinh >= 50",
      "summary": "Sau khi tất toán sạch nợ và giữ danh dự tố giác sai phạm cũ, Minh lên chuyến xe sớm mùng 6 Tết trở lại thành phố với chiếc la bàn đạo đức mới, còn Thảo Vy tiễn anh giữa sương ngã ba.",
      "theme": "Quê hương đôi khi không phải bến đỗ cuối cùng để trốn trú, mà là nơi trả lại cho ta sự trung thực trước khi bước tiếp vào cuộc đời lớn.",
      "bg": "misty_road",
      "mood": "dawn_mist",
      "beats": [
        {
          "type": "narration",
          "text": "04:15 sáng mùng 6 Tết, đúng ngã ba Xóm Đồi sương muối giăng mờ mịt hệt như buổi sáng Minh trở về ba tháng trước. Nhưng lần này không phải sự trốn chạy hoảng loạn: trong ba lô của anh là giấy biên nhận tất toán xong món nợ 140 triệu của mẹ, hộp trà ướp sen tự làm từ vườn nhà, và thư mời nhận việc tại một công ty công nghệ nhỏ nhưng minh bạch — vị trí thấp hơn chức cũ, song anh được nhận bằng chính thực lực sau khi dám đứng ra tố giác sai phạm cũ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Đứng đợi xe khách dưới bóng đèn cao áp vàng cùng Minh chỉ có Thảo Vy khoác chiếc áo phao sờn cũ. Mẹ Lan đã dặn dò từ tối qua bên bếp lửa — bà không còn níu kéo danh vọng ảo cho con trai nữa, chỉ dúi vào ba lô hai đòn bánh tét và bảo \"khi nào phố chật quá thì cứ lên xe về\".",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "warm",
          "stage": "Đưa cho Minh túi trà khô bọc giấy kraft cẩn thận",
          "text": "Bảng tính anh bàn giao lại cho Tổ hợp tác chạy ổn lắm rồi. Lên trên ấy nhớ giữ đúng lời anh tự hứa ở đây: đừng bao giờ ký bừa vào bất cứ thứ gì làm anh không dám nhìn thẳng mặt người nhà nữa.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "hurt",
          "stage": "Cầm gói trà còn ấm hơi tay Vy, giọng hơi khàn đi",
          "text": "Anh sẽ không quên mùa đông này đâu Vy ạ. Nếu vài năm nữa anh làm xong phần việc ngoài kia... ở đây vẫn còn một chỗ bên bàn trà tiệm cô Hai chứ?",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "neutral",
          "stage": "Mỉm cười nhẹ giữa làn khói thở trắng",
          "text": "Đất vẫn ở đây, cây vẫn ở đây. Chỉ có người đi mới hay quên đường về thôi. Lên xe đi anh.",
          "condition": null,
          "group": null
        },
        {
          "condition": "co_hai_shop_saved == true",
          "group": null,
          "type": "narration",
          "text": "Đèn pha xe khách từ đỉnh đèo quét sáng rực cả ngã ba. Sau lưng Minh, Cô Hai giữ được nếp buôn bán bình lặng, còn Khánh và Chú Bảy vẫn tiếp tục những toan tính riêng ngoài đầu xã. Minh bước lên bậc xe, lòng mang theo nỗi day dứt dịu nhẹ của người biết rõ mình thuộc về hai thế giới."
        },
        {
          "condition": "co_hai_shop_saved == false",
          "group": null,
          "type": "narration",
          "text": "Đèn pha xe khách từ đỉnh đèo quét sáng rực cả ngã ba. Sau lưng Minh, khoảng sân quán cũ đầu dốc đã tắt đèn từ sớm, còn Khánh và Chú Bảy vẫn tiếp tục những toan tính riêng ngoài đầu xã. Minh bước lên bậc xe, lòng mang theo nỗi day dứt dịu nhẹ của người biết rõ mình thuộc về hai thế giới."
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Cậu không ở lại làm nông dân, nhưng ba tháng mùa đông này đã sửa lại hoàn toàn chiếc la bàn đạo đức từng gãy nát trong cậu. Phố vẫn rộng lớn và khắc nghiệt như cũ — chỉ khác là người quay lại lần này đã biết giới hạn nào không được phép bước qua.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_05": {
      "id": "end_05",
      "title": "Cánh Đồng Nhường Chỗ Cho Bê Tông",
      "group": "ngot_dang",
      "groupLabel": "Ngọt đắng",
      "condition": "coop_rejected_city_offer == true && exposed_land_scam == false && signed_land_broker_deal == false && co_hai_shop_saved == false && mom_loan_paid_clean == true && tai_chinh >= 45",
      "summary": "Chọn im lặng để giữ an toàn và trả hết nợ cho mảnh vườn riêng, nhưng Minh bất lực nhìn tiệm Cô Hai giải tỏa và các hộ lân cận bán đất cho công trường resort.",
      "theme": "Sự an toàn khép kín có thể bảo vệ được một gia đình qua cơn bão, nhưng cái giá của sự im lặng trước bất công là nỗi cô độc ngay trên chính mảnh đất quê hương.",
      "bg": "grocery_porch",
      "mood": "dusk",
      "beats": [
        {
          "type": "narration",
          "text": "Tháng Giêng năm mới đến với Xóm Đồi bằng tiếng máy ủi rì rầm suốt từ sáng sớm tới quá trưa. Trên mảnh nền tiệm tạp hóa đầu dốc của Cô Hai Hạnh ngày xưa giờ chỉ còn lại hàng rào tôn xanh dán đầy chữ quảng cáo \"Đồi Thông Xanh Eco-Resort — Nơi Chạm Vào Thiên Nhiên\". Cô Hai đã dọn về ở nhờ nhà người cháu bên xã bên sau khi buộc phải nhận khoản đền bù bèo bọt vì không có ai đứng ra bảo vệ kịp thời.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh đã giữ được lời hứa với chính gia đình mình: khoản nợ 140 triệu được thanh toán sạch sẽ, 6 sào vườn của Mẹ Lan vẫn giữ nguyên giấy tờ đứng tên mẹ con anh. Mái ngói cũ vừa được lợp lại vài viên mới tinh bằng tiền công làm tự do của Minh. Nhưng mỗi sáng mở cửa gỗ bước ra sân, thứ chào đón anh không còn là mùi khói rơm hay tiếng gà gáy hàng xóm — mà là làn bụi đất đỏ cuộn lên từ trục đường công trường chạy sát bờ rào râm bụt.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "tired",
          "stage": "Quét lớp bụi đỏ phủ dày trên bậc thềm gạch mỗi sáng, thở dài khẽ",
          "text": "Nhà mình giữ được vườn đấy con ạ... mà sao dạo này đi quanh xóm không còn gặp ai quen để xin nắm lá xông nữa...",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Thảo Vy đã nộp đơn xin chuyển công tác sang một huyện miền núi xa hơn sau khi 9 trên 12 hộ Tổ hợp tác kiệt quệ nguồn nước phải bán đất cho liên minh của Chú Bảy và Khánh. Ngày đi, cô chỉ gửi lại cho Minh một tin nhắn ngắn gọn: \"Chúc anh và bác gái bình an sau bức tường nhà mình.\"",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cậu chọn không phản bội gia đình, cũng chẳng bán đứng lương tâm để ăn hoa hồng — cậu chỉ chọn im lặng bảo toàn ốc đảo nhỏ của riêng mình giữa cơn bão. Cuối cùng cậu giữ được cái mái nhà, nhưng đánh mất toàn bộ ngôi làng từng làm cho cái mái nhà ấy đáng sống.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_06": {
      "id": "end_06",
      "title": "Lời Xin Lỗi Chưa Kịp Nói",
      "group": "ngot_dang",
      "groupLabel": "Ngọt đắng",
      "condition": "accepted_city_return == false && vy_reconciled == false && scandal_took_nda == true && exposed_land_scam == true && cong_dong >= 45 && tinh_than >= 35",
      "summary": "Minh lật tẩy được hợp đồng quy hoạch để cứu đất làng nhưng bị lộ quá khứ nhận 60 triệu NDA khi chưa kịp hòa giải với Thảo Vy; anh ở lại quê làm nông lặng lẽ trả món nợ lòng tin.",
      "theme": "Làm đúng một việc lớn không thể tức khắc chuộc lại mọi lời nói dối trước đó; tha thứ cần thời gian dài hơn rất nhiều so với một cuộc họp.",
      "bg": "tea_hill_rain",
      "mood": "mist",
      "beats": [
        {
          "type": "narration",
          "text": "Cuộc họp thôn hồi tháng Chạp rốt cuộc vẫn thắng: bản hợp đồng bóc lột bị dân xóm Đồi đồng loạt bác bỏ nhờ những trang phân tích pháp lý Minh đưa ra. Dự án Đồi Thông Xanh buộc phải rút về làm lại quy trình. Nhưng chiến thắng ấy không mang lại nụ cười trọn vẹn cho Minh.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngay giữa hội trường hôm ấy và suốt những ngày cuối năm, chuyện Minh từng ký NDA nhận 60 triệu tiền bịt miệng từ công ty gian lận ở Sài Gòn đã bị Khánh tung ra sạch sẽ trước khi gã rút chạy khỏi địa phương. Dù bà con vẫn biết ơn Minh đã ngăn vụ cướp đất, ánh mắt của Thảo Vy khi chạm mặt anh ngoài ngõ vẫn lạnh lẽo như mặt đá cầu treo. Giữa hai người chưa từng có một cuộc hòa giải trọn vẹn nào; lời xin lỗi cho cả bảy năm trước lẫn chuyện giấu giếm ở phố mãi mãi kẹt lại ở đầu môi.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "neutral",
          "stage": "Đặt xuống bàn cốc nước lá vối ấm vào buổi chiều mùng 3 Tết vắng vẻ",
          "text": "Chuyện qua rồi thì thôi con ạ. Người ta nói gì mặc người ta, mẹ con mình cứ cắm cúi làm ăn tử tế qua mấy mùa tới rồi làng xóm lại hiểu.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh ở lại Xóm Đồi với chiếc ba lô treo sau cửa, mặc lại bộ đồ lao động bám đầy đất đỏ ra sườn đồi tỉa từng cành bưởi cùng mẹ. Chú Bảy vẫn né mặt mỗi khi đi ngang cổng, Cô Hai lịch sự nhưng giữ một khoảng cách nhất định. Minh sống bình dị, cần mẫn và sòng phẳng hơn trước rất nhiều — nhưng vết sẹo của những tháng ngày giấu giếm sự thật sẽ theo anh suốt nhiều mùa đông nữa.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Công lý đến muộn vẫn giữ được đất cho xóm Đồi khỏi máy xúc, nhưng nó không tự động xóa nhòa được sự thất vọng trong đôi mắt người mình từng trân trọng nhất. Cậu ở lại để trả nốt món nợ lòng tin ấy bằng từng năm tháng câm lặng.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_07": {
      "id": "end_07",
      "title": "Chiếc Vali Giữa Mùa Sương Muối",
      "group": "bi_kich",
      "groupLabel": "Bi kịch / Đen tối",
      "condition": "signed_land_broker_deal == true && khanh_bridge_burned == false && tai_chinh >= 75 && cong_dong <= 25 && tinh_than <= 35",
      "summary": "Nhận hoa hồng môi giới đất xóa sạch nợ nhưng đổi bằng tiệm Cô Hai bị san phẳng và ánh mắt lạnh lẽo của Mẹ Lan; Minh theo Khánh rời xóm Đồi khi nhận ra mình đã tha hóa hoàn toàn.",
      "theme": "Sự tha hóa không bắt đầu bằng tiếng gào thét, mà bằng cái gật đầu \"chỉ lần này thôi cho xong chuyện\" — cho đến khi ta bán rẻ quê hương để mua lại chính chiếc lồng son từng giam cầm mình.",
      "bg": "misty_road",
      "mood": "frost_night",
      "beats": [
        {
          "type": "narration",
          "text": "Chiều 29 Tết, chiếc SUV đen bóng của Khánh dừng lại ở ngã ba đầu xóm đón Minh. Đằng sau cốp xe là chiếc vali kéo màu xám sang trọng vừa mua ngoài thị trấn và bộ vest tối màu phẳng phiu. Trong tài khoản ngân hàng của Minh lúc này vừa nhận đủ đợt chuyển khoản cuối cùng 150 triệu hoa hồng cộng tiền chuyển nhượng hai sào vườn mặt dốc. Mọi giấy nợ cũ của gia đình đã được thanh lý sạch sẽ chỉ bằng vài cú chạm màn hình.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Thế nhưng khi Minh quay đầu nhìn lại con dốc đất đỏ lần cuối trước lúc lên xe, không có ai bước ra tiễn anh. Đầu dốc nơi từng là tiệm tạp hóa ấm đèn của Cô Hai Hạnh giờ chỉ là đống gạch ngói đổ nát và hàng tôn rào công trường lạnh ngắt. Thảo Vy đã chặn số điện thoại của anh từ đêm trước cuộc họp thôn. Còn ở cuối ngõ, bóng Mẹ Lan chỉ đứng lặng lẽ sau khe cửa sổ gỗ khép hờ — trên tay bà cầm xấp tiền thừa Minh đặt trên bàn thờ mà không chạm tới một đồng, ánh mắt trống rỗng như nhìn một người lạ vừa mua đứt ký ức của gia đình mình.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "warm",
          "stage": "Đập nhẹ vô-lăng, bật nhạc điện tử sôi động khi xe lăn bánh ra đường lớn",
          "text": "Đừng nhìn gương nữa ông bạn! Qua Tết lên Sài Gòn, tao với mày đánh một dự án mới hoành tráng gấp ba lần cái xóm này. Tiền trả hết nợ cho bác gái rồi, thế là có hiếu nhất quả đất rồi còn gì!",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh quay lên nhìn thẳng về phía trước. Qua tấm gương chiếu hậu tối màu, anh bỗng giật mình lạnh sống lưng khi thấy nụ cười nhếch mép xã giao trên khuôn mặt chính mình — giống hệt nụ cười của gã sếp tổng từng đẩy anh xuống bùn ba tháng trước.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Chúc mừng nhé, tài khoản sung túc rồi đấy. Cậu tưởng mình bỏ phố về quê để giải thoát, hóa ra cậu chỉ mang đúng thứ virus đầu cơ độc hại nhất của thành phố về thiêu rụi nơi duy nhất từng gọi cậu bằng cái tên thật thuở nhỏ.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_08": {
      "id": "end_08",
      "title": "Cơn Gió Lạnh Dưới Hiên Nhà Khóa Trái",
      "group": "bi_kich",
      "groupLabel": "Bi kịch / Đen tối",
      "condition": "mom_hospital_neglected == true && mom_loan_paid_clean == false && past_truth_confessed_mom == false && gia_dinh <= 25 && tai_chinh <= 30",
      "summary": "Sự im lặng sĩ diện và kiệt quệ tài chính khiến Mẹ Lan ngã bệnh nhập viện đúng lúc chủ nợ dán giấy siết vườn đêm giáp Tết, đẩy Minh vào ngõ cụt cả phố lẫn quê.",
      "theme": "Thứ giết chết sự gắn kết gia đình không phải cái nghèo, mà là sự im lặng sĩ diện khiến những người thương nhau nhất trở thành người xa lạ trước giờ phút sinh tử.",
      "bg": "country_kitchen",
      "mood": "hospital",
      "beats": [
        {
          "type": "narration",
          "text": "Đêm 29 Tết, hành lang khoa Hồi sức Bệnh viện đa khoa tỉnh sáng trắng một màu đèn tuýp lạnh buốt, nồng nặc mùi cồn sát trùng và thuốc kháng sinh. Minh ngồi gục đầu trên hàng ghế inox, chiếc áo khoác gió mỏng sờn rách hai bên tay không ngăn nổi cơn run từ bên trong xương tủy.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ba ngày trước, cùng lúc Mẹ Lan quỵ xuống giữa đồi chè trong cơn rét sương muối vì suốt nhiều tuần giấu bệnh cố gồng thay phần con trai, tay đại diện tín dụng đi cùng Chú Bảy đã dán thông báo cưỡng chế thu hồi tài sản ngay trên cánh cổng sắt nhà bà Lan vì không xoay kịp kỳ đáo hạn nợ. Trong tài khoản Minh lúc này chỉ còn lác đác vài trăm nghìn đồng không đủ thanh toán trọn viện phí chuyển tuyến.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Qua ô cửa kính hẹp, y tá kéo tấm rèm xanh lại sau giờ thăm ngắn ngủi. Lúc nhìn vào gương mặt hốc hác trắng bệch của mẹ dưới máy thở, Minh sực nhớ đến mâm cơm gà luộc ngày đầu tiên về quê — và hàng loạt lần anh né tránh, cáu gắt hoặc dối mẹ rằng \"mọi thứ con vẫn ổn lắm\".",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "hurt",
          "stage": "Nắm chặt lấy cạnh ghế inox lạnh ngắt đến trắng các đốt ngón tay, khẽ gọi qua lớp kính dày câm lặng",
          "text": "Mẹ ơi... Giá như ngay ngày đầu tiên con dám nói thật với mẹ là con thất bại rồi...",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Không có Thảo Vy bên cạnh — cô đã kiệt sức rời trạm xã sau khi vụ sương muối quét sạch mùa vụ; Khánh không còn bắt máy khi thấy tên Minh hiện trên màn hình. Ngoài kia pháo hoa đêm trừ tịch sắp nổ vang rền khắp thị xã, còn Minh ngồi kẹt lại giữa hai thế giới: thành phố không còn chỗ dung thân, và mái nhà quê cũng sắp bị khóa trái vĩnh viễn dưới tên một chủ nợ khác.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Tất cả bắt đầu từ cái ngày cậu chọn giữ chiếc mặt nạ thành đạt giả tạo để \"mẹ khỏi lo\". Lòng tự trọng độc hại khiến hai mẹ con đóng chặt cửa với nhau ngay dưới một mái nhà — cho tới khi tai họa tự đạp tung cánh cửa ấy ra lúc không còn gì cứu vãn được nữa.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_09": {
      "id": "end_09",
      "title": "Căn Phòng Đóng Cửa Sau Hàng Chè",
      "group": "bi_kich",
      "groupLabel": "Bi kịch / Đen tối",
      "condition": "rural_escapism_loop == true && coop_digital_built == false && accepted_city_return == false && doc_lap <= 25 && tinh_than <= 25",
      "summary": "Minh chìm vào vòng xoáy trốn tránh trong căn phòng cũ đóng kín cửa chớp, không dám đối diện cả người làng lẫn tương lai trong khi mùa xuân trôi qua ngoài bức tường ẩm.",
      "theme": "Trốn chạy khỏi áp lực mà không chịu đứng dậy cầm lấy trách nhiệm đời mình thì dù là căn hộ phố hay căn phòng quê cũng đều hóa thành một nhà tù câm lặng.",
      "bg": "country_kitchen",
      "mood": "night_hearth",
      "beats": [
        {
          "type": "narration",
          "text": "Chiều mùng 2 Tết, cửa chớp gỗ căn phòng ngủ cũ của Minh vẫn đóng im ỉm như suốt hai tháng qua. Trên chiếc bàn học bám đầy bụi, laptop tắt ngấm hết sạch pin từ tuần trước; màn hình điện thoại vỡ nhẹ một góc vẫn sáng trắng thứ ánh sáng xanh vô hồn phản chiếu lên đôi mắt trũng sâu của người đàn ông 28 tuổi không phân biệt nổi ngày và đêm.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Minh đã không ký bán đất cho Khánh, cũng chẳng đủ can đảm bước chân ra Hợp tác xã giúp Thảo Vy hay đứng trước cuộc họp thôn chất vấn Chú Bảy. Mỗi khi có tiếng xe máy hay tiếng bước chân ngoài cổng, tim anh lại đập loạn lên vì sợ ai đó hỏi: \"Dạo này đang làm gì rồi?\". Ngoài cửa phòng, Mẹ Lan vẫn lẳng lặng đặt khay cơm với đĩa bánh chưng rán vào đúng 12 giờ trưa rồi bước đi thật khẽ như sợ làm phiền một vị khách trọ lâu năm khó tính.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngoài rặng râm bụt, trận sương muối cuối năm đã táp đen phần lớn luống chè không người chăm bẵm, còn tiếng xe ủi từ các lô đất dự án xung quanh rì rầm bò dần sát hàng rào nhà anh. Cô Hai buồn bã khép sạp, còn Cún Mực không bao giờ quay lại mảnh sân đầy hơi người u uất này nữa.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "tired",
          "stage": "Kéo chiếc chăn bông cũ trùm kín qua vai trong căn phòng ẩm mùi vôi vữa, mắt mở trừng trừng nhìn khe sáng hẹp lọt qua cửa gỗ",
          "text": "Đợi hết tháng Giêng ấm lên rồi mình tính... Chỉ cần ngủ thêm một giấc nữa thôi...",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Hoài Nghi Đô Thị",
          "text": "Cậu xách ba lô đi năm tiếng xe khách rời khỏi Sài Gòn, nhưng thực chất cậu chưa từng bước chân xuống khỏi con dốc thất bại ấy lấy một bước. Đổi địa chỉ nhà không tự động cứu được một tâm hồn vẫn khăng khăng từ chối đối diện với chính mình.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_10": {
      "id": "end_10",
      "title": "Di Nguyện Của Cha & Con Đường Đất Đỏ",
      "group": "bi_mat",
      "groupLabel": "Bí mật — Legacy & Justice",
      "condition": "father_journal_read == true && scandal_whistleblew == true && exposed_land_scam == true && co_hai_shop_saved == true && cong_dong >= 70 && doc_lap >= 70 && tinh_than >= 55",
      "summary": "Từ sổ tay cha để lại tại tiệm Cô Hai và hồ sơ tố giác từ Chương 1, Minh phanh phui trọn đường dây tài chính bẩn sau dự án đầu cơ, trả lại công bằng cho cái chết của cha mười năm trước.",
      "theme": "Khi đủ can đảm nhìn thẳng vào vết thương của quá khứ thay vì chạy trốn, di sản đau thương của thế hệ trước sẽ hóa thành ngọn đuốc dẫn đường cho công lý và phẩm giá.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "beats": [
        {
          "type": "narration",
          "text": "Chiều 30 Tết, làn khói nhang trầm bay thẳng tắp trước bàn thờ gỗ mít cũ. Minh đứng rất lâu trước tấm di ảnh đen trắng của người cha đã khuất mười năm trước, đặt ngay ngắn bên dưới bát hương cuốn sổ tay bìa da sờn gáy do Cô Hai Hạnh cất giữ trọn một thập kỷ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Những mảnh ghép rời rạc từ ngày đầu tiên Minh đặt chân về ngã ba Xóm Đồi cuối cùng đã khớp lại thành một bức tranh hoàn chỉnh. Trong sổ tay của cha không chỉ ghi công thức giữ rễ trà tuyết vượt qua rét 2 độ C đêm sương muối vừa qua — ở trang cuối cùng còn ghi tên một công ty tài chính trung gian từng ép giá cướp trắng mùa vụ khiến cha anh kiệt sức năm 2015. Khi Minh đem hồ sơ kỹ thuật anh từng dũng cảm tố giác ở Chương 1 ghép với chứng thư đất đai của xóm Đồi tại cuộc thanh tra tuần trước, cả đường dây rửa tiền bất động sản nối giữa sếp cũ Sài Gòn và quỹ đầu cơ của Khánh lập tức bị phong tỏa điều tra toàn diện.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Chú Bảy cúi đầu ký biên bản bàn giao lại toàn bộ sổ sách đất đai cho hội đồng thôn trước sự giám sát của bà con. Khánh bị triệu tập điều tra ngay trước thềm năm mới. Ngoài đầu dốc, tiệm tạp hóa của Cô Hai treo đèn lồng đỏ rực rỡ, bà con tụ tập chật sân đóng trà sạch và bưởi Tết không còn bóng dáng bất cứ tên cò đất nào bén mảng. Mẹ Lan đứng cạnh Minh trước bàn thờ chồng, đôi mắt nhòa lệ nhưng rạng rỡ kiêu hãnh; còn Thảo Vy khẽ mỉm cười đứng chờ ngoài hiên nắng.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "minh",
          "expression": "determined",
          "stage": "Cắm nén nhang cuối cùng xuống bát hương đồng, giọng trầm ấm rõ ràng",
          "text": "Con đọc hết sổ của bố rồi, bố ạ. Cuộc chiến năm xưa bố đánh dang dở... con với cả xóm Đồi vừa giữ lại trọn vẹn rồi.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Mười năm cậu chạy trốn khỏi mảnh đất này vì tưởng bố thua cuộc trước cái nghèo. Đến hôm nay cậu mới nhận ra: thứ giết bố năm ấy không phải đất nghèo, mà là sự im lặng trước cái xấu — và chính nhờ không cúi đầu trước 60 triệu tiền bẩn từ ngày đầu tiên, cậu mới giữ đủ tay sạch để viết tiếp trang cuối cho bố mình.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_11": {
      "id": "end_11",
      "title": "Căn Bếp Sáng Đèn Trước Giao Thừa",
      "group": "bi_mat",
      "groupLabel": "Bí mật — Absolute Redemption",
      "condition": "scandal_took_nda == true && cun_muc_adopted == true && father_journal_read == true && past_truth_confessed_mom == true && vy_reconciled == true && frost_harvest_survived == true && tinh_than >= 75 && gia_dinh >= 75",
      "summary": "Từng mắc sai lầm nhận tiền NDA ở Chương 1 nhưng nhờ tình thân Mẹ Lan, Thảo Vy và Cún Mực, Minh dũng cảm tự thú nộp trả 60 triệu vào quỹ làng, đón Giao thừa ấm áp giữa căn bếp đỏ lửa.",
      "theme": "Quá khứ sai lầm không kết án cả tương lai; lòng dũng cảm vĩ đại nhất của con người là dám tự thú, trả giá sòng phẳng và bắt đầu lại bằng đôi tay thật thà.",
      "bg": "country_kitchen",
      "mood": "warm_hearth",
      "beats": [
        {
          "type": "narration",
          "text": "Đêm 30 Tết lạnh ngọt nhưng gian bếp nhà bà Lan đỏ rực ánh lửa củi nhãn, sáng bừng lên như một ngọn hải đăng nhỏ giữa màn sương vùng đồi. Trên bàn ăn cũ đặt nồi bánh chưng xanh vừa vớt, đĩa thịt đông trong vắt và cành đào rừng hé nụ hồng tươi.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Con đường Minh đi tới đêm Giao thừa này không phải con đường của một anh hùng không tì vết. Ngày đầu tiên rời Sài Gòn, vì quá sợ hãi và yếu lòng, anh đã bấm nút ký nhận 60 triệu tiền bịt miệng từ công ty cũ. Nhưng rồi từng buổi chiều ngồi lặng yên nghe chuyện cha nơi hiên tiệm Cô Hai, từng đêm thú thật nước mắt với Mẹ Lan, sự nghiêm khắc nhưng bao dung của Thảo Vy, và sự tin tưởng vô điều kiện của con Cún Mực sau mỗi buổi sáng sương tan đã kéo anh quay đầu.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ở Chương 5, Minh tự đứng ra thú nhận công khai toàn bộ chuyện NDA trước mặt dân xóm Đồi, chuyển trả sạch 60 triệu vào quỹ chung bảo vệ sạp Cô Hai và chấp nhận lá đơn khởi kiện vi phạm hợp đồng bảo mật đang chờ từ công ty cũ sau Tết. Dù ngày mùng 10 tới anh sẽ phải đối mặt với rắc rối pháp lý và Khánh đã cắt đứt mọi ân tình, chưa bao giờ căn bếp này lại ấm áp và bình yên đến thế.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "me_lan",
          "expression": "warm",
          "stage": "Gắp miếng thịt kho tàu béo ngậy đặt vào bát Minh, giọng rưng rưng",
          "text": "Ăn đi con. Sau Tết ra tòa hay giải trình gì mẹ đi cùng con. Nhà mình còn mảnh vườn, còn bà con — không có gì phải cúi mặt nữa cả.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "thao_vy",
          "expression": "warm",
          "stage": "Ngồi đối diện rót trà nóng từ ấm đất, ánh mắt lấp lánh dưới ánh lửa",
          "text": "Sai mà dám tự tay mở bung ra rửa sạch như anh, cả cái xóm này hiếm lắm đấy Minh ạ.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Ngay sát bếp tro ấm, Cún Mực cuộn tròn thành một cục bông đen mượt, thỉnh thoảng khẽ đập đuôi lên nền gạch tàu khi pháo hoa Giao thừa ngoài huyện bắt đầu vang lên vọng qua triền đồi.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Ký Ức Hiên Nhà",
          "text": "Trong sạch ngay từ đầu là điều may mắn. Nhưng vấp ngã xuống bùn ở tuổi hai mươi tám rồi tự tay cởi bỏ chiếc áo choàng dối trá để làm lại từ đầu giữa ánh nhìn của những người thương yêu mình nhất — đó mới là tự do thật sự không một bản hợp đồng NDA nào mua nổi.",
          "condition": null,
          "group": null
        }
      ]
    },
    "end_12": {
      "id": "end_12",
      "title": "Giao Điểm Đồi Sương",
      "group": "bi_mat",
      "groupLabel": "Bí mật — Pragmatic Synthesis",
      "condition": "coop_digital_built == true && took_khanh_freelance_gig == true && khanh_bridge_burned == false && exposed_land_scam == false && chu_bay_hostile == false && frost_harvest_survived == true && tai_chinh >= 65 && cong_dong >= 60 && doc_lap >= 65",
      "summary": "Giữ vững đường đàm phán không đốt cầu, Minh buộc Khánh và Chú Bảy chuyển dự án phân lô thành Nông trại Du lịch Cộng đồng — dân giữ trọn sổ đỏ và tiệm Cô Hai, doanh nghiệp có đầu tư thật.",
      "theme": "Sức mạnh trưởng thành không nằm ở việc tiêu diệt mọi đối thủ, mà ở trí tuệ biến xung đột lợi ích thành một giao điểm công bằng cho tất cả cùng tồn tại.",
      "bg": "grocery_porch",
      "mood": "golden_dawn",
      "beats": [
        {
          "type": "narration",
          "text": "Chiều 29 Tết, một cảnh tượng lạ lùng hiếm ai từng hình dung nổi diễn ra ngay tại khoảng sân lát gạch đỏ trước tiệm Cô Hai Hạnh. Ngồi chung quanh chiếc bàn gỗ dài dưới tán đào phai là đủ mặt các thế lực từng đối đầu gay gắt suốt mùa đông: Minh, Thảo Vy, Cô Hai, Chú Bảy và Khánh.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Đó là thành quả của một màn đi trên dây cân não kéo dài suốt ba tháng. Minh không đập bàn cắt đứt mù quáng, cũng không bán rẻ sổ đỏ chạy theo tiền bẩn: tận dụng kênh kỹ thuật từ hợp đồng ban đầu với Khánh, lòng tin vững chắc với bà con sau đêm cứu sương muối và hệ thống đặt hàng QR sẵn có, anh buộc Khánh và nhóm đầu cơ phải chuyển toàn bộ đề án \"Đồi Thông Xanh Resort\" sang mô hình Hợp tác xã Nông trại Du lịch Trải nghiệm Cộng đồng. Dân làng giữ nguyên 100% quyền sở hữu sổ đỏ vườn chè, vườn bưởi và tiệm đầu dốc; phía doanh nghiệp đầu tư hạ tầng đường đi và đón khách thành phố theo hợp đồng chia sẻ doanh thu minh bạch.",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "chu_bay",
          "expression": "warm",
          "stage": "Nâng chén rượu tất niên với vẻ nhẹ nhõm rõ rệt vì giữ được cả thể diện trưởng thôn lẫn lợi ích bền vững cho xóm",
          "text": "Tao sống năm mươi lăm tuổi mới thấy có thằng vừa cãi được người phố vừa giữ được hòa khí trong xóm như mày đấy Minh ạ!",
          "condition": null,
          "group": null
        },
        {
          "type": "dialogue",
          "speaker": "khanh_pho",
          "expression": "neutral",
          "stage": "Tháo chiếc cà vạt gượng gạo cất vào túi áo khoác, cười nửa miệng nhìn Minh",
          "text": "Mày thắng rồi đấy, cựu Tech Lead. Doanh thu quý một thấp hơn phân lô, nhưng ít ra tối nay tao ngủ không phải giật mình vì tin nhắn thanh tra. Mẹ mày ngoài kia cũng tự hào lắm.",
          "condition": null,
          "group": null
        },
        {
          "type": "narration",
          "text": "Phía hiên nhà cuối ngõ, Mẹ Lan thắp nén nhang tất niên trong bình an trọn vẹn khi sổ nợ đã sạch và vườn cây vẫn xanh rì; Thảo Vy khẽ cụng ly trà gừng với Minh, ghi nhận bản lĩnh hiếm có của người biết dung hòa lý tưởng và thực tế đời sống.",
          "condition": null,
          "group": null
        },
        {
          "type": "inner_voice",
          "voice": "Lý Trí Sản Phẩm",
          "text": "Thế giới ngoài đời thực hiếm khi chỉ có hai màu trắng tinh và đen kịt. Giữ vững lằn ranh đạo đức không thể bán — đất của dân và sự trung thực của sản phẩm — trong khi vẫn mở được một lối sống chung cho những con người đầy khuyết tật xung quanh: đó mới là bài toán khó nhất mà một người trưởng thành giải trọn vẹn.",
          "condition": null,
          "group": null
        }
      ]
    }
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
