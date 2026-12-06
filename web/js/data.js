/* ==========================================================================
   VIETINBANK BEI STUDIO — COMPLETE AUTHORITATIVE DATA LAYER
   Sources:
   - Sổ tay Khung Năng lực Cốt lõi và Lãnh đạo VietinBank (10/2025)
   - Sổ tay Nhân sự VietinBank (07/2026)
   - Sổ tay Văn hóa Doanh nghiệp VietinBank (05/2024)
   - quy trình.md & content.md
   ========================================================================== */

window.VTB_DATA = {
  promotionLadder: [
    { currentTitle: 'Nhân viên', targetTitle: 'Phó phòng', levelCode: 'NV', label: 'Phó phòng (Hiện tại: Nhân viên → +1 bậc)' },
    { currentTitle: 'Phó phòng', targetTitle: 'Trưởng phòng', levelCode: 'QL', label: 'Trưởng phòng (Hiện tại: Phó phòng → +1 bậc)' },
    { currentTitle: 'Trưởng phòng', targetTitle: 'Phó Giám đốc', levelCode: 'QL', label: 'Phó Giám đốc (Hiện tại: Trưởng phòng → +1 bậc)' },
    { currentTitle: 'Phó Giám đốc', targetTitle: 'Giám đốc', levelCode: 'LDCT', label: 'Giám đốc (Hiện tại: Phó Giám đốc → +1 bậc)' }
  ],

  kpiRatings: [
    { code: 'A++', label: 'A++ — Hoàn thành xuất sắc vượt trội' },
    { code: 'A+', label: 'A+ — Hoàn thành xuất sắc' },
    { code: 'A', label: 'A — Hoàn thành tốt' },
    { code: 'B', label: 'B — Hoàn thành' },
    { code: 'C', label: 'C — Chưa hoàn thành' }
  ],

  sampleAudioTranscripts: {
    NV: `[05:12 - Tầm nhìn chiến lược] Năm qua phòng nhận chỉ tiêu huy động tăng 20%. Tôi trực tiếp phân loại 85 khách hàng ưu tiên thành 3 nhóm theo chu kỳ dòng tiền, lập kế hoạch tiếp cận từng tuần và chủ động điều chỉnh kịch bản khi lãi suất biến động. Kết quả tôi đạt 124% chỉ tiêu cá nhân và rút ra bài học cần dự báo trước 45 ngày.\n[16:05 - Phát triển đội ngũ] Khi phòng tiếp nhận 2 chuyên viên mới gặp lỗi hồ sơ tới 30%, tôi trực tiếp hướng dẫn từng bước quy trình thẩm định thay vì làm hộ, góp ý thẳng thắn tích cực cuối mỗi ngày. Sau 6 tuần, cả 2 bạn tự xử lý độc lập và tỷ lệ lỗi giảm xuống dưới 5%.\n[26:40 - Đổi mới sáng tạo] Nhận thấy khâu đối chiếu chứng từ mất 45 phút/hồ sơ, tôi chủ động đề xuất mẫu checklist tự động trên Excel và thuyết phục Trưởng phòng thử nghiệm. Giải pháp giúp tiết kiệm 35% thời gian xử lý toàn phòng.\n[36:20 - Cân bằng rủi ro và phát triển] Cuối quý II có khách hàng lớn yêu cầu giải ngân gấp nhưng thiếu chứng từ chứng minh mục đích sử dụng vốn. Tôi kiên quyết tuân thủ quy định không làm tắt, đồng thời trực tiếp hỗ trợ khách hàng hoàn thiện hồ sơ hợp lệ trong 24 giờ nên vẫn giải ngân an toàn 100% và chia sẻ cảnh báo lại cho đồng nghiệp.\n[46:10 - Chuyển đổi số] Tôi tự học Power BI và công cụ AI nội bộ bảo mật để phân tích danh mục khách hàng ngủ đông, tuyệt đối không đưa thông tin khách hàng ra ngoài, giúp kích hoạt lại 42 tài khoản iPay và hướng dẫn lại cho 4 đồng nghiệp trong phòng.`,
    QL: `[05:30 - Tầm nhìn chiến lược] Đầu năm 2026, Ban Giám đốc giao phòng KHDN tăng trưởng dư nợ 18%. Tôi trực tiếp phân tích dữ liệu ngành địa bàn, chuyển hóa thành kế hoạch hành động cho 12 cán bộ, truyền thông rõ mục tiêu chiến lược và theo dõi pipeline hàng tuần. Khi thị trường biến động quý III, tôi điều chỉnh cơ cấu sang nhóm doanh nghiệp FDI, đạt 115% kế hoạch năm.\n[15:45 - Phát triển đội ngũ] Tôi nhận diện 3 cán bộ có khoảng trống kỹ năng thẩm định và 2 cán bộ tiềm năng. Tôi thiết kế lộ trình coaching 1-1 trong 4 tháng, đề xuất cấp trên cho 2 bạn tham gia Next Gen và ghi nhận thành tích minh bạch. Kết quả tỷ lệ hồ sơ trả lại giảm từ 32% xuống 6%, 2 nhân sự đạt xếp loại A+.\n[26:10 - Đổi mới sáng tạo] Tôi tổ chức họp phản biện không phán xét để tìm điểm nghẽn giải ngân 4,5 ngày. Tôi bảo trợ sáng kiến bộ chứng từ số chia sẻ trước với kế toán doanh nghiệp của nhân viên đề xuất, giúp rút ngắn thời gian giải ngân 30% và nâng điểm hài lòng khách hàng lên 4,8/5.\n[35:50 - Cân bằng rủi ro và phát triển] Trước một thương vụ tín dụng 50 tỷ hấp dẫn nhưng có rủi ro tài sản bảo đảm, tôi khảo sát 3 phương án, lập kế hoạch phòng ngừa rủi ro và thiết lập chốt kiểm soát giải ngân từng đợt theo tiến độ pháp lý. Giao dịch tăng trưởng an toàn 100%, nợ nhóm 2 bằng 0% và tôi đào tạo lại case này cho cả phòng.\n[46:00 - Chuyển đổi số] Tôi dẫn dắt toàn phòng chuyển từ báo cáo Excel thủ công sang dashboard dữ liệu đa chiều, đào tạo 3 cán bộ lớn tuổi sử dụng thành thạo và áp dụng chặt quy tắc bảo mật thông tin số. Thời gian tổng hợp báo cáo giảm 75% và phát hiện sớm 5 khoản vay cần cơ cấu.`,
    LDCT: `[05:15 - Tầm nhìn chiến lược] Trước xu hướng cạnh tranh CASA và thanh toán số, tôi trực tiếp phân tích dữ liệu thị trường địa bàn, xây dựng kế hoạch trung hạn 3 năm cho Chi nhánh, tái phân bổ nguồn lực giữa 6 phòng nghiệp vụ và truyền thông nhất quán tới toàn thể cán bộ. Kết quả CASA tăng 26%, thu phí tăng 34%, đưa Chi nhánh vào Top 8 toàn hệ thống.\n[16:00 - Phát triển đội ngũ] Tôi triển khai hệ thống đánh giá tiềm năng minh bạch toàn Chi nhánh, kết hợp luân chuyển nghiệp vụ và trao quyền phê duyệt sơ bộ trong hạn mức gắn với checkpoint kiểm soát rủi ro hàng tháng. Trong 2 năm, 5 cán bộ vào diện quy hoạch Next Gen và 3 cán bộ được bổ nhiệm Trưởng/Phó phòng đạt A+.\n[25:55 - Đổi mới sáng tạo] Tôi thẩm định tác động và trực tiếp bảo trợ sáng kiến Tổ tư vấn số lưu động eFAST cho SME, ban hành cơ chế khen thưởng minh bạch và bảo vệ người phản biện tại đơn vị. Tỷ lệ kích hoạt eFAST tăng từ 48% lên 86% sau 6 tháng và được Trụ sở chính nhân rộng toàn Ngân hàng.\n[36:10 - Cân bằng rủi ro và phát triển] Khi tiên phong mở rộng tín dụng xanh ở lĩnh vực mới, tôi xác định ngưỡng khẩu vị rủi ro rõ ràng, lập tổ thẩm định chéo liên phòng và hệ thống cảnh báo sớm EWS. Dư nợ xanh tăng 42% trong khi nợ xấu giữ dưới 0,55%, tôi trực tiếp truyền thông văn hóa quản trị rủi ro hàng quý.\n[46:25 - Chuyển đổi số] Tôi chuyển hóa chương trình chuyển đổi số VietinBank thành kế hoạch Sprint Agile 2 tuần tại đơn vị, yêu cầu mọi quyết định phân bổ hạn mức đều dựa trên dữ liệu đa chiều có hệ thống và đảm bảo hàng rào bảo mật an toàn thông tin. Tốc độ phục vụ khách hàng tăng 30%, chỉ số NPS đạt 92%.`
  },

  positions: {
    NV: {
      code: 'NV',
      badge: 'CẤP IV–V · NEXT GEN / TIỀM NĂNG',
      title: 'Vị trí Nhân viên / Chuyên viên',
      shortTitle: 'Nhân viên (Tiềm năng)',
      ladder: 'Nhân viên → Phó phòng',
      targetRoles: ['Phó phòng (Hiện tại: Nhân viên → +1 bậc)'],
      audience: 'Cán bộ nghiệp vụ, chuyên viên có tiềm năng quy hoạch/bổ nhiệm lên Phó phòng và tương đương.',
      scope: 'Công việc cá nhân, phối hợp nhóm nhỏ, sáng kiến tác nghiệp và chủ động ứng dụng công nghệ.',
      handbookNote: 'Chuẩn Sổ tay Khung Năng lực VietinBank (Trang 7): Ở vị trí Cán bộ hiện tại, tiêu chuẩn bắt buộc là 5 Năng lực Cốt lõi. Khi chọn phỏng vấn trong phạm vi 5 Năng lực Lãnh đạo, hệ thống tự động hiệu chỉnh độ sâu câu hỏi và thang điểm sang mức độ tiềm năng tiền quản lý (Pre-Management) để đánh giá chính xác tố chất kế cận.',
      benchmark: { 'LD-01': 2.5, 'LD-02': 2.5, 'LD-03': 2.5, 'LD-04': 3.0, 'LD-05': 2.5 },
      readyNowAvg: 3.0,
      readySoonAvg: 2.5
    },
    QL: {
      code: 'QL',
      badge: 'CẤP III · QUẢN LÝ NGHIỆP VỤ',
      title: 'Vị trí Quản lý (Phó phòng / Trưởng phòng)',
      shortTitle: 'Quản lý (Cấp III)',
      ladder: 'Phó phòng → Trưởng phòng · Trưởng phòng → Phó Giám đốc',
      targetRoles: [
        'Trưởng phòng (Hiện tại: Phó phòng → +1 bậc)',
        'Phó Giám đốc (Hiện tại: Trưởng phòng → +1 bậc)'
      ],
      audience: 'Phó phòng dự tuyển/quy hoạch Trưởng phòng; Trưởng phòng dự tuyển/quy hoạch Phó Giám đốc Chi nhánh, Trung tâm, ĐVSN hoặc Khối.',
      scope: 'Chuyển hóa mục tiêu thành kế hoạch phòng/nhóm, kèm cặp trực tiếp, thúc đẩy sáng kiến, phòng ngừa rủi ro và dẫn dắt ứng dụng số trong phòng.',
      handbookNote: 'Áp dụng trọn vẹn 5 Năng lực Lãnh đạo cấp Quản lý (25 hành vi chuẩn phạm vi Phòng/nhóm) kết hợp kiểm soát Cờ đỏ Rủi ro và Văn hóa VietinBank.',
      benchmark: { 'LD-01': 3.0, 'LD-02': 3.0, 'LD-03': 3.0, 'LD-04': 3.0, 'LD-05': 3.0 },
      readyNowAvg: 3.0,
      readySoonAvg: 2.7
    },
    LDCT: {
      code: 'LDCT',
      badge: 'CẤP II · LÃNH ĐẠO CẤP TRUNG · TOP 500',
      title: 'Vị trí Lãnh đạo cấp trung (Phó Giám đốc)',
      shortTitle: 'Lãnh đạo cấp trung (Cấp II)',
      ladder: 'Phó Giám đốc → Giám đốc',
      targetRoles: ['Giám đốc (Hiện tại: Phó Giám đốc → +1 bậc)'],
      audience: 'Phó Giám đốc Chi nhánh, Trung tâm, ĐVSN và tương đương dự tuyển/quy hoạch lên vị trí Giám đốc.',
      scope: 'Hoạch định ngắn–trung–dài hạn, tối ưu nguồn lực đa phòng, trao quyền gắn kiểm soát rủi ro trong ngưỡng cho phép, bảo trợ đổi mới, điều hành bằng dữ liệu và Agile.',
      handbookNote: 'Áp dụng trọn vẹn 5 Năng lực Lãnh đạo cấp Lãnh đạo cấp trung (25 hành vi chuẩn phạm vi Đơn vị & Ngân hàng), yêu cầu chứng minh tầm ảnh hưởng hệ thống và bản lĩnh cân bằng rủi ro.',
      benchmark: { 'LD-01': 3.5, 'LD-02': 3.5, 'LD-03': 3.5, 'LD-04': 3.5, 'LD-05': 3.5 },
      readyNowAvg: 3.5,
      readySoonAvg: 3.0
    }
  },

  barsLegend: [
    { score: 1, label: 'Không thể hiện hành vi', tag: 'Không đạt / Cờ đỏ' },
    { score: 2, label: 'Có thể hiện nhưng chưa rõ', tag: 'Dưới chuẩn vị trí' },
    { score: 3, label: 'Thể hiện trọn vẹn hành vi, mang lại kết quả', tag: 'Đạt chuẩn vị trí' },
    { score: 4, label: 'Thể hiện trọn vẹn hành vi, mang lại kết quả vượt trội cho đơn vị', tag: 'Vượt chuẩn' },
    { score: 5, label: 'Kết quả vượt trội cho đơn vị, tiên phong, lan tỏa cho Ngân hàng', tag: 'Hình mẫu Top 500' }
  ],

  leadershipCompetencies: [
    {
      code: 'LD-01',
      order: 1,
      name: 'Tầm nhìn chiến lược',
      shortName: 'Tầm nhìn',
      timeSlot: '05:00 – 15:00',
      minutes: 10,
      isRiskCritical: false,
      definition: 'Định hướng chiến lược phát triển cho ngân hàng bằng cách dự đoán các xu hướng tương lai và tập trung nỗ lực vào thực hiện triển khai nhằm thay đổi thực trạng ngân hàng theo hướng hiệu quả và bền vững.',
      pillars: ['Phân tích bối cảnh', 'Xây dựng kế hoạch', 'Truyền thông định hướng', 'Giám sát', 'Điều chỉnh, thích ứng'],
      behaviors: {
        NV: [
          'Hiểu rõ mục tiêu của phòng/đơn vị và mối liên hệ với công việc cá nhân.',
          'Chủ động lập kế hoạch công việc trung hạn, sắp xếp ưu tiên và nguồn lực cá nhân hợp lý.',
          'Phối hợp nhịp nhàng với đồng nghiệp để cùng bám sát mục tiêu chung.',
          'Chủ động theo dõi tiến độ, tự phát hiện sớm các vướng mắc trong phần việc phụ trách.',
          'Linh hoạt điều chỉnh cách làm khi bối cảnh thay đổi và báo cáo, đề xuất kịp thời lên cấp trên.'
        ],
        QL: [
          'Hiểu được định hướng chiến lược của Ngân hàng và đơn vị, phân tích được bối cảnh hoạt động của phòng/nhóm.',
          'Đề xuất mục tiêu, kế hoạch, chương trình hành động, xác định được nguồn lực cần thiết của phòng/nhóm phụ trách.',
          'Truyền thông về bối cảnh, định hướng, mục tiêu của Ngân hàng, đơn vị; chuyển hóa thành công việc cụ thể, phân công rõ ràng cho các thành viên trong phòng/nhóm.',
          'Giám sát tiến độ công việc, tháo gỡ vướng mắc cùng thành viên trong phòng/nhóm.',
          'Điều chỉnh kế hoạch và chương trình hành động phù hợp trước các thách thức, rào cản để đạt mục tiêu và báo cáo đầy đủ cho cấp trên.'
        ],
        LDCT: [
          'Thấu hiểu chiến lược, định hướng, mục tiêu của Ngân hàng, phân tích bối cảnh và dự đoán được các tác động đến đơn vị.',
          'Đưa ra mục tiêu, định hướng ngắn, trung, dài hạn và triển khai thành các kế hoạch, chương trình hành động dài hạn và tối ưu hóa nguồn lực của đơn vị nhằm đạt mục tiêu chiến lược.',
          'Truyền thông đầy đủ về tầm nhìn, mục tiêu, kế hoạch, chương trình hành động của Ngân hàng và đơn vị; đảm bảo sự phân công công việc rõ ràng tới các phòng/nhóm/cán bộ tại đơn vị.',
          'Giám sát thực thi và đưa ra các hỗ trợ giải quyết khó khăn tại đơn vị.',
          'Chủ động điều chỉnh kế hoạch, điều động nguồn lực, ứng phó trước các thách thức, rào cản nhằm đạt được mục tiêu cuối cùng.'
        ]
      },
      questions: {
        NV: {
          lead: 'Hãy kể về một mục tiêu hoặc chỉ tiêu lớn của phòng trong năm qua mà anh/chị đã chủ động lập kế hoạch dài hơi hơn thường lệ để vượt kế hoạch hoặc hỗ trợ mục tiêu chung của đơn vị.',
          probes: [
            { tag: 'Phễu S–T', text: 'Lúc đó anh/chị đánh giá yếu tố bối cảnh và rào cản lớn nhất ảnh hưởng đến chỉ tiêu là gì?' },
            { tag: 'Tôi hóa A', text: 'Chính xác anh/chị đã chia nhỏ kế hoạch theo từng tuần/tháng và phân bổ nguồn lực cá nhân ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả định lượng cuối cùng đạt bao nhiêu %? Khác biệt gì so với cách làm cũ?' },
            { tag: 'Điều chỉnh L', text: 'Khi có biến cố làm lệch tiến độ, anh/chị đã tự điều chỉnh gì và chủ động báo cáo/đề xuất gì lên cấp trên?' }
          ]
        },
        QL: {
          lead: 'Hãy kể về một lần anh/chị tiếp nhận định hướng/chỉ tiêu thách thức từ Ban Giám đốc và chuyển hóa thành kế hoạch hành động, phân bổ nguồn lực và giao việc rõ ràng cho từng thành viên trong phòng/nhóm.',
          probes: [
            { tag: 'Phễu – Phân tích', text: 'Anh/chị đã phân tích điểm mạnh, điểm nghẽn và nguồn lực của phòng dựa trên dữ liệu nào trước khi lập kế hoạch?' },
            { tag: 'Đào sâu – Truyền thông', text: 'Anh/chị truyền thông thế nào để nhân viên hiểu "vì sao phải làm" chứ không chỉ nhận chỉ tiêu chia đều?' },
            { tag: 'Tôi hóa – Giám sát', text: 'Anh/chị giám sát tiến độ bằng cơ chế gì? Kể rõ 1 vướng mắc khó anh/chị trực tiếp tháo gỡ cùng nhân viên.' },
            { tag: 'Phản chứng – R/L', text: 'Khi gặp rào cản lớn giữa kỳ, anh/chị điều chỉnh kế hoạch ra sao, báo cáo cấp trên thế nào và kết quả cuối kỳ đạt bao nhiêu?' }
          ]
        },
        LDCT: {
          lead: 'Hãy kể về một lần anh/chị phân tích xu hướng thị trường và chiến lược Ngân hàng để xây dựng kế hoạch ngắn–trung–dài hạn cho đơn vị, tối ưu nguồn lực đa phòng ban và chủ động điều chỉnh trước biến động lớn.',
          probes: [
            { tag: 'Phễu – Dự báo', text: 'Những tín hiệu vĩ mô/nội bộ nào giúp anh/chị dự đoán tác động đến đơn vị trước khi biến động bùng phát?' },
            { tag: 'Đào sâu 3 lớp – Nguồn lực', text: 'Anh/chị đã đánh đổi hoặc điều động nguồn lực giữa các phòng/tổ thế nào? Ai phản đối mạnh nhất và anh/chị thuyết phục bằng lập luận gì?' },
            { tag: 'Kiểm chứng R', text: 'Nêu 2–3 chỉ số định lượng chứng minh đơn vị đạt mục tiêu bền vững sau điều chỉnh.' },
            { tag: 'Failure Flip L', text: 'Có giả định chiến lược nào ban đầu bị sai lệch không? Anh/chị rút ra nguyên tắc điều hành nào từ đó?' }
          ]
        }
      },
      bars: {
        1: 'Chỉ nói lý thuyết chung chung; làm việc sự vụ ngắn hạn; không nắm định hướng đơn vị/Ngân hàng.',
        2: 'Kế hoạch rời rạc, chia chỉ tiêu máy móc; phản ứng thụ động trước biến động; thiếu cơ chế giám sát tiến độ.',
        3: {
          NV: 'Hiểu mục tiêu phòng, lập kế hoạch cá nhân bài bản, chủ động điều chỉnh & báo cáo khi có biến động.',
          QL: 'Hiểu chiến lược, lập kế hoạch & nguồn lực phòng, truyền thông phân công rõ, giám sát tháo gỡ & điều chỉnh đạt đích.',
          LDCT: 'Dự đoán tác động bối cảnh, lập kế hoạch ngắn–trung–dài hạn, tối ưu nguồn lực đa phòng, chủ động ứng phó rào cản đạt đích.'
        },
        4: 'Dự báo sớm trước biến động thị trường, tái cấu trúc kế hoạch & nguồn lực sắc bén tạo kết quả vượt trội bền vững cho đơn vị.',
        5: 'Kiến tạo phương pháp hoạch định & thực thi chiến lược tiên phong, được ghi nhận và nhân rộng toàn Ngân hàng.'
      },
      idp: {
        activity: '70%: Chủ trì xây dựng kế hoạch hành động quý/năm gắn KPI dẫn dắt · 20%: Tham gia họp giao ban chiến lược cùng Lãnh đạo đơn vị · 10%: Khóa học "Hoạch định & Thực thi Chiến lược Ngân hàng" trên LMS Trường ĐT&PTNNL.',
        support: 'Lãnh đạo trực tiếp & Mentor cấp trên',
        outcome: 'Hoàn thiện kế hoạch đơn vị/phòng có kịch bản dự phòng & đạt ≥ 100% chỉ tiêu quý.',
        duration: '06 tháng'
      }
    },
    {
      code: 'LD-02',
      order: 2,
      name: 'Phát triển đội ngũ',
      shortName: 'Đội ngũ',
      timeSlot: '15:00 – 25:00',
      minutes: 10,
      isRiskCritical: false,
      definition: 'Nhận diện được năng lực đội ngũ để đào tạo, phát triển và phát huy các thế mạnh của đội ngũ nhằm đạt được các mục tiêu ngắn, trung và dài hạn của ngân hàng.',
      pillars: ['Nhận diện & đánh giá cán bộ', 'Đào tạo, hướng dẫn', 'Trao quyền', 'Tạo động lực', 'Xây dựng môi trường làm việc'],
      behaviors: {
        NV: [
          'Nhận diện được điểm mạnh và khó khăn của đồng nghiệp khi phối hợp công việc chung.',
          'Chủ động chia sẻ kinh nghiệm, hướng dẫn đồng nghiệp mới mà không làm thay.',
          'Góp ý thẳng thắn, tích cực, không phán xét để đồng nghiệp cải thiện hiệu quả.',
          'Biết cách khích lệ, động viên tinh thần nhóm nhỏ trong giai đoạn cao điểm.',
          'Góp phần xây dựng môi trường làm việc cởi mở, hợp tác và gắn kết.'
        ],
        QL: [
          'Nhận diện được tiềm năng và khoảng trống năng lực của các thành viên trong phòng/nhóm phụ trách.',
          'Đào tạo, hướng dẫn các thành viên trong phòng/nhóm để cải thiện kết quả công việc.',
          'Trao đổi phản hồi, tìm hiểu nhu cầu phát triển của các cán bộ trong phòng/nhóm và đề xuất cấp trên tạo điều kiện thực hiện lộ trình phát triển nghề nghiệp phù hợp.',
          'Tạo động lực cho các thành viên trong phòng/nhóm bằng nhiều hình thức.',
          'Xây dựng môi trường làm việc cởi mở, công bằng, hợp tác, gắn kết để cán bộ có cơ hội phát triển tại phòng/nhóm.'
        ],
        LDCT: [
          'Nhận diện được tiềm năng và khoảng trống năng lực của đội ngũ và đào tạo, phát triển cán bộ bằng đa dạng các phương pháp đào tạo.',
          'Chủ động trao đổi, tìm hiểu nhu cầu phát triển của các cán bộ, đặc biệt là cán bộ tiềm năng trong đơn vị để tạo điều kiện cho cán bộ được thực hiện lộ trình phát triển nghề nghiệp phù hợp.',
          'Khuyến khích và thực hiện trao quyền phù hợp trên cơ sở hiểu rõ năng lực của cán bộ và kiểm soát rủi ro.',
          'Tạo động lực cho cán bộ trong đơn vị bằng đa dạng các hình thức.',
          'Xây dựng môi trường làm việc công bằng, minh bạch, hợp tác, gắn kết, để cán bộ có cơ hội phát triển tại đơn vị.'
        ]
      },
      questions: {
        NV: {
          lead: 'Hãy kể về một lần anh/chị trực tiếp hướng dẫn, kèm cặp một đồng nghiệp mới hoặc điều phối một nhóm nhỏ hoàn thành nhiệm vụ khó khi chưa có chức danh quản lý chính thức.',
          probes: [
            { tag: 'Phễu S–T', text: 'Anh/chị phát hiện điểm nghẽn năng lực cụ thể của đồng nghiệp/nhóm bằng cách nào?' },
            { tag: 'Tôi hóa A', text: 'Anh/chị đã hướng dẫn từng bước ra sao để họ tự làm được thay vì anh/chị làm hộ?' },
            { tag: 'Thấu cảm / Động lực', text: 'Khi họ làm sai hoặc nản chí, chính xác anh/chị đã góp ý nguyên văn câu gì?' },
            { tag: 'Kiểm chứng R–L', text: 'Sau bao lâu họ làm độc lập được và hiệu suất công việc thay đổi ra sao?' }
          ]
        },
        QL: {
          lead: 'Hãy kể về một nhân sự trong phòng từng có khoảng trống năng lực rõ rệt (hoặc một cán bộ tiềm năng) mà anh/chị đã nhận diện, trực tiếp kèm cặp và tạo động lực giúp họ bứt phá về hiệu quả công việc.',
          probes: [
            { tag: 'Phễu – Chẩn đoán', text: 'Dựa trên bằng chứng nào anh/chị xác định khoảng trống nằm ở kiến thức, kỹ năng hay thái độ?' },
            { tag: 'Đào sâu – Coaching', text: 'Kế hoạch kèm cặp cụ thể trong 3–6 tháng do anh/chị thiết kế gồm những bước gì?' },
            { tag: 'Tôi hóa – Động lực', text: 'Ngoài lương thưởng, anh/chị dùng hình thức tạo động lực nào? Anh/chị đã đề xuất cấp trên hỗ trợ lộ trình nghề nghiệp cho họ ra sao?' },
            { tag: 'Failure Flip / Văn hóa', text: 'Đã có trường hợp nào kèm cặp nhưng nhân sự vẫn không đạt chuẩn chưa? Anh/chị trao đổi với họ như thế nào?' }
          ]
        },
        LDCT: {
          lead: 'Hãy chia sẻ cách anh/chị nhận diện đội ngũ kế cận trên quy mô toàn đơn vị, áp dụng đa dạng phương pháp phát triển và thực hiện trao quyền gắn với kiểm soát rủi ro cho các quản lý chủ chốt.',
          probes: [
            { tag: 'Phễu – Hệ thống', text: 'Anh/chị dùng tiêu chí gì để đánh giá tiềm năng cán bộ trên toàn đơn vị đảm bảo công bằng, minh bạch?' },
            { tag: 'Đào sâu – Trao quyền', text: 'Kể rõ 1 mảng trọng yếu anh/chị trao quyền: ranh giới ủy quyền là gì và chốt kiểm soát rủi ro (checkpoint) đặt ở đâu?' },
            { tag: 'Kiểm chứng R', text: 'Trong 2 năm qua, bao nhiêu cán bộ dưới quyền anh/chị đã được quy hoạch/bổ nhiệm hoặc bứt phá năng lực?' },
            { tag: 'Failure Flip / Văn hóa', text: 'Kể 1 lần trao quyền gặp sự cố. Anh/chị đứng ra chịu trách nhiệm và xử lý với cấp dưới ra sao?' }
          ]
        }
      },
      bars: {
        1: 'Ôm việc, không chia sẻ/đào tạo; đánh giá cảm tính; Cờ đỏ: mạt sát, trù dập, đùn đẩy lỗi cho cấp dưới.',
        2: 'Hỗ trợ mang tính chữa cháy; ngại trao quyền hoặc buông lỏng thiếu kiểm soát; ít quan tâm lộ trình nhân sự.',
        3: {
          NV: 'Chủ động chia sẻ, kèm cặp đồng nghiệp mới đúng cách, góp ý tích cực giúp nhóm nhỏ tiến bộ.',
          QL: 'Nhận diện đúng khoảng trống năng lực, kèm cặp cải thiện kết quả, đề xuất lộ trình nghề nghiệp, tạo động lực đa dạng, xây môi trường cởi mở.',
          LDCT: 'Đào tạo đa phương pháp, phát triển đội ngũ kế cận, trao quyền phù hợp gắn kiểm soát rủi ro, xây môi trường công bằng, gắn kết toàn đơn vị.'
        },
        4: 'Xây dựng đội ngũ kế cận vững mạnh, nhiều cán bộ bứt phá hiệu suất/được thăng tiến, mức độ gắn kết đơn vị vượt trội.',
        5: 'Hình mẫu lãnh đạo kiến tạo lãnh đạo, lan tỏa văn hóa coaching & phát triển nhân tài (Next Gen / Top 500) toàn hệ thống.'
      },
      idp: {
        activity: '70%: Trực tiếp làm Mentor cho 02 cán bộ tiềm năng & áp dụng ma trận trao quyền có điểm kiểm soát · 20%: Thực hành phản hồi 1-1 hàng tháng · 10%: Khóa "Kỹ năng Coaching & Phát triển Đội ngũ" tại Trường ĐT&PTNNL.',
        support: 'Phòng Nhân sự / HRBP & Lãnh đạo Khối',
        outcome: '100% nhân sự kèm cặp có IDP rõ ràng & ít nhất 01 nhân sự đạt mức xếp loại tăng bậc.',
        duration: '06 tháng'
      }
    },
    {
      code: 'LD-03',
      order: 3,
      name: 'Đổi mới sáng tạo',
      shortName: 'Đổi mới',
      timeSlot: '25:00 – 35:00',
      minutes: 10,
      isRiskCritical: false,
      definition: 'Đề xuất, khuyến khích và triển khai hiệu quả các ý tưởng, sáng kiến, giải pháp mới nhằm gia tăng giá trị cho ngân hàng.',
      pillars: ['Xác định điểm nghẽn', 'Thúc đẩy giải pháp', 'Bảo trợ triển khai', 'Tạo động lực đổi mới', 'Xây dựng môi trường sáng tạo'],
      behaviors: {
        NV: [
          'Chủ động phát hiện điểm nghẽn, thao tác thừa trong quy trình tác nghiệp hằng ngày.',
          'Đề xuất ý tưởng cải tiến có cơ sở thực tế, không rập khuôn lối mòn.',
          'Chủ động kiểm chứng tính khả thi, thử nghiệm nhỏ và trình bày thuyết phục.',
          'Cởi mở đón nhận góp ý phản biện để hoàn thiện giải pháp.',
          'Tích cực tham gia các sáng kiến cải tiến chung của phòng/đơn vị.'
        ],
        QL: [
          'Nhận diện được thế mạnh nội tại và các rào cản, điểm nghẽn trong hoạt động của phòng/nhóm.',
          'Thúc đẩy, đồng hành cùng đội ngũ và các cá nhân không phán xét để cải tiến thực trạng và phát huy thế mạnh của phòng/nhóm.',
          'Đánh giá, triển khai hoặc đề xuất giải pháp, sáng kiến có thể loại bỏ trở ngại trong phạm vi phòng/nhóm hoặc tiếp tục đề xuất lên cấp trên.',
          'Ghi nhận, hỗ trợ cán bộ trong phòng/nhóm đề xuất, triển khai các ý tưởng mới.',
          'Xây dựng một môi trường an toàn (cởi mở, lắng nghe, không phán xét, khuyến khích phản biện...) để cán bộ cởi mở đưa ra các ý tưởng mới tại phòng/nhóm.'
        ],
        LDCT: [
          'Nhận diện được thế mạnh nội tại và các rào cản, điểm nghẽn trong hoạt động của đơn vị và Ngân hàng.',
          'Đưa ra giải pháp, thúc đẩy đội ngũ nhận thức đầy đủ và chủ động đề xuất các sáng kiến để cải thiện thực trạng và phát huy thế mạnh đơn vị, Ngân hàng.',
          'Xem xét, đánh giá tác động, giá trị mang lại từ các sáng kiến và bảo trợ triển khai trong phạm vi đơn vị hoặc tiếp tục đề xuất lên cấp cao hơn.',
          'Tạo động lực cho cán bộ trong đơn vị đề xuất, triển khai các ý tưởng mới bằng nhiều hình thức, cơ chế, chính sách trong phạm vi đơn vị.',
          'Xây dựng môi trường an toàn tại đơn vị (cởi mở, không phán xét, khuyến khích phản biện, hệ thống ghi nhận, bảo mật thông tin...) để cán bộ cởi mở đưa ra các ý tưởng mới tại đơn vị.'
        ]
      },
      questions: {
        NV: {
          lead: 'Hãy kể về một điểm nghẽn hoặc quy trình rườm rà trong công việc hằng ngày mà anh/chị chủ động phát hiện, đề xuất giải pháp mới và thuyết phục triển khai thành công.',
          probes: [
            { tag: 'Phễu S–T', text: 'Vì sao nhiều người quen với cách làm cũ mà anh/chị nhận ra đó là điểm nghẽn cần sửa?' },
            { tag: 'Tôi hóa A', text: 'Trước khi trình quản lý, anh/chị đã tự thử nghiệm hoặc kiểm chứng tính khả thi thế nào?' },
            { tag: 'Vượt phản đối', text: 'Khi đồng nghiệp hoặc cấp trên nghi ngại, anh/chị dùng số liệu/lập luận gì để thuyết phục?' },
            { tag: 'Kiểm chứng R', text: 'Giải pháp đó tiết kiệm cụ thể bao nhiêu giờ công/chi phí hoặc nâng trải nghiệm KH ra sao?' }
          ]
        },
        QL: {
          lead: 'Hãy kể về một sáng kiến/cải tiến đột phá tại phòng/nhóm (do anh/chị hoặc cán bộ đề xuất) giúp tháo gỡ rào cản lớn, và cách anh/chị xây dựng môi trường an toàn để đội ngũ cởi mở đưa ra ý tưởng mới.',
          probes: [
            { tag: 'Phễu – Gốc rễ', text: 'Anh/chị cùng đội ngũ phân biệt đâu là nút thắt gốc rễ chứ không chỉ là triệu chứng bề mặt bằng cách nào?' },
            { tag: 'Tôi hóa – Hỗ trợ', text: 'Chính xác anh/chị đã hỗ trợ thử nghiệm, bảo vệ và ghi nhận công sức của cán bộ đề xuất ra sao?' },
            { tag: 'Môi trường an toàn', text: 'Khi nhân viên đề xuất ý tưởng chưa khả thi hoặc thử nghiệm thất bại, phản ứng thực tế của anh/chị là gì?' },
            { tag: 'Kiểm chứng R', text: 'Sau 3–6 tháng, sáng kiến mang lại con số hiệu quả cụ thể nào? Có đề xuất tiếp lên cấp trên không?' }
          ]
        },
        LDCT: {
          lead: 'Hãy kể về một sáng kiến mang lại giá trị lớn cho đơn vị/Ngân hàng mà anh/chị đã đánh giá tác động, trực tiếp bảo trợ triển khai và cách anh/chị xây dựng cơ chế khuyến khích đổi mới an toàn tại đơn vị.',
          probes: [
            { tag: 'Phễu – Thẩm định', text: 'Anh/chị dựa trên bộ tiêu chí nào để chọn bảo trợ sáng kiến này thay vì các đề xuất khác?' },
            { tag: 'Đào sâu – Cơ chế', text: 'Anh/chị đã ban hành cơ chế cụ thể nào trong phạm vi đơn vị (ghi nhận, bảo vệ phản biện, bảo mật thông tin) để tạo động lực đổi mới?' },
            { tag: 'Tôi hóa – Tháo gỡ', text: 'Khi sáng kiến vướng rào cản từ quy định cũ hoặc đơn vị phối hợp, trực tiếp anh/chị đã làm gì để khơi thông?' },
            { tag: 'Kiểm chứng R – Lan tỏa', text: 'Giá trị định lượng mang lại cho đơn vị là gì? Sáng kiến có được đề xuất nhân rộng toàn Ngân hàng chưa?' }
          ]
        }
      },
      bars: {
        1: 'Tư duy lối mòn, bảo thủ; chặn đứng phản biện; ngại đổi mới vì sợ trách nhiệm.',
        2: 'Có ý tưởng nhưng thiếu thẩm định tính khả thi hoặc chỉ dừng trên giấy, chưa triển khai tạo kết quả thực tế.',
        3: {
          NV: 'Nhận diện đúng điểm nghẽn tác nghiệp, đề xuất & triển khai thành công cải tiến thiết thực.',
          QL: 'Nhận diện rào cản phòng, thúc đẩy cải tiến không phán xét, triển khai sáng kiến, ghi nhận & xây môi trường an toàn tâm lý.',
          LDCT: 'Đánh giá tác động & bảo trợ triển khai sáng kiến, ban hành cơ chế khuyến khích đổi mới và xây môi trường an toàn/bảo mật tại đơn vị.'
        },
        4: 'Triển khai sáng kiến đột phá tạo bước nhảy vọt về năng suất, chi phí hoặc trải nghiệm KH vượt trội cho toàn đơn vị.',
        5: 'Sáng kiến tiên phong cấp hệ thống, được Trụ sở chính chuẩn hóa và nhân rộng trên toàn VietinBank.'
      },
      idp: {
        activity: '70%: Dẫn dắt 01 dự án cải tiến quy trình/trải nghiệm khách hàng có đo lường ROI · 20%: Tổ chức phiên đối thoại sáng kiến không phán xét hàng quý · 10%: Khóa "Design Thinking & Đổi mới Sáng tạo Tài chính" trên LMS.',
        support: 'Hội đồng Sáng kiến Đơn vị & Nhà máy số iDF',
        outcome: 'Triển khai thành công ≥ 01 sáng kiến rút ngắn ≥ 20% thời gian xử lý hoặc tăng hài lòng KH.',
        duration: '06 tháng'
      }
    },
    {
      code: 'LD-04',
      order: 4,
      name: 'Cân bằng rủi ro và phát triển',
      shortName: 'Rủi ro & PT',
      timeSlot: '35:00 – 45:00',
      minutes: 10,
      isRiskCritical: true,
      definition: 'Đưa ra quyết định phát triển dựa trên các đánh giá logic, thực tế phù hợp, khảo sát các lựa chọn khác và đánh giá rủi ro một cách thận trọng.',
      pillars: ['Theo dõi biến động', 'Kế hoạch phòng ngừa rủi ro', 'Giám sát rủi ro', 'Ra quyết định cân bằng', 'Đào tạo về rủi ro'],
      behaviors: {
        NV: [
          'Cảnh giác theo dõi dấu hiệu bất thường trong hồ sơ, giao dịch và biến động thị trường.',
          'Tuân thủ nghiêm ngặt quy trình, quy định nội bộ ngay cả dưới áp lực tiến độ cao.',
          'Chủ động đề xuất phương án xử lý hợp lệ giúp cân bằng lợi ích khách hàng và an toàn Ngân hàng.',
          'Báo cáo trung thực, kịp thời dấu hiệu rủi ro sớm lên cấp quản lý.',
          'Chia sẻ bài học phòng ngừa sai sót nghiệp vụ với đồng nghiệp.'
        ],
        QL: [
          'Theo dõi được các biến động, nhận diện, đánh giá được các cơ hội phát triển và các rủi ro ảnh hưởng đến hoạt động của phòng/nhóm.',
          'Khai thác cơ hội kinh doanh trên cơ sở xây dựng được kế hoạch phòng ngừa rủi ro cho phòng/nhóm phù hợp với yêu cầu của đơn vị, Ngân hàng.',
          'Thực hiện giám sát thường xuyên và thực hiện các giải pháp khắc phục, hạn chế tối đa rủi ro xảy ra tại phòng/nhóm.',
          'Đưa ra quyết định, giải quyết vấn đề nhanh chóng trên cơ sở cân bằng giữa rủi ro và phát triển tại phòng/nhóm.',
          'Chia sẻ, đào tạo về quản lý rủi ro cho cán bộ trong phòng/nhóm.'
        ],
        LDCT: [
          'Theo dõi được các biến động, có phương pháp nhận diện, đánh giá được các cơ hội phát triển và các rủi ro ảnh hưởng đến hoạt động của đơn vị.',
          'Khai thác cơ hội kinh doanh, phát triển trên cơ sở xây dựng, tổ chức thực hiện kế hoạch phòng ngừa rủi ro cho đơn vị/lĩnh vực được phân công.',
          'Chấp nhận rủi ro trong ngưỡng cho phép để áp dụng cách làm mới, nhưng phải có cơ chế giám sát thường xuyên, giải quyết thấu đáo để hạn chế tối đa rủi ro xảy ra tại đơn vị.',
          'Đưa ra quyết định, giải quyết vấn đề nhanh chóng trên cơ sở cân bằng giữa rủi ro và phát triển tại đơn vị.',
          'Truyền thông, đào tạo quản lý rủi ro cho cán bộ tại đơn vị.'
        ]
      },
      questions: {
        NV: {
          lead: 'Hãy kể về một tình huống anh/chị chịu áp lực rất lớn về doanh số hoặc tiến độ gấp, nhưng phát hiện một dấu hiệu rủi ro tiềm ẩn trong hồ sơ/nghiệp vụ. Anh/chị đã xử lý như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Dấu hiệu bất thường nhỏ nào giúp anh/chị cảnh giác phát hiện rủi ro đó?' },
            { tag: 'Tôi hóa A', text: 'Anh/chị đã xử lý thế nào để vừa giữ chặt tuân thủ, vừa tìm lối ra hợp lệ cho khách hàng/tiến độ?' },
            { tag: 'Áp lực / Chính trực', text: 'Ai là người thúc ép tiến độ mạnh nhất lúc đó và anh/chị đã trao đổi thẳng thắn với họ ra sao?' },
            { tag: 'Cờ đỏ / Lan tỏa L', text: 'Sau sự việc, anh/chị có chia sẻ cảnh báo để đồng nghiệp phòng tránh lặp lại không?' }
          ]
        },
        QL: {
          lead: 'Hãy kể về một cơ hội kinh doanh/nghiệp vụ hấp dẫn nhưng tiềm ẩn rủi ro cao tại phòng. Anh/chị đã đánh giá đa phương án, lập kế hoạch phòng ngừa, giám sát và ra quyết định cân bằng như thế nào?',
          probes: [
            { tag: 'Phễu – Đánh giá', text: 'Anh/chị đã khảo sát những lựa chọn thay thế nào và ước lượng kịch bản xấu nhất ra sao?' },
            { tag: 'Tôi hóa – Giám sát', text: 'Kế hoạch phòng ngừa và tần suất kiểm soát rủi ro định kỳ tại phòng gồm những điểm chốt nào?' },
            { tag: 'Failure Flip / Cờ đỏ', text: 'Hãy kể 1 sự cố rủi ro thực tế từng xảy ra tại phòng; trong 24 giờ đầu anh/chị khắc phục và báo cáo minh bạch thế nào?' },
            { tag: 'Đào tạo rủi ro', text: 'Anh/chị chia sẻ, đào tạo nhận diện rủi ro cho cán bộ trong phòng bằng cách cụ thể nào?' }
          ]
        },
        LDCT: {
          lead: 'Hãy kể về một quyết định điều hành quan trọng tại đơn vị nơi anh/chị phải cân não giữa mục tiêu tăng trưởng/áp dụng cách làm mới với khẩu vị rủi ro cho phép, cùng cơ chế giám sát và truyền thông rủi ro tại đơn vị.',
          probes: [
            { tag: 'Phễu – Ngưỡng rủi ro', text: 'Anh/chị xác định "ngưỡng rủi ro chấp nhận được" để áp dụng cách làm mới dựa trên cơ sở logic và dữ liệu nào?' },
            { tag: 'Đào sâu – Giám sát', text: 'Hệ thống cảnh báo sớm nào anh/chị duy trì thường xuyên để rủi ro không vượt tầm kiểm soát?' },
            { tag: 'Dilemma / Cờ đỏ', text: 'Khi cuối quý đơn vị chịu áp lực chỉ tiêu nhưng đối diện một rủi ro tiềm ẩn chưa rõ hết, quyết định thực tế gần nhất của anh/chị là gì?' },
            { tag: 'Kiểm chứng R & Đào tạo', text: 'Tỷ lệ rủi ro và tăng trưởng đơn vị biến chuyển ra sao? Anh/chị xây văn hóa quản trị rủi ro cho toàn đơn vị bằng cách nào?' }
          ]
        }
      },
      bars: {
        1: 'CỜ ĐỎ BẮT BUỘC: Làm tắt quy trình, che giấu rủi ro vì KPI; hoặc cực đoan né tránh mọi cơ hội phát triển.',
        2: 'Nhận diện rủi ro cảm tính; thiếu kế hoạch phòng ngừa cụ thể; chỉ xử lý hậu quả khi sự cố đã xảy ra.',
        3: {
          NV: 'Phát hiện sớm rủi ro tác nghiệp, giữ vững tuân thủ đồng thời đề xuất phương án hợp lệ hỗ trợ khách hàng/tiến độ.',
          QL: 'Khai thác cơ hội gắn kế hoạch phòng ngừa rủi ro phòng, giám sát thường xuyên, ra quyết định cân bằng & chia sẻ rủi ro cho phòng.',
          LDCT: 'Đánh giá cơ hội–rủi ro bài bản, chấp nhận rủi ro trong ngưỡng cho phép để đổi mới gắn giám sát chặt, đào tạo văn hóa rủi ro toàn đơn vị.'
        },
        4: 'Cân bằng xuất sắc giúp đơn vị vừa tăng trưởng đột phá vừa giữ tỷ lệ rủi ro ở mức tối ưu vượt trội.',
        5: 'Xây dựng cơ chế quản trị rủi ro và tăng trưởng tiên phong, trở thành chuẩn mực tham khảo lan tỏa toàn Ngân hàng.'
      },
      idp: {
        activity: '70%: Xây dựng bảng chỉ báo cảnh báo sớm (EWS) cho danh mục/nghiệp vụ phụ trách · 20%: Tham vấn định kỳ với Khối Quản lý Rủi ro · 10%: Khóa "Quản trị Rủi ro Tích hợp & Khẩu vị Rủi ro Ngân hàng" trên LMS.',
        support: 'Khối Quản lý Rủi ro & Pháp chế Tuân thủ',
        outcome: 'Không phát sinh vi phạm tuân thủ trọng yếu và tối ưu tỷ lệ rủi ro dưới ngưỡng kế hoạch.',
        duration: '03 – 06 tháng'
      }
    },
    {
      code: 'LD-05',
      order: 5,
      name: 'Chuyển đổi số',
      shortName: 'Chuyển đổi số',
      timeSlot: '45:00 – 55:00',
      minutes: 10,
      isRiskCritical: false,
      definition: 'Nắm bắt và ứng dụng công nghệ, phương pháp làm việc mới trong công việc nhằm gia tăng giá trị cho khách hàng, ngân hàng.',
      pillars: ['Nắm bắt chương trình CĐS', 'Truyền thông thay đổi', 'Ứng dụng AI, công nghệ số', 'Ra quyết định dựa trên dữ liệu', 'Phương pháp quản lý mới (Agile) & bảo mật'],
      behaviors: {
        NV: [
          'Chủ động tự học và nâng cao kỹ năng sử dụng phần mềm, công cụ số, AI phục vụ nghiệp vụ.',
          'Ứng dụng công nghệ để nâng cao năng suất cá nhân và trải nghiệm khách hàng.',
          'Biết khai thác số liệu hệ thống để phân tích công việc chính xác hơn.',
          'Tuân thủ nghiêm ngặt quy định an toàn thông tin và bảo mật dữ liệu khách hàng trên môi trường số.',
          'Sẵn sàng hỗ trợ, hướng dẫn đồng nghiệp làm quen với công cụ số mới.'
        ],
        QL: [
          'Nâng cao kỹ năng sử dụng công nghệ, phần mềm của bản thân và đội ngũ bằng đa dạng các hình thức.',
          'Truyền thông, hướng dẫn, đào tạo, quản lý hiệu quả việc triển khai các ứng dụng công nghệ mới, phương pháp quản lý mới/cách thức làm việc mới tại phòng/nhóm.',
          'Ứng dụng hiệu quả các công nghệ số, AI để nâng cao trải nghiệm cho khách hàng tại phòng/nhóm.',
          'Sử dụng công nghệ để khai thác, phân tích thông tin, dữ liệu đa chiều và có hệ thống tại phòng/nhóm.',
          'Sử dụng các kênh giao tiếp, hợp tác, bảo mật và an toàn trong môi trường số.'
        ],
        LDCT: [
          'Hiểu biết rõ về chương trình chuyển đổi số của Ngân hàng và chuyển hóa vào mục tiêu, kế hoạch hành động của đơn vị.',
          'Truyền thông, hỗ trợ đội ngũ hiểu và biết cách vượt qua các thay đổi do chuyển đổi số tạo ra.',
          'Ứng dụng hiệu quả các công nghệ số, AI mới để lắng nghe, thấu hiểu khách hàng, nâng cao trải nghiệm và sự hài lòng của khách hàng.',
          'Ra quyết định trên cơ sở khai thác thông tin và dữ liệu đa chiều, có hệ thống tại đơn vị.',
          'Ứng dụng các phương pháp quản lý linh hoạt (Agile) hoặc các công cụ, công nghệ mới trong quản lý công việc, quản lý dự án đảm bảo an toàn và bảo mật.'
        ]
      },
      questions: {
        NV: {
          lead: 'Hãy kể về một công nghệ số, công cụ phân tích dữ liệu hoặc AI mà anh/chị chủ động học và ứng dụng thực tế để tăng năng suất cá nhân hoặc trải nghiệm khách hàng mà vẫn bảo đảm bảo mật.',
          probes: [
            { tag: 'Tôi hóa A', text: 'Cụ thể anh/chị đã dùng công cụ nào và tự học trong bao lâu để ứng dụng thành thạo?' },
            { tag: 'Kiểm chứng R', text: 'Năng suất hoặc thời gian xử lý trước và sau khi áp dụng thay đổi chính xác bao nhiêu %?' },
            { tag: 'Bảo mật số', text: 'Anh/chị kiểm soát thế nào để tuyệt đối không làm lộ lọt dữ liệu khách hàng/nội bộ ngân hàng?' },
            { tag: 'Lan tỏa L', text: 'Anh/chị đã chia sẻ hoặc hướng dẫn lại cho đồng nghiệp trong phòng sử dụng công cụ đó ra sao?' }
          ]
        },
        QL: {
          lead: 'Hãy kể về một lần anh/chị dẫn dắt phòng/nhóm triển khai ứng dụng công nghệ mới, AI hoặc phân tích dữ liệu đa chiều để cải thiện cách làm việc và nâng cao trải nghiệm khách hàng.',
          probes: [
            { tag: 'Phễu – Dẫn dắt', text: 'Nhóm cán bộ ngại thay đổi công nghệ nhất trong phòng gặp khó gì và anh/chị đào tạo họ ra sao?' },
            { tag: 'Tôi hóa – Dữ liệu', text: 'Nêu 1 quyết định quản lý phòng trong 6 tháng qua dựa trên phân tích dữ liệu đa chiều thay vì cảm tính.' },
            { tag: 'Bảo mật số', text: 'Anh/chị áp dụng nguyên tắc gì để các kênh giao tiếp, hợp tác số của phòng bảo đảm an toàn, bảo mật tuyệt đối?' },
            { tag: 'Kiểm chứng R–L', text: 'Chỉ số năng suất hoặc mức độ hài lòng của khách hàng tại phòng tăng chính xác bao nhiêu?' }
          ]
        },
        LDCT: {
          lead: 'Hãy kể về cách anh/chị chuyển hóa chương trình Chuyển đổi số của Ngân hàng thành kế hoạch hành động tại đơn vị, ra quyết định trên dữ liệu đa chiều và ứng dụng AI hoặc phương pháp quản lý linh hoạt (Agile).',
          probes: [
            { tag: 'Phễu – Chiến lược số', text: 'Anh/chị ưu tiên số hóa khâu nào trước tại đơn vị để tạo tác động rõ nhất đến sự hài lòng của khách hàng?' },
            { tag: 'Anti-Faking – Dữ liệu', text: 'Hãy kể chính xác 1 lần dữ liệu đa chiều làm thay đổi hoàn toàn quyết định ban đầu của anh/chị trong điều hành.' },
            { tag: 'Đào sâu – Agile & AI', text: 'Anh/chị vượt qua sức ì văn hóa thế nào khi áp dụng AI hoặc phương pháp Agile tại đơn vị?' },
            { tag: 'Bảo mật & R', text: 'Hàng rào bảo mật an toàn thông tin anh/chị thiết lập là gì? Hiệu quả kinh doanh/trải nghiệm khách hàng đo được ra sao?' }
          ]
        }
      },
      bars: {
        1: 'Phớt lờ công nghệ, phó mặc cho CNTT; điều hành thuần cảm tính; Cờ đỏ: chủ quan gây nguy cơ lộ lọt dữ liệu.',
        2: 'Dùng công cụ số cơ bản, thụ động; chưa khai thác dữ liệu để ra quyết định; chưa dẫn dắt được đội ngũ chuyển đổi.',
        3: {
          NV: 'Chủ động học & ứng dụng công cụ số/AI nâng năng suất cá nhân, tuân thủ chặt bảo mật dữ liệu.',
          QL: 'Nâng kỹ năng số cho mình & phòng, triển khai công nghệ mới/AI cho KH, phân tích dữ liệu đa chiều, giao tiếp số an toàn bảo mật.',
          LDCT: 'Chuyển hóa CĐS vào kế hoạch đơn vị, dẫn dắt đội ngũ vượt thay đổi, ứng dụng AI nâng trải nghiệm KH, ra quyết định bằng dữ liệu đa chiều, áp dụng Agile an toàn bảo mật.'
        },
        4: 'Dẫn dắt chuyển đổi số thực chất, số hóa quy trình/dữ liệu tạo hiệu quả kinh doanh & trải nghiệm KH vượt trội cho đơn vị.',
        5: 'Tiên phong kiến tạo giải pháp số/AI hoặc mô hình Agile xuất sắc, lan tỏa thành công ra nhiều đơn vị trong VietinBank.'
      },
      idp: {
        activity: '70%: Xây dựng báo cáo điều hành tự động (VietinBank Power BI) & thí điểm 01 nhóm Agile · 20%: Đồng hành với Nhà máy số iDF/Khối Dữ liệu & AI · 10%: Khóa "Ra quyết định bằng Dữ liệu & Ứng dụng AI An toàn" trên LMS.',
        support: 'Khối Dữ liệu & AI · Trường ĐT&PTNNL',
        outcome: '100% báo cáo điều hành định kỳ dùng dữ liệu đa chiều & tuân thủ chuẩn bảo mật số.',
        duration: '06 tháng'
      }
    }
  ],

  coreCompetencies: [
    {
      code: 'CL-01', name: 'Chính trực',
      definition: 'Luôn trung thực, thẳng thắn, khách quan, tuân thủ và đáng tin cậy.',
      pillars: ['Trách nhiệm', 'Trung thực, nhất quán', 'Cam kết, tuân thủ'],
      ql: [
        'Thực hiện các hoạt động quản lý đảm bảo khách quan, công bằng, minh bạch và nhất quán trong mọi tình huống.',
        'Giám sát, hướng dẫn, hỗ trợ cán bộ thực hiện đầy đủ, đúng hạn các cam kết với khách hàng, cấp trên, cấp dưới và đồng nghiệp.',
        'Giám sát, cảnh báo, hỗ trợ cấp dưới thực hiện công việc tuân thủ pháp luật, văn bản chính sách nội bộ, giữ vững đạo đức nghề nghiệp và tránh xung đột lợi ích.'
      ],
      ldct: [
        'Làm gương về sự thẳng thắn, khách quan, công bằng, minh bạch, nhất quán trong điều hành và xử lý mọi tình huống tại đơn vị.',
        'Thúc đẩy và đảm bảo việc tuân thủ quy trình, quy định; thực hiện đầy đủ các cam kết với khách hàng, cấp trên và cấp dưới.',
        'Xây dựng môi trường tuân thủ và tránh xung đột lợi ích tại đơn vị bằng các giải pháp đồng bộ từ cơ chế chính sách đến tổ chức và giám sát thực thi.'
      ]
    },
    {
      code: 'CL-02', name: 'Trí tuệ',
      definition: 'Khả năng suy nghĩ, sử dụng kiến thức, kinh nghiệm, nhìn nhận, đánh giá vấn đề sâu sắc, đa chiều để tạo ra giá trị mới, dẫn dắt sự phát triển.',
      pillars: ['Học hỏi không ngừng', 'Cải tiến liên tục', 'Lan tỏa, sáng tạo'],
      ql: [
        'Chia sẻ kiến thức, hướng dẫn, hỗ trợ cán bộ trong phòng/nhóm học hỏi cùng phát triển.',
        'Khuyến khích, sẵn sàng tiếp nhận ý kiến phản biện, hỗ trợ cán bộ thực hành tri thức mới vào công việc.',
        'Khuyến khích, đưa ra ý tưởng cải tiến nâng cao năng suất và hiệu quả của phòng/nhóm.'
      ],
      ldct: [
        'Làm gương trong học tập và xây dựng văn hóa học tập, phát triển đội ngũ tại đơn vị.',
        'Khuyến khích, sẵn sàng tiếp nhận ý kiến phản biện trong việc đưa ra ý tưởng cải tiến nâng cao năng suất và hiệu quả đơn vị.',
        'Lựa chọn, thúc đẩy triển khai ý tưởng nâng cao hiệu quả công việc tại đơn vị.'
      ]
    },
    {
      code: 'CL-03', name: 'Tận tâm',
      definition: 'Luôn thể hiện sự nhiệt huyết, tình yêu nghề, trách nhiệm, đam mê, nỗ lực vượt khó, hết lòng, hết sức vì công việc.',
      pillars: ['Hiểu rõ mục tiêu', 'Nỗ lực hoàn thành', 'Hỗ trợ người khác'],
      ql: [
        'Giám sát, hỗ trợ phòng/nhóm thực hiện công việc để đạt được mục tiêu đã cam kết.',
        'Chủ động đặt ra, kiên trì, nỗ lực theo đuổi các mục tiêu có tính thách thức mang lại hiệu quả cho phòng/nhóm.',
        'Đồng hành, ghi nhận, hỗ trợ, đưa ra phản hồi tích cực và tạo điều kiện để cán bộ gắn bó và đóng góp nhiều hơn.'
      ],
      ldct: [
        'Định hướng và hỗ trợ nguồn lực để theo đuổi các mục tiêu phát triển có tính thách thức, tiên phong, mang lại hiệu quả bền vững cho đơn vị.',
        'Thúc đẩy, kịp thời hướng dẫn, phản hồi, hỗ trợ các phòng/tổ/cán bộ trong đơn vị đạt mục tiêu đề ra.',
        'Làm gương, truyền cảm hứng về tình yêu nghề, đam mê công việc, ý chí vươn lên và khát vọng cống hiến.'
      ]
    },
    {
      code: 'CL-04', name: 'Thấu cảm',
      definition: 'Hiểu biết thấu đáo, trọn vẹn về điều đang xảy ra, cảm xúc, nhu cầu, trải nghiệm của khách hàng, cổ đông, đồng nghiệp, đối tác và xã hội.',
      pillars: ['Chủ động lắng nghe & giải pháp', 'Tôn trọng', 'Hợp tác cùng thắng'],
      ql: [
        'Chủ động lắng nghe, tìm hiểu, dự đoán, đưa ra giải pháp đáp ứng nhu cầu khách hàng hiện hữu và tiềm năng.',
        'Lắng nghe tâm tư, nguyện vọng cán bộ, giảm thiểu xung đột nội bộ trên tinh thần thẳng thắn, hài hòa, không phán xét.',
        'Định hướng, hỗ trợ cán bộ giải quyết kịp thời các vấn đề với khách hàng, đồng nghiệp, đối tác.'
      ],
      ldct: [
        'Chủ động lắng nghe, dự đoán, khái quát nhu cầu khách hàng, xây dựng và thực thi giải pháp nâng cao trải nghiệm khách hàng.',
        'Đề cao sự phối hợp nội bộ, tham gia giải quyết xung đột tại đơn vị vì mục tiêu chung.',
        'Thúc đẩy, khuyến khích, tạo môi trường trao đổi phản hồi tích cực tại đơn vị.'
      ]
    },
    {
      code: 'CL-05', name: 'Thích ứng',
      definition: 'Làm chủ sự thay đổi; nhạy bén, chủ động thích nghi và ứng biến với thời đại mới vì sự phát triển bền vững của VietinBank.',
      pillars: ['Sẵn sàng thích nghi', 'Kế hoạch dự phòng', 'Thực thi nhanh'],
      ql: [
        'Điều chỉnh cách quản lý và phân bổ công việc trên cơ sở cập nhật xu hướng, thay đổi từ bên trong và bên ngoài.',
        'Hỗ trợ đội ngũ thích nghi với những thay đổi trong công việc.',
        'Khuyến khích và hướng dẫn cán bộ phát triển kỹ năng thích ứng, linh hoạt.'
      ],
      ldct: [
        'Phân tích, đánh giá và điều chỉnh phương pháp điều hành tại đơn vị để đảm bảo hiệu quả trong bối cảnh mới.',
        'Khuyến khích, dẫn dắt đội ngũ thích ứng với sự thay đổi một cách hiệu quả.',
        'Thúc đẩy các giải pháp thực thi nhanh để đạt mục tiêu.'
      ]
    }
  ],

  culturalRedFlags: [
    { id: 'RF-01', source: 'Văn hóa Cấp trên–Cấp dưới', label: 'Trách móc, mạt sát cá nhân, đe dọa hoặc chặn ý kiến phản biện của cấp dưới.' },
    { id: 'RF-02', source: 'Văn hóa Cấp trên–Cấp dưới', label: 'Đùn đẩy trách nhiệm hoặc đổ lỗi cho cấp dưới / đơn vị khác khi phát sinh sự cố.' },
    { id: 'RF-03', source: 'Đạo đức & Tuân thủ', label: 'Châm chước, làm tắt quy trình kiểm soát hoặc che giấu rủi ro để chạy theo KPI ngắn hạn.' },
    { id: 'RF-04', source: 'Phối hợp nội bộ', label: 'Cục bộ phòng ban, thoái thác phối hợp gây ách tắc mục tiêu chung của Ngân hàng.' },
    { id: 'RF-05', source: 'Bảo mật & Chuyển đổi số', label: 'Chủ quan bảo mật thông tin khách hàng, dữ liệu nội bộ khi ứng dụng công cụ số/AI.' }
  ],

  sixBiases: [
    { name: 'Hiệu ứng Hào quang (Halo Effect)', desc: 'Không để 01 câu chuyện rất hay ở năng lực đầu làm kéo điểm cao bất thường cho cả 4 năng lực còn lại.' },
    { name: 'Hiệu ứng Ác cảm (Horns Effect)', desc: 'Không để 01 điểm hạn chế cục bộ phủ bóng tiêu cực lên toàn bộ năng lực thực chất của ứng viên.' },
    { name: 'Thiên kiến Xác nhận (Confirmation Bias)', desc: 'Không chỉ tìm bằng chứng củng cố ấn tượng ban đầu từ CV hay lời giới thiệu trước buổi phỏng vấn.' },
    { name: 'Thiên kiến Tương đồng (Similarity Bias)', desc: 'Không ưu ái ứng viên chỉ vì có phong cách giao tiếp hoặc xuất thân giống mình.' },
    { name: 'Hiệu ứng Gần nhất (Recency Effect)', desc: 'Đánh giá cân bằng trọn 60 phút, tránh chỉ nhớ câu trả lời cuối cùng.' },
    { name: 'Hiệu ứng Tương phản (Contrast Effect)', desc: 'Chấm đối chiếu trực tiếp với Bảng neo BARS 1–5 chuẩn VietinBank, không chấm so sánh cảm tính với ứng viên trước đó.' }
  ],

  initialSessions: [
    {
      id: 'VTB-2026-0842',
      candidateName: 'Nguyễn Minh Quân',
      currentRole: 'Phó phòng',
      targetPosition: 'QL',
      businessUnit: 'Khách hàng Doanh nghiệp (KHDN)',
      assessmentPurpose: 'Trưởng phòng (Hiện tại: Phó phòng → +1 bậc)',
      date: '06/12/2026 · 09:00',
      kpiRating: 'A+',
      status: 'CALIBRATING',
      redFlags: [],
      starlNotes: {
        'LD-01': { s: 'Đầu năm 2026, Chi nhánh nhận chỉ tiêu dư nợ KHDN tăng 18% trong bối cảnh lãi suất biến động.', t: 'Trực tiếp lập kế hoạch hành động và phân bổ chỉ tiêu cho nhóm 12 CBQHKH.', a: 'Tôi phân loại 140 khách hàng theo 3 nhóm ngành trọng tâm, tổ chức họp giải thích mục tiêu chiến lược và thiết lập bảng theo dõi pipeline hàng tuần.', r: 'Dư nợ đạt 112% kế hoạch sau 9 tháng, tăng thêm 18 khách hàng FDI mới.', l: 'Chuẩn hóa biểu mẫu dự báo dòng tiền doanh nghiệp trước 60 ngày.' },
        'LD-02': { s: '03 cán bộ mới vào phòng có tỷ lệ hồ sơ thẩm định trả lại cao (35%).', t: 'Nâng chất lượng thẩm định của nhóm trong 1 quý.', a: 'Tôi trực tiếp kèm cặp theo mô hình 1-1 trên 5 hồ sơ mẫu, xây checklist thẩm định nhanh và phản hồi riêng cuối mỗi tuần.', r: 'Tỷ lệ hồ sơ trả lại giảm từ 35% xuống còn 7% sau 3 tháng; 1 bạn đạt xếp loại A+.', l: 'Cần tách rõ lỗi thiếu kiến thức nghiệp vụ với lỗi chủ quan quy trình.' },
        'LD-03': { s: 'Quy trình thu thập chứng từ giải ngân KHDN mất trung bình 4,5 ngày.', t: 'Rút ngắn thời gian phục vụ mà không tăng rủi ro.', a: 'Tôi đề xuất và bảo trợ thử nghiệm bộ checklist điện tử chia sẻ trước với kế toán doanh nghiệp và phối hợp phòng QTRR chuẩn hóa mẫu.', r: 'Thời gian giải ngân giảm 32% (còn 3 ngày), khảo sát hài lòng KH đạt 4,8/5.', l: 'Tạo không gian họp phản biện không phán xét giúp nhân viên mạnh dạn đề xuất hơn.' },
        'LD-04': { s: 'Quý III có khách hàng lớn đề nghị giải ngân nhanh 45 tỷ nhưng tài sản bảo đảm chưa hoàn tất đăng ký giao dịch bảo đảm.', t: 'Cân bằng giữa giữ khách hàng lớn và tuân thủ an toàn tín dụng.', a: 'Tôi kiên quyết không giải ngân khi chưa đủ điều kiện pháp lý, đồng thời trực tiếp làm việc với phòng công chứng và hỗ trợ KH tách đợt giải ngân hợp lệ theo tài sản đã đủ điều kiện.', r: 'Giữ được khách hàng, giải ngân an toàn 100%, không phát sinh nợ nhóm 2.', l: 'Đào tạo định kỳ cho phòng về các tình huống áp lực tiến độ cuối quý.' },
        'LD-05': { s: 'Phòng trước đây tổng hợp báo cáo dư nợ thủ công bằng Excel mất 6 giờ/tuần.', t: 'Số hóa theo dõi danh mục KHDN.', a: 'Tôi học Power BI và cùng 2 cán bộ trẻ xây dashboard theo dõi dư nợ, hạn mức, cảnh báo đến hạn trên dữ liệu nội bộ bảo mật.', r: 'Tiết kiệm 5 giờ/tuần, phát hiện sớm 4 khoản vay có dấu hiệu chậm luân chuyển dòng tiền.', l: 'Đưa 15 phút đọc dữ liệu dashboard vào họp giao ban sáng thứ Hai hàng tuần.' }
      },
      assessors: [
        { name: 'Ông Trần Đức Anh (Chủ tịch HĐ)', submitted: true, scores: { 'LD-01': 4, 'LD-02': 4, 'LD-03': 3, 'LD-04': 4, 'LD-05': 3 }, note: 'Bằng chứng STAR-L rõ nét, tư duy quản lý chắc tay ở phạm vi phòng.' },
        { name: 'Bà Lê Thu Hà (Phòng CSNS&PTTC)', submitted: true, scores: { 'LD-01': 3, 'LD-02': 2.5, 'LD-03': 3, 'LD-04': 4, 'LD-05': 3 }, note: 'Năng lực Phát triển đội ngũ chưa rõ minh chứng trao quyền và tạo động lực đa dạng.' },
        { name: 'Ông Phạm Quốc Bảo (Ban Giám đốc CN)', submitted: true, scores: { 'LD-01': 4, 'LD-02': 3.5, 'LD-03': 3, 'LD-04': 4, 'LD-05': 4 }, note: 'Cân bằng rủi ro rất vững, chủ động số hóa công việc.' }
      ],
      finalScores: null,
      calibrationNote: ''
    },
    {
      id: 'VTB-2026-0839',
      candidateName: 'Trần Thị Lan Phương',
      currentRole: 'Phó Giám đốc',
      targetPosition: 'LDCT',
      businessUnit: 'Chi nhánh Tổng hợp',
      assessmentPurpose: 'Giám đốc (Hiện tại: Phó Giám đốc → +1 bậc)',
      date: '05/12/2026 · 14:00',
      kpiRating: 'A++',
      status: 'FINALIZED',
      redFlags: [],
      starlNotes: {
        'LD-01': { s: 'Thị trường bán lẻ và SME cạnh tranh gay gắt về CASA và phí dịch vụ năm 2025–2026.', t: 'Hoạch định kế hoạch trung hạn 3 năm cho Chi nhánh.', a: 'Tôi phân tích dữ liệu ngành địa bàn, tái cơ cấu nguồn lực từ mảng truyền thống sang hệ sinh thái thanh toán số cho SME và trực tiếp truyền thông tới 6 phòng nghiệp vụ.', r: 'CASA Chi nhánh tăng 24%, thu phí dịch vụ tăng 31%, thuộc Top 10 toàn hệ thống.', l: 'Xây cơ chế rà soát giả định chiến lược định kỳ mỗi quý.' },
        'LD-02': { s: 'Chi nhánh thiếu lớp Trưởng phòng kế cận cho 2 mảng trọng yếu.', t: 'Xây dựng đội ngũ kế cận và cơ chế trao quyền an toàn.', a: 'Tôi triển khai chương trình luân chuyển nội bộ kết hợp mentoring, trao quyền phê duyệt sơ bộ trong hạn mức gắn với checkpoint kiểm soát định kỳ.', r: '04 cán bộ được đưa vào diện Next Gen, 02 người bổ nhiệm Phó phòng đạt KPI A+.', l: 'Trao quyền phải đi đôi với tiêu chí rủi ro minh bạch và không đổ lỗi khi có sai sót nhỏ.' },
        'LD-03': { s: 'Tỷ lệ kích hoạt VietinBank eFAST cho SME còn thấp (48%).', t: 'Đổi mới cách tiếp cận khách hàng doanh nghiệp.', a: 'Tôi bảo trợ sáng kiến "Tổ tư vấn số lưu động tại doanh nghiệp" do phòng KHDN đề xuất, ban hành cơ chế ghi nhận thi đua nội bộ.', r: 'Tỷ lệ kích hoạt eFAST tăng lên 84% sau 6 tháng, được TSC ghi nhận nhân rộng.', l: 'Lãnh đạo bảo trợ và tạo không gian an toàn là chất xúc tác lớn nhất cho đổi mới.' },
        'LD-04': { s: 'Giai đoạn mở rộng tín dụng xanh gặp một số dự án mới chưa có nhiều tiền lệ thẩm định.', t: 'Tăng trưởng tín dụng xanh trong ngưỡng rủi ro cho phép.', a: 'Tôi thiết lập tổ thẩm định chéo liên phòng, đặt ngưỡng tập trung ngành chặt chẽ và tổ chức tập huấn nhận diện rủi ro ESG cho toàn Chi nhánh.', r: 'Dư nợ xanh tăng 40%, tỷ lệ nợ xấu duy trì dưới 0,6%.', l: 'Chấp nhận cái mới có kiểm soát giúp đơn vị đi trước thị trường an toàn.' },
        'LD-05': { s: 'Các phòng báo cáo dữ liệu phân mảnh, thiếu góc nhìn khách hàng 360°.', t: 'Chuyển hóa chiến lược CĐS vào vận hành Chi nhánh.', a: 'Tôi áp dụng mô hình họp Sprint 2 tuần (Agile) cho dự án số hóa tại Chi nhánh, yêu cầu mọi quyết định phân bổ hạn mức đều dựa trên dashboard dữ liệu.', r: 'Tốc độ xử lý hồ sơ toàn Chi nhánh tăng 28%, chỉ số NPS khách hàng đạt 91%.', l: 'Dữ liệu chỉ có giá trị khi lãnh đạo làm gương sử dụng dữ liệu mỗi ngày.' }
      },
      assessors: [
        { name: 'Chủ tịch Hội đồng Top 500', submitted: true, scores: { 'LD-01': 4, 'LD-02': 4, 'LD-03': 4, 'LD-04': 4, 'LD-05': 4 }, note: 'Xuất sắc, đủ tố chất Lãnh đạo cấp trung nòng cốt.' },
        { name: 'Đại diện Khối Nhân sự', submitted: true, scores: { 'LD-01': 4, 'LD-02': 4, 'LD-03': 5, 'LD-04': 4, 'LD-05': 4 }, note: 'Sáng kiến eFAST có sức lan tỏa cấp hệ thống.' }
      ],
      finalScores: { 'LD-01': 4.0, 'LD-02': 4.0, 'LD-03': 4.5, 'LD-04': 4.0, 'LD-05': 4.0 },
      calibrationNote: 'Hội đồng thống nhất cao: Ứng viên vượt chuẩn ở toàn bộ 5/5 Năng lực Lãnh đạo, đặc biệt Đổi mới sáng tạo đạt 4.5 (tiên phong lan tỏa). Đề xuất đưa vào nhóm Ready Now Top 500.'
    },
    {
      id: 'VTB-2026-0845',
      candidateName: 'Phạm Hoàng Nam',
      currentRole: 'Nhân viên',
      targetPosition: 'NV',
      businessUnit: 'Khách hàng Bán lẻ (KHBL)',
      assessmentPurpose: 'Phó phòng (Hiện tại: Nhân viên → +1 bậc)',
      date: '06/12/2026 · 14:30',
      kpiRating: 'A',
      status: 'SCHEDULED',
      redFlags: [],
      starlNotes: {},
      assessors: [],
      finalScores: null,
      calibrationNote: ''
    }
  ]
};
