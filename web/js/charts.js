/* ==========================================================================
   VIETINBANK BEI STUDIO — SVG RADAR CHART, 9-BOX MATRIX, RECOMMENDATION & AI CO-PILOT
   ========================================================================== */

window.VTB_ENGINE = (function () {
  /**
   * Render crisp 5-axis SVG Radar Chart comparing Candidate Actual vs Position Benchmark
   */
  function renderRadarSVG(actualScores, benchmarkScores, competencies) {
    const size = 340;
    const cx = size / 2;
    const cy = size / 2 + 8;
    const maxR = 112;
    const levels = 5;
    const count = competencies.length;

    function polarToCartesian(index, value) {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      const r = (Math.max(0, Math.min(5, value)) / 5) * maxR;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    }

    // Concentric pentagons
    let gridPolygons = '';
    for (let lvl = 1; lvl <= levels; lvl++) {
      const pts = competencies
        .map((_, idx) => {
          const p = polarToCartesian(idx, lvl);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(' ');
      gridPolygons += `<polygon points="${pts}" fill="${lvl % 2 === 0 ? '#f8fbff' : 'none'}" stroke="#dce6f2" stroke-width="1" />`;
      // Level label on vertical axis
      const lp = polarToCartesian(0, lvl);
      gridPolygons += `<text x="${lp.x + 5}" y="${lp.y + 3}" font-size="9.5" fill="#94a3b8" font-weight="600">${lvl}</text>`;
    }

    // Axis spokes & labels
    let axes = '';
    competencies.forEach((comp, idx) => {
      const end = polarToCartesian(idx, 5);
      axes += `<line x1="${cx}" y1="${cy}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" stroke="#dce6f2" stroke-width="1" />`;

      const labelPos = polarToCartesian(idx, 5.95);
      let anchor = 'middle';
      if (labelPos.x < cx - 25) anchor = 'end';
      else if (labelPos.x > cx + 25) anchor = 'start';

      const act = actualScores[comp.code] || 0;
      const bench = benchmarkScores[comp.code] || 3;
      const isBelow = act < bench;

      axes += `
        <text x="${labelPos.x.toFixed(1)}" y="${labelPos.y.toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="700" fill="${isBelow ? '#D71249' : '#003b66'}">
          ${comp.shortName}
        </text>
        <text x="${labelPos.x.toFixed(1)}" y="${(labelPos.y + 13).toFixed(1)}" text-anchor="${anchor}" font-size="10.5" font-weight="600" fill="${isBelow ? '#D71249' : '#64748b'}">
          ${act.toFixed(1)} / ${bench.toFixed(1)}
        </text>
      `;
    });

    // Benchmark polygon (#005993 dashed)
    const benchPts = competencies
      .map((c, idx) => {
        const p = polarToCartesian(idx, benchmarkScores[c.code] || 3);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

    // Actual polygon (#80CEFF fill + #005993 stroke)
    const actPts = competencies
      .map((c, idx) => {
        const p = polarToCartesian(idx, actualScores[c.code] || 0);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

    // Dots on actual vertices
    let dots = '';
    competencies.forEach((c, idx) => {
      const act = actualScores[c.code] || 0;
      const bench = benchmarkScores[c.code] || 3;
      const p = polarToCartesian(idx, act);
      const color = act < bench ? '#D71249' : '#005993';
      dots += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.8" />`;
    });

    return `
      <svg viewBox="0 0 ${size} ${size}" width="100%" style="max-width:360px; display:block; margin:0 auto;" role="img" aria-label="Biểu đồ Radar 5 Năng lực Lãnh đạo">
        ${gridPolygons}
        ${axes}
        <polygon points="${benchPts}" fill="none" stroke="#005993" stroke-width="2" stroke-dasharray="5,4" />
        <polygon points="${actPts}" fill="rgba(128, 206, 255, 0.42)" stroke="#005993" stroke-width="2.5" />
        ${dots}
      </svg>
    `;
  }

  /**
   * Compute Readiness Recommendation according to VietinBank rules in quy trình.md & content.md
   */
  function evaluateReadiness(positionCode, scores, redFlags) {
    const pos = window.VTB_DATA.positions[positionCode] || window.VTB_DATA.positions.QL;
    const vals = window.VTB_DATA.leadershipCompetencies.map((c) => Number(scores[c.code] || 0));
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const minScore = Math.min(...vals);
    const riskScore = Number(scores['LD-04'] || 0);
    const count4Plus = vals.filter((v) => v >= 4.0).length;
    const hasRedFlag = (redFlags && redFlags.length > 0) || riskScore <= 2.0;

    // Identify gaps & top strengths
    const ranked = window.VTB_DATA.leadershipCompetencies.map((c) => ({
      code: c.code,
      name: c.name,
      score: Number(scores[c.code] || 0),
      benchmark: pos.benchmark[c.code],
      gap: Number((Number(scores[c.code] || 0) - pos.benchmark[c.code]).toFixed(1))
    }));

    const gaps = ranked.filter((r) => r.gap < 0).sort((a, b) => a.gap - b.gap);
    const strengths = [...ranked].sort((a, b) => b.score - a.score).slice(0, 2);

    let level = 'NOT_READY';
    let badgeText = 'CHƯA PHÙ HỢP / CẦN THẨM ĐỊNH CỜ ĐỎ';
    let badgeClass = 'badge-solid-red';
    let alertClass = 'alert-danger';
    let summary = '';

    if (hasRedFlag) {
      level = 'RED_FLAG';
      badgeText = 'CẢNH BÁO CỜ ĐỎ — CẦN THẨM ĐỊNH ĐẶC BIỆT';
      summary = `Ghi nhận Cảnh báo Cờ đỏ bắt buộc (${riskScore <= 2 ? 'Năng lực Cân bằng rủi ro và phát triển ≤ 2.0' : 'Dấu hiệu vi phạm Chuẩn mực Văn hóa VietinBank'}). Khuyến nghị: Chưa đề xuất tuyển chọn/bổ nhiệm ở giai đoạn hiện tại; cần thẩm định bổ sung hoặc định hướng rèn luyện tuân thủ nghiêm ngặt.`;
    } else if (positionCode === 'NV') {
      if (avg >= 3.0 && minScore >= 2.0) {
        level = 'READY_NOW';
      } else if (avg >= 2.5) {
        level = 'READY_SOON';
      }
    } else if (positionCode === 'QL') {
      if (avg >= 3.0 && riskScore >= 3.0 && minScore > 2.0) {
        level = 'READY_NOW';
      } else if (avg >= 2.7 && riskScore >= 3.0) {
        level = 'READY_SOON';
      }
    } else if (positionCode === 'LDCT') {
      if (avg >= 3.5 && minScore >= 3.0 && count4Plus >= 2) {
        level = 'READY_NOW';
      } else if (avg >= 3.0 && minScore >= 2.5 && riskScore >= 3.0) {
        level = 'READY_SOON';
      }
    }

    if (level === 'READY_NOW') {
      badgeText = 'SẴN SÀNG NGAY (READY NOW)';
      badgeClass = 'badge-success';
      alertClass = 'alert-success';
      summary = `Ứng viên đáp ứng trọn vẹn (điểm TB ${avg.toFixed(2)}/5.0) và nổi bật ở nhóm năng lực mũi nhọn (${strengths.map((s) => s.name).join(', ')}) của vị trí ${pos.shortTitle}, không ghi nhận Cờ đỏ Rủi ro và Văn hóa. Khuyến nghị: Đủ điều kiện tiếp nhận / bổ nhiệm ngay hoặc đưa vào nhóm nòng cốt VietinBank Top 500 / Next Gen.`;
    } else if (level === 'READY_SOON') {
      badgeText = 'TIỀM NĂNG — SẴN SÀNG TRONG 6–12 THÁNG (READY SOON)';
      badgeClass = 'badge-warning';
      alertClass = 'alert-warning';
      const gapNames = gaps.length ? gaps.map((g) => g.name).join(', ') : ranked.sort((a, b) => a.score - b.score)[0].name;
      summary = `Ứng viên thể hiện nền tảng tư duy và hành vi tích cực (điểm TB ${avg.toFixed(2)}/5.0), phù hợp văn hóa VietinBank, tuy nhiên còn khoảng trống cần bồi đắp ở: ${gapNames}. Khuyến nghị: Đưa vào danh sách quy hoạch nguồn và triển khai Kế hoạch Phát triển Cá nhân (IDP 70-20-10) trong 6–12 tháng trước khi bổ nhiệm chính thức.`;
    } else if (!hasRedFlag) {
      summary = `Bằng chứng hành vi trong phiên phỏng vấn 60 phút (điểm TB ${avg.toFixed(2)}/5.0) chưa đạt ngưỡng chuẩn của vị trí ${pos.shortTitle}. Khuyến nghị: Chưa đề xuất tuyển chọn/bổ nhiệm ở giai đoạn hiện tại; ưu tiên rèn luyện bổ sung các năng lực còn thiếu hụt.`;
    }

    return { avg, minScore, riskScore, hasRedFlag, level, badgeText, badgeClass, alertClass, summary, ranked, gaps, strengths };
  }

  /**
   * Render 9-Box Talent Grid (KPI Performance x Leadership Competency Potential)
   */
  function renderNineBoxHTML(kpiRating, avgScore) {
    // KPI axis (columns: 0 = Thấp [B/C], 1 = Trung bình [A], 2 = Cao [A+/A++])
    let col = 1;
    if (kpiRating === 'A++' || kpiRating === 'A+') col = 2;
    else if (kpiRating === 'B' || kpiRating === 'C') col = 0;

    // Competency axis (rows: 0 = Cao >=3.7, 1 = Đạt 3.0-3.69, 2 = Cần phát triển <3.0)
    let row = 1;
    if (avgScore >= 3.7) row = 0;
    else if (avgScore < 3.0) row = 2;

    const cells = [
      [
        { title: 'Tiềm năng chưa khai phá', sub: 'Năng lực cao · KPI thấp' },
        { title: 'Ngôi sao Đang lên', sub: 'Next Gen · Sẵn sàng nâng tầm' },
        { title: 'NHÂN TÀI XUẤT SẮC', sub: 'Top 500 · Ready Now', top: true }
      ],
      [
        { title: 'Cần hỗ trợ hiệu suất', sub: 'Năng lực đạt · KPI thấp' },
        { title: 'Nòng cốt Vững vàng', sub: 'Đạt chuẩn vị trí ổn định' },
        { title: 'Chuyên gia Hiệu suất cao', sub: 'KPI vượt trội · Quy hoạch nguồn', top: true }
      ],
      [
        { title: 'Cần xem xét điều chỉnh', sub: 'Dưới chuẩn cả 2 trục' },
        { title: 'Hoàn thành nhiệm vụ', sub: 'Cần bồi đắp NL lãnh đạo' },
        { title: 'Giỏi tác nghiệp cá nhân', sub: 'KPI cao · Chưa sẵn sàng QL' }
      ]
    ];

    let html = '<div class="nine-box-grid">';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cell = cells[r][c];
        const isActive = r === row && c === col;
        html += `
          <div class="nine-box-cell ${cell.top ? 'top-cell' : ''} ${isActive ? 'active-cell' : ''}">
            <div class="font-bold">${isActive ? '★ ' : ''}${cell.title}</div>
            <div class="nb-sub text-xs text-muted">${cell.sub}</div>
          </div>
        `;
      }
    }
    html += '</div>';
    html += `<div class="flex justify-between text-xs text-muted mt-2">
      <span>← Hiệu suất KPI (B/C → A → A+/A++)</span>
      <span>Trục dọc: Năng lực Lãnh đạo (1 → 5) ↑</span>
    </div>`;
    return html;
  }

  /**
   * Real-time AI Co-pilot Rule Analyzer for Vietnamese STAR-L live notes
   */
  function analyzeStarlNudges(noteObj, comp) {
    const s = (noteObj && noteObj.s) || '';
    const t = (noteObj && noteObj.t) || '';
    const a = (noteObj && noteObj.a) || '';
    const r = (noteObj && noteObj.r) || '';
    const l = (noteObj && noteObj.l) || '';
    const combined = `${s} ${t} ${a} ${r} ${l}`.toLowerCase();

    const nudges = [];

    if (!combined.trim()) {
      nudges.push({
        type: 'info',
        title: 'Sẵn sàng phân tích STAR-L theo thời gian thực',
        body: `Ghi nhanh lời trả lời của ứng viên vào 5 ô S-T-A-R-L phía trên. Trợ lý AI sẽ tự động phát hiện hiệu ứng "chúng tôi", thiếu số liệu kết quả (R), câu trả lời lý thuyết hoặc dấu hiệu Cờ đỏ.`
      });
      return nudges;
    }

    // 1. Check Red-Flag signals (negation-aware so "không làm tắt" / "không đổ lỗi" are not false positives)
    const redKeywords = ['đổ lỗi', 'làm tắt', 'châm chước', 'bỏ qua quy trình', 'mạt sát', 'che giấu', 'ép nhân viên', 'cảm tính', 'gửi chatgpt', 'dữ liệu khách hàng ra ngoài'];
    const negRx = /(không|tuyệt đối không|kiên quyết không|tránh|chống|từ chối)\s+[^.!?\n]{0,18}$/i;
    const foundRed = redKeywords.find((kw) => {
      let idx = combined.indexOf(kw);
      while (idx !== -1) {
        const before = combined.slice(Math.max(0, idx - 28), idx);
        if (!negRx.test(before)) return true;
        idx = combined.indexOf(kw, idx + kw.length);
      }
      return false;
    });
    if (foundRed) {
      nudges.push({
        type: 'red',
        title: '⚑ CẢNH BÁO CỜ ĐỎ VĂN HÓA / RỦI RO',
        body: `Phát hiện từ khóa nhạy cảm ("${foundRed}"). Hãy hỏi đuổi kiểm chứng ngay: "Lúc đó anh/chị đã đối chiếu quy định tuân thủ và xử lý trách nhiệm trực tiếp như thế nào?" và gắn thẻ Cờ đỏ ở cột phải nếu xác thực.`
      });
    }

    // 2. Check Royal "We" (Anti-faking)
    if ((a.toLowerCase().includes('chúng tôi') || a.toLowerCase().includes('cả phòng') || a.toLowerCase().includes('nhóm đã')) && !a.toLowerCase().includes('tôi trực tiếp') && !a.toLowerCase().includes('riêng tôi')) {
      nudges.push({
        type: 'warn',
        title: 'Gợi ý "Tôi hóa" (Anti-Faking)',
        body: 'Ứng viên đang dùng đại từ tập thể ("chúng tôi / cả phòng"). Hãy ngắt nhẹ và hỏi ngay: "Đó là nỗ lực chung, vậy phần việc RIÊNG anh/chị trực tiếp quyết định và thực hiện khác đi là gì?"'
      });
    }

    // 3. Check Theory / Hypothetical language
    if (combined.includes('tôi nghĩ') || combined.includes('thông thường') || combined.includes('nên làm') || combined.includes('sẽ làm')) {
      nudges.push({
        type: 'warn',
        title: 'Cảnh báo câu trả lời thiên về lý thuyết',
        body: 'Phát hiện cách nói giả định ("tôi nghĩ / thông thường / sẽ làm"). Hãy kéo về sự kiện thật: "Anh/chị hãy kể chính xác MỘT lần gần nhất trong 12–24 tháng qua sự việc đó đã thực sự xảy ra."'
      });
    }

    // 4. Check missing quantitative Result (R)
    const hasNumber = /\d+/.test(r);
    if (a.trim().length > 15 && (!r.trim() || !hasNumber)) {
      nudges.push({
        type: 'info',
        title: 'Thiếu mảnh ghép Kết quả định lượng (R)',
        body: 'Gợi ý hỏi kiểm toán số liệu (Reverse Audit): "Kết quả trước và sau hành động của anh/chị thay đổi chính xác bao nhiêu % (giờ công, doanh số, tỷ lệ rủi ro hoặc mức hài lòng KH)?"'
      });
    }

    // 5. Check missing Learning (L)
    if (r.trim().length > 10 && !l.trim()) {
      nudges.push({
        type: 'info',
        title: 'Chốt mảnh ghép Bài học chuyển hóa (L)',
        body: 'Gợi ý hỏi chốt năng lực: "Nếu quay lại tình huống đó hôm nay, anh/chị sẽ làm khác điều gì và đã chuẩn hóa thành cơ chế gì cho phòng/đơn vị?"'
      });
    }

    // 6. All complete!
    if (nudges.length === 0 && s.trim() && t.trim() && a.trim() && r.trim() && l.trim()) {
      nudges.push({
        type: 'info',
        title: '✓ Đã thu thập trọn vẹn 5 mảnh ghép STAR-L',
        body: `Bằng chứng cho năng lực "${comp.name}" đã đầy đủ và có số liệu kiểm chứng. Anh/chị có thể đánh dấu hành vi đạt chuẩn ở cột phải và chuyển sang năng lực tiếp theo để đảm bảo tiến độ 60 phút.`
      });
    }

    return nudges;
  }

  /**
   * Audio / Transcript Auto-Scoring Engine (Vietnamese Banking BEI -> STAR-L -> BARS 1-5)
   */
  function autoScoreFromTranscript(rawTranscript, positionCode) {
    const text = (rawTranscript || '').trim();
    const pos = window.VTB_DATA.positions[positionCode] || window.VTB_DATA.positions.QL;
    const comps = window.VTB_DATA.leadershipCompetencies;

    const compKeywords = {
      'LD-01': ['tầm nhìn', 'chiến lược', 'kế hoạch', 'chỉ tiêu', 'dự báo', 'nguồn lực', 'pipeline', 'dư nợ', 'casa', 'điều chỉnh'],
      'LD-02': ['đội ngũ', 'kèm cặp', 'coaching', 'hướng dẫn', 'trao quyền', 'đào tạo', 'nhân sự', 'đồng nghiệp', 'kế cận', 'next gen', 'động lực'],
      'LD-03': ['đổi mới', 'sáng tạo', 'sáng kiến', 'điểm nghẽn', 'cải tiến', 'bảo trợ', 'phản biện', 'thử nghiệm', 'checklist', 'efast'],
      'LD-04': ['rủi ro', 'tuân thủ', 'phòng ngừa', 'cảnh báo sớm', 'ews', 'nợ xấu', 'nợ nhóm', 'an toàn', 'thẩm định', 'khẩu vị', 'pháp lý'],
      'LD-05': ['chuyển đổi số', 'công nghệ', 'dữ liệu', 'power bi', 'dashboard', 'ai', 'agile', 'sprint', 'bảo mật', 'ipay', 'số hóa']
    };

    const redFlagRules = [
      { id: 'RF-01', kws: ['mạt sát', 'đe dọa', 'trù dập', 'chặn ý kiến'] },
      { id: 'RF-02', kws: ['đổ lỗi', 'đùn đẩy', 'lỗi của cấp dưới'] },
      { id: 'RF-03', kws: ['làm tắt', 'châm chước', 'bỏ qua quy trình', 'che giấu rủi ro', 'bỏ qua thẩm định'] },
      { id: 'RF-04', kws: ['cục bộ', 'từ chối phối hợp'] },
      { id: 'RF-05', kws: ['lộ dữ liệu', 'gửi ra ngoài', 'dữ liệu khách hàng lên mạng'] }
    ];

    // Split text into segments by newline or sentence
    const segments = text
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const starlNotes = {};
    const suggestedScores = {};
    const rationales = {};
    const detectedRedFlags = [];

    const fullLower = text.toLowerCase();
    const negationPrefix = /(không|tuyệt đối không|kiên quyết không|tránh|chống|từ chối|tuyệt đối tránh)\s+[^.!?\n]{0,18}$/i;
    redFlagRules.forEach((rule) => {
      const triggered = rule.kws.some((kw) => {
        let idx = fullLower.indexOf(kw);
        while (idx !== -1) {
          const before = fullLower.slice(Math.max(0, idx - 28), idx);
          if (!negationPrefix.test(before)) return true;
          idx = fullLower.indexOf(kw, idx + kw.length);
        }
        return false;
      });
      if (triggered) detectedRedFlags.push(rule.id);
    });

    comps.forEach((comp, idx) => {
      const kws = compKeywords[comp.code] || [];
      // Match best segment(s) for this competency
      let matched = segments.filter((seg) => {
        const low = seg.toLowerCase();
        return low.includes(comp.name.toLowerCase()) || kws.filter((k) => low.includes(k)).length >= 2;
      });
      if (matched.length === 0 && segments[idx]) {
        matched = [segments[idx]];
      }
      const chunk = matched.join(' ');
      const lowChunk = chunk.toLowerCase();

      // Split sentences inside chunk to map S-T-A-R-L
      const sents = chunk
        .replace(/^\[[^\]]+\]\s*/, '')
        .split(/(?<=[.!?])\s+/)
        .map((x) => x.trim())
        .filter(Boolean);

      const sText = sents[0] || `Bối cảnh trích xuất từ ghi âm liên quan đến ${comp.name}.`;
      const tText = sents.length > 1 ? `Mục tiêu đáp ứng chuẩn ${pos.shortTitle}: ${sents[0]}` : `Thực hiện nhiệm vụ gắn với ${comp.name}.`;
      const aText = sents.find((x) => /tôi|đã|triển khai|xây dựng|bảo trợ|hướng dẫn|đề xuất/i.test(x)) || sents[1] || chunk;
      const rText = sents.find((x) => /\d+|%|tỷ|top|giảm|tăng|đạt|nps|hài lòng/i.test(x)) || sents[2] || 'Chưa ghi nhận số liệu định lượng rõ trong đoạn ghi âm.';
      const lText = sents.find((x) => /bài học|chuẩn hóa|đào tạo|nhân rộng|cơ chế|chia sẻ|hướng dẫn lại|truyền thông/i.test(x)) || 'Cần hỏi đuổi thêm bài học hệ thống hóa (L).';

      starlNotes[comp.code] = { s: sText, t: tText, a: aText, r: rText, l: lText };

      // Calculate objective BARS 1-5 score from observable linguistic evidence
      let score = 2;
      const reasons = [];

      const kwHits = kws.filter((k) => lowChunk.includes(k)).length;
      const hasOwnership = /(tôi trực tiếp|tôi chủ động|tôi đã|tôi kiên quyết|tôi đề xuất|tôi bảo trợ|tôi thiết kế|tôi xây dựng|tôi dẫn dắt|tôi triển khai|tôi chuyển hóa|tôi xác định|tôi tự học|tôi phân tích)/i.test(lowChunk);
      const onlyWe = lowChunk.includes('chúng tôi') && !hasOwnership;
      const hasMetrics = /(\d+\s*%|\d+\s*(tỷ|triệu|giờ|ngày|tuần|tháng|năm|cán bộ|bạn|khách hàng|tài khoản|phòng|khoản vay)|top\s*\d+|4,\d\/5)/i.test(lowChunk);
      const hasUnitImpact = /(toàn phòng|toàn chi nhánh|toàn đơn vị|đơn vị|hệ thống|vượt kế hoạch|top\s*\d+|nhân rộng|toàn ngân hàng)/i.test(lowChunk);
      const hasSystemSpread = /(nhân rộng|toàn ngân hàng|trụ sở chính ghi nhận|top\s*\d+\s*toàn hệ thống)/i.test(lowChunk);
      const hasLearning = /(bài học|chuẩn hóa|cơ chế|đào tạo lại|chia sẻ|hướng dẫn lại|truyền thông)/i.test(lowChunk);

      if (kwHits >= 2 && chunk.length > 40) {
        score = 3;
        reasons.push('Có tình huống thực tế bám sát trụ cột năng lực');
      } else {
        reasons.push('Bằng chứng hành vi còn mờ hoặc thiếu chi tiết cụ thể');
      }

      if (hasOwnership) {
        reasons.push('Rõ vai trò trực tiếp của "Tôi"');
      } else if (onlyWe) {
        score = Math.max(1, score - 1);
        reasons.push('Phát hiện nói chung "chúng tôi", chưa tách bạch hành động cá nhân');
      }

      if (hasMetrics && hasOwnership && score >= 3) {
        if (hasUnitImpact) {
          score = 4;
          reasons.push('Có số liệu định lượng rõ & tác động vượt trội cho đơn vị');
        } else {
          reasons.push('Có kết quả định lượng rõ ràng');
        }
      } else if (!hasMetrics && score >= 3) {
        score = 2;
        reasons.push('Thiếu số liệu đo lường kết quả (R)');
      }

      if (hasSystemSpread && hasMetrics && hasLearning && score === 4) {
        score = 5;
        reasons.push('Tiên phong & có sức lan tỏa cấp hệ thống VietinBank');
      }

      // Red flag override for Risk or Culture
      if (comp.code === 'LD-04' && detectedRedFlags.includes('RF-03')) {
        score = 1;
        reasons.unshift('⚑ CỜ ĐỎ BẮT BUỘC: Phát hiện dấu hiệu làm tắt quy trình / che giấu rủi ro');
      } else if (comp.code === 'LD-05' && detectedRedFlags.includes('RF-05')) {
        score = 1;
        reasons.unshift('⚑ CỜ ĐỎ BẢO MẬT: Phát hiện dấu hiệu rủi ro lộ lọt dữ liệu số');
      } else if (comp.code === 'LD-02' && (detectedRedFlags.includes('RF-01') || detectedRedFlags.includes('RF-02'))) {
        score = 1;
        reasons.unshift('⚑ CỜ ĐỎ VĂN HÓA: Phát hiện dấu hiệu ứng xử không chuẩn mực với cấp dưới');
      }

      suggestedScores[comp.code] = Math.max(1, Math.min(5, score));
      rationales[comp.code] = reasons.join(' · ') + '.';
    });

    const evalPreview = evaluateReadiness(positionCode, suggestedScores, detectedRedFlags);
    return { starlNotes, suggestedScores, rationales, detectedRedFlags, evalPreview };
  }

  /**
   * Candidate Profile & Work-Results Analyzer (CV + KPI/Performance Files -> Personalized Interview Insights)
   */
  function analyzeCandidateProfile(draft, files, extraNotes) {
    const fileList = Array.isArray(files) ? files : [];
    const name = (draft && draft.candidateName) || 'Ứng viên';
    const currentRole = (draft && draft.currentRole) || 'Nhân viên';
    const targetTitle = ((draft && draft.assessmentPurpose) || 'Phó phòng').split(' (')[0];
    const unit = (draft && draft.businessUnit) || 'Khách hàng Doanh nghiệp (KHDN)';
    const kpi = (draft && draft.kpiRating) || 'A+';

    const combinedText = [
      extraNotes || '',
      ...fileList.map((f) => `${f.name || ''} ${f.extractedText || ''}`)
    ]
      .join('\n')
      .trim();
    const low = combinedText.toLowerCase();

    const cvFiles = fileList.filter((f) => f.category === 'CV');
    const kpiFiles = fileList.filter((f) => f.category === 'KPI');

    // Extract concrete banking/business topics mentioned in uploaded CV & KPI files
    const topicDict = [
      { kw: ['dư nợ', 'tín dụng', 'giải ngân'], label: 'tăng trưởng dư nợ & giải ngân tín dụng' },
      { kw: ['casa', 'huy động', 'tiền gửi'], label: 'phát triển CASA & huy động vốn' },
      { kw: ['efast', 'ipay', 'ngân hàng số', 'chuyển đổi số'], label: 'chuyển đổi số (iPay/eFAST)' },
      { kw: ['power bi', 'dashboard', 'dữ liệu', 'ai'], label: 'phân tích dữ liệu (Power BI/Dashboard/AI)' },
      { kw: ['fdi', 'sme', 'doanh nghiệp lớn', 'khdn'], label: 'khai thác khách hàng doanh nghiệp (SME/FDI)' },
      { kw: ['bán lẻ', 'thẻ', 'bancassurance', 'khbl'], label: 'phát triển khách hàng bán lẻ & bán chéo' },
      { kw: ['nợ xấu', 'nợ nhóm', 'rủi ro', 'tuân thủ', 'thẩm định'], label: 'kiểm soát chất lượng tín dụng & rủi ro' },
      { kw: ['đào tạo', 'kèm cặp', 'coaching', 'next gen', 'nhóm'], label: 'kèm cặp & dẫn dắt đội ngũ' },
      { kw: ['sáng kiến', 'cải tiến', 'quy trình', 'agile'], label: 'sáng kiến cải tiến quy trình / Agile' }
    ];

    const detectedTopics = topicDict.filter((t) => t.kw.some((k) => low.includes(k))).map((t) => t.label);
    const kpiNumbers = (combinedText.match(/\d+(?:[.,]\d+)?\s*(?:%|tỷ|triệu|khách hàng|cán bộ|top\s*\d+)/gi) || []);
    const otherNumbers = (combinedText.match(/\d+(?:[.,]\d+)?\s*(?:năm|tháng|ngày)/gi) || []);
    const detectedNumbers = [...kpiNumbers, ...otherNumbers].slice(0, 4);

    // Build crisp executive highlights
    const highlights = [
      `Lộ trình thăng tiến (+1 bậc): Từ ${currentRole} hướng tới vị trí mục tiêu ${targetTitle} tại mảng ${unit}.`,
      `Hiệu suất công việc gần nhất: Xếp loại ${kpi} (${(window.VTB_DATA.kpiRatings.find((x) => x.code === kpi) || {}).label || kpi}) — ${
        kpi === 'A++' || kpi === 'A+'
          ? 'thành tích nổi bật, cần kiểm chứng khả năng chuyển từ giỏi cá nhân sang dẫn dắt tập thể.'
          : kpi === 'A'
          ? 'nền tảng ổn định, cần đào sâu bước bứt phá tạo kết quả vượt trội cho đơn vị.'
          : 'cần làm rõ nguyên nhân hạn chế KPI và bài học vượt khó thực tế.'
      }`,
      fileList.length > 0
        ? `Hồ sơ đã phân tích (${fileList.length} tệp — ẩn danh PII): ${cvFiles.length} file CV/Lý lịch, ${kpiFiles.length} file Kết quả công việc/KPI${fileList.length - cvFiles.length - kpiFiles.length > 0 ? `, ${fileList.length - cvFiles.length - kpiFiles.length} tài liệu bổ trợ` : ''}.`
        : 'Phân tích dựa trên thông tin chức danh, đơn vị và xếp loại KPI (khuyến nghị bổ sung file CV & Báo cáo KPI để tăng độ sâu).',
      detectedTopics.length > 0
        ? `Trọng tâm thực chiến ghi nhận từ hồ sơ: ${detectedTopics.slice(0, 3).join('; ')}${detectedNumbers.length ? ` (số liệu nổi bật: ${detectedNumbers.join(', ')})` : ''}.`
        : `Ngữ cảnh nghiệp vụ trọng tâm: Tối ưu hiệu quả mảng ${unit} gắn với khẩu vị rủi ro và chuyển đổi số VietinBank.`
    ];

    const topicPhrase =
      detectedTopics.length > 0
        ? detectedTopics[0]
        : `mảng ${unit}`;

    const metricHint =
      detectedNumbers.length > 0
        ? ` (đặc biệt gắn với kết quả ${detectedNumbers[0]} trong báo cáo công việc)`
        : ` (gắn với kết quả hoàn thành KPI ${kpi})`;

    // Tailored verification hypotheses for each of the 5 Leadership Competencies
    const hypothesesByComp = {
      'LD-01': `Kiểm chứng tư duy hoạch định ở tầm ${targetTitle}: khả năng kết nối kết quả ${topicPhrase}${metricHint} với định hướng dài hơi của đơn vị.`,
      'LD-02': `Tách bạch thành tích cá nhân với năng lực dẫn dắt: kiểm chứng cách ứng viên kèm cặp, tạo động lực hoặc trao quyền khi bước từ ${currentRole} lên ${targetTitle}.`,
      'LD-03': `Khai thác sáng kiến thực chất tại ${unit}: phân biệt cải tiến do chính ứng viên đề xuất/bảo trợ với việc làm theo chỉ đạo sẵn.`,
      'LD-04': `Kiểm soát Cờ đỏ trọng yếu: dưới áp lực duy trì KPI ${kpi} ở mảng ${unit}, ứng viên có giữ vững kỷ luật phòng ngừa rủi ro và tuân thủ không?`,
      'LD-05': `Kiểm chứng mức độ ứng dụng công nghệ/dữ liệu/AI thực tế trong ${topicPhrase} đi đôi với kỷ luật bảo mật thông tin ngân hàng.`
    };

    const warmOpenersByComp = {
      'LD-01': `Gắn với thực tế công tác tại mảng ${unit} và kết quả KPI ${kpi}${detectedNumbers[0] ? ` (${detectedNumbers[0]})` : ''}, `,
      'LD-02': `Khi chuẩn bị bước từ ${currentRole} lên vị trí ${targetTitle} tại ${unit}, `,
      'LD-03': `Xuất phát từ những điểm nghẽn thực tế bạn từng gặp trong ${topicPhrase}, `,
      'LD-04': `Trong bối cảnh áp lực hoàn thành KPI ${kpi} tại mảng ${unit}, `,
      'LD-05': `Liên hệ trực tiếp với hoạt động số hóa và khai thác dữ liệu tại ${unit}, `
    };

    return {
      analyzedAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      candidateName: name,
      fileCount: fileList.length,
      cvCount: cvFiles.length,
      kpiCount: kpiFiles.length,
      detectedTopics,
      detectedNumbers,
      highlights,
      hypothesesByComp,
      warmOpenersByComp,
      summaryLine: `Đã phân tích ${fileList.length} tệp hồ sơ (CV: ${cvFiles.length} · KQ công việc: ${kpiFiles.length}) — Cá nhân hóa ngữ cảnh "${topicPhrase}" cho lộ trình ${currentRole} → ${targetTitle}.`
    };
  }

  return {
    renderRadarSVG,
    evaluateReadiness,
    renderNineBoxHTML,
    analyzeStarlNudges,
    autoScoreFromTranscript,
    analyzeCandidateProfile
  };
})();
