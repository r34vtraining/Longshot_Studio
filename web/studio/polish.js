/* H3 Long Shot Studio 0.31.0 — the visual layer, on top of studio.js:
 *   1. line icons in place of the text and emoji symbols on buttons, chips and flags
 *   2. styled tooltips in place of the browser's own (from each element's title)
 *   3. (toasts: in studio.js)
 *   4. motion: new Shot cards and queue rows ease in, an opened card's body unfolds
 *   5. the light that runs round a rendering Shot's border keeps its place when the card is redrawn
 * Nothing here changes what the Studio does: it only redraws what studio.js puts on the page. */
(() => {
  "use strict";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------------------------------------------------------------- 1. icons
  // 24 × 24 line icons, drawn in the style of Lucide (stroke 2, round caps and joins)
  const P = {
    play: '<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.6-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/>',
    back: '<path d="M18 4.5v15a1 1 0 0 1-1.5.86L3.9 12.86a1 1 0 0 1 0-1.72L16.5 3.64A1 1 0 0 1 18 4.5z"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    reroll: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    cw: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    ccw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pencil: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
    plus: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    sound: '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.36 18.36a9 9 0 0 0 0-12.73"/>',
    note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
    download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    eraser: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    max: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    min: '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
    first: '<path d="M19 20 9 12l10-8z"/><path d="M5 19V5"/>',
    last: '<path d="m5 4 10 8-10 8z"/><path d="M19 5v14"/>',
    loop: '<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>',
    layers: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    both: '<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',
    swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    into: '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    away: '<path d="m15 14 5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    updown: '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    chevup: '<path d="m18 15-6-6-6 6"/>',
    chevright: '<path d="m9 18 6-6-6-6"/>',
    cut: '<path d="M12 3v18"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  };
  // the symbol (as studio.js writes it) -> icon; longest first when matching
  const MAP = {
    "❚❚": "pause", "▶": "play", "◀": "back", "■": "stop", "⟳": "reroll", "↻": "cw", "↺": "ccw", "⟲": "ccw",
    "✕": "x", "📌": "pin", "✓": "check", "✎": "pencil", "⊕": "plus", "🔊": "sound", "📝": "note", "✂": "scissors",
    "🖼": "image", "🎞": "film", "⬇": "download", "📁": "folder", "🧹": "eraser", "⚠": "warn", "⛶": "max",
    "⤢": "max", "⤡": "min", "⏮": "first", "⏭": "last", "∞": "loop", "⧉": "layers", "↔": "both", "⇄": "swap",
    "↘": "into", "→": "right", "←": "left", "↑": "up", "↪": "away", "↯": "zap", "♪": "music", "⇅": "updown",
    "📷": "camera", "☕": "coffee", "▾": "down", "▼": "down", "▴": "chevup", "▲": "chevup", "▸": "chevright",
  };
  const KEYS = Object.keys(MAP).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const G = "(?:" + KEYS.join("|") + ")\\uFE0F?";
  const LEAD = new RegExp("^(\\s*)(" + G + ")(\\s*)");
  const TRAIL = new RegExp("(\\s*)(" + G + ")(\\s*)$");
  const ANY = new RegExp(G);
  const HOSTS = "button, .flag, .join-chip, .q-icon, .cn-ico, [role=button], [role=menuitem], summary, .fold, .chev";
  const SKIP = "textarea, input, select, option, pre, code, script, style, [contenteditable], .no-ic";

  function svg(name) {
    const s = document.createElement("span");
    s.className = "ic ic-" + name;
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + P[name] + "</svg>";
    return s;
  }
  const iconOf = (g) => P[MAP[g.replace(/️/g, "")]] ? MAP[g.replace(/️/g, "")] : null;

  /** A text node's leading / trailing symbol (or the cut chip's "|") swapped for its icon. */
  function swapText(node) {
    const host = node.parentElement;
    if (!host || host.closest(SKIP) || !host.closest(HOSTS)) return;
    let t = node.nodeValue;
    if (!t) return;
    // the Cut chip's "| Cut"
    if (host.closest(".join-chip") && /^\s*\|\s/.test(t)) {
      node.nodeValue = t.replace(/^\s*\|\s*/, "");
      host.insertBefore(svg("cut"), node);
      return;
    }
    if (!ANY.test(t)) return;
    const lead = [];
    let m;
    while ((m = LEAD.exec(t)) && iconOf(m[2])) { lead.push(iconOf(m[2])); t = t.slice(m[0].length); }
    let trail = null;
    const e = TRAIL.exec(t);
    if (e && iconOf(e[2]) && e.index > 0) { trail = iconOf(e[2]); t = t.slice(0, e.index); }
    if (!lead.length && !trail) return;
    for (const name of lead) host.insertBefore(svg(name), node);
    if (trail) host.insertBefore(svg(trail), node.nextSibling);
    if (!t) { node.remove(); return; }
    node.nodeValue = (lead.length ? " " : "") + t + (trail ? " " : "");
  }
  function iconsIn(root) {
    if (!root) return;
    if (root.nodeType === 3) { swapText(root); return; }
    if (root.nodeType !== 1 || root.closest && root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue && (ANY.test(n.nodeValue) || n.nodeValue.includes("|"))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    });
    const list = [];
    while (w.nextNode()) list.push(w.currentNode);
    for (const n of list) swapText(n);
  }

  // --------------------------------------------------------------- 2. tooltips
  const TIP = { el: null, owner: null, timer: null, shownAt: 0, hiddenAt: 0 };
  function tipEl() {
    if (!TIP.el) {
      TIP.el = document.createElement("div");
      TIP.el.className = "ls-tip";
      TIP.el.setAttribute("role", "tooltip");
      TIP.el.hidden = true;
    }
    const home = document.fullscreenElement || document.body;
    if (TIP.el.parentNode !== home) home.appendChild(TIP.el);
    return TIP.el;
  }
  function tipText(el) { return el.getAttribute("data-ls-tip") || ""; }
  function take(el) {
    // the browser's own tooltip stays away while ours shows; the title comes back on leave
    const t = el.getAttribute("title");
    if (t && t.trim()) { el.setAttribute("data-ls-tip", t); el.removeAttribute("title"); }
  }
  function giveBack(el) {
    if (!el) return;
    const t = el.getAttribute("data-ls-tip");
    if (t !== null) { if (!el.hasAttribute("title")) el.setAttribute("title", t); el.removeAttribute("data-ls-tip"); }
  }
  function place(el) {
    const tip = tipEl();
    const r = el.getBoundingClientRect();
    tip.style.left = "0px"; tip.style.top = "0px";
    tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight, vw = window.innerWidth, vh = window.innerHeight, gap = 8;
    let top = r.bottom + gap, below = true;
    if (top + h > vh - 6 && r.top - gap - h >= 6) { top = r.top - gap - h; below = false; }
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(6, Math.min(left, vw - w - 6));
    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(Math.max(6, top)) + "px";
    tip.dataset.side = below ? "below" : "above";
  }
  function showTip(el) {
    if (!el.isConnected || TIP.owner !== el) return;
    const text = tipText(el);
    if (!text) return;
    const tip = tipEl();
    tip.textContent = text;
    tip.classList.toggle("long", text.length > 160);
    place(el);
    tip.classList.remove("in"); void tip.offsetWidth; tip.classList.add("in");
    TIP.shownAt = Date.now();
  }
  function hideTip() {
    clearTimeout(TIP.timer);
    if (TIP.el && !TIP.el.hidden) { TIP.el.hidden = true; TIP.hiddenAt = Date.now(); }
    giveBack(TIP.owner);
    TIP.owner = null;
  }
  function hoverTo(el) {
    if (el === TIP.owner) return;
    hideTip();
    if (!el || el.closest(SKIP)) return;
    take(el);
    if (!tipText(el)) return;
    TIP.owner = el;
    // moving from one tooltip to the next shows it at once (as menus do)
    const quick = Date.now() - TIP.hiddenAt < 400;
    TIP.timer = setTimeout(() => showTip(el), quick ? 0 : 450);
  }
  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest && e.target.closest("[title], [data-ls-tip]");
    if (el && el.tagName === "IFRAME") return;
    hoverTo(el || null);
  }, true);
  document.addEventListener("mouseleave", hideTip);
  document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (el && el.matches && el.matches(":focus-visible") && (el.hasAttribute("title") || el.hasAttribute("data-ls-tip"))) hoverTo(el);
  });
  document.addEventListener("focusout", (e) => { if (e.target === TIP.owner) hideTip(); });
  for (const ev of ["mousedown", "wheel", "dragstart"]) document.addEventListener(ev, hideTip, true);
  window.addEventListener("scroll", hideTip, true);
  window.addEventListener("blur", hideTip);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideTip(); }, true);

  // ------------------------------------------------------------ 4. motion
  const seen = { shots: new Set(), jobs: new Set(), open: new Set(), ready: false, entering: new Map() };
  const ENTER_MS = 220;
  /** Ease in (or, redrawn mid-way, carry on from where it was). */
  function enter(el, key, t0) {
    const dt = performance.now() - t0;
    if (dt >= ENTER_MS) { seen.entering.delete(key); return; }
    if (!el.classList.contains("ls-enter")) {
      el.style.animationDelay = dt > 0 ? -Math.round(dt) + "ms" : "";
      el.classList.add("ls-enter");
    }
  }
  function motion() {
    const anim = !REDUCED.matches && seen.ready;
    const shots = document.querySelectorAll(".shot[data-shot]");
    const nowOpen = new Set();
    const fresh = [];
    for (const el of shots) {
      const id = el.getAttribute("data-shot");
      const body = el.querySelector(":scope > .shot-body");
      if (body) nowOpen.add(id);
      if (!seen.shots.has(id)) { fresh.push(el); seen.shots.add(id); }
      else if (anim && body && !seen.open.has(id) && !body.classList.contains("ls-open")) body.classList.add("ls-open");
    }
    // a few new cards ease in (a whole project switching in doesn't)
    if (anim && fresh.length && fresh.length <= 4) for (const el of fresh) seen.entering.set("s:" + el.getAttribute("data-shot"), performance.now());
    seen.open = nowOpen;
    const rows = document.querySelectorAll(".q-row[data-job]");
    const freshRows = [];
    for (const el of rows) {
      const id = el.getAttribute("data-job");
      if (!seen.jobs.has(id)) { freshRows.push(el); seen.jobs.add(id); }
    }
    if (anim && freshRows.length && freshRows.length <= 6) for (const el of freshRows) seen.entering.set("j:" + el.getAttribute("data-job"), performance.now());
    for (const [key, t0] of seen.entering) {
      const el = document.querySelector(key[0] === "s" ? `.shot[data-shot="${CSS.escape(key.slice(2))}"]` : `.q-row[data-job="${CSS.escape(key.slice(2))}"]`);
      if (el) enter(el, key, t0); else seen.entering.delete(key);
    }
  }

  // ---------------------------------------------- 5. the rendering light's place
  // 0.31.3: the light is a short streak that travels the border at an even speed (along the
  // border's own path, so it never whips across a long edge), and it's locked to the page's clock
  // (start time 0), so a card, row or block that's redrawn picks up exactly where its light was.
  const BEAM_SEL = ".shot.rendering, .q-row.st-running, .tl-block.rendering";
  const BEAM_PX_PER_S = 520;
  function beams() {
    for (const ring of document.querySelectorAll(".ls-ring")) {
      if (!ring.parentElement || !ring.parentElement.matches(BEAM_SEL)) ring.remove();
    }
    for (const el of document.querySelectorAll(BEAM_SEL)) {
      let ring = el.querySelector(":scope > .ls-ring");
      if (!ring) {
        ring = document.createElement("span");
        ring.className = "ls-ring";
        ring.setAttribute("aria-hidden", "true");
        ring.innerHTML = '<span class="ls-streak"></span>';
        el.appendChild(ring);
      }
      const streak = ring.firstChild;
      const r = el.getBoundingClientRect();
      const ms = Math.max(1400, Math.round((2 * (r.width + r.height)) / BEAM_PX_PER_S * 10) * 100);
      if (streak.dataset.ms !== String(ms)) { streak.dataset.ms = String(ms); streak.style.animationDuration = ms + "ms"; }
      if (streak.getAnimations) for (const a of streak.getAnimations()) if (a.startTime !== 0) a.startTime = 0;
    }
  }

  // ------------------------------------------------------------- wiring
  let queued = false;
  const pending = new Set();
  function flush() {
    queued = false;
    const roots = [...pending];
    pending.clear();
    for (const r of roots) if (r.isConnected) iconsIn(r);
    motion();
    beams();
    // the element under the pointer was redrawn: its title is on the new one
    if (TIP.owner && !TIP.owner.isConnected) hideTip();
  }
  const mo = new MutationObserver((records) => {
    for (const rec of records) {
      if (rec.type === "characterData") pending.add(rec.target);
      else for (const n of rec.addedNodes) {
        if (n.nodeType === 1 && n.classList && (n.classList.contains("ic") || n.classList.contains("ls-tip") || n.classList.contains("ls-ring"))) continue;
        if (n.nodeType === 1 || n.nodeType === 3) pending.add(n);
      }
    }
    if (pending.size && !queued) { queued = true; requestAnimationFrame(flush); }
  });
  function start() {
    iconsIn(document.body);
    motion();
    beams();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(() => { seen.ready = true; }, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
