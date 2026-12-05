(function () {
  "use strict";

  /* ---------- menu móvel ---------- */
  var tg = document.querySelector(".navtoggle"), nav = document.getElementById("menu");
  tg.addEventListener("click", function () {
    var open = tg.getAttribute("aria-expanded") === "true";
    tg.setAttribute("aria-expanded", String(!open));
    tg.setAttribute("aria-label", open ? "Abrir menu" : "Fechar menu");
    nav.classList.toggle("is-open", !open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { tg.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }
  });

  /* ---------- malha de elementos finitos (placa com furo, solução de Kirsch) ---------- */
  var svg = document.getElementById("mesh");
  if (svg) {
  var X0 = 16, Y0 = 16, X1 = 464, Y1 = 284, CX = 240, CY = 150, A = 52;
  var NT = 72, NR = 11;

  function rectHit(t) {
    var dx = Math.cos(t), dy = Math.sin(t), s = Infinity;
    if (dx > 1e-9) s = Math.min(s, (X1 - CX) / dx);
    if (dx < -1e-9) s = Math.min(s, (X0 - CX) / dx);
    if (dy > 1e-9) s = Math.min(s, (Y1 - CY) / dy);
    if (dy < -1e-9) s = Math.min(s, (Y0 - CY) / dy);
    return [CX + s * dx, CY + s * dy];
  }

  // sigma_xx / sigma_0 para tração uniaxial em x (Kirsch)
  function sxx(x, y) {
    var r = Math.hypot(x - CX, y - CY), t = Math.atan2(y - CY, x - CX);
    var a2 = (A * A) / (r * r);
    return 1 - a2 * (1.5 * Math.cos(2 * t) + Math.cos(4 * t)) + 1.5 * a2 * a2 * Math.cos(4 * t);
  }

  var STOPS = [[0, [36, 52, 112]], [0.3, [33, 120, 160]], [0.5, [45, 160, 110]], [0.7, [190, 200, 60]], [0.86, [240, 150, 40]], [1, [210, 60, 40]]];
  function cmap(v) {
    v = Math.max(0, Math.min(1, v));
    for (var i = 1; i < STOPS.length; i++) {
      if (v <= STOPS[i][0]) {
        var a = STOPS[i - 1], b = STOPS[i], f = (v - a[0]) / (b[0] - a[0]);
        return "rgb(" + [0, 1, 2].map(function (k) { return Math.round(a[1][k] + f * (b[1][k] - a[1][k])); }).join(",") + ")";
      }
    }
  }

  var P = [];
  for (var i = 0; i < NT; i++) {
    var t = (i / NT) * 2 * Math.PI, h = [CX + A * Math.cos(t), CY + A * Math.sin(t)], e = rectHit(t), row = [];
    for (var j = 0; j <= NR; j++) {
      var s = Math.pow(j / NR, 1.7);
      row.push([h[0] + s * (e[0] - h[0]), h[1] + s * (e[1] - h[1])]);
    }
    P.push(row);
  }

  var frag = [];
  function tri(a, b, c, k) {
    var mx = (a[0] + b[0] + c[0]) / 3, my = (a[1] + b[1] + c[1]) / 3;
    var v = (sxx(mx, my) + 0.6) / 3.6;
    frag.push('<path class="el" style="--d:' + k + 'ms" d="M' + a[0].toFixed(1) + " " + a[1].toFixed(1) + "L" + b[0].toFixed(1) + " " + b[1].toFixed(1) + "L" + c[0].toFixed(1) + " " + c[1].toFixed(1) + 'Z" fill="' + cmap(v) + '"/>');
  }
  for (i = 0; i < NT; i++) {
    var n = (i + 1) % NT;
    for (j = 0; j < NR; j++) {
      var p00 = P[i][j], p01 = P[i][j + 1], p10 = P[n][j], p11 = P[n][j + 1];
      var k = j * 45 + (i % 6) * 6;
      if ((i + j) % 2) { tri(p00, p10, p11, k); tri(p00, p11, p01, k); }
      else { tri(p00, p10, p01, k); tri(p10, p11, p01, k); }
    }
  }
  // setas de carregamento
  var arrows = "";
  for (var y = 40; y <= 260; y += 44) {
    arrows += '<path class="load" d="M' + (X0 - 2) + " " + y + "h-12m4-4-4 4 4 4" + '"/><path class="load" d="M' + (X1 + 2) + " " + y + "h12m-4-4 4 4-4 4" + '"/>';
  }
  svg.innerHTML = '<g class="mesh">' + frag.join("") + "</g>" + arrows;
  }

  /* ---------- filtro de publicações ---------- */
  var btns = document.querySelectorAll(".filter");
  if (btns.length) {
    var linha = new URLSearchParams(location.search).get("linha") || "";
    var nomes = {};
    try { nomes = JSON.parse(document.getElementById("linhas-json").textContent); } catch (e) {}
    if (linha && !nomes[linha]) linha = "";
    var aviso = document.querySelector(".filter-linha");
    if (linha && aviso) { aviso.querySelector("strong").textContent = nomes[linha]; aviso.hidden = false; }
    function apply(tipo) {
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.tipo === tipo)); });
      document.querySelectorAll(".pub").forEach(function (p) {
        p.hidden = !((!tipo || p.dataset.tipo === tipo) && (!linha || (" " + p.dataset.linhas + " ").indexOf(" " + linha + " ") > -1));
      });
      document.querySelectorAll(".pubyear").forEach(function (y) {
        y.hidden = !y.querySelector(".pub:not([hidden])");
      });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { apply(b.dataset.tipo); }); });
    apply("");
  }
})();
