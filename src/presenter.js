import { codeModal, openCodeModal, closeCodeModal, escapeHtml } from './code.js';
import teachingPace from './teachingPace.js';
import { slides } from './lessons.js';
import PRESENTER_CSS from './styles/presenter.css' with { type: 'text' };

export function createPresenter({ state, showSlide, handleKeys, toggleMap, audience }) {
  let presenter = null;
  // 6. In-Page Speaker Script Drawer (S / ห) + Interactive 2-Screen Presenter Mode (P / ย)
  const scriptDrawer = document.getElementById('script-drawer');
  const scriptBody = document.getElementById('script-drawer-body');
  const scriptTitle = document.getElementById('script-drawer-title');
  const scriptWallClock = document.getElementById('sd-wall-time');
  const scriptAllClock = document.getElementById('sd-all-time');
  const scriptSlideClock = document.getElementById('sd-slide-time');
  const scriptNotice = document.getElementById('script-notice');
  const scriptAudBar = document.getElementById('sd-aud-bar');
  let drawerOpenedAt = null,
    drawerTimer = null,
    drawerAudUnsub = null,
    scriptFontSize = 18,
    presenterFontSize = 20;

  function formatWallClock(d) {
    return (
      String(d.getHours()).padStart(2, '0') +
      ':' +
      String(d.getMinutes()).padStart(2, '0') +
      ':' +
      String(d.getSeconds()).padStart(2, '0')
    );
  }

  function formatScriptHtml(slide) {
    const pace = slide.dataset.paced && teachingPace[slide.id];
    let raw = slide.dataset.notes;
    // Keep the original timings in alternate decks. The main deck has one schedule.
    if (pace && raw) {
      raw = raw.replace(/^(\[(?:คิวหน้าห้อง|คิวคลิก)\] *)?\[?\d{2}[.:]\d{2}–\d{2}[.:]\d{2}\]? *(?:· *)?/gm, '$1');
    }
    const clean = (raw || 'ยังไม่มีบทพูดสำหรับหน้านี้').trim();
    const lines = clean.split('\n');
    const cues = [],
      paras = [];
    let cur = [];
    const flush = () => {
      if (cur.length) {
        paras.push(cur.join('\n'));
        cur = [];
      }
    };
    lines.forEach((ln) => {
      const t = ln.trim();
      if (!t) {
        flush();
        return;
      }
      if (/^\*\*\[(?:คิวคลิก|คิวหน้าห้อง)\]\*\*/.test(t) || /^\[(?:คิวคลิก|คิวหน้าห้อง)\]/.test(t)) {
        flush();
        cues.push(t.replace(/^\*\*/, '').replace(/\*\*/, ''));
      } else {
        cur.push(t.replace(/^"+|"+$/g, ''));
      }
    });
    flush();
    const fmtInline = (txt) => {
      let s = escapeHtml(txt);
      s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      s = s.replace(
        /(\[(?:คิวคลิก|คิวหน้าห้อง|คลิก[^\]]*|กด[^\]]*|ชี้[^\]]*|ลาก[^\]]*)\])/g,
        '<span class="script-cue">$1</span>',
      );
      return s.replace(/\n/g, '<br>');
    };
    let htmlOut = pace
      ? '<div class="script-cue-box"><strong>' + escapeHtml(pace.label) +
        '</strong>' + (pace.duration ? ' · <b data-pace-clock></b>' : '') +
        '<br>' + escapeHtml(pace.cue) + '</div>'
      : '';
    if (cues.length) {
      htmlOut += `<div class="script-cue-box">${cues.map(fmtInline).join('<br>')}</div>`;
    }
    htmlOut += paras.map((p) => `<p>${fmtInline(p)}</p>`).join('');
    return htmlOut;
  }

  function tickPace(root, now) {
    const clock = root?.querySelector('[data-pace-clock]');
    if (!clock) return;
    const duration = teachingPace[slides[state.index].id]?.duration;
    if (!duration) return;
    const remaining = duration * 60000 - (now - state.lastSlideChange);
    clock.textContent = (remaining < 0 ? 'เกิน ' : 'เหลือ ') + elapsed(Math.abs(remaining));
  }

  function tickDrawerClock() {
    if (!drawerOpenedAt || scriptDrawer.hidden) return;
    const now = new Date();
    tickPace(scriptBody, now);
    if (scriptWallClock) scriptWallClock.textContent = formatWallClock(now) + ' น.';
    scriptAllClock.textContent = 'รวม ' + elapsed(now.getTime() - drawerOpenedAt);
    scriptSlideClock.textContent = 'หน้านี้ ' + elapsed(now.getTime() - state.lastSlideChange);
  }

  function refreshScriptDrawer() {
    if (!scriptDrawer || scriptDrawer.hidden) return;
    const sl = slides[state.index];
    const h1El = sl.querySelector('h1');
    const h1 = (h1El?.getAttribute('aria-label') || h1El?.textContent || sl.id).replace(/\s+/g, ' ').trim();
    scriptTitle.textContent = `บทพูดวิทยากร · หน้า ${state.index + 1} / ${slides.length} · ${h1}`;
    scriptBody.innerHTML = formatScriptHtml(sl);
    scriptBody.scrollTop = 0;
    tickDrawerClock();
  }

  function toggleScriptDrawer(forceState) {
    const willOpen = typeof forceState === 'boolean' ? forceState : scriptDrawer.hidden;
    scriptDrawer.hidden = !willOpen;
    if (willOpen) {
      if (!drawerOpenedAt) drawerOpenedAt = Date.now();
      if (!drawerTimer) drawerTimer = setInterval(tickDrawerClock, 1000);
      if (scriptNotice) scriptNotice.textContent = '';
      if (audience && scriptAudBar && !drawerAudUnsub) {
        drawerAudUnsub = audience.subscribe((snap) => {
          if (scriptDrawer.hidden) return;
          scriptAudBar.innerHTML = audience.renderPresenterHtml(snap);
        });
      }
      refreshScriptDrawer();
    } else {
      clearInterval(drawerTimer);
      drawerTimer = null;
      if (drawerAudUnsub) {
        drawerAudUnsub();
        drawerAudUnsub = null;
      }
    }
  }

  if (scriptAudBar) {
    scriptAudBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-aud-jump]');
      if (btn) showSlide(Number(btn.dataset.audJump));
    });
  }
  const sdAudBtn = document.getElementById('sd-aud-btn');
  if (sdAudBtn && audience) {
    sdAudBtn.addEventListener('click', () => audience.toggle());
  }

  document.getElementById('sd-close-btn').addEventListener('click', () => toggleScriptDrawer(false));
  document.getElementById('sd-font-inc').addEventListener('click', () => {
    scriptFontSize = Math.min(26, scriptFontSize + 2);
    scriptBody.style.setProperty('--script-fs', scriptFontSize + 'px');
  });
  document.getElementById('sd-font-dec').addEventListener('click', () => {
    scriptFontSize = Math.max(12, scriptFontSize - 2);
    scriptBody.style.setProperty('--script-fs', scriptFontSize + 'px');
  });
  document.getElementById('sd-popout-btn').addEventListener('click', () => openPresenterPopup());
  const hudPopBtn = document.getElementById('hud-pop-btn');
  if (hudPopBtn) hudPopBtn.addEventListener('click', () => openPresenterPopup());

  function elapsed(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function tickPresenter() {
    if (!presenter) return;
    if (presenter.popup.closed) {
      clearInterval(presenter.timer);
      if (presenter.observer) presenter.observer.disconnect();
      presenter = null;
      return;
    }
    const now = new Date(),
      doc = presenter.popup.document;
    tickPace(doc.getElementById('p-notes'), now);
    const wallEl = doc.getElementById('p-wall-time');
    if (wallEl) wallEl.textContent = formatWallClock(now);
    doc.getElementById('p-all-time').textContent = elapsed(now.getTime() - presenter.openedAt);
    doc.getElementById('p-slide-time').textContent = elapsed(now.getTime() - state.lastSlideChange);
  }
  function fitPreview(f) {
    const m = f.querySelector('.p-mat');
    if (m) m.style.setProperty('--zoom', f.clientWidth / 960);
  }
  function setPreview(f, sl) {
    const doc = f.ownerDocument;
    if (!sl) {
      const m = doc.createElement('p');
      m.className = 'p-ending';
      m.textContent = 'จบชุดสไลด์';
      f.replaceChildren(m);
      return;
    }
    const mat = doc.createElement('div');
    mat.className = 'p-mat';
    const p = doc.importNode(sl, true);
    p.hidden = false;
    p.classList.remove('scene-on');
    // Preserve live input values (range sliders, etc.)
    const liveInputs = sl.querySelectorAll('input,select,textarea');
    const cloneInputs = p.querySelectorAll('input,select,textarea');
    liveInputs.forEach((inp, i) => {
      if (cloneInputs[i]) {
        cloneInputs[i].value = inp.value;
        if (inp.type === 'checkbox' || inp.type === 'radio') cloneInputs[i].checked = inp.checked;
      }
    });
    mat.append(p);
    f.replaceChildren(mat);
    fitPreview(f);
  }

  // Live in-place patch while dragging a slider in Presenter Window so mouse drag is never interrupted
  function syncPreviewInPlace() {
    if (!presenter || presenter.popup.closed) return;
    const liveSlide = slides[state.index];
    const pCur = presenter.popup.document.getElementById('p-current');
    if (!pCur || !liveSlide) return;
    liveSlide.querySelectorAll('[id]').forEach((liveEl) => {
      const cloneEl = pCur.querySelector('#' + CSS.escape(liveEl.id));
      if (!cloneEl || cloneEl.tagName === 'INPUT') return;
      cloneEl.setAttribute('class', liveEl.getAttribute('class') || '');
      if (liveEl.hasAttribute('style')) cloneEl.setAttribute('style', liveEl.getAttribute('style'));
      else cloneEl.removeAttribute('style');
      ['fill', 'stroke', 'opacity', 'points', 'cx', 'cy', 'x2', 'y2', 'width'].forEach((a) => {
        if (liveEl.hasAttribute(a)) cloneEl.setAttribute(a, liveEl.getAttribute(a));
      });
      if (
        liveEl.children.length === 0 &&
        cloneEl.children.length === 0 &&
        cloneEl.textContent !== liveEl.textContent
      ) {
        cloneEl.textContent = liveEl.textContent;
      }
    });
  }

  // Resolve a clicked/dragged element inside #p-current back to the exact live element in slides[state.index]
  function findLiveTarget(cloneEl, pCur) {
    const liveSlide = slides[state.index];
    if (!liveSlide || !cloneEl) return null;
    const interactiveSel =
      'button,input,select,textarea,[role="button"],.wire-item,.bb-hole,.quiz-card,.step-pill,[data-pin-callout],[data-reveal-btn],[data-open-code],[data-circuit-mode],[data-hyst-mode],[data-hstep],[data-temp-th],[data-ldr-preset]';
    const target = cloneEl.closest(interactiveSel);
    if (!target || !pCur.contains(target)) return null;
    if (target.id) {
      const byId = liveSlide.querySelector('#' + CSS.escape(target.id));
      if (byId) return byId;
    }
    const allClones = [...pCur.querySelectorAll(interactiveSel)];
    const allLives = [...liveSlide.querySelectorAll(interactiveSel)];
    const pos = allClones.indexOf(target);
    if (pos >= 0 && allLives[pos] && allLives[pos].tagName === target.tagName) return allLives[pos];
    return null;
  }

  function attachPresenterObserver() {
    if (!presenter || presenter.popup.closed) return;
    if (presenter.observer) presenter.observer.disconnect();
    const liveSlide = slides[state.index];
    if (!liveSlide) return;
    presenter.observer = new MutationObserver(() => {
      if (!presenter || presenter.popup.closed) return;
      if (presenter.dragging) {
        syncPreviewInPlace();
        return;
      }
      clearTimeout(presenter.syncTimer);
      presenter.syncTimer = setTimeout(() => {
        if (!presenter || presenter.popup.closed || presenter.dragging) return;
        const doc = presenter.popup.document;
        setPreview(doc.getElementById('p-current'), slides[state.index]);
      }, 35);
    });
    presenter.observer.observe(liveSlide, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
  }

  function refreshPresenter() {
    refreshScriptDrawer();
    if (!presenter) return;
    if (presenter.popup.closed) {
      tickPresenter();
      return;
    }
    const doc = presenter.popup.document;
    const curSlide = slides[state.index],
      nextSlide = slides[state.index + 1];
    doc.getElementById('p-at').textContent = state.index + 1 + ' / ' + slides.length;
    const actEl = doc.getElementById('p-act');
    if (actEl) actEl.textContent = curSlide.dataset.act || '';
    const notesEl = doc.getElementById('p-notes');
    notesEl.innerHTML = formatScriptHtml(curSlide);
    tickPace(notesEl, Date.now());
    notesEl.scrollTop = 0;
    const nextTitleEl = doc.getElementById('p-next-title');
    if (nextTitleEl) {
      if (nextSlide) {
        const nh = nextSlide.querySelector('h1');
        nextTitleEl.textContent = (nh?.getAttribute('aria-label') || nh?.textContent || nextSlide.id)
          .replace(/\s+/g, ' ')
          .trim();
      } else {
        nextTitleEl.textContent = 'จบชุดสไลด์แล้ว';
      }
    }
    const codeBtn = doc.getElementById('p-code-btn');
    if (codeBtn) {
      const cf = curSlide.dataset.codeFile || '';
      codeBtn.hidden = !cf;
      codeBtn.dataset.cf = cf;
    }
    setPreview(doc.getElementById('p-current'), curSlide);
    setPreview(doc.getElementById('p-next'), nextSlide);
    attachPresenterObserver();
    tickPresenter();
  }

  function openPresenterPopup() {
    if (presenter && !presenter.popup.closed) {
      presenter.popup.focus();
      return;
    }
    const popup = window.open('', 'ComcampPresenter', 'popup,width=1240,height=780');
    if (!popup) {
      toggleScriptDrawer(true);
      if (scriptNotice)
        scriptNotice.textContent = 'เบราว์เซอร์บล็อก Pop-up — กดอนุญาต Pop-up หรืออ่านบทพูดจากแถบนี้ได้เลยครับ';
      return;
    }
    const doc = popup.document;
    doc.open();
    doc.write(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>ComCamp #25 · หน้าจอวิทยากร (2 จอ)</title></head><body>
  <div class="presenter">
    <header class="p-topbar">
      <div class="p-pos">
        <strong id="p-at">1 / 44</strong>
        <span id="p-act"></span>
      </div>
      <div class="p-clocks">
        <div class="p-wall-pill"><small>เวลาตอนนี้</small><output id="p-wall-time">--:--:--</output></div>
        <div class="p-timer-mini">
          <span>รวม <output id="p-all-time">00:00</output></span>
          <span>หน้านี้ <output id="p-slide-time">00:00</output></span>
        </div>
      </div>
      <div class="p-tools">
        <button type="button" class="p-ctl" id="p-map-btn">สารบัญ</button>
        <button type="button" class="p-ctl" id="p-code-btn" hidden>โค้ดเต็ม</button>
        <button type="button" class="p-ctl" id="p-theme-btn">โหมดมืด</button>
      </div>
    </header>
    <div class="p-main">
      <div class="p-left">
        <section class="p-card">
          <div class="p-card-head">
            <h2>กำลังฉาย (คลิก / ลากเล่นได้เลย)</h2>
            <span class="p-live-badge">● ซิงก์สดกับจอใหญ่</span>
          </div>
          <div class="p-frame p-interactive" id="p-current"></div>
        </section>
        <div class="p-big-nav">
          <button type="button" class="p-nav-big" id="p-prev-btn">← หน้าก่อนหน้า</button>
          <button type="button" class="p-nav-big primary" id="p-next-btn">หน้าถัดไป →</button>
        </div>
        <div class="p-next-row" id="p-next-row" title="คลิกเพื่อไปสไลด์ถัดไป">
          <div class="p-frame" id="p-next"></div>
          <div class="p-next-meta">
            <small>สไลด์ถัดไป (คลิกเพื่อเลื่อนหน้า)</small>
            <strong id="p-next-title">-</strong>
          </div>
        </div>
      </div>
      <section class="p-script-col">
        <div class="p-script-head">
          <h2>บทพูดวิทยากร</h2>
          <div class="p-tools">
            <button type="button" class="p-ctl" id="p-fs-dec" title="ลดขนาดตัวอักษร">A−</button>
            <button type="button" class="p-ctl" id="p-fs-inc" title="เพิ่มขนาดตัวอักษร">A+</button>
          </div>
        </div>
        <div class="p-notes-body" id="p-notes"></div>
      </section>
    </div>
  </div></body></html>`);
    doc.close();
    const stylesheet = doc.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = document.querySelector('link[rel="stylesheet"]').href;
    doc.head.append(stylesheet);
    const st = doc.createElement('style');
    st.textContent = PRESENTER_CSS;
    doc.head.append(st);
    presenter = {
      popup,
      openedAt: Date.now(),
      timer: setInterval(tickPresenter, 1000),
      observer: null,
      syncTimer: null,
      dragging: false,
    };

    // Wire presenter navigation & theme buttons
    doc.getElementById('p-prev-btn').addEventListener('click', () => showSlide(state.index - 1));
    doc.getElementById('p-next-btn').addEventListener('click', () => showSlide(state.index + 1));
    doc.getElementById('p-next-row').addEventListener('click', () => showSlide(state.index + 1));
    doc.getElementById('p-map-btn').addEventListener('click', () => {
      toggleMap();
    });
    doc.getElementById('p-code-btn').addEventListener('click', () => {
      const cf = slides[state.index].dataset.codeFile;
      if (!cf) return;
      if (codeModal.hidden) openCodeModal(cf);
      else closeCodeModal();
    });
    doc.getElementById('p-theme-btn').addEventListener('click', () => {
      const dark = doc.body.classList.toggle('p-dark');
      doc.getElementById('p-theme-btn').textContent = dark ? 'โหมดสว่าง' : 'โหมดมืด';
    });
    doc.getElementById('p-fs-inc').addEventListener('click', () => {
      presenterFontSize = Math.min(30, presenterFontSize + 2);
      doc.getElementById('p-notes').style.setProperty('--p-fs', presenterFontSize + 'px');
    });
    doc.getElementById('p-fs-dec').addEventListener('click', () => {
      presenterFontSize = Math.max(14, presenterFontSize - 2);
      doc.getElementById('p-notes').style.setProperty('--p-fs', presenterFontSize + 'px');
    });

    // Interactive Event Forwarding from #p-current -> Live Projector Slide!
    const pCur = doc.getElementById('p-current');
    pCur.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'range') presenter.dragging = true;
    });
    doc.addEventListener('pointerup', () => {
      if (presenter && presenter.dragging) {
        presenter.dragging = false;
        setPreview(pCur, slides[state.index]);
      }
    });
    pCur.addEventListener('input', (e) => {
      const liveEl = findLiveTarget(e.target, pCur);
      if (!liveEl) return;
      liveEl.value = e.target.value;
      liveEl.dispatchEvent(new Event('input', { bubbles: true }));
      syncPreviewInPlace();
    });
    pCur.addEventListener('click', (e) => {
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'range') return;
      const liveEl = findLiveTarget(e.target, pCur);
      if (!liveEl) return;
      e.preventDefault();
      if (typeof liveEl.click === 'function') liveEl.click();
      else liveEl.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      setTimeout(() => {
        if (presenter && !presenter.popup.closed && !presenter.dragging)
          setPreview(pCur, slides[state.index]);
      }, 30);
    });

    popup.addEventListener('resize', () => doc.querySelectorAll('.p-frame').forEach(fitPreview));
    doc.addEventListener('keydown', handleKeys);
    toggleScriptDrawer(false);
    refreshPresenter();
    popup.focus();
  }

  window.addEventListener('pagehide', () => {
    if (presenter && !presenter.popup.closed) presenter.popup.close();
  });
  return { scriptDrawer, toggleScriptDrawer, openPresenterPopup, refreshPresenter };
}
