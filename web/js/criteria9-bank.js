/* ==========================================================================
   VIETINBANK BEI STUDIO — 9 WEIGHTED EVALUATION CRITERIA MODULE (100.00%)
   Master Recruiter Multi-Dimensional Edition (6 Distinct Angles × 9 Criteria)
   - Exact 9 Criteria from Official VietinBank Scoring Sheet (Images 1 & 2):
     8 criteria × 11.11% + 1 criterion × 11.12% = 100.00%
   - Exact 5-Point Rating Scale (Image 3):
     1 điểm: Hoàn toàn không thể hiện hành vi
     2 điểm: Có thể hiện 1 phần của hành vi
     3 điểm: Thể hiện trọn vẹn hành vi và mang đến kết quả
     4 điểm: Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị
     5 điểm: Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị
             và có sự chia sẻ cho đơn vị khác cùng thực hiện
   - 9 Criteria × 6 relatable, conversational, multi-dimensional BEI angles
     = 54 unique Lead BEI questions × 4 tailored probes = 216 probes
     + 54 question-specific Green / Yellow / Red Expert Decoding Guides!
   - Zero-Overlap Candidate Deck Allocator (#C1..#C6):
     #C1 ([0,2,4]) vs #C2 ([1,3,5]) = 0% overlapping questions across all 9 criteria!
   ========================================================================== */

window.VTB_CRITERIA9 = (function () {
  const DECK_PATTERNS = [
    [0, 2, 4], // #C1: Góc A, C, E (0% overlap with #C2)
    [1, 3, 5], // #C2: Góc B, D, F (0% overlap with #C1)
    [2, 5, 0], // #C3: Góc C, F, A
    [3, 0, 1], // #C4: Góc D, A, B
    [4, 1, 2], // #C5: Góc E, B, C
    [5, 4, 3]  // #C6: Góc F, E, D
  ];

  const DECK_CODES = ['#C1', '#C2', '#C3', '#C4', '#C5', '#C6'];

  const SCALE_5 = [
    {
      score: 1,
      title: '1 điểm',
      official: 'Hoàn toàn không thể hiện hành vi',
      shortTag: 'Không thể hiện'
    },
    {
      score: 2,
      title: '2 điểm',
      official: 'Có thể hiện 1 phần của hành vi',
      shortTag: 'Thể hiện 1 phần'
    },
    {
      score: 3,
      title: '3 điểm',
      official: 'Thể hiện trọn vẹn hành vi và mang đến kết quả',
      shortTag: 'Trọn vẹn · Có kết quả'
    },
    {
      score: 4,
      title: '4 điểm',
      official: 'Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị',
      shortTag: 'Vượt trội cho đơn vị'
    },
    {
      score: 5,
      title: '5 điểm',
      official: 'Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị và có sự chia sẻ cho đơn vị khác cùng thực hiện',
      shortTag: 'Vượt trội & Chia sẻ đơn vị khác'
    }
  ];

  function q(id, perspective, lead, p1, p2, p3, p4, green, yellow, red) {
    return {
      id,
      perspective,
      lead,
      probes: [
        { tag: 'Phễu S–T', text: p1 },
        { tag: 'Tôi hóa A', text: p2 },
        { tag: 'Kiểm chứng R', text: p3 },
        { tag: 'Chia sẻ 4–5đ / L', text: p4 }
      ],
      evalGuide: { green, yellow, red }
    };
  }

  const CRITERIA = [
    {
      id: 'C9-01',
      order: 1,
      weight: 11.11,
      competencyGroup: 'Tầm nhìn chiến lược',
      title: 'Đề xuất được mục tiêu, kế hoạch, chương trình hành động, xác định được thứ tự ưu tiên các nhiệm vụ cho nhóm/cá nhân',
      rubric: {
        1: 'Chỉ chờ giao việc từng đầu mục, không đề xuất mục tiêu/kế hoạch; làm việc dàn trải, không phân biệt được việc quan trọng và việc gấp.',
        2: 'Có lập danh sách công việc nhưng thiếu mục tiêu rõ hoặc chưa xác định được thứ tự ưu tiên khi phát sinh nhiều nhiệm vụ song song.',
        3: 'Chủ động đề xuất mục tiêu, kế hoạch, chương trình hành động rõ ràng, sắp xếp thứ tự ưu tiên hợp lý cho nhóm/cá nhân và hoàn thành đúng kết quả cam kết.',
        4: 'Kế hoạch sắc bén, phân bổ ưu tiên nguồn lực tối ưu trước biến động, mang lại kết quả thực hiện vượt trội cho cả đơn vị.',
        5: 'Tạo kết quả vượt trội cho đơn vị, đồng thời chuẩn hóa phương pháp lập kế hoạch/ưu tiên nhiệm vụ và chia sẻ sang phòng/đơn vị khác cùng áp dụng.'
      },
      questions: [
        q('C9-01-A', 'Góc A · Khởi đầu quý với chỉ tiêu mới',
          'Bạn hãy kể lại một đầu quý hoặc đợt cao điểm bạn chủ động ngồi xây dựng mục tiêu, chương trình hành động và sắp xếp thứ tự ưu tiên cho nhóm/mảng việc thay vì chỉ chờ phân bổ từng đầu mục từ trên xuống.',
          'Bạn dựa vào dữ liệu thực tế nào của phòng/khách hàng để đề xuất bộ mục tiêu và lộ trình đó?',
          'Chính xác bạn dùng tiêu chí nào để xếp đâu là việc ưu tiên số 1, đâu là việc chấp nhận dời lại?',
          'Kết thúc giai đoạn đó, nhóm/cá nhân bạn đạt bao nhiêu % kế hoạch so với mặt bằng chung của đơn vị?',
          'Mẫu kế hoạch hay cách sắp xếp ưu tiên đó có được bạn chia sẻ sang phòng/đơn vị khác cùng dùng không?',
          'Chủ động đề xuất mục tiêu dựa trên số liệu, thứ tự ưu tiên sắc nét, đạt hoặc vượt kết quả cam kết.',
          'Có lập danh sách việc nhưng thiếu căn cứ ưu tiên rõ hoặc chưa chứng minh được kết quả đo lường.',
          'Thụ động chờ giao từng việc, làm dàn trải hoặc chỉ kể lý thuyết "cần lập kế hoạch".'),
        q('C9-01-B', 'Góc B · Lăng kính Đội ngũ khi việc chồng chéo (360°)',
          'Bạn hãy chia sẻ một tuần mà anh em trong nhóm quay cuồng vì quá nhiều đầu việc gấp đổ về cùng lúc; nếu hỏi lại họ hôm nay, họ sẽ kể bạn đã gỡ rối và sắp xếp lại thứ tự ưu tiên ra sao?',
          'Dấu hiệu nào khiến bạn nhận ra nhóm đang bị quá tải và tốn công vào những việc ít giá trị?',
          'Trong buổi họp gỡ rối, chính xác bạn đã nói và thương lượng lại mốc hạn các đầu việc như thế nào?',
          'Sau khi sắp xếp lại, tỷ lệ hoàn thành đúng hạn và tinh thần đội ngũ chuyển biến cụ thể thế nào?',
          'Bạn đã đặt ra nguyên tắc ưu tiên chung nào để các đợt cao điểm sau nhóm tự chủ hơn?',
          'Nhạy bén phát hiện tắc nghẽn, sắp xếp lại ưu tiên mạch lạc tạo đồng thuận cao và kết quả rõ rệt.',
          'Chỉ động viên anh em tăng ca làm hết mà không dám cắt bỏ hay dời lịch việc ít quan trọng.',
          'Đùn đẩy thêm áp lực cho đội ngũ, để rối loạn ưu tiên gây trễ việc trọng tâm.'),
        q('C9-01-C', 'Góc C · Nói "Không" trước yêu cầu chen ngang',
          'Bạn hãy kể lại một lần bạn đang chạy kế hoạch trọng tâm thì phát sinh một yêu cầu đột xuất từ bên ngoài hoặc phòng khác; bạn đã cân nhắc và quyết định ưu tiên cái nào, từ chối/dời cái nào?',
          'Tác động nếu bạn nhận ngay việc chen ngang đó lên mục tiêu chính của nhóm là gì?',
          'Bạn đã trao đổi thẳng thắn với bên yêu cầu và cấp trên thế nào để bảo vệ thứ tự ưu tiên mà vẫn giữ thiện chí?',
          'Cuối cùng cả hai đầu việc được xử lý kết quả ra sao?',
          'Kinh nghiệm bảo vệ trọng tâm đó giúp bạn rút ra nguyên tắc quản lý thời gian nào?',
          'Biết phân biệt việc quan trọng vs việc ồn ào, thương lượng văn minh, bảo toàn được mục tiêu chính.',
          'Nhận hết việc vì cả nể dẫn tới quá tải hoặc từ chối cứng nhắc gây căng thẳng phối hợp.',
          'Bỏ dở mục tiêu trọng tâm để chạy theo việc sự vụ phát sinh.'),
        q('C9-01-D', 'Góc D · Kế hoạch vỡ nhịp giữa chừng',
          'Bạn hãy trình bày một trường hợp kế hoạch ban đầu của bạn bị phá sản giữa đường vì thay đổi chỉ tiêu, biến động thị trường hoặc thiếu hụt nhân sự; bạn đã xoay trục kế hoạch lại như thế nào?',
          'Áp lực lớn nhất lúc buộc phải cắt bỏ một đầu việc đã đầu tư công sức là gì?',
          'Trong 48 giờ đầu khi kế hoạch lệch nhịp, bạn đã điều chỉnh thứ tự ưu tiên và thuyết phục cấp trên ra sao?',
          'Phương án điều chỉnh đó giúp cứu vãn chính xác bao nhiêu % mục tiêu trọng yếu?',
          'Nhìn lại, có quyết định ưu tiên nào khi đó khiến bạn muốn làm khác đi nếu gặp lại không?',
          'Phản ứng nhanh, dám cắt bỏ việc không hiệu quả, tái lập kế hoạch mới khả thi và giữ vững kết quả.',
          'Nhận ra độ lệch chậm, đợi sếp chỉ đạo mới sửa kế hoạch.',
          'Hoang mang bỏ cuộc hoặc cố chạy theo kế hoạch cũ dù biết chắc không đạt.'),
        q('C9-01-E', 'Góc E · Đột phá trong nguồn lực chật hẹp',
          'Bạn hãy chia sẻ một chương trình hành động do bạn thiết kế trong điều kiện thiếu người hoặc thời gian rất ngắn nhưng vẫn tạo ra kết quả vượt trội nhờ chọn đúng điểm rơi ưu tiên.',
          'Điểm khác biệt lớn nhất trong cách bạn thiết kế chương trình này so với cách làm truyền thống là gì?',
          'Đâu là "20% đầu việc tạo 80% kết quả" mà bạn đã nhìn ra và dồn toàn lực vào đó?',
          'Kết quả vượt trội mang lại cho đơn vị cụ thể là những con số nào?',
          'Chương trình đó có thể áp dụng lại cho các giai đoạn ít nguồn lực sau này như thế nào?',
          'Tư duy đòn bẩy sắc sảo, thiết kế chương trình tinh gọn nhưng mang lại kết quả vượt trội cho đơn vị.',
          'Kể nhiều về sự vất vả thiếu nguồn lực nhưng chưa làm rõ tư duy chọn điểm đột phá.',
          'Lấy lý do thiếu người/thiếu thời gian để hạ thấp mục tiêu hoặc không lập kế hoạch.'),
        q('C9-01-F', 'Góc F · Chuẩn hóa & Chia sẻ mô hình lập kế hoạch',
          'Bạn hãy kể lại một bộ công cụ lập kế hoạch, lịch trình hành động hoặc bảng phân bổ ưu tiên do bạn xây dựng cho nhóm hiệu quả đến mức phòng/đơn vị khác xin áp dụng theo.',
          'Vấn đề lặp lại nào trước đây của nhóm khiến bạn quyết định chuẩn hóa cách lập kế hoạch đó?',
          'Bạn đã trực tiếp đóng gói biểu mẫu và hướng dẫn các phòng/đơn vị bạn triển khai ra sao?',
          'Hiệu quả tăng năng suất hoặc tỷ lệ hoàn thành chỉ tiêu tại đơn vị bạn và đơn vị bạn chia sẻ là bao nhiêu?',
          'Nếu lên vị trí cao hơn, bạn sẽ nâng cấp hệ thống lập kế hoạch này cho quy mô lớn hơn thế nào?',
          'Đạt trọn vẹn Điểm 5: phương pháp bài bản mang lại kết quả vượt trội cho đơn vị và chia sẻ thực chất sang đơn vị khác.',
          'Có biểu mẫu tốt cho cá nhân/nhóm nhỏ nhưng chưa lan tỏa được sang đơn vị khác.',
          'Làm việc cảm tính, không có thói quen chuẩn hóa hay chia sẻ phương pháp làm việc.')
      ]
    },
    {
      id: 'C9-02',
      order: 2,
      weight: 11.11,
      competencyGroup: 'Tầm nhìn chiến lược',
      title: 'Giám sát kết quả thực hiện và hỗ trợ giải quyết vướng mắc cùng thành viên trong phòng/nhóm',
      rubric: {
        1: 'Giao việc xong bỏ mặc, không theo dõi tiến độ; chỉ biết sự cố khi đã quá hạn hoặc để mặc nhân viên tự xoay xở.',
        2: 'Có hỏi thăm tiến độ nhưng rời rạc, thụ động; khi có vướng mắc thường chỉ thúc ép hoặc làm hộ thay vì cùng tháo gỡ.',
        3: 'Thiết lập cơ chế giám sát tiến độ rõ ràng, phát hiện kịp thời và trực tiếp hỗ trợ thành viên tháo gỡ vướng mắc để đạt kết quả.',
        4: 'Giám sát chủ động bằng chỉ báo sớm, xử lý dứt điểm nhiều nút thắt khó giúp phòng/đơn vị đạt kết quả vượt trội.',
        5: 'Đạt kết quả vượt trội cho đơn vị nhờ cơ chế giám sát/hỗ trợ bài bản và chia sẻ bộ công cụ theo dõi đó cho đơn vị khác cùng áp dụng.'
      },
      questions: [
        q('C9-02-A', 'Góc A · Bám sát tiến độ & Xắn tay gỡ nút thắt',
          'Bạn hãy kể lại một nhiệm vụ hoặc chỉ tiêu quan trọng nơi bạn vừa theo sát tiến độ thực hiện, vừa trực tiếp ngồi cùng thành viên trong phòng tháo gỡ một vướng mắc hóc búa ngay trước hạn.',
          'Bạn đặt những mốc kiểm tra (checkpoint) nào để phát hiện ra vướng mắc trước khi bị trễ hạn?',
          'Cụ thể bạn đã cùng thành viên gỡ vướng thế nào để họ vẫn làm chủ việc chứ không ỷ lại chờ bạn làm thay?',
          'Thời gian xử lý rút ngắn bao nhiêu và kết quả cuối cùng của nhóm đạt mức nào?',
          'Kinh nghiệm xử lý vướng mắc đó có được tổng hợp thành hướng dẫn chia sẻ cho phòng/đơn vị khác không?',
          'Có mốc kiểm soát sớm, hỗ trợ trúng điểm tắc mà vẫn giữ quyền chủ động của nhân viên, về đích đúng kết quả.',
          'Phát hiện muộn sát giờ chót rồi phải nhảy vào làm thay toàn bộ cho nhân viên.',
          'Giao việc xong không theo dõi, đến khi hỏng việc mới trách nhân viên.'),
        q('C9-02-B', 'Góc B · Phát hiện nhân sự "giấu khó" (360°)',
          'Bạn hãy chia sẻ một lần một thành viên trong nhóm gặp bế tắc nhưng ngại không dám báo vì sợ bị chê kém; bạn đã nhận ra dấu hiệu bất thường đó thế nào và giúp họ mở lòng tháo gỡ ra sao?',
          'Tín hiệu nhỏ nào trên tiến độ hoặc thái độ làm việc khiến bạn nghi ngờ họ đang gặp vướng?',
          'Trong buổi nói chuyện riêng, bạn đã mở lời bằng câu gì để họ yên tâm chia sẻ thật?',
          'Vướng mắc được gỡ ra sao và sau lần đó thói quen chủ động báo cáo của họ thay đổi thế nào?',
          'Bạn làm thế nào để vừa theo sát tiến độ vừa không khiến anh em cảm giác bị "soi mói vi mô"?',
          'Tinh tế nhận diện sớm khó khăn ẩn, tạo an toàn tâm lý, tháo gỡ dứt điểm và nâng tính chủ động nhân sự.',
          'Chỉ hỏi qua loa "xong chưa?" khiến nhân viên ngại nói thật cho đến khi vỡ tiến độ.',
          'Quản lý theo kiểu quát mắng/gây áp lực khiến nhân viên sợ và giấu lỗi.'),
        q('C9-02-C', 'Góc C · Khơi thông điểm tắc liên phòng ban',
          'Bạn hãy trình bày một tình huống hồ sơ hoặc công việc của nhân viên phòng bạn bị kẹt ở khâu phối hợp với bộ phận khác (như Thẩm định, Pháp chế, Hỗ trợ tín dụng, CNTT); bạn đã đứng ra giám sát và gỡ nút thắt ra sao?',
          'Nút thắt thật sự nằm ở hồ sơ của nhóm mình hay ở quy trình phối hợp giữa hai bên?',
          'Trực tiếp bạn đã làm việc với đầu mối phòng đối tác thế nào để giải quyết nhanh mà vẫn giữ quan hệ tốt?',
          'Hồ sơ/dự án về đích đúng hạn không và mang lại kết quả cụ thể gì cho khách hàng/đơn vị?',
          'Sau sự việc, hai phòng có thống nhất cơ chế phối hợp chuẩn để chia sẻ áp dụng chung không?',
          'Chủ động đứng mũi chịu sào khơi thông điểm tắc liên phòng, hợp tác xây dựng và đưa việc về đích an toàn.',
          'Đẩy nhân viên tự đi giải quyết hoặc gửi email đổ lỗi qua lại giữa các phòng ban.',
          'Chấp nhận chậm tiến độ và đổ hoàn toàn tại phòng ban khác.'),
        q('C9-02-D', 'Góc D · Bài học từ một lần giám sát bị "lọt lưới"',
          'Bạn hãy kể thật một lần một đầu việc quan trọng của nhóm bị trễ hạn hoặc phát sinh lỗi dù bạn nghĩ mọi thứ vẫn ổn; vì sao hệ thống theo dõi của bạn bị lọt ca đó và bạn đã sửa lại cách giám sát ra sao?',
          'Điểm mù nào trong cách kiểm soát tiến độ cũ khiến sự cố bị che khuất tới phút cuối?',
          'Ngay khi phát hiện, bạn đã xử lý hậu quả cùng thành viên và bổ sung lớp kiểm soát mới nào?',
          'Sau khi sửa cách giám sát, tỷ lệ lỗi/trễ hạn của phòng giảm xuống mức nào?',
          'Bài học xương máu đó giúp bạn điều chỉnh tần suất bám việc với từng nhóm nhân sự (mới vs kỳ cựu) ra sao?',
          'Thẳng thắn nhận trách nhiệm giám sát, sửa được nguyên nhân hệ thống giúp giảm rõ sai sót về sau.',
          'Đổ toàn bộ lỗi cho nhân sự làm ẩu, chưa nhìn lại lỗ hổng trong cơ chế theo dõi của mình.',
          'Né tránh kể thất bại hoặc không hề thay đổi cách theo dõi sau sự cố.'),
        q('C9-02-E', 'Góc E · Sáng tạo nhịp giao ban & bảng theo dõi nhanh',
          'Bạn hãy chia sẻ cách bạn cải tiến một nhịp giám sát mới (như giao ban đứng 15 phút đầu ngày, bảng theo dõi đèn xanh–vàng–đỏ, checklist cảnh báo) giúp phát hiện vướng mắc ngay trong ngày thay vì chờ cuối tháng.',
          'Cách theo dõi trước đây có bất cập gì khiến phòng hay bị dồn việc vào cuối kỳ?',
          'Bạn đã thiết kế công cụ/nhịp giao ban đó sao cho gọn nhẹ để anh em không thấy phiền vì báo cáo?',
          'Tỷ lệ hồ sơ tồn đọng hoặc thời gian xử lý vướng mắc cải thiện chính xác bao nhiêu %?',
          'Nhịp giám sát gọn nhẹ đó mang lại lợi ích nổi bật nhất nào cho kết quả chung của đơn vị?',
          'Sáng tạo cơ chế giám sát nhẹ nhàng, trực quan, xử lý vướng mắc theo ngày tạo chuyển biến hiệu suất rõ.',
          'Tạo thêm biểu mẫu báo cáo rườm rà khiến nhân viên tốn thời gian làm thủ tục hơn làm việc thật.',
          'Không có công cụ theo dõi, chỉ nhớ bằng trí nhớ hoặc chờ cuối tháng tổng kết.'),
        q('C9-02-F', 'Góc F · Lan tỏa công cụ giám sát sang đơn vị khác',
          'Bạn hãy kể lại một cách thức giám sát tiến độ hoặc bộ cẩm nang xử lý vướng mắc do phòng/nhóm bạn xây dựng đạt hiệu quả vượt trội và đã được bạn chia sẻ cho phòng/chi nhánh khác cùng triển khai.',
          'Điểm ưu việt nào của bộ công cụ đó khiến các đơn vị khác muốn xin về áp dụng?',
          'Bạn đã dành thời gian chia sẻ, hướng dẫn tinh chỉnh cho đơn vị bạn ra sao?',
          'Kết quả vượt trội về SLA, tỷ lệ đúng hạn hoặc chất lượng công việc đo được tại đơn vị là bao nhiêu?',
          'Bạn nhận lại được góp ý cải tiến nào từ đơn vị bạn sau khi chia sẻ?',
          'Đạt trọn vẹn Điểm 5: cơ chế giám sát mang lại kết quả vượt trội cho đơn vị và chia sẻ thành công sang đơn vị khác.',
          'Có kết quả tốt trong phòng nhưng chỉ giữ dùng nội bộ, chưa chia sẻ nhân rộng.',
          'Chưa xây dựng được cơ chế giám sát bài bản nào đáng chú ý.')
      ]
    },
    {
      id: 'C9-03',
      order: 3,
      weight: 11.11,
      competencyGroup: 'Phát triển đội ngũ',
      title: 'Đào tạo, hướng dẫn các thành viên trong phòng/nhóm để cải thiện kết quả công việc',
      rubric: {
        1: 'Không dành thời gian đào tạo, hướng dẫn; giữ kinh nghiệm cho riêng mình hoặc chỉ phê bình khi nhân viên làm sai.',
        2: 'Có hướng dẫn mang tính sự vụ khi bị hỏi, thiếu bài bản; kết quả công việc của người được hướng dẫn chưa cải thiện rõ.',
        3: 'Chủ động đào tạo, kèm cặp có phương pháp cho thành viên trong phòng/nhóm, giúp họ cải thiện rõ rệt kết quả công việc.',
        4: 'Áp dụng đa dạng phương pháp đào tạo (on-the-job, coaching, case study) giúp nhiều thành viên bứt phá hiệu suất vượt trội cho đơn vị.',
        5: 'Xây dựng tài liệu/chương trình đào tạo hiệu quả vượt trội cho đơn vị và chia sẻ giảng dạy hoặc nhân rộng cho các đơn vị khác cùng thực hiện.'
      },
      questions: [
        q('C9-03-A', 'Góc A · Kèm cặp 1-1 "vực dậy" nhân sự hụt kết quả',
          'Bạn hãy kể lại một trường hợp thành viên trong phòng từng có kết quả thấp hoặc hay mắc lỗi nghiệp vụ mà bạn trực tiếp kèm cặp giúp họ lột xác rõ rệt.',
          'Bạn đã quan sát và chẩn đoán thế nào để biết họ hụt đúng kỹ năng nào cần gỡ trước tiên?',
          'Bạn đã áp dụng cách kèm cặp cụ thể nào (ngồi làm mẫu, đóng vai tình huống, sửa từng hồ sơ) trong bao lâu?',
          'Chỉ số hiệu suất hoặc tỷ lệ sai sót của nhân sự đó trước và sau kèm cặp thay đổi chính xác bao nhiêu %?',
          'Bộ tình huống kèm cặp đó có được bạn đóng gói lại cho cả phòng hoặc đơn vị khác tham khảo không?',
          'Chẩn đoán trúng lỗ hổng kỹ năng, kèm cặp kiên trì có lộ trình, chứng minh được bước nhảy vọt bằng con số.',
          'Chỉ nhắc nhở chung chung "em phải cẩn thận hơn" hoặc sửa bài hộ mà không hướng dẫn phương pháp.',
          'Bỏ mặc nhân sự yếu hoặc vội đánh giá kém để xin điều chuyển thay vì đào tạo.'),
        q('C9-03-B', 'Góc B · Dạy hai người có phong cách học trái ngược (360°)',
          'Bạn hãy chia sẻ một lần bạn hướng dẫn cùng một nghiệp vụ mới cho hai người hoàn toàn khác nhau — ví dụ một anh chị kỳ cựu ngại công nghệ và một bạn trẻ mới vào nghề; bạn đã điều chỉnh cách dạy riêng cho từng người ra sao?',
          'Sự khác biệt lớn nhất trong tâm lý và tốc độ tiếp thu của hai người đó là gì?',
          'Bạn đã thiết kế cách truyền đạt và bài tập thực hành riêng cho từng người như thế nào?',
          'Sau khi được hướng dẫn, kết quả áp dụng vào công việc thực tế của cả hai người đạt mức nào?',
          'Bạn rút ra nguyên tắc gì khi đào tạo đội ngũ đa thế hệ tại VietinBank?',
          'Linh hoạt cá nhân hóa phương pháp đào tạo theo từng đối tượng, tôn trọng người học và đều ra kết quả thật.',
          'Dạy một kiểu rập khuôn giống nhau cho tất cả, không để ý người học có hiểu thực sự không.',
          'Thiếu kiên nhẫn, chỉ chọn hướng dẫn người nhanh nhẹn và bỏ rơi người tiếp thu chậm.'),
        q('C9-03-C', 'Góc C · Dẫn dắt học qua ca thực tế căng thẳng (On-the-job)',
          'Bạn hãy kể lại một lần bạn dẫn theo một nhân sự ít kinh nghiệm đi gặp khách hàng khó hoặc xử lý một hồ sơ phức tạp để vừa giải quyết việc vừa đào tạo thực chiến ngay trên hiện trường.',
          'Trước buổi gặp/xử lý đó, bạn đã giao vai trò cụ thể nào cho nhân sự đó thay vì để họ chỉ ngồi nghe?',
          'Khi họ lúng túng giữa chừng, bạn đã hỗ trợ khéo léo thế nào và sau buổi làm việc đã góp ý (debrief) ra sao?',
          'Ở những ca tương tự sau đó, nhân sự đó đã tự đứng ra xử lý đạt kết quả gì?',
          'Cách đào tạo thực chiến (70-20-10) này bạn duy trì thường xuyên trong nhóm như thế nào?',
          'Thiết kế trải nghiệm học thực chiến có chuẩn bị trước – đỡ nhịp đúng lúc – rút kinh nghiệm sau, giúp nhân sự tự đứng vững.',
          'Cho đi cùng cho có mặt rồi mình làm hết từ đầu đến cuối, không có bước phản hồi rút kinh nghiệm.',
          'Ngại dẫn nhân sự mới đi cùng vì sợ mất thời gian hoặc sợ hỏng việc.'),
        q('C9-03-D', 'Góc D · Khi đã dạy rất kỹ nhưng nhân sự vẫn lặp lỗi',
          'Bạn hãy trình bày một tình huống bạn đã bỏ công hướng dẫn rất kỹ nhưng nhân viên vẫn lặp lại lỗi cũ hoặc kết quả chưa nhích lên; bạn đã tìm nguyên nhân và đổi cách đào tạo như thế nào?',
          'Lúc đó bạn tự kiểm tra xem vướng mắc nằm ở cách dạy của mình hay ở kỹ năng/động lực của nhân viên?',
          'Bạn đã đổi sang phương pháp hướng dẫn mới nào và đặt mốc kiểm tra tiến bộ ra sao?',
          'Kết quả sau khi đổi phương pháp chuyển biến cụ thể thế nào?',
          'Khi nào bạn nhận ra một vấn đề không chỉ giải bằng đào tạo mà cần cách quản trị khác?',
          'Biết tự soi lại phương pháp đào tạo của chính mình, linh hoạt đổi cách tiếp cận để tạo chuyển biến thật.',
          'Cứ lặp lại đúng một cách giải thích cũ nhiều lần rồi nản lòng.',
          'Mất bình tĩnh chỉ trích cá nhân hoặc bỏ mặc không kèm tiếp.'),
        q('C9-03-E', 'Góc E · Khởi xướng hình thức học tập nội bộ sáng tạo',
          'Bạn hãy chia sẻ một hình thức đào tạo nội bộ sáng tạo do bạn khởi xướng tại phòng (như 20 phút học từ ca sai sót, ghép đôi buddy, thư viện mẹo nghiệp vụ ngắn) giúp nâng mặt bằng cả đội ngũ.',
          'Vấn đề thực tế nào khiến bạn thấy cách đọc văn bản/học lý thuyết truyền thống không hiệu quả?',
          'Bạn duy trì hoạt động học tập đó đều đặn ra sao giữa lịch kinh doanh bận rộn?',
          'Năng suất, chất lượng hồ sơ hoặc kết quả bán hàng của cả phòng tăng trưởng cụ thể bao nhiêu %?',
          'Hoạt động đó tạo ra sự thay đổi văn hóa học hỏi trong phòng như thế nào?',
          'Sáng tạo mô hình học tập thực chiến, gọn nhẹ, duy trì đều đặn và nâng bật kết quả chung của cả phòng.',
          'Chỉ tổ chức 1–2 buổi phong trào rồi dừng, chưa gắn với cải thiện kết quả công việc.',
          'Coi đào tạo là việc riêng của Trường ĐT&PTNNL, phòng không cần tự tổ chức.'),
        q('C9-03-F', 'Góc F · Đóng gói tài liệu & Giảng dạy lan tỏa đơn vị khác',
          'Bạn hãy kể lại một bộ tài liệu hướng dẫn, bộ case study hoặc chuyên đề đào tạo do bạn xây dựng mang lại kết quả vượt trội tại phòng và đã được mời chia sẻ/giảng dạy cho phòng hoặc chi nhánh khác.',
          'Điểm thực chiến nào trong tài liệu/bài giảng của bạn khiến các đơn vị khác đánh giá cao?',
          'Bạn đã trực tiếp biên soạn và chia sẻ giảng dạy cho bao nhiêu lượt cán bộ ở đơn vị khác?',
          'Hiệu quả cải thiện công việc tại đơn vị bạn và phản hồi từ các đơn vị được chia sẻ cụ thể ra sao?',
          'Bạn dự định mở rộng chương trình đào tạo nội bộ này thế nào nếu nhận trọng trách lớn hơn?',
          'Đạt trọn vẹn Điểm 5: vừa đào tạo tạo kết quả vượt trội tại đơn vị vừa đóng gói chia sẻ/giảng dạy cho đơn vị khác.',
          'Có tài liệu hay nhưng chỉ lưu hành hẹp trong nhóm, chưa chủ động chia sẻ rộng.',
          'Có tâm lý giấu nghề, ngại chia sẻ bí quyết chuyên môn cho đồng nghiệp.')
      ]
    },
    {
      id: 'C9-04',
      order: 4,
      weight: 11.11,
      competencyGroup: 'Phát triển đội ngũ',
      title: 'Chủ động tìm hiểu nhu cầu phát triển của các cán bộ trong phòng/nhóm để hỗ trợ cho cán bộ phát huy thế mạnh và có cơ hội phát triển nghề nghiệp phù hợp',
      rubric: {
        1: 'Không quan tâm đến nguyện vọng, thế mạnh hay định hướng nghề nghiệp của cán bộ; phân công việc hoàn toàn theo tiện lợi trước mắt.',
        2: 'Chỉ hỏi qua loa trong kỳ đánh giá cuối năm, chưa có hành động cụ thể hỗ trợ phát huy thế mạnh hoặc lộ trình nghề nghiệp.',
        3: 'Chủ động tìm hiểu nhu cầu phát triển, giao việc đúng thế mạnh và hỗ trợ cán bộ tiếp cận cơ hội phát triển nghề nghiệp mang lại kết quả.',
        4: 'Phát hiện và bồi dưỡng nhiều cán bộ phát huy thế mạnh vượt trội, tạo nguồn cán bộ kế cận chất lượng cao cho đơn vị.',
        5: 'Tạo đội ngũ kế cận xuất sắc vượt trội cho đơn vị và chia sẻ phương pháp đánh giá/phát triển nghề nghiệp cán bộ sang đơn vị khác cùng áp dụng.'
      },
      questions: [
        q('C9-04-A', 'Góc A · Khai phá "viên ngọc thô" đặt đúng chỗ',
          'Bạn hãy kể lại một lần bạn chủ động trò chuyện 1-1 tìm hiểu nguyện vọng của một cán bộ trong phòng và nhận ra họ có một thế mạnh rất hay nhưng đang bị đặt sai việc; bạn đã hỗ trợ họ phát huy ra sao?',
          'Bạn đã khơi gợi thế nào trong buổi trao đổi để họ nói thật sở thích và khát vọng nghề nghiệp?',
          'Bạn đã điều chỉnh mảng việc, giao cơ hội thử sức hoặc đề xuất cấp trên hỗ trợ gì cho họ?',
          'Sau khi đặt đúng sở trường, hiệu suất công việc và bước tiến nghề nghiệp của họ đạt kết quả gì?',
          'Cách bạn tìm hiểu thế mạnh nhân sự đó có được chia sẻ với các quản lý khác trong đơn vị không?',
          'Chủ động lắng nghe sâu, nhận đúng sở trường, sắp xếp việc chuẩn tạo bứt phá cho cả nhân sự lẫn đơn vị.',
          'Chỉ nghe nguyện vọng xong để đó, không có hành động điều chỉnh công việc hay hỗ trợ cụ thể.',
          'Phân công việc theo tiện lợi ngắn hạn, không quan tâm sở trường hay định hướng của cán bộ.'),
        q('C9-04-B', 'Góc B · Thắp lại lửa cho cán bộ giỏi bị chững lại (360°)',
          'Bạn hãy chia sẻ một trường hợp một cán bộ giỏi trong phòng bắt đầu thấy chán nản, chững lại vì chưa thấy ghế thăng tiến ngay trước mắt; bạn đã lắng nghe và mở hướng phát triển mới cho họ thế nào?',
          'Khi chưa có chức danh trống để bổ nhiệm ngay, bạn đã phân tích nhu cầu phát triển thật sự của họ ra sao?',
          'Bạn đã tạo cơ hội mở rộng chiều sâu chuyên môn, tham gia dự án mới hay đề xuất lộ trình nào cho họ?',
          'Cán bộ đó sau đó có giữ được lửa gắn bó và đóng góp kết quả nổi bật gì cho đơn vị?',
          'Bạn cân bằng thế nào giữa khát vọng cá nhân của nhân sự và nhu cầu thực tế của VietinBank?',
          'Hiểu phát triển nghề nghiệp không chỉ là chức danh, tạo đúng bài toán thử thách giúp giữ chân và nâng tầm nhân tài.',
          'Chỉ động viên suông "cố chờ thêm đi" mà không thiết kế cơ hội phát triển thực chất.',
          'Thờ ơ để nhân sự giỏi nguội lạnh hoặc xin nghỉ/chuyển đi rồi mới tiếc.'),
        q('C9-04-C', 'Góc C · Ủng hộ nhân sự giỏi lên vị trí cao hơn (dù phòng hụt người)',
          'Bạn hãy trình bày một tình huống một cán bộ xuất sắc nhất nhóm bạn có cơ hội thăng tiến hoặc luân chuyển sang đơn vị khác khiến phòng bạn trước mắt bị hụt người gánh KPI; bạn đã chọn ủng hộ hay giữ lại và xử lý thế nào?',
          'Áp lực KPI ngắn hạn lên phòng bạn lúc đó lớn tới mức nào nếu nhân sự đó rời đi?',
          'Trực tiếp bạn đã làm gì để vừa hỗ trợ hết mình cho bước tiến của họ, vừa chuẩn bị người kế cận an toàn cho phòng?',
          'Sau 6 tháng, sự phát triển của cán bộ đó và kết quả hoạt động của phòng bạn đều đạt mức nào?',
          'Quyết định đó đã tạo hiệu ứng tâm lý và uy tín thu hút nhân tài thế nào trong đơn vị?',
          'Đặt sự phát triển của cán bộ và lợi ích dài hạn VietinBank lên trên cục bộ phòng, có kế hoạch kế cận bài bản.',
          'Ngần ngại trì hoãn hồ sơ luân chuyển của nhân sự vì sợ ảnh hưởng chỉ tiêu quý của phòng.',
          'CỜ ĐỎ: Tìm cách cản trở hoặc "dìm" nhân sự giỏi để giữ lại làm việc cho riêng mình.'),
        q('C9-04-D', 'Góc D · Khi mong muốn của cán bộ chưa khớp năng lực hiện tại',
          'Bạn hãy kể lại một lần một cán bộ bày tỏ mong muốn phát triển lên một vị trí hoặc mảng việc mới nhưng bạn đánh giá họ còn thiếu hụt rõ về năng lực; bạn đã góp ý thẳng thắn và thiết kế lộ trình bù đắp ra sao?',
          'Bạn đã dùng bằng chứng công việc cụ thể nào để họ tâm phục khẩu phục về điểm còn thiếu?',
          'Bạn đã cùng họ lập kế hoạch rèn luyện từng bước (đào tạo, giao việc thử thách) trong bao lâu?',
          'Sau thời gian rèn luyện theo lộ trình đó, họ đã cải thiện và tiến gần mục tiêu nghề nghiệp thế nào?',
          'Bạn làm sao để nói sự thật mất lòng mà không làm tắt đi khát vọng vươn lên của cán bộ?',
          'Góp ý thẳng thắn trên dữ liệu, đồng hành xây lộ trình bù gap cụ thể giúp nhân sự trưởng thành vững chắc.',
          'Nói vòng vo an ủi cho qua chuyện hoặc chê thẳng thừng làm nhân sự nản chí.',
          'Gạt phăng nguyện vọng của nhân sự mà không giải thích hay định hướng cách cải thiện.'),
        q('C9-04-E', 'Góc E · Thiết kế "Bản đồ Thế mạnh" cho cả nhóm',
          'Bạn hãy chia sẻ cách bạn chủ động lập bản đồ thế mạnh và nhu cầu phát triển cho từng thành viên (người mạnh bán hàng, người mạnh phân tích, người mạnh vận hành) để vừa phát triển từng cá nhân vừa giúp cả nhóm cộng hưởng.',
          'Bạn áp dụng cách hỏi hay công cụ gì để hiểu rõ nhu cầu phát triển của từng người mà không bị hình thức?',
          'Bạn rà soát lại lộ trình phát triển với từng cán bộ định kỳ bao lâu một lần và hỗ trợ thực tế những gì?',
          'Có bao nhiêu cán bộ trong nhóm bạn bứt phá KPI hoặc lọt quy hoạch Next Gen / nguồn cán bộ kế cận?',
          'Kết quả chung của đơn vị được hưởng lợi rõ rệt nhất ở điểm nào từ cách bố trí đúng sở trường này?',
          'Quản trị nhân tài bài bản, cá nhân hóa theo thế mạnh tạo lực đẩy hiệu suất vượt trội cho cả đơn vị.',
          'Chỉ hỏi qua loa cuối năm cho đủ thủ tục đánh giá, thiếu theo dõi xuyên suốt.',
          'Đối xử đồng loạt, không nắm rõ thế mạnh riêng của từng thành viên trong phòng.'),
        q('C9-04-F', 'Góc F · Chia sẻ phương pháp phát triển nhân sự sang đơn vị khác',
          'Bạn hãy kể lại một cách thức trao đổi định hướng nghề nghiệp, kèm cặp nguồn kế cận hoặc mô hình phát triển cán bộ do bạn thực hiện rất hiệu quả tại đơn vị và đã chia sẻ cho các phòng/chi nhánh khác áp dụng.',
          'Điểm cốt lõi nào trong cách phát triển cán bộ của bạn tạo ra đội ngũ kế cận chất lượng vượt trội?',
          'Bạn đã chia sẻ biểu mẫu, kinh nghiệm trò chuyện nghề nghiệp (career coaching) cho đồng nghiệp quản lý ở đơn vị khác ra sao?',
          'Tỷ lệ cán bộ phát triển trưởng thành và kết quả vượt trội của đơn vị cụ thể là những con số nào?',
          'Đâu là dấu ấn phát triển con người mà bạn tự hào nhất trong sự nghiệp tại VietinBank?',
          'Đạt trọn vẹn Điểm 5: tạo đội ngũ kế cận vượt trội cho đơn vị và chia sẻ phương pháp sang đơn vị khác cùng thực hiện.',
          'Phát triển tốt nhóm mình nhưng chưa hệ thống hóa để chia sẻ kinh nghiệm cho đơn vị khác.',
          'Chưa có thành tích cụ thể trong việc giúp cán bộ dưới quyền phát triển nghề nghiệp.')
      ]
    },
    {
      id: 'C9-05',
      order: 5,
      weight: 11.11,
      competencyGroup: 'Đổi mới sáng tạo',
      title: 'Nhận diện được thế mạnh nội tại, các rào cản, điểm nghẽn trong hoạt động của phòng/nhóm',
      rubric: {
        1: 'Không nhìn ra thế mạnh hay điểm nghẽn của phòng; làm việc theo thói quen cũ hoặc đổ lỗi hoàn toàn cho yếu tố bên ngoài.',
        2: 'Nêu được một vài khó khăn bề mặt mang tính cảm tính, chưa phân tích được nguyên nhân gốc rễ hoặc thế mạnh nội tại.',
        3: 'Phân tích rõ ràng, có căn cứ cả thế mạnh nội tại lẫn rào cản, điểm nghẽn cốt lõi trong hoạt động phòng/nhóm, làm cơ sở cải thiện hiệu quả.',
        4: 'Chẩn đoán sắc bén các điểm nghẽn mang tính hệ thống giúp phòng/đơn vị khai thác đúng thế mạnh và bứt phá kết quả vượt trội.',
        5: 'Phương pháp chẩn đoán thế mạnh/điểm nghẽn mang lại kết quả vượt trội cho đơn vị và được chia sẻ để các đơn vị khác cùng áp dụng rà soát.'
      },
      questions: [
        q('C9-05-A', 'Góc A · Nhìn thấy "điểm nghẽn ẩn" giữa thói quen cũ',
          'Bạn hãy kể lại một lần bạn rà soát công việc hàng ngày của phòng/nhóm và phát hiện ra một điểm nghẽn cốt lõi ẩn sâu mà lâu nay ai cũng coi là "chuyện bình thường phải thế".',
          'Bạn đã dùng số liệu hay quan sát thực tế nào để chứng minh đó mới là nguyên nhân gốc rễ?',
          'Cùng lúc chỉ ra điểm nghẽn, bạn đã nhìn thấy thế mạnh nội tại nào của phòng có thể tận dụng để khắc phục?',
          'Khi gọi đúng tên điểm nghẽn đó và xử lý, hiệu quả hoạt động của phòng cải thiện chính xác bao nhiêu %?',
          'Khung rà soát điểm nghẽn đó có được chia sẻ cho phòng/đơn vị khác cùng tự kiểm tra không?',
          'Phân tích có dữ liệu, bóc tách trúng nguyên nhân gốc lẫn thế mạnh nội tại, tạo cải thiện đo lường rõ.',
          'Chỉ nêu khó khăn bề mặt kiểu "nhiều hồ sơ quá, thiếu người quá", chưa đào sâu gốc rễ.',
          'Làm việc theo lối mòn cũ, không nhận ra bất cập hoặc đổ toàn bộ tại cơ chế bên ngoài.'),
        q('C9-05-B', 'Góc B · Soi nội bộ qua đôi mắt khách hàng (Outside-In)',
          'Bạn hãy chia sẻ một lần bạn tự đóng vai khách hàng (hoặc phòng ban nội bộ nhận đầu ra của phòng mình) để đi thử lại quy trình và "giật mình" phát hiện ra rào cản lớn nhất nằm ngay trong nội bộ phòng.',
          'Chi tiết trải nghiệm hay lời phàn nàn cụ thể nào đã khiến bạn quyết định soi ngược lại quy trình?',
          'Bạn đã bóc tách từng bước xử lý như thế nào để định vị chính xác khâu gây chờ đợi hay lặp thao tác?',
          'Việc nhận diện đúng điểm nghẽn từ góc nhìn khách hàng giúp rút ngắn thời gian phục vụ/tăng hài lòng bao nhiêu %?',
          'Bạn duy trì thói quen lắng nghe phản hồi nào để điểm nghẽn mới không tích tụ âm thầm?',
          'Tư duy lấy khách hàng làm trung tâm sắc nét, bóc đúng khâu tắc trong nội bộ và mang lại cải thiện rõ.',
          'Chỉ nghe phản hồi khách hàng rồi giải thích biện minh thay vì soi lại quy trình nội bộ.',
          'Không quan tâm trải nghiệm người nhận đầu ra của phòng mình.'),
        q('C9-05-C', 'Góc C · Khai thác thế mạnh bị bỏ quên để lật ngược thế cờ',
          'Bạn hãy kể lại một giai đoạn phòng/nhóm gặp bất lợi về thị trường hoặc sản phẩm, nhưng bạn đã nhận diện ra một thế mạnh nội tại rất đặc trưng của đội ngũ mà lâu nay chưa tận dụng hết để tạo bước bứt phá.',
          'Thế mạnh nội tại đó cụ thể là gì (tệp khách hàng, kỹ năng chuyên sâu, tốc độ phối hợp) và vì sao trước đó bị bỏ quên?',
          'Bạn đã đánh giá điểm mạnh đó bằng dữ liệu nào và đưa vào trọng tâm hành động của phòng ra sao?',
          'Kết quả kinh doanh/vận hành của phòng bật lên bao nhiêu % nhờ đánh đúng thế mạnh nội tại?',
          'Từ kinh nghiệm đó, bạn đánh giá đâu là thế mạnh nội tại lớn nhất của đơn vị mình hiện nay?',
          'Nhìn sâu vào nội lực thay vì than khó bên ngoài, định vị chính xác lợi thế cạnh tranh tạo tăng trưởng nổi bật.',
          'Nói chung chung "phòng tôi đoàn kết, chăm chỉ" mà không gắn được với lợi thế nghiệp vụ cụ thể.',
          'Chỉ tập trung kêu ca rào cản bên ngoài, không nhìn ra năng lực cốt lõi của đội ngũ.'),
        q('C9-05-D', 'Góc D · Phản chứng một lần "bắt nhầm bệnh"',
          'Bạn hãy trình bày một trường hợp ban đầu bạn hoặc tập thể phòng nhận định sai nguyên nhân của một kết quả kém, nhưng sau khi kiểm chứng kỹ dữ liệu đã phát hiện rào cản thật sự nằm ở chỗ hoàn toàn khác.',
          'Giả định sai lúc đầu là gì và con số thực tế nào đã khiến bạn giật mình đảo ngược nhận định?',
          'Bạn đã thẳng thắn thừa nhận nhận định sai đó và dẫn dắt phòng nhìn thẳng vào điểm nghẽn thật thế nào?',
          'Sau khi chuyển hướng gỡ đúng điểm nghẽn thật, kết quả đã đảo chiều cụ thể ra sao?',
          'Bạn rút ra kỷ luật kiểm chứng nào để tránh "bắt nhầm bệnh" theo cảm tính?',
          'Khách quan khoa học, dám phủ nhận giả định cảm tính của chính mình bằng dữ liệu để tìm đúng gốc rễ.',
          'Khăng khăng bảo vệ nhận định cũ hoặc phát hiện sai nhưng ngại nói thẳng trước tập thể.',
          'Chẩn đoán hoàn toàn cảm tính, thiếu kiểm chứng số liệu thực tế.'),
        q('C9-05-E', 'Góc E · Huy động cả phòng cùng "truy tìm điểm nghẽn"',
          'Bạn hãy chia sẻ cách bạn tổ chức một buổi rà soát thực chiến (như phiên "nhặt sạn quy trình" hay SWOT thẳng thắn) để mọi thành viên cùng chỉ ra thế mạnh và rào cản thật sự của phòng.',
          'Bạn tạo không khí cuộc họp thế nào để nhân viên tuyến đầu dám nói thẳng những rào cản nhạy cảm?',
          'Từ hàng loạt ý kiến thu về, bạn dùng tiêu chí nào để lọc ra 2–3 điểm nghẽn chí mạng cần xử lý ngay?',
          'Việc xử lý đúng các điểm nghẽn do tập thể tìm ra mang lại kết quả vượt trội nào cho đơn vị?',
          'Nhân sự tuyến đầu phản ứng ra sao khi thấy những điểm nghẽn họ nêu ra thực sự được giải quyết?',
          'Biết khai thác trí tuệ tuyến đầu, sàng lọc trọng điểm sắc bén và biến chẩn đoán thành kết quả vượt trội.',
          'Tổ chức họp góp ý hình thức nhưng không tổng hợp phân tích hoặc không có hành động tiếp theo.',
          'Độc đoán tự nhận định một chiều, không lắng nghe phản ánh từ người trực tiếp làm việc.'),
        q('C9-05-F', 'Góc F · Chia sẻ bộ tiêu chí chẩn đoán sang đơn vị khác',
          'Bạn hãy kể lại một phương pháp rà soát thế mạnh – điểm nghẽn (bộ câu hỏi kiểm tra sức khỏe phòng, bảng đo nút thắt quy trình) do bạn xây dựng giúp đơn vị bứt phá và đã được chia sẻ sang đơn vị khác cùng áp dụng.',
          'Bộ phương pháp chẩn đoán của bạn giúp phát hiện nhanh loại điểm nghẽn nào nhất?',
          'Bạn đã chia sẻ và hỗ trợ các phòng/chi nhánh khác tự rà soát thực trạng của họ như thế nào?',
          'Kết quả vượt trội về hiệu suất/chất lượng mang lại cho đơn vị bạn và sức lan tỏa ra sao?',
          'Nếu lên vị trí cao hơn, 3 điểm nghẽn đầu tiên bạn muốn dùng bộ công cụ này để kiểm tra ở đơn vị là gì?',
          'Đạt trọn vẹn Điểm 5: phương pháp chẩn đoán sắc bén tạo kết quả vượt trội và được chia sẻ nhân rộng sang đơn vị khác.',
          'Rà soát tốt cho phòng mình nhưng chưa hệ thống thành phương pháp để chia sẻ rộng.',
          'Chưa có tư duy phân tích hệ thống về thế mạnh và điểm nghẽn hoạt động.')
      ]
    },
    {
      id: 'C9-06',
      order: 6,
      weight: 11.11,
      competencyGroup: 'Đổi mới sáng tạo',
      title: 'Đề xuất giải pháp, chương trình thúc đẩy đội ngũ đề xuất các sáng kiến để cải thiện thực trạng và phát huy thế mạnh của phòng/nhóm',
      rubric: {
        1: 'Không có giải pháp cải tiến, không khuyến khích đội ngũ sáng tạo; có xu hướng gạt bỏ ý kiến mới vì ngại thay đổi.',
        2: 'Có kêu gọi nhân viên đóng góp ý kiến nhưng mang tính khẩu hiệu, chưa có chương trình/cơ chế thúc đẩy hoặc ít ý tưởng đi vào thực tế.',
        3: 'Đề xuất giải pháp, chương trình cụ thể khuyến khích đội ngũ đưa ra sáng kiến và triển khai cải thiện thực trạng mang lại kết quả.',
        4: 'Phong trào sáng kiến trong phòng phát triển thực chất, nhiều giải pháp đi vào vận hành tạo kết quả vượt trội cho đơn vị.',
        5: 'Chương trình thúc đẩy sáng kiến và các giải pháp đột phá mang lại kết quả vượt trội cho đơn vị, đồng thời được chia sẻ nhân rộng cho đơn vị khác cùng thực hiện.'
      },
      questions: [
        q('C9-06-A', 'Góc A · Biến "cải tiến" từ khẩu hiệu thành thói quen phòng',
          'Bạn hãy kể lại một chương trình hoặc cơ chế cụ thể do bạn đề xuất để khuyến khích anh em trong phòng mạnh dạn đưa ra sáng kiến cải thiện thực trạng công việc và phát huy thế mạnh.',
          'Trước khi có chương trình đó, vì sao mọi người ít chủ động đề xuất ý tưởng mới?',
          'Cụ thể bạn đã thiết kế cách tiếp nhận, hỗ trợ thử nghiệm và ghi nhận sáng kiến thế nào để ai cũng hào hứng tham gia?',
          'Có bao nhiêu sáng kiến của đội ngũ đi vào thực tế và mang lại giá trị định lượng cụ thể bao nhiêu?',
          'Chương trình thúc đẩy sáng kiến đó có được phòng/đơn vị khác tham khảo triển khai theo không?',
          'Cơ chế thúc đẩy thực chất, rõ quy trình thử nghiệm – ghi nhận, ra nhiều sáng kiến chạy thật có con số hiệu quả.',
          'Chỉ hô hào "mọi người chịu khó sáng tạo nhé" mà không có cơ chế hỗ trợ hay sản phẩm thực tế.',
          'Ngại thay đổi, gạt bỏ ý tưởng của nhân viên với lý do "làm theo cách cũ cho an toàn".'),
        q('C9-06-B', 'Góc B · Nâng đỡ ý tưởng từ nhân sự rụt rè nhất phòng (360°)',
          'Bạn hãy chia sẻ một lần một thành viên vốn ít nói hoặc hay ngại va chạm đã dám nêu ra một ý tưởng cải tiến hay nhờ cách thúc đẩy của bạn; bạn đã đồng hành mài giũa ý tưởng sơ khai đó thành kết quả thật ra sao?',
          'Bạn đã khơi gợi và lắng nghe thế nào để họ vượt qua sự rụt rè và nói ra suy nghĩ của mình?',
          'Khi ý tưởng ban đầu còn nhiều chỗ chưa tròn, bạn đã giúp họ hoàn thiện và bảo vệ trước tập thể ra sao?',
          'Sáng kiến đó tạo ra cải thiện cụ thể nào và bạn đã ghi nhận công sức của họ trước phòng thế nào?',
          'Làm thế nào để giữ không khí "không phán xét ý tưởng non" bền vững trong mọi cuộc họp?',
          'Khơi đúng tiềm năng của nhân sự trầm tính, tôn vinh đúng người đề xuất (không nhận vơ công), đưa ý tưởng thành kết quả thật.',
          'Nghe ý tưởng hay rồi tự lấy làm của mình hoặc chê bai chi tiết khiến nhân sự nản không góp ý nữa.',
          'Chỉ nghe ý kiến từ 1–2 người thân cận, bỏ qua tiếng nói của số đông nhân viên.'),
        q('C9-06-C', 'Góc C · Xử lý khi sáng kiến của nhóm bị phản đối',
          'Bạn hãy trình bày một trường hợp một sáng kiến rất tâm huyết của nhóm bạn bị phản đối hoặc vướng lo ngại về rủi ro/quy trình khi đem ra triển khai; bạn đã điều chỉnh giải pháp và thuyết phục ra sao?',
          'Phản biện xác đáng nhất từ các bên liên quan lúc đó là gì?',
          'Bạn đã đề xuất phương án chạy thí điểm nhỏ (pilot) hoặc chỉnh sửa giải pháp thế nào để giải tỏa lo ngại?',
          'Kết quả sau giai đoạn thí điểm đạt con số nào giúp sáng kiến được phê duyệt chính thức?',
          'Nếu một sáng kiến thử nghiệm không thành công như kỳ vọng, bạn ứng xử với nhóm đề xuất ra sao?',
          'Kiên trì bảo vệ sáng kiến bằng thí điểm có kiểm soát rủi ro, biết lắng nghe phản biện để hoàn thiện giải pháp.',
          'Vừa bị phản biện đã vội bỏ cuộc hoặc khăng khăng làm trái quy định mà không có bước thí điểm.',
          'Bỏ rơi nhóm đề xuất khi gặp khó khăn khiến phong trào sáng kiến tắt lịm.'),
        q('C9-06-D', 'Góc D · Đỡ nhịp một sáng kiến thử nghiệm thất bại',
          'Bạn hãy kể lại một sáng kiến cải tiến do bạn hoặc nhóm triển khai thử nghiệm nhưng kết quả thực tế không như mong đợi; bạn đã tổng kết bài học và giữ lửa sáng tạo cho đội ngũ sau cú vấp đó thế nào?',
          'Kỳ vọng ban đầu của sáng kiến đó là gì và nguyên nhân nào khiến thử nghiệm chưa đạt?',
          'Bạn đã đứng ra chia sẻ trách nhiệm và chuyển hóa bài học thất bại đó thành cải tiến tiếp theo ra sao?',
          'Sáng kiến phiên bản nâng cấp sau đó mang lại kết quả cụ thể gì cho phòng?',
          'Theo bạn, ranh giới giữa "thử nghiệm sáng tạo có kiểm soát" và "làm ẩu gây rủi ro" là gì?',
          'Văn hóa dám thử nghiệm có kiểm soát, không đổ lỗi khi thí điểm chưa đạt, biết học nhanh để cải tiến thắng lợi.',
          'Sợ sai nên chỉ dám đề xuất những thứ quá an toàn, không mang lại giá trị đổi mới.',
          'Trách móc nhân viên khi ý tưởng thử nghiệm không đạt khiến cả phòng sợ không dám đề xuất nữa.'),
        q('C9-06-E', 'Góc E · "Mượn" ý tưởng hay từ ngoài ngành để tạo đột phá',
          'Bạn hãy chia sẻ một lần bạn khuyến khích nhóm học hỏi một mô hình hay từ đơn vị bạn hoặc ngành khác (như bán lẻ, công nghệ, dịch vụ) rồi biến tấu thành chương trình cải tiến phù hợp với thế mạnh của phòng mình.',
          'Nguồn cảm hứng ý tưởng đó đến từ đâu và bạn đã điều chỉnh điểm nào để khớp văn hóa/quy định VietinBank?',
          'Bạn đã tổ chức nhóm nòng cốt trong phòng triển khai từng bước cụ thể như thế nào?',
          'Giá trị vượt trội về doanh thu, tiết kiệm chi phí hoặc tốc độ phục vụ mang lại cho đơn vị là bao nhiêu?',
          'Thói quen học hỏi chéo từ bên ngoài đã mở rộng tư duy cho đội ngũ phòng bạn ra sao?',
          'Tư duy mở, biết chuyển hóa ý tưởng hay thành giải pháp thực tiễn đúng quy định tạo đột phá cho đơn vị.',
          'Sao chép máy móc mô hình nơi khác mà không tinh chỉnh theo đặc thù ngân hàng.',
          'Tư duy đóng kín, cho rằng "ngân hàng khác ngành khác, không học được gì".'),
        q('C9-06-F', 'Góc F · Phong trào sáng kiến nhân rộng ra toàn hệ thống',
          'Bạn hãy kể lại một chương trình thúc đẩy sáng kiến hoặc giải pháp cải tiến xuất sắc từ phòng bạn đã tạo kết quả vượt trội cho đơn vị và được chia sẻ nhân rộng sang các phòng/chi nhánh khác cùng thực hiện.',
          'Sáng kiến tiêu biểu đó giải quyết bài toán lớn nào chung của nhiều đơn vị?',
          'Bạn đã cùng đội ngũ đóng gói tài liệu và chia sẻ hướng dẫn cho các đơn vị khác áp dụng như thế nào?',
          'Đóng góp định lượng tại đơn vị bạn và số lượng đơn vị bạn áp dụng theo là bao nhiêu?',
          'Nếu lên vị trí cao hơn, bạn sẽ làm gì để nhân đôi số lượng sáng kiến thực chất trong toàn đơn vị?',
          'Đạt trọn vẹn Điểm 5: thúc đẩy sáng kiến tạo kết quả vượt trội cho đơn vị và nhân rộng thành công cho đơn vị khác.',
          'Có vài sáng kiến nhỏ lẻ trong phòng nhưng chưa tạo thành chương trình hay sức lan tỏa.',
          'Chưa từng triển khai giải pháp hay chương trình thúc đẩy sáng kiến nào nổi bật.')
      ]
    },
    {
      id: 'C9-07',
      order: 7,
      weight: 11.11,
      competencyGroup: 'Cân bằng rủi ro và phát triển',
      title: 'Theo dõi được các biến động (sự kiện/cảnh báo rủi ro), có phương pháp nhận diện, đánh giá được các cơ hội phát triển và các rủi ro ảnh hưởng đến hoạt động của phòng/ban/mảng nghiệp vụ phụ trách',
      rubric: {
        1: 'Thụ động, không theo dõi biến động thị trường/cảnh báo rủi ro; bị bất ngờ hoàn toàn khi rủi ro xảy ra hoặc bỏ lỡ cơ hội rõ rệt.',
        2: 'Có cập nhật thông tin nhưng rời rạc, đánh giá cơ hội và rủi ro chủ yếu theo cảm tính, chưa có phương pháp hệ thống.',
        3: 'Theo dõi thường xuyên các biến động, có phương pháp nhận diện và đánh giá rõ cả cơ hội phát triển lẫn rủi ro cho mảng phụ trách, mang lại kết quả an toàn.',
        4: 'Hệ thống cảnh báo sớm & đánh giá đa chiều sắc bén giúp đơn vị nắm bắt cơ hội sớm và phòng ngừa rủi ro hiệu quả vượt trội.',
        5: 'Xây dựng phương pháp/bộ chỉ báo nhận diện cơ hội–rủi ro mang lại kết quả vượt trội cho đơn vị và chia sẻ cho các đơn vị khác cùng áp dụng.'
      },
      questions: [
        q('C9-07-A', 'Góc A · Đọc vị biến động thị trường & Chính sách sớm',
          'Bạn hãy kể lại một lần bạn theo dõi sát một biến động lớn về thị trường, lãi suất, ngành hàng hoặc cảnh báo rủi ro mới và kịp thời nhìn ra cả cơ hội tăng trưởng lẫn rủi ro tiềm ẩn cho mảng phụ trách.',
          'Bạn dùng phương pháp, nguồn dữ liệu hay bảng chỉ báo nào để lượng hóa mức độ tác động của biến động đó?',
          'Trực tiếp bạn đã phân nhóm danh mục/khách hàng và đề xuất hành động phòng ngừa lẫn nắm bắt cơ hội gì?',
          'Nhờ nhận diện sớm, phòng/đơn vị đã khai thác thêm bao nhiêu cơ hội và tránh được rủi ro ước tính bao nhiêu?',
          'Bộ chỉ báo theo dõi sớm đó có được chia sẻ cho phòng/chi nhánh khác cùng sử dụng không?',
          'Theo dõi biến động có phương pháp hệ thống, nhìn trọn vẹn 2 mặt cơ hội–rủi ro, mang lại kết quả định lượng rõ.',
          'Có đọc tin tức cập nhật nhưng đánh giá cảm tính, không có bộ tiêu chí phân loại tác động.',
          'Thụ động hoàn toàn, chỉ biết khi sự cố đã xảy ra hoặc Trụ sở chính nhắc tên.'),
        q('C9-07-B', 'Góc B · Chủ động "bắt mạch" trước cả tuyến Kiểm soát (360°)',
          'Bạn hãy chia sẻ một trường hợp phòng bạn tự phát hiện dấu hiệu rủi ro sớm của một nhóm khách hàng hoặc quy trình nghiệp vụ trước cả khi bộ phận Kiểm soát rủi ro hay Kiểm toán nội bộ gửi cảnh báo.',
          'Tín hiệu nhỏ nào trên dòng tiền, hành vi giao dịch hay chứng từ khiến bạn bật chế độ cảnh giác?',
          'Bạn đã xác minh chéo thông tin và chủ động phối hợp với tuyến kiểm soát rủi ro như thế nào?',
          'Chất lượng danh mục (nợ nhóm 2/nợ xấu hoặc tỷ lệ lỗi vận hành) được bảo vệ an toàn ở mức nào?',
          'Bạn đã chuyển hóa dấu hiệu phát hiện đó thành bài học cảnh giác chung cho cả phòng ra sao?',
          'Nhạy bén tuyến 1 cực tốt, chủ động bắt mạch sớm và phối hợp minh bạch với tuyến 2/3, ngăn chặn rủi ro kịp thời.',
          'Thấy dấu hiệu lạ nhưng chần chừ theo dõi thêm cho tới khi tuyến kiểm soát nhắc mới xử lý.',
          'Coi kiểm soát rủi ro là việc của phòng QLRR, mình chỉ lo bán hàng/tác nghiệp.'),
        q('C9-07-C', 'Góc C · Biến sự kiện biến động thành cơ hội phát triển mới',
          'Bạn hãy kể lại một sự kiện biến động mà ban đầu nhiều người chỉ thấy toàn rủi ro và co cụm lại, nhưng nhờ phương pháp phân tích sắc bén bạn vừa khoanh vùng chặt rủi ro vừa tìm thấy cơ hội phát triển mới cho mảng phụ trách.',
          'Phương pháp phân tích của bạn khác với góc nhìn phổ thông lúc đó ở điểm mấu chốt nào?',
          'Bạn đã thiết lập điều kiện sàng lọc và rào chắn an toàn nào để khai thác cơ hội đó hoàn toàn trong khẩu vị rủi ro?',
          'Mức tăng trưởng vượt trội và tỷ lệ an toàn thực tế đạt được cho đơn vị là bao nhiêu?',
          'Cách đánh giá hai chiều đó giúp đội ngũ phòng bạn trưởng thành hơn về tư duy kinh doanh an toàn thế nào?',
          'Phân tích đa chiều sắc bén, vừa giữ kỷ luật an toàn chặt vừa chớp đúng cơ hội tạo tăng trưởng vượt trội.',
          'Hoặc quá liều lĩnh lao vào cơ hội không rào chắn, hoặc quá sợ hãi đóng băng toàn bộ hoạt động.',
          'Không có khả năng nhìn thấy cơ hội từ sự thay đổi thị trường.'),
        q('C9-07-D', 'Góc D · Nâng cấp "radar" sau một biến động bất ngờ',
          'Bạn hãy trình bày một biến động ngoài dự báo từng ập tới ảnh hưởng trực tiếp tới mảng phụ trách của bạn; dấu hiệu nào trước đó đã bị bỏ sót và bạn đã nâng cấp phương pháp theo dõi sau sự việc ra sao?',
          'Vì sao cách theo dõi cũ không phát hiện sớm được tác động dây chuyền của biến động đó?',
          'Bạn đã nhanh chóng rà soát toàn bộ danh mục bị ảnh hưởng và bổ sung chỉ báo cảnh báo sớm mới nào?',
          'Tổn thất được chặn lại ở mức nào và sau khi nâng cấp radar, hiệu quả phát hiện sớm cải thiện ra sao?',
          'Hiện tại, đâu là 3 chỉ báo biến động quan trọng nhất mà tuần nào bạn cũng phải kiểm tra?',
          'Thẳng thắn nhìn nhận lỗ hổng dự báo, nâng cấp được bộ chỉ báo sớm thực chất và chứng minh hiệu quả về sau.',
          'Chỉ xử lý chữa cháy xong rồi quên, không xây dựng thêm chỉ báo phòng ngừa lặp lại.',
          'Đổ hoàn toàn cho "bất khả kháng", không rút ra bài học phương pháp theo dõi.'),
        q('C9-07-E', 'Góc E · Cảnh báo sớm rủi ro gian lận / công nghệ / vận hành mới',
          'Bạn hãy chia sẻ một lần bạn chủ động theo dõi các thủ đoạn gian lận mới, rủi ro vận hành hoặc thay đổi pháp lý trên thị trường và kịp thời xây dựng phương án phòng vệ cho phòng/mảng nghiệp vụ của mình.',
          'Bạn thường cập nhật những cảnh báo rủi ro mới đó từ những kênh chính thống và thực địa nào?',
          'Bạn đã rà soát lại các điểm yếu nội bộ phòng và tổ chức diễn tập/hướng dẫn đội ngũ nhận diện ra sao?',
          'Phòng bạn đã ngăn chặn thành công bao nhiêu tình huống rủi ro tiềm ẩn nhờ sự chuẩn bị đó?',
          'Những cảnh báo sớm này được bạn cập nhật định kỳ trong giao ban phòng theo cách nào?',
          'Chủ động đi trước một bước trước các rủi ro mới nổi, tổ chức phòng vệ bài bản bảo vệ an toàn cho phòng và khách hàng.',
          'Chỉ chuyển tiếp công văn cảnh báo cho anh em tự đọc, không rà soát thực tế tại phòng.',
          'Chủ quan tin rằng phòng mình sẽ không gặp rủi ro vận hành/gian lận mới.'),
        q('C9-07-F', 'Góc F · Chia sẻ bộ chỉ báo cảnh báo sớm sang đơn vị khác',
          'Bạn hãy kể lại một bộ phương pháp nhận diện cơ hội – rủi ro hoặc bảng chỉ báo cảnh báo sớm do bạn thiết kế mang lại hiệu quả an toàn vượt trội cho đơn vị và đã được chia sẻ sang đơn vị khác cùng áp dụng.',
          'Cấu trúc bộ chỉ báo đó gồm những nhóm tiêu chí cốt lõi nào giúp đánh giá vừa nhanh vừa chuẩn?',
          'Bạn đã chia sẻ và hướng dẫn các phòng/chi nhánh khác vận hành bộ chỉ báo này ra sao?',
          'Hiệu quả tăng trưởng an toàn vượt trội của đơn vị bạn đo bằng những chỉ số nào?',
          'Bộ phương pháp này có thể tích hợp số hóa lên dashboard chung của đơn vị như thế nào?',
          'Đạt trọn vẹn Điểm 5: xây dựng phương pháp nhận diện cơ hội–rủi ro vượt trội cho đơn vị và chia sẻ sang đơn vị khác.',
          'Có bảng theo dõi cá nhân khá tốt nhưng chưa chuẩn hóa để chia sẻ cho đơn vị khác.',
          'Chưa xây dựng được phương pháp hay chỉ báo hệ thống nào.')
      ]
    },
    {
      id: 'C9-08',
      order: 8,
      weight: 11.11,
      competencyGroup: 'Cân bằng rủi ro và phát triển',
      title: 'Đưa ra quyết định, giải quyết vấn đề nhanh chóng trên cơ sở cân bằng giữa rủi ro và phát triển tại phòng/mảng nghiệp vụ phụ trách',
      rubric: {
        1: 'CỜ ĐỎ: Chạy theo tăng trưởng làm tắt quy trình/bỏ qua rủi ro; hoặc cực đoan trì hoãn, sợ trách nhiệm không dám ra quyết định.',
        2: 'Ra quyết định chậm hoặc thiên lệch về một phía (quá mạo hiểm hoặc quá cứng nhắc), chưa cân nhắc đầy đủ các lựa chọn thay thế.',
        3: 'Đưa ra quyết định nhanh chóng, logic, cân bằng hài hòa giữa rủi ro và phát triển tại mảng phụ trách, giải quyết vấn đề mang lại kết quả.',
        4: 'Bản lĩnh ra quyết định sắc bén trong tình huống phức tạp/áp lực cao giúp đơn vị vừa tăng trưởng vượt trội vừa an toàn tuyệt đối.',
        5: 'Ra quyết định mẫu mực mang lại kết quả vượt trội cho đơn vị và chia sẻ case study/khung ra quyết định cân bằng cho đơn vị khác cùng thực hiện.'
      },
      questions: [
        q('C9-08-A', 'Góc A · Chốt phương án nhanh dưới áp lực hai chiều',
          'Bạn hãy kể lại một tình huống cấp bách tại mảng phụ trách buộc bạn phải ra quyết định nhanh khi một bên là cơ hội kinh doanh rất lớn, một bên là rủi ro rõ rệt; bạn đã đặt lên bàn cân và chốt ra sao?',
          'Thời gian xử lý lúc đó gấp đến mức nào và bạn đã so sánh những phương án nào với nhau?',
          'Tiêu chí cốt lõi nào giúp bạn chốt phương án tối ưu kèm theo điều kiện ràng buộc rủi ro gì?',
          'Quyết định đó mang lại kết quả kinh doanh và mức độ an toàn thực tế ra sao?',
          'Khung ra quyết định cân bằng đó có được bạn chia sẻ thành tình huống mẫu cho đơn vị khác tham khảo không?',
          'Ra quyết định kịp thời, lập luận sắc bén cân bằng 2 vế, có điều kiện kiểm soát rủi ro và đạt kết quả an toàn.',
          'Phân vân quá lâu làm lỡ cơ hội hoặc chốt nhanh nhưng bỏ sót điều kiện phòng ngừa rủi ro.',
          'CỜ ĐỎ: Đánh đổi quy định/làm tắt để chạy doanh số, hoặc đẩy hết lên sếp vì sợ trách nhiệm.'),
        q('C9-08-B', 'Góc B · Khách hàng VIP đòi "ngoại lệ" gấp (360°)',
          'Bạn hãy chia sẻ một lần một khách hàng rất lớn yêu cầu giải quyết gấp một điểm vượt quy trình để kịp tiến độ của họ, thậm chí dọa chuyển ngân hàng nếu không duyệt; bạn đã xử lý thế nào để vừa giữ kỷ luật rủi ro vừa giữ được khách?',
          'Yêu cầu của khách chạm vào ranh giới rủi ro nào và áp lực giữ chỉ tiêu lúc đó ra sao?',
          'Chính xác bạn đã từ chối phần rủi ro và đề xuất ngay phương án hợp lệ thay thế nào cho khách hàng?',
          'Phản ứng của khách hàng, giá trị giao dịch an toàn giữ được và quan hệ hợp tác sau đó ra sao?',
          'Bạn hướng dẫn anh em trong phòng thế nào để họ hiểu "chặt rủi ro" không phải là "làm khó khách hàng"?',
          'Bản lĩnh giữ vững nguyên tắc liêm chính, phản ứng nhanh đưa giải pháp hợp lệ giữ trọn khách hàng VIP.',
          'Cứng nhắc từ chối cụt lủn khiến mất khách mà không tìm phương án hợp lệ thay thế.',
          'CỜ ĐỎ: Nhượng bộ làm ngoại lệ sai quy định/ký khống/hoãn chứng từ để chiều khách VIP.'),
        q('C9-08-C', 'Góc C · Quyết định khi thông tin mới có 70%',
          'Bạn hãy trình bày một vấn đề phát sinh đột ngột tại phòng khi dữ liệu chưa đầy đủ 100%, nhưng nếu chờ đủ thông tin sẽ lỡ cơ hội hoặc tổn thất lan rộng; bạn đã ra quyết định nhanh thế nào?',
          'Trong điều kiện thiếu 30% thông tin, bạn xác định ngưỡng tổn thất tối đa chấp nhận được ra sao?',
          'Bạn đã tham vấn nhanh ai và đặt "van an toàn" (phương án rút lui) nào phòng khi diễn biến xấu đi?',
          'Kết quả cuối cùng của quyết định đó là gì và có điểm nào bạn phải tinh chỉnh sau đó không?',
          'Bạn phân biệt thế nào giữa "ra quyết định nhanh có bản lĩnh" và "ra quyết định ẩu theo cảm tính"?',
          'Bản lĩnh quản trị bất định, chốt nhanh có tham vấn, có van an toàn (stop-loss) và kiểm soát tốt kết quả.',
          'Chần chừ đòi đủ 100% thông tin mới dám quyết khiến sự việc trễ nhịp.',
          'Quyết định liều lĩnh không có kịch bản dự phòng rủi ro.'),
        q('C9-08-D', 'Góc D · Đảo chiều một quyết định sai kịp thời',
          'Bạn hãy kể lại một lần bạn (hoặc nhóm) từng chốt một hướng xử lý nhanh, nhưng khi triển khai mới lộ ra rủi ro tiềm ẩn cao hơn dự tính; bạn đã phản ứng và bẻ lái quyết định đó thế nào?',
          'Dấu hiệu đầu tiên cho thấy quyết định cũ đang nghiêng quá nhiều về rủi ro là gì?',
          'Bạn đã nhanh chóng dừng/điều chỉnh phương án và truyền thông lại với khách hàng, cấp trên ra sao?',
          'Việc bẻ lái kịp thời đó đã ngăn chặn được tổn thất nào và giữ lại được giá trị kinh doanh gì?',
          'Trải nghiệm đó giúp bạn nâng cấp tốc độ và độ chín trong các quyết định sau này ra sao?',
          'Không bảo thủ, dám sửa sai ngay khi thấy rủi ro tăng, bảo vệ được cả an toàn lẫn uy tín đơn vị.',
          'Ngại thừa nhận sai nên cố chạy tiếp phương án rủi ro cho đến khi sự cố lớn hơn.',
          'Che giấu diễn biến xấu để không bị khiển trách (Cờ đỏ).'),
        q('C9-08-E', 'Góc E · Tìm ra "Phương án thứ 3" hóa giải bế tắc',
          'Bạn hãy chia sẻ một tình huống tưởng như tiến thoái lưỡng nan — nếu làm theo đề xuất ban đầu thì rủi ro quá cao, nếu từ chối thì mất hẳn cơ hội tăng trưởng lớn — nhưng bạn đã sáng tạo ra phương án thứ 3 dung hòa cả hai.',
          'Vì sao hai phương án ban đầu đều bế tắc và ý tưởng cho phương án thứ 3 xuất hiện từ đâu?',
          'Bạn đã tái cấu trúc sản phẩm, tài sản bảo đảm, phân kỳ giải ngân hay bước kiểm soát cụ thể ra sao?',
          'Phương án thứ 3 đó mang lại kết quả vượt trội cụ thể nào cho đơn vị?',
          'Sự linh hoạt trong khuôn khổ quy định đó đã truyền cảm hứng giải quyết vấn đề cho nhóm thế nào?',
          'Tư duy giải quyết vấn đề xuất sắc: không chọn cực đoan "làm liều" hay "đóng cửa", tạo phương án thứ 3 vừa an toàn vừa tăng trưởng vượt trội.',
          'Chỉ dừng ở mức chọn 1 trong 2 phương án an toàn sẵn có, ít sáng tạo giải pháp.',
          'Bỏ qua bài toán khó, không tìm giải pháp tháo gỡ cho khách hàng/đơn vị.'),
        q('C9-08-F', 'Góc F · Chia sẻ Case study ra quyết định chuẩn mực sang đơn vị khác',
          'Bạn hãy kể lại một tình huống giải quyết vấn đề cân bằng rủi ro – phát triển rất điển hình tại đơn vị bạn đã mang lại kết quả vượt trội và được chia sẻ làm bài học thực tế cho các phòng/chi nhánh khác.',
          'Điểm đắt giá nhất trong tình huống đó khiến các đơn vị khác muốn học hỏi là gì?',
          'Bạn đã đúc kết thành khung tiêu chí hoặc trực tiếp chia sẻ kinh nghiệm xử lý cho đơn vị bạn thế nào?',
          'Kết quả định lượng về tăng trưởng an toàn cho đơn vị và tác động lan tỏa cụ thể ra sao?',
          'Nguyên tắc bất di bất dịch nào luôn đứng đầu danh sách khi bạn ra quyết định ở vị trí quản lý/lãnh đạo?',
          'Đạt trọn vẹn Điểm 5: quyết định mẫu mực mang lại kết quả vượt trội cho đơn vị và chia sẻ case study sang đơn vị khác.',
          'Xử lý tốt từng ca lẻ nhưng chưa đúc kết thành khung kinh nghiệm chia sẻ cho tập thể/đơn vị khác.',
          'Thiếu nhất quán giữa lời nói về cân bằng rủi ro và hành động thực tế.')
      ]
    },
    {
      id: 'C9-09',
      order: 9,
      weight: 11.12,
      competencyGroup: 'Chuyển đổi số',
      title: 'Ứng dụng hiệu quả các công nghệ số, AI để nâng cao trải nghiệm cho khách hàng (nội bộ và bên ngoài) tại phòng/nhóm',
      rubric: {
        1: 'Không ứng dụng công nghệ số/AI trong công việc; ngại thay đổi hoặc chủ quan gây nguy cơ mất an toàn bảo mật dữ liệu.',
        2: 'Có sử dụng một vài công cụ số cơ bản theo yêu cầu bắt buộc nhưng rời rạc, chưa tạo chuyển biến rõ về trải nghiệm khách hàng nội bộ/bên ngoài.',
        3: 'Ứng dụng hiệu quả công nghệ số, AI (đảm bảo bảo mật) để nâng cao rõ rệt trải nghiệm khách hàng nội bộ hoặc bên ngoài tại phòng/nhóm, mang lại kết quả cụ thể.',
        4: 'Dẫn dắt ứng dụng công nghệ số/AI bài bản tạo trải nghiệm vượt trội (tốc độ, cá nhân hóa, hài lòng) cho khách hàng của cả đơn vị.',
        5: 'Tạo bước đột phá vượt trội về trải nghiệm khách hàng bằng công nghệ số/AI cho đơn vị và chủ động chia sẻ công cụ/quy trình cho đơn vị khác cùng thực hiện.'
      },
      questions: [
        q('C9-09-A', 'Góc A · Dùng công nghệ số/AI gỡ điểm chạm chậm cho khách hàng',
          'Bạn hãy kể lại một lần gần đây bạn ứng dụng công nghệ số hoặc AI tại phòng/nhóm giúp khách hàng bên ngoài được phục vụ nhanh hơn, mượt hơn hẳn trước đây mà vẫn bảo đảm tuyệt đối bảo mật.',
          'Điểm chạm nào trong hành trình khách hàng trước đó khiến họ phải chờ đợi hoặc phàn nàn nhiều nhất?',
          'Cụ thể bạn dùng công cụ số/AI nào và đặt hàng rào bảo mật gì để tuyệt đối không lộ dữ liệu khách hàng?',
          'Thời gian phục vụ, tỷ lệ giao dịch số (iPay/eFAST) hoặc điểm hài lòng khách hàng tăng chính xác bao nhiêu %?',
          'Cách ứng dụng số/AI này đã được bạn chia sẻ hướng dẫn cho phòng/đơn vị khác cùng làm chưa?',
          'Ứng dụng số/AI sát nỗi đau khách hàng, tuân thủ kỷ luật bảo mật dữ liệu chặt và có số liệu tăng trải nghiệm rõ.',
          'Có dùng công cụ số cơ bản theo phong trào nhưng chưa đo được lợi ích thực cho khách hàng.',
          'CỜ ĐỎ: Tải thông tin định danh/số liệu mật của khách hàng lên công cụ AI công cộng thiếu kiểm soát.'),
        q('C9-09-B', 'Góc B · Nâng trải nghiệm "Khách hàng nội bộ" bằng tự động hóa (360°)',
          'Bạn hãy chia sẻ một ví dụ bạn ứng dụng công nghệ số hoặc AI để phục vụ "khách hàng nội bộ" (các phòng phối hợp hoặc chính anh em trong đơn vị) nhận báo cáo, tra cứu thông tin nhanh và đỡ thao tác thủ công hơn.',
          'Nhu cầu thường xuyên nào mà các phòng ban nội bộ từng mất nhiều thời gian chờ đợi phòng bạn nhất?',
          'Bạn đã tự động hóa báo cáo, tra cứu dữ liệu hay chuẩn hóa luồng số bằng công cụ an toàn nào?',
          'Số giờ công tiết kiệm mỗi tuần và phản hồi từ các phòng ban nội bộ thay đổi cụ thể ra sao?',
          'Có đơn vị nào khác thấy tiện quá đã xin bạn chuyển giao cách làm này không?',
          'Hiểu rõ trải nghiệm khách hàng nội bộ, tự động hóa thực chất trên kênh an toàn, tiết kiệm giờ công đo lường được.',
          'Chỉ tự động hóa cho riêng bàn làm việc cá nhân, chưa cải thiện trải nghiệm của các phòng phối hợp.',
          'Gửi dữ liệu/hồ sơ nội bộ qua các ứng dụng chat ngoài không bảo mật vì thấy tiện (Cờ đỏ).'),
        q('C9-09-C', 'Góc C · Dẫn dắt khách hàng/nhân sự lớn tuổi vượt ngại công nghệ',
          'Bạn hãy trình bày một lần bạn triển khai công cụ số/AI mới tại phòng nhưng gặp sức ì lớn từ thói quen giấy tờ của nhân sự lâu năm hoặc khách hàng truyền thống; bạn đã tháo gỡ ra sao?',
          'Rào cản lớn nhất lúc đó đến từ kỹ năng thao tác, tâm lý sợ sai hay nỗi lo mất an toàn thông tin?',
          'Bạn đã dùng cách hướng dẫn gần gũi nào và đặt nguyên tắc "được làm – cấm làm" về bảo mật AI ra sao?',
          'Tỷ lệ cán bộ/khách hàng sử dụng thành thạo công cụ số đó sau 3 tháng tăng từ bao nhiêu lên bao nhiêu %?',
          'Theo bạn, đâu là lằn ranh bảo mật không bao giờ được vượt qua khi dùng AI trong ngân hàng?',
          'Kiên trì thấu cảm tháo gỡ rào cản tâm lý công nghệ, tỷ lệ áp dụng thực tế tăng mạnh và bảo mật vững chắc.',
          'Chỉ gửi tài liệu PDF hướng dẫn bắt tự đọc hoặc làm hộ cho xong thay vì giúp họ thành thạo.',
          'Chấp nhận quay lại quy trình giấy tờ thủ công để tránh mất công hướng dẫn.'),
        q('C9-09-D', 'Góc D · Chặn kịp rủi ro bảo mật trong ứng dụng số/AI',
          'Bạn hãy kể lại một lần bạn phát hiện cách dùng công nghệ hoặc AI của một thành viên (hoặc thói quen gửi file của nhóm) có nguy cơ rò rỉ dữ liệu khách hàng/ngân hàng; bạn đã xử lý và thay thế bằng giải pháp an toàn nào?',
          'Lỗ hổng bảo mật lúc đó nguy hiểm thế nào nếu không chấn chỉnh ngay?',
          'Bạn đã chấn chỉnh tức thời, thiết kế lại quy trình ẩn danh dữ liệu/kênh bảo mật nào để công việc vẫn chạy nhanh?',
          'Sau khi chấn chỉnh, vừa đảm bảo an toàn tuyệt đối vừa giữ được hiệu suất trải nghiệm khách hàng ra sao?',
          'Thói quen kiểm tra an toàn thông tin nào bạn đã đưa thành kỷ luật bắt buộc trong phòng?',
          'Nhạy bén rủi ro công nghệ & đạo đức AI, vừa chặn đứng nguy cơ lộ lọt vừa tìm được giải pháp số an toàn thay thế.',
          'Biết cách dùng chưa chuẩn bảo mật nhưng bỏ qua vì thấy "đang bận, chạy cho kịp tiến độ".',
          'CỜ ĐỎ: Chính ứng viên thiếu ý thức bảo mật dữ liệu khách hàng khi dùng công cụ số/AI.'),
        q('C9-09-E', 'Góc E · Cá nhân hóa trải nghiệm khách hàng bằng dữ liệu & AI',
          'Bạn hãy chia sẻ một cách làm sáng tạo nhất bạn từng thực hiện khi kết hợp dữ liệu số (CRM, hành vi giao dịch) hoặc AI để đoán đúng nhu cầu ngầm và chủ động phục vụ khách hàng trước khi họ phải hỏi.',
          'Bạn đã phân tích nhóm dữ liệu nào để nhận ra đúng thời điểm khách hàng cần hỗ trợ nhất?',
          'Bạn đã chuyển phân tích đó thành kịch bản tư vấn hoặc tiện ích số cụ thể như thế nào?',
          'Tỷ lệ phản hồi tích cực, tỷ lệ bán chéo hoặc mức độ gắn bó (NPS/CSAT) của khách hàng tăng bao nhiêu %?',
          'Cách làm này giúp khách hàng cảm nhận sự khác biệt của VietinBank so với ngân hàng khác ở điểm nào?',
          'Tư duy data-driven kết hợp AI sáng tạo để cá nhân hóa trải nghiệm khách hàng, mang lại kết quả vượt trội cho đơn vị.',
          'Chỉ gửi tin nhắn/chào bán hàng loạt giống nhau cho mọi khách hàng, thiếu cá nhân hóa từ dữ liệu.',
          'Chưa từng khai thác dữ liệu số để hiểu và nâng trải nghiệm khách hàng.'),
        q('C9-09-F', 'Góc F · Chia sẻ công cụ số/AI đột phá sang đơn vị khác',
          'Bạn hãy kể lại một ứng dụng công nghệ số, dashboard tự động hoặc quy trình kết hợp AI do phòng/nhóm bạn xây dựng tạo đột phá trải nghiệm khách hàng cho đơn vị và đã được chia sẻ sang phòng/chi nhánh khác cùng thực hiện.',
          'Vì sao giải pháp số/AI của nhóm bạn vừa hiệu quả vượt trội vừa dễ để các đơn vị khác áp dụng theo?',
          'Bạn đã đóng gói hướng dẫn, tổ chức buổi demo và hỗ trợ kỹ thuật cho các đơn vị bạn triển khai ra sao?',
          'Hiệu quả rút ngắn thời gian phục vụ, tăng doanh thu số hoặc điểm hài lòng khách hàng đo được là bao nhiêu?',
          'Nếu đảm nhận vị trí cao hơn, đâu là trải nghiệm khách hàng đầu tiên bạn muốn ứng dụng AI/số hóa để lột xác?',
          'Đạt trọn vẹn Điểm 5: tạo bước đột phá trải nghiệm khách hàng bằng số/AI cho đơn vị và chia sẻ thành công sang đơn vị khác.',
          'Xây được tiện ích số tốt nhưng chỉ đóng kín dùng nội bộ phòng, chưa chia sẻ rộng.',
          'Cho rằng công nghệ số và AI là việc riêng của Khối CNTT/Dữ liệu, phòng nghiệp vụ không cần chủ động.')
      ]
    }
  ];

  function getDeckIndices(seed) {
    const s = Math.abs(Number(seed || 0));
    return DECK_PATTERNS[s % DECK_PATTERNS.length];
  }

  function getDeckCode(seed) {
    const s = Math.abs(Number(seed || 0));
    return DECK_CODES[s % DECK_CODES.length];
  }

  function getDeckQuestions(criterionId, seed) {
    const cr = CRITERIA.find((c) => c.id === criterionId);
    if (!cr) return [];
    const indices = getDeckIndices(seed);
    return indices.map((i, idx) => ({
      ...cr.questions[i],
      optionNo: idx + 1
    }));
  }

  /**
   * Zero-Overlap Candidate Deck Allocator for 9-Criteria Sheet (#C1..#C6)
   * Candidate #C1 ([0,2,4]) vs Candidate #C2 ([1,3,5]) = 0% overlapping questions across all 9 criteria!
   */
  function getDefaultSheet(seed) {
    const s = Math.abs(Number(seed || 0));
    const deckCode = getDeckCode(s);
    const indices = getDeckIndices(s);
    const selectedQuestionById = {};
    const deckOptionsById = {};

    CRITERIA.forEach((cr) => {
      const assigned = indices.map((poolIdx) => cr.questions[poolIdx].id);
      deckOptionsById[cr.id] = assigned;
      selectedQuestionById[cr.id] = assigned[0];
    });

    return {
      variantSeed: s,
      variantCode: deckCode,
      showAllAngles: false,
      deckOptionsById,
      selectedQuestionById,
      scores: {}, // { 'C9-01': 3, ... }
      notes: {}   // { 'C9-01': '...' }
    };
  }

  function calculateWeightedSummary(scoresMap) {
    let weightedTotal = 0;
    let scoredCount = 0;
    let totalWeight = 0;
    CRITERIA.forEach((cr) => {
      totalWeight += cr.weight;
      const sc = Number((scoresMap && scoresMap[cr.id]) || 0);
      if (sc >= 1 && sc <= 5) {
        scoredCount += 1;
        weightedTotal += sc * (cr.weight / 100);
      }
    });
    return {
      totalWeight: Number(totalWeight.toFixed(2)),
      scoredCount,
      totalCriteria: CRITERIA.length,
      weightedScore: Number(weightedTotal.toFixed(2))
    };
  }

  return {
    DECK_PATTERNS,
    DECK_CODES,
    SCALE_5,
    CRITERIA,
    getDeckIndices,
    getDeckCode,
    getDeckQuestions,
    getDefaultSheet,
    calculateWeightedSummary
  };
})();
