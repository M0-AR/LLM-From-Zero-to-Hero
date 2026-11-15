/* LLM From Zero to Hero — shared lab utilities (no dependencies) */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seeded(seed) { return mulberry32(seed); }

  function softmax(logits, temperature) {
    var t = temperature == null ? 1 : Math.max(0.001, temperature);
    var max = Math.max.apply(null, logits);
    var ex = logits.map(function (z) { return Math.exp((z - max) / t); });
    var total = sum(ex);
    return ex.map(function (e) { return e / total; });
  }

  function dot(a, b) {
    var s = 0;
    for (var i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  function norm(a) { return Math.sqrt(dot(a, a)); }

  function cosine(a, b) {
    var na = norm(a), nb = norm(b);
    if (!na || !nb) return 0;
    return dot(a, b) / (na * nb);
  }

  function fmt(n, digits) {
    var d = digits == null ? 1 : digits;
    if (!isFinite(n)) return "—";
    if (Math.abs(n) >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (Math.abs(n) >= 1000) return (n / 1000).toFixed(1) + "k";
    return n.toFixed(d);
  }

  function pct(x, digits) { return (x * 100).toFixed(digits == null ? 1 : digits) + "%"; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function setupCanvas(canvas) {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, rect.width);
    var h = Math.max(1, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h, dpr: dpr };
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var toastEl = null;
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function copy(text, label) {
    var done = function () { toast(label || "Copied to clipboard"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { toast("Copy failed — select the text manually"); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed"); }
      ta.remove();
    }
  }

  function announce(message) {
    var el = document.getElementById("lab-announcer");
    if (!el) {
      el = document.createElement("div");
      el.id = "lab-announcer";
      el.className = "sr-only";
      el.setAttribute("aria-live", "polite");
      el.setAttribute("aria-atomic", "true");
      document.body.appendChild(el);
    }
    el.textContent = "";
    setTimeout(function () { el.textContent = message; }, 30);
  }

  function initNav() {
    var here = location.pathname.split("/").pop() || "index.html";
    $$(".nav-link").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop();
      if (href && href === here) a.setAttribute("aria-current", "page");
    });
    $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    if ("IntersectionObserver" in window && !reducedMotion()) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      $$(".reveal").forEach(function (el) { el.classList.add("in"); });
    }
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, wait || 120);
    };
  }

  function highlightTerms(text, terms) {
    var escaped = esc(text);
    if (!terms || !terms.length) return escaped;
    var unique = terms.filter(function (t, i) { return t && terms.indexOf(t) === i; })
      .sort(function (a, b) { return b.length - a.length; })
      .map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!unique.length) return escaped;
    var re = new RegExp("(" + unique.join("|") + ")", "gi");
    return escaped.replace(re, '<mark style="background:rgba(34,211,238,.24);color:#e6fdff;border-radius:3px;padding:0 2px">$1</mark>');
  }

  function rafLoop(draw) {
    var raf = 0, running = false, last = 0;
    function frame(ts) {
      if (!running) return;
      var dt = Math.min(48, ts - last || 16);
      last = ts;
      draw(dt / 1000, ts);
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    return { start: start, stop: stop };
  }

  document.addEventListener("DOMContentLoaded", initNav);

  window.Lab = {
    $: $, $$: $$, clamp: clamp, lerp: lerp, sum: sum,
    mulberry32: mulberry32, seeded: seeded,
    softmax: softmax, dot: dot, norm: norm, cosine: cosine,
    fmt: fmt, pct: pct, esc: esc,
    setupCanvas: setupCanvas, cssVar: cssVar,
    reducedMotion: reducedMotion, toast: toast, copy: copy, announce: announce,
    debounce: debounce, highlightTerms: highlightTerms, rafLoop: rafLoop
  };
})();
