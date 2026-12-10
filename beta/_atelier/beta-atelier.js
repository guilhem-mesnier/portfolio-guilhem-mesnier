/* Atelier bêta commun à tous les sites de Guilhem (10 décembre 2026).
   Un panneau d'essais posé sur la dernière version : police, taille, couleurs, verre, ombres, coins, animations.
   Rien n'est envoyé nulle part : les choix restent dans ce navigateur (localStorage). */
(function () {
  if (window.__betaAtelier) return; window.__betaAtelier = 1;
  var CLE = "beta-atelier-" + location.host;
  var R = { police: "", taille: 100, teinte: 0, satu: 100, theme: "", verre: -1, ombre: "", coins: 100, anim: "normal" };
  try { Object.assign(R, JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) {}
  var POLICES = [["Celle du site", ""], ["Système", "system-ui,-apple-system,sans-serif"], ["Arrondie", "ui-rounded,'SF Pro Rounded',system-ui,sans-serif"],
    ["Avenir Next", "'Avenir Next',Avenir,sans-serif"], ["Helvetica Neue", "'Helvetica Neue',Helvetica,Arial,sans-serif"], ["Futura", "Futura,'Century Gothic',sans-serif"],
    ["Gill Sans", "'Gill Sans','Gill Sans MT',sans-serif"], ["Georgia", "Georgia,serif"], ["Didot", "Didot,'Bodoni 72',serif"], ["New York", "ui-serif,'New York',Georgia,serif"],
    ["Menlo", "ui-monospace,Menlo,monospace"], ["Verdana", "Verdana,sans-serif"]];
  var st = document.createElement("style"); st.id = "beta-atelier-regles"; document.head.appendChild(st);
  function appliquer() {
    var c = [];
    if (R.police) c.push("body, body *:not(.beta-atelier):not(.beta-atelier *):not([class*='icon']):not(svg *){font-family:" + R.police + " !important}");
    if (R.taille != 100) c.push("html{zoom:" + (R.taille / 100) + "}.beta-atelier{zoom:" + (100 / R.taille) + "}");
    var f = [];
    if (R.teinte) f.push("hue-rotate(" + R.teinte + "deg)");
    if (R.satu != 100) f.push("saturate(" + (R.satu / 100) + ")");
    if (R.theme === "inverse") f.push("invert(1) hue-rotate(180deg)");
    if (f.length) c.push("html{filter:" + f.join(" ") + "}" + (R.theme === "inverse" ? "img,video,picture,canvas,iframe,svg image{filter:invert(1) hue-rotate(180deg)}" : "") + ".beta-atelier{filter:" + (R.theme === "inverse" ? "invert(1) hue-rotate(180deg)" : "none") + "}");
    if (R.ombre === "aucune") c.push("*:not(.beta-atelier){box-shadow:none !important;text-shadow:none !important}");
    if (R.ombre === "fortes") c.push("[data-beta-ombre]{box-shadow:0 24px 60px -18px rgba(0,0,0,.55),0 6px 18px -8px rgba(0,0,0,.35) !important}");
    if (R.anim === "coupees") c.push("*,*::before,*::after{animation:none !important;transition:none !important}");
    st.textContent = c.join("\n");
    document.querySelectorAll("*").forEach(function (el) {
      if (el.closest(".beta-atelier")) return;
      var s = getComputedStyle(el);
      if (R.verre >= 0) {
        if (el.dataset.betaVerre === undefined && s.backdropFilter && s.backdropFilter !== "none") el.dataset.betaVerre = s.backdropFilter;
        if (el.dataset.betaVerre !== undefined) { var v = "blur(" + R.verre + "px) saturate(" + (R.verre ? 1.6 : 1) + ")"; el.style.setProperty("backdrop-filter", v, "important"); el.style.setProperty("-webkit-backdrop-filter", v, "important"); }
      }
      if (R.ombre === "fortes" && s.boxShadow && s.boxShadow !== "none") el.dataset.betaOmbre = "1";
      if (R.coins != 100) {
        if (el.dataset.betaCoins === undefined) { var r = parseFloat(s.borderTopLeftRadius); if (r > 0 && r < 900) el.dataset.betaCoins = r; }
        if (el.dataset.betaCoins !== undefined) el.style.setProperty("border-radius", (el.dataset.betaCoins * R.coins / 100) + "px", "important");
      }
    });
    var vit = { lentes: 0.35, normal: 1, rapides: 2.2 }[R.anim];
    if (vit && document.getAnimations) document.getAnimations().forEach(function (a) { try { a.playbackRate = vit; } catch (e) {} });
    try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {}
  }
  var p = document.createElement("div"); p.className = "beta-atelier";
  function choix(titre, cle, liste) {
    var h = '<label>' + titre + '</label><div class="ba-choix" data-cle="' + cle + '">';
    liste.forEach(function (x) { h += '<button type="button" data-v="' + String(x[1]).replace(/"/g, "&quot;") + '">' + x[0] + "</button>"; });
    return h + "</div>";
  }
  function curseur(titre, cle, min, max, pas, unite) {
    return '<label>' + titre + ' <b data-aff="' + cle + '"></b></label><input type="range" data-cle="' + cle + '" min="' + min + '" max="' + max + '" step="' + pas + '" data-unite="' + unite + '">';
  }
  p.innerHTML = '<button type="button" class="ba-tete">🧪 Atelier bêta <span>▾</span></button><div class="ba-corps">' +
    '<p class="ba-intro">Version bêta de test : essaie, rien n\'est enregistré sur le site.</p>' +
    choix("Police", "police", POLICES) + curseur("Taille du texte", "taille", 80, 130, 5, " %") +
    curseur("Teinte des couleurs", "teinte", -180, 180, 10, "°") + curseur("Couleurs plus vives ou plus douces", "satu", 0, 200, 10, " %") +
    choix("Thème", "theme", [["Celui du site", ""], ["Inversé (clair ↔ sombre)", "inverse"]]) +
    curseur("Flou du verre (−1 = celui du site)", "verre", -1, 60, 1, " px") +
    choix("Ombres", "ombre", [["Celles du site", ""], ["Aucune", "aucune"], ["Fortes", "fortes"]]) +
    curseur("Arrondi des coins", "coins", 0, 300, 10, " %") +
    choix("Animations", "anim", [["Normales", "normal"], ["Lentes", "lentes"], ["Rapides", "rapides"], ["Coupées", "coupees"]]) +
    '<button type="button" class="ba-zero">Tout remettre comme le site</button></div>';
  document.body.appendChild(p);
  p.querySelector(".ba-tete").onclick = function () { p.classList.toggle("ferme"); };
  function rafraichir() {
    p.querySelectorAll(".ba-choix").forEach(function (d) { d.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", String(R[d.dataset.cle]) === b.dataset.v); }); });
    p.querySelectorAll("input[type=range]").forEach(function (i) { i.value = R[i.dataset.cle]; p.querySelector('[data-aff="' + i.dataset.cle + '"]').textContent = R[i.dataset.cle] + i.dataset.unite; });
  }
  p.addEventListener("click", function (e) {
    var b = e.target.closest(".ba-choix button"); if (!b) return;
    R[b.parentNode.dataset.cle] = b.dataset.v; rafraichir(); appliquer();
  });
  p.addEventListener("input", function (e) { if (e.target.dataset.cle) { R[e.target.dataset.cle] = +e.target.value; rafraichir(); appliquer(); } });
  p.querySelector(".ba-zero").onclick = function () { try { localStorage.removeItem(CLE); } catch (e) {} location.reload(); };
  rafraichir(); appliquer();
  setInterval(function () { if (R.anim !== "normal" || R.verre >= 0 || R.coins != 100 || R.ombre === "fortes") appliquer(); }, 2500);
  if (window.innerWidth < 700) p.classList.add("ferme");
})();
