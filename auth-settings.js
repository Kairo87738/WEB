/**
 * ==================== AUTH-SETTINGS.JS ====================
 * Modul Autentikasi Akun Google (Google Account Only), Manajemen Cookies,
 * Verifikasi reCAPTCHA v2 Interaktif, Duolingo-Style Streak ("Strike"),
 * dan Menu Pengaturan (Pengaturan Akun, Navigasi Home, Tema UI Gelap / Terang).
 */

(function () {
  'use strict';

  /* ==================== KONSTANTA COOKIE & STORAGE ==================== */
  const COOKIE_KEYS = {
    AUTH_USER: 'rn_google_user_v1',
    AUTH_TOKEN: 'rn_google_session_token',
    THEME: 'rn_ui_theme_v1',
    STREAK: 'rn_duolingo_streak_v1',
    REMEMBER: 'rn_cookie_consent_v1'
  };

  /* Daftar akun Google demo realistis untuk simulasi Google Identity Services */
  const DEMO_GOOGLE_ACCOUNTS = [
    {
      id: 'g-101',
      name: 'Nadia Putri Rahmawati',
      email: 'nadiaputri.utbk@gmail.com',
      avatar: 'NP',
      avatarColor: '#1B4332',
      targetPtn: 'Universitas Indonesia (UI)',
      targetMajor: 'Ilmu Komputer (S1)',
      targetScore: 745
    },
    {
      id: 'g-102',
      name: 'Bima Sakti Pratama',
      email: 'bimasakti.snbt@gmail.com',
      avatar: 'BS',
      avatarColor: '#2563EB',
      targetPtn: 'Institut Teknologi Bandung (ITB)',
      targetMajor: 'STEI - Komputasi (S1)',
      targetScore: 760
    },
    {
      id: 'g-103',
      name: 'Alya Zahra Kusuma',
      email: 'alyazahra.edu@gmail.com',
      avatar: 'AZ',
      avatarColor: '#D97706',
      targetPtn: 'Universitas Gadjah Mada (UGM)',
      targetMajor: 'Kedokteran (S1)',
      targetScore: 770
    }
  ];

  /* ==================== UTILITAS COOKIES BROWSER (+ FALLBACK LOCALSTORAGE) ==================== */
  /**
   * Menyimpan cookie di browser menggunakan document.cookie (dengan expires & path=/)
   * serta menyinkronkannya ke localStorage agar tetap berfungsi meskipun dibuka via file://.
   */
  function setCookie(name, value, days = 30) {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    const encoded = encodeURIComponent(serialized);
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = 'expires=' + date.toUTCString();
    try {
      document.cookie = `${name}=${encoded}; ${expires}; path=/; SameSite=Lax`;
    } catch (e) {
      // Fallback bila browser membatasi document.cookie pada file://
    }
    try {
      localStorage.setItem(`cookie_mirror_${name}`, serialized);
      localStorage.setItem(`cookie_exp_${name}`, date.toISOString());
    } catch (e) {
      console.warn('Tidak dapat menyinkronkan cookie ke localStorage:', e);
    }
  }

  /**
   * Membaca cookie dari document.cookie dengan fallback otomatis ke localStorage mirror.
   */
  function getCookie(name) {
    try {
      const nameEQ = name + '=';
      const ca = document.cookie ? document.cookie.split(';') : [];
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(nameEQ) === 0) {
          const raw = decodeURIComponent(c.substring(nameEQ.length, c.length));
          try {
            return JSON.parse(raw);
          } catch (_) {
            return raw;
          }
        }
      }
    } catch (e) {
      // Abaikan dan lanjut ke mirror
    }
    try {
      const mirror = localStorage.getItem(`cookie_mirror_${name}`);
      if (mirror !== null) {
        try {
          return JSON.parse(mirror);
        } catch (_) {
          return mirror;
        }
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  /**
   * Menghapus cookie dari document.cookie dan localStorage mirror.
   */
  function deleteCookie(name) {
    try {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } catch (e) {
      // Abaikan
    }
    try {
      localStorage.removeItem(`cookie_mirror_${name}`);
      localStorage.removeItem(`cookie_exp_${name}`);
    } catch (e) {
      // Abaikan
    }
  }

  /* ==================== STATE AUTH, RECAPTCHA, STREAK & TEMA ==================== */
  const authState = {
    user: null,
    sessionToken: null,
    rememberCookies: true,
    selectedGoogleAccountId: DEMO_GOOGLE_ACCOUNTS[0].id,
    useCustomGoogleInput: false,
    recaptchaStatus: 'idle', // 'idle' | 'verifying' | 'verified'
    recaptchaModalStatus: 'idle',
    theme: 'light', // 'light' | 'dark'
    streak: {
      count: 7,
      bestStreak: 14,
      todayCompleted: false,
      dailyMinutesDone: 10,
      dailyMinutesTarget: 15,
      freezeCount: 2,
      lastUpdatedDate: null,
      // Status Senin (0) s.d. Minggu (6)
      weekDays: [true, true, true, true, true, false, false]
    }
  };

  /* ==================== MANAJEMEN TEMA (UI GELAP / TERANG) ==================== */
  function loadThemeFromCookie() {
    const savedTheme = getCookie(COOKIE_KEYS.THEME);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      authState.theme = savedTheme;
    } else {
      authState.theme = 'light';
    }
    applyThemeToDOM(authState.theme);
  }

  function applyThemeToDOM(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    if (document.body) {
      document.body.classList.toggle('dark-mode', isDark);
    }
    updateThemeControlsUI();
  }

  function setTheme(theme) {
    authState.theme = theme === 'dark' ? 'dark' : 'light';
    setCookie(COOKIE_KEYS.THEME, authState.theme, 90);
    applyThemeToDOM(authState.theme);
    const label = authState.theme === 'dark' ? 'Mode Gelap (Dark UI)' : 'Mode Terang (Light UI)';
    if (typeof window.showToast === 'function') {
      window.showToast(`Tema diubah ke ${label} & disimpan di Cookies.`);
    }
  }

  function toggleTheme() {
    setTheme(authState.theme === 'dark' ? 'light' : 'dark');
  }

  function updateThemeControlsUI() {
    const isDark = authState.theme === 'dark';

    const switchBtn = document.getElementById('settings-theme-toggle-btn');
    if (switchBtn) {
      switchBtn.setAttribute('aria-checked', isDark ? 'true' : 'false');
    }

    const knob = document.getElementById('settings-theme-knob');
    if (knob) {
      knob.style.transform = isDark ? 'translateX(1.35rem)' : 'translateX(0)';
    }

    const lightCard = document.getElementById('theme-option-light');
    const darkCard = document.getElementById('theme-option-dark');
    if (lightCard && darkCard) {
      if (isDark) {
        darkCard.classList.add('ring-2', 'ring-emerald-500', 'border-emerald-500');
        lightCard.classList.remove('ring-2', 'ring-emerald-600', 'border-emerald-600');
      } else {
        lightCard.classList.add('ring-2', 'ring-emerald-600', 'border-emerald-600');
        darkCard.classList.remove('ring-2', 'ring-emerald-500', 'border-emerald-500');
      }
    }

    const statusBadge = document.getElementById('theme-current-label');
    if (statusBadge) {
      statusBadge.textContent = isDark ? 'Gelap (Dark Forest)' : 'Terang (Eco-Green)';
    }
  }

  /* ==================== DUOLINGO-STYLE STREAK ("STRIKE") ==================== */
  function loadStreakFromCookie() {
    const saved = getCookie(COOKIE_KEYS.STREAK);
    if (saved && typeof saved === 'object' && typeof saved.count === 'number') {
      authState.streak = Object.assign({}, authState.streak, saved);
    }
    renderStreakUI();
  }

  function saveStreakToCookie() {
    setCookie(COOKIE_KEYS.STREAK, authState.streak, 60);
  }

  function getTodayIndonesianDayIndex() {
    // 0 = Senin, ..., 6 = Minggu
    const jsDay = new Date().getDay(); // 0 Minggu .. 6 Sabtu
    return jsDay === 0 ? 6 : jsDay - 1;
  }

  function incrementDailyStreak(sourceLabel = 'Latihan Harian') {
    const todayIdx = getTodayIndonesianDayIndex();
    if (!authState.streak.todayCompleted) {
      authState.streak.count += 1;
      if (authState.streak.count > authState.streak.bestStreak) {
        authState.streak.bestStreak = authState.streak.count;
      }
      authState.streak.todayCompleted = true;
      authState.streak.dailyMinutesDone = authState.streak.dailyMinutesTarget;
      if (Array.isArray(authState.streak.weekDays)) {
        authState.streak.weekDays[todayIdx] = true;
      }
      authState.streak.lastUpdatedDate = new Date().toISOString().slice(0, 10);
      saveStreakToCookie();
      renderStreakUI();
      if (typeof window.showToast === 'function') {
        window.showToast(`🔥 Strike bertambah! ${authState.streak.count} Hari beruntun (${sourceLabel}).`);
      }
    } else {
      authState.streak.dailyMinutesDone = Math.min(
        30,
        (authState.streak.dailyMinutesDone || 15) + 5
      );
      saveStreakToCookie();
      renderStreakUI();
      if (typeof window.showToast === 'function') {
        window.showToast(`🔥 Target harian sudah tuntas! Strike ${authState.streak.count} Hari terjaga.`);
      }
    }
  }

  function renderStreakUI() {
    const count = authState.streak.count;
    const isTodayDone = authState.streak.todayCompleted;

    // Update semua counter di header & dashboard
    ['streak-count', 'dash-streak-count', 'popover-streak-count'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = count;
    });

    const badgeBtn = document.getElementById('streak-badge-btn');
    if (badgeBtn) {
      badgeBtn.classList.toggle('streak-active', isTodayDone);
    }

    const statusText = document.getElementById('popover-streak-status');
    if (statusText) {
      statusText.textContent = isTodayDone
        ? 'Target belajar hari ini sudah selesai! Api strike menyala penuh.'
        : 'Selesaikan 1 sesi baca atau kuis hari ini untuk menyalakan strike!';
    }

    // Render kalender mingguan Sen - Min di Popover
    const weekContainer = document.getElementById('streak-week-calendar');
    if (weekContainer) {
      const dayLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
      const todayIdx = getTodayIndonesianDayIndex();
      weekContainer.innerHTML = dayLabels
        .map((label, idx) => {
          const isDone =
            (Array.isArray(authState.streak.weekDays) && authState.streak.weekDays[idx]) ||
            (idx === todayIdx && isTodayDone);
          let circleClass = 'future';
          let innerIcon = label[0];
          if (isDone) {
            circleClass = 'done';
            innerIcon = '🔥';
          } else if (idx === todayIdx) {
            circleClass = 'today-pending';
            innerIcon = '•';
          }
          return `
            <div class="flex flex-col items-center gap-1">
              <span class="text-[11px] font-semibold text-muted">${label}</span>
              <div class="streak-day-circle ${circleClass}" title="${label}: ${isDone ? 'Strike Menyala' : 'Belum Selesai'}">
                <span>${innerIcon}</span>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Progress bar harian di popover
    const minsDone = authState.streak.dailyMinutesDone || (isTodayDone ? 15 : 10);
    const minsTarget = authState.streak.dailyMinutesTarget || 15;
    const pct = Math.min(100, Math.round((minsDone / minsTarget) * 100));

    const barEl = document.getElementById('streak-daily-bar');
    if (barEl) barEl.style.width = `${pct}%`;

    const labelEl = document.getElementById('streak-daily-label');
    if (labelEl) labelEl.textContent = `${minsDone}/${minsTarget} mnt (${pct}%)`;

    const actionBtn = document.getElementById('streak-claim-btn');
    if (actionBtn) {
      if (isTodayDone) {
        actionBtn.textContent = '🔥 Strike Hari Ini Sudah Menyala (+5 mnt)';
        actionBtn.className =
          'w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-700 border border-amber-400/50 hover:bg-amber-500/25 transition-colors';
      } else {
        actionBtn.textContent = '🔥 Nyalakan Strike Hari Ini (+1 Hari)';
        actionBtn.className =
          'w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm hover:from-amber-600 hover:to-orange-700 transition-all';
      }
    }
  }

  function toggleStreakPopover(forceState) {
    const popover = document.getElementById('streak-popover');
    if (!popover) return;
    const willOpen =
      typeof forceState === 'boolean' ? forceState : popover.classList.contains('hidden');
    if (willOpen) {
      renderStreakUI();
      popover.classList.remove('hidden');
      // Tutup settings drawer jika sedang terbuka
      toggleSettingsDrawer(false);
    } else {
      popover.classList.add('hidden');
    }
  }

  /* ==================== VERIFIKASI RECAPTCHA V2 INTERAKTIF ==================== */
  function triggerRecaptchaVerify(context = 'page') {
    const isModal = context === 'modal';
    const currentStatus = isModal ? authState.recaptchaModalStatus : authState.recaptchaStatus;

    if (currentStatus === 'verifying') return;

    // Jika sudah verified dan diklik lagi, reset ke idle
    if (currentStatus === 'verified') {
      if (isModal) {
        authState.recaptchaModalStatus = 'idle';
      } else {
        authState.recaptchaStatus = 'idle';
      }
      renderRecaptchaUI();
      return;
    }

    if (isModal) {
      authState.recaptchaModalStatus = 'verifying';
    } else {
      authState.recaptchaStatus = 'verifying';
    }
    renderRecaptchaUI();

    setTimeout(() => {
      if (isModal) {
        authState.recaptchaModalStatus = 'verified';
      } else {
        authState.recaptchaStatus = 'verified';
      }
      renderRecaptchaUI();
      const errEl = document.getElementById(isModal ? 'modal-login-error' : 'login-error-msg');
      if (errEl) errEl.classList.add('hidden');
    }, 550);
  }

  function renderRecaptchaUI() {
    [
      {
        status: authState.recaptchaStatus,
        boxId: 'recaptcha-box',
        checkId: 'recaptcha-checkbox',
        labelId: 'recaptcha-status-text',
        btnId: 'google-login-submit-btn'
      },
      {
        status: authState.recaptchaModalStatus,
        boxId: 'modal-recaptcha-box',
        checkId: 'modal-recaptcha-checkbox',
        labelId: 'modal-recaptcha-status-text',
        btnId: 'modal-google-login-submit-btn'
      }
    ].forEach(cfg => {
      const box = document.getElementById(cfg.boxId);
      const check = document.getElementById(cfg.checkId);
      const label = document.getElementById(cfg.labelId);
      const submitBtn = document.getElementById(cfg.btnId);

      if (box) {
        box.classList.toggle('verified', cfg.status === 'verified');
      }
      if (check) {
        check.className = 'recaptcha-checkbox-box';
        if (cfg.status === 'verifying') {
          check.classList.add('checking');
          check.innerHTML = '<span class="recaptcha-spinner"></span>';
        } else if (cfg.status === 'verified') {
          check.classList.add('checked');
          check.innerHTML = `
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          `;
        } else {
          check.innerHTML = '';
        }
      }
      if (label) {
        if (cfg.status === 'verifying') {
          label.textContent = 'Memverifikasi keamanan reCAPTCHA...';
        } else if (cfg.status === 'verified') {
          label.textContent = 'Terverifikasi — Anda bukan robot';
        } else {
          label.textContent = 'Saya bukan robot';
        }
      }
      if (submitBtn) {
        submitBtn.disabled = false;
      }
    });
  }

  /* ==================== HALAMAN LOGIN GOOGLE ACCOUNT ONLY & COOKIES ==================== */
  function loadAuthSessionFromCookie() {
    const savedUser = getCookie(COOKIE_KEYS.AUTH_USER);
    const savedToken = getCookie(COOKIE_KEYS.AUTH_TOKEN);
    if (savedUser && typeof savedUser === 'object' && savedUser.email) {
      authState.user = savedUser;
      authState.sessionToken = savedToken || 'gis_token_' + Date.now();
    }
    renderAuthUI();
  }

  function selectDemoGoogleAccount(accountId) {
    authState.selectedGoogleAccountId = accountId;
    authState.useCustomGoogleInput = accountId === 'custom';
    renderGoogleAccountPicker();
  }

  function renderGoogleAccountPicker() {
    ['google-account-list', 'modal-google-account-list'].forEach(containerId => {
      const container = document.getElementById(containerId);
      if (!container) return;

      const cardsHtml = DEMO_GOOGLE_ACCOUNTS.map(acc => {
        const isSelected = !authState.useCustomGoogleInput && authState.selectedGoogleAccountId === acc.id;
        return `
          <button
            type="button"
            onclick="window.selectDemoGoogleAccount('${acc.id}')"
            class="w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
              isSelected
                ? 'border-[#3A6B48] bg-[#EEF3EB] ring-2 ring-[#3A6B48]/25'
                : 'border-borderWarm bg-white hover:border-stone-300'
            }"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div
                class="w-9 h-9 rounded-full text-white font-bold text-xs flex items-center justify-center shrink-0"
                style="background-color: ${acc.avatarColor}"
              >
                ${acc.avatar}
              </div>
              <div class="min-w-0">
                <p class="text-xs sm:text-sm font-bold text-ink truncate">${acc.name}</p>
                <p class="text-[11px] text-muted truncate">${acc.email}</p>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-700/10 text-emerald-800">
                Google
              </span>
              <span class="w-4 h-4 rounded-full border flex items-center justify-center ${
                isSelected ? 'border-[#3A6B48] bg-[#3A6B48] text-white' : 'border-stone-300'
              }">
                ${isSelected ? '✓' : ''}
              </span>
            </div>
          </button>
        `;
      }).join('');

      const customSelected = authState.useCustomGoogleInput;
      const customButtonHtml = `
        <button
          type="button"
          onclick="window.selectDemoGoogleAccount('custom')"
          class="w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
            customSelected
              ? 'border-[#3A6B48] bg-[#EEF3EB] text-[#1B4332]'
              : 'border-dashed border-stone-300 text-muted hover:text-ink'
          }"
        >
          <span>+ Gunakan Akun Google (@gmail.com) Lainnya</span>
          <span>${customSelected ? 'Dipilih' : 'Pilih'}</span>
        </button>
      `;

      container.innerHTML = cardsHtml + customButtonHtml;
    });

    ['custom-google-fields', 'modal-custom-google-fields'].forEach(boxId => {
      const box = document.getElementById(boxId);
      if (box) {
        box.classList.toggle('hidden', !authState.useCustomGoogleInput);
      }
    });
  }

  function handleGoogleLogin(context = 'page') {
    const isModal = context === 'modal';
    const recaptchaState = isModal ? authState.recaptchaModalStatus : authState.recaptchaStatus;
    const errorEl = document.getElementById(isModal ? 'modal-login-error' : 'login-error-msg');

    // 1. Validasi reCAPTCHA wajib dicentang terlebih dahulu
    if (recaptchaState !== 'verified') {
      if (errorEl) {
        errorEl.textContent =
          '⚠️ Harap centang dan selesaikan verifikasi reCAPTCHA ("Saya bukan robot") terlebih dahulu.';
        errorEl.classList.remove('hidden');
      }
      if (typeof window.showToast === 'function') {
        window.showToast('Selesaikan verifikasi reCAPTCHA terlebih dahulu.');
      }
      return;
    }

    // 2. Ambil profil akun Google (HANYA mengizinkan @gmail.com / Google Account)
    let chosenProfile = null;
    if (authState.useCustomGoogleInput) {
      const nameInput = document.getElementById(
        isModal ? 'modal-custom-google-name' : 'custom-google-name'
      );
      const emailInput = document.getElementById(
        isModal ? 'modal-custom-google-email' : 'custom-google-email'
      );
      const ptnInput = document.getElementById(
        isModal ? 'modal-custom-google-ptn' : 'custom-google-ptn'
      );

      const rawName = (nameInput ? nameInput.value : '').trim() || 'Peserta SNBT Ruang Nalar';
      const rawEmail = (emailInput ? emailInput.value : '').trim().toLowerCase();
      const rawPtn = (ptnInput ? ptnInput.value : '').trim() || 'Universitas Indonesia (UI)';

      if (!rawEmail || (!rawEmail.endsWith('@gmail.com') && !rawEmail.endsWith('@googlemail.com'))) {
        if (errorEl) {
          errorEl.textContent =
            '⚠️ Halaman ini hanya menerima masuk dengan Akun Google resmi (wajib menggunakan alamat @gmail.com).';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      const initials = rawName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('') || 'G';

      chosenProfile = {
        id: 'g-custom-' + Date.now(),
        name: rawName,
        email: rawEmail,
        avatar: initials,
        avatarColor: '#1B4332',
        targetPtn: rawPtn,
        targetMajor: 'Pilihan Utama SNBT',
        targetScore: 750,
        provider: 'Google OAuth 2.0'
      };
    } else {
      const found =
        DEMO_GOOGLE_ACCOUNTS.find(a => a.id === authState.selectedGoogleAccountId) ||
        DEMO_GOOGLE_ACCOUNTS[0];
      chosenProfile = Object.assign({}, found, { provider: 'Google OAuth 2.0' });
    }

    // 3. Cek opsi Simpan Cookies ("Ingat saya dengan Cookies")
    const rememberCheckbox = document.getElementById(
      isModal ? 'modal-remember-cookie-check' : 'remember-cookie-check'
    );
    const rememberDays = !rememberCheckbox || rememberCheckbox.checked ? 30 : 1;
    authState.rememberCookies = !rememberCheckbox || rememberCheckbox.checked;

    const token = 'gis_oauth2_' + Math.random().toString(36).substring(2, 12) + '_' + Date.now();
    chosenProfile.loginTime = new Date().toLocaleString('id-ID');
    chosenProfile.cookieDays = rememberDays;

    authState.user = chosenProfile;
    authState.sessionToken = token;

    setCookie(COOKIE_KEYS.AUTH_USER, chosenProfile, rememberDays);
    setCookie(COOKIE_KEYS.AUTH_TOKEN, token, rememberDays);
    setCookie(COOKIE_KEYS.REMEMBER, authState.rememberCookies ? 'active' : 'session', rememberDays);

    if (errorEl) errorEl.classList.add('hidden');
    closeLoginModal();
    renderAuthUI();

    if (typeof window.showToast === 'function') {
      window.showToast(`Berhasil masuk dengan Akun Google: ${chosenProfile.email} (Tersimpan di Cookies)`);
    }

    // Arahkan ke Dashboard AI Masuk PTN setelah login berhasil
    if (typeof window.switchView === 'function') {
      window.switchView('dashboard');
    }
  }

  function handleGoogleLogout() {
    const prevEmail = authState.user ? authState.user.email : '';
    authState.user = null;
    authState.sessionToken = null;
    authState.recaptchaStatus = 'idle';
    authState.recaptchaModalStatus = 'idle';

    deleteCookie(COOKIE_KEYS.AUTH_USER);
    deleteCookie(COOKIE_KEYS.AUTH_TOKEN);

    renderRecaptchaUI();
    renderAuthUI();
    toggleSettingsDrawer(false);

    if (typeof window.showToast === 'function') {
      window.showToast(
        prevEmail
          ? `Sesi Google (${prevEmail}) & Cookies login telah dihapus.`
          : 'Anda telah keluar dari Akun Google.'
      );
    }
  }

  function saveAccountSettingsFromForm(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (!authState.user) {
      if (typeof window.showToast === 'function') {
        window.showToast('Silakan masuk dengan Akun Google terlebih dahulu.');
      }
      return;
    }

    const nameEl = document.getElementById('settings-input-name');
    const emailEl = document.getElementById('settings-input-email');
    const ptnEl = document.getElementById('settings-input-ptn');
    const majorEl = document.getElementById('settings-input-major');

    const newName = (nameEl ? nameEl.value : '').trim() || authState.user.name;
    const newEmail = (emailEl ? emailEl.value : '').trim().toLowerCase() || authState.user.email;

    if (!newEmail.endsWith('@gmail.com') && !newEmail.endsWith('@googlemail.com')) {
      if (typeof window.showToast === 'function') {
        window.showToast('Email akun wajib menggunakan domain Google (@gmail.com).');
      }
      return;
    }

    authState.user.name = newName;
    authState.user.email = newEmail;
    authState.user.targetPtn = (ptnEl ? ptnEl.value : '').trim() || authState.user.targetPtn;
    authState.user.targetMajor = (majorEl ? majorEl.value : '').trim() || authState.user.targetMajor;
    authState.user.avatar = newName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('') || 'G';

    setCookie(COOKIE_KEYS.AUTH_USER, authState.user, 30);
    renderAuthUI();

    if (typeof window.showToast === 'function') {
      window.showToast('Pengaturan Akun Google & Target PTN berhasil diperbarui di Cookies.');
    }
  }

  function renderAuthUI() {
    const user = authState.user;

    // 1. Tombol CTA Auth di Navbar Atas
    const navAuthBtn = document.getElementById('nav-auth-btn');
    if (navAuthBtn) {
      if (user) {
        navAuthBtn.innerHTML = `
          <span class="w-5 h-5 rounded-full bg-white/20 text-white text-[10px] font-bold flex items-center justify-center">
            ${user.avatar || 'G'}
          </span>
          <span class="truncate max-w-[110px]">${user.name.split(' ')[0]}</span>
        `;
        navAuthBtn.title = `Login sebagai ${user.email} (Klik untuk Dashboard)`;
      } else {
        navAuthBtn.innerHTML = `
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
          </svg>
          <span>Masuk Google</span>
        `;
        navAuthBtn.title = 'Masuk dengan Akun Google';
      }
    }

    // 2. Banner Status Cookie & Profil di Dashboard / Halaman Login
    const dashUserGreeting = document.getElementById('dash-user-greeting');
    if (dashUserGreeting) {
      dashUserGreeting.textContent = user
        ? `Halo, ${user.name}!`
        : 'Halo, Calon Mahasiswa PTN!';
    }

    const dashTargetPtn = document.getElementById('dash-target-ptn-label');
    if (dashTargetPtn) {
      dashTargetPtn.textContent = user
        ? `${user.targetPtn} — ${user.targetMajor}`
        : 'Universitas Indonesia (UI) — Ilmu Komputer';
    }

    const cookieStatusBadge = document.getElementById('cookie-session-badge');
    if (cookieStatusBadge) {
      if (user) {
        cookieStatusBadge.innerHTML = `🍪 Cookie Aktif: <strong>${user.email}</strong> (Auto-Login 30 Hari)`;
        cookieStatusBadge.className =
          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-600/15 text-emerald-800 border border-emerald-500/30';
      } else {
        cookieStatusBadge.innerHTML = '🍪 Cookies Siap — Masuk dengan Google agar sesi tersimpan otomatis';
        cookieStatusBadge.className =
          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-stone-100 text-muted border border-borderWarm';
      }
    }

    // 3. Panel Pengaturan Akun di dalam Settings Drawer
    const loggedInBox = document.getElementById('settings-account-logged-in');
    const loggedOutBox = document.getElementById('settings-account-logged-out');
    if (loggedInBox && loggedOutBox) {
      if (user) {
        loggedInBox.classList.remove('hidden');
        loggedOutBox.classList.add('hidden');

        const avatarEl = document.getElementById('settings-user-avatar');
        const nameLabel = document.getElementById('settings-user-name');
        const emailLabel = document.getElementById('settings-user-email');
        const cookieTokenLabel = document.getElementById('settings-cookie-token');

        if (avatarEl) avatarEl.textContent = user.avatar || 'G';
        if (nameLabel) nameLabel.textContent = user.name;
        if (emailLabel) emailLabel.textContent = user.email;
        if (cookieTokenLabel) {
          cookieTokenLabel.textContent = `${COOKIE_KEYS.AUTH_TOKEN}=${(authState.sessionToken || '').slice(0, 18)}...`;
        }

        const nameInput = document.getElementById('settings-input-name');
        const emailInput = document.getElementById('settings-input-email');
        const ptnInput = document.getElementById('settings-input-ptn');
        const majorInput = document.getElementById('settings-input-major');

        if (nameInput) nameInput.value = user.name || '';
        if (emailInput) emailInput.value = user.email || '';
        if (ptnInput) ptnInput.value = user.targetPtn || '';
        if (majorInput) majorInput.value = user.targetMajor || '';
      } else {
        loggedInBox.classList.add('hidden');
        loggedOutBox.classList.remove('hidden');
      }
    }
  }

  /* ==================== MODAL LOGIN & DRAWER PENGATURAN ==================== */
  function openLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      renderGoogleAccountPicker();
      renderRecaptchaUI();
      modal.classList.remove('hidden');
    } else if (typeof window.switchView === 'function') {
      window.switchView('login');
    }
  }

  function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  function toggleSettingsDrawer(forceState) {
    const drawer = document.getElementById('settings-drawer');
    if (!drawer) return;
    const willOpen =
      typeof forceState === 'boolean' ? forceState : drawer.classList.contains('hidden');
    if (willOpen) {
      renderAuthUI();
      updateThemeControlsUI();
      drawer.classList.remove('hidden');
      // Tutup streak popover bila terbuka
      const popover = document.getElementById('streak-popover');
      if (popover) popover.classList.add('hidden');
    } else {
      drawer.classList.add('hidden');
    }
  }

  function navigateFromSettings(targetView) {
    toggleSettingsDrawer(false);
    if (typeof window.switchView === 'function') {
      window.switchView(targetView);
    }
  }

  /* ==================== MCP APPS (SEP-1865 / EXT-APPS) BRIDGE ==================== */
  /**
   * Mendukung protokol MCP Apps (ui/initialize, ui/notifications/initialized,
   * ui/notifications/host-context-changed, ui/notifications/tool-input, ui/notifications/tool-result)
   * sesuai spesifikasi mcp-app-development.
   */
  const mcpAppBridge = {
    connected: false,
    hostContext: null,
    hostCapabilities: {},
    nextRpcId: 1,
    pendingRequests: {},

    sendJsonRpcRequest(method, params) {
      return new Promise(resolve => {
        if (!window.parent || window.parent === window) {
          resolve(null);
          return;
        }
        const id = this.nextRpcId++;
        this.pendingRequests[id] = resolve;
        try {
          window.parent.postMessage({ jsonrpc: '2.0', id, method, params }, '*');
        } catch (_) {
          resolve(null);
        }
        setTimeout(() => {
          if (this.pendingRequests[id]) {
            delete this.pendingRequests[id];
            resolve(null);
          }
        }, 1200);
      });
    },

    sendJsonRpcNotification(method, params) {
      if (!window.parent || window.parent === window) return;
      try {
        window.parent.postMessage({ jsonrpc: '2.0', method, params }, '*');
      } catch (_) {}
    },

    applyHostContext(ctx) {
      if (!ctx || typeof ctx !== 'object') return;
      this.hostContext = ctx;
      if (ctx.theme === 'dark' || ctx.theme === 'light') {
        authState.theme = ctx.theme;
        applyThemeToDOM(authState.theme);
      }
      if (ctx.styles && ctx.styles.variables && typeof ctx.styles.variables === 'object') {
        Object.entries(ctx.styles.variables).forEach(([k, v]) => {
          if (typeof k === 'string' && k.startsWith('--') && typeof v === 'string') {
            document.documentElement.style.setProperty(k, v);
          }
        });
      }
    },

    async connect() {
      window.addEventListener('message', event => {
        const data = event.data;
        if (!data || data.jsonrpc !== '2.0') return;

        // Response to our request
        if (data.id !== undefined && this.pendingRequests[data.id]) {
          const resolver = this.pendingRequests[data.id];
          delete this.pendingRequests[data.id];
          resolver(data.result || null);
          return;
        }

        // Host notifications
        if (data.method === 'ui/notifications/host-context-changed') {
          this.applyHostContext(data.params);
        } else if (data.method === 'ui/notifications/tool-input') {
          const args = (data.params && data.params.arguments) || {};
          if (args.view && typeof window.switchView === 'function') {
            window.switchView(args.view, args.category || null);
          }
        } else if (data.method === 'ui/notifications/tool-result') {
          const sc = data.params && data.params.structuredContent;
          if (sc && sc.view && typeof window.switchView === 'function') {
            window.switchView(sc.view, sc.category || null);
          }
          if (sc && sc.theme) {
            setTheme(sc.theme);
          }
        } else if (data.method === 'ping' && data.id !== undefined) {
          try {
            window.parent.postMessage({ jsonrpc: '2.0', id: data.id, result: {} }, '*');
          } catch (_) {}
        }
      });

      if (window.parent && window.parent !== window) {
        const initRes = await this.sendJsonRpcRequest('ui/initialize', {
          protocolVersion: '2025-03-26',
          appInfo: { name: 'RuangNalarAIMasukPTN', version: '2.5.0' },
          capabilities: {}
        });
        if (initRes) {
          this.connected = true;
          this.hostCapabilities = initRes.capabilities || {};
          this.applyHostContext(initRes.hostContext);
          this.sendJsonRpcNotification('ui/notifications/initialized', {});
        }
      }
    }
  };

  /* ==================== INISIALISASI & EKSPOR GLOBAL ==================== */
  function initAuthAndSettings() {
    loadThemeFromCookie();
    loadStreakFromCookie();
    loadAuthSessionFromCookie();
    renderGoogleAccountPicker();
    renderRecaptchaUI();
    mcpAppBridge.connect();

    // Klik di luar streak popover untuk menutupnya
    document.addEventListener('click', e => {
      const popover = document.getElementById('streak-popover');
      const badgeBtn = document.getElementById('streak-badge-btn');
      if (
        popover &&
        !popover.classList.contains('hidden') &&
        !popover.contains(e.target) &&
        badgeBtn &&
        !badgeBtn.contains(e.target)
      ) {
        popover.classList.add('hidden');
      }
    });
  }

  // Ekspor fungsi ke window agar mudah dipanggil dari HTML dan app.js
  window.RNCookies = {
    setCookie,
    getCookie,
    deleteCookie,
    COOKIE_KEYS
  };
  window.mcpAppBridge = mcpAppBridge;
  window.authState = authState;
  window.setTheme = setTheme;
  window.toggleTheme = toggleTheme;
  window.toggleStreakPopover = toggleStreakPopover;
  window.incrementDailyStreak = incrementDailyStreak;
  window.triggerRecaptchaVerify = triggerRecaptchaVerify;
  window.selectDemoGoogleAccount = selectDemoGoogleAccount;
  window.handleGoogleLogin = handleGoogleLogin;
  window.handleGoogleLogout = handleGoogleLogout;
  window.saveAccountSettingsFromForm = saveAccountSettingsFromForm;
  window.openLoginModal = openLoginModal;
  window.closeLoginModal = closeLoginModal;
  window.toggleSettingsDrawer = toggleSettingsDrawer;
  window.navigateFromSettings = navigateFromSettings;
  window.initAuthAndSettings = initAuthAndSettings;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthAndSettings);
  } else {
    initAuthAndSettings();
  }
})();
