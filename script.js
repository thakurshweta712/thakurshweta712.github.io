const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const pad2 = (n) => String(n).padStart(2, "0");

/* =========================================================
   1 · Hero ID card — pendulum physics (drag to swing)
   ========================================================= */
(() => {
  const lanyard = $("#lanyard");
  const card = $("#card");
  if (!lanyard || !card) return;

  let angle = 0, velocity = reduceMotion ? 0 : 1.3;
  let dragging = false, dragTarget = 0, mouseNudge = 0;
  const STIFFNESS = 0.012, DAMPING = 0.985, MAX = 55;

  const pivot = () => { const r = lanyard.getBoundingClientRect(); return { x: r.left, y: r.top }; };
  const angleFrom = (x, y) => {
    const p = pivot();
    const deg = (Math.atan2(x - p.x, y - p.y) * 180) / Math.PI;
    return Math.max(-MAX, Math.min(MAX, -deg));
  };

  // A real drag (not just a click) sends the visitor on to The work
  let start = null, travelled = 0;
  const DRAG_TO_WORK = 40; // px

  card.addEventListener("pointerdown", (e) => {
    dragging = true; card.classList.add("dragging");
    card.setPointerCapture(e.pointerId);
    dragTarget = angleFrom(e.clientX, e.clientY);
    start = { x: e.clientX, y: e.clientY }; travelled = 0;
  });
  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dragTarget = angleFrom(e.clientX, e.clientY);
    travelled = Math.max(travelled, Math.hypot(e.clientX - start.x, e.clientY - start.y));
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false; card.classList.remove("dragging");
    if (e.type === "pointerup" && travelled > DRAG_TO_WORK) {
      // let the card swing free for a beat, then head to the work
      setTimeout(() => $("#work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }), 350);
    }
  };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  window.addEventListener("pointermove", (e) => {
    if (dragging || reduceMotion) return;
    mouseNudge = Math.max(-4, Math.min(4, -(e.clientX - pivot().x) / 120));
  });

  (function tick() {
    if (dragging) {
      const prev = angle;
      angle += (dragTarget - angle) * 0.35;
      velocity = angle - prev;
    } else {
      velocity += (mouseNudge - angle) * STIFFNESS;
      velocity *= DAMPING;
      angle += velocity;
    }
    lanyard.style.transform = `rotate(${angle}deg)`;
    card.style.transform = `translateX(-50%) rotate(${-velocity * 2}deg)`;
    requestAnimationFrame(tick);
  })();
})();

/* =========================================================
   2 · Toast + Listen buttons (voice notes from /audio/)
   ========================================================= */
const toast = (() => {
  const el = $("#toast");
  let t;
  return (msg) => {
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(t);
    t = setTimeout(() => el.classList.remove("show"), 2600);
  };
})();

(() => {
  let current = null; // { audio, btn }

  const stop = () => {
    if (!current) return;
    current.audio.pause();
    current.btn.classList.remove("playing");
    current.btn.style.removeProperty("--p");
    current = null;
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".listen");
    if (!btn) return;
    e.stopPropagation();
    if (current && current.btn === btn) { stop(); return; }
    stop();

    const src = btn.dataset.audio;
    if (!src) { toast("Shweta is still recording this one"); return; }

    const audio = new Audio(src);
    let failed = false;
    const fail = () => {
      if (failed) return;
      failed = true;
      if (current && current.audio === audio) stop();
      toast("Shweta is still recording this one");
    };
    audio.addEventListener("error", fail);
    audio.addEventListener("timeupdate", () => {
      if (audio.duration) btn.style.setProperty("--p", (audio.currentTime / audio.duration) * 100);
    });
    audio.addEventListener("ended", stop);
    current = { audio, btn };
    btn.classList.add("playing");
    audio.play().catch(fail);
  });
})();

/* =========================================================
   3 · Journey road — drag handle snaps to 6 stops
   ========================================================= */
(() => {
  const stops = window.JOURNEY || [];
  const road = $("#road");
  if (!road || !stops.length) return;

  const svg = $("#road-svg"), path = $("#road-path");
  const pinsEl = $("#road-pins"), labelsEl = $("#road-labels");
  const handle = $("#road-handle"), card = $("#stopcard"), pointer = $("#stop-pointer");
  const body = $("#stop-body"), hint = $("#road-hint");
  const ROAD_TOP = 400; // must match .road__svg top in styles.css
  const list = $("#road-list");
  const N = stops.length, MID = 60, AMP = 30;
  let W = 0, xs = [], active = 0, handleX = 0, dragging = false;

  // Pins/labels markup
  pinsEl.innerHTML = stops.map(() => "<i></i>").join("");
  labelsEl.innerHTML = stops
    .map((s, i) => `<button type="button" data-i="${i}"${i === N - 1 ? ' class="is-now"' : ""}><span class="mono">${s.date}</span><b>${s.name}</b></button>`)
    .join("");

  const curveY = (x) => {
    const x0 = xs[0], d = xs[1] - xs[0];
    if (x <= x0 || x >= xs[N - 1]) return MID;
    return MID - AMP * Math.sin((Math.PI * (x - x0)) / d);
  };

  // Keep the card just under the heading: the road moves down for taller cards (and back up for shorter ones)
  const CARD_BOTTOM = 355; // card's bottom edge, measured from the top of .road (590 - 235 in styles.css)
  const GAP = 32;          // space between the heading and the card (short screens: --gap in styles.css)
  function fitCard() {
    if (!road.offsetParent) return;
    const gap = parseFloat(getComputedStyle(road).getPropertyValue("--gap")) || GAP;
    road.style.marginTop = card.offsetHeight - CARD_BOTTOM + gap + "px";
  }

  function layout() {
    W = road.clientWidth;
    if (!W) return;

    const first = (70 / 1248) * W, last = (1178 / 1248) * W;
    xs = stops.map((_, i) => first + (i * (last - first)) / (N - 1));

    let dStr = `M0 ${MID} L${xs[0].toFixed(1)} ${MID}`;
    for (let x = xs[0]; x <= xs[N - 1]; x += 4) dStr += ` L${x.toFixed(1)} ${curveY(x).toFixed(1)}`;
    dStr += ` L${xs[N - 1].toFixed(1)} ${MID} L${W} ${MID}`;
    path.setAttribute("d", dStr);
    svg.setAttribute("viewBox", `0 0 ${W} 120`);

    [...pinsEl.children].forEach((p, i) => (p.style.left = xs[i] + "px"));
    [...labelsEl.children].forEach((b, i) => (b.style.left = xs[i] + "px"));
    // keep first/last labels inside the box
    labelsEl.children[0].style.transform = "translateX(-30%)";
    labelsEl.children[N - 1].style.transform = "translateX(-70%)";

    placeHandle(xs[active], false);
    placeCard();
    fitCard();
  }

  function placeHandle(x, snap) {
    handleX = x;
    handle.classList.toggle("snap", !!snap);
    handle.style.left = x + "px";
    handle.style.top = ROAD_TOP + MID - 24 + (curveY(x) - MID) + "px";
  }

  function placeCard() {
    const cw = card.offsetWidth;
    // centre the card over its stop, but keep it inside the road
    const left = Math.max(0, Math.min(W - cw, xs[active] - cw / 2));
    card.style.left = left + "px";
    pointer.style.left = Math.max(18, Math.min(cw - 38, xs[active] - left - 10)) + "px";
  }

  // Card content for stop i
  function cardHTML(i) {
    const s = stops[i];
    const pills = (s.skills || []).map((k) => `<span${k === s.highlight ? ' class="hl-chip"' : ""}>${k}</span>`).join("");
    return `
      <div class="row-between"><span class="mono mono--soft">${s.meta}</span><span class="mono mono--rose">${i + 1} / ${N}</span></div>
      <h3>${s.title}${s.badge ? ` <span class="stop-badge">${s.badge}</span>` : ""}</h3>
      ${s.intro ? `<p class="stop-intro">${s.intro}</p>` : ""}
      ${s.text ? `<p>${s.text}</p>` : ""}
      ${(s.lines || []).map((l) => `<p><b>${l.k}:</b> ${l.v}</p>`).join("")}
      ${s.bullets ? `<ul class="stop-bullets">${s.bullets.map((l) => `<li><b>${l.k}</b> ${l.v}</li>`).join("")}</ul>` : ""}
      ${s.chips ? `<div class="tl__chips">${s.chips.map((c) => `<span><b>${c.v}</b>${c.l}</span>`).join("")}</div>` : ""}
      ${pills ? `<div class="tl__skills"><span class="mono">SKILLS</span>${pills}</div>` : ""}`;
  }

  function setActive(i, snapHandle = true) {
    active = Math.max(0, Math.min(N - 1, i));
    body.innerHTML = cardHTML(active);
    [...labelsEl.children].forEach((b, j) => b.classList.toggle("active", j === active));
    [...pinsEl.children].forEach((p, j) => p.classList.toggle("passed", j < active));
    if (active > 0 && hint) hint.hidden = true;
    handle.setAttribute("aria-valuenow", active + 1);
    handle.setAttribute("aria-valuetext", `${stops[active].date} · ${stops[active].name}`);
    if (snapHandle) placeHandle(xs[active], true);
    placeCard();
    if (!dragging) fitCard(); // while dragging, the road stays put; it settles on release
    renderList();
  }

  // Drag
  handle.addEventListener("pointerdown", (e) => {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
    handle.style.cursor = "grabbing";
  });
  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const r = road.getBoundingClientRect();
    const x = Math.max(xs[0], Math.min(xs[N - 1], e.clientX - r.left));
    placeHandle(x, false);
    let nearest = 0;
    xs.forEach((sx, i) => { if (Math.abs(sx - x) < Math.abs(xs[nearest] - x)) nearest = i; });
    if (nearest !== active) setActive(nearest, false);
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    handle.style.cursor = "";
    placeHandle(xs[active], true);
    fitCard();
  };
  handle.addEventListener("pointerup", end);
  handle.addEventListener("pointercancel", end);

  // Keyboard
  handle.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") setActive(active + 1);
    else if (k === "ArrowLeft" || k === "ArrowDown") setActive(active - 1);
    else if (k === "Home") setActive(0);
    else if (k === "End") setActive(N - 1);
    else return;
    e.preventDefault();
  });

  // Click a stop label
  labelsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setActive(+b.dataset.i);
  });

  // Mobile: vertical list with the card under the selected stop
  function renderList() {
    list.innerHTML = stops
      .map((s, i) => `<li class="${i === active ? "active" : ""}">
        <button type="button" data-i="${i}"><span class="mono">${s.date}</span><b>${s.name}</b></button>
        ${i === active ? `<div class="stopcard">${cardHTML(i)}</div>` : ""}
      </li>`)
      .join("");
  }
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setActive(+b.dataset.i);
  });

  window.addEventListener("resize", layout);
  if (document.fonts) document.fonts.ready.then(layout);
  layout();
  setActive(0);
})();

/* =========================================================
   3b · Shared builders for story pages (Right now + The work)
   ========================================================= */
const flipInEl = (el) => { el.classList.remove("flip-in"); void el.offsetWidth; el.classList.add("flip-in"); };
const bringIntoView = (el) => {
  const top = el.getBoundingClientRect().top;
  if (top < 60 || top > window.innerHeight * 0.45) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
};

const skillsHTML = (skills, hl, withLabel = true) =>
  skills && skills.length
    ? `<div class="tl__skills">${withLabel ? `<span class="mono">SKILLS</span>` : ""}${skills
        .map((k) => `<span${k === hl ? ' class="hl-chip"' : ""}>${k}</span>`)
        .join("")}</div>`
    : "";
const chipsHTML = (chips) =>
  chips && chips.length ? `<div class="tl__chips">${chips.map((c) => `<span><b>${c.v}</b>${c.l}</span>`).join("")}</div>` : "";
const closeBtnHTML = `<button class="story__back story__close" type="button" data-act="back"><svg><use href="#i-x"/></svg>Close</button>`;
// Voice notes are hidden for now. Set to true to bring back every "Hear it from me" button.
const SHOW_VOICE_NOTES = false;
const listenPillHTML = (src, note = "1-minute voice note") => !SHOW_VOICE_NOTES ? "" : `
  <button class="listen listen--pill" data-audio="${src || ""}" type="button">
    <span class="listen__btn"><svg><use href="#i-headphones"/></svg></span>
    <span class="listen__text"><b>Hear it from me</b><small>${note}</small></span>
  </button>`;
const markHTML = (kind) => `<span class="tl__mark tl__mark--${kind}">${kind === "done" ? `<svg><use href="#i-check"/></svg>` : ""}</span>`;
const postHTML = (url, label = "Read the LinkedIn post") =>
  url
    ? `<a class="postchip" href="${url}" target="_blank" rel="noopener"><span class="li-badge">in</span>${label}<svg><use href="#i-arrow-ur"/></svg></a>`
    : `<button class="postchip" type="button" data-soon><span class="li-badge">in</span>${label}<svg><use href="#i-arrow-ur"/></svg></button>`;
const stagebarHTML = (stages, key) =>
  `<ol class="stagebar" style="--n:${stages.length}">${stages.map((s) => `<li class="${s.status}"><span>${s[key]}</span></li>`).join("")}</ol>`;

// A project's full story (Georgia DOT etc.). `scope` keeps ids unique when the same story is on the page twice.
function projectStoryHTML(p, i, N, scope) {
  const s = p.story;
  const num = `${pad2(i + 1)} / ${pad2(N)}  ·  ${p.dates}`;
  const kpis = s ? s.kpis : p.metrics;
  const stepId = (k) => `${scope}-${p.id}-${k}`;

  const timeline = s
    ? `<p class="story__label">HOW IT UNFOLDED</p>
       <ol class="tl">
        ${s.timeline.map((t, k) => `
          <li class="${t.kind}" id="${stepId(k)}">
            ${markHTML(t.kind)}
            <p class="tl__label">${t.label}</p>
            <h4 class="tl__title">${t.title}</h4>
            ${t.text ? `<p class="tl__text">${t.text}</p>` : ""}
            ${t.situation ? `<p class="tl__text"><b>The situation:</b> ${t.situation}</p>` : ""}
            ${t.role ? `<p class="tl__text"><b>My role:</b> ${t.role}</p>` : ""}
            ${t.outcome ? `<p class="tl__text"><b>Outcome:</b> ${t.outcome}</p>` : ""}
            ${t.note ? `<div class="tl__note"><p class="tl__note-label">✦ ${t.note.label}</p><p>${t.note.text}</p></div>` : ""}
            ${chipsHTML(t.chips)}
            ${skillsHTML(t.skills, t.highlight)}
          </li>`).join("")}
       </ol>`
    : `<p class="story__label">HOW IT UNFOLDED</p>
       <div class="story__soon"><b>Full story coming soon</b>Shweta is still writing up how this project unfolded: the starting point, each step, the outcome and the skills behind it.</div>`;

  const toc = s && s.timeline.length > 1
    ? `<div class="sidebox toc">
        <div class="toc__head"><span>On this page</span><span class="toc__count">1 / ${s.timeline.length}</span></div>
        <ol class="toc__list">${s.timeline.map((t, k) => `<li${k ? "" : ' class="active"'}><button type="button" data-jump="${stepId(k)}">${t.title}</button></li>`).join("")}</ol>
      </div>`
    : "";

  const side = s
    ? `<aside class="side">
        ${toc}
        <div class="sidebox sidebox--rose"><div class="sidebox__head"><i><svg><use href="#i-user"/></svg></i>My role</div><p class="sidebox__big">${s.role}</p></div>
        <div class="sidebox"><div class="sidebox__head"><i><svg><use href="#i-team"/></svg></i>Team</div><ul class="pills">${s.team.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        <div class="sidebox"><div class="sidebox__head"><i><svg><use href="#i-building"/></svg></i>Client</div><p class="sidebox__name">${s.client.name}</p>${s.client.meta ? `<p class="sidebox__meta">${s.client.meta}</p>` : ""}</div>
        <div class="sidebox"><div class="sidebox__head"><i><svg><use href="#i-star"/></svg></i>Top skills</div><ul class="sidebox__list">${s.topSkills.map((t) => `<li>${t}</li>`).join("")}</ul></div>
      </aside>`
    : "";

  return `
    <div class="story__meta">
      <span class="tag">${p.tag}</span>
      <span class="mono mono--soft">${num}</span>
      ${p.inProgress ? `<span class="dot-status"><i></i>In progress</span>` : s ? `<span class="mono mono--soft">Completed</span>` : ""}
      ${closeBtnHTML}
    </div>
    <div class="story__head">
      <div>
        <h3 class="story__name">${p.name}</h3>
        <p class="story__full">${s ? s.fullName : p.subtitle}</p>
      </div>
      ${listenPillHTML(p.audio, `1-minute voice note on ${p.name}`)}
    </div>
    <p class="story__lead">${s ? s.lead : p.summary}</p>
    <ul class="story__kpis" style="grid-template-columns: repeat(${kpis.length}, minmax(0, 1fr))">
      ${kpis.map((k) => `<li><strong>${k.v}</strong><span>${k.l}</span></li>`).join("")}
    </ul>
    <div class="story__cols" ${s ? "" : 'style="grid-template-columns: 1fr"'}>
      <div>${timeline}</div>
      ${side}
    </div>`;
}

// "On this page": highlight the step being read, and jump to a step on click
function updateTocs() {
  document.querySelectorAll(".toc").forEach((toc) => {
    if (!toc.offsetParent) return;
    const btns = [...toc.querySelectorAll("[data-jump]")];
    let a = 0;
    btns.forEach((b, k) => {
      const el = document.getElementById(b.dataset.jump);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) a = k;
    });
    btns.forEach((b, k) => b.parentElement.classList.toggle("active", k === a));
    toc.querySelector(".toc__count").textContent = `${a + 1} / ${btns.length}`;
  });
}
window.addEventListener("scroll", updateTocs, { passive: true });
document.addEventListener("click", (e) => {
  const j = e.target.closest("[data-jump]");
  if (j) {
    const el = document.getElementById(j.dataset.jump);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    return;
  }
  const soon = e.target.closest("[data-soon]");
  if (soon) toast(soon.dataset.soon || "This post is coming soon");
});

/* =========================================================
   3c · Full-screen pop-up shared by every flipped page
   The Close button sits in a sticky bar, so it stays in the
   same spot on screen however far the page is scrolled.
   ========================================================= */
const storyModal = (() => {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.hidden = true;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  const bar = document.createElement("div");
  bar.className = "modal__bar";
  bar.innerHTML = closeBtnHTML;
  const story = document.createElement("div");
  story.className = "story";
  modal.append(bar, story);
  document.body.appendChild(modal);
  modal.addEventListener("scroll", updateTocs, { passive: true });

  let opener = null, onAction = null, isOpen = false;

  // html: the page; className: extra classes on the page; action: handles data-act buttons other than "back"
  function show(html, className = "", action = null) {
    if (!isOpen) opener = document.activeElement;
    onAction = action;
    story.className = `story ${className}`.trim();
    story.innerHTML = html;
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add("modal-open");
    isOpen = true;
    flipInEl(story);
    bar.querySelector('[data-act="back"]').focus({ preventScroll: true });
    updateTocs();
  }
  function hide() {
    if (!isOpen) return;
    isOpen = false;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) return hide(); // the dark area around the page
    const act = e.target.closest("[data-act]");
    if (!act) return;
    if (act.dataset.act === "back") hide();
    else if (onAction) onAction(act.dataset.act);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen) hide(); });
  return { show, hide };
})();

/* =========================================================
   3c+ · Full-screen slideshow for images (case study mockups)
   Opens over the pop-up. Arrows, ← → keys, swipe/drag and
   dots move between images; Esc or Close returns to the page.
   ========================================================= */
const lightbox = (() => {
  const el = document.createElement("div");
  el.className = "lightbox";
  el.hidden = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Mockup slideshow");
  el.innerHTML = `
    <div class="lightbox__top">
      <p class="lightbox__cap"><span class="lightbox__count"></span><b class="lightbox__title"></b></p>
      <button class="lightbox__close" type="button" aria-label="Close slideshow"><svg><use href="#i-x"/></svg>Close</button>
    </div>
    <div class="lightbox__stage"><div class="lightbox__track"></div></div>
    <button class="lightbox__arrow lightbox__arrow--prev" type="button" aria-label="Previous mockup"><svg><use href="#i-chev-l"/></svg></button>
    <button class="lightbox__arrow lightbox__arrow--next" type="button" aria-label="Next mockup"><svg><use href="#i-chev-r"/></svg></button>
    <div class="lightbox__dots"></div>`;
  document.body.appendChild(el);

  const track = el.querySelector(".lightbox__track"), stage = el.querySelector(".lightbox__stage");
  const dotsBox = el.querySelector(".lightbox__dots");
  const countEl = el.querySelector(".lightbox__count"), titleEl = el.querySelector(".lightbox__title");
  const closeBtn = el.querySelector(".lightbox__close");
  let items = [], i = 0, onClose = null, opener = null;

  function go(n, animate = true) {
    i = (n + items.length) % items.length;
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translateX(${-i * 100}%)`;
    countEl.textContent = `${i + 1} / ${items.length}`;
    titleEl.textContent = items[i].title;
    dotsBox.querySelectorAll("button").forEach((d, k) => d.classList.toggle("on", k === i));
  }

  function open(list, start, closeCb) {
    items = list.filter((m) => m.src);
    if (!items.length) return;
    onClose = closeCb;
    opener = document.activeElement;
    track.innerHTML = items.map((m) => `<figure class="lightbox__slide"><img src="${m.src}" alt="Mockup: ${m.title}" draggable="false" /></figure>`).join("");
    dotsBox.innerHTML = items.map((m, k) => `<button type="button" aria-label="Mockup ${k + 1}: ${m.title}" data-lb="${k}"></button>`).join("");
    el.hidden = false;
    go(Math.max(0, items.indexOf(list[start])), false);
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (el.hidden) return;
    el.hidden = true;
    if (onClose) onClose(i);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  el.querySelector(".lightbox__arrow--prev").addEventListener("click", () => go(i - 1));
  el.querySelector(".lightbox__arrow--next").addEventListener("click", () => go(i + 1));
  closeBtn.addEventListener("click", close);
  dotsBox.addEventListener("click", (e) => { const d = e.target.closest("[data-lb]"); if (d) go(+d.dataset.lb); });
  // clicking the dark space around the image closes it
  stage.addEventListener("click", (e) => { if (!e.target.closest("img") && !moved) close(); });

  // Keys: handled before the pop-up's own Esc, so Esc closes only the slideshow
  window.addEventListener("keydown", (e) => {
    if (el.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); close(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
  }, true);

  // Swipe (touch) or drag (mouse): the image follows the finger, then snaps
  let x0 = null, dx = 0, moved = false;
  stage.addEventListener("pointerdown", (e) => {
    x0 = e.clientX; dx = 0; moved = false;
    track.style.transition = "none";
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (x0 == null) return;
    dx = e.clientX - x0;
    if (Math.abs(dx) > 5) moved = true;
    track.style.transform = `translateX(calc(${-i * 100}% + ${dx}px))`;
  });
  const end = () => {
    if (x0 == null) return;
    x0 = null;
    const w = stage.clientWidth;
    if (Math.abs(dx) > Math.min(80, w * 0.15)) go(i + (dx < 0 ? 1 : -1));
    else go(i);
    setTimeout(() => { moved = false; }, 0);
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);

  return { open, close };
})();

/* =========================================================
   3d · Build cards (side build, Smart Waste): shared by
   "Right now" and "My projects". Each card flips open to
   its full page in the pop-up.
   ========================================================= */
const statusHTML = (inProgress) =>
  inProgress ? `<span class="dot-status"><i></i>In progress</span>` : `<span class="mono mono--soft status-done">Completed</span>`;
const kpiListHTML = (kpis) =>
  `<ul class="nowcard__kpis" style="--n:${kpis.length}">${kpis.map((k) => `<li><strong>${k.v}</strong><span>${k.l}</span></li>`).join("")}</ul>`;
const flipFootHTML = `<div class="nowcard__foot"><span>Flip to see the full story</span><span class="flipbtn"><svg><use href="#i-flip"/></svg></span></div>`;

// Works out the stage progress for a build (SIDE_BUILD or SMART_WASTE)
function buildInfo(b) {
  const doneN = b.stages.filter((s) => s.status === "done").length;
  const cur = b.stages.find((s) => s.status === "now");
  const allDone = doneN === b.stages.length;
  const cardNumbers = b.cardNumbers || [...b.numbers, { v: `${doneN} of ${b.stages.length}`, l: "stages done" }];
  return { doneN, cur, allDone, cardNumbers };
}

// The front of a build card. `key` is what data-open carries.
function buildCardHTML(b, key) {
  const { cur, allDone, cardNumbers } = buildInfo(b);
  return `
    <article class="nowcard nowcard--${b.tint}" data-open="${key}" tabindex="0" role="button" aria-label="${b.name}: flip to see the full story">
      <div class="nowcard__top"><span class="tag tag--glass">${b.tag}</span><span class="mono mono--soft">${b.dates}</span>${statusHTML(b.inProgress)}</div>
      <h3 class="nowcard__title">${b.name}</h3>
      <p class="nowcard__line">${b.cardLine}</p>
      ${stagebarHTML(b.stages, "short")}
      ${cur ? `<p class="now-label">Now: ${cur.short}</p>` : allDone && b.doneLabel ? `<p class="now-label now-label--done">${b.doneLabel}</p>` : ""}
      <p class="nowcard__cap">${allDone ? "SKILLS" : "SKILLS SO FAR"}</p>
      ${skillsHTML(b.skills, b.highlight, false)}
      ${kpiListHTML(cardNumbers)}
      ${flipFootHTML}
    </article>`;
}

// Shared top of a build page: meta row, name + lead, stage box
function buildHeadHTML(b) {
  const { cur, allDone } = buildInfo(b);
  return `
    <div class="story__meta">
      <span class="tag tag--glass">${b.tag}</span>
      <span class="mono mono--soft">${b.metaLine || b.dates}</span>
      ${statusHTML(b.inProgress)}
      ${closeBtnHTML}
    </div>
    <div class="story__head">
      <div class="story__headtext">
        <h3 class="story__name">${b.name}</h3>
        <p class="story__sublead">${b.lead}</p>
      </div>
      ${listenPillHTML(b.audio, b.audioNote)}
    </div>
    <div class="stagebox">
      <div class="row-between"><b>${b.cardLine.replace(/\.$/, "")}</b>${cur ? `<span class="now-label">Now: ${cur.name}</span>` : allDone ? `<b>All stages done</b>` : ""}</div>
      ${stagebarHTML(b.stages, "name")}
    </div>`;
}

// Side build page: a roadmap of stages with LinkedIn posts
function sideStoryHTML(b) {
  const { cardNumbers } = buildInfo(b);
  const roadmap = b.stages.map((s) => `
    <li class="${s.status}">
      ${markHTML(s.status)}
      <h4 class="tl__title tl__title--sm">${s.name}${s.status === "now" ? ` <span class="tl__now">in progress</span>` : ""}</h4>
      ${s.text ? `<p class="tl__text">${s.text}</p>` : ""}
      ${s.text ? `<div class="tl__skills">
        ${(s.chips || []).map((c) => `<span class="mini-kpi"><b>${c.v}</b>${c.l}</span>`).join("")}
        ${(s.skills || []).map((k) => `<span>${k}</span>`).join("")}
        ${"post" in s ? postHTML(s.post) : ""}
      </div>` : ""}
    </li>`).join("");

  return `
    ${buildHeadHTML(b)}
    <div class="story__cols">
      <div>
        <p class="story__label story__label--mono">ROADMAP</p>
        <ol class="tl tl--roadmap">${roadmap}</ol>
      </div>
      <aside class="side">
        <div class="sidebox"><div class="sidebox__head">The numbers</div>
          <ul class="numbers">${cardNumbers.map((k) => `<li><strong>${k.v}</strong><span>${k.l}</span></li>`).join("")}</ul></div>
        <div class="sidebox"><div class="sidebox__head">Skills so far</div><ul class="pills">${b.skills.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        <div class="sidebox"><div class="sidebox__head">Follow the build</div>
          <ul class="follow-list">${b.posts.map((p) => {
            const inner = `<span class="li-badge">in</span><span><b>${p.title}</b><small>${p.text}</small></span><svg><use href="#i-arrow-ur"/></svg>`;
            return `<li>${p.url ? `<a class="follow-item" href="${p.url}" target="_blank" rel="noopener">${inner}</a>` : `<button class="follow-item" type="button" data-soon>${inner}</button>`}</li>`;
          }).join("")}</ul></div>
      </aside>
    </div>`;
}

// Smart Waste page: every stage told as a step, plus numbers, role, skills and recognition
function smartWasteStoryHTML(b) {
  const steps = b.stages.map((s) => `
    <li class="done">
      ${markHTML("done")}
      <p class="tl__label">${s.name} · Done</p>
      <h4 class="tl__title">${s.title}</h4>
      ${s.did ? `<p class="tl__text"><b>${s.didLabel || "What we did"}:</b> ${s.did}</p>` : ""}
      ${s.outcome ? `<p class="tl__text"><b>Outcome:</b> ${s.outcome}</p>` : ""}
      ${chipsHTML(s.chips)}
      ${skillsHTML(s.skills, s.highlight)}
    </li>`).join("");

  return `
    ${buildHeadHTML(b)}
    <div class="story__cols">
      <div>
        <p class="story__label">HOW IT UNFOLDED</p>
        <ol class="tl">${steps}</ol>
      </div>
      <aside class="side">
        <div class="sidebox"><div class="sidebox__head">The numbers</div>
          <ul class="numbers numbers--rows">${b.numbers.map((k) => `<li><strong>${k.v}</strong><span>${k.l}</span></li>`).join("")}</ul></div>
        <div class="sidebox sidebox--mint"><div class="sidebox__head">My role</div><p class="sidebox__role">${b.role}</p></div>
        <div class="sidebox"><div class="sidebox__head">Skills</div><ul class="pills">${b.skills.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        <div class="sidebox"><div class="sidebox__head">Recognition</div><ul class="sidebox__list sidebox__list--sm">${b.recognition.map((t) => `<li>${t}</li>`).join("")}</ul></div>
      </aside>
    </div>`;
}

// Opens any build page by its data-open key
const BUILDS = {
  side: () => storyModal.show(sideStoryHTML(window.SIDE_BUILD), `story--${window.SIDE_BUILD.tint}`),
  waste: () => storyModal.show(smartWasteStoryHTML(window.SMART_WASTE), `story--${window.SMART_WASTE.tint}`)
};

// Click / Enter / Space on any [data-open] card inside `container`
function wireFlipCards(container, openFn) {
  container.addEventListener("click", (e) => {
    const c = e.target.closest("[data-open]");
    if (c) openFn(c.dataset.open);
  });
  container.addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-open]");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFn(c.dataset.open); }
  });
}

/* =========================================================
   3e · Right now — current project + side build
   ========================================================= */
(() => {
  const board = $("#now-board");
  const day = window.RIGHT_NOW, side = window.SIDE_BUILD, projects = window.PROJECTS || [];
  if (!board || !day || !side) return;
  const pi = projects.findIndex((p) => p.id === day.projectId);

  board.innerHTML = `
    <article class="nowcard nowcard--rose" data-open="day" tabindex="0" role="button" aria-label="${projects[pi].name}: flip to see the full story">
      <div class="nowcard__top"><span class="tag tag--glass">${day.tag}</span><span class="mono mono--soft">${day.since}</span>${statusHTML(true)}</div>
      <h3 class="nowcard__title">${day.titleHTML}</h3>
      <p class="nowcard__cap">SKILLS</p>
      ${skillsHTML(day.skills, day.highlight, false)}
      ${kpiListHTML(day.kpis)}
      ${flipFootHTML}
    </article>
    ${buildCardHTML(side, "side")}`;

  wireFlipCards(board, (key) => {
    if (key === "day") storyModal.show(projectStoryHTML(projects[pi], pi, projects.length, "now"), `story--${projects[pi].tint}`);
    else BUILDS[key]();
  });
})();

/* =========================================================
   3f · My projects — side build + Smart Waste
   ========================================================= */
(() => {
  const board = $("#mine-board");
  if (!board || !window.SIDE_BUILD || !window.SMART_WASTE) return;
  board.innerHTML = buildCardHTML(window.SIDE_BUILD, "side") + buildCardHTML(window.SMART_WASTE, "waste");
  wireFlipCards(board, (key) => BUILDS[key]());
})();

/* =========================================================
   3g · Case studies — cards that open their full page
   ========================================================= */
(() => {
  const grid = $("#cases"), list = window.CASE_STUDIES || [];
  if (!grid || !list.length) return;

  const arrowUR = `<svg><use href="#i-arrow-ur"/></svg>`;
  // A LinkedIn link, or a "coming soon" button until the post URL is added
  const liLink = (url, cls, inner) =>
    url
      ? `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${inner}</a>`
      : `<button class="${cls}" type="button" data-soon>${inner}</button>`;

  grid.innerHTML = list.map((c) => `
    <article class="case" data-case="${c.id}" tabindex="0" role="button" aria-label="${c.name}: read the case study">
      <span class="case__art case__art--${c.tint}" aria-hidden="true">${c.letter}</span>
      <div class="case__body">
        <span class="tag tag--yellow">${c.tag}</span>
        <h3 class="case__name">${c.name}</h3>
        <p class="case__desc">${c.summary}</p>
        <div class="case__links">
          <span class="case__link">Read case study →</span>
          ${liLink(c.linkedin, "case__li", `<span class="case__in">in</span>Read on LinkedIn${arrowUR}`)}
        </div>
      </div>
    </article>`).join("");

  function pageHTML(c) {
    const p = c.page;
    const steps = p.steps.map((s) => `
      <li class="done">
        ${markHTML("done")}
        <p class="tl__label">${s.label}</p>
        <h4 class="tl__title">${s.title}</h4>
        ${s.parts.map((x) => `<p class="tl__text"><b>${x.k}:</b> ${x.v}</p>`).join("")}
        ${chipsHTML(s.chips)}
        ${skillsHTML(s.skills, s.highlight)}
      </li>`).join("");

    return `
      <div class="story__meta">
        <span class="tag tag--glass">${c.tag}</span>
        <span class="mono mono--soft">${p.meta}</span>
        <span class="story__on">On LinkedIn</span>
        ${closeBtnHTML}
      </div>
      <div class="story__head">
        <div class="story__headtext">
          <h3 class="story__name">${p.title || c.name}</h3>
          <p class="story__sublead">${p.lead}</p>
        </div>
        <div class="story__pills">
          ${listenPillHTML(p.audio, p.audioNote)}
          ${liLink(c.linkedin, "li-pill", `<span class="li-pill__in">in</span><span><b>${p.linkLabel || "Read the full case study"} ↗</b><small>${p.linkSub || "The original post and slides on LinkedIn"}</small></span>`)}
        </div>
      </div>
      <div class="stagebox">
        <div class="row-between"><b>${p.stageLine}</b><b>All stages done</b></div>
        ${stagebarHTML(p.stages.map((name) => ({ name, status: "done" })), "name")}
      </div>
      <div class="story__cols">
        <div>
          <p class="story__label">HOW I APPROACHED IT</p>
          <ol class="tl">${steps}</ol>
        </div>
        <aside class="side">
          <div class="sidebox"><div class="sidebox__head">${p.numbersTitle}</div>
            <ul class="numbers numbers--rows numbers--lined">${p.numbers.map((k) => `<li><strong>${k.v}</strong><span>${k.l}</span></li>`).join("")}</ul></div>
          ${p.mockups && p.mockups.length ? mockupsHTML(p.mockups) : ""}
          <div class="sidebox sidebox--mint"><div class="sidebox__head">My role</div><p class="sidebox__role sidebox__role--sm">${p.role}</p></div>
          <div class="sidebox"><div class="sidebox__head">Skills</div><ul class="pills">${p.skills.map((t) => `<li>${t}</li>`).join("")}</ul></div>
          ${p.metrics ? `<div class="sidebox"><div class="sidebox__head">Success metrics I'd track</div>
            <ul class="sidebox__list sidebox__list--sm">${p.metrics.map((m) => `<li><b>${m.k}:</b> ${m.v}</li>`).join("")}</ul></div>` : ""}
          <div class="sidebox sidebox--mint"><div class="sidebox__head">Read it on LinkedIn</div>
            ${liLink(c.linkedin, "li-textlink", `<span class="case__in">in</span>${p.sideLinkLabel || "See the full case study"}${arrowUR}`)}
            <p class="sidebox__meta">${p.sourceNote}</p></div>
        </aside>
      </div>`;
  }

  // "Concept mockups": one image at a time, with arrows, dots and swipe.
  // A mockup with no src yet shows a grey placeholder with its title.
  function mockupsHTML(mocks) {
    return `
      <div class="sidebox"><div class="sidebox__head">Concept mockups</div>
        <div class="mock">
          <div class="mock__frame">${mocks.map((m, k) => `
            <figure class="mock__slide"${k ? " hidden" : ""}>${m.src
              ? `<button class="mock__zoom" type="button" data-zoom="${k}" aria-label="Open the ${m.title} mockup full screen"><img src="${m.src}" alt="Mockup: ${m.title}" loading="lazy" /></button>`
              : `<div class="mock__empty">Drop mockup: ${m.title}</div>`}
            </figure>`).join("")}
          </div>
          <div class="mock__nav">
            <button class="mock__btn" type="button" data-mock="-1" aria-label="Previous mockup"><svg><use href="#i-chev-l"/></svg></button>
            <div class="mock__dots">${mocks.map((m, k) => `<button type="button" data-mock-to="${k}" aria-label="Mockup ${k + 1}: ${m.title}"${k ? "" : ' class="on"'}></button>`).join("")}</div>
            <button class="mock__btn" type="button" data-mock="1" aria-label="Next mockup"><svg><use href="#i-chev-r"/></svg></button>
          </div>
          <p class="mock__cap">1 / ${mocks.length} · ${mocks[0].title}</p>
          <p class="sidebox__meta">Swipe or use the arrows · tap a mockup to see it full screen</p>
        </div>
      </div>`;
  }

  function wireMockups(mocks) {
    const box = document.querySelector(".modal .mock");
    if (!box) return;
    const slides = box.querySelectorAll(".mock__slide"), dots = box.querySelectorAll("[data-mock-to]");
    const cap = box.querySelector(".mock__cap");
    let i = 0;
    const go = (n) => {
      i = (n + mocks.length) % mocks.length;
      slides.forEach((s, k) => (s.hidden = k !== i));
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      cap.textContent = `${i + 1} / ${mocks.length} · ${mocks[i].title}`;
    };
    box.addEventListener("click", (e) => {
      const a = e.target.closest("[data-mock]"), d = e.target.closest("[data-mock-to]"), z = e.target.closest("[data-zoom]");
      if (a) go(i + +a.dataset.mock);
      if (d) go(+d.dataset.mockTo);
      // full-screen slideshow; when it closes, the sidebar shows the last mockup viewed
      if (z) lightbox.open(mocks, +z.dataset.zoom, go);
    });
    let x0 = null;
    const frame = box.querySelector(".mock__frame");
    frame.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  function open(id) {
    const c = list.find((x) => x.id === id);
    if (!c) return;
    if (!c.page) return toast(`The ${c.name} case study is coming soon`);
    storyModal.show(pageHTML(c), `story--${c.page.tint || c.tint}`);
    if (c.page.mockups) wireMockups(c.page.mockups);
  }

  grid.addEventListener("click", (e) => {
    if (e.target.closest("a, [data-soon]")) return; // the LinkedIn link does its own thing
    const c = e.target.closest("[data-case]");
    if (c) open(c.dataset.case);
  });
  grid.addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-case]");
    if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(c.dataset.case); }
  });
})();

/* =========================================================
   4 · The work — card row, edge auto-scroll, flip to story
   ========================================================= */
(() => {
  const projects = window.PROJECTS || [];
  const carousel = $("#carousel");
  const knob = $("#toggle-knob"), toggle = knob && knob.parentElement;
  const prevBtn = $("#work-prev"), nextBtn = $("#work-next");
  if (!carousel || !projects.length) return;

  const N = projects.length;

  // ---- Cards ----
  carousel.innerHTML = projects
    .map((p, i) => `
    <article class="pcard pcard--${p.tint}" tabindex="0" role="button" data-i="${i}" aria-label="${p.name}: read the full story">
      <div class="pcard__top"><span class="mono">${pad2(i + 1)}</span><span class="mono mono--soft">${p.dates}</span></div>
      <h3 class="pcard__name">${p.name}</h3>
      <p class="pcard__sub">${p.subtitle}</p>
      <p class="pcard__sum">${p.summary}</p>
      <ul class="pcard__metrics">
        ${p.metrics.map((m) => `<li><strong>${m.v}</strong><span>${m.l}</span></li>`).join("")}
      </ul>
      <div class="pcard__foot"><span>Read the full story</span><span class="flipbtn"><svg><use href="#i-flip"/></svg></span></div>
    </article>`)
    .join("");

  carousel.addEventListener("click", (e) => {
    const c = e.target.closest(".pcard");
    if (c) open(+c.dataset.i);
  });
  carousel.addEventListener("keydown", (e) => {
    const c = e.target.closest(".pcard");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+c.dataset.i); }
  });

  // ---- Toggle knob = scroll indicator ----
  function setKnob(p) {
    if (!toggle) return;
    const max = toggle.clientWidth - knob.offsetWidth - 8;
    knob.style.left = 4 + Math.max(0, Math.min(1, p)) * max + "px";
  }
  const scrollProgress = () => {
    const max = carousel.scrollWidth - carousel.clientWidth;
    return max > 0 ? carousel.scrollLeft / max : 0;
  };
  carousel.addEventListener("scroll", () => setKnob(scrollProgress()), { passive: true });

  // ---- Edge auto-scroll (mouse only) ----
  const EDGE = 120, MAX_SPEED = 14;
  let speed = 0, rafId = 0;
  function loop() {
    if (!speed) { rafId = 0; return; }
    carousel.scrollLeft += speed;
    rafId = requestAnimationFrame(loop);
  }
  carousel.addEventListener("mousemove", (e) => {
    const r = carousel.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x < EDGE) speed = -MAX_SPEED * (1 - x / EDGE);
    else if (x > r.width - EDGE) speed = MAX_SPEED * (1 - (r.width - x) / EDGE);
    else speed = 0;
    if (speed && !rafId) rafId = requestAnimationFrame(loop);
  });
  carousel.addEventListener("mouseleave", () => { speed = 0; });

  // ---- Arrows ----
  const step = () => {
    const c = carousel.querySelector(".pcard");
    return c ? c.offsetWidth + 20 : 360;
  };
  prevBtn.addEventListener("click", () => carousel.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
  nextBtn.addEventListener("click", () => carousel.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));

  // ---- Story: opens as a full-screen pop-up ----
  let openIndex = -1;
  function open(i) {
    openIndex = i;
    const p = projects[i], next = projects[(i + 1) % N];
    const nextRow = `
      <div class="story__next">
        <p class="hand">Flipped from capsule ${pad2(i + 1)} · ${p.name}</p>
        <button class="nextbtn" type="button" data-act="next">Next: ${pad2(((i + 1) % N) + 1)} ${next.name} →</button>
      </div>`;
    storyModal.show(projectStoryHTML(p, i, N, "work") + nextRow, `story--${p.tint}`, (act) => {
      if (act === "next") open((openIndex + 1) % N);
    });
  }

  window.addEventListener("resize", () => setKnob(scrollProgress()));
  if (document.fonts) document.fonts.ready.then(() => setKnob(scrollProgress()));
  setKnob(0);
})();

/* =========================================================
   5 · Menu links that centre their section on screen
   ========================================================= */
(() => {
  const nav = document.querySelector(".nav");

  // top/bottom: functions returning the block's current top and bottom on screen
  // tooTall: "top" keeps the block's top in view, "bottom" keeps its bottom in view
  function centreLink(hash, top, bottom, tooTall = "top") {
    document.querySelectorAll(`a[href="${hash}"]`).forEach((a) =>
      a.addEventListener("click", (e) => {
        const t = top(), b = bottom();
        if (t == null || b == null) return; // let the browser jump normally
        e.preventDefault();
        const navH = nav ? nav.offsetHeight : 0;
        const room = window.innerHeight - navH;
        const h = b - t;
        // centre the block under the nav; if it's taller than the screen, start it just under the nav
        let offset;
        if (h <= room) offset = navH + (room - h) / 2;
        else offset = tooTall === "bottom" ? window.innerHeight - 12 - h : navH + 12;
        window.scrollTo({ top: window.scrollY + t - offset, behavior: reduceMotion ? "auto" : "smooth" });
        try { history.replaceState(null, "", hash); } catch (_) { /* not critical */ }
      })
    );
  }
  const rect = (sel) => { const el = document.querySelector(sel); return el && el.offsetParent ? el.getBoundingClientRect() : null; };

  // Right now: heading + both cards
  centreLink("#right-now",
    () => { const r = rect("#right-now .head"); return r && r.top; },
    () => { const r = rect("#now-board"); return r && r.bottom; });

  // Journey: heading + open card + road and its labels.
  // If a tall card is open and it can't all fit, the road stays in view and the heading tucks under the nav.
  centreLink("#journey",
    () => { const r = rect("#journey .head"); return r && r.top; },
    () => { const l = rect("#road-labels button"); return l && l.bottom; },
    "bottom");
})();

/* =========================================================
   7 · "Email me": copies the email address to the clipboard
   ========================================================= */
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy-email]");
  if (!btn) return;
  const email = window.CONTACT_EMAIL;
  let ok = false;
  try {
    await navigator.clipboard.writeText(email);
    ok = true;
  } catch (_) {
    // older browsers / blocked clipboard: copy through a hidden text box
    const t = document.createElement("textarea");
    t.value = email;
    t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(t);
    t.select();
    try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
    t.remove();
  }
  toast(ok ? `Email copied: ${email}` : `My email: ${email}`);
});
