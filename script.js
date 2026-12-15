//My color theme generator 🪄🖍️🌈
/*===DOM Content loaded to prevent JavaScript null before html has been loaded*/

document.addEventListener("DOMContentLoaded", () => {

  // ===== CHAGUA ELEMENTS =====
  const $ = (s) => document.querySelector(s);
  const pk = $("#pk");       // color picker kubwa
  const hx = $("#hx");       // hex input
  const rolesBox = $("#roles");
  const scaleBox = $("#scale");
  const autoBox = $("#autod");
  const codeBox = $("#code");

  // ===== STATE - tunachokumbuka =====
  let hex = "#6d5efc"; // rangi ya brand sasa
  let mode = "light";  // light au dark
  let fmt = "css";     // css, json, au tw

  // Kumbuka rangi iliyohifadhiwa
  try {
    const saved = JSON.parse(localStorage.getItem("ts") || "{}");
    if (/^#[0-9a-f]{6}$/i.test(saved.hex)) hex = saved.hex;
    if (saved.mode) mode = saved.mode;
  } catch(e) {}

  // ===== RANGI TAYARI - presets =====
  const PRESETS = ["#6d5efc", "#e5484d", "#12a594", "#f76b15", "#2f6fed", "#d6409f"];
  // Scale: 50 nyepesi sana hadi 900 nyeusi sana
  const STEPS = {50:96, 100:91, 200:83, 300:73, 400:62, 500:52, 600:42, 700:33, 800:24, 900:15};

  // ===== HELPER 1: Hex -> HSL =====
  // HSL inarahisisha kutengeneza rangi nyepesi/nyeusi
  function toHsl(h) {
    let r = parseInt(h.slice(1,3),16)/255;
    let g = parseInt(h.slice(3,5),16)/255;
    let b = parseInt(h.slice(5,7),16)/255;
    let mx = Math.max(r,g,b), mn = Math.min(r,g,b), d = mx - mn;
    let l = (mx + mn) / 2, hh = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2*l - 1));
      hh = mx === r ? ((g-b)/d)%6 : mx === g ? (b-r)/d + 2 : (r-g)/d + 4;
      hh = (hh * 60 + 360) % 360;
    }
    return [hh, s, l];
  }

  // ===== HELPER 2: HSL -> Hex =====
  function toHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(1, s));
    l = Math.max(0, Math.min(1, l));
    let c = (1 - Math.abs(2*l - 1)) * s;
    let x = c * (1 - Math.abs((h/60)%2 - 1));
    let m = l - c/2;
    let rgb = h < 60 ? [c,x,0] : h < 120 ? [x,c,0] : h < 180 ? [0,c,x] : h < 240 ? [0,x,c] : h < 300 ? [x,0,c] : [c,0,x];
    return "#" + rgb.map(v => Math.round((v+m)*255).toString(16).padStart(2,"0")).join("");
  }

  // ===== HELPER 3: Pima mwangaza wa rangi =====
  function lum(h) {
    const f = (i) => {
      let v = parseInt(h.slice(i,i+2),16)/255;
      return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4);
    };
    return 0.2126*f(1) + 0.7152*f(3) + 0.0722*f(5);
  }

  // ===== HELPER 4: Hesabu ratio =====
  // Ratio kubwa = inasomeka vizuri
  function ratio(a, b) {
    let x = lum(a), y = lum(b);
    return (Math.max(x,y) + 0.05) / (Math.min(x,y) + 0.05);
  }

  // ===== B: Chagua text nyeusi au nyeupe yenyewe =====
  // Hii ndio inazuia maandishi ya button kupotea ukichagua black
  // Inalinganisha nyeupe vs nyeusi, inachagua iliyo na ratio kubwa zaidi
  function readable(bg) {
    return ratio(bg, "#ffffff") >= ratio(bg, "#0b0b0f") ? "#ffffff" : "#0b0b0f";
  }

  // ===== Fix to AA: Rekebisha text hadi ipate 4.5 =====
  function fixFg(fg, bg, target) {
    let [h, s, l] = toHsl(fg);
    let goLighter = lum(bg) < 0.5; // background nyeusi? Lenga nyeupe
    let color = fg;
    for (let i = 0; i < 100 && ratio(color, bg) < target; i++) {
      l += goLighter ? 0.01 : -0.01;
      color = toHex(h, s, l);
      if (l <= 0 || l >= 1) break;
    }
    // Kama imeshindikana, rudisha nyeusi/nyeupe
    return ratio(color, bg) >= target ? color : readable(bg);
  }

  // Grade: AAA, AA, AA Large, au Fail
  function grade(r) {
    if (r >= 7) return "AAA";
    if (r >= 4.5) return "AA";
    if (r >= 3) return "AA Large";
    return "Fail";
  }

  // ===== C: Tengeneza theme nzima kutoka rangi 1 =====
  // Inatengeneza Light na Dark, kila moja na on- yake
  function build() {
    let [h, s, l] = toHsl(hex);
    let sat = Math.min(s, 0.9);
    // Helper: tengeneza rangi nyepesi kwa lightness
    let n = (L) => toHex(h, 0.12, L/100);

    // Light mode
    let L = { bg: n(95), surface: n(98), raised: "#ffffff", text: n(12), muted: n(36), border: n(87), brand: hex };
    // Dark mode - brand inazidi kuwa nyepesi ili isomeke
    let D = { bg: n(8), surface: n(12), raised: n(17), text: n(95), muted: n(72), border: n(23), brand: toHex(h, sat, Math.min(0.72, Math.max(l, 0.62))) };

    // Kila theme: tengeneza on-brand, brand-soft, success, warning, danger
    for (let [o, isLight] of [[L, true], [D, false]]) {
      o["on-brand"] = readable(o.brand); // <-- Hapa ndipo button text inarekebishwa
      o["brand-soft"] = toHex(h, Math.min(s, 0.8), isLight ? 0.93 : 0.2);
      o["on-brand-soft"] = fixFg(toHex(h, Math.min(s, 0.75), isLight ? 0.3 : 0.85), o["brand-soft"], 7);
      // Success, Warning, Danger - rangi zao hazibadiliki sana
      let list = [["success", 152, isLight ? 0.38 : 0.58], ["warning", 38, isLight ? 0.5 : 0.6], ["danger", 4, isLight ? 0.46 : 0.62]];
      list.forEach(([k, hu, li]) => {
        o[k] = toHex(hu, 0.72, li);
        o["on-" + k] = readable(o[k]);
      });
    }

    // Scale 50 - 900
    let scale = {};
    for (let k in STEPS) scale[k] = toHex(h, sat, STEPS[k]/100);
    return { light: L, dark: D, scale };
  }

  // Pairs 9: jina, background, text
  const ROLES = [
    ["Page","bg","text"], ["Surface","surface","text"], ["Raised","raised","text"],
    ["Muted text","bg","muted"], ["Brand","brand","on-brand"], ["Brand soft","brand-soft","on-brand-soft"],
    ["Success","success","on-success"], ["Warning","warning","on-warning"], ["Danger","danger","on-danger"]
  ];

  // ===== EXPORT: Tengeneza CSS / JSON / Tailwind =====
  function makeExport(t) {
    if (fmt === "json") return JSON.stringify(t, null, 2);
    if (fmt === "tw") {
      return "// tailwind.config.js\nmodule.exports = {\n  theme: { extend: { colors: {\n" +
        Object.keys(t.light).map(k => '    "' + k + '": "var(--' + k + ')",').join("\n") +
        "\n  } } }\n};";
    }
    // CSS
    let lightLines = Object.entries(t.light).map(([k,v]) => "  --" + k + ": " + v + ";").join("\n");
    let darkLines = Object.entries(t.dark).map(([k,v]) => "    --" + k + ": " + v + ";").join("\n");
    let scaleLines = Object.entries(t.scale).map(([k,v]) => "  --brand-" + k + ": " + v + ";").join("\n");
    return ":root {\n" + lightLines + "\n" + scaleLines + "\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme=\"light\"]) {\n" + darkLines + "\n  }\n}\n\n:root[data-theme=\"dark\"] {\n" + darkLines.replace(/    /g, "  ") + "\n}";
  }

  // ===== MPYA: Buttons zote maandishi yasomeke =====
  // Baada ya kila render, hakikisha buttons za brand zina text inayosomeka
  function fixAllButtonsText(th) {
    // Buttons kuu: Fix to AA, Copy
    document.querySelectorAll(".btn.p").forEach(b => {
      b.style.background = th.brand;
      b.style.color = th["on-brand"];
    });
    // Buttons za seg: Light/Dark na CSS/JSON/Tailwind
    document.querySelectorAll(".seg button").forEach(b => {
      if (b.classList.contains("active")) {
        b.style.background = th.brand;
        b.style.color = th["on-brand"];
      } else {
        b.style.background = "transparent";
        b.style.color = th.muted;
      }
    });
  }

  // ===== RENDER: Chora kila kitu upya =====
  // Hii ndio function kuu - inaitwa kila rangi inapobadilika
  function render() {
    let t = build();
    let th = t[mode]; // theme ya sasa: light au dark
    let root = document.documentElement;
    root.dataset.theme = mode;
    // Weka kila rangi kwenye CSS variables
    for (let k in th) root.style.setProperty("--" + k, th[k]);

    // 1. Brand picker
    pk.value = hex;
    hx.value = hex;

    // 2. Light / Dark buttons
    $("#mL").classList.toggle("active", mode === "light");
    $("#mD").classList.toggle("active", mode === "dark");

    // 3. Pairs 9
    rolesBox.innerHTML = ROLES.map(([name, bgKey, fgKey]) => {
      let r = ratio(th[fgKey], th[bgKey]);
      return '<div class="role" style="background:' + th[bgKey] + ';color:' + th[fgKey] + '">'
        + '<span class="aa">Aa</span>'
        + '<small><span>' + name + '</span><span class="pill">' + r.toFixed(1) + " " + grade(r) + "</span></small></div>";
    }).join("");

    // 4. Scale 10 - bonyeza ku-copy
    scaleBox.innerHTML = Object.entries(t.scale).map(([k, v]) =>
      '<button class="sw" style="background:' + v + ';color:' + readable(v) + '" data-h="' + v + '">' + k + "</button>"
    ).join("");

    // 5. Auto foreground - Aa 4, rangi tofauti
    let [h] = toHsl(hex);
    let autoColors = [hex, toHex(h+70, 0.7, 0.55), toHex(h+160, 0.6, 0.82), toHex(h+250, 0.5, 0.2)];
    autoBox.innerHTML = autoColors.map(c =>
      '<span class="demo" style="background:' + c + ';color:' + readable(c) + '">Aa</span>'
    ).join("");

    // 6. Export
    codeBox.textContent = makeExport(t);
    $("#fC").classList.toggle("active", fmt === "css");
    $("#fJ").classList.toggle("active", fmt === "json");
    $("#fT").classList.toggle("active", fmt === "tw");

    // 7. Buttons yasomeke - ombi lako la mwisho
    fixAllButtonsText(th);

    // Hifadhi ili ukirudi kesho rangi ibaki
    try { localStorage.setItem("ts", JSON.stringify({ hex, mode })); } catch(e) {}
  }

  // ===== CONTRAST LAB =====
  function lab() {
    let fg = $("#fgh").value, bg = $("#bgh").value;
    if (!/^#[0-9a-f]{6}$/i.test(fg) || !/^#[0-9a-f]{6}$/i.test(bg)) return;
    $("#fgc").value = fg; $("#bgc").value = bg;
    // Onyesha sample
    $("#sample").style.background = bg;
    $("#sample").style.color = fg;
    let r = ratio(fg, bg);
    let check = (name, min) => '<span class="g ' + (r >= min ? "ok" : "no") + '">' + name + (r >= min ? " pass" : " fail") + "</span>";
    $("#grades").innerHTML = '<span class="big">' + r.toFixed(2) + ":1</span>" + check("AA text", 4.5) + check("AA large", 3) + check("AAA text", 7);
  }
  function setLab(fg, bg) { $("#fgh").value = fg; $("#bgh").value = bg; lab(); }

  // ===== EVENTS =====
  // Presets
  $("#pre").innerHTML = PRESETS.map(c => '<button class="dot" style="background:' + c + '" data-c="' + c + '"></button>').join("");
  $("#pre").onclick = (e) => { if (e.target.dataset.c) { hex = e.target.dataset.c; render(); } };

  // Brand picker
  pk.oninput = (e) => { hex = e.target.value; render(); };
  hx.oninput = (e) => {
    let v = e.target.value.trim();
    if (v[0] !== "#") v = "#" + v;
    if (/^#[0-9a-f]{6}$/i.test(v)) { hex = v.toLowerCase(); render(); }
  };
  $("#rnd").onclick = () => { hex = toHex(Math.random()*360, 0.45 + Math.random()*0.4, 0.45 + Math.random()*0.12); render(); };

  // Light / Dark
  $("#mL").onclick = () => { mode = "light"; render(); };
  $("#mD").onclick = () => { mode = "dark"; render(); };

  // Export format
  $("#fC").onclick = () => { fmt = "css"; render(); };
  $("#fJ").onclick = () => { fmt = "json"; render(); };
  $("#fT").onclick = () => { fmt = "tw"; render(); };

  // Lab inputs
  $("#fgc").oninput = (e) => setLab(e.target.value, $("#bgh").value);
  $("#bgc").oninput = (e) => setLab($("#fgh").value, e.target.value);
  $("#fgh").oninput = lab;
  $("#bgh").oninput = lab;

  // Swap: Badilishana Text na Background
  $("#swap").onclick = () => setLab($("#bgh").value, $("#fgh").value);
  // Fix to AA: Rekebisha text hadi ipate 4.5
  $("#fix").onclick = () => setLab(fixFg($("#fgh").value, $("#bgh").value, 4.5), $("#bgh").value);
  // Auto: Chagua nyeusi au nyeupe kiotomatiki
  $("#auto").onclick = () => setLab(readable($("#bgh").value), $("#bgh").value);

  // Toast + Copy
  let toastTimer;
  function toast(msg) {
    let el = $("#toast");
    el.textContent = msg; el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("on"), 1800);
  }
  async function copyText(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch(e) {
      let a = document.createElement("textarea"); a.value = text;
      document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove();
    }
    toast(msg);
  }
  $("#copy").onclick = () => copyText(codeBox.textContent, "Copied to clipboard");
  scaleBox.onclick = (e) => {
    let b = e.target.closest(".sw");
    if (b) copyText(b.dataset.h, "Copied " + b.dataset.h);
  };

  // ===== ANZA =====
  render();
  lab();
//==Final Update==🖍️🪄
});
