/* ============================================================================
   GẤU BÔNG Q7 (gaubongquan7.com) — PLUG-AND-PLAY JS THEME REGISTRY
   To add a new theme (e.g. 'tet', 'valentine', 'women'):
     1. Add matching [data-gbq7-theme="<id>"] tokens in themes/gbq7-theme.css
     2. Add a theme entry inside window.GBQ7_THEMES below
   All 6 pages read this single registry automatically.
   ============================================================================ */
(function () {
  const THEME_STORAGE_KEY = 'gbq7_theme';
  const DEFAULT_THEME_ID = 'noel';

  window.GBQ7_THEMES = {
    noel: {
      id: 'noel',
      label: 'Noel',
      icon: '🎄',
      particleBtnIcon: '❄️',
      isDark: true,
      heroPreset: 'noel',
      faviconBg: '#32001e',
      faviconEmoji: '🎄',
      introEmoji: '🎄',
      introStatusText: 'Đang chuẩn bị góc Giáng Sinh...',
      showTreeWrap: true,
      showNoelDecor: true,
      showTetDecor: false,
      showMascotHat: true,
      showMascotTetOutfit: false,
      heroBadgeLeft: '🎄',
      heroBadgeText: 'Giáng Sinh Ấm Áp · Gấu Bông Q7',
      heroBadgeRight: '❄️',
      heroTitleLine2: 'Quà Tặng Giáng Sinh, Người Yêu & Tốt Nghiệp 🎁',
      heroDesc: 'Gấu lông mềm mịn chuẩn xịn tặng người yêu, bạn gái & tốt nghiệp TDTU, RMIT — gói quà, thiệp Giáng Sinh & ship hỏa tốc 1–2h tại Quận 7!',
      showHeroBulb: true,
      showHeroTetLantern: false,
      heroMeshBlobs: [
        'rgba(107, 24, 49, 0.55)',
        'rgba(242, 136, 50, 0.22)',
        'rgba(247, 183, 122, 0.18)'
      ],
      particleMode: 'snow',
      previewColors: [
        'rgba(255, 251, 245, 0.92)',
        'rgba(252, 226, 204, 0.85)',
        'rgba(247, 183, 122, 0.9)'
      ],
      hotspotMode: 'noel',
      chartText: '#fce2cc',
      chartGrid: 'rgba(247, 183, 122, 0.16)',
      chartBorder: '#4d0929',
      chartLineColor: '#f28832',
      chartLineFill: 'rgba(242, 136, 50, 0.22)'
    },
    tet: {
      id: 'tet',
      label: 'Tết 2027',
      icon: '🧧',
      particleBtnIcon: '🧨',
      isDark: true,
      heroPreset: 'tet',
      faviconBg: '#7a0a16',
      faviconEmoji: '🧧',
      introEmoji: '🧧',
      introStatusText: 'Đang chuẩn bị góc Tết 2026–2027...',
      showTreeWrap: true,
      showNoelDecor: false,
      showTetDecor: true,
      showMascotHat: false,
      showMascotTetOutfit: true,
      heroBadgeLeft: '🧧',
      heroBadgeText: 'Chúc Mừng Năm Mới 2027 · Gấu Bông Q7',
      heroBadgeRight: '🧨',
      heroTitleLine2: 'Quà Tết 2027 An Khang, Người Yêu & Tốt Nghiệp 🧧',
      heroDesc: 'Sắm gấu bông xinh rước lộc đầu năm — tặng người yêu, bạn bè & mừng tốt nghiệp TDTU, RMIT. Tặng kèm túi quà Tết, bao lì xì & ship hỏa tốc 1–2h Quận 7!',
      showHeroBulb: false,
      showHeroTetLantern: true,
      heroMeshBlobs: [
        'rgba(185, 28, 28, 0.52)',
        'rgba(251, 191, 36, 0.28)',
        'rgba(245, 158, 11, 0.22)'
      ],
      particleMode: 'firecracker',
      previewColors: [
        'rgba(239, 68, 68, 0.94)',
        'rgba(251, 191, 36, 0.96)',
        'rgba(220, 38, 38, 0.90)'
      ],
      hotspotMode: 'tet',
      chartText: '#fef3c7',
      chartGrid: 'rgba(251, 191, 36, 0.18)',
      chartBorder: '#6e0812',
      chartLineColor: '#fbbf24',
      chartLineFill: 'rgba(251, 191, 36, 0.22)'
    },
    sakura: {
      id: 'sakura',
      label: 'Sakura',
      icon: '🌸',
      particleBtnIcon: '🌸',
      isDark: false,
      heroPreset: 'default',
      faviconBg: '#8c1d40',
      faviconEmoji: '🧸',
      introEmoji: '🌸',
      introStatusText: 'Đang chuẩn bị góc Gấu Bông Q7...',
      showTreeWrap: false,
      showNoelDecor: false,
      showTetDecor: false,
      showMascotHat: false,
      showMascotTetOutfit: false,
      heroBadgeLeft: '🌸',
      heroBadgeText: 'Góc Gấu Bông Dễ Thương · Tân Quy, Q7',
      heroBadgeRight: '🧸',
      heroTitleLine2: 'Quà Tặng Dễ Thương, Người Yêu & Tốt Nghiệp 🌸',
      heroDesc: 'Đầy đủ mẫu gấu bông Bobova, Jellycat, Capybara & Bó hoa gấu bông tặng bạn gái, người yêu, tốt nghiệp TDTU, RMIT — gói quà xinh & giao hỏa tốc 1–2h Q7!',
      showHeroBulb: false,
      showHeroTetLantern: false,
      heroMeshBlobs: [
        'rgba(255, 183, 197, 0.35)',
        'rgba(244, 63, 94, 0.14)',
        'rgba(255, 228, 230, 0.45)'
      ],
      particleMode: 'petal',
      previewColors: [
        'rgba(255, 179, 193, 0.85)',
        'rgba(255, 204, 213, 0.88)',
        'rgba(255, 228, 235, 0.92)'
      ],
      hotspotMode: 'sakura',
      chartText: '#514347',
      chartGrid: 'rgba(140, 29, 64, 0.10)',
      chartBorder: '#ffffff',
      chartLineColor: '#e11d48',
      chartLineFill: 'rgba(244, 63, 94, 0.14)'
    }
  };

  function getThemeId() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && window.GBQ7_THEMES[saved]) return saved;
    } catch {}
    return DEFAULT_THEME_ID;
  }

  function getTheme(id) {
    return window.GBQ7_THEMES[id] || window.GBQ7_THEMES[DEFAULT_THEME_ID];
  }

  function updateFavicon(theme) {
    try {
      let link = document.querySelector('link[rel*="icon"]');
      if (!link) return;
      const bg = encodeURIComponent(theme.faviconBg || '#32001e');
      const emoji = theme.faviconEmoji || '🧸';
      link.href = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='${bg}'/%3E%3Ctext x='32' y='44' font-size='36' text-anchor='middle'%3E${emoji}%3C/text%3E%3C/svg%3E`;
    } catch {}
  }

  function syncThemeDom(theme) {
    document.documentElement.setAttribute('data-gbq7-theme', theme.id);
    if (document.body) {
      document.body.classList.toggle('theme-sakura', theme.id === 'sakura');
      document.body.classList.toggle('theme-noel-blog', theme.id === 'noel' || theme.id === 'tet');
      document.body.classList.toggle('theme-tet', theme.id === 'tet');
    }

    updateFavicon(theme);

    const iconEl = document.getElementById('themeSwitchIcon');
    const labelEl = document.getElementById('themeSwitchLabel');
    if (iconEl) iconEl.textContent = theme.icon;
    if (labelEl) labelEl.textContent = theme.label;

    const sakuraBtn = document.getElementById('toggleSakuraBtn');
    if (sakuraBtn) sakuraBtn.textContent = theme.particleBtnIcon;

    const treeWrap = document.getElementById('sakuraTreeWrap');
    if (treeWrap) treeWrap.style.display = theme.showTreeWrap ? '' : 'none';

    const noelDecor = document.getElementById('noelTreeImgGroup');
    const tetDecor = document.getElementById('tetDecorGroup');
    if (noelDecor) noelDecor.style.display = theme.showNoelDecor !== false ? '' : 'none';
    if (tetDecor) tetDecor.style.display = theme.showTetDecor ? '' : 'none';

    const heroBadgeL = document.getElementById('heroBadgeLeft');
    const heroBadgeT = document.getElementById('heroBadgeText');
    const heroBadgeR = document.getElementById('heroBadgeRight');
    if (heroBadgeL) heroBadgeL.textContent = theme.heroBadgeLeft;
    if (heroBadgeT) heroBadgeT.textContent = theme.heroBadgeText;
    if (heroBadgeR) heroBadgeR.textContent = theme.heroBadgeRight;

    const heroBulb = document.getElementById('heroNoelBulbSvg');
    if (heroBulb) heroBulb.style.display = theme.showHeroBulb ? '' : 'none';
    const heroLantern = document.getElementById('heroTetLanternSvg');
    if (heroLantern) heroLantern.style.display = theme.showHeroTetLantern ? '' : 'none';

    const navBlogIcon = document.getElementById('navBlogIcon');
    if (navBlogIcon) navBlogIcon.textContent = theme.id === 'sakura' ? '📝' : theme.icon;

    const introEmojiEl = document.getElementById('introThemeEmoji');
    const introStatusEl = document.getElementById('introLoadStatus');
    if (introEmojiEl) introEmojiEl.textContent = theme.introEmoji;
    if (introStatusEl && introStatusEl.dataset.locked !== '1') {
      introStatusEl.textContent = theme.introStatusText;
    }
  }

  function applyEarly() {
    const theme = getTheme(getThemeId());
    document.documentElement.setAttribute('data-gbq7-theme', theme.id);
    updateFavicon(theme);
    return theme;
  }

  function apply(themeId) {
    const root = document.documentElement;
    root.classList.add('gb-theme-switching');
    const theme = getTheme(themeId);
    try { localStorage.setItem(THEME_STORAGE_KEY, theme.id); } catch {}
    syncThemeDom(theme);
    void root.offsetWidth;
    if (typeof window.onGbq7ThemeChange === 'function') {
      window.onGbq7ThemeChange(theme);
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove('gb-theme-switching');
      });
    });
    return theme;
  }

  function toggle() {
    const keys = Object.keys(window.GBQ7_THEMES);
    const cur = getThemeId();
    const next = keys[(keys.indexOf(cur) + 1) % keys.length];
    return apply(next);
  }

  window.GBQ7Theme = {
    getThemeId,
    getTheme,
    applyEarly,
    apply,
    toggle
  };

  // Run immediately in <head> before paint to prevent theme flash
  applyEarly();

  // Sync body classes & switch controls cleanly as soon as DOM is interactive
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => syncThemeDom(getTheme(getThemeId())));
  } else {
    syncThemeDom(getTheme(getThemeId()));
  }
})();
