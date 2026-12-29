/* CodeForces Themer — Codeforces theme engine */
'use strict';

(() => {
  const STYLE_ID = 'cf-theme-studio-v72';
  const DARK_LOGO_URL = chrome?.runtime?.getURL ? chrome.runtime.getURL('assets/cf-logo-dark.png') : '';
  const LOGO_SELECTOR = [
    '#header a[href="/"] img',
    '#header img[alt*="Codeforces" i]',
    'img[src*="codeforces-logo" i]',
    'img[src*="codeforces-sponsored" i]',
    'img[src*="ny-codeforces-logo" i]'
  ].join(',');

  const DEFAULTS = Object.freeze({
    cfTheme: 'dark',
    cfCustomBackground: '#1a1a1a',
    cfCustomText: '#e5e5e5',
    cfCustomAccent: '#62b7ff'
  });

  const css = `
    html[data-cft-v72] {
      color-scheme: dark;
      --cf-bg:#1a1a1a;
      --cf-surface:#1a1a1a;
      --cf-surface-raised:#272727;
      --cf-surface-hover:#333333;
      --cf-text:#e5e5e5;
      --cf-muted:#b0b0b0;
      --cf-subtle:#8a8a8a;
      --cf-border:#333333;
      --cf-link:#82c4ff;
      --cf-accent:#63baff;
      --cf-code-bg:#141414;
      --cf-code-text:#e5e5e5;
      --cf-code-gutter:#202020;
      --cf-selection:#3a4f66;
      --cf-test-even-bg:#404040;
      --cf-lava-bg:#333333;
      --cf-keyword:#d5a6ff;
      --cf-string:#b8e28b;
      --cf-number:#ffad83;
      --cf-comment:#9aa9ba;
      --cf-function:#8bbcff;
      --cf-type:#ffd080;
      --cf-operator:#82d9e8;
      --cf-builtin:#ff9cae;
      --cf-error:#ff7185;
      --cf-shadow:0 10px 30px rgba(0,0,0,.28);
    }
    html[data-cft-v72][data-cf-theme="light"] {
      color-scheme:light;
      --cf-bg:#f3f6fa; --cf-surface:#ffffff; --cf-surface-raised:#f7f9fc;
      --cf-surface-hover:#e9f0f8; --cf-text:#1d2938; --cf-muted:#4d5d70;
      --cf-subtle:#66778b; --cf-border:#d4deea; --cf-link:#075fae;
      --cf-accent:#0878c9; --cf-code-bg:#fbfcfe; --cf-code-text:#202b3a;
      --cf-code-gutter:#eef2f7; --cf-selection:#c7e2ff;
      --cf-test-even-bg:#e0e0e0; --cf-lava-bg:#e3e9f2;
      --cf-keyword:#8b35a5; --cf-string:#287a36; --cf-number:#b64b19;
      --cf-comment:#68778a; --cf-function:#155ca8; --cf-type:#875900;
      --cf-operator:#087c91; --cf-builtin:#b52d45; --cf-error:#b00020;
      --cf-shadow:0 8px 24px rgba(35,55,80,.07);
    }
    html[data-cft-v72][data-cf-theme="custom"] {
      color-scheme:light dark;
      --cf-bg:var(--cf-user-bg);
      --cf-surface:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 5%);
      --cf-surface-raised:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 9%);
      --cf-surface-hover:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 15%);
      --cf-text:var(--cf-user-text);
      --cf-muted:color-mix(in srgb,var(--cf-user-text),var(--cf-user-bg) 24%);
      --cf-subtle:color-mix(in srgb,var(--cf-user-text),var(--cf-user-bg) 38%);
      --cf-border:color-mix(in srgb,var(--cf-user-text),var(--cf-user-bg) 70%);
      --cf-link:var(--cf-user-accent); --cf-accent:var(--cf-user-accent);
      --cf-code-bg:color-mix(in srgb,var(--cf-user-bg),#000 12%);
      --cf-code-text:var(--cf-user-text);
      --cf-code-gutter:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 8%);
      --cf-selection:color-mix(in srgb,var(--cf-user-accent),var(--cf-code-bg) 58%);
      --cf-test-even-bg:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 12%);
      --cf-lava-bg:color-mix(in srgb,var(--cf-user-bg),var(--cf-user-text) 16%);
      --cf-keyword:#d5a6ff; --cf-string:#b8e28b; --cf-number:#ffad83;
      --cf-comment:#a8b4c4; --cf-function:#8bbcff; --cf-type:#ffd080;
      --cf-operator:#82d9e8; --cf-builtin:#ff9cae; --cf-error:#ff7185;
    }

    html[data-cft-v72], html[data-cft-v72] body {
      background:var(--cf-bg) !important;
      background-image:none !important;
      color:var(--cf-text) !important;
      border-color:var(--cf-border) !important;
    }
    html[data-cft-v72] body {
      min-height:100vh;
      transition:background-color .32s cubic-bezier(.22,1,.36,1),color .25s ease;
    }
    /* Theme-switch reveal animation via View Transitions API */
    ::view-transition-old(root),
    ::view-transition-new(root) {
      animation:none;
      mix-blend-mode:normal;
    }
    ::view-transition-old(root) { z-index:1; }
    ::view-transition-new(root) {
      z-index:2;
      animation:cfThemeReveal .5s cubic-bezier(.22,1,.36,1) both;
    }
    @keyframes cfThemeReveal {
      from { clip-path:circle(0px at 94% 0%); opacity:.85; }
      to { clip-path:circle(160vmax at 94% 0%); opacity:1; }
    }

    /* Theme the actual Codeforces layout surfaces without changing geometry. */
    html[data-cft-v72] #header,
    html[data-cft-v72] #body,
    html[data-cft-v72] #pageContent,
    html[data-cft-v72] #footer,
    html[data-cft-v72] .content,
    html[data-cft-v72] .content-with-sidebar,
    html[data-cft-v72] .main-content,
    html[data-cft-v72] #sidebar,
    html[data-cft-v72] .sidebar,
    html[data-cft-v72] .roundbox,
    html[data-cft-v72] .roundbox .roundbox,
    html[data-cft-v72] .roundbox-lt,
    html[data-cft-v72] .roundbox-rt,
    html[data-cft-v72] .roundbox-lb,
    html[data-cft-v72] .roundbox-rb,
    html[data-cft-v72] .sidebox,
    html[data-cft-v72] .userbox,
    html[data-cft-v72] .datatable,
    html[data-cft-v72] .notice,
    html[data-cft-v72] .info,
    html[data-cft-v72] .alert,
    html[data-cft-v72] .problem-statement,
    html[data-cft-v72] .problem-statement .header,
    html[data-cft-v72] .sample-test,
    html[data-cft-v72] .sample-tests .input,
    html[data-cft-v72] .sample-tests .output,
    html[data-cft-v72] .submit-form {
      background-color:var(--cf-surface) !important;
      background-image:none !important;
      border-color:var(--cf-border) !important;
    }

    /* Keep top nav bars and submit page tables matching the main background seamlessly. */
    html[data-cft-v72] .menu,
    html[data-cft-v72] .menu-box,
    html[data-cft-v72] .menu-list-container,
    html[data-cft-v72] .second-level-menu,
    html[data-cft-v72] .second-level-menu-list,
    html[data-cft-v72] table.table-form,
    html[data-cft-v72] table.table-form tr,
    html[data-cft-v72] table.table-form td,
    html[data-cft-v72] table.table-form tr:nth-child(even) td,
    html[data-cft-v72] table.table-form tr:hover td {
      background-color:var(--cf-bg) !important;
      background-image:none !important;
      border-color:var(--cf-border) !important;
    }

    /* Sliding active tab pill in the second-level menu (replaces white backLava). */
    html[data-cft-v72] .second-level-menu-list li.backLava {
      background:var(--cf-lava-bg) !important;
      background-image:none !important;
      border-radius:5px !important;
    }
    html[data-cft-v72] .second-level-menu-list li.backLava .leftLava,
    html[data-cft-v72] .second-level-menu-list li.backLava .bottomLava,
    html[data-cft-v72] .second-level-menu-list li.backLava .cornerLava,
    html[data-cft-v72] .second-level-menu-list li.backLava div {
      background:transparent !important;
      background-image:none !important;
    }
    html[data-cft-v72] .second-level-menu-list li a {
      color:var(--cf-text) !important;
    }

    html[data-cft-v72] table,
    html[data-cft-v72] th,
    html[data-cft-v72] td,
    html[data-cft-v72] .datatable table,
    html[data-cft-v72] .datatable th,
    html[data-cft-v72] .datatable td {
      background-color:var(--cf-surface) !important;
      border-color:var(--cf-border) !important;
    }
    html[data-cft-v72] tr:nth-child(even) td {background-color:var(--cf-surface-raised)!important;}
    html[data-cft-v72] tr:hover td {background-color:var(--cf-surface-hover)!important;}

    /* Important: hard-coded Codeforces black text is overridden, but editor tokens and
       meaningful rating/verdict colours are deliberately excluded. */
    html[data-cft-v72] body :where(
      div, span, p, li, dt, dd, td, th, label, small, h1, h2, h3, h4, h5, h6,
      strong, em, b, i, .title, .notice, .info, .alert, .time-limit, .memory-limit,
      .input-output, .sample-test, .problem-statement, .roundbox,
      .sidebox, .userbox, .datatable, .contest-state-phase, .ttypography
    ):not(a):not(a *):not(pre *):not(code *):not(.CodeMirror *):not(.ace_editor *):not(.monaco-editor *)
      :not(.rated-user):not([class*="verdict-"]):not([class*="user-"]) {
      color:var(--cf-text) !important;
    }
    /* Plain generic inline wrappers are common in legacy Codeforces content. */
    html[data-cft-v72] .ttypography span:not([class*="rated-user"]):not(.CodeMirror *),
    html[data-cft-v72] .ttypography div:not(.CodeMirror *),
    html[data-cft-v72] .problem-statement span:not(.CodeMirror *) {
      color:var(--cf-text) !important;
    }
    html[data-cft-v72] a, html[data-cft-v72] a:visited,
    html[data-cft-v72] .link {color:var(--cf-link)!important;}
    html[data-cft-v72] a:hover, html[data-cft-v72] a:focus,
    html[data-cft-v72] .link:hover {color:var(--cf-accent)!important;}

    html[data-cft-v72] input:not([type="checkbox"]):not([type="radio"]),
    html[data-cft-v72] select,
    html[data-cft-v72] textarea,
    html[data-cft-v72] button,
    html[data-cft-v72] .submit,
    html[data-cft-v72] .button {
      background:var(--cf-surface-raised)!important;
      color:var(--cf-text)!important;
      border:1px solid var(--cf-border)!important;
      accent-color:var(--cf-accent);
    }
    html[data-cft-v72] input::placeholder,
    html[data-cft-v72] textarea::placeholder {color:var(--cf-muted)!important;opacity:1;}
    html[data-cft-v72] input[type="checkbox"],
    html[data-cft-v72] input[type="radio"] {accent-color:var(--cf-accent)!important;}
    html[data-cft-v72] button:hover,
    html[data-cft-v72] .submit:hover,
    html[data-cft-v72] .button:hover {background:var(--cf-surface-hover)!important;border-color:var(--cf-accent)!important;}
    html[data-cft-v72] :focus-visible {outline:2px solid var(--cf-accent)!important;outline-offset:2px;}
    html[data-cft-v72] hr {border-color:var(--cf-border)!important;}
    html[data-cft-v72] ::selection {background:var(--cf-selection)!important;color:var(--cf-text)!important;}
    html[data-cft-v72] pre,
    html[data-cft-v72] code,
    html[data-cft-v72] .prettyprint,
    html[data-cft-v72] .source,
    html[data-cft-v72] .source pre,
    html[data-cft-v72] .sample-test pre {
      background:var(--cf-code-bg)!important;
      color:var(--cf-code-text)!important;
      border-color:var(--cf-border)!important;
    }
    html[data-cft-v72] .problem-statement .test-example-line-even {
      background-color:var(--cf-test-even-bg)!important;
      color:var(--cf-code-text)!important;
    }
    html[data-cft-v72] .problem-statement .test-example-line-odd {
      background-color:transparent!important;
      color:var(--cf-code-text)!important;
    }

    /* Codeforces swapped header logo sizing */
    html[data-cft-v72] img[data-cf-logo-swapped="1"] {
      object-fit:contain!important;
      max-height:54px!important;
      width:auto!important;
      height:54px!important;
      vertical-align:middle!important;
      background:transparent!important;
    }

    /* CodeMirror 5 — Codeforces' legacy submission editor. Preserve every token colour. */
    html[data-cft-v72] .CodeMirror {
      background:var(--cf-code-bg)!important;
      color:var(--cf-code-text)!important;
      border:1px solid var(--cf-border)!important;
      caret-color:var(--cf-accent)!important;
      font-family:ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace!important;
      font-size:14px!important;
      line-height:1.55!important;
      tab-size:4;
    }
    html[data-cft-v72] .CodeMirror-scroll,
    html[data-cft-v72] .CodeMirror-sizer,
    html[data-cft-v72] .CodeMirror-lines,
    html[data-cft-v72] .CodeMirror-code,
    html[data-cft-v72] .CodeMirror pre,
    html[data-cft-v72] .CodeMirror textarea {
      background:transparent!important;color:var(--cf-code-text)!important;
      caret-color:var(--cf-accent)!important;
    }
    html[data-cft-v72] .CodeMirror-gutters {
      background:var(--cf-code-gutter)!important;
      border-right:1px solid var(--cf-border)!important;
    }
    html[data-cft-v72] .CodeMirror-linenumber {color:var(--cf-subtle)!important;background:transparent!important;}
    html[data-cft-v72] .CodeMirror-cursor {border-left:2px solid var(--cf-accent)!important;}
    html[data-cft-v72] .CodeMirror-selected,
    html[data-cft-v72] .CodeMirror-focused .CodeMirror-selected {background:var(--cf-selection)!important;}
    html[data-cft-v72] .CodeMirror-activeline-background {background:color-mix(in srgb,var(--cf-accent),transparent 91%)!important;}
    html[data-cft-v72] .CodeMirror-matchingbracket {color:var(--cf-accent)!important;text-decoration:underline;}
    html[data-cft-v72] .CodeMirror-nonmatchingbracket,
    html[data-cft-v72] .CodeMirror .cm-error {color:var(--cf-error)!important;}
    html[data-cft-v72] .CodeMirror .cm-keyword {color:var(--cf-keyword)!important;}
    html[data-cft-v72] .CodeMirror .cm-atom,
    html[data-cft-v72] .CodeMirror .cm-number {color:var(--cf-number)!important;}
    html[data-cft-v72] .CodeMirror .cm-def,
    html[data-cft-v72] .CodeMirror .cm-variable-2,
    html[data-cft-v72] .CodeMirror .cm-property {color:var(--cf-function)!important;}
    html[data-cft-v72] .CodeMirror .cm-variable {color:var(--cf-code-text)!important;}
    html[data-cft-v72] .CodeMirror .cm-variable-3,
    html[data-cft-v72] .CodeMirror .cm-type {color:var(--cf-type)!important;}
    html[data-cft-v72] .CodeMirror .cm-string,
    html[data-cft-v72] .CodeMirror .cm-string-2 {color:var(--cf-string)!important;}
    html[data-cft-v72] .CodeMirror .cm-comment {color:var(--cf-comment)!important;font-style:italic;}
    html[data-cft-v72] .CodeMirror .cm-operator,
    html[data-cft-v72] .CodeMirror .cm-meta {color:var(--cf-operator)!important;}
    html[data-cft-v72] .CodeMirror .cm-builtin,
    html[data-cft-v72] .CodeMirror .cm-qualifier {color:var(--cf-builtin)!important;}
    html[data-cft-v72] .CodeMirror .cm-tag,
    html[data-cft-v72] .CodeMirror .cm-attribute {color:var(--cf-type)!important;}
    html[data-cft-v72] .CodeMirror .cm-header,
    html[data-cft-v72] .CodeMirror .cm-strong {color:var(--cf-keyword)!important;}
    html[data-cft-v72] .CodeMirror .cm-em {color:var(--cf-function)!important;}

    /* Other editor implementations, if a page exposes them. */
    html[data-cft-v72] .ace_editor,
    html[data-cft-v72] .monaco-editor,
    html[data-cft-v72] .monaco-editor .overflow-guard,
    html[data-cft-v72] .monaco-editor-background {
      background:var(--cf-code-bg)!important;color:var(--cf-code-text)!important;
    }
    html[data-cft-v72] .ace_gutter {background:var(--cf-code-gutter)!important;color:var(--cf-subtle)!important;}
    html[data-cft-v72] .ace_cursor {color:var(--cf-accent)!important;}
    html[data-cft-v72] .ace_marker-layer .ace_selection {background:var(--cf-selection)!important;}
    html[data-cft-v72] textarea[name*="source"],
    html[data-cft-v72] textarea[id*="source"],
    html[data-cft-v72] textarea[name*="program"],
    html[data-cft-v72] textarea[id*="program"] {
      background:var(--cf-code-bg)!important;color:var(--cf-code-text)!important;
      caret-color:var(--cf-accent)!important;selection-background-color:var(--cf-selection)!important;
    }
    @media(prefers-reduced-motion:reduce){
      html[data-cft-v72] body{transition:none!important;}
      ::view-transition-new(root){animation:none!important;}
    }
  `;

  const validHex = (v, fallback) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : fallback;
  const luminance = hex => {
    const rgb = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255)
      .map(v => v <= .04045 ? v/12.92 : Math.pow((v+.055)/1.055,2.4));
    return .2126*rgb[0] + .7152*rgb[1] + .0722*rgb[2];
  };
  const contrastRatio = (a,b) => {
    const x=luminance(a), y=luminance(b);
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
  };
  let current = {...DEFAULTS};
  let initialized = false;

  function shouldUseDarkLogo(s) {
    if (s.cfTheme === 'dark') return true;
    if (s.cfTheme === 'custom') return luminance(s.cfCustomBackground) < 0.5;
    return false;
  }

  function updateLogos() {
    if (!DARK_LOGO_URL || !document.querySelectorAll) return;
    const useDark = shouldUseDarkLogo(current);
    const imgs = document.querySelectorAll(LOGO_SELECTOR);
    imgs.forEach(img => {
      if (!img.dataset.cfOrigSrc) {
        img.dataset.cfOrigSrc = img.getAttribute('src') || '';
        if (img.hasAttribute('srcset')) img.dataset.cfOrigSrcset = img.getAttribute('srcset') || '';
      }
      if (useDark) {
        if (img.getAttribute('src') !== DARK_LOGO_URL) {
          img.setAttribute('src', DARK_LOGO_URL);
          if (img.hasAttribute('srcset')) img.removeAttribute('srcset');
        }
        if (img.dataset.cfLogoSwapped !== '1') img.dataset.cfLogoSwapped = '1';
      } else {
        if (img.dataset.cfOrigSrc && img.getAttribute('src') !== img.dataset.cfOrigSrc) {
          img.setAttribute('src', img.dataset.cfOrigSrc);
        }
        if (img.dataset.cfOrigSrcset && img.getAttribute('srcset') !== img.dataset.cfOrigSrcset) {
          img.setAttribute('srcset', img.dataset.cfOrigSrcset);
        }
        if (img.dataset.cfLogoSwapped) delete img.dataset.cfLogoSwapped;
      }
    });
  }

  function commitApply(s) {
    const root = document.documentElement;
    if (!root) return;
    root.dataset.cftV72 = '1';
    root.dataset.cfTheme = s.cfTheme;
    const safeText = contrastRatio(s.cfCustomBackground, s.cfCustomText) >= 4.5
      ? s.cfCustomText
      : (contrastRatio(s.cfCustomBackground, '#e5e5e5') >= contrastRatio(s.cfCustomBackground, '#111827') ? '#e5e5e5' : '#111827');
    root.style.setProperty('--cf-user-bg', s.cfCustomBackground);
    root.style.setProperty('--cf-user-text', safeText);
    root.style.setProperty('--cf-user-accent', s.cfCustomAccent);

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      (document.head || root).appendChild(style);
    }
    if (style.textContent !== css) style.textContent = css;
    updateLogos();
  }

  function apply(raw, animate = false) {
    const s = {...DEFAULTS, ...(raw || {})};
    s.cfTheme = ['light','dark','custom'].includes(s.cfTheme) ? s.cfTheme : DEFAULTS.cfTheme;
    s.cfCustomBackground = validHex(s.cfCustomBackground, DEFAULTS.cfCustomBackground);
    s.cfCustomText = validHex(s.cfCustomText, DEFAULTS.cfCustomText);
    s.cfCustomAccent = validHex(s.cfCustomAccent, DEFAULTS.cfCustomAccent);

    const themeChanged = initialized && s.cfTheme !== current.cfTheme;
    current = s;
    initialized = true;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && themeChanged && !reduceMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => commitApply(s));
    } else {
      commitApply(s);
    }
  }

  async function readSettings(animate = false) {
    try {
      if (!chrome?.storage?.local) throw new Error('Chrome local storage is unavailable.');
      const data = await chrome.storage.local.get(Object.keys(DEFAULTS));
      apply(data, animate);
    } catch (error) {
      console.error('[CodeForces Themer] Could not read settings; using defaults.', error);
      apply(DEFAULTS, false);
    }
  }

  readSettings(false);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateLogos, {once: true});
  }
  if (chrome?.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (Object.keys(DEFAULTS).some(key => Object.prototype.hasOwnProperty.call(changes, key))) {
        readSettings(true);
      }
    });
  }

  /* Guard against Codeforces replacing document head/style or injecting the header logo late. */
  const observer = new MutationObserver(() => {
    if (document.documentElement && !document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    }
    updateLogos();
  });
  observer.observe(document.documentElement, {childList:true, subtree:true});
})();
