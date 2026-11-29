"use strict";
(() => {
  // src/mullion/motion.ts
  var EASE = "cubic-bezier(.2,.8,.2,1)";
  var K = {
    rise: { k: [{ opacity: 0, transform: "translateY(22px) scale(.985)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], d: 1e3 },
    slide: { k: [{ opacity: 0, transform: "translateX(-12px)" }, { opacity: 1, transform: "none" }], d: 650 },
    pop: { k: [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], d: 560, e: "cubic-bezier(.3,1.5,.5,1)", o: "center" },
    dot: { k: [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1)" }], d: 520, e: "cubic-bezier(.3,1.6,.5,1)", o: "center" },
    fade: { k: [{ opacity: 0 }, { opacity: 1 }], d: 700 },
    grow: { k: [{ opacity: 0, transform: "scaleY(0)" }, { opacity: 1, transform: "scaleY(1)" }], d: 1e3, e: "cubic-bezier(.2,.9,.25,1.06)", o: "bottom" },
    drawv: { k: [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], d: 800, o: "top" },
    wipe: { k: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], d: 1e3 }
  };
  var LOOP = {
    breathe: { k: [{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }], d: 2200, e: "ease-in-out", o: "center" },
    glow: { k: [{ opacity: 0.25 }, { opacity: 0.85 }, { opacity: 0.25 }], d: 2400, e: "ease-in-out" },
    notch: { k: [{ opacity: 0.55 }, { opacity: 1 }, { opacity: 0.55 }], d: 2600, e: "ease-in-out" },
    sheen: { k: [{ transform: "translateX(-110%)", offset: 0 }, { transform: "translateX(110%)", offset: 0.28 }, { transform: "translateX(110%)", offset: 1 }], d: 6500, e: "linear" }
  };
  function run(list, el, s, delay, loop = false) {
    if (s.o) {
      const st = el.style;
      st.transformBox = "fill-box";
      st.transformOrigin = s.o === "bottom" ? "50% 100%" : s.o === "top" ? "50% 0%" : "50% 50%";
    }
    list.push(el.animate(s.k, { duration: s.d, delay: Math.max(0, delay), easing: s.e || EASE, fill: loop ? "none" : "backwards", iterations: loop ? Infinity : 1 }));
  }
  var all = (root, sel) => Array.from(root.querySelectorAll(sel));
  var motionOk = () => typeof window !== "undefined" && !!Element.prototype.animate && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) && !document.body.classList.contains("no-motion");
  function playIntro(root) {
    const anims = [];
    let raf = 0;
    const handle = { stop: () => {
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
        }
      });
      cancelAnimationFrame(raf);
    } };
    if (!motionOk()) return handle;
    all(root, "[data-m][data-d]").forEach((el) => {
      const s = K[el.getAttribute("data-m") || ""];
      if (s) run(anims, el, s, +(el.getAttribute("data-d") || 0));
    });
    all(root, "[data-chart]:not([hidden])").forEach((c) => all(c, "[data-m][data-cd]").forEach((el) => {
      const s = K[el.getAttribute("data-m") || ""];
      if (s) run(anims, el, s, 650 + +(el.getAttribute("data-cd") || 0));
    }));
    all(root, "[data-l]").forEach((el) => {
      const s = LOOP[el.getAttribute("data-l") || ""];
      if (s) run(anims, el, s, 2200 + +(el.getAttribute("data-ld") || 0), true);
    });
    const num = root.querySelector("[data-count]");
    if (num) {
      const to = +(num.getAttribute("data-count") || 0);
      const start = performance.now() + 550;
      const step = (ts) => {
        const p = Math.min(1, Math.max(0, (ts - start) / 1500));
        num.textContent = String(Math.round((1 - Math.pow(1 - p, 4)) * to));
        if (ts < start + 1500) raf = requestAnimationFrame(step);
      };
      num.textContent = "0";
      raf = requestAnimationFrame(step);
    }
    return handle;
  }
  function playChart(chart) {
    const anims = [];
    if (motionOk()) {
      all(chart, "[data-m][data-cd]").forEach((el) => {
        const s = K[el.getAttribute("data-m") || ""];
        if (s) run(anims, el, s, +(el.getAttribute("data-cd") || 0));
      });
      all(chart, "[data-l]").forEach((el) => {
        const s = LOOP[el.getAttribute("data-l") || ""];
        if (s) run(anims, el, s, 1200 + +(el.getAttribute("data-ld") || 0), true);
      });
    }
    return { stop: () => anims.forEach((a) => {
      try {
        a.cancel();
      } catch {
      }
    }) };
  }

  // src/static/behaviors.ts
  var $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  var store = { get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  }, set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
    }
  } };
  function setTheme(t) {
    $$(".m-root").forEach((r) => r.setAttribute("data-theme", t));
    $$("[data-kit-theme]").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-kit-theme") === t)));
    document.documentElement.style.colorScheme = t === "graphite" ? "dark" : "light";
    document.body.classList.toggle("kit-dark", t === "graphite");
    store.set("mullion-theme", t);
  }
  function setAccent(a) {
    const preset = ["lime", "mint", "amber", "periwinkle"].includes(a);
    $$(".m-root").forEach((r) => {
      if (preset) {
        r.setAttribute("data-accent", a);
        r.style.removeProperty("--accent");
      } else {
        r.removeAttribute("data-accent");
        r.style.setProperty("--accent", a.startsWith("#") ? a : `#${a}`);
      }
    });
    $$("[data-kit-accent]").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-kit-accent") === a)));
    store.set("mullion-accent", a);
  }
  function setDensity(d) {
    $$(".m-root").forEach((r) => {
      if (d === "compact") r.setAttribute("data-density", "compact");
      else r.removeAttribute("data-density");
    });
    $$("[data-kit-density]").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-kit-density") === d)));
    store.set("mullion-density", d);
  }
  function radioGroup(group, role, onPick) {
    const items = () => $$(`[role="${role}"]`, group);
    const pick = (el) => {
      items().forEach((i) => {
        const on = i === el;
        if (role === "tab") i.setAttribute("aria-selected", String(on));
        else i.setAttribute("aria-checked", String(on));
        i.tabIndex = on ? 0 : -1;
      });
      onPick == null ? void 0 : onPick(el);
    };
    group.addEventListener("click", (e) => {
      const el = e.target.closest(`[role="${role}"]`);
      if (el) pick(el);
    });
    group.addEventListener("keydown", (e) => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      if (i < 0) return;
      const n = ["ArrowRight", "ArrowDown"].includes(e.key) ? (i + 1) % list.length : ["ArrowLeft", "ArrowUp"].includes(e.key) ? (i - 1 + list.length) % list.length : -1;
      if (n < 0) return;
      e.preventDefault();
      list[n].focus();
      pick(list[n]);
    });
  }
  function init() {
    const q = new URLSearchParams(location.search);
    setTheme(q.get("theme") || store.get("mullion-theme") || "frost");
    const acc0 = q.get("accent") || store.get("mullion-accent");
    if (acc0) setAccent(acc0);
    else $$('[data-kit-accent="lime"]').forEach((b) => b.setAttribute("aria-pressed", "true"));
    $$("[data-kit-theme]").forEach((b) => b.addEventListener("click", () => setTheme(b.getAttribute("data-kit-theme"))));
    $$("[data-kit-accent]").forEach((b) => b.addEventListener("click", () => setAccent(b.getAttribute("data-kit-accent"))));
    setDensity(q.get("density") || store.get("mullion-density") || "comfortable");
    $$("[data-kit-density]").forEach((b) => b.addEventListener("click", () => setDensity(b.getAttribute("data-kit-density"))));
    $$('[role="tablist"]').forEach((g) => radioGroup(g, "tab"));
    $$('[data-m-chart-switch] [role="radio"]').forEach((b, i) => b.setAttribute("data-pick", ["halftone", "ridges", "skyline"][i]));
    const chartSwitch = (type) => {
      const g = document.querySelector("[data-m-chart-switch]");
      const idx = ["halftone", "ridgelines", "skyline"].indexOf(type);
      const item = g ? $$('[role="radio"]', g)[idx] : null;
      if (item) item.click();
    };
    $$('[role="radiogroup"]').forEach((g) => radioGroup(g, "radio", (el) => {
      if (!g.hasAttribute("data-m-chart-switch")) return;
      const items = $$('[role="radio"]', g);
      const idx = items.indexOf(el);
      const type = ["halftone", "ridgelines", "skyline"][idx];
      $$(".m-runs-chart").forEach((c) => $$("[data-chart-type]", c).forEach((s) => {
        const on = s.getAttribute("data-chart-type") === type;
        s.hidden = !on;
        if (on) {
          const chart = s.querySelector("[data-chart]");
          if (chart) playChart(chart);
        }
      }));
    }));
    document.addEventListener("change", (e) => {
      var _a;
      const input = e.target;
      if (input.type === "checkbox" || input.type === "radio") {
        const wrap = input.closest(".m-checkbox, .m-radio, .m-toggle");
        if (wrap) wrap.setAttribute("data-checked", String(input.checked));
        if (input.type === "radio" && input.name) $$(`input[type="radio"][name="${input.name}"]`).forEach((r) => {
          var _a2;
          return (_a2 = r.closest(".m-radio")) == null ? void 0 : _a2.setAttribute("data-checked", String(r.checked));
        });
      }
      if (input.tagName === "SELECT") {
        const sel = input;
        const box = sel.closest(".m-select");
        const text = ((_a = sel.selectedOptions[0]) == null ? void 0 : _a.text) || "";
        const content = box == null ? void 0 : box.querySelector(".m-select__content");
        if (content) content.innerHTML = `<span class="m-select__value"></span>`, content.firstElementChild.textContent = text;
      }
    });
    $$("[data-code-tab]").forEach((b) => b.addEventListener("click", () => {
      const id = b.getAttribute("data-code-tab");
      const group = id.replace(/-(react|html)$/, "");
      $$(`[data-code-panel="${group}"]`).forEach((p) => {
        p.hidden = p.id !== id;
      });
      $$(`[data-code-tab^="${group}-"]`).forEach((t) => t.setAttribute("aria-selected", String(t === b)));
    }));
    $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const group = b.getAttribute("data-copy");
      const panel = $$(`[data-code-panel="${group}"]`).find((p) => !p.hidden);
      try {
        await navigator.clipboard.writeText((panel == null ? void 0 : panel.textContent) || "");
        b.textContent = "Copied";
      } catch {
        b.textContent = "Select and copy";
      }
      setTimeout(() => {
        b.textContent = "Copy";
      }, 1600);
    }));
    const root = document.querySelector(".m-root");
    let intro = null;
    const replay = () => {
      intro == null ? void 0 : intro.stop();
      if (root && root.querySelector("[data-m]")) intro = playIntro(root);
    };
    if (q.get("motion") !== "0") replay();
    const ch = q.get("chart");
    if (ch) chartSwitch(ch === "ridges" ? "ridgelines" : ch);
    window.Mullion = {
      theme: setTheme,
      accent: setAccent,
      density: setDensity,
      replay,
      chart: (t) => chartSwitch(t === "ridges" ? "ridgelines" : t)
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
