/* ==========================================================================
   LLM From Zero to Hero — Showcase hub logic
   - ARIA tabbed live demos with one lazy iframe at a time
   - Three.js hero network (vendored, reduced-motion aware)
   - Five-question sampler from the shared 30-question bank
   ========================================================================== */

const LABS = [
  {
    id: "tokenizer", title: "Tokenizer", file: "tokenizer.html",
    caption: "Train byte-pair merges on any text, then encode it into real token IDs.",
    note: "Real BPE merges computed in your browser.",
    art: "Split text into subword tokens"
  },
  {
    id: "embeddings", title: "Embeddings", file: "embeddings.html",
    caption: "Project 12-dimensional vectors into 2D, measure cosine similarity, solve analogies.",
    note: "A hand-authored vector space with real PCA and cosine math.",
    art: "Explore a vector space of meaning"
  },
  {
    id: "attention", title: "Attention", file: "attention.html",
    caption: "Run scaled dot-product attention on your own sentence with two heads and a causal mask.",
    note: "Real Q·K·V matrices, real softmax, real weights.",
    art: "See which words attend to which"
  },
  {
    id: "transformer", title: "Transformer", file: "transformer.html",
    caption: "Walk one token through 15 stages of a transformer block and predict the next token.",
    note: "Every stage is computed, not illustrated.",
    art: "Follow the residual stream"
  },
  {
    id: "decoding", title: "Decoding", file: "decoding.html",
    caption: "Change temperature, top-k and top-p, then sample real text from the distribution.",
    note: "Real sampling over a real bigram table.",
    art: "Turn probabilities into text"
  },
  {
    id: "training", title: "Training", file: "training.html",
    caption: "Backpropagate through a tiny network and watch the loss curve respond to your settings.",
    note: "Analytic gradients, not a pre-recorded animation.",
    art: "Watch gradients change weights"
  },
  {
    id: "rag", title: "RAG Workbench", file: "rag.html",
    caption: "Score a real corpus with TF-IDF and BM25, then assemble a cited extractive answer.",
    note: "Actual retrieval scores and sentence selection.",
    art: "Ground answers in retrieved text"
  },
  {
    id: "agents", title: "Agent Loop", file: "agents.html",
    caption: "Step through a transparent ReAct loop that calls real local tools.",
    note: "The tool calls execute; the trace is fully visible.",
    art: "Reason, act, observe, repeat"
  },
  {
    id: "game", title: "3D Game", file: "game.html",
    caption: "Wire a transformer in 3D, pass quiz gates, and run a toy inference finale.",
    note: "WebGL with spoken narration and a 2D fallback.",
    art: "Build a transformer with your hands"
  },
  {
    id: "quiz", title: "Quiz Arena", file: "quiz.html",
    caption: "Thirty explained questions across three levels, with a review list of your gaps.",
    note: "The full bank, every answer explained.",
    art: "Test yourself, then fill the gaps"
  }
];

const BASE = "m0-ar.github.io/LLM-From-Zero-to-Hero/demo/";
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Scroll progress + sticky nav ---------- */

const progress = $("#scroll-progress");
const nav = $("#nav");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? Math.min(1, scrollY / max) : 0;
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  if (nav) nav.classList.toggle("is-stuck", scrollY > 8);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal + counters ---------- */

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => reveal.observe(el));

  const counters = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      counters.unobserve(el);
      if (prefersReduced || target === 0) { el.textContent = String(target); return; }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1100);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach((el) => counters.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-in"));
  $$("[data-count]").forEach((el) => { el.textContent = el.dataset.count; });
}

/* ---------- Live demo tabs ---------- */

const tablist = $("#demo-tabs");
const panels = $("#demo-panels");
const state = { active: 0, frames: new Map() };

function buildTabs() {
  if (!tablist || !panels) return;
  LABS.forEach((lab, index) => {
    const tab = document.createElement("button");
    tab.className = "tab";
    tab.type = "button";
    tab.id = `tab-${lab.id}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", index === 0 ? "true" : "false");
    tab.setAttribute("aria-controls", `panel-${lab.id}`);
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.innerHTML = `<span class="idx">${String(index + 1).padStart(2, "0")}</span>${esc(lab.title)}`;
    tab.addEventListener("click", () => activate(index, { focusPanel: false }));
    tab.addEventListener("keydown", onTabKey);
    tablist.appendChild(tab);

    const panel = document.createElement("div");
    panel.className = "demo-panel";
    panel.id = `panel-${lab.id}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `tab-${lab.id}`);
    panel.tabIndex = 0;
    panel.hidden = index !== 0;
    panel.innerHTML = `
      <div class="frame">
        <div class="frame__bar">
          <span class="frame__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="frame__url" title="${esc(BASE + lab.file)}">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.7"/></svg>
            <b>${esc(BASE + lab.file)}</b>
          </span>
          <span class="frame__live">LIVE</span>
        </div>
        <div class="frame__body">
          <img class="frame__poster" src="./assets/img/labs/${esc(lab.id)}.png" alt="" loading="lazy" decoding="async" aria-hidden="true">
          <div class="frame__veil" data-veil>
            <span class="pill pill--brand"><span class="pill__dot"></span>Interactive</span>
            <p class="veil__title">${esc(lab.art)}</p>
            <p>${esc(lab.note)}</p>
            <button class="btn btn--primary btn--sm" type="button" data-launch>Launch interactive demo</button>
            <a class="btn btn--ghost btn--sm" href="./demo/${esc(lab.file)}" target="_blank" rel="noopener">Open full screen ↗</a>
          </div>
          <div class="frame__loading" data-loading><span class="spinner" aria-hidden="true"></span><span>Loading the live page…</span></div>
        </div>
      </div>
      <div class="demo-caption">
        <p><b>${esc(lab.title)}.</b> ${esc(lab.caption)}</p>
        <a href="./demo/index.html">Browse all pages →</a>
      </div>`;
    panels.appendChild(panel);

    const poster = $(".frame__poster", panel);
    poster.addEventListener("error", () => { poster.style.display = "none"; }, { once: true });
    const veil = $("[data-veil]", panel);
    $("[data-launch]", panel).addEventListener("click", () => load(index));
    state.frames.set(index, { panel, iframe: null, loaded: false, timer: null, veilHTML: veil.innerHTML });
  });
}

function onTabKey(event) {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  const tabs = $$(".tab", tablist);
  const current = tabs.indexOf(document.activeElement);
  let next = current;
  if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
  if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = tabs.length - 1;
  tabs[next].focus();
  activate(next);
}

function activate(index, options = {}) {
  const { focusPanel = false, autoload = true } = options;
  state.active = index;
  const lab = LABS[index];
  const full = $("#demo-full");
  if (full) {
    full.href = `./demo/${lab.file}`;
    full.setAttribute("aria-label", `Open ${lab.title} full screen`);
  }
  const tabs = $$(".tab", tablist);
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", i === index ? "true" : "false");
    tab.tabIndex = i === index ? 0 : -1;
  });
  state.frames.forEach((entry, i) => {
    if (i === index) {
      entry.panel.hidden = false;
    } else {
      entry.panel.hidden = true;
      unload(i);
    }
  });
  const entry = state.frames.get(index);
  if (entry && !entry.loaded && autoload) load(index);
  tabs[index].scrollIntoView({ block: "nearest", inline: "nearest", behavior: prefersReduced ? "auto" : "smooth" });
  if (focusPanel) entry.panel.focus();
  try {
    const url = new URL(location.href);
    url.searchParams.set("lab", lab.id);
    history.replaceState(null, "", url);
  } catch (error) {
    /* file:// and sandboxed contexts can reject history updates */
  }
}

function load(index) {
  const entry = state.frames.get(index);
  if (!entry || entry.loaded) return;
  const { panel } = entry;
  const lab = LABS[index];
  const veil = $("[data-veil]", panel);
  const loading = $("[data-loading]", panel);
  const body = $(".frame__body", panel);
  clearTimeout(entry.timer);
  loading.classList.add("on");
  if (!entry.iframe) {
    const iframe = document.createElement("iframe");
    iframe.src = `./demo/${lab.file}`;
    iframe.title = `${lab.title} — live interactive lab`;
    iframe.loading = "eager";
    iframe.setAttribute("allow", "fullscreen; clipboard-write");
    iframe.addEventListener("load", () => {
      entry.loaded = true;
      loading.classList.remove("on");
      if (veil) veil.hidden = true;
    });
    body.appendChild(iframe);
    entry.iframe = iframe;
  }
  entry.timer = setTimeout(() => {
    if (entry.loaded) return;
    loading.classList.remove("on");
    if (veil) {
      veil.hidden = false;
      veil.innerHTML = `
        <p class="veil__title">This page is taking longer than usual.</p>
        <p>Some browsers block embedded pages on slow connections. Open it full screen instead.</p>
        <a class="btn btn--primary btn--sm" href="./demo/${esc(lab.file)}" target="_blank" rel="noopener">Open full screen ↗</a>
        <a class="btn btn--ghost btn--sm" href="./demo/index.html">Browse all pages</a>`;
    }
  }, 12000);
}

function unload(index) {
  const entry = state.frames.get(index);
  if (!entry || !entry.iframe) return;
  clearTimeout(entry.timer);
  entry.iframe.remove();
  entry.iframe = null;
  entry.loaded = false;
  const veil = $("[data-veil]", entry.panel);
  const loading = $("[data-loading]", entry.panel);
  loading.classList.remove("on");
  if (veil) {
    veil.innerHTML = entry.veilHTML;
    veil.hidden = false;
    $("[data-launch]", entry.panel).addEventListener("click", () => load(index));
  }
}

function reloadActive() {
  const entry = state.frames.get(state.active);
  if (!entry) return;
  unload(state.active);
  load(state.active);
}

buildTabs();

if (tablist) {
  const requested = new URLSearchParams(location.search).get("lab");
  const index = LABS.findIndex((lab) => lab.id === requested);
  const first = state.frames.get(0);
  const start = index >= 0 ? index : 0;
  activate(start, { focusPanel: false, autoload: false });

  const section = $("#demo");
  if (section && "IntersectionObserver" in window) {
    const launcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        launcher.disconnect();
        if (!state.frames.get(state.active).loaded) load(state.active);
      });
    }, { rootMargin: "200px 0px" });
    launcher.observe(section);
  } else if (first) {
    load(0);
  }

  const launchBtn = $("#demo-launch");
  if (launchBtn) launchBtn.addEventListener("click", () => load(state.active));
  const reloadBtn = $("#demo-reload");
  if (reloadBtn) reloadBtn.addEventListener("click", reloadActive);
  const fullBtn = $("#demo-full");
  if (fullBtn) fullBtn.addEventListener("click", () => {
    const lab = LABS[state.active];
    fullBtn.setAttribute("href", `./demo/${lab.file}`);
  });
}

/* ---------- Mini quiz ---------- */

const quizEl = $("#quiz");
const bank = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

if (quizEl && bank.length) {
  const questionEl = $("#quiz-q");
  const optionsEl = $("#quiz-opts");
  const whyEl = $("#quiz-why");
  const nextBtn = $("#quiz-next");
  const scoreEl = $("#quiz-score");
  const progressEl = $("#quiz-progress");
  const levelsEl = $("#quiz-levels");
  const quiz = { level: "All", queue: [], index: 0, score: 0, answered: false };

  const totalEl = $("#quiz-total");
  if (totalEl) totalEl.textContent = String(bank.filter((q) => q.level === "Beginner").length * 3);

  function sample() {
    const pool = quiz.level === "All" ? bank.slice() : bank.filter((q) => q.level === quiz.level);
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    quiz.queue = pool.slice(0, Math.min(5, pool.length));
    quiz.index = 0;
    quiz.score = 0;
    render();
  }

  function render() {
    const q = quiz.queue[quiz.index];
    if (!q) return;
    quiz.answered = false;
    questionEl.textContent = q.q;
    whyEl.hidden = true;
    whyEl.textContent = "";
    nextBtn.disabled = true;
    nextBtn.textContent = quiz.index === quiz.queue.length - 1 ? "See result" : "Next question";
    scoreEl.innerHTML = `Question <b>${quiz.index + 1}</b> of <b>${quiz.queue.length}</b> · score <b>${quiz.score}</b>`;
    progressEl.style.width = `${((quiz.index) / quiz.queue.length) * 100}%`;
    optionsEl.innerHTML = "";
    q.options.forEach((option, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt";
      btn.innerHTML = `<span class="key">${String.fromCharCode(65 + i)}</span><span>${esc(option)}</span>`;
      btn.addEventListener("click", () => answer(i));
      optionsEl.appendChild(btn);
    });
  }

  function answer(choice) {
    if (quiz.answered) return;
    quiz.answered = true;
    const q = quiz.queue[quiz.index];
    const buttons = $$(".opt", optionsEl);
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("is-correct");
      if (i === choice && i !== q.answer) btn.classList.add("is-wrong");
    });
    if (choice === q.answer) quiz.score += 1;
    whyEl.textContent = q.why;
    whyEl.hidden = false;
    nextBtn.disabled = false;
    scoreEl.innerHTML = `Question <b>${quiz.index + 1}</b> of <b>${quiz.queue.length}</b> · score <b>${quiz.score}</b>`;
    nextBtn.focus({ preventScroll: true });
  }

  function next() {
    if (!quiz.answered) return;
    if (quiz.index === quiz.queue.length - 1) {
      const total = quiz.queue.length;
      const pct = Math.round((quiz.score / total) * 100);
      questionEl.textContent = pct >= 80 ? "Strong result. You can explain the pipeline." : pct >= 40 ? "Good start. Revisit the labs you missed." : "The labs will fix this fast — start with the tokenizer.";
      optionsEl.innerHTML = "";
      whyEl.hidden = false;
      whyEl.innerHTML = `You answered <b>${quiz.score} of ${total}</b> correctly. <a href="./demo/quiz.html">Take the full 30-question arena →</a>`;
      nextBtn.disabled = false;
      nextBtn.textContent = "Try five new questions";
      scoreEl.innerHTML = `Score <b>${quiz.score}</b> / <b>${total}</b> · ${pct}%`;
      progressEl.style.width = "100%";
      quiz.finished = true;
      return;
    }
    quiz.index += 1;
    render();
    questionEl.scrollIntoView({ block: "nearest", behavior: prefersReduced ? "auto" : "smooth" });
  }

  nextBtn.addEventListener("click", () => {
    if (quiz.finished) { quiz.finished = false; sample(); } else next();
  });
  if (levelsEl) {
    levelsEl.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      quiz.level = chip.dataset.level;
      $$(".chip", levelsEl).forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      quiz.finished = false;
      sample();
    });
  }
  sample();
}

/* ---------- Hero network (Three.js, vendored) ---------- */

async function startHero() {
  const canvas = $("#hero-canvas");
  if (!canvas || prefersReduced) return;
  let THREE;
  try {
    THREE = await import("../../demo/vendor/three.module.min.js");
  } catch (error) {
    return;
  }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (error) {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
  camera.position.set(0, 0.4, 12);

  const group = new THREE.Group();
  scene.add(group);

  const layers = [3, 5, 7, 7, 5, 3];
  const nodes = [];
  const palette = [new THREE.Color("#7c5cff"), new THREE.Color("#4f8cff"), new THREE.Color("#22d3ee")];

  layers.forEach((count, layerIndex) => {
    const x = (layerIndex - (layers.length - 1) / 2) * 2.4;
    for (let i = 0; i < count; i += 1) {
      const y = (i - (count - 1) / 2) * 1.05 + (Math.random() - 0.5) * 0.14;
      const z = (Math.random() - 0.5) * 1.8;
      nodes.push({
        layer: layerIndex,
        position: new THREE.Vector3(x, y, z),
        color: palette[Math.min(palette.length - 1, Math.floor(layerIndex / 2))]
      });
    }
  });

  const positions = new Float32Array(nodes.length * 3);
  const colors = new Float32Array(nodes.length * 3);
  nodes.forEach((node, i) => {
    positions[i * 3] = node.position.x;
    positions[i * 3 + 1] = node.position.y;
    positions[i * 3 + 2] = node.position.z;
    colors[i * 3] = node.color.r;
    colors[i * 3 + 1] = node.color.g;
    colors[i * 3 + 2] = node.color.b;
  });

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const pointsMat = new THREE.PointsMaterial({
    size: 0.14, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  group.add(new THREE.Points(pointsGeo, pointsMat));

  const edges = [];
  nodes.forEach((node, i) => {
    nodes.forEach((other, j) => {
      if (other.layer === node.layer + 1 && Math.random() < 0.55) {
        edges.push(i, j);
      }
    });
  });
  const linePositions = new Float32Array(edges.length * 3);
  edges.forEach((nodeIndex, i) => {
    const p = nodes[nodeIndex].position;
    linePositions[i * 3] = p.x;
    linePositions[i * 3 + 1] = p.y;
    linePositions[i * 3 + 2] = p.z;
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: 0x7c5cff, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
  group.add(new THREE.LineSegments(lineGeo, lineMat));

  const pulseGeo = new THREE.BufferGeometry();
  const pulseCount = 54;
  const pulsePositions = new Float32Array(pulseCount * 3);
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePositions, 3));
  const pulseMat = new THREE.PointsMaterial({ color: 0xa5f3fc, size: 0.08, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
  const pulses = new THREE.Points(pulseGeo, pulseMat);
  group.add(pulses);

  const pulseData = Array.from({ length: pulseCount }, () => {
    const edge = Math.floor(Math.random() * (edges.length / 2));
    const from = nodes[edges[edge * 2]];
    const to = nodes[edges[edge * 2 + 1]];
    return { from: from.position, to: to.position, t: Math.random(), speed: 0.18 + Math.random() * 0.35 };
  });

  const target = { x: 0, y: 0 };
  let running = true;
  const clock = new THREE.Clock();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function frame() {
    if (!running) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    group.rotation.y = Math.sin(elapsed * 0.14) * 0.28 + target.x * 0.35;
    group.rotation.x = Math.sin(elapsed * 0.18) * 0.06 + target.y * 0.2;
    group.position.y = Math.sin(elapsed * 0.5) * 0.12;
    pulseData.forEach((pulse, i) => {
      pulse.t += delta * pulse.speed;
      if (pulse.t > 1) {
        pulse.t = 0;
        pulse.from = pulse.to;
        const nextEdge = Math.floor(Math.random() * (edges.length / 2));
        pulse.to = nodes[edges[nextEdge * 2 + 1]].position;
      }
      const t = pulse.t;
      pulsePositions[i * 3] = pulse.from.x + (pulse.to.x - pulse.from.x) * t;
      pulsePositions[i * 3 + 1] = pulse.from.y + (pulse.to.y - pulse.from.y) * t;
      pulsePositions[i * 3 + 2] = pulse.from.z + (pulse.to.z - pulse.from.z) * t;
    });
    pulseGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  resize();
  addEventListener("resize", resize, { passive: true });
  addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    if (event.clientY > rect.bottom || event.clientY < rect.top) return;
    target.x = ((event.clientX / innerWidth) - 0.5) * 0.9;
    target.y = ((event.clientY / innerHeight) - 0.5) * 0.5;
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) running = false;
    else if (!running) { running = true; clock.getDelta(); frame(); }
  });

  const hero = $("#top");
  if (hero && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !running) { running = true; frame(); }
        else if (!entry.isIntersecting) running = false;
      });
    }, { threshold: 0 });
    observer.observe(hero);
  }

  frame();
}

startHero();

/* ---------- Copy link ---------- */

const copyBtn = $("#copy-link");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(location.href.split("?")[0].split("#")[0]);
      copyBtn.textContent = "Link copied";
    } catch (error) {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(() => { copyBtn.textContent = original; }, 1800);
  });
}

const year = $("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());
