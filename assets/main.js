(() => {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'caojm-homepage-theme';
  const LANG_KEY = 'caojm-homepage-lang';

  /* ------------------------------------------------------------------------
     1. Bilingual Copy Dictionary (Default: English; Switchable: Chinese)
        Edit personal copy for both languages here.
     ------------------------------------------------------------------------ */
  const COPY = {
    en: {
      htmlLang: 'en',
      title: 'caojm12138 · Academic Homepage',
      metaDesc:
        'Personal academic homepage of caojm12138 — scientific computing, wave equation numerical simulation, and physics-informed neural networks (PINNs).',
      skipLink: 'Skip to main content',
      backToTop: 'Back to top',
      primaryNav: 'Primary navigation',
      settingsGroup: 'Display settings',
      navAbout: 'About',
      navResearch: 'Research',
      navCode: 'Code',
      langToggleAria: 'Switch language to Chinese',
      langToggleTitle: 'Switch to Chinese / 切换至中文',
      themeToDarkAria: 'Switch to dark inkstone theme',
      themeToDarkTitle: 'Switch to dark theme',
      themeToLightAria: 'Switch to warm paper light theme',
      themeToLightTitle: 'Switch to light theme',
      heroSubtitle:
        'Scientific Computing · Numerical Simulation · Physics-Informed Neural Networks',
      heroLead:
        'Exploring the intersection of high-accuracy wave equation numerical modeling and Physics-Informed Neural Networks (PINNs), bridging classical physical priors with modern scientific machine learning through clean, reproducible computational workflows.',
      heroCtaGithub: 'GitHub Profile',
      heroCtaResearch: 'Explore Research',
      wavePlateAria: '2D acoustic wavefield numerical simulation illustration',
      aboutHeading: 'About',
      aboutSub: 'Profile',
      aboutP1:
        'My research interests center on <strong>scientific computing and physical modeling</strong>, with a particular focus on uniting classical numerical discretization with deep learning for partial differential equations. Using finite-difference methods to characterize wavefield propagation across complex media, I investigate how numerical baselines and physical constraints can guide Physics-Informed Neural Networks (PINNs) in both forward modeling and inverse problems.',
      aboutP2:
        'Beyond modeling itself, I value readable code, reproducible numerical experiments, and durable personal knowledge systems—ensuring that every simulation and research note remains clear, verifiable, and easy to build upon.',
      fact1Label: 'DOMAIN',
      fact1Value: 'Scientific Computing · Wave Modeling',
      fact2Label: 'METHODS',
      fact2Value: 'Finite Difference (FD) · PINNs',
      fact3Label: 'PRACTICE',
      fact3Value: 'Python · Reproducible Workflows',
      researchHeading: 'Research',
      researchSub: 'Focus Areas',
      focus1Title: 'Wave Equation Numerical Modeling',
      focus1En: '',
      focus1Desc:
        'Forward simulation of acoustic and body-wave propagation across uniform, layered-density, and anisotropic media via finite-difference (FD) schemes, generating surface-aperture synthetic wavefields as rigorous numerical benchmarks for physics-driven learning.',
      focus2Title: 'Physics-Informed Neural Networks',
      focus2En: '',
      focus2Desc:
        'Embedding governing PDE residuals alongside initial and boundary conditions directly into neural network optimization, examining convergence behavior, representation accuracy, and generalization limits in wavefield forward approximation and medium parameter inversion.',
      focus3Title: 'Scientific Computing & Workflows',
      focus3En: '',
      focus3Desc:
        'Developing modular simulation scripts, lightweight automation tooling, and personal knowledge synchronization workflows to reduce mechanical friction and keep attention centered on the underlying scientific questions.',
      codeHeading: 'Selected Code',
      codeSub: 'Open Source',
      repo1Desc:
        'Finite-difference wavefield data generator for body and acoustic waves across uniform, surface-aperture, layered-density, and anisotropic scenarios, built for PINN training and numerical verification.',
      repo2Desc:
        'Reference implementation of Physics-Informed Neural Networks (PINNs) for 1D wave equation forward and inverse problems, maintained for benchmarking and algorithmic study.',
      repoMore: 'View all public repositories on GitHub',
      footerMotto: 'Entities should not be multiplied without necessity.',
      footerTop: 'Back to top ↑',
    },
    zh: {
      htmlLang: 'zh-CN',
      title: 'caojm12138 · 个人学术主页',
      metaDesc:
        'caojm12138 的个人主页——关注科学计算、波动方程数值模拟与物理信息神经网络（PINNs）。',
      skipLink: '跳至主要内容',
      backToTop: '返回顶部',
      primaryNav: '主导航',
      settingsGroup: '显示设置',
      navAbout: '关于',
      navResearch: '研究方向',
      navCode: '开源代码',
      langToggleAria: '切换语言为英文',
      langToggleTitle: '切换至英文 / Switch to English',
      themeToDarkAria: '切换至深色墨夜主题',
      themeToDarkTitle: '切换深色墨夜',
      themeToLightAria: '切换至浅色纸面主题',
      themeToLightTitle: '切换浅色纸面',
      heroSubtitle: '科学计算 · 数值模拟 · 物理信息神经网络',
      heroLead:
        '关注波动方程高精度数值正演与物理信息神经网络（PINNs）的交叉探索，致力于以物理先验连接经典数值方法与现代科学机器学习，构建简洁、可复现的计算研究工作流。',
      heroCtaGithub: '访问 GitHub 主页',
      heroCtaResearch: '了解研究方向',
      wavePlateAria: '声波波场数值模拟示意图',
      aboutHeading: '关于',
      aboutSub: 'Profile',
      aboutP1:
        '我的研究与技术兴趣聚焦于<strong>科学计算与物理建模</strong>，尤其关注经典数值离散方法与深度学习在偏微分方程求解中的融合。通过有限差分等数值手段刻画复杂介质中的波场传播规律，并进一步探索将其作为物理约束与数据基础，用于物理信息神经网络（PINNs）的正演建模与反演问题求解。',
      aboutP2:
        '在科研实践之外，我也长期重视代码的可读性、实验结果的可复现性以及个人知识管理体系的持续演进，希望让每一份数值实验与思考记录都清晰沉淀、经得起检验。',
      fact1Label: '核心方向 / DOMAIN',
      fact1Value: '科学计算 · 波动方程建模',
      fact2Label: '主要方法 / METHODS',
      fact2Value: '有限差分 (FD) · PINNs',
      fact3Label: '工具实践 / PRACTICE',
      fact3Value: 'Python · 可复现科研工作流',
      researchHeading: '研究方向',
      researchSub: 'Research Focus',
      focus1Title: '波动方程数值模拟',
      focus1En: 'Wave Equation Numerical Modeling',
      focus1Desc:
        '面向均匀介质、层状密度结构及各向异性介质中的声波与体波传播问题，利用有限差分法（FD）开展正演仿真与地表孔径波场合成，为物理驱动学习模型提供严谨可靠的数值基准数据。',
      focus2Title: '物理信息神经网络',
      focus2En: 'Physics-Informed Neural Networks',
      focus2Desc:
        '将偏微分方程控制项、初始与边界条件融入神经网络优化目标，研究 PINNs 在波场正演逼近与地下介质参数反演中的收敛特性、表征精度与泛化边界。',
      focus3Title: '科学计算与科研工程',
      focus3En: 'Scientific Computing & Workflows',
      focus3Desc:
        '探索结构化的数值实验脚本设计、自动化工具链与个人知识库同步机制，减少科研过程中的机械摩擦，让注意力始终回归问题本身。',
      codeHeading: '开源代码',
      codeSub: 'Selected Code',
      repo1Desc:
        '基于有限差分法生成体波与声波波场数值数据，覆盖均匀介质、地表孔径、层状密度与各向异性等实验场景，服务于 PINNs 训练与数值验证。',
      repo2Desc:
        '一维波动方程正演与反演问题的物理信息神经网络（PINNs）参考实现，用于对比验证与算法机制研读。',
      repoMore: '在 GitHub 查看全部公开仓库',
      footerMotto: '若无必要，勿增实体',
      footerTop: '返回顶部 ↑',
    },
  };

  const langToggleBtn = document.getElementById('lang-toggle');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const metaDescEl = document.querySelector('meta[name="description"]');

  let currentLang = 'en';

  const updateThemeButtonA11y = () => {
    if (!themeToggleBtn) return;
    const dict = COPY[currentLang];
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? dict.themeToLightAria : dict.themeToDarkAria
    );
    themeToggleBtn.setAttribute(
      'title',
      isDark ? dict.themeToLightTitle : dict.themeToDarkTitle
    );
  };

  const applyLanguage = (lang) => {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = COPY[currentLang];

    root.lang = dict.htmlLang;
    document.title = dict.title;
    if (metaDescEl) metaDescEl.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && key in dict) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && key in dict) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (langToggleBtn) {
      langToggleBtn.setAttribute('aria-label', dict.langToggleAria);
      langToggleBtn.setAttribute('title', dict.langToggleTitle);
      langToggleBtn.querySelectorAll('[data-lang-opt]').forEach((opt) => {
        opt.classList.toggle(
          'is-active',
          opt.getAttribute('data-lang-opt') === currentLang
        );
      });
    }

    updateThemeButtonA11y();
  };

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    updateThemeButtonA11y();
  };

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme);
    }
    const savedLang = localStorage.getItem(LANG_KEY);
    applyLanguage(savedLang === 'zh' ? 'zh' : 'en');
  } catch {
    applyLanguage('en');
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const next = currentLang === 'en' ? 'zh' : 'en';
      applyLanguage(next);
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch {
        /* Ignore storage errors */
      }
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* Ignore storage errors */
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Quiet Scroll Reveal
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    document.body.classList.add('js-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Restrained Acoustic Wavefield Contour Plate (Canvas)
        Visual metaphor: 2D body-wave propagation & layered-medium contours
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('wave-canvas');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isVisible = true;
  let phase = 0;
  let pointerOffsetX = 0;
  let pointerOffsetY = 0;
  let targetOffsetX = 0;
  let targetOffsetY = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const getPalette = () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    return isDark
      ? {
          grid: 'rgba(234, 232, 225, 0.06)',
          tracePrimary: 'rgba(130, 167, 196, 0.42)',
          traceSecondary: 'rgba(234, 232, 225, 0.16)',
          ring: 'rgba(130, 167, 196, 0.22)',
          node: 'rgba(130, 167, 196, 0.65)',
        }
      : {
          grid: 'rgba(26, 30, 33, 0.055)',
          tracePrimary: 'rgba(44, 76, 102, 0.34)',
          traceSecondary: 'rgba(26, 30, 33, 0.14)',
          ring: 'rgba(44, 76, 102, 0.18)',
          node: 'rgba(44, 76, 102, 0.6)',
        };
  };

  const sampleWave = (nx, ny, t) => {
    const s1x = 0.36 + pointerOffsetX * 0.04;
    const s1y = 0.44 + pointerOffsetY * 0.04;
    const s2x = 0.68 - pointerOffsetX * 0.03;
    const s2y = 0.56 - pointerOffsetY * 0.03;

    const r1 = Math.hypot((nx - s1x) * 1.15, ny - s1y);
    const r2 = Math.hypot((nx - s2x) * 1.15, ny - s2y);

    const w1 = Math.cos(r1 * 21.5 - t) * Math.exp(-r1 * 2.55);
    const w2 = 0.68 * Math.cos(r2 * 18.0 - t * 0.85 + 1.1) * Math.exp(-r2 * 2.75);
    return w1 + w2;
  };

  const renderFrame = (t) => {
    if (!width || !height) return;
    const colors = getPalette();

    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 0.75;
    const cols = 6;
    const rows = 5;
    for (let i = 1; i < cols; i++) {
      const x = (width / cols) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = (height / rows) * j;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const cx = width * (0.36 + pointerOffsetX * 0.04);
    const cy = height * (0.44 + pointerOffsetY * 0.04);
    const maxR = Math.hypot(width, height) * 0.52;
    const ringCount = 7;
    const drift = (t * 7.5) % (maxR / ringCount);

    ctx.lineWidth = 0.8;
    for (let i = 0; i < ringCount; i++) {
      const r = i * (maxR / ringCount) + drift;
      const alpha = Math.max(0, 1 - r / maxR);
      ctx.strokeStyle = colors.ring;
      ctx.globalAlpha = alpha * 0.85;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 1.08, r * 0.94, -0.18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const traceCount = 15;
    const samples = 96;
    const topMargin = height * 0.14;
    const bottomMargin = height * 0.14;
    const usableH = height - topMargin - bottomMargin;
    const ampScale = Math.min(width, height) * 0.046;

    for (let row = 0; row < traceCount; row++) {
      const v = row / (traceCount - 1);
      const baseY = topMargin + v * usableH;
      const isHighlight = row % 3 === 1;

      ctx.strokeStyle = isHighlight ? colors.tracePrimary : colors.traceSecondary;
      ctx.lineWidth = isHighlight ? 1.05 : 0.78;
      ctx.beginPath();

      for (let s = 0; s <= samples; s++) {
        const u = s / samples;
        const x = u * width;
        const disp = sampleWave(u, 0.14 + v * 0.72, t);
        const y = baseY - disp * ampScale;
        if (s === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    ctx.strokeStyle = colors.node;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - 7, cy);
    ctx.lineTo(cx - 4.2, cy);
    ctx.moveTo(cx + 4.2, cy);
    ctx.lineTo(cx + 7, cy);
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx, cy - 4.2);
    ctx.moveTo(cx, cy + 4.2);
    ctx.lineTo(cx, cy + 7);
    ctx.stroke();
  };

  const tick = () => {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    pointerOffsetX += (targetOffsetX - pointerOffsetX) * 0.04;
    pointerOffsetY += (targetOffsetY - pointerOffsetY) * 0.04;
    phase += 0.012;
    renderFrame(phase);
    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (prefersReducedMotion) {
      renderFrame(0.65);
      return;
    }
    if (!rafId && isVisible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const plate = canvas.closest('.wave-plate');
  if (plate && !prefersReducedMotion) {
    plate.addEventListener('pointermove', (e) => {
      const rect = plate.getBoundingClientRect();
      targetOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    plate.addEventListener('pointerleave', () => {
      targetOffsetX = 0;
      targetOffsetY = 0;
    });
  }

  if ('IntersectionObserver' in window) {
    const canvasObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) start();
      },
      { threshold: 0.01 }
    );
    canvasObserver.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  window.addEventListener('resize', () => {
    resize();
    if (prefersReducedMotion) renderFrame(0.65);
  });

  if (themeToggleBtn && prefersReducedMotion) {
    themeToggleBtn.addEventListener('click', () => renderFrame(0.65));
  }

  resize();
  start();
})();
