/* CodeForces Themer — popup controller */
'use strict';

(() => {
  const DEFAULTS = Object.freeze({
    cfTheme: 'dark',
    cfCustomBackground: '#1a1a1a',
    cfCustomText: '#e5e5e5',
    cfCustomAccent: '#62b7ff'
  });
  const THEME_ORDER = ['light', 'dark', 'blossom', 'colorblind', 'custom'];
  const VALID_THEMES = [...THEME_ORDER, 'default'];

  const shell = document.getElementById('shell');
  const controls = document.getElementById('theme-controls');
  const notCf = document.getElementById('not-cf');
  const activePill = document.getElementById('active-pill');
  const cards = [...document.querySelectorAll('[data-theme]')];
  const panel = document.getElementById('custom-panel');
  const status = document.getElementById('status');
  const warning = document.getElementById('contrast-warning');
  const fields = {
    cfCustomBackground: document.getElementById('custom-bg'),
    cfCustomText: document.getElementById('custom-text'),
    cfCustomAccent: document.getElementById('custom-accent')
  };
  let settings = {...DEFAULTS};
  let writeQueue = Promise.resolve();
  let colourTimer = null;
  let lastDarkTheme = 'dark';

  const validHex = value => /^#[0-9a-f]{6}$/i.test(value || '');
  function announce(message, isError=false) {
    if (!isError) {
      status.hidden = true;
      status.textContent = '';
      return;
    }
    status.hidden = false;
    status.textContent = message;
  }
  function luminance(hex) {
    const values = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255)
      .map(v => v <= .04045 ? v/12.92 : Math.pow((v+.055)/1.055,2.4));
    return .2126*values[0] + .7152*values[1] + .0722*values[2];
  }
  function contrast(a,b) {
    const x=luminance(a), y=luminance(b);
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
  }
  function updateWarning() {
    const ratio=contrast(settings.cfCustomBackground,settings.cfCustomText);
    const accentRatio=contrast(settings.cfCustomBackground,settings.cfCustomAccent);
    if (ratio < 4.5) {
      warning.hidden=false;
      warning.textContent=`Low text contrast (${ratio.toFixed(1)}:1)`;
    } else if (accentRatio < 3) {
      warning.hidden=false;
      warning.textContent=`Low accent contrast (${accentRatio.toFixed(1)}:1)`;
    } else {
      warning.hidden=true;
      warning.textContent='';
    }
  }
  function positionPill(theme) {
    const idx = THEME_ORDER.indexOf(theme);
    if (idx < 0) {
      activePill.style.opacity = '0';
      return;
    }
    activePill.style.opacity = '1';
    activePill.style.transform = `translateX(calc(${idx * 100}% + ${idx * 6}px))`;
    const glow = theme === 'light'
      ? 'rgba(255,255,255,.72)'
      : theme === 'blossom'
        ? 'rgba(247,173,253,.9)'
        : theme === 'colorblind'
          ? 'rgba(0,158,115,.85)'
          : theme === 'custom'
            ? 'rgba(167,139,250,.85)'
            : 'rgba(99,186,255,.8)';
    activePill.style.borderColor = glow;
    activePill.style.boxShadow = `0 0 14px ${glow.replace(/[\d.]+\)$/, '.28)')}`;
  }
  function triggerThemeAnimation(theme) {
    const card = cards.find(c => c.dataset.theme === theme);
    if (card) {
      card.classList.remove('pop');
      void card.offsetWidth;
      card.classList.add('pop');
    }
    shell.classList.remove('pulse', 'blossom-pulse');
    void shell.offsetWidth;
    shell.classList.add('pulse');
    if (theme === 'blossom') shell.classList.add('blossom-pulse');
  }
  function render() {
    cards.forEach(card => card.setAttribute('aria-pressed',String(card.dataset.theme===settings.cfTheme)));
    positionPill(settings.cfTheme);
    panel.hidden=settings.cfTheme!=='custom';
    Object.entries(fields).forEach(([key,field]) => { field.value=settings[key]; });
    updateWarning();
  }
  async function readSettings() {
    try {
      const stored=await chrome.storage.local.get(Object.keys(DEFAULTS));
      settings={...DEFAULTS,...stored};
      if (!VALID_THEMES.includes(settings.cfTheme)) settings.cfTheme='dark';
      if (settings.cfTheme === 'dark' || settings.cfTheme === 'light') lastDarkTheme = settings.cfTheme;
      Object.keys(fields).forEach(key => { if (!validHex(settings[key])) settings[key]=DEFAULTS[key]; });
      render();
      announce('');
    } catch (error) {
      console.error('[CodeForces Themer] Settings could not be restored.',error);
      announce('Could not load settings.',true);
      render();
    }
  }
  function persist() {
    const snapshot={...settings};
    writeQueue=writeQueue.then(async()=>{
      await chrome.storage.local.set(snapshot);
      announce('');
    }).catch(error=>{
      console.error('[CodeForces Themer] Settings could not be saved.',error);
      announce('Could not save settings.',true);
    });
  }
  function chooseTheme(theme) {
    if (!VALID_THEMES.includes(theme)) return;
    if (theme === 'dark' || theme === 'light') lastDarkTheme = theme;
    settings.cfTheme=theme;
    render();
    triggerThemeAnimation(theme);
    persist();
  }
  cards.forEach(card=>card.addEventListener('click',()=>chooseTheme(card.dataset.theme)));
  Object.entries(fields).forEach(([key,field])=>field.addEventListener('input',()=>{
    settings[key]=validHex(field.value)?field.value:DEFAULTS[key];
    updateWarning();
    clearTimeout(colourTimer);
    colourTimer=setTimeout(()=>persist(),120);
  }));
  window.addEventListener('keydown', (e) => {
    if (controls.hidden) return;
    if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat) return;
    let next = null;
    if (e.code === 'KeyD') next = settings.cfTheme === 'dark' ? 'light' : (settings.cfTheme === 'light' ? 'dark' : (lastDarkTheme === 'dark' ? 'light' : 'dark'));
    else if (e.code === 'Digit1') next = 'blossom';
    else if (e.code === 'Digit2') next = 'colorblind';
    else if (e.code === 'Digit3') next = 'custom';
    else if (e.code === 'KeyR') next = 'default';
    if (!next) return;
    e.preventDefault();
    chooseTheme(next);
  });
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area!=='local') return;
    let changed=false;
    for(const key of Object.keys(DEFAULTS)) {
      if(Object.prototype.hasOwnProperty.call(changes,key)) {
        settings[key]=changes[key].newValue ?? DEFAULTS[key];
        changed=true;
      }
    }
    if(changed) render();
  });
  function isCodeforcesUrl(url) {
    if (!url) return false;
    try {
      const { protocol, hostname } = new URL(url);
      return (protocol === 'https:' || protocol === 'http:') &&
        (hostname === 'codeforces.com' || hostname === 'www.codeforces.com');
    } catch {
      return false;
    }
  }
  async function init() {
    let onCf = false;
    try {
      if (chrome?.tabs?.query) {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        onCf = isCodeforcesUrl(tab?.url);
      } else {
        onCf = true;
      }
    } catch (error) {
      console.error('[CodeForces Themer] Could not check active tab.', error);
      onCf = true;
    }
    controls.hidden = !onCf;
    notCf.hidden = onCf;
    if (onCf) readSettings();
  }
  init();
})();
