/* ==========================================================================
   VIETINBANK BEI STUDIO — COMPLETE INTERACTIVE APPLICATION
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'vtb_bei_studio_state_v4';

  // In-memory audio player & auto-scoring session cache (blob URLs are session-scoped)
  let audioRuntime = {
    sessionId: null,
    fileName: '',
    fileSizeText: '',
    audioUrl: '',
    transcript: '',
    result: null
  };

  // Official VietinBank-inspired harmonious coin SVG emblem
  const VTB_LOGO_SVG = `
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#005993"/>
      <path d="M20 4C11.163 4 4 11.163 4 20H36C36 11.163 28.837 4 20 4Z" fill="#005993"/>
      <path d="M36 20C36 28.837 28.837 36 20 36C11.163 36 4 28.837 4 20H36Z" fill="#D71249"/>
      <path d="M8 20C8 13.373 13.373 8 20 8C26.627 8 32 13.373 32 20" stroke="#80CEFF" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="15.5" y="15.5" width="9" height="9" rx="1.6" fill="#FFFFFF"/>
      <rect x="17.8" y="17.8" width="4.4" height="4.4" rx="0.6" fill="#005993"/>
    </svg>
  `;

  function loadInitialState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.sessions) && parsed.sessions.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      // ignore corrupted storage
    }
    return {
      isLoggedIn: false,
      userRole: 'PANEL', // 'PANEL' | 'CANDIDATE'
      userName: 'Nguyễn Thanh Tùng',
      userTitle: 'Chủ tịch Hội đồng Đánh giá',
      activeView: 'dashboard', // dashboard | setup | guide | studio | scoring | calibration | report | library | candidate
      dashboardFilter: 'ALL',
      sessions: JSON.parse(JSON.stringify(window.VTB_DATA.initialSessions)),
      activeSessionId: window.VTB_DATA.initialSessions[0].id,
      nextVariantSeed: 3,
      setupDraft: {
        targetPosition: 'QL',
        candidateName: '',
        currentRole: 'Phó phòng',
        businessUnit: 'Khách hàng Doanh nghiệp (KHDN)',
        assessmentPurpose: 'Trưởng phòng (Hiện tại: Phó phòng → +1 bậc)',
        kpiRating: 'A++',
        cvFileName: ''
      },
      studioActiveComp: 'LD-01',
      studioCheckedProbes: {},
      studioBehaviorChecks: {},
      blindDraftScores: {},
      blindDraftNote: '',
      libraryLevel: 'QL',
      libraryTab: 'LEADERSHIP',
      candidatePracticeLevel: 'QL',
      candidatePracticeComp: 'LD-01',
      candidatePracticeText: { s: '', t: '', a: '', r: '', l: '' }
    };
  }

  let state = loadInitialState();

  // Live Timer state (not persisted)
  let timerSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;
  let warnedMin8 = false;
  let warnedMin10 = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function getActiveSession() {
    const s = state.sessions.find((x) => x.id === state.activeSessionId) || state.sessions[0];
    return ensureSessionSheet(s);
  }

  function ensureSessionSheet(s) {
    if (!s) return s;
    if (!s.questionSheet || s.questionSheet.levelCode !== s.targetPosition) {
      const idx = Math.max(0, state.sessions.indexOf(s));
      const seed = typeof s.variantSeed === 'number' ? s.variantSeed : idx;
      s.variantSeed = seed;
      s.questionSheet = window.VTB_QBANK.generateSheet(s.targetPosition, seed);
    }
    return s;
  }

  function getSelectedQuestion(s, compCode) {
    const sheet = ensureSessionSheet(s).questionSheet;
    const options = sheet.optionsByComp[compCode] || [];
    const selectedId = sheet.selectedOptionByComp[compCode];
    const selected = options.find((o) => o.id === selectedId) || options[0];
    const extraProbes = (sheet.extraProbesByComp && sheet.extraProbesByComp[compCode]) || [];
    return { sheet, options, selected, extraProbes };
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- TOAST & MODAL HELPERS ---------- */
  function showToast(message, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.innerHTML = `<span>${escapeHtml(message)}</span>`;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3800);
  }

  function openModal(title, bodyHtml, footerHtml = '') {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="modal-backdrop" id="vtb-modal-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <span class="vtb-brand-ribbon"></span>
          <div class="card-header">
            <h3>${title}</h3>
            <button class="btn btn-ghost btn-sm" id="modal-close-x" aria-label="Đóng">✕</button>
          </div>
          <div class="card-body" style="max-height:70vh; overflow-y:auto;">${bodyHtml}</div>
          ${footerHtml ? `<div class="card-header" style="justify-content:flex-end; border-top:1px solid var(--border-light); border-bottom:none;">${footerHtml}</div>` : ''}
        </div>
      </div>
    `;
    document.getElementById('modal-close-x').onclick = closeModal;
    document.getElementById('vtb-modal-backdrop').onclick = (e) => {
      if (e.target.id === 'vtb-modal-backdrop') closeModal();
    };
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  /* ---------- TIMER ENGINE ---------- */
  function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function toggleTimer() {
    if (timerRunning) {
      stopTimer();
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        if (timerSeconds === 480 && !warnedMin8) {
          warnedMin8 = true;
          showToast('Đã đến phút thứ 08/10 của năng lực này. Hãy đặt câu hỏi chốt Kết quả (R) và Bài học (L).', 'warning');
        }
        if (timerSeconds === 600 && !warnedMin10) {
          warnedMin10 = true;
          showToast('Đã tròn 10 phút! Đề nghị chuyển sang năng lực tiếp theo để đảm bảo tổng thời lượng 60 phút.', 'danger');
        }
        updateTimerDom();
      }, 1000);
    }
    updateTimerDom();
  }

  function resetCompTimer() {
    stopTimer();
    timerSeconds = 0;
    warnedMin8 = false;
    warnedMin10 = false;
    updateTimerDom();
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerDom() {
    const box = document.getElementById('studio-timer-box');
    const clock = document.getElementById('studio-timer-clock');
    const status = document.getElementById('studio-timer-status');
    const btn = document.getElementById('studio-timer-toggle');
    if (!box || !clock) return;

    clock.textContent = `${formatMMSS(timerSeconds)} / 10:00`;
    box.classList.remove('timer-warn', 'timer-over');
    if (timerSeconds >= 600) {
      box.classList.add('timer-over');
      status.textContent = 'Đã vượt 10 phút — Chuyển năng lực tiếp theo';
    } else if (timerSeconds >= 480) {
      box.classList.add('timer-warn');
      status.textContent = 'Phút 08–10: Hãy chốt Kết quả (R) & Bài học (L)';
    } else {
      status.textContent = timerRunning ? 'Đang trong khung chuẩn 10 phút/năng lực' : 'Nhấn Bắt đầu để chạy đồng hồ Time-boxing';
    }
    if (btn) btn.textContent = timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu';
  }

  /* ---------- NAVIGATION ---------- */
  function navigate(view, sessionId) {
    if (view !== 'studio') stopTimer();
    if (sessionId) {
      state.activeSessionId = sessionId;
      state.blindDraftScores = {};
      state.blindDraftNote = '';
    }
    state.activeView = view;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     VIEW 0: LOGIN & BRAND HERO
     ========================================================================== */
  function renderLoginView() {
    return `
      <span class="vtb-brand-ribbon"></span>
      <div class="login-shell">
        <section class="login-hero">
          <div class="login-hero-content">
            <div class="flex items-center gap-3 mb-4">
              ${VTB_LOGO_SVG}
              <div>
                <div style="font-weight:800; font-size:1.25rem; letter-spacing:-0.01em;">VietinBank <span style="color:#80CEFF;">BEI Studio</span></div>
                <div style="font-size:0.78rem; color:rgba(255,255,255,0.75);">Nâng giá trị cuộc sống · Hệ thống Đánh giá Năng lực Lãnh đạo</div>
              </div>
            </div>

            <div class="eyebrow-pill">VIETINBANK PROMOTION INTERVIEW · THĂNG TIẾN +1 BẬC</div>
            <h1>Phỏng vấn Thăng tiến Chuẩn mực.<br/>Đánh giá Năng lực Tiềm năng cho Vị trí Cao hơn 01 Bậc.</h1>
            <p class="hero-lead">
              Phần mềm phỏng vấn thăng tiến theo <strong>Khung Năng lực Lãnh đạo VietinBank (10/2025)</strong> và phương pháp <strong>BEI – STAR-L</strong>, giúp Hội đồng đánh giá chính xác tiềm năng của cán bộ đáp ứng <strong>nấc thang cao hơn liền kề (+1 bậc)</strong> (<em>Nhân viên → Phó phòng → Trưởng phòng → Phó Giám đốc → Giám đốc</em>) trong <strong>60 phút</strong> — tích hợp <strong>nhập file ghi âm tự động chấm điểm AI</strong>.
            </p>

            <div class="hero-pillars">
              <div class="hero-pillar">
                <div class="hero-pillar-icon">01</div>
                <div>
                  <h4>Chuẩn hóa 100% Khung Năng lực &amp; Văn hóa VietinBank</h4>
                  <p>Tích hợp trọn vẹn 5 Năng lực Lãnh đạo, 5 Năng lực Cốt lõi, thang BARS 1–5 và bộ kiểm soát Cờ đỏ từ Sổ tay Văn hóa 05/2024.</p>
                </div>
              </div>
              <div class="hero-pillar">
                <div class="hero-pillar-icon">02</div>
                <div>
                  <h4>Tối ưu 60 Phút cho 03 Cấp Vị trí Đầu vào</h4>
                  <p>Chọn Nhân viên (tiềm năng), Quản lý (Cấp III) hoặc Lãnh đạo cấp trung (Cấp II) — sinh ngay câu hỏi Mở màn BEI &amp; 20 câu hỏi đuổi chuyên gia.</p>
                </div>
              </div>
              <div class="hero-pillar">
                <div class="hero-pillar-icon">03</div>
                <div>
                  <h4>Chấm điểm Độc lập (Blind Scoring) &amp; Báo cáo IDP</h4>
                  <p>Loại bỏ 6 thiên kiến đánh giá, phòng Hiệu chỉnh Hội đồng tự động phát hiện độ lệch ≥ 1.0 điểm và xuất báo cáo Radar + Ma trận 9 ô.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="login-hero-footer">
            <span>An toàn – Hiệu quả – Bền vững · Khát vọng tầm cao mới</span>
            <span>Phiên bản 2026 · Nội bộ VietinBank</span>
          </div>
        </section>

        <section class="login-panel">
          <div class="login-box">
            <span class="vtb-brand-ribbon"></span>
            <div class="login-box-inner">
              <h2 class="mb-2">Đăng nhập Hệ thống</h2>
              <p class="text-sm text-muted mb-4">Sử dụng tài khoản định danh VietinBank để truy cập không gian Hội đồng &amp; HR.</p>

              <button class="btn btn-primary btn-lg w-full" id="btn-sso-login">
                🔐 Đăng nhập qua VietinBank SSO (Hội đồng / HR)
              </button>

              <div class="divider-text">hoặc dành cho Ứng viên</div>

              <div class="form-group mb-3">
                <label class="form-label" for="cand-code">Mã phiên phỏng vấn / Email đăng ký</label>
                <input class="form-control" id="cand-code" type="text" placeholder="VD: VTB-2026-0845 hoặc email@domain.com" value="VTB-2026-0845" />
              </div>

              <button class="btn btn-secondary w-full" id="btn-cand-login">
                👤 Vào Cổng Ứng viên &amp; Tự luyện STAR-L
              </button>

              <div class="alert alert-info mt-4" style="font-size:0.78rem; padding:0.75rem;">
                <span>🛡️</span>
                <span>Bằng việc đăng nhập, anh/chị xác nhận tuân thủ Quy định Bảo mật Thông tin và Chuẩn mực Đạo đức Nghề nghiệp VietinBank.</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ==========================================================================
     SHELL HEADER & FOOTER
     ========================================================================== */
  function renderHeader() {
    const isCand = state.userRole === 'CANDIDATE';
    const navItems = isCand
      ? [
          { id: 'candidate', label: 'Cổng Ứng viên & Tự luyện STAR-L' },
          { id: 'library', label: 'Tìm hiểu Khung Năng lực' }
        ]
      : [
          { id: 'dashboard', label: 'Tổng quan' },
          { id: 'setup', label: 'Thiết lập 60\' (Input)' },
          { id: 'guide', label: 'Kịch bản 60\' (Output 1)' },
          { id: 'studio', label: 'Phòng Phỏng vấn' },
          { id: 'scoring', label: 'Chấm điểm BARS (Output 2)' },
          { id: 'calibration', label: 'Hiệu chỉnh' },
          { id: 'report', label: 'Báo cáo & IDP' },
          { id: 'library', label: 'Khung Năng lực' }
        ];

    return `
      <header class="app-header">
        <span class="vtb-brand-ribbon"></span>
        <div class="header-inner">
          <div class="brand-lockup" data-nav="${isCand ? 'candidate' : 'dashboard'}">
            ${VTB_LOGO_SVG}
            <div class="brand-title">
              <span class="brand-name">VietinBank <span>BEI Studio</span></span>
              <span class="brand-sub">Phần mềm Phỏng vấn Thăng tiến (+1 bậc)</span>
            </div>
          </div>

          <nav class="main-nav" aria-label="Điều hướng chính">
            ${navItems
              .map(
                (item) => `
              <button class="nav-item ${state.activeView === item.id ? 'active' : ''}" data-nav="${item.id}">
                ${item.label}
              </button>
            `
              )
              .join('')}
          </nav>

          <div class="header-actions">
            ${
              !isCand
                ? `<button class="btn btn-accent btn-sm" data-nav="setup">+ Tạo phiên 60'</button>`
                : ''
            }
            <button class="btn btn-ghost btn-sm" id="btn-switch-role" title="Chuyển nhanh giữa Cổng Hội đồng và Cổng Ứng viên">
              ${isCand ? '⇄ Sang Hội đồng' : '⇄ Cổng Ứng viên'}
            </button>
            <div class="user-chip" id="btn-logout" style="cursor:pointer;" title="Nhấn để quay lại màn hình đăng nhập">
              <div class="user-avatar">${isCand ? 'UV' : 'HĐ'}</div>
              <span class="font-semibold">${isCand ? 'Ứng viên' : 'Hội đồng'}</span>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="app-footer">
        <span class="vtb-brand-ribbon"></span>
        <div class="footer-inner">
          <div>
            <h4>Ngân hàng TMCP Công Thương Việt Nam (VietinBank)</h4>
            <p>Slogan: <strong>Nâng giá trị cuộc sống</strong> · Triết lý: <strong>An toàn – Hiệu quả – Bền vững</strong></p>
            <p class="text-xs" style="opacity:0.75;">Trụ sở chính: 108 Trần Hưng Đạo, Phường Cửa Nam, TP. Hà Nội.</p>
          </div>
          <div>
            <h4>Đầu mối Hỗ trợ Nghiệp vụ</h4>
            <p>Phòng Chính sách Nhân sự &amp; Phát triển Tổ chức: <br/><strong>PhongCSNS&amp;PTTC@vietinbank.vn</strong></p>
            <p>Ban Triển khai Văn hóa Doanh nghiệp: <strong>VHDN@vietinbank.vn</strong></p>
          </div>
          <div>
            <h4>Cam kết An toàn &amp; Bảo mật</h4>
            <p>Hệ thống nội bộ bảo mật cao. Mọi dữ liệu hồ sơ, bằng chứng STAR-L và điểm BARS được mã hóa và lưu vết kiểm toán theo Quy định Bảo mật Thông tin VietinBank.</p>
          </div>
        </div>
      </footer>
    `;
  }

  /* ==========================================================================
     VIEW 1: DASHBOARD
     ========================================================================== */
  function renderStatusBadge(status) {
    const map = {
      SCHEDULED: '<span class="badge badge-blue">Đã lên lịch</span>',
      IN_PROGRESS: '<span class="badge badge-red">● Đang phỏng vấn</span>',
      BLIND_SCORING: '<span class="badge badge-warning">Chờ chấm độc lập</span>',
      CALIBRATING: '<span class="badge badge-solid-blue">Chờ Hiệu chỉnh</span>',
      FINALIZED: '<span class="badge badge-success">✓ Đã chốt &amp; Xuất IDP</span>'
    };
    return map[status] || map.SCHEDULED;
  }

  function renderDashboardView() {
    const total = state.sessions.length;
    const countNV = state.sessions.filter((s) => s.targetPosition === 'NV').length;
    const countQL = state.sessions.filter((s) => s.targetPosition === 'QL').length;
    const countLDCT = state.sessions.filter((s) => s.targetPosition === 'LDCT').length;
    const countCalib = state.sessions.filter((s) => s.status === 'CALIBRATING').length;
    const countFinal = state.sessions.filter((s) => s.status === 'FINALIZED').length;
    const countRed = state.sessions.filter((s) => (s.redFlags && s.redFlags.length > 0)).length;

    const filtered = state.sessions.filter((s) => {
      if (state.dashboardFilter === 'ALL') return true;
      if (state.dashboardFilter === 'CALIBRATING') return s.status === 'CALIBRATING';
      return s.targetPosition === state.dashboardFilter;
    });

    return `
      <div class="page-header">
        <div>
          <h1>Chào anh/chị ${escapeHtml(state.userName)}, chúc một ngày làm việc hiệu quả!</h1>
          <p class="page-subtitle">
            Tổng hợp chiến dịch phỏng vấn hành vi 60 phút theo <strong>5 Năng lực Lãnh đạo VietinBank</strong>.
            Hiện có <strong>${countCalib} hồ sơ</strong> chờ Hiệu chỉnh Hội đồng và <strong>${countFinal} báo cáo</strong> đã chốt kèm kế hoạch IDP.
          </p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-secondary" id="btn-open-emails">✉ Mẫu Email VietinBank</button>
          <button class="btn btn-primary" data-nav="setup">+ Thiết lập Phỏng vấn 60 Phút</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Tổng phiên phỏng vấn 60'</div>
          <div class="kpi-value tabular-nums">${total} phiên</div>
          <div class="kpi-meta">${countNV} Nhân viên · ${countQL} Quản lý · ${countLDCT} LĐ cấp trung</div>
        </div>
        <div class="kpi-card kpi-warning">
          <div class="kpi-label">Chờ Hiệu chỉnh Hội đồng</div>
          <div class="kpi-value tabular-nums">${countCalib} hồ sơ</div>
          <div class="kpi-meta">Tự động cảnh báo chênh lệch ≥ 1.0 điểm</div>
        </div>
        <div class="kpi-card kpi-light">
          <div class="kpi-label">Đã chốt &amp; Xuất Báo cáo IDP</div>
          <div class="kpi-value tabular-nums">${countFinal} hồ sơ</div>
          <div class="kpi-meta">Sẵn sàng đồng bộ LMS Trường ĐT&amp;PTNNL</div>
        </div>
        <div class="kpi-card kpi-red">
          <div class="kpi-label">Hồ sơ có Cảnh báo Cờ đỏ</div>
          <div class="kpi-value tabular-nums">${countRed} lưu ý</div>
          <div class="kpi-meta">Kiểm soát chặt Rủi ro &amp; Văn hóa VietinBank</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <h3>Danh sách Phiên Phỏng vấn &amp; Đánh giá Năng lực</h3>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${[
              { k: 'ALL', l: 'Tất cả' },
              { k: 'NV', l: 'Nhân viên (Tiềm năng)' },
              { k: 'QL', l: 'Quản lý (Cấp III)' },
              { k: 'LDCT', l: 'LĐ cấp trung (Cấp II)' },
              { k: 'CALIBRATING', l: 'Cần Hiệu chỉnh' }
            ]
              .map(
                (t) => `
              <button class="btn btn-sm ${state.dashboardFilter === t.k ? 'btn-primary' : 'btn-ghost'}" data-dash-filter="${t.k}">
                ${t.l}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="table-wrap" style="border:none; border-radius:0;">
          ${
            filtered.length === 0
              ? `<div class="card-body" style="text-align:center; padding:3rem 1rem;">
                  <h3 class="mb-2">Chưa có phiên phỏng vấn nào trong mục này</h3>
                  <p class="text-sm text-muted mb-4">Hãy khởi tạo một phiên phỏng vấn 60 phút mới để hệ thống tự động gợi ý bộ câu hỏi chuyên gia theo 5 Năng lực Lãnh đạo.</p>
                  <button class="btn btn-primary" data-nav="setup">+ Tạo phiên phỏng vấn đầu tiên</button>
                </div>`
              : `<table class="vtb-table">
                  <thead>
                    <tr>
                      <th>Ứng viên &amp; Mã hồ sơ</th>
                      <th>Vị trí đầu vào</th>
                      <th>Đơn vị / Chiến dịch</th>
                      <th>Thời lượng &amp; Lịch</th>
                      <th>Trạng thái</th>
                      <th style="text-align:right;">Hành động nhanh</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filtered
                      .map((s) => {
                        const pos = window.VTB_DATA.positions[s.targetPosition];
                        return `
                          <tr>
                            <td>
                              <div class="font-bold">${escapeHtml(s.candidateName)}</div>
                              <div class="text-xs text-muted">${escapeHtml(s.id)} · ${escapeHtml(s.currentRole)}</div>
                            </td>
                            <td>
                              <span class="badge ${s.targetPosition === 'LDCT' ? 'badge-solid-blue' : s.targetPosition === 'QL' ? 'badge-blue' : 'badge-neutral'}">
                                ${pos.shortTitle}
                              </span>
                            </td>
                            <td>
                              <div class="font-semibold text-sm">${escapeHtml(s.assessmentPurpose)}</div>
                              <div class="text-xs text-muted">${escapeHtml(s.businessUnit)} · KPI: <strong>${escapeHtml(s.kpiRating)}</strong></div>
                            </td>
                            <td class="text-sm tabular-nums">
                              <div><strong>60 phút</strong> (5 NL Lãnh đạo)</div>
                              <div class="text-xs text-muted">${escapeHtml(s.date)}</div>
                            </td>
                            <td>${renderStatusBadge(s.status)}</td>
                            <td style="text-align:right; white-space:nowrap;">
                              <button class="btn btn-ghost btn-sm" data-open-session="guide" data-sid="${s.id}">Kịch bản 60'</button>
                              <button class="btn btn-ghost btn-sm" data-open-session="studio" data-sid="${s.id}">Phỏng vấn</button>
                              ${
                                s.status === 'CALIBRATING'
                                  ? `<button class="btn btn-accent btn-sm" data-open-session="calibration" data-sid="${s.id}">Hiệu chỉnh →</button>`
                                  : s.status === 'FINALIZED'
                                  ? `<button class="btn btn-primary btn-sm" data-open-session="report" data-sid="${s.id}">Xem Báo cáo</button>`
                                  : `<button class="btn btn-secondary btn-sm" data-open-session="scoring" data-sid="${s.id}">Chấm BARS</button>`
                              }
                            </td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>`
          }
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 2: INPUT STUDIO — 3-LEVEL POSITION SELECTOR
     ========================================================================== */
  function renderSetupView() {
    const d = state.setupDraft;
    const pos = window.VTB_DATA.positions[d.targetPosition];

    return `
      <div class="page-header">
        <div>
          <h1>Thiết lập Phiên Phỏng vấn Hành vi Chuẩn 60 Phút</h1>
          <p class="page-subtitle">
            Chọn cấp vị trí mục tiêu bên dưới. Hệ thống sẽ kích hoạt <strong>Skill Phỏng vấn Hành vi VietinBank</strong> để tạo trọn bộ câu hỏi tối ưu qua <strong>5 Năng lực Lãnh đạo</strong>, 20 câu hỏi đuổi chuyên gia và bảng neo chấm điểm <strong>BARS 1–5</strong> tương ứng.
          </p>
        </div>
      </div>

      <div class="stepper">
        <div class="step-pill active"><span>1</span> Chọn Input Vị trí (NV / QL / LĐCT)</div>
        <div class="step-pill"><span>2</span> Xem &amp; Tùy chỉnh Kịch bản 60 Phút</div>
        <div class="step-pill"><span>3</span> Phòng Phỏng vấn &amp; Chấm điểm BARS 1–5</div>
      </div>

      <div class="card mb-4">
        <div class="card-header">
          <h3>1. Chọn vị trí phỏng vấn (Input Bắt buộc)</h3>
          <span class="badge badge-blue">Phạm vi mặc định: 5 Năng lực Lãnh đạo · 60 phút</span>
        </div>
        <div class="card-body">
          <div class="position-grid">
            ${['NV', 'QL', 'LDCT']
              .map((code) => {
                const p = window.VTB_DATA.positions[code];
                const selected = d.targetPosition === code;
                return `
                  <div class="position-card ${selected ? 'selected' : ''}" data-select-pos="${code}" role="button" tabindex="0">
                    <div><span class="badge ${code === 'LDCT' ? 'badge-solid-blue' : code === 'QL' ? 'badge-blue' : 'badge-neutral'}">${p.badge}</span></div>
                    <h3 style="color:var(--vtb-blue-dark);">${p.title}</h3>
                    <div class="text-xs font-bold" style="color:var(--vtb-red);">↑ Lộ trình (+1 bậc): ${p.ladder}</div>
                    <p class="text-sm text-secondary" style="margin:0;"><strong>Đối tượng:</strong> ${p.audience}</p>
                    <p class="text-xs text-muted" style="margin:0; padding-top:0.5rem; border-top:1px dashed var(--border-light);">
                      <strong>Phạm vi hành vi săn tìm:</strong> ${p.scope}
                    </p>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="alert alert-info mt-4">
            <span>📘</span>
            <div>
              <strong>Ghi chú tiêu chuẩn (${pos.shortTitle}):</strong> ${pos.handbookNote}
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4">
        <div class="card-header">
          <h3>2. Thông tin Ứng viên &amp; Bối cảnh Đánh giá</h3>
          <span class="text-xs text-muted">Tự động cá nhân hóa kịch bản &amp; bảng chấm điểm</span>
        </div>
        <div class="card-body">
          <div class="config-grid">
            <div class="form-group">
              <label class="form-label" for="inp-cand-name">Họ và tên ứng viên *</label>
              <input class="form-control" id="inp-cand-name" type="text" placeholder="VD: Nguyễn Văn Minh" value="${escapeHtml(d.candidateName)}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="inp-cand-role">Chức danh hiện tại *</label>
              <select class="form-control" id="inp-cand-role">
                ${window.VTB_DATA.promotionLadder
                  .map(
                    (row) =>
                      `<option value="${row.currentTitle}" ${d.currentRole === row.currentTitle ? 'selected' : ''}>${row.currentTitle} (→ Mục tiêu: ${row.targetTitle})</option>`
                  )
                  .join('')}
              </select>
              <span class="text-xs text-muted">Chọn chức danh hiện tại — hệ thống tự động khóa vị trí mục tiêu cao hơn 01 bậc.</span>
            </div>
            <div class="form-group">
              <label class="form-label" for="inp-unit">Mảng nghiệp vụ / Đơn vị hiện tại</label>
              <select class="form-control" id="inp-unit">
                ${[
                  'Khách hàng Doanh nghiệp (KHDN)',
                  'Khách hàng Bán lẻ (KHBL)',
                  'Chi nhánh Tổng hợp',
                  'Phê duyệt Tín dụng',
                  'Quản lý Rủi ro',
                  'Vận hành & Dịch vụ',
                  'CNTT / Khối Dữ liệu & AI',
                  'Tài chính / Nhân sự TSC'
                ]
                  .map((u) => `<option value="${u}" ${d.businessUnit === u ? 'selected' : ''}>${u}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="inp-purpose">Vị trí mục tiêu phỏng vấn (Cao hơn vị trí hiện tại 01 bậc) *</label>
              <select class="form-control" id="inp-purpose">
                ${(pos.targetRoles || [])
                  .map((m) => `<option value="${m}" ${d.assessmentPurpose === m ? 'selected' : ''}>${m}</option>`)
                  .join('')}
              </select>
              <span class="text-xs text-muted">Luôn cao hơn 01 bậc: Nhân viên → Phó phòng → Trưởng phòng → Phó Giám đốc → Giám đốc</span>
            </div>
            <div class="form-group">
              <label class="form-label" for="inp-kpi">Xếp loại mức độ hoàn thành KPI gần nhất (vẽ Ma trận 9 ô) *</label>
              <select class="form-control" id="inp-kpi">
                ${window.VTB_DATA.kpiRatings
                  .map((k) => `<option value="${k.code}" ${d.kpiRating === k.code ? 'selected' : ''}>${k.label}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="inp-cv">Tải CV / Portfolio (Tùy chọn · Tự động ẩn danh PII)</label>
              <input class="form-control" id="inp-cv" type="file" accept=".pdf,.doc,.docx" />
            </div>
          </div>

          <div class="flex items-center justify-between mt-5" style="padding-top:1.25rem; border-top:1px solid var(--border-light); flex-wrap:wrap; gap:1rem;">
            <div class="text-sm text-muted">
              <strong>Cấu trúc sinh tự động:</strong> 5' Mở màn + 10' × 5 Năng lực Lãnh đạo (05 Lead BEI + 20 Câu hỏi đuổi) + 5' Chốt phiên = <strong>60 phút</strong>.
            </div>
            <div class="flex gap-2">
              <button class="btn btn-secondary" id="btn-preview-guide">Xem nhanh Kịch bản 60'</button>
              <button class="btn btn-primary btn-lg" id="btn-create-session">
                Sinh Bảng Câu hỏi 60 Phút &amp; Bảng Chấm điểm BARS →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 3: OUTPUT 1 — 60-MINUTE INTERVIEW GUIDE & EXPERT FOLLOW-UP QUESTIONS
     ========================================================================== */
  function renderGuideView() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];

    return `
      <div class="page-header">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="badge badge-solid-blue">OUTPUT 1 · KỊCH BẢN PHỎNG VẤN 60 PHÚT</span>
            <span class="badge badge-blue">${pos.title}</span>
            <span class="badge badge-neutral">${escapeHtml(s.candidateName)} (${escapeHtml(s.id)})</span>
          </div>
          <h1>Bảng Câu hỏi Phỏng vấn Hành vi — 5 Năng lực Lãnh đạo (60 Phút)</h1>
          <p class="page-subtitle">
            Được tối ưu hóa bởi Skill <strong>vietinbank-behavioral-interview</strong> cho cấp vị trí <strong>${pos.shortTitle}</strong>.
            Mỗi năng lực phân bổ đúng <strong>10 phút</strong> gồm 01 câu Mở màn BEI và 04 câu hỏi đuổi chuyên gia.
          </p>
        </div>
        <div class="flex gap-2 no-print" style="flex-wrap:wrap;">
          <span class="badge badge-solid-blue" style="padding:0.5rem 0.85rem;">Bộ đề ${ensureSessionSheet(s).questionSheet.variantCode} · Chống lộ đề</span>
          <button class="btn btn-secondary" id="btn-rotate-sheet">🎲 Đổi phiên bản đề khác</button>
          <button class="btn btn-ghost" onclick="window.print()">🖨 In / Xuất PDF</button>
          <button class="btn btn-secondary" data-nav="scoring">Bảng chấm BARS 1–5</button>
          <button class="btn btn-accent" data-nav="studio">▶ Vào Phòng Phỏng vấn Trực tiếp</button>
        </div>
      </div>

      <!-- Quick Position Switcher directly on Guide for effortless comparison -->
      <div class="card mb-4 no-print">
        <div class="card-body" style="padding:0.9rem 1.25rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.75rem;">
          <div class="text-sm font-semibold text-blue">Đổi nhanh vị trí đầu vào để đối chiếu bộ câu hỏi &amp; thang điểm:</div>
          <div class="flex gap-2">
            ${['NV', 'QL', 'LDCT']
              .map(
                (code) => `
              <button class="btn btn-sm ${s.targetPosition === code ? 'btn-primary' : 'btn-ghost'}" data-quick-pos="${code}">
                ${window.VTB_DATA.positions[code].shortTitle}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- 60-Min Time-Boxing Bar -->
      <div class="card mb-4">
        <div class="card-header">
          <h3>Lộ trình Thời lượng Tối ưu 60 Phút (Time-boxing 5 – 50 – 5)</h3>
          <span class="text-xs text-muted">Nhấn vào từng ô để nhảy nhanh tới năng lực tương ứng</span>
        </div>
        <div class="card-body">
          <div class="timebox-bar">
            <a href="#script-opening" class="timebox-seg"><span class="tb-time">00–05'</span>Mở màn STAR-L</a>
            ${window.VTB_DATA.leadershipCompetencies
              .map(
                (c) => `
              <a href="#guide-${c.code}" class="timebox-seg ${c.isRiskCritical ? 'risk-seg' : ''}">
                <span class="tb-time">${c.timeSlot}</span>
                ${c.order}. ${c.shortName} ${c.isRiskCritical ? '⚑' : ''}
              </a>
            `
              )
              .join('')}
            <a href="#script-closing" class="timebox-seg"><span class="tb-time">55–60'</span>Chốt phiên</a>
          </div>

          <div class="alert alert-info mt-3" id="script-opening">
            <span>🎙️</span>
            <div>
              <strong>Lời thoại Mở màn gợi ý (00:00 – 05:00):</strong>
              <em>"Xin chào anh/chị ${escapeHtml(s.candidateName)}, cảm ơn anh/chị đã tham dự buổi đánh giá năng lực cho vị trí <strong>${pos.shortTitle}</strong> tại VietinBank. Buổi phỏng vấn kéo dài đúng 60 phút đi qua 5 Năng lực Lãnh đạo. Hội đồng tập trung vào các tình huống thực tế trong 1–2 năm gần đây theo cấu trúc STAR-L (Bối cảnh – Nhiệm vụ – Hành động của riêng anh/chị – Kết quả – Bài học) và có thể hỏi sâu để đảm bảo tiến độ cả 5 phần."</em>
            </div>
          </div>
        </div>
      </div>

      <!-- 5 Leadership Competency Question Cards (3 Selectable Options per Competency + Matched Probes) -->
      ${window.VTB_DATA.leadershipCompetencies
        .map((c) => {
          const { options, selected, extraProbes } = getSelectedQuestion(s, c.code);
          const allProbes = [...selected.probes, ...extraProbes];
          const anchor3 = c.bars[3][s.targetPosition];
          return `
            <article class="comp-guide-card" id="guide-${c.code}">
              <div class="comp-guide-head">
                <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                  <span class="badge badge-solid-blue">NL ${c.order}/5</span>
                  <h3 style="color:var(--vtb-blue-dark);">${c.name}</h3>
                  ${c.isRiskCritical ? '<span class="badge badge-red">⚑ Kiểm soát Cờ đỏ bắt buộc</span>' : ''}
                </div>
                <div class="flex items-center gap-2">
                  <span class="badge badge-neutral tabular-nums">⏱ ${c.timeSlot} (${c.minutes} phút)</span>
                  <span class="badge badge-blue">Chuẩn vị trí: ${pos.benchmark[c.code].toFixed(1)}/5</span>
                </div>
              </div>
              <div class="card-body">
                <div class="text-xs text-muted mb-2">
                  <strong>Trụ cột VietinBank:</strong> ${c.pillars.join(' · ')}
                </div>

                <div class="text-xs font-bold text-blue mb-2" style="text-transform:uppercase; letter-spacing:0.03em;">
                  Chọn 01 trong 03 Câu hỏi Hành vi Mở màn (Ban Giám khảo nhấn chọn câu phù hợp — Bộ câu đào sâu bên dưới sẽ tự đổi tương ứng):
                </div>
                <div class="q-option-grid">
                  ${options
                    .map((opt) => {
                      const isSel = opt.id === selected.id;
                      return `
                        <div class="q-option-card ${isSel ? 'selected' : ''}" data-pick-qopt="${c.code}" data-qopt-id="${opt.id}" role="button" tabindex="0">
                          <div class="flex justify-between items-center">
                            <span class="badge ${isSel ? 'badge-solid-blue' : 'badge-neutral'}">Câu ${opt.optionNo}/3 · ${isSel ? '✓ Đang chọn' : 'Nhấn để chọn'}</span>
                            <span class="text-xs text-muted">${opt.id}</span>
                          </div>
                          <div class="text-xs font-semibold text-blue">${opt.angle}</div>
                          <div class="q-option-text">"${opt.lead}"</div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                <div class="flex justify-between items-center mb-2" style="flex-wrap:wrap; gap:0.5rem;">
                  <div class="text-xs font-bold text-secondary" style="text-transform:uppercase; letter-spacing:0.03em;">
                    Bộ Câu hỏi Đào sâu Làm rõ Tương ứng với Câu ${selected.optionNo} (${selected.angle}):
                  </div>
                  <button class="btn btn-ghost btn-sm no-print" data-gen-extra-probe="${c.code}">+ Tạo thêm câu đào sâu tình huống</button>
                </div>
                <div class="probe-list">
                  ${allProbes
                    .map((pr, idx) => {
                      const pKey = `${s.id}_${selected.id}_${idx}`;
                      const checked = !!state.studioCheckedProbes[pKey];
                      return `
                        <div class="probe-item ${checked ? 'checked' : ''}" data-toggle-probe="${pKey}">
                          <input type="checkbox" ${checked ? 'checked' : ''} style="margin-top:3px; pointer-events:none;" />
                          <div>
                            <span class="badge ${pr.tag.includes('Cờ đỏ') || pr.tag.includes('Failure') ? 'badge-red' : 'badge-blue'} mb-1">${pr.tag}</span>
                            <div>${pr.text}</div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                <div class="alert alert-success mt-3" style="padding:0.7rem 0.9rem; font-size:0.82rem;">
                  <span>🎯</span>
                  <div>
                    <strong>Neo Đạt chuẩn (Điểm 3 – ${pos.shortTitle}):</strong> ${anchor3}
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}

      <div class="card" id="script-closing">
        <div class="card-body">
          <strong>🎙️ Lời thoại Kết thúc (55:00 – 60:00):</strong>
          <p class="text-sm text-secondary mt-2">
            <em>"Cảm ơn anh/chị đã chia sẻ rất cụ thể trong suốt 5 phần vừa qua. Trước khi khép lại buổi phỏng vấn, anh/chị có câu hỏi nào dành cho Hội đồng về định hướng vị trí hoặc kỳ vọng tại đơn vị không? Phòng Nhân sự sẽ thông báo kết quả chính thức theo đúng lộ trình của Ngân hàng. Chúc anh/chị nhiều sức khỏe và thành công!"</em>
          </p>
        </div>
      </div>
    `;
  }

  /* ---------- REUSABLE AUDIO UPLOAD & AI AUTO-SCORING MODULE ---------- */
  function renderAudioAutoScoreCard(s) {
    const isSame = audioRuntime.sessionId === s.id;
    const fileName = isSame ? audioRuntime.fileName : '';
    const fileSizeText = isSame ? audioRuntime.fileSizeText : '';
    const audioUrl = isSame ? audioRuntime.audioUrl : '';
    const transcript = isSame ? audioRuntime.transcript : '';
    const res = isSame ? audioRuntime.result : null;
    const pos = window.VTB_DATA.positions[s.targetPosition];

    return `
      <div class="audio-module-card no-print">
        <div class="card-header" style="background:linear-gradient(90deg, #e8f4fd 0%, #ffffff 100%);">
          <div>
            <div class="flex items-center gap-2">
              <span class="badge badge-solid-blue">AI AUDIO-TO-BARS</span>
              <h3 style="color:var(--vtb-blue-dark);">🎙️ Nhập File Ghi âm Phỏng vấn — Tự động Chấm điểm Theo Khung Năng lực</h3>
            </div>
            <p class="text-xs text-muted mt-1" style="margin-bottom:0;">
              Tải bản ghi âm (.mp3, .wav, .m4a, .webm) → Tự động ẩn danh PII, gỡ băng ASR tiếng Việt, trích xuất STAR-L và đề xuất điểm BARS 1–5 cho mục tiêu <strong>${escapeHtml(s.assessmentPurpose)}</strong>.
            </p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-secondary btn-sm" id="btn-audio-demo">🎧 Dùng Ghi âm Mẫu (Demo)</button>
          </div>
        </div>

        <div class="card-body">
          <div class="audio-dropzone">
            <div style="flex:1; min-width:240px;">
              <label class="form-label" for="inp-audio-file">Chọn tệp ghi âm cuộc phỏng vấn (.mp3, .wav, .m4a, .ogg, .webm)</label>
              <input class="form-control" id="inp-audio-file" type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.webm" style="padding:0.45rem;" />
              ${
                fileName
                  ? `<div class="text-xs text-blue font-semibold mt-2">✓ Đã nạp tệp: ${escapeHtml(fileName)} ${fileSizeText ? `(${fileSizeText})` : ''}</div>`
                  : `<div class="text-xs text-muted mt-1">Chưa chọn tệp. Anh/chị có thể tải file ghi âm thật từ máy hoặc nhấn "Dùng Ghi âm Mẫu (Demo)".</div>`
              }
            </div>
            <div class="flex flex-col gap-2" style="min-width:220px;">
              ${audioUrl ? `<audio controls src="${audioUrl}" style="height:36px; max-width:280px;"></audio>` : ''}
              <button class="btn btn-primary" id="btn-run-audio-scoring">
                ⚡ Phân tích Ghi âm &amp; Chấm điểm Tự động
              </button>
            </div>
          </div>

          ${
            transcript
              ? `<div class="form-group mt-3">
                  <label class="form-label text-xs" for="inp-audio-transcript">Biên bản gỡ băng ASR tiếng Việt (Có thể chỉnh sửa / dán nội dung thật rồi nhấn Phân tích lại):</label>
                  <textarea class="form-control" id="inp-audio-transcript" rows="4" style="font-size:0.82rem;">${escapeHtml(transcript)}</textarea>
                </div>`
              : ''
          }

          ${
            res
              ? `<div class="mt-3">
                  <div class="flex items-center justify-between" style="flex-wrap:wrap; gap:0.5rem;">
                    <div class="text-sm font-bold text-blue">
                      Kết quả Tự động Chấm điểm từ Ghi âm (Điểm TB đề xuất: <span class="tabular-nums">${res.evalPreview.avg.toFixed(2)} / 5.0</span> — ${res.evalPreview.badgeText})
                    </div>
                    ${
                      state.activeView === 'studio'
                        ? `<button class="btn btn-accent btn-sm" data-nav="scoring">Xem &amp; Duyệt điểm trên Bảng BARS 1–5 →</button>`
                        : `<span class="badge badge-success">✓ Đã tự động điền vào Bảng BARS bên dưới</span>`
                    }
                  </div>
                  <div class="ai-score-summary-grid">
                    ${window.VTB_DATA.leadershipCompetencies
                      .map((c) => {
                        const sc = res.suggestedScores[c.code];
                        const isLow = sc < pos.benchmark[c.code];
                        return `
                          <div class="ai-score-pill ${isLow ? 'pill-red' : ''}">
                            <div class="flex justify-between items-center mb-1">
                              <strong>${c.order}. ${c.shortName}</strong>
                              <span class="badge ${isLow ? 'badge-solid-red' : 'badge-solid-blue'} tabular-nums">${sc}/5</span>
                            </div>
                            <div class="text-xs text-muted" style="line-height:1.35;">${escapeHtml(res.rationales[c.code])}</div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                  <div class="text-xs text-muted mt-2">
                    <em>Nguyên tắc Human-in-the-Loop VietinBank:</em> Điểm AI đề xuất từ bản ghi âm đã tự động điền kèm bằng chứng STAR-L; Hội đồng luôn giữ 100% quyền rà soát và điều chỉnh trước khi nộp điểm chính thức.
                  </div>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 4: LIVE INTERVIEW STUDIO (3-COLUMN + REAL-TIME AI CO-PILOT)
     ========================================================================== */
  function renderStudioView() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];
    const comp =
      window.VTB_DATA.leadershipCompetencies.find((c) => c.code === state.studioActiveComp) ||
      window.VTB_DATA.leadershipCompetencies[0];
    const { sheet, options, selected, extraProbes } = getSelectedQuestion(s, comp.code);
    const allProbes = [...selected.probes, ...extraProbes];
    const note = (s.starlNotes && s.starlNotes[comp.code]) || { s: '', t: '', a: '', r: '', l: '' };
    const nudges = window.VTB_ENGINE.analyzeStarlNudges(note, comp);
    const behaviors = comp.behaviors[s.targetPosition];

    return `
      <div class="page-header" style="margin-bottom:1rem;">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="badge badge-red">● PHIẾU PHỎNG VẤN THĂNG TIẾN 60 PHÚT</span>
            <span class="badge badge-blue">${escapeHtml(s.currentRole)} → ${escapeHtml(s.assessmentPurpose.split(' (')[0])}</span>
          </div>
          <h1>${escapeHtml(s.candidateName)} <span class="text-muted" style="font-size:1rem; font-weight:500;">· ${escapeHtml(s.businessUnit)}</span></h1>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-ghost btn-sm" id="btn-demo-fill-starl" title="Điền nhanh câu trả lời mẫu có chứa 'chúng tôi' để kiểm chứng AI Co-pilot">
            ✨ Điền mẫu thử AI Co-pilot
          </button>
          <button class="btn btn-primary" data-nav="scoring">Hoàn tất 60' &amp; Chấm điểm BARS →</button>
        </div>
      </div>

      ${renderAudioAutoScoreCard(s)}

      <div class="studio-layout">
        <!-- LEFT COLUMN: TIMER & 5 COMPETENCY NAV -->
        <aside class="studio-panel">
          <div class="timer-box ${timerSeconds >= 600 ? 'timer-over' : timerSeconds >= 480 ? 'timer-warn' : ''}" id="studio-timer-box">
            <div class="text-xs" style="opacity:0.85; font-weight:600;">TIME-BOXING NĂNG LỰC ${comp.order}/5</div>
            <div class="timer-clock tabular-nums" id="studio-timer-clock">${formatMMSS(timerSeconds)} / 10:00</div>
            <div class="text-xs mt-1" id="studio-timer-status" style="opacity:0.9;">
              ${timerRunning ? 'Đang trong khung chuẩn 10 phút/năng lực' : 'Nhấn Bắt đầu để chạy đồng hồ'}
            </div>
            <div class="flex justify-between gap-2 mt-3">
              <button class="btn btn-sm w-full" style="background:rgba(255,255,255,0.2); color:#fff;" id="studio-timer-toggle">
                ${timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu'}
              </button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.14); color:#fff;" id="studio-timer-reset" title="Đặt lại 10 phút">↺</button>
            </div>
          </div>

          <div>
            ${window.VTB_DATA.leadershipCompetencies
              .map((c) => {
                const n = (s.starlNotes && s.starlNotes[c.code]) || {};
                const filledCount = ['s', 't', 'a', 'r', 'l'].filter((k) => n[k] && n[k].trim()).length;
                return `
                  <button class="comp-nav-btn ${c.code === comp.code ? 'active' : ''}" data-studio-comp="${c.code}">
                    <div>
                      <div>${c.order}. ${c.name} ${c.isRiskCritical ? '<span class="text-red">⚑</span>' : ''}</div>
                      <div class="text-xs text-muted">${c.timeSlot}</div>
                    </div>
                    <span class="badge ${filledCount === 5 ? 'badge-success' : filledCount > 0 ? 'badge-warning' : 'badge-neutral'}">
                      ${filledCount}/5
                    </span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="card-body" style="padding:0.9rem;">
            <div class="text-xs font-bold text-muted mb-2">MẢNH GHÉP STAR-L HIỆN TẠI:</div>
            <div class="flex gap-1" style="flex-wrap:wrap;">
              ${[
                { k: 's', l: 'S·Bối cảnh' },
                { k: 't', l: 'T·Nhiệm vụ' },
                { k: 'a', l: 'A·Hành động' },
                { k: 'r', l: 'R·Số liệu' },
                { k: 'l', l: 'L·Bài học' }
              ]
                .map(
                  (it) => `
                <span class="badge ${note[it.k] && note[it.k].trim() ? 'badge-success' : 'badge-neutral'}">${it.l}</span>
              `
                )
                .join('')}
            </div>
          </div>
        </aside>

        <!-- CENTER COLUMN: QUESTIONS + STAR-L LOGGING + AI CO-PILOT -->
        <section class="studio-panel">
          <div class="card-header">
            <div>
              <h3 style="color:var(--vtb-blue-dark);">${comp.order}. ${comp.name}</h3>
              <span class="text-xs text-muted">Câu hỏi mở màn BEI &amp; Ghi chép bằng chứng STAR-L (tự động lưu)</span>
            </div>
            <span class="badge badge-blue">Chuẩn ${pos.shortTitle}: ${pos.benchmark[comp.code].toFixed(1)}/5</span>
          </div>

          <div class="card-body">
            <!-- 3 Selectable Question Options right inside Live Interview Studio -->
            <div class="flex items-center justify-between mb-2" style="flex-wrap:wrap; gap:0.5rem;">
              <div class="flex gap-1" style="flex-wrap:wrap;">
                ${options
                  .map(
                    (opt) => `
                  <button class="btn btn-sm ${opt.id === selected.id ? 'btn-primary' : 'btn-ghost'}" data-pick-qopt="${comp.code}" data-qopt-id="${opt.id}">
                    Câu ${opt.optionNo}/3 (${opt.angle.split(' · ')[0]})
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div class="flex gap-1">
                <span class="badge badge-neutral">Đề ${sheet.variantCode}</span>
                <button class="btn btn-ghost btn-sm" id="btn-rotate-sheet" title="Sinh phiên bản câu hỏi khác cho ứng viên mới">🎲 Đổi đề</button>
              </div>
            </div>

            <div class="lead-question-box" style="font-size:0.92rem;">
              <div class="text-xs font-bold mb-1" style="color:var(--vtb-blue-dark);">Câu ${selected.optionNo}/3 · ${selected.angle}</div>
              "${selected.lead}"
            </div>

            <div class="flex justify-between items-center mb-2">
              <span class="text-xs font-bold text-secondary">CÂU HỎI ĐÀO SÂU TƯƠNG ỨNG TÌNH HUỐNG CÂU ${selected.optionNo}:</span>
              <button class="btn btn-ghost btn-sm" data-gen-extra-probe="${comp.code}">+ Tạo thêm câu đào sâu</button>
            </div>

            <div class="probe-list mb-4">
              ${allProbes
                .map((pr, idx) => {
                  const pKey = `${s.id}_${selected.id}_${idx}`;
                  const checked = !!state.studioCheckedProbes[pKey];
                  return `
                    <div class="probe-item ${checked ? 'checked' : ''}" data-toggle-probe="${pKey}" style="padding:0.6rem 0.75rem; font-size:0.81rem;">
                      <input type="checkbox" ${checked ? 'checked' : ''} style="margin-top:2px; pointer-events:none;" />
                      <div><strong>[${pr.tag}]</strong> ${pr.text}</div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <!-- 5 STAR-L TEXTAREAS -->
            <div class="starl-grid">
              ${[
                { k: 's', lbl: 'S', ph: 'Situation — Bối cảnh, thời gian (trong 12–24 tháng?), quy mô đơn vị/dự án...' },
                { k: 't', lbl: 'T', ph: 'Task — Mục tiêu, chỉ tiêu hoặc trách nhiệm trực tiếp được giao...' },
                { k: 'a', lbl: 'A', ph: 'Action — Ghi nguyên văn hành động CỦA RIÊNG ỨNG VIÊN (tách khỏi "chúng tôi")...' },
                { k: 'r', lbl: 'R', ph: 'Result — Con số định lượng cụ thể (%, doanh thu, giờ công, tỷ lệ rủi ro, đánh giá KH)...' },
                { k: 'l', lbl: 'L', ph: 'Learning — Bài học đúc rút và cơ chế đã chuẩn hóa sau sự việc...' }
              ]
                .map(
                  (row) => `
                <div class="starl-row">
                  <div class="starl-badge ${note[row.k] && note[row.k].trim() ? 'filled' : ''}">${row.lbl}</div>
                  <textarea class="form-control starl-input" data-starl-key="${row.k}" rows="2" placeholder="${row.ph}">${escapeHtml(note[row.k] || '')}</textarea>
                </div>
              `
                )
                .join('')}
            </div>

            <!-- REAL-TIME AI CO-PILOT BOX -->
            <div class="copilot-box" id="copilot-box">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="badge badge-solid-blue">AI CO-PILOT · BEI SKILL</span>
                  <span class="text-xs font-semibold text-blue">Phân tích bằng chứng &amp; gợi ý hỏi đuổi thời gian thực</span>
                </div>
              </div>
              <div id="copilot-nudges-list">
                ${nudges
                  .map(
                    (n) => `
                  <div class="nudge-item ${n.type === 'red' ? 'nudge-red' : n.type === 'warn' ? 'nudge-warn' : ''}">
                    <div class="font-bold mb-1">${n.title}</div>
                    <div>${n.body}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- RIGHT COLUMN: BEHAVIOR CHECKLIST & CULTURAL RED FLAGS -->
        <aside class="studio-panel studio-right">
          <div class="card-header">
            <h4>Hành vi Chuẩn (${pos.shortTitle})</h4>
            <span class="text-xs text-muted">5 chỉ báo</span>
          </div>
          <div>
            ${behaviors
              .map((b, idx) => {
                const bKey = `${s.id}_${comp.code}_${idx}`;
                const st = state.studioBehaviorChecks[bKey] || '';
                return `
                  <div class="behavior-check-item">
                    <div class="mb-2">${idx + 1}. ${b}</div>
                    <div class="flex gap-1">
                      <button class="btn btn-sm ${st === 'YES' ? 'btn-primary' : 'btn-ghost'}" style="padding:0.2rem 0.55rem; font-size:0.74rem;" data-bcheck="${bKey}" data-bval="YES">✓ Có bằng chứng</button>
                      <button class="btn btn-sm ${st === 'UNCLEAR' ? 'btn-secondary' : 'btn-ghost'}" style="padding:0.2rem 0.55rem; font-size:0.74rem;" data-bcheck="${bKey}" data-bval="UNCLEAR">? Chưa rõ</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="card-header" style="background:var(--vtb-red-soft); border-top:1px solid var(--vtb-red-border);">
            <h4 class="text-red">⚑ Kiểm soát Cờ đỏ Văn hóa</h4>
          </div>
          <div class="card-body" style="padding:0.85rem;">
            <p class="text-xs text-muted mb-2">Đối chiếu Sổ tay Văn hóa VietinBank (05/2024). Tích chọn nếu phát hiện trong buổi phỏng vấn:</p>
            ${window.VTB_DATA.culturalRedFlags
              .map((rf) => {
                const isFlagged = (s.redFlags || []).includes(rf.id);
                return `
                  <label class="flex gap-2 mb-2 text-xs" style="cursor:pointer; align-items:flex-start; padding:0.45rem; border-radius:6px; background:${isFlagged ? 'var(--vtb-red-soft)' : 'transparent'};">
                    <input type="checkbox" data-toggle-rf="${rf.id}" ${isFlagged ? 'checked' : ''} style="margin-top:2px;" />
                    <span><strong>[${rf.source}]</strong> ${rf.label}</span>
                  </label>
                `;
              })
              .join('')}
          </div>
        </aside>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 5: OUTPUT 2 — BLIND BARS 1–5 BEHAVIORAL SCORING
     ========================================================================== */
  function renderScoringView() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];
    const riskScore = Number(state.blindDraftScores['LD-04'] || 0);
    const hasRedFlagAlert = (s.redFlags && s.redFlags.length > 0) || (riskScore > 0 && riskScore <= 2);

    const scoredVals = window.VTB_DATA.leadershipCompetencies
      .map((c) => Number(state.blindDraftScores[c.code] || 0))
      .filter((v) => v > 0);
    const draftAvg = scoredVals.length ? (scoredVals.reduce((a, b) => a + b, 0) / scoredVals.length).toFixed(2) : '—';

    return `
      <div class="page-header">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="badge badge-solid-blue">OUTPUT 2 · BẢNG GỢI Ý CHẤM ĐIỂM HÀNH VI BARS 1–5</span>
            <span class="badge badge-blue">${pos.title}</span>
          </div>
          <h1>Chấm điểm Hành vi Độc lập (Blind BARS Scoring) — ${escapeHtml(s.candidateName)}</h1>
          <p class="page-subtitle">
            Đối chiếu bằng chứng STAR-L với khung hành vi tương ứng của cấp <strong>${pos.shortTitle}</strong>. Điểm của các giám khảo khác được ẩn cho đến khi anh/chị hoàn tất nộp điểm.
          </p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-ghost btn-sm" id="btn-show-biases">ⓘ Tránh 6 thiên kiến phổ biến</button>
          <button class="btn btn-secondary btn-sm" data-nav="studio">← Xem lại Ghi chép STAR-L</button>
        </div>
      </div>

      ${renderAudioAutoScoreCard(s)}

      <!-- Official 1-5 Legend -->
      <div class="alert alert-info mb-4">
        <span>⚖️</span>
        <div>
          <strong>Thang điểm 1–5 chính thức VietinBank (Sổ tay Khung Năng lực, Trang 20):</strong>
          <strong>1</strong> Không thể hiện · <strong>2</strong> Chưa rõ · <strong>3</strong> Đạt chuẩn vị trí (có kết quả) · <strong>4</strong> Kết quả vượt trội cho đơn vị · <strong>5</strong> Vượt trội đơn vị, tiên phong, lan tỏa cho Ngân hàng.
        </div>
      </div>

      ${
        hasRedFlagAlert
          ? `<div class="alert alert-danger mb-4">
              <span>⚑</span>
              <div>
                <strong>CẢNH BÁO CỜ ĐỎ BẮT BUỘC:</strong> Năng lực <em>"Cân bằng rủi ro và phát triển"</em> đang ở mức ≤ 2 hoặc hồ sơ có gắn thẻ Cờ đỏ Văn hóa. Hệ thống sẽ tự động đánh dấu <strong>Cần Thảo luận Trọng yếu</strong> tại phiên Hiệu chỉnh Hội đồng.
              </div>
            </div>`
          : ''
      }

      ${window.VTB_DATA.leadershipCompetencies
        .map((c) => {
          const selectedScore = Number(state.blindDraftScores[c.code] || 0);
          const note = (s.starlNotes && s.starlNotes[c.code]) || {};
          const hasEvidence = ['s', 't', 'a', 'r', 'l'].some((k) => note[k] && note[k].trim().length > 5);
          const needsEvidenceWarn = selectedScore > 0 && (selectedScore <= 2 || selectedScore >= 4) && !hasEvidence;

          return `
            <div class="bars-card">
              <div class="comp-guide-head">
                <div class="flex items-center gap-2">
                  <span class="badge badge-solid-blue">NL ${c.order}/5</span>
                  <h3>${c.name}</h3>
                  ${c.isRiskCritical ? '<span class="badge badge-red">⚑ Trọng yếu Rủi ro</span>' : ''}
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-muted">Chuẩn kỳ vọng (${pos.shortTitle}): <strong>${pos.benchmark[c.code].toFixed(1)}</strong></span>
                  <span class="badge ${selectedScore >= pos.benchmark[c.code] ? 'badge-success' : selectedScore > 0 ? 'badge-warning' : 'badge-neutral'} tabular-nums">
                    Đang chọn: ${selectedScore || 'Chưa chấm'}/5
                  </span>
                </div>
              </div>
              <div class="card-body">
                <div class="bars-scale-grid">
                  ${[1, 2, 3, 4, 5]
                    .map((sc) => {
                      const desc = sc === 3 ? c.bars[3][s.targetPosition] : c.bars[sc];
                      const legend = window.VTB_DATA.barsLegend[sc - 1];
                      return `
                        <div class="bars-option score-${sc} ${selectedScore === sc ? 'selected' : ''}" data-pick-score="${c.code}" data-score-val="${sc}" role="button" tabindex="0">
                          <div class="bars-score-num">
                            <span>Điểm ${sc}</span>
                            ${sc === 3 ? `<span class="badge badge-blue" style="font-size:0.65rem;">Chuẩn ${s.targetPosition}</span>` : ''}
                          </div>
                          <div class="text-xs font-semibold text-blue">${legend.tag}</div>
                          <div class="bars-desc">${desc}</div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                <div class="mt-3">
                  <label class="form-label text-xs">Bằng chứng STAR-L tóm tắt cho năng lực "${c.name}" ${selectedScore <= 2 || selectedScore >= 4 ? '<span class="text-red">* (Bắt buộc với điểm 1–2 hoặc 4–5)</span>' : ''}</label>
                  <textarea class="form-control quick-evidence-input" data-ev-comp="${c.code}" rows="2" placeholder="Trích dẫn hành vi thực tế (Action) và kết quả đo lường (Result) quan sát được trong buổi phỏng vấn...">${escapeHtml(
                    note.a || note.r ? `Hành động: ${note.a || '—'} | Kết quả: ${note.r || '—'}` : ''
                  )}</textarea>
                  ${
                    needsEvidenceWarn
                      ? `<div class="text-xs text-red mt-1 font-semibold">⚠ Vui lòng nhập bằng chứng STAR-L cụ thể cho điểm ${selectedScore}/5 trước khi nộp.</div>`
                      : ''
                  }
                </div>
              </div>
            </div>
          `;
        })
        .join('')}

      <div class="card">
        <div class="card-body flex items-center justify-between" style="flex-wrap:wrap; gap:1rem;">
          <div>
            <div class="text-sm font-bold text-blue">Điểm trung bình 5 Năng lực Lãnh đạo (Dự kiến): <span class="tabular-nums" style="font-size:1.25rem;">${draftAvg} / 5.0</span></div>
            <div class="text-xs text-muted">Đã chấm ${scoredVals.length}/5 năng lực · Đánh giá độc lập theo nguyên tắc Blind Scoring</div>
          </div>
          <button class="btn btn-primary btn-lg" id="btn-submit-blind-scores">
            Xác nhận &amp; Nộp điểm Độc lập →
          </button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 6: CALIBRATION ROOM
     ========================================================================== */
  function renderCalibrationView() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];

    if (!s.assessors || s.assessors.length === 0) {
      return `
        <div class="card">
          <div class="card-body" style="text-align:center; padding:3rem 1rem;">
            <h2 class="mb-2">Chưa có bảng điểm Độc lập cho hồ sơ ${escapeHtml(s.candidateName)}</h2>
            <p class="text-sm text-muted mb-4">Phòng Hiệu chỉnh chỉ mở khi các thành viên Hội đồng hoàn tất Chấm điểm Độc lập (Blind Scoring).</p>
            <button class="btn btn-primary" data-nav="scoring">Đi tới Bảng Chấm điểm Độc lập</button>
          </div>
        </div>
      `;
    }

    // Prepare default consensus scores = average rounded to 0.5
    const consensus = {};
    const discrepancies = [];
    window.VTB_DATA.leadershipCompetencies.forEach((c) => {
      const vals = s.assessors.map((a) => Number(a.scores[c.code] || 0));
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      const diff = Number((max - min).toFixed(1));
      if (diff >= 1.0) discrepancies.push({ comp: c, min, max, diff });
      const avg = vals.reduce((x, y) => x + y, 0) / vals.length;
      consensus[c.code] = s.finalScores && s.finalScores[c.code] ? s.finalScores[c.code] : Math.round(avg * 2) / 2;
    });

    return `
      <div class="page-header">
        <div>
          <span class="badge badge-solid-blue mb-2">PHÒNG HIỆU CHỈNH HỘI ĐỒNG (CALIBRATION ROOM)</span>
          <h1>Thống nhất Điểm Hội đồng — ${escapeHtml(s.candidateName)}</h1>
          <p class="page-subtitle">
            ${s.assessors.length}/${s.assessors.length} thành viên Hội đồng đã nộp điểm độc lập cho vị trí <strong>${pos.shortTitle}</strong>.
          </p>
        </div>
        <button class="btn btn-secondary" data-nav="scoring">+ Bổ sung phiếu chấm giám khảo</button>
      </div>

      ${
        discrepancies.length > 0
          ? `<div class="alert alert-danger mb-4">
              <span>⚠️</span>
              <div>
                <strong>Phát hiện ${discrepancies.length} năng lực có độ lệch ≥ 1.0 điểm:</strong>
                ${discrepancies.map((d) => `<strong>${d.comp.name}</strong> (${d.max} vs ${d.min})`).join('; ')}.
                <div class="mt-1"><em>Gợi ý Chủ tịch Hội đồng:</em> Mời giám khảo chấm cao nhất và thấp nhất đối chiếu lại trích dẫn STAR-L nguyên văn với mô tả Điểm 3 chuẩn <strong>${pos.shortTitle}</strong> trước khi khóa điểm.</div>
              </div>
            </div>`
          : `<div class="alert alert-success mb-4">
              <span>✓</span>
              <div><strong>Độ đồng thuận Hội đồng cao!</strong> Toàn bộ 5 Năng lực Lãnh đạo có chênh lệch &lt; 1.0 điểm giữa các giám khảo.</div>
            </div>`
      }

      <div class="card mb-4">
        <div class="card-header">
          <h3>So sánh Điểm Độc lập &amp; Chốt Điểm Đồng thuận</h3>
        </div>
        <div class="table-wrap" style="border:none;">
          <table class="vtb-table">
            <thead>
              <tr>
                <th>Năng lực Lãnh đạo</th>
                <th style="text-align:center;">Chuẩn ${s.targetPosition}</th>
                ${s.assessors.map((a) => `<th style="text-align:center;">${escapeHtml(a.name)}</th>`).join('')}
                <th style="text-align:center;">Độ lệch</th>
                <th style="text-align:center;">Điểm Chốt Hội đồng</th>
              </tr>
            </thead>
            <tbody>
              ${window.VTB_DATA.leadershipCompetencies
                .map((c) => {
                  const vals = s.assessors.map((a) => Number(a.scores[c.code] || 0));
                  const diff = Number((Math.max(...vals) - Math.min(...vals)).toFixed(1));
                  const isHighDiff = diff >= 1.0;
                  return `
                    <tr style="${isHighDiff ? 'background:#fff5f7;' : ''}">
                      <td>
                        <div class="font-bold">${c.order}. ${c.name}</div>
                        <div class="text-xs text-muted">${c.isRiskCritical ? '⚑ Trọng yếu Rủi ro' : c.pillars.slice(0, 2).join(' · ')}</div>
                      </td>
                      <td style="text-align:center;" class="tabular-nums font-semibold">${pos.benchmark[c.code].toFixed(1)}</td>
                      ${vals.map((v) => `<td style="text-align:center;" class="tabular-nums font-bold">${v.toFixed(1)}</td>`).join('')}
                      <td style="text-align:center;">
                        <span class="badge ${isHighDiff ? 'badge-solid-red' : 'badge-success'} tabular-nums">Δ ${diff.toFixed(1)}</span>
                      </td>
                      <td style="text-align:center;">
                        <select class="form-control calib-final-select tabular-nums" data-calib-comp="${c.code}" style="width:92px; margin:0 auto; font-weight:700; text-align:center;">
                          ${[1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
                            .map((opt) => `<option value="${opt}" ${consensus[c.code] === opt ? 'selected' : ''}>${opt.toFixed(1)}</option>`)
                            .join('')}
                        </select>
                      </td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="card-body">
          <div class="form-group mb-4">
            <label class="form-label" for="calib-note">Biên bản &amp; Cơ sở Đồng thuận của Hội đồng</label>
            <textarea class="form-control" id="calib-note" rows="3" placeholder="Tóm tắt cơ sở bằng chứng STAR-L mà Hội đồng thống nhất chốt điểm cuối cùng...">${escapeHtml(s.calibrationNote || '')}</textarea>
          </div>
          <div class="flex justify-between items-center" style="flex-wrap:wrap; gap:1rem;">
            <div class="text-xs text-muted">Mọi quyết định khóa điểm được lưu vết kiểm toán (Audit Log).</div>
            <button class="btn btn-accent btn-lg" id="btn-lock-calibration">
              🔒 Khóa Điểm Đồng thuận &amp; Xuất Báo cáo Chính thức →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 7: FINAL REPORT — RADAR, GAP, 9-BOX & IDP 70-20-10
     ========================================================================== */
  function renderReportView() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];

    // Resolve scores (finalScores -> avg of assessors -> fallback demo scores)
    const scores = {};
    window.VTB_DATA.leadershipCompetencies.forEach((c) => {
      if (s.finalScores && s.finalScores[c.code]) {
        scores[c.code] = Number(s.finalScores[c.code]);
      } else if (s.assessors && s.assessors.length > 0) {
        const vals = s.assessors.map((a) => Number(a.scores[c.code] || 3));
        scores[c.code] = Number((vals.reduce((x, y) => x + y, 0) / vals.length).toFixed(1));
      } else {
        scores[c.code] = pos.benchmark[c.code];
      }
    });

    const evalRes = window.VTB_ENGINE.evaluateReadiness(s.targetPosition, scores, s.redFlags);
    const radarSvg = window.VTB_ENGINE.renderRadarSVG(scores, pos.benchmark, window.VTB_DATA.leadershipCompetencies);
    const nineBoxHtml = window.VTB_ENGINE.renderNineBoxHTML(s.kpiRating, evalRes.avg);

    // Pick competencies for IDP (all with gap < 0, or lowest 2)
    const idpTargets =
      evalRes.gaps.length > 0
        ? evalRes.gaps
        : [...evalRes.ranked].sort((a, b) => a.score - b.score).slice(0, 2);

    return `
      <div class="page-header no-print">
        <div>
          <span class="badge badge-solid-blue mb-2">BÁO CÁO ĐÁNH GIÁ CHÍNH THỨC &amp; KẾ HOẠCH IDP</span>
          <h1>Hồ sơ Năng lực Lãnh đạo — ${escapeHtml(s.candidateName)}</h1>
        </div>
        <div class="flex gap-2" style="flex-wrap:wrap;">
          <button class="btn btn-secondary" id="btn-open-emails">✉ Tạo Email Phản hồi</button>
          <button class="btn btn-primary" onclick="window.print()">🖨 Xuất Báo cáo PDF (Chuẩn VietinBank)</button>
        </div>
      </div>

      <!-- Branded Report Cover Header -->
      <div class="card mb-4">
        <span class="vtb-brand-ribbon"></span>
        <div class="card-body">
          <div class="flex justify-between items-center" style="flex-wrap:wrap; gap:1rem; padding-bottom:1rem; border-bottom:1px solid var(--border-light);">
            <div class="flex items-center gap-3">
              ${VTB_LOGO_SVG}
              <div>
                <div class="text-xs font-bold text-red">BÍ MẬT NỘI BỘ · KHỐI NHÂN SỰ VIETINBANK</div>
                <h2 style="margin-top:2px;">BÁO CÁO ĐÁNH GIÁ PHỎNG VẤN HÀNH VI (BEI – STAR-L)</h2>
              </div>
            </div>
            <span class="badge ${evalRes.badgeClass}" style="font-size:0.82rem; padding:0.45rem 0.9rem;">${evalRes.badgeText}</span>
          </div>

          <div class="config-grid mt-3" style="font-size:0.86rem;">
            <div><span class="text-muted">Ứng viên:</span> <strong>${escapeHtml(s.candidateName)}</strong> (${escapeHtml(s.id)})</div>
            <div><span class="text-muted">Vị trí đánh giá:</span> <strong>${pos.title}</strong></div>
            <div><span class="text-muted">Vị trí mục tiêu (+1 bậc):</span> <strong>${escapeHtml(s.assessmentPurpose)}</strong></div>
            <div><span class="text-muted">Đơn vị / Mảng:</span> <strong>${escapeHtml(s.businessUnit)}</strong></div>
            <div><span class="text-muted">Xếp loại KPI gần nhất:</span> <strong>${escapeHtml(s.kpiRating)}</strong></div>
            <div><span class="text-muted">Điểm TB 5 NL Lãnh đạo:</span> <strong class="text-blue tabular-nums" style="font-size:1.05rem;">${evalRes.avg.toFixed(2)} / 5.0</strong></div>
          </div>

          <div class="alert ${evalRes.alertClass} mt-4">
            <span>📌</span>
            <div>
              <strong>Kết luận &amp; Khuyến nghị Tự động:</strong> ${evalRes.summary}
              ${s.calibrationNote ? `<div class="mt-2 text-xs"><strong>Ghi chú Hội đồng:</strong> ${escapeHtml(s.calibrationNote)}</div>` : ''}
            </div>
          </div>
        </div>
      </div>

      <!-- Radar Chart + 9-Box Matrix -->
      <div class="report-grid">
        <div class="card">
          <div class="card-header">
            <h3>Biểu đồ Radar: Thực tế vs Chuẩn ${pos.shortTitle}</h3>
          </div>
          <div class="card-body">
            ${radarSvg}
            <div class="flex justify-between text-xs text-muted mt-3" style="max-width:340px; margin:0.75rem auto 0;">
              <span><span style="display:inline-block;width:12px;height:3px;background:#005993;vertical-align:middle;margin-right:4px;"></span>Chuẩn vị trí</span>
              <span><span style="display:inline-block;width:12px;height:10px;background:rgba(128,206,255,0.55);border:1px solid #005993;vertical-align:middle;margin-right:4px;"></span>Điểm ứng viên</span>
              <span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#D71249;vertical-align:middle;margin-right:4px;"></span>Dưới chuẩn</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Định vị Ma trận 9 ô (KPI ${escapeHtml(s.kpiRating)} × Năng lực ${evalRes.avg.toFixed(1)})</h3>
          </div>
          <div class="card-body">
            ${nineBoxHtml}
          </div>
        </div>
      </div>

      <!-- Gap Table -->
      <div class="card mb-4">
        <div class="card-header">
          <h3>Phân tích Khoảng trống 5 Năng lực Lãnh đạo (Gap Analysis)</h3>
        </div>
        <div class="table-wrap" style="border:none;">
          <table class="vtb-table">
            <thead>
              <tr>
                <th>Năng lực Lãnh đạo</th>
                <th style="text-align:center;">Chuẩn vị trí</th>
                <th style="text-align:center;">Điểm đánh giá</th>
                <th style="text-align:center;">Khoảng trống (Gap)</th>
                <th>Mức đáp ứng</th>
              </tr>
            </thead>
            <tbody>
              ${evalRes.ranked
                .map(
                  (r) => `
                <tr>
                  <td class="font-bold">${r.name}</td>
                  <td style="text-align:center;" class="tabular-nums">${r.benchmark.toFixed(1)}</td>
                  <td style="text-align:center;" class="tabular-nums font-bold">${r.score.toFixed(1)}</td>
                  <td style="text-align:center;" class="tabular-nums font-bold ${r.gap < 0 ? 'text-red' : 'text-blue'}">
                    ${r.gap >= 0 ? '+' : ''}${r.gap.toFixed(1)}
                  </td>
                  <td>
                    <span class="badge ${r.gap >= 0.5 ? 'badge-success' : r.gap >= 0 ? 'badge-blue' : 'badge-red'}">
                      ${r.gap >= 0.5 ? 'Vượt chuẩn' : r.gap >= 0 ? 'Đạt chuẩn' : 'Cần bồi đắp (IDP)'}
                    </span>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- IDP 70-20-10 -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3>Đề xuất Kế hoạch Phát triển Cá nhân (IDP 70–20–10 · Chuẩn VietinBank)</h3>
            <span class="text-xs text-muted"><em>"Khoảng trống năng lực không phải điểm yếu để bị bắt lỗi, mà là điểm xuất phát cho sự trưởng thành."</em></span>
          </div>
        </div>
        <div class="table-wrap" style="border:none;">
          <table class="vtb-table">
            <thead>
              <tr>
                <th>Năng lực ưu tiên rèn luyện</th>
                <th>Hoạt động cụ thể (70% Công việc · 20% Kèm cặp · 10% LMS Trường ĐT&amp;PTNNL)</th>
                <th>Đầu mối hỗ trợ</th>
                <th>Kết quả kỳ vọng</th>
                <th>Thời gian</th>
              </tr>
            </thead>
            <tbody>
              ${idpTargets
                .map((t) => {
                  const comp = window.VTB_DATA.leadershipCompetencies.find((x) => x.code === t.code);
                  return `
                    <tr>
                      <td>
                        <div class="font-bold text-blue">${comp.name}</div>
                        <div class="text-xs text-muted">Hiện tại: ${t.score.toFixed(1)} / Chuẩn: ${t.benchmark.toFixed(1)}</div>
                      </td>
                      <td>${comp.idp.activity}</td>
                      <td>${comp.idp.support}</td>
                      <td>${comp.idp.outcome}</td>
                      <td style="white-space:nowrap;"><strong>${comp.idp.duration}</strong></td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 8: COMPETENCY FRAMEWORK LIBRARY (10 COMPETENCIES × 40 BEHAVIORS)
     ========================================================================== */
  function renderLibraryView() {
    const lvl = state.libraryLevel;
    return `
      <div class="page-header">
        <div>
          <h1>Thư viện Khung Năng lực Cốt lõi &amp; Lãnh đạo VietinBank</h1>
          <p class="page-subtitle">Tra cứu đầy đủ <strong>10 Năng lực</strong> (5 Năng lực Lãnh đạo + 5 Năng lực Cốt lõi), 40 chỉ báo hành vi chuẩn và Danh mục Cờ đỏ Văn hóa Doanh nghiệp.</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-sm ${state.libraryTab === 'LEADERSHIP' ? 'btn-primary' : 'btn-ghost'}" data-lib-tab="LEADERSHIP">5 Năng lực Lãnh đạo</button>
          <button class="btn btn-sm ${state.libraryTab === 'CORE' ? 'btn-primary' : 'btn-ghost'}" data-lib-tab="CORE">5 Năng lực Cốt lõi</button>
          <button class="btn btn-sm ${state.libraryTab === 'REDFLAGS' ? 'btn-accent' : 'btn-ghost'}" data-lib-tab="REDFLAGS">⚑ Cờ đỏ Văn hóa</button>
        </div>
      </div>

      ${
        state.libraryTab === 'LEADERSHIP'
          ? `
          <div class="flex gap-2 mb-4">
            ${['NV', 'QL', 'LDCT']
              .map(
                (code) => `
              <button class="btn btn-sm ${lvl === code ? 'btn-secondary' : 'btn-ghost'}" data-lib-lvl="${code}">
                Cấp: ${window.VTB_DATA.positions[code].shortTitle}
              </button>
            `
              )
              .join('')}
          </div>
          ${window.VTB_DATA.leadershipCompetencies
            .map(
              (c) => `
            <div class="card mb-3">
              <div class="card-header">
                <div>
                  <span class="badge badge-solid-blue mr-2">${c.code}</span>
                  <strong style="color:var(--vtb-blue-dark); margin-left:0.4rem;">${c.name}</strong>
                </div>
                <span class="text-xs text-muted">${c.pillars.join(' · ')}</span>
              </div>
              <div class="card-body">
                <p class="text-sm text-secondary mb-3"><em>${c.definition}</em></p>
                <ol style="margin:0; padding-left:1.25rem; font-size:0.88rem; display:grid; gap:0.4rem;">
                  ${c.behaviors[lvl].map((b) => `<li>${b}</li>`).join('')}
                </ol>
              </div>
            </div>
          `
            )
            .join('')}
        `
          : state.libraryTab === 'CORE'
          ? `
          ${window.VTB_DATA.coreCompetencies
            .map(
              (c) => `
            <div class="card mb-3">
              <div class="card-header">
                <div><span class="badge badge-blue">${c.code}</span> <strong style="margin-left:0.4rem; color:var(--vtb-blue-dark);">${c.name}</strong></div>
                <span class="text-xs text-muted">${c.pillars.join(' · ')}</span>
              </div>
              <div class="card-body">
                <p class="text-sm text-secondary mb-3"><em>${c.definition}</em></p>
                <div class="report-grid" style="margin-bottom:0;">
                  <div>
                    <div class="text-xs font-bold text-blue mb-2">CẤP QUẢN LÝ (QL – Cấp III)</div>
                    <ol style="margin:0; padding-left:1.15rem; font-size:0.85rem; display:grid; gap:0.35rem;">
                      ${c.ql.map((b) => `<li>${b}</li>`).join('')}
                    </ol>
                  </div>
                  <div>
                    <div class="text-xs font-bold text-blue mb-2">CẤP LÃNH ĐẠO CẤP TRUNG (LĐCT – Cấp II)</div>
                    <ol style="margin:0; padding-left:1.15rem; font-size:0.85rem; display:grid; gap:0.35rem;">
                      ${c.ldct.map((b) => `<li>${b}</li>`).join('')}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        `
          : `
          <div class="card">
            <div class="card-header" style="background:var(--vtb-red-soft);">
              <h3 class="text-red">⚑ Danh mục Hành vi Không đúng Chuẩn mực (Cờ đỏ Văn hóa &amp; Đạo đức Nghề nghiệp)</h3>
            </div>
            <div class="card-body">
              <p class="text-sm text-muted mb-3">Trích xuất từ <em>Sổ tay Văn hóa Doanh nghiệp VietinBank (05/2024)</em> &amp; <em>Bộ chuẩn mực đạo đức nghề nghiệp cán bộ ngân hàng</em>:</p>
              ${window.VTB_DATA.culturalRedFlags
                .map(
                  (rf) => `
                <div class="alert alert-danger mb-3">
                  <span>⚑</span>
                  <div><strong>${rf.id} · ${rf.source}:</strong> ${rf.label}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
      }
    `;
  }

  /* ==========================================================================
     VIEW 9: CANDIDATE PORTAL & SELF-PRACTICE STAR-L SIMULATOR
     ========================================================================== */
  function renderCandidateView() {
    const lvl = state.candidatePracticeLevel;
    const comp =
      window.VTB_DATA.leadershipCompetencies.find((c) => c.code === state.candidatePracticeComp) ||
      window.VTB_DATA.leadershipCompetencies[0];
    const q = comp.questions[lvl];
    const txt = state.candidatePracticeText;
    const nudges = window.VTB_ENGINE.analyzeStarlNudges(txt, comp);

    return `
      <div class="card mb-4" style="background:var(--vtb-hero-gradient); color:#fff; border:none;">
        <div class="card-body" style="padding:2rem;">
          <span class="eyebrow-pill" style="margin-bottom:0.75rem;">CỔNG ỨNG VIÊN VIETINBANK</span>
          <h1 style="color:#fff; margin-bottom:0.5rem;">Chào mừng anh/chị đến với Hành trình Đánh giá Năng lực VietinBank</h1>
          <p style="color:rgba(255,255,255,0.88); max-width:780px; margin:0;">
            Tại VietinBank, con người là nguồn lực cốt lõi và mọi cơ hội phát triển đều được đánh giá <strong>công khai, minh bạch, công bằng</strong>.
            Buổi phỏng vấn hành vi 60 phút sắp tới là dịp để anh/chị chia sẻ những dấu ấn thực tế đáng tự hào nhất trong sự nghiệp.
          </p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Bí quyết 01</div>
          <h4 class="mt-1 mb-1 text-blue">Câu chuyện thật 12–24 tháng</h4>
          <p class="text-xs text-muted">Ưu tiên tình huống có áp lực và độ phức tạp cao nơi anh/chị trực tiếp dẫn dắt.</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bí quyết 02</div>
          <h4 class="mt-1 mb-1 text-blue">Nói rõ vai trò của "Tôi"</h4>
          <p class="text-xs text-muted">Tách bạch đóng góp cá nhân của anh/chị khỏi thành tích chung của "chúng tôi".</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bí quyết 03</div>
          <h4 class="mt-1 mb-1 text-blue">Chứng minh bằng số liệu (R)</h4>
          <p class="text-xs text-muted">Chuẩn bị con số cụ thể (ví dụ: giảm 30% thời gian giải ngân, giữ chân KH quay lại).</p>
        </div>
        <div class="kpi-card kpi-red">
          <div class="kpi-label">Bí quyết 04</div>
          <h4 class="mt-1 mb-1 text-blue">Bài học chuyển hóa (L)</h4>
          <p class="text-xs text-muted">Thẳng thắn về thách thức/sai sót và cách anh/chị hệ thống hóa thành cải tiến.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <div>
            <h3>Tự luyện Phỏng vấn Hành vi STAR-L cùng Trợ lý AI</h3>
            <span class="text-xs text-muted">Theo khuyến nghị Trang 22 Sổ tay Khung Năng lực: "Hãy tự phỏng vấn mình thường xuyên theo câu hỏi STAR"</span>
          </div>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            <select class="form-control" id="cand-lvl-select" style="width:auto; padding:0.4rem 0.7rem; font-size:0.84rem;">
              <option value="NV" ${lvl === 'NV' ? 'selected' : ''}>Vị trí: Nhân viên (Tiềm năng)</option>
              <option value="QL" ${lvl === 'QL' ? 'selected' : ''}>Vị trí: Quản lý (Cấp III)</option>
              <option value="LDCT" ${lvl === 'LDCT' ? 'selected' : ''}>Vị trí: Lãnh đạo cấp trung (Cấp II)</option>
            </select>
            <select class="form-control" id="cand-comp-select" style="width:auto; padding:0.4rem 0.7rem; font-size:0.84rem;">
              ${window.VTB_DATA.leadershipCompetencies
                .map((c) => `<option value="${c.code}" ${c.code === comp.code ? 'selected' : ''}>${c.order}. ${c.name}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        <div class="card-body">
          <div class="lead-question-box">"${q.lead}"</div>

          <div class="starl-grid">
            ${[
              { k: 's', lbl: 'S', ph: 'Tình huống (Situation): Bối cảnh diễn ra khi nào, ở đâu?' },
              { k: 't', lbl: 'T', ph: 'Nhiệm vụ (Task): Mục tiêu, trách nhiệm cụ thể của bạn là gì?' },
              { k: 'a', lbl: 'A', ph: 'Hành động (Action): Chính bạn đã phân tích, quyết định và làm gì?' },
              { k: 'r', lbl: 'R', ph: 'Kết quả (Result): Con số đo lường cụ thể mang lại là gì?' },
              { k: 'l', lbl: 'L', ph: 'Bài học (Learning): Bạn đúc rút và áp dụng cải tiến gì về sau?' }
            ]
              .map(
                (row) => `
              <div class="starl-row">
                <div class="starl-badge ${txt[row.k] && txt[row.k].trim() ? 'filled' : ''}">${row.lbl}</div>
                <textarea class="form-control cand-practice-input" data-ckey="${row.k}" rows="2" placeholder="${row.ph}">${escapeHtml(txt[row.k] || '')}</textarea>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="copilot-box mt-4">
            <div class="badge badge-solid-blue mb-2">PHẢN HỒI TỪ TRỢ LÝ LUYỆN TẬP STAR-L</div>
            ${nudges
              .map(
                (n) => `
              <div class="nudge-item ${n.type === 'red' ? 'nudge-red' : n.type === 'warn' ? 'nudge-warn' : ''}">
                <div class="font-bold mb-1">${n.title}</div>
                <div>${n.body}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     MODALS: 6 BIASES & 3 EMAIL TEMPLATES
     ========================================================================== */
  function openBiasesModal() {
    const html = window.VTB_DATA.sixBiases
      .map(
        (b, i) => `
      <div class="mb-3" style="padding-bottom:0.75rem; border-bottom:1px solid var(--border-light);">
        <div class="font-bold text-blue">${i + 1}. ${b.name}</div>
        <div class="text-sm text-secondary mt-1">${b.desc}</div>
      </div>
    `
      )
      .join('');
    openModal('6 Thiên kiến Cần Tránh khi Chấm điểm BARS', html, '<button class="btn btn-primary btn-sm" id="modal-ok-btn">Đã hiểu</button>');
    document.getElementById('modal-ok-btn').onclick = closeModal;
  }

  function openEmailTemplatesModal() {
    const s = getActiveSession();
    const pos = window.VTB_DATA.positions[s.targetPosition];

    const emails = [
      {
        title: '1. Thư mời Phỏng vấn gửi Ứng viên',
        subject: `[VietinBank] Thư mời tham dự Phỏng vấn Đánh giá Năng lực — Vị trí ${pos.shortTitle}`,
        body: `Kính gửi anh/chị ${s.candidateName},\n\nNgân hàng TMCP Công Thương Việt Nam (VietinBank) trân trọng mời anh/chị tham dự phiên Phỏng vấn Hành vi đánh giá năng lực cho vị trí ${pos.title} (${s.businessUnit}).\n\n- Thời gian: ${s.date} (Thời lượng: 60 phút)\n- Trọng tâm: 5 Năng lực Lãnh đạo theo mô hình STAR-L\n\nRất mong được đón tiếp và lắng nghe câu chuyện thực tế của anh/chị!\nTrân trọng,\nHội đồng Tuyển chọn & Đánh giá Năng lực — VietinBank`
      },
      {
        title: '2. Thư phân công & Gửi Kịch bản 60\' cho Hội đồng',
        subject: `[VietinBank BEI Studio] Phân công Hội đồng & Kịch bản 60' — Ứng viên ${s.candidateName}`,
        body: `Kính gửi anh/chị Thành viên Hội đồng,\n\nHệ thống đã hoàn tất thiết lập phiên phỏng vấn hành vi 60 phút đánh giá trọn bộ 5 Năng lực Lãnh đạo cho ứng viên ${s.candidateName} (${pos.shortTitle}).\n\nĐề nghị anh/chị xem trước kịch bản và hoàn tất Chấm điểm Độc lập (Blind Scoring) trong vòng 24 giờ sau phiên phỏng vấn để mở phiên Hiệu chỉnh Hội đồng.\n\nTrân trọng,\nHệ thống VietinBank BEI Studio`
      },
      {
        title: '3. Thư gửi Báo cáo Phản hồi & Gợi ý Kế hoạch IDP',
        subject: `[VietinBank] Báo cáo Kết quả Đánh giá Năng lực & Gợi ý Lộ trình Phát triển (IDP)`,
        body: `Thân gửi anh/chị ${s.candidateName},\n\nCảm ơn anh/chị đã tham dự chương trình ${s.assessmentPurpose}. Với tinh thần Công khai – Minh bạch – Phát triển con người, Khối Nhân sự trân trọng gửi tới anh/chị Báo cáo Hồ sơ 5 Năng lực Lãnh đạo và Gợi ý Kế hoạch Phát triển Cá nhân (IDP 70-20-10) gắn với hệ thống LMS Trường ĐT&PTNNL VietinBank.\n\nChúc anh/chị tiếp tục bứt phá cùng VietinBank!\nTrân trọng,\nPhòng Chính sách Nhân sự & Phát triển Tổ chức — VietinBank`
      }
    ];

    const bodyHtml = emails
      .map(
        (em, idx) => `
      <div class="card mb-3">
        <div class="card-header">
          <strong class="text-sm text-blue">${em.title}</strong>
          <button class="btn btn-secondary btn-sm" data-copy-email="${idx}">📋 Sao chép</button>
        </div>
        <div class="card-body" style="padding:0.85rem;">
          <div class="text-xs font-bold mb-2">Tiêu đề: ${escapeHtml(em.subject)}</div>
          <pre style="white-space:pre-wrap; font-family:inherit; font-size:0.8rem; color:var(--text-secondary); margin:0; background:var(--bg-subtle); padding:0.75rem; border-radius:8px;">${escapeHtml(em.body)}</pre>
        </div>
      </div>
    `
      )
      .join('');

    openModal('03 Mẫu Email Tự động Chuẩn Phong cách VietinBank', bodyHtml);
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.onclick = () => {
        const em = emails[Number(btn.dataset.copyEmail)];
        if (navigator.clipboard) {
          navigator.clipboard.writeText(`${em.subject}\n\n${em.body}`);
        }
        showToast('Đã sao chép nội dung email chuẩn VietinBank!', 'success');
      };
    });
  }

  /* ==========================================================================
     MAIN RENDER & EVENT BINDING
     ========================================================================== */
  function render() {
    const root = document.getElementById('app');
    if (!state.isLoggedIn) {
      root.innerHTML = renderLoginView();
      bindEvents();
      return;
    }

    let mainHtml = '';
    switch (state.activeView) {
      case 'dashboard': mainHtml = renderDashboardView(); break;
      case 'setup': mainHtml = renderSetupView(); break;
      case 'guide': mainHtml = renderGuideView(); break;
      case 'studio': mainHtml = renderStudioView(); break;
      case 'scoring': mainHtml = renderScoringView(); break;
      case 'calibration': mainHtml = renderCalibrationView(); break;
      case 'report': mainHtml = renderReportView(); break;
      case 'library': mainHtml = renderLibraryView(); break;
      case 'candidate': mainHtml = renderCandidateView(); break;
      default: mainHtml = renderDashboardView();
    }

    root.innerHTML = `
      ${renderHeader()}
      <main class="app-main">${mainHtml}</main>
      ${renderFooter()}
    `;
    bindEvents();
  }

  function bindEvents() {
    // Login buttons
    const ssoBtn = document.getElementById('btn-sso-login');
    if (ssoBtn) {
      ssoBtn.onclick = () => {
        state.isLoggedIn = true;
        state.userRole = 'PANEL';
        state.activeView = 'dashboard';
        saveState();
        showToast('Đăng nhập thành công qua VietinBank SSO (Hội đồng Đánh giá).', 'success');
        render();
      };
    }

    const candBtn = document.getElementById('btn-cand-login');
    if (candBtn) {
      candBtn.onclick = () => {
        state.isLoggedIn = true;
        state.userRole = 'CANDIDATE';
        state.activeView = 'candidate';
        saveState();
        showToast('Chào mừng anh/chị đến với Cổng Ứng viên VietinBank!', 'success');
        render();
      };
    }

    // Header navigation
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.onclick = () => navigate(el.dataset.nav);
    });

    const switchRoleBtn = document.getElementById('btn-switch-role');
    if (switchRoleBtn) {
      switchRoleBtn.onclick = () => {
        if (state.userRole === 'PANEL') {
          state.userRole = 'CANDIDATE';
          navigate('candidate');
        } else {
          state.userRole = 'PANEL';
          navigate('dashboard');
        }
      };
    }

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        stopTimer();
        state.isLoggedIn = false;
        saveState();
        render();
      };
    }

    // Dashboard filters & open session
    document.querySelectorAll('[data-dash-filter]').forEach((btn) => {
      btn.onclick = () => {
        state.dashboardFilter = btn.dataset.dashFilter;
        saveState();
        render();
      };
    });

    document.querySelectorAll('[data-open-session]').forEach((btn) => {
      btn.onclick = () => navigate(btn.dataset.openSession, btn.dataset.sid);
    });

    const emailBtn = document.getElementById('btn-open-emails');
    if (emailBtn) emailBtn.onclick = openEmailTemplatesModal;

    // Setup View: 2-way sync between 3 Position Cards, Current Role droplist, and +1 Target Role droplist
    document.querySelectorAll('[data-select-pos]').forEach((card) => {
      card.onclick = () => {
        const nextPos = card.dataset.selectPos;
        state.setupDraft.targetPosition = nextPos;
        const matchLadder = window.VTB_DATA.promotionLadder.find((r) => r.levelCode === nextPos);
        if (matchLadder) {
          state.setupDraft.currentRole = matchLadder.currentTitle;
          state.setupDraft.assessmentPurpose = matchLadder.label;
        }
        saveState();
        render();
      };
    });

    const roleSelect = document.getElementById('inp-cand-role');
    if (roleSelect) {
      roleSelect.onchange = () => {
        const chosenRole = roleSelect.value;
        state.setupDraft.currentRole = chosenRole;
        const matchLadder = window.VTB_DATA.promotionLadder.find((r) => r.currentTitle === chosenRole);
        if (matchLadder) {
          state.setupDraft.targetPosition = matchLadder.levelCode;
          state.setupDraft.assessmentPurpose = matchLadder.label;
        }
        saveState();
        render();
      };
    }

    const purposeSelect = document.getElementById('inp-purpose');
    if (purposeSelect) {
      purposeSelect.onchange = () => {
        const chosenTarget = purposeSelect.value;
        state.setupDraft.assessmentPurpose = chosenTarget;
        const matchLadder = window.VTB_DATA.promotionLadder.find((r) => r.label === chosenTarget);
        if (matchLadder) {
          state.setupDraft.currentRole = matchLadder.currentTitle;
          state.setupDraft.targetPosition = matchLadder.levelCode;
        }
        saveState();
        render();
      };
    }

    const bindSetupInput = (id, key) => {
      const el = document.getElementById(id);
      if (el) {
        el.oninput = el.onchange = () => {
          state.setupDraft[key] = el.value;
          saveState();
        };
      }
    };
    bindSetupInput('inp-cand-name', 'candidateName');
    bindSetupInput('inp-unit', 'businessUnit');
    bindSetupInput('inp-kpi', 'kpiRating');

    // Audio Upload & Auto-Scoring Events (active in both Studio & Scoring views)
    const audioFileInput = document.getElementById('inp-audio-file');
    if (audioFileInput) {
      audioFileInput.onchange = () => {
        const file = audioFileInput.files && audioFileInput.files[0];
        if (!file) return;
        const s = getActiveSession();
        if (audioRuntime.audioUrl) {
          try { URL.revokeObjectURL(audioRuntime.audioUrl); } catch (e) {}
        }
        audioRuntime.sessionId = s.id;
        audioRuntime.fileName = file.name;
        audioRuntime.fileSizeText = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
        audioRuntime.audioUrl = URL.createObjectURL(file);
        audioRuntime.transcript = window.VTB_DATA.sampleAudioTranscripts[s.targetPosition] || window.VTB_DATA.sampleAudioTranscripts.QL;
        audioRuntime.result = null;
        showToast(`Đã nạp file ghi âm "${file.name}". Nhấn "Phân tích Ghi âm & Chấm điểm Tự động" để chạy AI!`, 'info');
        render();
      };
    }

    const audioDemoBtn = document.getElementById('btn-audio-demo');
    if (audioDemoBtn) {
      audioDemoBtn.onclick = () => {
        const s = getActiveSession();
        audioRuntime.sessionId = s.id;
        audioRuntime.fileName = `GhiAm_PhongVan_${s.id}_${s.targetPosition}.mp3`;
        audioRuntime.fileSizeText = '18.40 MB · 58:20';
        audioRuntime.audioUrl = '';
        audioRuntime.transcript = window.VTB_DATA.sampleAudioTranscripts[s.targetPosition] || window.VTB_DATA.sampleAudioTranscripts.QL;
        audioRuntime.result = null;
        showToast('Đã nạp file ghi âm mẫu (58 phút 20 giây) kèm bản gỡ băng ASR! Nhấn nút Phân tích để tự động chấm điểm.', 'success');
        render();
      };
    }

    const transcriptTa = document.getElementById('inp-audio-transcript');
    if (transcriptTa) {
      transcriptTa.oninput = () => {
        audioRuntime.transcript = transcriptTa.value;
      };
    }

    const runAudioScoreBtn = document.getElementById('btn-run-audio-scoring');
    if (runAudioScoreBtn) {
      runAudioScoreBtn.onclick = () => {
        const s = getActiveSession();
        if (audioRuntime.sessionId !== s.id || !audioRuntime.transcript.trim()) {
          showToast('Vui lòng chọn tệp ghi âm (.mp3/.wav/.m4a) hoặc nhấn "Dùng Ghi âm Mẫu (Demo)" trước khi phân tích.', 'warning');
          return;
        }
        const res = window.VTB_ENGINE.autoScoreFromTranscript(audioRuntime.transcript, s.targetPosition);
        audioRuntime.result = res;

        // Populate STAR-L notes, draft BARS scores, and detected red flags
        s.starlNotes = res.starlNotes;
        state.blindDraftScores = { ...res.suggestedScores };
        if (res.detectedRedFlags.length > 0) {
          s.redFlags = Array.from(new Set([...(s.redFlags || []), ...res.detectedRedFlags]));
        }
        saveState();
        showToast(`Hoàn tất phân tích ghi âm! Đã tự động điền bằng chứng STAR-L & đề xuất điểm BARS 1–5 (TB: ${res.evalPreview.avg.toFixed(2)}/5.0).`, 'success');
        render();
      };
    }

    const createSession = (goStudio = false) => {
      const d = state.setupDraft;
      const candName = (d.candidateName || '').trim() || 'Ứng viên Mẫu VietinBank';
      const newId = `VTB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} · ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const seed = Number(state.nextVariantSeed || 0);
      state.nextVariantSeed = seed + 1;

      const newSession = {
        id: newId,
        candidateName: candName,
        currentRole: (d.currentRole || '').trim() || `Ứng viên vị trí ${window.VTB_DATA.positions[d.targetPosition].shortTitle}`,
        targetPosition: d.targetPosition,
        businessUnit: d.businessUnit,
        assessmentPurpose: d.assessmentPurpose,
        date: dateStr,
        kpiRating: d.kpiRating,
        status: 'IN_PROGRESS',
        variantSeed: seed,
        questionSheet: window.VTB_QBANK.generateSheet(d.targetPosition, seed),
        redFlags: [],
        starlNotes: {},
        assessors: [],
        finalScores: null,
        calibrationNote: ''
      };
      state.sessions.unshift(newSession);
      state.activeSessionId = newId;
      state.studioActiveComp = 'LD-01';
      state.blindDraftScores = {};
      state.setupDraft.candidateName = '';
      saveState();
      showToast(`Đã tạo Phiếu Phỏng vấn Thăng tiến Bộ đề ${newSession.questionSheet.variantCode} (${d.currentRole} → ${d.assessmentPurpose.split(' (')[0]} · 03 câu chọn/năng lực)!`, 'success');
      navigate(goStudio ? 'studio' : 'guide');
    };

    const createBtn = document.getElementById('btn-create-session');
    if (createBtn) createBtn.onclick = () => createSession(false);

    const previewGuideBtn = document.getElementById('btn-preview-guide');
    if (previewGuideBtn) {
      previewGuideBtn.onclick = () => {
        const s = getActiveSession();
        s.targetPosition = state.setupDraft.targetPosition;
        saveState();
        navigate('guide');
      };
    }

    // Guide quick position switcher
    document.querySelectorAll('[data-quick-pos]').forEach((btn) => {
      btn.onclick = () => {
        const s = getActiveSession();
        s.targetPosition = btn.dataset.quickPos;
        const seed = Number(state.nextVariantSeed || 0);
        state.nextVariantSeed = seed + 1;
        s.variantSeed = seed;
        s.questionSheet = window.VTB_QBANK.generateSheet(s.targetPosition, seed);
        saveState();
        showToast(`Đã chuyển kịch bản sang cấp ${window.VTB_DATA.positions[s.targetPosition].shortTitle} (Bộ đề ${s.questionSheet.variantCode}).`, 'info');
        render();
      };
    });

    // Multi-Version Sheet Rotation (Anti-Leak for multiple candidates)
    const rotateSheetBtn = document.getElementById('btn-rotate-sheet');
    if (rotateSheetBtn) {
      rotateSheetBtn.onclick = () => {
        const s = getActiveSession();
        const seed = Number(state.nextVariantSeed || 0);
        state.nextVariantSeed = seed + 1;
        s.variantSeed = seed;
        s.questionSheet = window.VTB_QBANK.generateSheet(s.targetPosition, seed);
        saveState();
        showToast(`Đã sinh Bộ đề mới ${s.questionSheet.variantCode} khác biệt về hình thức & tình huống (Chống lộ đề)!`, 'success');
        render();
      };
    }

    // Pick 1 of 3 Question Options per Competency -> automatically switches matched 4 probes!
    document.querySelectorAll('[data-pick-qopt]').forEach((el) => {
      el.onclick = () => {
        const s = getActiveSession();
        const compCode = el.dataset.pickQopt;
        const qId = el.dataset.qoptId;
        const sheet = ensureSessionSheet(s).questionSheet;
        sheet.selectedOptionByComp[compCode] = qId;
        saveState();
        render();
      };
    });

    // Generate extra contextual follow-up probe tailored to selected question + live STAR-L note
    document.querySelectorAll('[data-gen-extra-probe]').forEach((btn) => {
      btn.onclick = () => {
        const s = getActiveSession();
        const compCode = btn.dataset.genExtraProbe;
        const { sheet, selected, extraProbes } = getSelectedQuestion(s, compCode);
        const note = (s.starlNotes && s.starlNotes[compCode]) || {};
        const newProbe = window.VTB_QBANK.generateExtraProbe(compCode, s.targetPosition, selected, note, extraProbes.length);
        if (!sheet.extraProbesByComp) sheet.extraProbesByComp = {};
        if (!sheet.extraProbesByComp[compCode]) sheet.extraProbesByComp[compCode] = [];
        sheet.extraProbesByComp[compCode].push(newProbe);
        saveState();
        showToast(`Đã tạo thêm câu hỏi đào sâu phù hợp tình huống Câu ${selected.optionNo}!`, 'info');
        render();
      };
    });

    // Probe checkboxes (in both Guide & Studio)
    document.querySelectorAll('[data-toggle-probe]').forEach((el) => {
      el.onclick = () => {
        const key = el.dataset.toggleProbe;
        state.studioCheckedProbes[key] = !state.studioCheckedProbes[key];
        saveState();
        render();
      };
    });

    // Studio Controls
    const timerToggle = document.getElementById('studio-timer-toggle');
    if (timerToggle) timerToggle.onclick = toggleTimer;
    const timerReset = document.getElementById('studio-timer-reset');
    if (timerReset) timerReset.onclick = resetCompTimer;

    document.querySelectorAll('[data-studio-comp]').forEach((btn) => {
      btn.onclick = () => {
        state.studioActiveComp = btn.dataset.studioComp;
        resetCompTimer();
        saveState();
        render();
      };
    });

    document.querySelectorAll('.starl-input').forEach((ta) => {
      ta.oninput = () => {
        const s = getActiveSession();
        const code = state.studioActiveComp;
        if (!s.starlNotes) s.starlNotes = {};
        if (!s.starlNotes[code]) s.starlNotes[code] = { s: '', t: '', a: '', r: '', l: '' };
        s.starlNotes[code][ta.dataset.starlKey] = ta.value;
        saveState();

        // Live-update AI Co-pilot without full re-render so textarea keeps focus!
        const comp = window.VTB_DATA.leadershipCompetencies.find((c) => c.code === code);
        const nudges = window.VTB_ENGINE.analyzeStarlNudges(s.starlNotes[code], comp);
        const listEl = document.getElementById('copilot-nudges-list');
        if (listEl) {
          listEl.innerHTML = nudges
            .map(
              (n) => `
            <div class="nudge-item ${n.type === 'red' ? 'nudge-red' : n.type === 'warn' ? 'nudge-warn' : ''}">
              <div class="font-bold mb-1">${n.title}</div>
              <div>${n.body}</div>
            </div>
          `
            )
            .join('');
        }
      };
    });

    const demoFillBtn = document.getElementById('btn-demo-fill-starl');
    if (demoFillBtn) {
      demoFillBtn.onclick = () => {
        const s = getActiveSession();
        const code = state.studioActiveComp;
        if (!s.starlNotes) s.starlNotes = {};
        s.starlNotes[code] = {
          s: 'Quý II năm ngoái, phòng gặp áp lực tăng trưởng chỉ tiêu rất lớn.',
          t: 'Cần về đích 100% kế hoạch kinh doanh.',
          a: 'Chúng tôi đã họp cả phòng và tôi nghĩ thông thường nên đẩy mạnh gọi khách hàng.',
          r: 'Kết quả nhìn chung khá tốt, mọi người đều vui.',
          l: ''
        };
        saveState();
        showToast('Đã điền mẫu thử — Hãy quan sát Trợ lý AI Co-pilot cảnh báo "chúng tôi", lý thuyết và thiếu số liệu R!', 'warning');
        render();
      };
    }

    document.querySelectorAll('[data-bcheck]').forEach((btn) => {
      btn.onclick = () => {
        const k = btn.dataset.bcheck;
        const v = btn.dataset.bval;
        state.studioBehaviorChecks[k] = state.studioBehaviorChecks[k] === v ? '' : v;
        saveState();
        render();
      };
    });

    document.querySelectorAll('[data-toggle-rf]').forEach((cb) => {
      cb.onchange = () => {
        const s = getActiveSession();
        if (!s.redFlags) s.redFlags = [];
        const rfId = cb.dataset.toggleRf;
        if (cb.checked) {
          if (!s.redFlags.includes(rfId)) s.redFlags.push(rfId);
          showToast('Đã gắn Cảnh báo Cờ đỏ Văn hóa vào hồ sơ ứng viên!', 'danger');
        } else {
          s.redFlags = s.redFlags.filter((x) => x !== rfId);
        }
        saveState();
        render();
      };
    });

    // Blind Scoring Controls
    const biasesBtn = document.getElementById('btn-show-biases');
    if (biasesBtn) biasesBtn.onclick = openBiasesModal;

    document.querySelectorAll('[data-pick-score]').forEach((el) => {
      el.onclick = () => {
        state.blindDraftScores[el.dataset.pickScore] = Number(el.dataset.scoreVal);
        saveState();
        render();
      };
    });

    document.querySelectorAll('.quick-evidence-input').forEach((ta) => {
      ta.oninput = () => {
        const s = getActiveSession();
        const code = ta.dataset.evComp;
        if (!s.starlNotes) s.starlNotes = {};
        if (!s.starlNotes[code]) s.starlNotes[code] = { s: '', t: '', a: '', r: '', l: '' };
        s.starlNotes[code].a = ta.value;
        saveState();
      };
    });

    const submitBlindBtn = document.getElementById('btn-submit-blind-scores');
    if (submitBlindBtn) {
      submitBlindBtn.onclick = () => {
        const s = getActiveSession();
        const missing = window.VTB_DATA.leadershipCompetencies.filter((c) => !state.blindDraftScores[c.code]);
        if (missing.length > 0) {
          showToast(`Vui lòng chấm đủ điểm BARS 1–5 cho cả 5 Năng lực Lãnh đạo (còn thiếu: ${missing.map((m) => m.shortName).join(', ')}).`, 'warning');
          return;
        }
        // Check required evidence for extreme scores (1-2 or 4-5)
        const noEv = window.VTB_DATA.leadershipCompetencies.filter((c) => {
          const sc = state.blindDraftScores[c.code];
          const n = (s.starlNotes && s.starlNotes[c.code]) || {};
          const hasEv = ['s', 't', 'a', 'r', 'l'].some((k) => n[k] && n[k].trim().length > 5);
          return (sc <= 2 || sc >= 4) && !hasEv;
        });
        if (noEv.length > 0) {
          showToast(`Điểm 1–2 hoặc 4–5 bắt buộc có bằng chứng STAR-L (thiếu ở: ${noEv.map((x) => x.shortName).join(', ')}).`, 'danger');
          return;
        }

        const avg = (
          window.VTB_DATA.leadershipCompetencies.reduce((acc, c) => acc + Number(state.blindDraftScores[c.code]), 0) / 5
        ).toFixed(2);

        openModal(
          'Xác nhận nộp bảng điểm độc lập?',
          `<p>Sau khi nộp, bảng điểm của anh/chị sẽ được khóa và mở quyền tham gia <strong>Phòng Hiệu chỉnh cùng Hội đồng</strong>.</p>
           <div class="alert alert-info mt-3"><span>📊</span><div>Điểm trung bình 5 Năng lực Lãnh đạo anh/chị đang chấm là: <strong>${avg} / 5.0</strong></div></div>`,
          `<button class="btn btn-ghost btn-sm" id="m-cancel">Xem lại</button>
           <button class="btn btn-primary btn-sm" id="m-confirm-blind">Xác nhận Nộp điểm</button>`
        );
        document.getElementById('m-cancel').onclick = closeModal;
        document.getElementById('m-confirm-blind').onclick = () => {
          if (!s.assessors) s.assessors = [];
          s.assessors.push({
            name: `${state.userName} (Hội đồng)`,
            submitted: true,
            scores: { ...state.blindDraftScores },
            note: 'Đã chấm độc lập theo Bảng neo BARS 1–5.'
          });
          // If only 1 assessor so far, add a peer assessor so Calibration Room is immediately demonstrable
          if (s.assessors.length === 1) {
            const peerScores = {};
            window.VTB_DATA.leadershipCompetencies.forEach((c) => {
              const base = Number(state.blindDraftScores[c.code]);
              peerScores[c.code] = c.code === 'LD-02' ? Math.max(1, Math.min(5, base >= 4 ? base - 1 : base + 1)) : base;
            });
            s.assessors.push({
              name: 'Đại diện Phòng CSNS&PTTC',
              submitted: true,
              scores: peerScores,
              note: 'Chấm độc lập đối chứng theo Khung Năng lực 10/2025.'
            });
          }
          s.status = 'CALIBRATING';
          state.blindDraftScores = {};
          saveState();
          closeModal();
          showToast('Đã nộp điểm Độc lập! Mở Phòng Hiệu chỉnh Hội đồng.', 'success');
          navigate('calibration');
        };
      };
    }

    // Calibration Lock Button
    const lockCalibBtn = document.getElementById('btn-lock-calibration');
    if (lockCalibBtn) {
      lockCalibBtn.onclick = () => {
        const s = getActiveSession();
        const finalMap = {};
        document.querySelectorAll('.calib-final-select').forEach((sel) => {
          finalMap[sel.dataset.calibComp] = Number(sel.value);
        });
        const noteEl = document.getElementById('calib-note');
        const noteVal = noteEl ? noteEl.value.trim() : '';

        openModal(
          'Khóa kết quả đồng thuận & Phát hành Báo cáo?',
          `<p>Kết quả cuối cùng của ứng viên <strong>${escapeHtml(s.candidateName)}</strong> sẽ được lưu vết kiểm toán (Audit Log) và xuất thành <strong>Báo cáo Radar + Ma trận 9 ô + Kế hoạch IDP</strong>.</p>`,
          `<button class="btn btn-ghost btn-sm" id="mc-back">Quay lại hiệu chỉnh</button>
           <button class="btn btn-accent btn-sm" id="mc-lock">Khóa &amp; Xuất Báo cáo</button>`
        );
        document.getElementById('mc-back').onclick = closeModal;
        document.getElementById('mc-lock').onclick = () => {
          s.finalScores = finalMap;
          s.calibrationNote = noteVal || 'Hội đồng đã đối chiếu đầy đủ bằng chứng STAR-L và thống nhất điểm đồng thuận.';
          s.status = 'FINALIZED';
          saveState();
          closeModal();
          showToast('Đã khóa điểm đồng thuận & phát hành Báo cáo Năng lực chính thức!', 'success');
          navigate('report');
        };
      };
    }

    // Library tabs
    document.querySelectorAll('[data-lib-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.libraryTab = btn.dataset.libTab;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-lib-lvl]').forEach((btn) => {
      btn.onclick = () => {
        state.libraryLevel = btn.dataset.libLvl;
        saveState();
        render();
      };
    });

    // Candidate Portal Practice Controls
    const candLvl = document.getElementById('cand-lvl-select');
    if (candLvl) {
      candLvl.onchange = () => {
        state.candidatePracticeLevel = candLvl.value;
        saveState();
        render();
      };
    }
    const candComp = document.getElementById('cand-comp-select');
    if (candComp) {
      candComp.onchange = () => {
        state.candidatePracticeComp = candComp.value;
        saveState();
        render();
      };
    }
    document.querySelectorAll('.cand-practice-input').forEach((ta) => {
      ta.oninput = () => {
        state.candidatePracticeText[ta.dataset.ckey] = ta.value;
        saveState();
      };
      ta.onblur = () => render();
    });
  }

  // Boot app
  render();
})();
