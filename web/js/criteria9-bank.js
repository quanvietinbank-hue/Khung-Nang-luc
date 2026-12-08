/* ==========================================================================
   VIETINBANK BEI STUDIO — 9 WEIGHTED EVALUATION CRITERIA MODULE (100.00%)
   Exact Criteria from Official VietinBank Scoring Sheet (Images 1 & 2):
   - 8 criteria × 11.11% + 1 criterion × 11.12% = 100.00%
   Exact 5-Point Rating Scale (Image 3):
   1 điểm: Hoàn toàn không thể hiện hành vi
   2 điểm: Có thể hiện 1 phần của hành vi
   3 điểm: Thể hiện trọn vẹn hành vi và mang đến kết quả
   4 điểm: Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị
   5 điểm: Thể hiện trọn vẹn hành vi mang đến kết quả vượt trội cho đơn vị
           và có sự chia sẻ cho đơn vị khác cùng thực hiện
   Each criterion carries 4 creative, multi-perspective BEI questions (36 total)
   × 4 tailored follow-up probing questions (144 total).
   ========================================================================== */

window.VTB_CRITERIA9 = (function () {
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
        {
          id: 'C9-01-P1',
          perspective: 'Góc 1 · Thực chiến Trực diện',
          lead: 'Bạn hãy kể lại một giai đoạn cao điểm bạn chủ động đề xuất mục tiêu, kế hoạch hành động và sắp xếp thứ tự ưu tiên cho cả nhóm hoặc mảng phụ trách thay vì chỉ chờ phân bổ từ trên xuống.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã dựa trên dữ liệu và định hướng nào của đơn vị để đề xuất bộ mục tiêu đó?' },
            { tag: 'Tôi hóa A', text: 'Bạn áp dụng tiêu chí cụ thể nào để xếp hạng việc ưu tiên số 1, số 2 và việc nào chấp nhận dời lại?' },
            { tag: 'Số liệu R', text: 'Kết quả cuối kỳ đạt bao nhiêu % kế hoạch so với mức bình quân của đơn vị?' },
            { tag: 'Chia sẻ 4–5', text: 'Cấu trúc kế hoạch hoặc bảng ưu tiên đó đã từng được bạn chia sẻ cho nhóm/đơn vị khác tham khảo chưa?' }
          ]
        },
        {
          id: 'C9-01-P2',
          perspective: 'Góc 2 · Lăng kính Đội ngũ (360°)',
          lead: 'Bạn hãy chia sẻ một lần các thành viên trong nhóm gặp lúng túng vì quá nhiều đầu việc chồng chéo; nếu hỏi lại họ hôm nay, họ sẽ kể rằng bạn đã tái sắp xếp ưu tiên và làm rõ chương trình hành động ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Dấu hiệu nào cho thấy nhóm đang bị quá tải và tốn công vào những việc ít tạo giá trị?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã họp và truyền đạt lại thứ tự ưu tiên thế nào để mọi người đồng thuận mà không cảm thấy bị áp đặt?' },
            { tag: 'Số liệu R', text: 'Sau khi sắp xếp lại, tỷ lệ hoàn thành đúng hạn và hiệu suất của nhóm tăng bao nhiêu %?' },
            { tag: 'Bài học L', text: 'Bạn đã xây dựng nguyên tắc ưu tiên chung nào để nhóm tự chủ hơn ở các đợt cao điểm sau?' }
          ]
        },
        {
          id: 'C9-01-P3',
          perspective: 'Góc 3 · Nghịch cảnh & Phản chứng',
          lead: 'Bạn hãy trình bày một trường hợp kế hoạch ban đầu của bạn bị phá sản giữa chừng vì thay đổi đột ngột về chỉ tiêu hoặc nhân sự; bạn đã buộc phải cắt bỏ nhiệm vụ nào và giữ lại ưu tiên nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Áp lực lớn nhất khi phải nói "Không" hoặc tạm dừng một đầu việc đã đầu tư công sức là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thuyết phục cấp trên và các bên liên quan chấp nhận bản kế hoạch điều chỉnh bằng lập luận gì?' },
            { tag: 'Số liệu R', text: 'Quyết định cắt bỏ/tái ưu tiên đó giúp bảo toàn được chính xác bao nhiêu % mục tiêu trọng yếu?' },
            { tag: 'Phản chứng L', text: 'Nhìn lại, có quyết định ưu tiên nào khi đó khiến bạn tiếc nuối và muốn làm khác đi không?' }
          ]
        },
        {
          id: 'C9-01-P4',
          perspective: 'Góc 4 · Sáng tạo & Đảo ngược',
          lead: 'Bạn hãy chia sẻ một chương trình hành động do bạn thiết kế trong điều kiện nguồn lực hạn chế (ít người hoặc thời gian rất ngắn) nhưng vẫn tạo ra bước đột phá bất ngờ nhờ cách đặt thứ tự ưu tiên khác biệt.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Điểm khác biệt cốt lõi trong cách bạn thiết kế chương trình đó so với cách làm truyền thống là gì?' },
            { tag: 'Tôi hóa A', text: 'Đâu là "đòn bẩy 20% công sức tạo 80% kết quả" mà bạn đã nhìn ra và tập trung toàn lực?' },
            { tag: 'Số liệu R', text: 'Mức độ vượt trội về kết quả mang lại cho đơn vị cụ thể là những con số nào?' },
            { tag: 'Lan tỏa 5đ', text: 'Bạn đã đóng gói mô hình chương trình đó và chia sẻ sang các phòng/chi nhánh khác cùng thực hiện như thế nào?' }
          ]
        }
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
        {
          id: 'C9-02-P1',
          perspective: 'Góc 1 · Thực chiến Trực diện',
          lead: 'Bạn hãy kể lại một dự án hoặc chỉ tiêu quan trọng nơi bạn vừa giám sát sát sao tiến độ thực hiện, vừa trực tiếp xắn tay cùng thành viên trong phòng tháo gỡ một vướng mắc hóc búa.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn theo dõi những mốc kiểm tra (checkpoint) nào để phát hiện sớm vướng mắc trước khi quá hạn?' },
            { tag: 'Tôi hóa A', text: 'Cụ thể bạn đã hỗ trợ thành viên tháo gỡ theo cách nào để họ vẫn làm chủ phần việc chứ không ỷ lại?' },
            { tag: 'Số liệu R', text: 'Thời gian xử lý vướng mắc rút ngắn bao nhiêu và kết quả cuối cùng của nhóm đạt mức nào?' },
            { tag: 'Chia sẻ 4–5', text: 'Cách theo dõi tiến độ hoặc cẩm nang xử lý vướng mắc đó có được chia sẻ cho phòng/đơn vị khác không?' }
          ]
        },
        {
          id: 'C9-02-P2',
          perspective: 'Góc 2 · Lăng kính Cấp dưới (360°)',
          lead: 'Bạn hãy chia sẻ một lần một nhân sự trong phòng giấu kín khó khăn vì sợ bị phê bình; bạn đã phát hiện ra dấu hiệu đó thế nào và đồng hành giải quyết ra sao để họ mở lòng hơn?',
          probes: [
            { tag: 'Phễu S–T', text: 'Tín hiệu hành vi hay chỉ số nào khiến bạn nghi ngờ nhân sự đang gặp vướng nhưng ngại báo cáo?' },
            { tag: 'Tôi hóa – Nguyên văn', text: 'Trong buổi trao đổi riêng, bạn đã nói câu gì để tạo an toàn tâm lý cho họ chia sẻ thật?' },
            { tag: 'Số liệu R', text: 'Vấn đề được giải quyết dứt điểm ra sao và thái độ chủ động báo cáo của nhân sự đó thay đổi thế nào?' },
            { tag: 'Bài học L', text: 'Bạn điều chỉnh cách giám sát thế nào để không bị nhân viên cảm nhận là "soi mói vi mô" (micromanage)?' }
          ]
        },
        {
          id: 'C9-02-P3',
          perspective: 'Góc 3 · Xung đột Liên phòng ban',
          lead: 'Bạn hãy trình bày một tình huống vướng mắc của nhân viên phòng bạn bị tắc ở khâu phối hợp với phòng/bộ phận khác; bạn đã đứng ra giám sát tiến độ và hỗ trợ khơi thông như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Nút thắt nằm ở quy trình, thẩm quyền hay sự thiếu đồng bộ giữa hai bộ phận?' },
            { tag: 'Tôi hóa A', text: 'Trực tiếp bạn đã làm việc với lãnh đạo phòng đối tác thế nào để tháo gỡ nhanh mà vẫn giữ quan hệ tốt?' },
            { tag: 'Số liệu R', text: 'Hồ sơ/nhiệm vụ đó về đích đúng hạn không và tác động tới khách hàng/đơn vị cụ thể ra sao?' },
            { tag: 'Lan tỏa 5đ', text: 'Hai đơn vị có thống nhất chuẩn hóa lại cơ chế phối hợp để chia sẻ áp dụng chung sau sự việc không?' }
          ]
        },
        {
          id: 'C9-02-P4',
          perspective: 'Góc 4 · Sáng tạo Công cụ Giám sát',
          lead: 'Bạn hãy chia sẻ cách bạn cải tiến hoặc sáng tạo một công cụ/nhịp độ giám sát kết quả công việc (ví dụ bảng Kanban, giao ban nhanh 15 phút, dashboard cảnh báo) giúp phát hiện điểm tắc ngay trong ngày.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Cách giám sát cũ có điểm yếu gì khiến bạn quyết định phải thiết kế lại?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thiết kế công cụ đó như thế nào và hướng dẫn các thành viên cập nhật hằng ngày ra sao?' },
            { tag: 'Số liệu R', text: 'Tỷ lệ hồ sơ/công việc tồn đọng hoặc trễ hạn giảm chính xác bao nhiêu % sau 3 tháng áp dụng?' },
            { tag: 'Lan tỏa 5đ', text: 'Có phòng ban hoặc chi nhánh nào khác đã xin mẫu công cụ giám sát của bạn về áp dụng chưa?' }
          ]
        }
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
        {
          id: 'C9-03-P1',
          perspective: 'Góc 1 · Thực chiến Kèm cặp 1-1',
          lead: 'Bạn hãy kể lại một trường hợp thành viên trong phòng có kết quả công việc thấp hoặc thường xuyên mắc lỗi nghiệp vụ mà bạn trực tiếp đào tạo, kèm cặp giúp họ cải thiện rõ rệt.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã đánh giá ban đầu ra sao để biết họ thiếu kỹ năng cụ thể nào cần đào tạo trước?' },
            { tag: 'Tôi hóa A', text: 'Phương pháp kèm cặp bạn áp dụng là gì (cầm tay chỉ việc, đóng vai, review từng hồ sơ) và kéo dài bao lâu?' },
            { tag: 'Số liệu R', text: 'Chỉ số hiệu suất/tỷ lệ sai sót của nhân sự đó trước và sau đào tạo thay đổi chính xác bao nhiêu %?' },
            { tag: 'Lan tỏa 5đ', text: 'Bộ tình huống đào tạo đó có được bạn đóng gói để chia sẻ cho các phòng/đơn vị khác không?' }
          ]
        },
        {
          id: 'C9-03-P2',
          perspective: 'Góc 2 · Lăng kính Người học (360°)',
          lead: 'Bạn hãy chia sẻ một lần bạn đào tạo một kỹ năng mới cho hai nhân sự có phong cách tiếp thu hoàn toàn khác nhau (ví dụ một người giàu kinh nghiệm nhưng chậm công nghệ và một bạn trẻ mới ra trường).',
          probes: [
            { tag: 'Phễu S–T', text: 'Sự khác biệt lớn nhất trong cách tiếp thu và tâm lý học hỏi của hai người đó là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã điều chỉnh cách truyền đạt và bài tập thực hành riêng cho từng người như thế nào?' },
            { tag: 'Số liệu R', text: 'Sau khóa hướng dẫn, cả hai nhân sự đã áp dụng vào công việc tạo ra kết quả đo lường gì?' },
            { tag: 'Bài học L', text: 'Bạn đúc rút nguyên tắc vàng nào khi hướng dẫn đội ngũ đa thế hệ tại VietinBank?' }
          ]
        },
        {
          id: 'C9-03-P3',
          perspective: 'Góc 3 · Phản chứng Kèm cặp Khó',
          lead: 'Bạn hãy trình bày một tình huống bạn đã hướng dẫn rất kỹ nhưng nhân viên vẫn lặp lại lỗi cũ hoặc chưa cải thiện kết quả; bạn đã phân tích nguyên nhân và thay đổi cách đào tạo ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Lúc đó bạn tự soi lại xem lỗi nằm ở cách hướng dẫn của mình hay ở động lực/năng lực của nhân viên?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã đổi phương pháp tiếp cận sang cách nào mới và đặt mốc kiểm chứng tiến bộ ra sao?' },
            { tag: 'Số liệu R', text: 'Kết quả sau lần điều chỉnh phương pháp đó chuyển biến cụ thể thế nào?' },
            { tag: 'Bài học L', text: 'Khi nào bạn nhận ra một vấn đề không thể chỉ giải quyết bằng đào tạo mà cần giải pháp quản trị khác?' }
          ]
        },
        {
          id: 'C9-03-P4',
          perspective: 'Góc 4 · Sáng tạo Mô hình Học tập',
          lead: 'Bạn hãy chia sẻ một hình thức đào tạo nội bộ sáng tạo do bạn khởi xướng tại phòng (như mini-workshop cuối tuần, học từ case thực tế thất bại, ghép cặp buddy) giúp nâng mặt bằng chất lượng cả đội ngũ.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Ý tưởng đó bắt nguồn từ vấn đề thực tế nào và vì sao hình thức cũ không hấp dẫn nhân viên?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã duy trì đều đặn hoạt động đó thế nào giữa lịch làm việc bận rộn của phòng?' },
            { tag: 'Số liệu R', text: 'Chất lượng chuyên môn và kết quả kinh doanh của cả phòng tăng trưởng cụ thể bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Bạn đã từng được mời chia sẻ mô hình đào tạo này cho đơn vị khác hoặc Trường ĐT&PTNNL chưa?' }
          ]
        }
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
        {
          id: 'C9-04-P1',
          perspective: 'Góc 1 · Thực chiến Phát hiện Thế mạnh',
          lead: 'Bạn hãy kể lại một lần bạn chủ động trò chuyện, tìm hiểu nguyện vọng phát triển của một cán bộ trong phòng và nhận ra họ có một thế mạnh tiềm ẩn chưa được dùng đúng chỗ; bạn đã hỗ trợ họ ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã đặt những câu hỏi hay tổ chức trao đổi 1-1 như thế nào để cán bộ chia sẻ thật khát vọng nghề nghiệp?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã điều chỉnh phân công công việc, giao dự án thử thách hay đề xuất cấp trên tạo cơ hội gì cho họ?' },
            { tag: 'Số liệu R', text: 'Sau khi được đặt đúng sở trường, hiệu suất công việc và bước tiến nghề nghiệp của họ đạt kết quả gì?' },
            { tag: 'Chia sẻ 4–5', text: 'Cách bạn lập bản đồ thế mạnh và trao đổi lộ trình nghề nghiệp có được đơn vị khác học hỏi không?' }
          ]
        },
        {
          id: 'C9-04-P2',
          perspective: 'Góc 2 · Lăng kính Cán bộ Tiềm năng (360°)',
          lead: 'Bạn hãy chia sẻ một trường hợp một cán bộ giỏi trong phòng cảm thấy chững lại, hết động lực vì không thấy đường thăng tiến; bạn đã lắng nghe và mở ra cơ hội phát triển mới cho họ thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Khi chưa có ngay chức danh quản lý trống để bổ nhiệm, bạn đã phân tích nhu cầu phát triển thực sự của họ ra sao?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tạo ra cơ hội phát triển theo chiều sâu hoặc luân chuyển, tham gia dự án lớn nào để họ trưởng thành?' },
            { tag: 'Số liệu R', text: 'Cán bộ đó có tiếp tục gắn bó và tạo ra đóng góp nổi bật nào cho đơn vị sau đó?' },
            { tag: 'Bài học L', text: 'Bạn cân bằng thế nào giữa mong muốn cá nhân của nhân sự với nhu cầu thực tế của tổ chức?' }
          ]
        },
        {
          id: 'C9-04-P3',
          perspective: 'Góc 3 · Phản chứng "Mất người giỏi"',
          lead: 'Bạn hãy trình bày một tình huống một nhân sự xuất sắc nhất phòng bạn có cơ hội thăng tiến hoặc luân chuyển sang phòng/đơn vị khác (khiến phòng bạn trước mắt bị hụt người); bạn đã ủng hộ hay giữ lại, và xử lý ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Rủi ro ngắn hạn đối với KPI của phòng bạn lúc đó nếu nhân sự đó chuyển đi là gì?' },
            { tag: 'Tôi hóa A', text: 'Trực tiếp bạn đã làm gì để vừa hỗ trợ cơ hội phát triển tốt nhất cho cán bộ, vừa chuẩn bị người thay thế an toàn?' },
            { tag: 'Số liệu R', text: 'Cả cán bộ chuyển đi lẫn hoạt động của phòng bạn sau 6 tháng đều đạt kết quả cụ thể ra sao?' },
            { tag: 'Lan tỏa 5đ', text: 'Câu chuyện đó đã lan tỏa uy tín xây dựng nhân tài sang các đơn vị khác trong hệ thống như thế nào?' }
          ]
        },
        {
          id: 'C9-04-P4',
          perspective: 'Góc 4 · Sáng tạo Lộ trình Nghề nghiệp',
          lead: 'Bạn hãy chia sẻ cách bạn chủ động thiết kế "bản đồ phát triển" cá nhân hóa cho từng thành viên trong nhóm (người mạnh bán hàng, người mạnh phân tích, người mạnh vận hành) để cả tập thể cộng hưởng.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Bạn dùng công cụ hay cách tiếp cận sáng tạo nào để khớp thế mạnh từng người với mục tiêu 1–2 năm của phòng?' },
            { tag: 'Tôi hóa A', text: 'Tần suất bạn rà soát lại nhu cầu phát triển với từng cán bộ là bao lâu và bạn ghi nhận tiến bộ ra sao?' },
            { tag: 'Số liệu R', text: 'Có bao nhiêu cán bộ trong nhóm của bạn được quy hoạch Next Gen/Top 500 hoặc tăng bậc xếp loại KPI?' },
            { tag: 'Lan tỏa 5đ', text: 'Bạn đã chia sẻ biểu mẫu hoặc quy trình phát triển cán bộ này với các Trưởng/Phó phòng khác chưa?' }
          ]
        }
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
        {
          id: 'C9-05-P1',
          perspective: 'Góc 1 · Thực chiến Chẩn đoán Gốc rễ',
          lead: 'Bạn hãy kể lại một lần bạn rà soát toàn diện hoạt động của phòng/nhóm và phát hiện ra một điểm nghẽn cốt lõi ẩn sâu mà trước đó mọi người vẫn nghĩ là chuyện bình thường.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã dùng số liệu, quan sát thực địa hay phương pháp phân tích nào để chứng minh đó là nguyên nhân gốc rễ?' },
            { tag: 'Tôi hóa A', text: 'Song song với điểm nghẽn, bạn đã chỉ ra những thế mạnh nội tại nào của phòng có thể tận dụng ngay?' },
            { tag: 'Số liệu R', text: 'Sau khi gọi đúng tên điểm nghẽn đó và xử lý, hiệu quả hoạt động phòng thay đổi cụ thể bao nhiêu %?' },
            { tag: 'Chia sẻ 4–5', text: 'Phát hiện và khung rà soát điểm nghẽn đó có được chia sẻ để phòng/đơn vị khác cùng kiểm tra không?' }
          ]
        },
        {
          id: 'C9-05-P2',
          perspective: 'Góc 2 · Lăng kính Khách hàng (Outside-In)',
          lead: 'Bạn hãy chia sẻ một lần bạn đặt mình vào vị trí khách hàng (hoặc phòng ban nội bộ sử dụng đầu ra của phòng bạn) để nhìn ngược lại và phát hiện ra rào cản lớn nhất trong quy trình nội bộ.',
          probes: [
            { tag: 'Phễu S–T', text: 'Phản hồi hay trải nghiệm cụ thể nào của khách hàng đã khiến bạn "giật mình" về điểm nghẽn nội bộ?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã bóc tách từng bước hành trình dịch vụ như thế nào để định vị chính xác khâu gây chậm/tắc?' },
            { tag: 'Số liệu R', text: 'Việc nhận diện đúng điểm nghẽn từ góc nhìn khách hàng mang lại cải thiện đo lường gì (SLA, NPS)?' },
            { tag: 'Bài học L', text: 'Bạn duy trì cơ chế lắng nghe nào để điểm nghẽn mới không bị tích tụ âm thầm?' }
          ]
        },
        {
          id: 'C9-05-P3',
          perspective: 'Góc 3 · Phản chứng Điểm mù Nội bộ',
          lead: 'Bạn hãy trình bày một trường hợp bản thân bạn (hoặc tập thể phòng) từng nhận định sai nguyên nhân của một kết quả kém, nhưng sau khi kiểm chứng dữ liệu đã phát hiện ra rào cản thực sự nằm ở chỗ khác.',
          probes: [
            { tag: 'Phễu S–T', text: 'Giả định sai ban đầu là gì và bằng chứng thực tế nào đã bác bỏ giả định đó?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thẳng thắn thừa nhận và dẫn dắt phòng nhìn lại thực trạng khách quan như thế nào?' },
            { tag: 'Số liệu R', text: 'Khi chuyển hướng giải quyết đúng điểm nghẽn thật, kết quả đã đảo chiều cụ thể ra sao?' },
            { tag: 'Bài học L', text: 'Bạn rút ra kỷ luật phân tích nào để tránh "bắt nhầm bệnh" khi đánh giá hoạt động phòng?' }
          ]
        },
        {
          id: 'C9-05-P4',
          perspective: 'Góc 4 · Sáng tạo Bản đồ Thế mạnh – Rào cản',
          lead: 'Bạn hãy chia sẻ cách bạn huy động trí tuệ tập thể (ví dụ tổ chức phiên "truy tìm điểm nghẽn" hoặc SWOT thực chiến) giúp mọi thành viên cùng chỉ ra thế mạnh nội tại và rào cản của phòng một cách thẳng thắn.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Bạn thiết kế buổi làm việc thế nào để nhân viên dám nói thẳng những rào cản nhạy cảm mà không e ngại?' },
            { tag: 'Tôi hóa A', text: 'Từ hàng chục vấn đề nêu ra, bạn đã chọn lọc 2–3 điểm nghẽn ưu tiên nhất dựa trên tiêu chí nào?' },
            { tag: 'Số liệu R', text: 'Kết quả nổi bật nhất mà đơn vị đạt được sau khi phát huy đúng thế mạnh và gỡ rào cản là gì?' },
            { tag: 'Lan tỏa 5đ', text: 'Cách thức tổ chức phiên chẩn đoán này đã được chia sẻ sang đơn vị khác cùng áp dụng chưa?' }
          ]
        }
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
        {
          id: 'C9-06-P1',
          perspective: 'Góc 1 · Thực chiến Thúc đẩy Sáng kiến',
          lead: 'Bạn hãy kể lại một giải pháp hoặc chương trình cụ thể do bạn đề xuất và triển khai nhằm khơi dậy tinh thần đóng góp sáng kiến của các thành viên trong phòng để cải thiện thực trạng công việc.',
          probes: [
            { tag: 'Phễu S–T', text: 'Trước khi có chương trình của bạn, vì sao nhân viên trong phòng ít chủ động đề xuất sáng kiến?' },
            { tag: 'Tôi hóa A', text: 'Cụ thể bạn đã thiết kế cơ chế tiếp nhận, thử nghiệm, hỗ trợ và ghi nhận sáng kiến như thế nào?' },
            { tag: 'Số liệu R', text: 'Có bao nhiêu sáng kiến của đội ngũ được triển khai thực tế và mang lại giá trị định lượng bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Chương trình hoặc sáng kiến tiêu biểu nào từ phòng bạn đã được chia sẻ sang đơn vị khác cùng thực hiện?' }
          ]
        },
        {
          id: 'C9-06-P2',
          perspective: 'Góc 2 · Lăng kính Nhân viên Rụt rè (360°)',
          lead: 'Bạn hãy chia sẻ một lần một thành viên vốn rất ít nói hoặc e ngại phản biện đã mạnh dạn đề xuất một ý tưởng hay nhờ sự thúc đẩy của bạn; bạn đã làm gì để biến ý tưởng sơ khai đó thành kết quả thật?',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã khơi gợi và lắng nghe thế nào để họ dám nói ra suy nghĩ của mình?' },
            { tag: 'Tôi hóa A', text: 'Khi ý tưởng ban đầu còn chưa hoàn chỉnh, bạn đã cùng họ mài giũa và bảo vệ trước phòng ra sao?' },
            { tag: 'Số liệu R', text: 'Sáng kiến đó tạo ra kết quả cụ thể gì và bạn đã tôn vinh người đề xuất bằng cách nào?' },
            { tag: 'Bài học L', text: 'Làm thế nào để giữ không khí "không phán xét" bền vững trong mọi cuộc họp của phòng?' }
          ]
        },
        {
          id: 'C9-06-P3',
          perspective: 'Góc 3 · Phản chứng Sáng kiến Gặp Trở ngại',
          lead: 'Bạn hãy trình bày một trường hợp một sáng kiến cải tiến rất tâm huyết của nhóm bạn bị phản đối hoặc vướng rào cản cơ chế khi triển khai; bạn đã điều chỉnh giải pháp và thuyết phục ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Lý do phản đối xác đáng nhất từ các bên liên quan lúc đó là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã đề xuất phương án thí điểm (sandbox/pilot) hoặc điều chỉnh giải pháp thế nào để giải tỏa lo ngại?' },
            { tag: 'Số liệu R', text: 'Bằng chứng kết quả sau giai đoạn thí điểm là gì để chính thức được phê duyệt triển khai?' },
            { tag: 'Bài học L', text: 'Nếu một sáng kiến thử nghiệm thất bại, bạn xử lý với nhóm đề xuất ra sao để họ không sợ thử lần sau?' }
          ]
        },
        {
          id: 'C9-06-P4',
          perspective: 'Góc 4 · Sáng tạo Cơ chế Nhân rộng',
          lead: 'Bạn hãy chia sẻ cách bạn kết nối thế mạnh riêng của phòng mình với một mô hình/ý tưởng mới từ bên ngoài ngành (hoặc từ đơn vị bạn) để tạo ra chương trình cải tiến đột phá.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Bạn đã tìm cảm hứng ý tưởng đó từ đâu và cải biến thế nào cho phù hợp văn hóa VietinBank?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tổ chức nhóm nòng cốt trong phòng triển khai từng giai đoạn cụ thể ra sao?' },
            { tag: 'Số liệu R', text: 'Đột phá về doanh thu, chi phí hoặc thời gian phục vụ khách hàng cho đơn vị đo được là bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Bạn đã chủ động chia sẻ bộ giải pháp đó cho các phòng/chi nhánh khác cùng nhân rộng bằng cách nào?' }
          ]
        }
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
        {
          id: 'C9-07-P1',
          perspective: 'Góc 1 · Thực chiến Theo dõi Biến động',
          lead: 'Bạn hãy kể lại một lần bạn theo dõi sát các biến động thị trường, chính sách hoặc cảnh báo rủi ro sớm và kịp thời nhận diện được cả cơ hội phát triển lẫn rủi ro tiềm ẩn đối với mảng phụ trách.',
          probes: [
            { tag: 'Phễu – Phương pháp', text: 'Bạn sử dụng phương pháp, nguồn dữ liệu hay bộ chỉ báo nào để đánh giá mức độ tác động của biến động đó?' },
            { tag: 'Tôi hóa A', text: 'Trực tiếp bạn đã lập báo cáo cảnh báo, phân nhóm khách hàng/danh mục và đề xuất kế hoạch phòng ngừa gì?' },
            { tag: 'Số liệu R', text: 'Nhờ nhận diện sớm, phòng/đơn vị đã khai thác thêm bao nhiêu cơ hội và tránh được rủi ro ước tính bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Bộ tiêu chí cảnh báo sớm của bạn đã từng được chia sẻ cho phòng/chi nhánh khác tham khảo áp dụng chưa?' }
          ]
        },
        {
          id: 'C9-07-P2',
          perspective: 'Góc 2 · Lăng kính Tuyến Kiểm soát (360°)',
          lead: 'Bạn hãy chia sẻ một trường hợp phòng bạn chủ động phát hiện dấu hiệu rủi ro sớm của một nhóm khách hàng/nghiệp vụ trước cả khi bộ phận Kiểm soát rủi ro hoặc Kiểm toán nội bộ gửi cảnh báo.',
          probes: [
            { tag: 'Phễu S–T', text: 'Tín hiệu "nhỏ nhưng quan trọng" nào trên dòng tiền, hành vi giao dịch hay hồ sơ đã khiến bạn chú ý?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thẩm tra chéo thông tin và phối hợp với tuyến kiểm soát rủi ro như thế nào?' },
            { tag: 'Số liệu R', text: 'Chất lượng danh mục (nợ nhóm 2/nợ xấu hoặc lỗi vận hành) được giữ an toàn ở mức cụ thể nào?' },
            { tag: 'Bài học L', text: 'Bạn đã chuyển hóa kinh nghiệm phát hiện đó thành bài học đào tạo cho đội ngũ ra sao?' }
          ]
        },
        {
          id: 'C9-07-P3',
          perspective: 'Góc 3 · Phản chứng Sự kiện Bất ngờ',
          lead: 'Bạn hãy trình bày một biến động ngoài dự báo từng xảy ra ảnh hưởng trực tiếp tới mảng phụ trách của bạn; những dấu hiệu nào trước đó đã bị bỏ sót và bạn đã nâng cấp phương pháp theo dõi ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Vì sao hệ thống theo dõi cũ không phát hiện sớm biến động đó?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã nhanh chóng đánh giá lại toàn bộ danh mục bị ảnh hưởng và thiết lập hàng rào kiểm soát mới nào?' },
            { tag: 'Số liệu R', text: 'Tổn thất được giới hạn ở mức nào và sau khi nâng cấp phương pháp, độ chính xác cảnh báo cải thiện ra sao?' },
            { tag: 'Bài học L', text: 'Đâu là 3 chỉ báo sớm quan trọng nhất mà bạn luôn kiểm tra mỗi tuần hiện nay?' }
          ]
        },
        {
          id: 'C9-07-P4',
          perspective: 'Góc 4 · Sáng tạo Biến Rủi ro thành Cơ hội',
          lead: 'Bạn hãy chia sẻ một tình huống khi phần lớn thị trường chỉ nhìn thấy rủi ro từ một sự kiện biến động, nhưng bằng phương pháp đánh giá logic bạn vừa phòng ngừa chặt rủi ro vừa nhìn thấy cơ hội phát triển mới.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Cách phân tích đa chiều của bạn khác với góc nhìn phổ thông của thị trường ở điểm nào?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thiết kế điều kiện kiểm soát đi kèm gì để khai thác cơ hội đó hoàn toàn trong ngưỡng an toàn?' },
            { tag: 'Số liệu R', text: 'Kết quả tăng trưởng vượt trội và tỷ lệ an toàn đạt được cho đơn vị là bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Cách nhìn nhận và phương pháp đánh giá đó đã được chia sẻ rộng rãi sang các đơn vị khác như thế nào?' }
          ]
        }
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
        {
          id: 'C9-08-P1',
          perspective: 'Góc 1 · Thực chiến Ra quyết định Cân bằng',
          lead: 'Bạn hãy kể lại một tình huống cấp bách tại mảng phụ trách buộc bạn phải ra quyết định nhanh khi cơ hội kinh doanh hấp dẫn đi kèm rủi ro đáng kể; bạn đã cân bằng hai vế đó như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Thời gian ra quyết định lúc đó gấp đến mức nào và các phương án lựa chọn bạn đặt lên bàn cân là gì?' },
            { tag: 'Tôi hóa A', text: 'Tiêu chí logic nào giúp bạn chốt phương án tối ưu và kèm theo điều kiện phòng ngừa rủi ro gì?' },
            { tag: 'Số liệu R', text: 'Quyết định nhanh đó mang lại kết quả kinh doanh và mức độ an toàn cụ thể ra sao?' },
            { tag: 'Chia sẻ 4–5', text: 'Khung xử lý tình huống cân bằng này có được bạn chia sẻ thành case tham khảo cho đơn vị khác không?' }
          ]
        },
        {
          id: 'C9-08-P2',
          perspective: 'Góc 2 · Lăng kính Khách hàng VIP (Áp lực)',
          lead: 'Bạn hãy chia sẻ một lần một khách hàng rất quan trọng yêu cầu giải quyết gấp một ngoại lệ vượt quy trình để kịp thương vụ; bạn đã giải quyết thế nào để không vi phạm rủi ro mà vẫn giữ được khách hàng?',
          probes: [
            { tag: 'Phễu S–T', text: 'Yêu cầu của khách hàng chạm vào điểm rủi ro cốt lõi nào và áp lực giữ khách lúc đó lớn ra sao?' },
            { tag: 'Tôi hóa – Cờ đỏ', text: 'Bạn đã từ chối phần rủi ro và đề xuất giải pháp thay thế hợp lệ nào nhanh nhất cho khách hàng?' },
            { tag: 'Số liệu R', text: 'Phản ứng của khách hàng, giá trị giao dịch an toàn giữ được và mối quan hệ sau đó ra sao?' },
            { tag: 'Bài học L', text: 'Làm thế nào để đội ngũ hiểu rằng "kiểm soát rủi ro chặt" không đồng nghĩa với "làm khó khách hàng"?' }
          ]
        },
        {
          id: 'C9-08-P3',
          perspective: 'Góc 3 · Phản chứng Thiếu thông tin',
          lead: 'Bạn hãy trình bày một vấn đề phát sinh đột ngột tại phòng khi dữ liệu chưa đầy đủ 100% nhưng nếu chần chừ sẽ mất cơ hội hoặc gây tổn thất lớn; bạn đã ra quyết định như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Trong điều kiện thiếu thông tin, bạn xác định ngưỡng tổn thất tối đa chấp nhận được ra sao?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tham vấn nhanh ai và đặt "van an toàn" (exit plan) nào phòng khi diễn biến xấu đi?' },
            { tag: 'Số liệu R', text: 'Kết quả cuối cùng của quyết định đó là gì? Có điểm nào phải điều chỉnh tiếp theo không?' },
            { tag: 'Bài học L', text: 'Bạn phân biệt thế nào giữa "ra quyết định nhanh có bản lĩnh" và "ra quyết định vội vàng cảm tính"?' }
          ]
        },
        {
          id: 'C9-08-P4',
          perspective: 'Góc 4 · Sáng tạo Giải pháp Hợp lệ',
          lead: 'Bạn hãy chia sẻ một tình huống tưởng như "bế tắc" (nếu làm thì rủi ro cao, nếu từ chối thì mất hẳn tăng trưởng) nhưng bạn đã tìm ra phương án thứ 3 sáng tạo để dung hòa cả rủi ro lẫn phát triển.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Vì sao hai phương án ban đầu đều không ổn và ý tưởng cho phương án thứ 3 đến từ đâu?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã cấu trúc lại sản phẩm, tài sản bảo đảm hoặc quy trình kiểm soát cụ thể ra sao?' },
            { tag: 'Số liệu R', text: 'Phương án thứ 3 đó tạo ra kết quả vượt trội cụ thể nào cho đơn vị?' },
            { tag: 'Lan tỏa 5đ', text: 'Cách cấu trúc giải pháp cân bằng này đã được chia sẻ cho các phòng/chi nhánh khác áp dụng chưa?' }
          ]
        }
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
        {
          id: 'C9-09-P1',
          perspective: 'Góc 1 · Thực chiến Ứng dụng Công nghệ/AI',
          lead: 'Bạn hãy kể lại một trường hợp cụ thể bạn ứng dụng công nghệ số hoặc AI tại phòng/nhóm giúp rút ngắn thời gian phục vụ hoặc nâng cao rõ rệt trải nghiệm khách hàng bên ngoài mà vẫn bảo đảm bảo mật.',
          probes: [
            { tag: 'Phễu S–T', text: 'Điểm chạm nào trong hành trình khách hàng trước đó gây chờ đợi hoặc bất tiện nhất?' },
            { tag: 'Tôi hóa – Bảo mật', text: 'Cụ thể bạn đã dùng công nghệ/AI nào và áp dụng hàng rào bảo mật gì để tuyệt đối không lộ dữ liệu KH?' },
            { tag: 'Số liệu R', text: 'Thời gian phục vụ, tỷ lệ giao dịch số (iPay/eFAST) hoặc điểm hài lòng khách hàng tăng bao nhiêu %?' },
            { tag: 'Lan tỏa 5đ', text: 'Cách ứng dụng số/AI này đã được bạn chia sẻ hướng dẫn cho phòng hoặc đơn vị khác cùng áp dụng chưa?' }
          ]
        },
        {
          id: 'C9-09-P2',
          perspective: 'Góc 2 · Lăng kính Khách hàng Nội bộ (360°)',
          lead: 'Bạn hãy chia sẻ một ví dụ về việc bạn ứng dụng công nghệ số hoặc AI để phục vụ "khách hàng nội bộ" (các phòng ban phối hợp hoặc chính cán bộ trong đơn vị) nhanh hơn, chính xác hơn và giảm thao tác thủ công.',
          probes: [
            { tag: 'Phễu S–T', text: 'Nhu cầu thường xuyên nhất mà các phòng ban nội bộ phàn nàn về tốc độ phản hồi của phòng bạn là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tự động hóa báo cáo, tra cứu dữ liệu hay chuẩn hóa luồng giao tiếp số bằng công cụ nào?' },
            { tag: 'Số liệu R', text: 'Số giờ công tiết kiệm mỗi tuần và phản hồi hài lòng từ các phòng ban nội bộ thay đổi ra sao?' },
            { tag: 'Lan tỏa 5đ', text: 'Có đơn vị nào khác sau khi thấy hiệu quả đã đề nghị bạn chuyển giao giải pháp này không?' }
          ]
        },
        {
          id: 'C9-09-P3',
          perspective: 'Góc 3 · Phản chứng Sức ì & An toàn Bảo mật',
          lead: 'Bạn hãy trình bày một lần bạn triển khai ứng dụng số/AI mới tại phòng nhưng gặp rào cản từ thói quen cũ của nhân sự/khách hàng hoặc lo ngại về bảo mật thông tin; bạn đã tháo gỡ như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Rào cản lớn nhất đến từ kỹ năng công nghệ, tâm lý ngại đổi mới hay quy định an toàn dữ liệu?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã hướng dẫn thực hành và thiết lập quy tắc "được làm – cấm làm" về bảo mật AI cho phòng ra sao?' },
            { tag: 'Số liệu R', text: 'Tỷ lệ cán bộ/khách hàng sử dụng thành thạo công cụ số đó sau 3 tháng đạt bao nhiêu %?' },
            { tag: 'Bài học L', text: 'Theo bạn, đâu là ranh giới an toàn tuyệt đối khi cán bộ ngân hàng sử dụng các công cụ AI hiện nay?' }
          ]
        },
        {
          id: 'C9-09-P4',
          perspective: 'Góc 4 · Sáng tạo Cá nhân hóa Trải nghiệm',
          lead: 'Bạn hãy chia sẻ một ý tưởng ứng dụng dữ liệu số hoặc AI sáng tạo nhất bạn từng thực hiện để thấu hiểu nhu cầu ngầm của khách hàng (nội bộ hoặc bên ngoài) và chủ động phục vụ trước khi họ yêu cầu.',
          probes: [
            { tag: 'Sáng tạo S–T', text: 'Bạn đã khai thác dữ liệu nào để dự đoán đúng thời điểm và nhu cầu thực sự của khách hàng?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã biến phân tích đó thành kịch bản chăm sóc hoặc công cụ số cụ thể như thế nào?' },
            { tag: 'Số liệu R', text: 'Tỷ lệ phản hồi tích cực, tỷ lệ bán chéo hoặc mức độ gắn bó của khách hàng tăng trưởng bao nhiêu?' },
            { tag: 'Lan tỏa 5đ', text: 'Giải pháp sáng tạo này đã được chia sẻ để các đơn vị khác trong VietinBank cùng thực hiện như thế nào?' }
          ]
        }
      ]
    }
  ];

  function getDefaultSheet(seed) {
    const s = Number(seed || 0);
    const selectedQuestionById = {};
    CRITERIA.forEach((cr, idx) => {
      const qIdx = (s + idx) % cr.questions.length;
      selectedQuestionById[cr.id] = cr.questions[qIdx].id;
    });
    return {
      variantSeed: s,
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
    SCALE_5,
    CRITERIA,
    getDefaultSheet,
    calculateWeightedSummary
  };
})();
