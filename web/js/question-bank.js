/* ==========================================================================
   VIETINBANK BEI STUDIO — MULTI-VERSION ANTI-LEAK QUESTION BANK (60 BEI × 240 PROBES)
   - 5 Leadership Competencies × 3 Levels (NV / QL / LDCT) × 4 Scenario Variants = 60 Lead BEI
   - Every Lead BEI uses narrative example openers:
     "Bạn hãy chia sẻ...", "Bạn hãy trình bày...", "Bạn hãy kể lại..."
   - Each question carries 4 tailored follow-up probing questions matched to its exact situation.
   - Anti-Repeat Generator produces distinct 3-option sheets per competency for same-position candidates.
   ========================================================================== */

window.VTB_QBANK = (function () {
  const BANK = {
    'LD-01': {
      NV: [
        {
          id: 'LD01-NV-V1',
          angle: 'V1 · Lập kế hoạch vượt mục tiêu',
          lead: 'Bạn hãy kể lại một mục tiêu hoặc chỉ tiêu lớn của phòng trong năm qua mà bạn đã chủ động lập kế hoạch dài hơi hơn thường lệ để hoàn thành vượt mức hoặc đóng góp vào mục tiêu chung của đơn vị.',
          probes: [
            { tag: 'Phễu S–T', text: 'Tại thời điểm nhận chỉ tiêu đó, bạn phân tích thấy yếu tố bối cảnh và rào cản lớn nhất là gì?' },
            { tag: 'Tôi hóa A', text: 'Chính xác bạn đã tự chia nhỏ lộ trình theo tuần/tháng và phân bổ quỹ thời gian cá nhân như thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả định lượng cuối kỳ đạt bao nhiêu % kế hoạch và vượt mức trung bình của nhóm ra sao?' },
            { tag: 'Bài học L', text: 'Từ kế hoạch đó, bạn đã đúc rút nguyên tắc lập kế hoạch nào để áp dụng cho các kỳ tiếp theo?' }
          ]
        },
        {
          id: 'LD01-NV-V2',
          angle: 'V2 · Xoay chuyển khi kế hoạch lệch tiến độ',
          lead: 'Bạn hãy chia sẻ một tình huống thực tế khi kế hoạch công việc quan trọng của bạn đột ngột bị ảnh hưởng bởi biến động thị trường hoặc thay đổi chính sách, buộc bạn phải điều chỉnh hướng đi kịp thời.',
          probes: [
            { tag: 'Phễu S–T', text: 'Dấu hiệu sớm nào giúp bạn nhận ra kế hoạch ban đầu sẽ không còn khả thi nếu giữ nguyên?' },
            { tag: 'Tôi hóa A', text: 'Khi phát hiện lệch tiến độ, trực tiếp bạn đã đề xuất phương án điều chỉnh nào với cấp trên và triển khai ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Sau điều chỉnh, bạn đã cứu vãn hoặc bù đắp được chính xác bao nhiêu % mục tiêu đề ra?' },
            { tag: 'Phản chứng L', text: 'Nếu được quay lại thời điểm trước biến động, bạn sẽ chuẩn bị kịch bản dự phòng nào sớm hơn?' }
          ]
        },
        {
          id: 'LD01-NV-V3',
          angle: 'V3 · Kết nối công việc với định hướng đơn vị',
          lead: 'Bạn hãy trình bày một ví dụ cụ thể về lần bạn nhận ra một cơ hội kinh doanh hoặc tối ưu vận hành phù hợp với định hướng trọng tâm của Chi nhánh/Đơn vị và chủ động biến nó thành hành động thực tế.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn dựa trên thông tin hay định hướng nào của đơn vị để nhận diện cơ hội đó là trọng tâm cần ưu tiên?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tự thu thập dữ liệu, xây dựng đề xuất và phối hợp với các bộ phận liên quan theo các bước nào?' },
            { tag: 'Kiểm chứng R', text: 'Hành động chủ động đó mang lại giá trị đo lường cụ thể nào cho phòng/đơn vị (doanh số, CASA, giờ công)?' },
            { tag: 'Bài học L', text: 'Trải nghiệm đó giúp bạn thay đổi góc nhìn như thế nào khi chuẩn bị bước lên vai trò Phó phòng?' }
          ]
        },
        {
          id: 'LD01-NV-V4',
          angle: 'V4 · Ưu tiên nguồn lực khi quá tải đa nhiệm vụ',
          lead: 'Bạn hãy kể lại một giai đoạn cao điểm bạn phải đồng thời đảm nhận nhiều nhiệm vụ quan trọng có hạn chót sát nhau; bạn đã xác định thứ tự ưu tiên theo mục tiêu lớn và tổ chức thực hiện như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Trong loạt đầu việc đó, bạn dùng tiêu chí nào để quyết định việc nào làm trước, việc nào dời lại hoặc xin hỗ trợ?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã trao đổi với quản lý trực tiếp và đồng nghiệp thế nào để không ảnh hưởng tiến độ chung của phòng?' },
            { tag: 'Kiểm chứng R', text: 'Cuối giai đoạn cao điểm, có nhiệm vụ nào bị trễ hạn không và mức độ hoàn thành tổng thể đạt bao nhiêu %?' },
            { tag: 'Phản chứng L', text: 'Có quyết định ưu tiên nào khi đó khiến bạn phải rút kinh nghiệm sâu sắc sau này không?' }
          ]
        }
      ],
      QL: [
        {
          id: 'LD01-QL-V1',
          angle: 'V1 · Chuyển hóa chiến lược thành kế hoạch phòng',
          lead: 'Bạn hãy trình bày một lần bạn tiếp nhận định hướng và chỉ tiêu thách thức từ Ban Giám đốc, sau đó chuyển hóa thành kế hoạch hành động, phân bổ nguồn lực và giao việc rõ ràng cho từng thành viên trong phòng.',
          probes: [
            { tag: 'Phễu – Phân tích', text: 'Trước khi chia kế hoạch, bạn đã phân tích điểm mạnh, điểm nghẽn và năng lực từng cán bộ dựa trên dữ liệu nào?' },
            { tag: 'Tôi hóa – Truyền thông', text: 'Chính xác bạn đã truyền thông bối cảnh ra sao để nhân viên hiểu "tại sao phải làm" thay vì chỉ nhận chỉ tiêu?' },
            { tag: 'Kiểm chứng – Giám sát', text: 'Cơ chế theo dõi tiến độ hàng tuần của bạn là gì? Hãy nêu 1 nút thắt cụ thể bạn trực tiếp tháo gỡ cùng nhân viên.' },
            { tag: 'Kết quả & Điều chỉnh R–L', text: 'Kết quả cuối kỳ phòng đạt bao nhiêu % kế hoạch và bạn đã chuẩn hóa lại quy trình giao việc ra sao?' }
          ]
        },
        {
          id: 'LD01-QL-V2',
          angle: 'V2 · Điều chỉnh kế hoạch phòng trước biến động lớn',
          lead: 'Bạn hãy chia sẻ một tình huống thực tế khi kế hoạch kinh doanh hoặc vận hành giữa năm của phòng gặp rào cản lớn ngoài dự kiến, buộc bạn phải tái cấu trúc mục tiêu và điều phối lại nguồn lực để vẫn về đích.',
          probes: [
            { tag: 'Phễu S–T', text: 'Thời điểm nào bạn phát hiện kế hoạch cũ không thể giúp phòng về đích và mức độ thiếu hụt lúc đó là bao nhiêu?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã trực tiếp điều chuyển nguồn lực, thay đổi phân khúc khách hàng hay cách làm việc cụ thể ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Bạn đã báo cáo, thuyết phục Ban Giám đốc thế nào và kết quả cuối năm phòng đạt những con số cụ thể nào?' },
            { tag: 'Failure Flip L', text: 'Trong quá trình xoay chuyển đó, có quyết định nào chưa hiệu quả khiến bạn phải sửa ngay không?' }
          ]
        },
        {
          id: 'LD01-QL-V3',
          angle: 'V3 · Định hướng & tạo đồng thuận đội ngũ trước mục tiêu khó',
          lead: 'Bạn hãy kể lại một giai đoạn phòng bạn được giao một nhiệm vụ chiến lược mới khiến nhiều cán bộ lo ngại không khả thi; bạn đã phân tích bối cảnh và dẫn dắt đội ngũ tin tưởng triển khai như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Nỗi lo hoặc phản đối lớn nhất từ đội ngũ lúc đó là gì và nguyên nhân gốc rễ nằm ở đâu?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã dùng lập luận, dữ liệu và lộ trình từng bước cụ thể nào để giải tỏa tâm lý và tạo sự đồng lòng?' },
            { tag: 'Kiểm chứng R', text: 'Mất bao lâu để toàn phòng bắt nhịp và kết quả thực hiện nhiệm vụ chiến lược đó đạt mức nào?' },
            { tag: 'Bài học L', text: 'Bạn rút ra bài học gì về nghệ thuật truyền thông định hướng của người quản lý cấp phòng?' }
          ]
        },
        {
          id: 'LD01-QL-V4',
          angle: 'V4 · Phân tích xu hướng & đề xuất chương trình hành động mới',
          lead: 'Bạn hãy chia sẻ một ví dụ gần đây khi bạn chủ động phân tích sự thay đổi của thị trường hoặc hành vi khách hàng để đề xuất một chương trình hành động mới cho phòng lên cấp trên phê duyệt.',
          probes: [
            { tag: 'Phễu – Dữ liệu', text: 'Những chỉ báo thị trường hoặc số liệu nội bộ nào cho thấy phòng cần hành động ngay trước đối thủ?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã dự trù nguồn lực, chi phí và các mốc kiểm soát chính trong đề xuất đó như thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Sau khi triển khai, chương trình đó đóng góp chính xác bao nhiêu vào hiệu quả chung của phòng/đơn vị?' },
            { tag: 'Phản chứng L', text: 'Nếu nhân rộng chương trình này lên quy mô nhiều phòng hơn ở vị trí cao hơn, bạn sẽ điều chỉnh điểm nào?' }
          ]
        }
      ],
      LDCT: [
        {
          id: 'LD01-LDCT-V1',
          angle: 'V1 · Hoạch định trung–dài hạn & tối ưu nguồn lực đơn vị',
          lead: 'Bạn hãy trình bày một lần bạn phân tích xu hướng thị trường và chiến lược Ngân hàng để xây dựng kế hoạch ngắn–trung–dài hạn cho đơn vị, tối ưu nguồn lực đa phòng ban nhằm tạo tăng trưởng bền vững.',
          probes: [
            { tag: 'Phễu – Dự báo', text: 'Những tín hiệu vĩ mô và nội bộ nào giúp bạn dự đoán tác động đến đơn vị trước khi xu hướng trở nên rõ rệt?' },
            { tag: 'Tôi hóa – Đánh đổi', text: 'Bạn đã phải cắt giảm, đánh đổi hoặc điều động nguồn lực giữa các phòng/tổ ra sao? Ai phản đối mạnh nhất?' },
            { tag: 'Kiểm chứng R', text: 'Hãy nêu 2–3 chỉ số định lượng chứng minh đơn vị tăng trưởng bền vững sau 1–2 năm triển khai.' },
            { tag: 'Failure Flip L', text: 'Giả định chiến lược nào ban đầu của bạn bị lệch so với thực tế và bạn đã rút ra nguyên tắc điều hành nào?' }
          ]
        },
        {
          id: 'LD01-LDCT-V2',
          angle: 'V2 · Lèo lái đơn vị vượt biến động vĩ mô / thị trường',
          lead: 'Bạn hãy kể lại một giai đoạn đơn vị bạn chịu tác động mạnh từ biến động thị trường, cạnh tranh gay gắt hoặc thay đổi cơ chế điều hành; bạn đã điều chỉnh chiến lược và điều động nguồn lực ra sao để về đích?',
          probes: [
            { tag: 'Phễu S–T', text: 'Thời điểm căng thẳng nhất, đơn vị đối mặt với nguy cơ sụt giảm ở những mảng trọng yếu nào?' },
            { tag: 'Tôi hóa A', text: 'Các quyết định điều hành mang dấu ấn cá nhân bạn để tái cân bằng danh mục và giữ nhịp toàn đơn vị là gì?' },
            { tag: 'Kiểm chứng R', text: 'Thứ hạng và các chỉ tiêu cốt lõi (CASA, dư nợ, thu phí, lợi nhuận) của đơn vị cuối kỳ đạt cụ thể ra sao?' },
            { tag: 'Bài học L', text: 'Bạn đã thiết lập cơ chế giám sát sớm nào để đơn vị chủ động hơn trước các cú sốc tương lai?' }
          ]
        },
        {
          id: 'LD01-LDCT-V3',
          angle: 'V3 · Truyền thông tầm nhìn & hợp lực đa phòng ban',
          lead: 'Bạn hãy chia sẻ một tình huống bạn cần triển khai một định hướng chiến lược mới đòi hỏi sự phối hợp đồng bộ giữa nhiều phòng/tổ có mục tiêu ngắn hạn khác nhau; bạn đã dẫn dắt và tháo gỡ xung đột ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Mâu thuẫn ưu tiên lớn nhất giữa các phòng ban trong đơn vị lúc đó là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã truyền thông tầm nhìn chung và phân định rõ trách nhiệm, KPI phối hợp tới từng Trưởng phòng như thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Sự phối hợp liên phòng thay đổi đo lường được thế nào và mục tiêu cuối cùng đạt kết quả gì?' },
            { tag: 'Phản chứng L', text: 'Có phòng/nhóm nào chậm chuyển biến nhất và bạn đã hỗ trợ tháo gỡ khó khăn thực tế cho họ ra sao?' }
          ]
        },
        {
          id: 'LD01-LDCT-V4',
          angle: 'V4 · Tái cấu trúc mảng yếu kém của đơn vị',
          lead: 'Bạn hãy trình bày một trường hợp cụ thể khi bạn tiếp nhận hoặc trực tiếp tái cấu trúc một mảng nghiệp vụ/phòng ban hoạt động dưới kỳ vọng tại đơn vị để đưa nó trở lại quỹ đạo tăng trưởng.',
          probes: [
            { tag: 'Phễu – Chẩn đoán', text: 'Trong 30–60 ngày đầu, bạn đã dùng dữ liệu và cách tiếp cận nào để bắt đúng nguyên nhân gốc rễ của sự trì trệ?' },
            { tag: 'Tôi hóa A', text: 'Ba hành động mang tính bước ngoặt nhất do trực tiếp bạn quyết định trong kế hoạch tái cấu trúc là gì?' },
            { tag: 'Kiểm chứng R', text: 'Sau 6–12 tháng, hiệu suất và đóng góp của mảng đó tăng trưởng chính xác bao nhiêu %?' },
            { tag: 'Bài học L', text: 'Điều gì làm nên khác biệt giữa việc "chữa cháy ngắn hạn" và "tái cấu trúc bền vững" ở tầm Giám đốc?' }
          ]
        }
      ]
    },

    'LD-02': {
      NV: [
        {
          id: 'LD02-NV-V1',
          angle: 'V1 · Kèm cặp đồng nghiệp mới không làm thay',
          lead: 'Bạn hãy kể lại một lần bạn trực tiếp hướng dẫn, kèm cặp một đồng nghiệp mới hoặc nhân sự còn yếu nghiệp vụ giúp họ làm chủ công việc khi bạn chưa giữ chức danh quản lý chính thức.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã quan sát và phát hiện chính xác điểm nghẽn kiến thức hay kỹ năng nào của đồng nghiệp đó?' },
            { tag: 'Tôi hóa A', text: 'Cụ thể bạn đã hướng dẫn từng bước như thế nào để họ tự xử lý được thay vì bạn làm hộ cho nhanh?' },
            { tag: 'Kiểm chứng R', text: 'Sau bao lâu đồng nghiệp đó tự làm độc lập được và tỷ lệ sai sót hoặc năng suất thay đổi ra sao?' },
            { tag: 'Bài học L', text: 'Qua lần kèm cặp đó, bạn thấy thử thách lớn nhất khi phát triển người khác là gì?' }
          ]
        },
        {
          id: 'LD02-NV-V2',
          angle: 'V2 · Góp ý thẳng thắn khi đồng nghiệp mắc sai sót',
          lead: 'Bạn hãy chia sẻ một tình huống khi một đồng nghiệp cùng phối hợp liên tục mắc lỗi hoặc thiếu trách nhiệm làm ảnh hưởng tiến độ chung; bạn đã trao đổi, góp ý và hỗ trợ họ cải thiện như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Lúc đó mối quan hệ giữa hai người ra sao và vì sao bạn chọn trực tiếp trao đổi thay vì né tránh?' },
            { tag: 'Tôi hóa – Nguyên văn', text: 'Chính xác bạn đã mở lời và góp ý nguyên văn thế nào để họ không tự ái mà đón nhận tích cực?' },
            { tag: 'Kiểm chứng R', text: 'Hành vi làm việc của họ sau cuộc trao đổi thay đổi cụ thể ra sao và tiến độ chung có về đích không?' },
            { tag: 'Văn hóa L', text: 'Điều gì giúp lời góp ý trở nên xây dựng, đúng chuẩn mực thấu cảm thay vì chỉ trích cá nhân?' }
          ]
        },
        {
          id: 'LD02-NV-V3',
          angle: 'V3 · Điều phối nhóm nhỏ vượt áp lực cao điểm',
          lead: 'Bạn hãy trình bày một trải nghiệm gần đây khi bạn đứng ra điều phối một nhóm nhỏ đồng nghiệp xử lý một dự án hoặc đợt chiến dịch gấp rút; bạn đã phân công theo thế mạnh và giữ tinh thần nhóm ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Nhóm lúc đó có mấy người và bạn dựa vào đâu để biết thế mạnh từng người nhằm phân công hợp lý?' },
            { tag: 'Tôi hóa A', text: 'Khi có thành viên nản chí hoặc quá tải giữa chừng, chính xác bạn đã làm gì để khích lệ và hỗ trợ họ?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả của nhóm đạt được là gì và các thành viên đánh giá vai trò điều phối của bạn ra sao?' },
            { tag: 'Bài học L', text: 'Nếu ở vai trò Phó phòng chính thức, bạn sẽ làm khác đi điều gì trong cách điều phối nhóm?' }
          ]
        },
        {
          id: 'LD02-NV-V4',
          angle: 'V4 · Lan tỏa tri thức & xây dựng môi trường hợp tác',
          lead: 'Bạn hãy kể lại một lần bạn chủ động chia sẻ bí quyết, tài liệu hoặc tổ chức buổi trao đổi chuyên môn giúp cả nhóm nâng cao hiệu quả làm việc và gắn kết hơn.',
          probes: [
            { tag: 'Phễu S–T', text: 'Điều gì thôi thúc bạn chia sẻ kinh nghiệm cá nhân trong khi nhiều người thường giữ làm lợi thế riêng?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã hệ thống hóa nội dung chia sẻ và tổ chức hướng dẫn thực hành như thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Có bao nhiêu đồng nghiệp áp dụng thành công và kết quả chung của phòng được cải thiện ra sao?' },
            { tag: 'Bài học L', text: 'Theo bạn, một Phó phòng cần làm gì mỗi ngày để duy trì văn hóa học hỏi trong đội ngũ?' }
          ]
        }
      ],
      QL: [
        {
          id: 'LD02-QL-V1',
          angle: 'V1 · Chẩn đoán & kèm cặp nhân sự có khoảng trống năng lực',
          lead: 'Bạn hãy kể lại một trường hợp nhân sự trong phòng từng có khoảng trống năng lực rõ rệt hoặc hiệu suất tụt dốc mà bạn đã chẩn đoán, trực tiếp kèm cặp giúp họ bứt phá trở lại.',
          probes: [
            { tag: 'Phễu – Chẩn đoán', text: 'Dựa trên bằng chứng cụ thể nào bạn xác định khoảng trống của họ nằm ở kiến thức, kỹ năng hay thái độ?' },
            { tag: 'Tôi hóa – Coaching', text: 'Lộ trình kèm cặp 3–6 tháng do chính bạn thiết kế gồm những hoạt động và mốc kiểm tra nào?' },
            { tag: 'Kiểm chứng R', text: 'Hiệu suất KPI và xếp loại của nhân sự đó trước và sau kèm cặp thay đổi cụ thể ra sao?' },
            { tag: 'Văn hóa L', text: 'Bạn làm gì để nhân sự cảm thấy được đồng hành tin tưởng thay vì bị giám sát áp đặt?' }
          ]
        },
        {
          id: 'LD02-QL-V2',
          angle: 'V2 · Tạo động lực & phát triển nhân tài tiềm năng',
          lead: 'Bạn hãy chia sẻ một ví dụ cụ thể về cách bạn nhận diện một cán bộ tiềm năng trong phòng, tìm hiểu nguyện vọng nghề nghiệp và tạo điều kiện/đề xuất cấp trên giúp họ phát triển lên nấc thang cao hơn.',
          probes: [
            { tag: 'Phễu S–T', text: 'Dấu hiệu hành vi nào khiến bạn tin rằng nhân sự này có tố chất vượt trội cần đầu tư phát triển?' },
            { tag: 'Tôi hóa A', text: 'Ngoài lương thưởng, bạn đã giao thử thách mới, trao quyền hay đề xuất lộ trình đào tạo cụ thể nào cho họ?' },
            { tag: 'Kiểm chứng R', text: 'Hiện tại nhân sự đó đã trưởng thành, được quy hoạch Next Gen hay bổ nhiệm như thế nào?' },
            { tag: 'Phản chứng L', text: 'Bạn có từng lo ngại khi đào tạo nhân viên quá giỏi họ sẽ chuyển sang đơn vị khác không? Bạn xử lý tâm lý đó ra sao?' }
          ]
        },
        {
          id: 'LD02-QL-V3',
          angle: 'V3 · Xử lý trường hợp nhân sự kháng cự hoặc không đạt chuẩn',
          lead: 'Bạn hãy trình bày một tình huống khó xử nhất khi một nhân sự trong phòng dù đã được nhắc nhở nhưng vẫn làm việc thiếu kỷ luật hoặc không đạt yêu cầu; bạn đã trao đổi và xử lý công bằng, minh bạch ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Mức độ ảnh hưởng của nhân sự đó tới kết quả chung và tinh thần các thành viên khác trong phòng là gì?' },
            { tag: 'Tôi hóa – Văn hóa', text: 'Trong buổi trao đổi thẳng thắn với họ, bạn đã nói gì và đặt ra cam kết cải thiện (PIP) cụ thể thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Kết cục của trường hợp đó là gì và đội ngũ còn lại phản ứng ra sao trước cách xử lý của bạn?' },
            { tag: 'Cờ đỏ / Bài học L', text: 'Làm sao bạn đảm bảo việc xử lý nghiêm minh mà vẫn tôn trọng nhân phẩm, không mạt sát hay định kiến?' }
          ]
        },
        {
          id: 'LD02-QL-V4',
          angle: 'V4 · Xây dựng môi trường công bằng & giữ chân đội ngũ',
          lead: 'Bạn hãy kể lại một giai đoạn áp lực cao khiến tinh thần phòng đi xuống hoặc có nguy cơ biến động nhân sự; bạn đã làm gì để xây dựng môi trường cởi mở, công bằng và gắn kết đội ngũ?',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã lắng nghe tâm tư cán bộ bằng cách nào để phát hiện nguyên nhân thực sự khiến họ mệt mỏi?' },
            { tag: 'Tôi hóa A', text: 'Những thay đổi cụ thể trong cách phân công, ghi nhận hoặc sinh hoạt phòng do bạn khởi xướng là gì?' },
            { tag: 'Kiểm chứng R', text: 'Tỷ lệ nghỉ việc, mức độ gắn kết và kết quả hoàn thành KPI của phòng thay đổi ra sao sau đó?' },
            { tag: 'Bài học L', text: 'Theo kinh nghiệm của bạn, yếu tố nào giữ chân cán bộ giỏi tại VietinBank bền vững nhất?' }
          ]
        }
      ],
      LDCT: [
        {
          id: 'LD02-LDCT-V1',
          angle: 'V1 · Xây dựng đội ngũ kế cận & trao quyền có kiểm soát',
          lead: 'Bạn hãy trình bày cách bạn nhận diện đội ngũ kế cận trên quy mô toàn đơn vị, áp dụng đa dạng phương pháp phát triển và thực hiện trao quyền gắn với kiểm soát rủi ro cho các quản lý chủ chốt.',
          probes: [
            { tag: 'Phễu – Hệ thống', text: 'Bạn dùng khung tiêu chí và công cụ nào để đánh giá tiềm năng cán bộ toàn đơn vị bảo đảm công bằng, minh bạch?' },
            { tag: 'Tôi hóa – Trao quyền', text: 'Hãy lấy 1 mảng trọng yếu bạn đã trao quyền: phạm vi ủy quyền đến đâu và điểm kiểm soát rủi ro đặt ở đâu?' },
            { tag: 'Kiểm chứng R', text: 'Trong 2 năm qua, bao nhiêu cán bộ dưới quyền bạn đã được quy hoạch Top 500/Next Gen hoặc bổ nhiệm thành công?' },
            { tag: 'Bài học L', text: 'Ranh giới giữa "trao quyền tin tưởng" và "buông lỏng quản lý" trong thực tế điều hành của bạn là gì?' }
          ]
        },
        {
          id: 'LD02-LDCT-V2',
          angle: 'V2 · Phản chứng sự cố khi trao quyền thất bại',
          lead: 'Bạn hãy chia sẻ một lần bạn tin tưởng trao quyền một nhiệm vụ quan trọng cho quản lý cấp dưới nhưng họ xử lý sai hoặc gây ảnh hưởng tiến độ/khách hàng; bạn đã đứng ra chịu trách nhiệm và xử lý ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Sự cố cụ thể là gì và bạn phát hiện ra sai sót đó ở giai đoạn nào?' },
            { tag: 'Tôi hóa – Bản lĩnh', text: 'Trước cấp trên và khách hàng, bạn xử lý trách nhiệm thế nào? Sau đó bạn họp rút kinh nghiệm với cấp dưới ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Cán bộ đó sau sự cố có mất tự tin không hay trưởng thành hơn? Bạn có tiếp tục trao quyền cho họ không?' },
            { tag: 'Văn hóa L', text: 'Bạn đã điều chỉnh cơ chế phân quyền và kiểm soát như thế nào sau bài học đó?' }
          ]
        },
        {
          id: 'LD02-LDCT-V3',
          angle: 'V3 · Luân chuyển & đa dạng hóa phương pháp phát triển cán bộ',
          lead: 'Bạn hãy kể lại một kế hoạch phát triển năng lực quy mô đơn vị (như luân chuyển cán bộ, dự án chéo, mentoring đa cấp) mà bạn trực tiếp khởi xướng để giải bài toán thiếu hụt nhân sự chủ chốt.',
          probes: [
            { tag: 'Phễu S–T', text: 'Khoảng trống năng lực lớn nhất của đội ngũ quản lý cấp phòng tại đơn vị khi đó là gì?' },
            { tag: 'Tôi hóa A', text: 'Khi một số Trưởng phòng ngại "mất người giỏi" lúc luân chuyển, trực tiếp bạn đã thuyết phục và thiết kế cơ chế ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Sau 12 tháng, năng lực kế cận và hiệu quả phối hợp liên phòng của đơn vị cải thiện đo lường được thế nào?' },
            { tag: 'Bài học L', text: 'Kinh nghiệm đắt giá nhất của bạn khi triển khai phát triển đội ngũ ở tầm Ban Giám đốc là gì?' }
          ]
        },
        {
          id: 'LD02-LDCT-V4',
          angle: 'V4 · Kiến tạo văn hóa công bằng & tạo động lực đa thế hệ',
          lead: 'Bạn hãy trình bày cách bạn tạo động lực và xây dựng môi trường làm việc công bằng, minh bạch, gắn kết cho một tập thể đa thế hệ (cả cán bộ lâu năm lẫn nhân sự trẻ Gen Z) tại đơn vị.',
          probes: [
            { tag: 'Phễu S–T', text: 'Sự khác biệt về kỳ vọng và phong cách làm việc giữa các nhóm cán bộ tại đơn vị từng gây ra mâu thuẫn gì?' },
            { tag: 'Tôi hóa A', text: 'Những chính sách ghi nhận, phản hồi minh bạch hoặc hình thức tạo động lực cụ thể nào do bạn dẫn dắt?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả khảo sát gắn kết nội bộ, tỷ lệ giữ chân nhân tài và năng suất lao động của đơn vị biến chuyển ra sao?' },
            { tag: 'Bài học L', text: 'Vai trò "làm gương" của người đứng đầu đơn vị thể hiện rõ nhất ở những hành động cụ thể nào?' }
          ]
        }
      ]
    },

    'LD-03': {
      NV: [
        {
          id: 'LD03-NV-V1',
          angle: 'V1 · Phát hiện điểm nghẽn & đề xuất cải tiến quy trình',
          lead: 'Bạn hãy kể lại một điểm nghẽn hoặc thao tác rườm rà trong công việc hằng ngày mà bạn chủ động phát hiện, đề xuất cách làm mới và thuyết phục triển khai thành công.',
          probes: [
            { tag: 'Phễu S–T', text: 'Vì sao nhiều người quen làm theo lối cũ mà bạn lại nhận ra đó là điểm nghẽn cần tháo gỡ?' },
            { tag: 'Tôi hóa A', text: 'Trước khi trình quản lý, bạn đã tự thử nghiệm hoặc chuẩn bị số liệu chứng minh tính khả thi ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Giải pháp của bạn giúp rút ngắn chính xác bao nhiêu thời gian, chi phí hoặc sai sót nghiệp vụ?' },
            { tag: 'Bài học L', text: 'Điều gì khiến ý tưởng của bạn đi được từ "trên giấy" vào thực tế vận hành?' }
          ]
        },
        {
          id: 'LD03-NV-V2',
          angle: 'V2 · Thuyết phục triển khai ý tưởng khi gặp hoài nghi',
          lead: 'Bạn hãy chia sẻ một lần bạn đưa ra một sáng kiến hoặc cách tiếp cận khách hàng mới nhưng ban đầu vấp phải sự hoài nghi từ đồng nghiệp hoặc cấp trên; bạn đã chứng minh và vượt qua rào cản đó ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Lý do phản đối xác đáng nhất của mọi người lúc đó là gì và bạn đã lắng nghe họ thế nào?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã điều chỉnh ý tưởng hoặc đề xuất thí điểm phạm vi nhỏ (pilot) như thế nào để giảm lo ngại?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả thí điểm cụ thể là gì và sau đó mọi người đón nhận giải pháp đó ra sao?' },
            { tag: 'Phản chứng L', text: 'Góc nhìn phản biện của người khác đã giúp ý tưởng của bạn hoàn thiện hơn ở điểm nào?' }
          ]
        },
        {
          id: 'LD03-NV-V3',
          angle: 'V3 · Sáng tạo giải pháp nâng cao trải nghiệm khách hàng',
          lead: 'Bạn hãy trình bày một trường hợp cụ thể khi bạn nhận ra một "nỗi đau" (pain point) của khách hàng mà sản phẩm/quy trình cũ chưa giải quyết tốt, và bạn đã sáng tạo cách làm mới mang lại giá trị rõ rệt.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã lắng nghe hay quan sát hành vi khách hàng thế nào để phát hiện vấn đề mà họ ít nói thẳng?' },
            { tag: 'Tôi hóa A', text: 'Chính xác bạn đã thiết kế và triển khai thay đổi nào trong phạm vi thẩm quyền để phục vụ khách hàng tốt hơn?' },
            { tag: 'Kiểm chứng R', text: 'Phản hồi của khách hàng và tỷ lệ sử dụng dịch vụ/quay lại thay đổi cụ thể ra sao?' },
            { tag: 'Bài học L', text: 'Nếu lên vị trí Phó phòng, bạn sẽ nhân rộng sáng kiến này cho cả nhóm như thế nào?' }
          ]
        },
        {
          id: 'LD03-NV-V4',
          angle: 'V4 · Học hỏi từ một thử nghiệm cải tiến chưa thành công',
          lead: 'Bạn hãy kể lại một lần bạn mạnh dạn thử nghiệm một cách làm mới nhưng kết quả ban đầu không như kỳ vọng; bạn đã xử lý, rút bài học và cải tiến lại như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Kỳ vọng ban đầu của bạn là gì và dấu hiệu nào cho thấy thử nghiệm đang đi chệch hướng?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã dừng/điều chỉnh kịp thời thế nào để không ảnh hưởng đến công việc chung và khách hàng?' },
            { tag: 'Kiểm chứng R', text: 'Phiên bản cải tiến lần hai (hoặc cách làm thay thế) đã mang lại kết quả thực tế gì?' },
            { tag: 'Bài học L', text: 'Thất bại nhỏ đó dạy bạn nguyên tắc gì về quản trị rủi ro khi đổi mới?' }
          ]
        }
      ],
      QL: [
        {
          id: 'LD03-QL-V1',
          angle: 'V1 · Bảo trợ sáng kiến của nhân viên tại phòng',
          lead: 'Bạn hãy kể lại một sáng kiến cải tiến xuất phát từ ý tưởng của cán bộ trong phòng mà bạn đã đánh giá, đồng hành tháo gỡ rào cản, bảo trợ triển khai và ghi nhận xứng đáng.',
          probes: [
            { tag: 'Phễu S–T', text: 'Sáng kiến đó giải quyết điểm nghẽn gốc rễ nào của phòng và vì sao bạn chọn bảo trợ nó?' },
            { tag: 'Tôi hóa A', text: 'Chính xác bạn đã hỗ trợ nguồn lực, kết nối các phòng khác và đứng ra bảo vệ nhân viên thử nghiệm ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Tác động định lượng sau 3–6 tháng vận hành là gì? Bạn đã ghi nhận công sức nhân viên bằng cách nào?' },
            { tag: 'Bài học L', text: 'Sau sự việc đó, số lượng ý tưởng mới nhân viên gửi về cho bạn thay đổi như thế nào?' }
          ]
        },
        {
          id: 'LD03-QL-V2',
          angle: 'V2 · Xây dựng môi trường an toàn tâm lý không phán xét',
          lead: 'Bạn hãy chia sẻ một tình huống khi nhân viên trong phòng đề xuất một ý tưởng táo bạo nhưng còn nhiều lỗ hổng hoặc thử nghiệm bị thất bại; bạn đã phản ứng và xây dựng môi trường an toàn tâm lý thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Ý tưởng đó có điểm yếu gì và thái độ của các thành viên khác trong phòng lúc đó ra sao?' },
            { tag: 'Tôi hóa – Nguyên văn', text: 'Bạn đã trao đổi nguyên văn thế nào để chỉ ra điểm cần sửa mà vẫn giữ lửa sáng tạo cho nhân viên?' },
            { tag: 'Kiểm chứng R', text: 'Nhân sự đó sau này có tiếp tục đóng góp sáng kiến khả thi hơn không? Hãy kể 1 minh chứng cụ thể.' },
            { tag: 'Văn hóa L', text: 'Bạn áp dụng nguyên tắc gì trong các cuộc họp phòng để khuyến khích phản biện xây dựng?' }
          ]
        },
        {
          id: 'LD03-QL-V3',
          angle: 'V3 · Tái thiết kế quy trình xóa nút thắt hiệu suất phòng',
          lead: 'Bạn hãy trình bày một đợt cải tiến toàn diện cách làm việc hoặc quy trình nghiệp vụ trong phòng do bạn chủ trì nhằm tháo gỡ điểm nghẽn kéo dài và nâng bật năng suất đội ngũ.',
          probes: [
            { tag: 'Phễu – Gốc rễ', text: 'Bạn và đội ngũ đã phân tích quy trình cũ thế nào để xác định đúng nút thắt cốt lõi?' },
            { tag: 'Tôi hóa A', text: 'Khi vấp phải sức ì thói quen của nhân sự lâu năm, trực tiếp bạn đã dẫn dắt họ chuyển đổi ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Năng suất lao động, thời gian xử lý hồ sơ hoặc chi phí phòng thay đổi chính xác bao nhiêu %?' },
            { tag: 'Lan tỏa L', text: 'Sáng kiến đó đã được bạn đề xuất lên Ban Giám đốc để áp dụng cho các phòng khác chưa?' }
          ]
        },
        {
          id: 'LD03-QL-V4',
          angle: 'V4 · Đề xuất giải pháp mới vượt rào cản liên phòng',
          lead: 'Bạn hãy kể lại một lần điểm nghẽn của phòng liên quan trực tiếp đến quy trình phối hợp với phòng/bộ phận khác; bạn đã chủ động đề xuất giải pháp mới và thuyết phục các bên cùng đổi mới ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Nút thắt phối hợp đó đã gây ảnh hưởng thế nào đến khách hàng và KPI của cả hai bên?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã chuẩn bị giải pháp "cùng thắng" (win-win) gì để phòng bạn đồng thuận thay đổi cách làm?' },
            { tag: 'Kiểm chứng R', text: 'Thời gian phối hợp và mức độ hài lòng nội bộ/khách hàng cải thiện đo được cụ thể ra sao?' },
            { tag: 'Bài học L', text: 'Bài học lớn nhất của bạn khi thúc đẩy đổi mới vượt ra ngoài ranh giới phòng mình là gì?' }
          ]
        }
      ],
      LDCT: [
        {
          id: 'LD03-LDCT-V1',
          angle: 'V1 · Bảo trợ sáng kiến đột phá & nhân rộng toàn hệ thống',
          lead: 'Bạn hãy trình bày một sáng kiến mang lại giá trị lớn cho đơn vị hoặc Ngân hàng mà bạn đã thẩm định tác động, trực tiếp bảo trợ triển khai và thúc đẩy nhân rộng.',
          probes: [
            { tag: 'Phễu – Thẩm định', text: 'Bạn dùng bộ tiêu chí nào (ROI, rủi ro, trải nghiệm KH, khả năng mở rộng) để chọn bảo trợ sáng kiến này?' },
            { tag: 'Tôi hóa – Tháo gỡ', text: 'Khi sáng kiến chạm rào cản từ quy định cũ hoặc đơn vị phối hợp, trực tiếp bạn đã đứng ra tháo gỡ gì?' },
            { tag: 'Kiểm chứng R', text: 'Giá trị định lượng mang lại cho đơn vị sau 6–12 tháng là gì? Sáng kiến đã lan tỏa tới những đơn vị nào?' },
            { tag: 'Bài học L', text: 'Điều gì quyết định một sáng kiến cấp đơn vị có thể nâng tầm thành chuẩn mực cấp Ngân hàng?' }
          ]
        },
        {
          id: 'LD03-LDCT-V2',
          angle: 'V2 · Thiết lập cơ chế & môi trường sáng tạo an toàn tại đơn vị',
          lead: 'Bạn hãy chia sẻ cách bạn kiến tạo hệ thống cơ chế, chính sách (ghi nhận, khuyến khích phản biện, bảo mật thông tin, chấp nhận thử nghiệm có kiểm soát) để thúc đẩy phong trào đổi mới sáng tạo thực chất tại đơn vị.',
          probes: [
            { tag: 'Phễu S–T', text: 'Rào cản văn hóa lớn nhất khiến cán bộ tại đơn vị trước đây ngại đề xuất cái mới là gì?' },
            { tag: 'Tôi hóa A', text: 'Những cơ chế cụ thể nào trong thẩm quyền đơn vị do bạn ban hành và trực tiếp làm gương thực thi?' },
            { tag: 'Kiểm chứng R', text: 'Số lượng sáng kiến thực tế được triển khai thành công và giá trị kinh tế tạo ra tăng bao nhiêu % qua các năm?' },
            { tag: 'Phản chứng L', text: 'Làm sao bạn tránh tình trạng "đổi mới hình thức / chạy theo số lượng ý tưởng" mà không ra hiệu quả thật?' }
          ]
        },
        {
          id: 'LD03-LDCT-V3',
          angle: 'V3 · Dẫn dắt đổi mới mô hình kinh doanh / phục vụ khách hàng',
          lead: 'Bạn hãy kể lại một lần bạn chủ động thay đổi mô hình tiếp cận khách hàng hoặc cách tổ chức vận hành truyền thống tại đơn vị để tạo lợi thế cạnh tranh vượt trội trên địa bàn.',
          probes: [
            { tag: 'Phễu S–T', text: 'Tín hiệu cạnh tranh nào cho thấy mô hình cũ của đơn vị đã chạm trần và buộc phải làm mới?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thiết kế mô hình mới, tổ chức thí điểm và thuyết phục Ban Giám đốc/các Trưởng phòng đồng hành ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Thị phần, số lượng khách hàng mới hoặc doanh thu từ mô hình mới tăng trưởng cụ thể bao nhiêu?' },
            { tag: 'Bài học L', text: 'Bạn kiểm soát sự ổn định vận hành song song với việc thử nghiệm cái mới bằng nguyên tắc nào?' }
          ]
        },
        {
          id: 'LD03-LDCT-V4',
          angle: 'V4 · Quyết định dừng một sáng kiến không hiệu quả',
          lead: 'Bạn hãy trình bày một trường hợp bạn từng bảo trợ một ý tưởng đổi mới nhưng trong quá trình triển khai phát hiện không mang lại giá trị kỳ vọng hoặc tiềm ẩn rủi ro; bạn đã quyết định và xử lý với đội ngũ ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Chỉ số đo lường nào cho thấy cần phải dừng hoặc xoay trục sáng kiến đó thay vì tiếp tục đổ nguồn lực?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã truyền thông quyết định dừng dự án thế nào để nhóm triển khai không bị quy lỗi hay mất động lực đổi mới?' },
            { tag: 'Kiểm chứng R', text: 'Việc quyết đoán dừng sớm giúp đơn vị tiết kiệm bao nhiêu nguồn lực và chuyển hướng sang giải pháp nào?' },
            { tag: 'Bài học L', text: 'Bạn đã cập nhật quy trình thẩm định sáng kiến của đơn vị ra sao sau trải nghiệm này?' }
          ]
        }
      ]
    },

    'LD-04': {
      NV: [
        {
          id: 'LD04-NV-V1',
          angle: 'V1 · Giữ vững tuân thủ dưới áp lực doanh số / tiến độ',
          lead: 'Bạn hãy kể lại một tình huống bạn chịu áp lực rất lớn về doanh số hoặc thời hạn giải ngân gấp, nhưng phát hiện một dấu hiệu rủi ro tiềm ẩn trong hồ sơ/nghiệp vụ; bạn đã xử lý như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Chi tiết bất thường nhỏ nào trong hồ sơ hoặc giao dịch đã khiến bạn cảnh giác phát hiện rủi ro đó?' },
            { tag: 'Tôi hóa – Cân bằng', text: 'Bạn đã làm gì để vừa giữ chặt nguyên tắc tuân thủ, vừa tìm phương án hợp lệ hỗ trợ khách hàng thay vì từ chối cứng nhắc?' },
            { tag: 'Kiểm chứng – Áp lực', text: 'Ai là người thúc ép tiến độ mạnh nhất lúc đó và bạn đã trao đổi thẳng thắn với họ dựa trên căn cứ gì?' },
            { tag: 'Cờ đỏ / Lan tỏa L', text: 'Kết quả cuối cùng của giao dịch đó ra sao và bạn có chia sẻ cảnh báo cho đồng nghiệp để phòng tránh lặp lại không?' }
          ]
        },
        {
          id: 'LD04-NV-V2',
          angle: 'V2 · Phát hiện sớm dấu hiệu rủi ro sau giải ngân / vận hành',
          lead: 'Bạn hãy chia sẻ một ví dụ cụ thể khi bạn chủ động theo dõi biến động khách hàng hoặc quy trình tác nghiệp và phát hiện sớm một nguy cơ rủi ro trước khi nó biến thành tổn thất thực tế.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn theo dõi nguồn thông tin nào hằng ngày/hằng tuần để nhận ra dấu hiệu sớm đó?' },
            { tag: 'Tôi hóa A', text: 'Ngay khi phát hiện, bạn đã báo cáo cấp trên và triển khai biện pháp phòng ngừa cụ thể nào?' },
            { tag: 'Kiểm chứng R', text: 'Hành động sớm của bạn giúp Ngân hàng ngăn chặn hoặc giảm thiểu rủi ro ước tính bao nhiêu?' },
            { tag: 'Bài học L', text: 'Bạn đã tạo ra thói quen hoặc checklist tự kiểm tra gì để hạn chế tối đa sai sót tác nghiệp?' }
          ]
        },
        {
          id: 'LD04-NV-V3',
          angle: 'V3 · So sánh đa phương án giữa cơ hội và an toàn',
          lead: 'Bạn hãy trình bày một tình huống bạn phải đề xuất lựa chọn giữa hai phương án phục vụ khách hàng: một phương án nhanh, sinh lời cao nhưng tiềm ẩn rủi ro và một phương án chặt chẽ hơn; bạn đã phân tích ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã đặt lên bàn cân những yếu tố lợi ích và kịch bản rủi ro xấu nhất nào cho từng phương án?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã đề xuất biện pháp bổ sung nào để vừa nắm bắt được cơ hội kinh doanh vừa khóa chặt điểm rủi ro?' },
            { tag: 'Kiểm chứng R', text: 'Cấp quản lý và khách hàng phản hồi thế nào với phương án của bạn, kết quả giao dịch ra sao?' },
            { tag: 'Bài học L', text: 'Theo bạn, ranh giới nào tuyệt đối không bao giờ được vượt qua dù cơ hội kinh doanh hấp dẫn đến đâu?' }
          ]
        },
        {
          id: 'LD04-NV-V4',
          angle: 'V4 · Trung thực xử lý sự cố sai sót nghiệp vụ',
          lead: 'Bạn hãy kể lại một lần bạn (hoặc bộ phận phối hợp) vô tình để xảy ra một sai sót tác nghiệp tiềm ẩn rủi ro; bạn đã đối diện, báo cáo minh bạch và khắc phục hậu quả như thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Sai sót đó là gì và mất bao lâu từ lúc xảy ra đến lúc bạn phát hiện?' },
            { tag: 'Tôi hóa – Chính trực', text: 'Trong 24 giờ đầu tiên, bạn đã báo cáo ai, xử lý với khách hàng ra sao để không che giấu vấn đề?' },
            { tag: 'Kiểm chứng R', text: 'Thiệt hại có được khắc phục hoàn toàn không và mức độ ảnh hưởng đến uy tín đơn vị thế nào?' },
            { tag: 'Cờ đỏ / Bài học L', text: 'Bạn đã thay đổi bước kiểm soát cá nhân nào để đảm bảo sai sót đó không bao giờ lặp lại?' }
          ]
        }
      ],
      QL: [
        {
          id: 'LD04-QL-V1',
          angle: 'V1 · Khai thác cơ hội kinh doanh gắn kế hoạch phòng ngừa rủi ro',
          lead: 'Bạn hãy kể lại một cơ hội kinh doanh hoặc nghiệp vụ hấp dẫn nhưng tiềm ẩn rủi ro cao tại phòng; bạn đã đánh giá đa phương án, lập kế hoạch phòng ngừa, giám sát và ra quyết định cân bằng như thế nào?',
          probes: [
            { tag: 'Phễu – Đánh giá', text: 'Bạn đã khảo sát những phương án thay thế nào và lượng hóa kịch bản xấu nhất (worst-case) ra sao?' },
            { tag: 'Tôi hóa – Phòng ngừa', text: 'Kế hoạch phòng ngừa rủi ro và tần suất kiểm soát định kỳ do chính bạn thiết lập gồm những điểm chốt nào?' },
            { tag: 'Kiểm chứng R', text: 'Thương vụ/mảng đó đóng góp tăng trưởng bao nhiêu và chất lượng an toàn (nợ nhóm 2/sai sót) duy trì mức nào?' },
            { tag: 'Đào tạo rủi ro L', text: 'Bạn đã đúc kết và chia sẻ bài học quản lý rủi ro từ tình huống này cho cán bộ trong phòng ra sao?' }
          ]
        },
        {
          id: 'LD04-QL-V2',
          angle: 'V2 · Từ chối cơ hội rủi ro cao dù đang thiếu chỉ tiêu',
          lead: 'Bạn hãy chia sẻ một lần phòng bạn đang chịu áp lực lớn về chỉ tiêu cuối quý/cuối năm nhưng bạn buộc phải kiên quyết từ chối hoặc tạm dừng một hồ sơ/giao dịch lớn vì vượt ngưỡng an toàn.',
          probes: [
            { tag: 'Phễu S–T', text: 'Nếu duyệt hồ sơ đó thì phòng đạt bao nhiêu % KPI, và rủi ro cốt lõi nào khiến bạn nói "Không"?' },
            { tag: 'Tôi hóa – Thuyết phục', text: 'Bạn đã giải thích thế nào với nhân viên mang hồ sơ về và với khách hàng lớn để giữ mối quan hệ lâu dài?' },
            { tag: 'Kiểm chứng R', text: 'Sau quyết định từ chối đó, bạn đã dẫn dắt phòng tìm nguồn bù đắp chỉ tiêu an toàn hơn bằng cách nào?' },
            { tag: 'Cờ đỏ / Văn hóa L', text: 'Quyết định đó gửi đi thông điệp văn hóa tuân thủ gì tới toàn bộ cán bộ trong phòng?' }
          ]
        },
        {
          id: 'LD04-QL-V3',
          angle: 'V3 · Xử lý sự cố rủi ro thực tế trong 24 giờ đầu',
          lead: 'Bạn hãy trình bày một sự cố rủi ro thực tế (tín dụng, vận hành, gian lận hoặc khiếu nại nghiêm trọng) từng xảy ra trong phạm vi phòng bạn phụ trách; bạn đã xử lý khắc phục và kiểm soát thiệt hại ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Nguyên nhân gốc rễ dẫn đến sự cố nằm ở lỗ hổng quy trình hay sự chủ quan của con người?' },
            { tag: 'Tôi hóa – 24h đầu', text: 'Trong 24 giờ đầu tiên, trực tiếp bạn đã chỉ đạo những bước khoanh vùng, báo cáo và khắc phục nào?' },
            { tag: 'Kiểm chứng R', text: 'Mức độ tổn thất được khống chế ra sao và thời gian xử lý dứt điểm mất bao lâu?' },
            { tag: 'Đào tạo L', text: 'Bạn đã đào tạo lại cho cán bộ trong phòng và bổ sung cơ chế giám sát thường xuyên nào sau sự cố?' }
          ]
        },
        {
          id: 'LD04-QL-V4',
          angle: 'V4 · Xây dựng cơ chế giám sát & đào tạo rủi ro thường xuyên',
          lead: 'Bạn hãy kể lại cách bạn xây dựng cơ chế giám sát định kỳ và nâng cao nhận thức quản trị rủi ro cho nhân viên trong phòng để vừa khuyến khích họ năng động kinh doanh vừa giữ kỷ luật an toàn.',
          probes: [
            { tag: 'Phễu S–T', text: 'Lỗ hổng giám sát lớn nhất tại phòng trước khi bạn áp dụng cơ chế mới là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tổ chức đào tạo tình huống (case study) và kiểm tra chéo trong phòng theo lịch trình cụ thể nào?' },
            { tag: 'Kiểm chứng R', text: 'Số lượng lỗi nhắc nhở từ kiểm toán nội bộ/kiểm soát sau và tỷ lệ rủi ro của phòng giảm chính xác bao nhiêu %?' },
            { tag: 'Bài học L', text: 'Làm sao để nhân viên không bị "sợ rủi ro đến mức không dám làm kinh doanh"?' }
          ]
        }
      ],
      LDCT: [
        {
          id: 'LD04-LDCT-V1',
          angle: 'V1 · Chấp nhận rủi ro trong ngưỡng cho phép để áp dụng cách làm mới',
          lead: 'Bạn hãy trình bày một quyết định điều hành quan trọng tại đơn vị nơi bạn phải cân não giữa mục tiêu tăng trưởng/áp dụng cách làm mới với khẩu vị rủi ro cho phép, cùng cơ chế giám sát chặt bạn đã thiết lập.',
          probes: [
            { tag: 'Phễu – Ngưỡng rủi ro', text: 'Bạn xác định "ngưỡng rủi ro chấp nhận được" cho cách làm mới đó dựa trên mô hình dữ liệu và lập luận nào?' },
            { tag: 'Tôi hóa – Cảnh báo sớm', text: 'Hệ thống cảnh báo sớm (EWS) và chốt giám sát thường xuyên do bạn thiết kế vận hành ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Tốc độ tăng trưởng của mảng mới và tỷ lệ rủi ro thực tế phát sinh sau 12 tháng đạt cụ thể bao nhiêu?' },
            { tag: 'Đào tạo L', text: 'Bạn đã truyền thông và đào tạo quản trị rủi ro cho các Trưởng phòng và cán bộ đơn vị như thế nào?' }
          ]
        },
        {
          id: 'LD04-LDCT-V2',
          angle: 'V2 · Ra quyết định nhanh trong tình huống tiến thoái lưỡng nan',
          lead: 'Bạn hãy chia sẻ một tình huống tiến thoái lưỡng nan tại đơn vị khi có xung đột trực diện giữa cơ hội kinh doanh quy mô lớn (hoặc áp lực chỉ tiêu) với dấu hiệu rủi ro chưa hoàn toàn rõ ràng; bạn đã quyết định thế nào?',
          probes: [
            { tag: 'Phễu S–T', text: 'Những thông tin nào lúc đó còn thiếu và sức ép từ các bên liên quan lớn đến mức nào?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tham vấn ý kiến đa chiều (QTRR, Pháp chế, Khối chuyên môn) và đưa ra quyết định cuối cùng dựa trên tiêu chí nào?' },
            { tag: 'Kiểm chứng R', text: 'Nhìn lại sau 6–12 tháng, quyết định đó đã bảo vệ và mang lại kết quả thực tế gì cho đơn vị?' },
            { tag: 'Cờ đỏ / Bản lĩnh L', text: 'Nguyên tắc bất di bất dịch nào dẫn đường cho bạn mỗi khi phải cân bằng giữa lợi nhuận ngắn hạn và an toàn bền vững?' }
          ]
        },
        {
          id: 'LD04-LDCT-V3',
          angle: 'V3 · Quản trị khủng hoảng rủi ro cấp đơn vị',
          lead: 'Bạn hãy kể lại một đợt biến động rủi ro quy mô lớn (ví dụ: nhóm khách hàng lớn gặp khó khăn dòng tiền, rủi ro thanh khoản/vận hành hoặc khủng hoảng truyền thông) mà bạn trực tiếp chỉ đạo xử lý tại đơn vị.',
          probes: [
            { tag: 'Phễu S–T', text: 'Mức độ rủi ro lan truyền tối đa nếu không xử lý kịp lúc đó ước tính lớn đến đâu?' },
            { tag: 'Tôi hóa A', text: 'Kịch bản ứng phó, phân công ban chỉ huy và cách bạn phối hợp với Trụ sở chính được thực hiện ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Tỷ lệ thu hồi/khắc phục rủi ro và độ ổn định hoạt động của đơn vị sau khủng hoảng đạt mức nào?' },
            { tag: 'Bài học L', text: 'Cơ chế phòng ngừa mang tính hệ thống nào đã được bạn chuẩn hóa vĩnh viễn tại đơn vị sau biến cố đó?' }
          ]
        },
        {
          id: 'LD04-LDCT-V4',
          angle: 'V4 · Xây dựng văn hóa 3 tuyến phòng vệ tại đơn vị',
          lead: 'Bạn hãy trình bày cách bạn xây dựng văn hóa quản trị rủi ro đồng bộ tại đơn vị để tuyến kinh doanh và tuyến kiểm soát không đối đầu nhau mà cùng hướng tới tăng trưởng an toàn, hiệu quả, bền vững.',
          probes: [
            { tag: 'Phễu S–T', text: 'Xung đột điển hình nhất giữa bộ phận kinh doanh và bộ phận kiểm soát rủi ro tại đơn vị từng là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã thiết kế cơ chế phối hợp, trao đổi sớm và chương trình đào tạo quản trị rủi ro toàn đơn vị ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Chỉ số chất lượng tín dụng (NPL), kết quả thanh kiểm tra và tốc độ tăng trưởng đồng thời cải thiện thế nào?' },
            { tag: 'Bài học L', text: 'Với vai trò Giám đốc, bạn làm thế nào để văn hóa rủi ro thấm vào từng quyết định hằng ngày chứ không chỉ trên văn bản?' }
          ]
        }
      ]
    },

    'LD-05': {
      NV: [
        {
          id: 'LD05-NV-V1',
          angle: 'V1 · Tự học & ứng dụng công cụ số/AI tăng năng suất',
          lead: 'Bạn hãy kể lại một công nghệ số, công cụ phân tích dữ liệu hoặc AI mà bạn chủ động tự học và ứng dụng vào công việc hằng ngày giúp nâng cao năng suất cá nhân mà vẫn bảo đảm bảo mật.',
          probes: [
            { tag: 'Phễu S–T', text: 'Tác vụ thủ công nào trước đây tốn nhiều thời gian nhất khiến bạn quyết định tìm công cụ số thay thế?' },
            { tag: 'Tôi hóa A', text: 'Cụ thể bạn đã tự học công cụ nào, trong bao lâu và áp dụng vào bước nào của quy trình nghiệp vụ?' },
            { tag: 'Kiểm chứng – Bảo mật', text: 'Hiệu suất tăng bao nhiêu % và bạn kiểm soát thế nào để tuyệt đối không làm lộ dữ liệu khách hàng/Ngân hàng?' },
            { tag: 'Lan tỏa L', text: 'Bạn đã chia sẻ và hướng dẫn lại cho bao nhiêu đồng nghiệp trong phòng cùng sử dụng?' }
          ]
        },
        {
          id: 'LD05-NV-V2',
          angle: 'V2 · Ứng dụng sản phẩm số nâng trải nghiệm khách hàng',
          lead: 'Bạn hãy chia sẻ một ví dụ thực tế về lần bạn thuyết phục thành công một khách hàng truyền thống (còn ngại công nghệ) chuyển sang sử dụng hiệu quả nền tảng số của VietinBank (như iPay, eFAST).',
          probes: [
            { tag: 'Phễu S–T', text: 'Rào cản tâm lý hoặc nỗi lo bảo mật lớn nhất của khách hàng đó khi tiếp cận kênh số là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã giải thích, trực tiếp hướng dẫn và đồng hành cùng họ trong những giao dịch đầu tiên ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Tỷ lệ giao dịch số của khách hàng đó sau 3 tháng đạt mức nào và họ có giới thiệu thêm khách hàng khác không?' },
            { tag: 'Bài học L', text: 'Kinh nghiệm đó giúp bạn rút ra cách tiếp cận nào để thúc đẩy chuyển đổi số tại quầy/nhóm?' }
          ]
        },
        {
          id: 'LD05-NV-V3',
          angle: 'V3 · Khai thác dữ liệu hệ thống để ra quyết định chính xác',
          lead: 'Bạn hãy trình bày một trường hợp cụ thể khi bạn tự khai thác, phân tích dữ liệu từ hệ thống nội bộ để phát hiện ra một insight quan trọng giúp cải thiện kết quả bán hàng hoặc vận hành.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bạn đã lấy dữ liệu từ những nguồn nào và kết hợp các chiều thông tin gì để phân tích?' },
            { tag: 'Tôi hóa A', text: 'Insight bất ngờ nào dữ liệu chỉ ra khác với cảm tính ban đầu của bạn hoặc của phòng?' },
            { tag: 'Kiểm chứng R', text: 'Hành động dựa trên dữ liệu đó mang lại kết quả định lượng cụ thể nào (tỷ lệ chuyển đổi, doanh thu, giảm lỗi)?' },
            { tag: 'Bài học L', text: 'Bạn đang rèn luyện thêm kỹ năng dữ liệu nào để đáp ứng vai trò Phó phòng trong 12 tháng tới?' }
          ]
        },
        {
          id: 'LD05-NV-V4',
          angle: 'V4 · Thích nghi nhanh & giữ kỷ luật an toàn môi trường số',
          lead: 'Bạn hãy kể lại một đợt Ngân hàng triển khai nâng cấp phần mềm cốt lõi hoặc công cụ số mới khiến quy trình thay đổi đột ngột; bạn đã thích nghi nhanh, hỗ trợ nhóm và bảo đảm an toàn thông tin ra sao?',
          probes: [
            { tag: 'Phễu S–T', text: 'Khó khăn kỹ thuật lớn nhất phát sinh trong tuần đầu chuyển đổi hệ thống là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã làm gì để vừa tự làm chủ hệ thống nhanh, vừa hỗ trợ đồng nghiệp và phản hồi lỗi về bộ phận CNTT?' },
            { tag: 'Kiểm chứng R', text: 'Tiến độ phục vụ khách hàng của bạn/nhóm có bị gián đoạn không và mức độ hài lòng ra sao?' },
            { tag: 'Bảo mật L', text: 'Bạn đã nhận diện và phòng tránh những nguy cơ mất an toàn bảo mật nào trong quá trình chuyển đổi đó?' }
          ]
        }
      ],
      QL: [
        {
          id: 'LD05-QL-V1',
          angle: 'V1 · Dẫn dắt phòng triển khai công nghệ mới & vượt sức ì',
          lead: 'Bạn hãy kể lại một lần bạn dẫn dắt phòng/nhóm triển khai ứng dụng công nghệ mới, AI hoặc phương pháp làm việc số hóa nhằm nâng cao năng suất và trải nghiệm khách hàng.',
          probes: [
            { tag: 'Phễu – Dẫn dắt', text: 'Nhóm cán bộ ngại thay đổi công nghệ nhất trong phòng gặp vướng mắc gì và bạn đã đào tạo họ ra sao?' },
            { tag: 'Tôi hóa A', text: 'Chính xác bạn đã làm gương sử dụng, thiết lập lộ trình chuyển đổi và theo dõi mức độ ứng dụng tại phòng như thế nào?' },
            { tag: 'Kiểm chứng R', text: 'Năng suất làm việc hoặc chỉ số hài lòng của khách hàng tại phòng tăng chính xác bao nhiêu %?' },
            { tag: 'Bảo mật L', text: 'Bạn áp dụng quy tắc nào để đảm bảo mọi kênh giao tiếp, hợp tác số của phòng tuân thủ an toàn bảo mật?' }
          ]
        },
        {
          id: 'LD05-QL-V2',
          angle: 'V2 · Ra quyết định quản lý phòng dựa trên dữ liệu đa chiều',
          lead: 'Bạn hãy chia sẻ một quyết định quản lý quan trọng tại phòng trong 6–12 tháng qua mà việc phân tích dữ liệu đa chiều (Power BI, CRM, Dashboard) đã làm thay đổi hoàn toàn nhận định ban đầu của bạn.',
          probes: [
            { tag: 'Phễu – Dữ liệu', text: 'Nhận định cảm tính ban đầu là gì và bộ dữ liệu nào bạn khai thác đã chứng minh điều ngược lại?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tổ chức thu thập, làm sạch và trình bày dữ liệu đó thế nào để cả phòng đồng thuận thay đổi hành động?' },
            { tag: 'Kiểm chứng R', text: 'Kết quả kinh doanh/vận hành thay đổi cụ thể ra sao sau khi quyết định theo dữ liệu?' },
            { tag: 'Bài học L', text: 'Bạn duy trì thói quen "nói chuyện bằng dữ liệu" trong các cuộc họp giao ban phòng như thế nào?' }
          ]
        },
        {
          id: 'LD05-QL-V3',
          angle: 'V3 · Ứng dụng AI / tự động hóa phục vụ khách hàng tại phòng',
          lead: 'Bạn hãy trình bày một trường hợp cụ thể khi bạn cùng đội ngũ ứng dụng công nghệ số hoặc AI vào khâu chăm sóc, tư vấn hoặc xử lý hồ sơ khách hàng tại phòng.',
          probes: [
            { tag: 'Phễu S–T', text: 'Khâu nào trong hành trình khách hàng của phòng trước đó bị chậm hoặc thiếu cá nhân hóa nhất?' },
            { tag: 'Tôi hóa – An toàn', text: 'Bạn đã thiết kế cách ứng dụng AI/công nghệ thế nào để vừa hiệu quả vừa đảm bảo tuyệt đối bảo mật dữ liệu KH?' },
            { tag: 'Kiểm chứng R', text: 'Thời gian phản hồi khách hàng, tỷ lệ bán chéo hoặc mức độ hài lòng thay đổi đo được ra sao?' },
            { tag: 'Bài học L', text: 'Nếu nhân rộng cách làm này lên quy mô nhiều phòng ở vị trí cao hơn, bạn cần bổ sung hạ tầng hay kỹ năng gì?' }
          ]
        },
        {
          id: 'LD05-QL-V4',
          angle: 'V4 · Nâng chuẩn kỹ năng số & văn hóa bảo mật cho đội ngũ',
          lead: 'Bạn hãy kể lại cách bạn đánh giá khoảng trống kỹ năng số của các thành viên trong phòng và triển khai kế hoạch nâng cao năng lực sử dụng phần mềm, công cụ số an toàn cho cả đội ngũ.',
          probes: [
            { tag: 'Phễu S–T', text: 'Mức độ chênh lệch kỹ năng công nghệ giữa các nhóm nhân sự trong phòng lúc đó lớn đến đâu?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã kết hợp hình thức đào tạo đa dạng nào (cặp đôi hướng dẫn, thực hành trực tiếp, học LMS) để không ai bị bỏ lại phía sau?' },
            { tag: 'Kiểm chứng R', text: 'Sau 3–6 tháng, tỷ lệ cán bộ tự chủ khai thác công cụ số trong phòng đạt bao nhiêu %?' },
            { tag: 'Cờ đỏ / Bảo mật L', text: 'Bạn từng phải chấn chỉnh thói quen thiếu an toàn thông tin nào trong phòng khi dùng công cụ số chưa?' }
          ]
        }
      ],
      LDCT: [
        {
          id: 'LD05-LDCT-V1',
          angle: 'V1 · Chuyển hóa chương trình CĐS Ngân hàng vào kế hoạch đơn vị',
          lead: 'Bạn hãy trình bày cách bạn chuyển hóa định hướng Chuyển đổi số của VietinBank thành kế hoạch hành động cụ thể tại đơn vị, dẫn dắt đội ngũ vượt qua thay đổi và tạo giá trị rõ rệt cho khách hàng.',
          probes: [
            { tag: 'Phễu – Ưu tiên', text: 'Trong rất nhiều sáng kiến số, bạn dựa trên tiêu chí nào để ưu tiên số hóa những khâu cốt lõi nhất tại đơn vị?' },
            { tag: 'Tôi hóa – Thay đổi', text: 'Bạn đã truyền thông và hỗ trợ đội ngũ quản lý cấp phòng vượt qua sức ì văn hóa chuyển đổi số ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Các chỉ tiêu chuyển đổi số (tỷ lệ giao dịch kênh số, eFAST/iPay, NPS khách hàng) của đơn vị tăng trưởng cụ thể bao nhiêu?' },
            { tag: 'Bài học L', text: 'Theo bạn, thất bại phổ biến nhất khiến chuyển đổi số ở cấp đơn vị bị hình thức là gì và bạn tránh bằng cách nào?' }
          ]
        },
        {
          id: 'LD05-LDCT-V2',
          angle: 'V2 · Điều hành đơn vị dựa trên dữ liệu đa chiều (Data-Driven)',
          lead: 'Bạn hãy chia sẻ một quyết định chiến lược hoặc điều hành lớn tại đơn vị dựa trên việc khai thác hệ thống dữ liệu đa chiều, giúp bạn phát hiện cơ hội mới hoặc điều chỉnh kịp thời một nhận định sai lầm.',
          probes: [
            { tag: 'Phễu – Dữ liệu', text: 'Hệ thống nguồn dữ liệu đa chiều nào bạn đã kết nối để có bức tranh toàn cảnh về đơn vị và khách hàng?' },
            { tag: 'Tôi hóa – Anti-Faking', text: 'Hãy kể chính xác con số dữ liệu nào đã làm thay đổi quyết định ban đầu của bạn hoặc Ban Giám đốc.' },
            { tag: 'Kiểm chứng R', text: 'Quyết định dựa trên dữ liệu đó mang lại giá trị kinh doanh hoặc tiết giảm chi phí cụ thể bao nhiêu?' },
            { tag: 'Bài học L', text: 'Bạn làm thế nào để yêu cầu toàn bộ Trưởng phòng tại đơn vị đều báo cáo và ra quyết định dựa trên dữ liệu hệ thống?' }
          ]
        },
        {
          id: 'LD05-LDCT-V3',
          angle: 'V3 · Ứng dụng quản lý linh hoạt (Agile) & công nghệ số an toàn',
          lead: 'Bạn hãy kể lại một dự án trọng điểm tại đơn vị nơi bạn áp dụng phương pháp quản lý linh hoạt (Agile/Sprint) hoặc công cụ công nghệ mới để tăng tốc thực thi mà vẫn giữ vững kỷ luật an toàn, bảo mật.',
          probes: [
            { tag: 'Phễu S–T', text: 'Vì sao cách quản lý hành chính tuần tự cũ không đáp ứng được yêu cầu của dự án đó?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã tổ chức nhóm liên phòng, nhịp độ Sprint và cơ chế phản hồi nhanh như thế nào?' },
            { tag: 'Kiểm chứng – Bảo mật', text: 'Tiến độ hoàn thành dự án rút ngắn bao nhiêu % và hàng rào kiểm soát bảo mật thông tin được đặt ở đâu?' },
            { tag: 'Bài học L', text: 'Điều kiện tiên quyết để áp dụng Agile thành công trong môi trường ngân hàng chặt chẽ là gì?' }
          ]
        },
        {
          id: 'LD05-LDCT-V4',
          angle: 'V4 · Ứng dụng AI & công nghệ mới lắng nghe thấu hiểu khách hàng',
          lead: 'Bạn hãy trình bày cách bạn định hướng và thúc đẩy việc ứng dụng AI hoặc công nghệ số mới tại đơn vị để lắng nghe, phân tích hành vi và nâng cao sự hài lòng của khách hàng.',
          probes: [
            { tag: 'Phễu S–T', text: 'Bài toán trải nghiệm khách hàng lớn nhất tại đơn vị mà bạn muốn dùng AI/công nghệ giải quyết là gì?' },
            { tag: 'Tôi hóa A', text: 'Bạn đã phối hợp với Khối Dữ liệu & AI / Nhà máy số iDF hoặc tổ chức nguồn lực nội bộ triển khai ra sao?' },
            { tag: 'Kiểm chứng R', text: 'Chỉ số hài lòng (CSAT/NPS), tỷ lệ gắn bó khách hàng hoặc doanh thu số tăng cụ thể bao nhiêu?' },
            { tag: 'Bảo mật L', text: 'Bạn quản trị rủi ro đạo đức AI và bảo mật dữ liệu khách hàng tại đơn vị theo nguyên tắc nào?' }
          ]
        }
      ]
    }
  };

  // Surface phrasing variations so repeated sheets for the SAME position differ noticeably in form
  const OPENER_SWAPS = [
    ['Bạn hãy kể lại', 'Bạn hãy chia sẻ', 'Bạn hãy trình bày'],
    ['Bạn hãy chia sẻ', 'Bạn hãy trình bày', 'Bạn hãy kể lại'],
    ['Bạn hãy trình bày', 'Bạn hãy kể lại', 'Bạn hãy chia sẻ']
  ];

  const VARIANT_LABELS = ['#A1', '#B2', '#C3', '#D4', '#E5', '#F6', '#G7', '#H8'];

  function rephraseOpener(leadText, seed, compIdx, optIdx) {
    const openers = ['Bạn hãy kể lại', 'Bạn hãy chia sẻ', 'Bạn hãy trình bày'];
    const currentIdx = openers.findIndex((o) => leadText.startsWith(o));
    if (currentIdx === -1) return leadText;
    const swapTable = OPENER_SWAPS[(seed + compIdx) % OPENER_SWAPS.length];
    const targetOpener = swapTable[(currentIdx + optIdx + seed) % 3];
    if (targetOpener === openers[currentIdx]) return leadText;
    // Keep Vietnamese grammar smooth when swapping verb
    const rest = leadText.slice(openers[currentIdx].length);
    if (targetOpener === 'Bạn hãy trình bày' && rest.startsWith(' một lần ')) {
      return `Bạn hãy trình bày một tình huống cụ thể về lần${rest.slice(' một lần'.length)}`;
    }
    if (targetOpener === 'Bạn hãy kể lại' && rest.startsWith(' cách bạn ')) {
      return `Bạn hãy kể lại một tình huống cụ thể về cách bạn${rest.slice(' cách bạn'.length)}`;
    }
    return targetOpener + rest;
  }

  /**
   * Generate a unique 60-minute interview sheet with 3 selectable BEI options per Leadership Competency.
   * Different variantSeed values for the SAME position produce different question subsets, orderings, and openers.
   * If profileAnalysis is provided, personalizes Option 1 phrasing and adds a profile-grounded probe hint so questions feel close to the candidate's real work!
   */
  function generateSheet(levelCode, variantSeed, profileAnalysis) {
    const seed = Number(variantSeed || 0);
    const codeLabel = VARIANT_LABELS[seed % VARIANT_LABELS.length];
    const comps = ['LD-01', 'LD-02', 'LD-03', 'LD-04', 'LD-05'];

    // 4 rotation permutations choosing 3 out of 4 variants (V1..V4) so consecutive sheets always differ
    const rotations = [
      [0, 1, 2],
      [1, 3, 0],
      [2, 0, 3],
      [3, 2, 1]
    ];

    const sheet = {
      variantSeed: seed,
      variantCode: codeLabel,
      levelCode: levelCode,
      isPersonalized: !!profileAnalysis,
      optionsByComp: {},
      selectedOptionByComp: {},
      extraProbesByComp: {}
    };

    comps.forEach((compCode, cIdx) => {
      const pool = (BANK[compCode] && BANK[compCode][levelCode]) || BANK[compCode].QL;
      const order = rotations[(seed + cIdx) % rotations.length];
      const options = order.map((poolIdx, optIdx) => {
        const base = pool[poolIdx];
        let leadText = rephraseOpener(base.lead, seed, cIdx, optIdx);
        const probes = base.probes.map((p) => ({ ...p }));

        // Blend candidate profile context naturally into Option 1 while preserving "Bạn hãy chia sẻ/trình bày/kể lại..."
        if (optIdx === 0 && profileAnalysis && profileAnalysis.warmOpenersByComp && profileAnalysis.warmOpenersByComp[compCode]) {
          const ctxPrefix = profileAnalysis.warmOpenersByComp[compCode];
          leadText = `${ctxPrefix}${leadText.charAt(0).toLowerCase()}${leadText.slice(1)}`;
        }

        return {
          id: base.id,
          optionNo: optIdx + 1,
          angle: base.angle,
          isPersonalized: optIdx === 0 && !!profileAnalysis,
          lead: leadText,
          probes: probes
        };
      });
      sheet.optionsByComp[compCode] = options;
      sheet.selectedOptionByComp[compCode] = options[0].id;
      sheet.extraProbesByComp[compCode] = [];
    });

    return sheet;
  }

  /**
   * Generate an extra contextual follow-up probe tailored to the selected question + live STAR-L note
   */
  function generateExtraProbe(compCode, levelCode, selectedOption, starlNote, existingCount) {
    const n = starlNote || {};
    const a = (n.a || '').toLowerCase();
    const r = (n.r || '').trim();
    const l = (n.l || '').trim();

    const contextualPool = [];
    if (a.includes('chúng tôi') || a.includes('nhóm')) {
      contextualPool.push({
        tag: 'Đào sâu "Tôi hóa" (+)',
        text: 'Trong quyết định vừa nêu, nếu tách riêng phần đóng góp cá nhân của bạn ra khỏi nỗ lực của tập thể, đâu là bước ngoặt mà chỉ bạn trực tiếp tạo ra?'
      });
    }
    if (!/\d+/.test(r)) {
      contextualPool.push({
        tag: 'Kiểm toán số liệu (+)',
        text: 'Bạn có thể lượng hóa rõ hơn bằng con số cụ thể (%, tỷ đồng, số ngày rút ngắn hoặc số lượng nhân sự/khách hàng) để so sánh trước và sau hành động của bạn không?'
      });
    }
    if (!l) {
      contextualPool.push({
        tag: 'Bài học thăng tiến (+)',
        text: 'Từ tình huống này, nếu ở vị trí cao hơn 01 bậc với phạm vi trách nhiệm rộng hơn, bạn sẽ nâng cấp cách xử lý vừa rồi ở điểm nào?'
      });
    }

    // Angle-specific expert probes
    contextualPool.push(
      {
        tag: 'Đào sâu 3 lớp (+)',
        text: `Ở thời điểm căng thẳng nhất trong tình huống "${selectedOption.angle.split(' · ')[1] || 'vừa kể'}", bạn đã cân nhắc phương án thay thế nào và lý do cốt lõi khiến bạn bác bỏ nó là gì?`
      },
      {
        tag: 'Phản chứng Văn hóa (+)',
        text: 'Nếu tôi phỏng vấn trực tiếp đồng nghiệp hoặc cấp dưới liên quan trong tình huống đó, họ sẽ đánh giá điều gì là điểm mạnh nhất và điều gì họ mong bạn làm khác đi?'
      },
      {
        tag: 'Kiểm chứng Cân bằng (+)',
        text: 'Trong quá trình triển khai phương án đó, có rủi ro tiềm ẩn hoặc xung đột lợi ích nào xuất hiện giữa các bên liên quan không và bạn đã kiểm soát nó ra sao?'
      }
    );

    return contextualPool[existingCount % contextualPool.length];
  }

  return {
    BANK,
    generateSheet,
    generateExtraProbe
  };
})();
