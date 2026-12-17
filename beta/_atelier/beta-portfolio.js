/* Atelier bêta propre au portfolio (version 20, 17 décembre 2026).
   Un sélecteur sur le côté : on choisit une proposition, la page change tout de suite.
   Les propositions dépendent de la page ouverte (un travail, Mon univers, Contact, À propos, un site personnel).
   Rien n'est envoyé nulle part : les choix restent dans ce navigateur (localStorage). Le site final n'est pas touché. */
(function () {
  if (window.__betaPortfolio) return; window.__betaPortfolio = 1;
  var CLE = "beta-portfolio-v20";
  var R = {};
  try { R = JSON.parse(localStorage.getItem(CLE) || "{}"); } catch (e) { R = {}; }
  var H = document.documentElement;

  /* Chaque groupe : où il s'applique, son nom, ses propositions [clé, nom, petite explication]. */
  var GROUPES = [
    { id: "fiche", ou: "travail", nom: "🪪 La fiche d'identité (cadre, matière, période, format)", choix: [
      ["", "Actuelle", "Les cases séparées par des points, comme sur le site final."],
      ["cartes", "Cartes en verre", "Chaque information dans sa propre carte de verre, en grille."],
      ["tableau", "Tableau sobre", "Deux colonnes, le nom à gauche, la valeur à droite, comme une fiche technique."],
      ["ticket", "Ticket d'entrée", "Un billet avec une découpe pointillée, comme un ticket de cinéma."],
      ["cartel", "Cartel de musée", "Petit texte aligné à gauche, filets fins, comme à côté d'un tableau."],
      ["frise", "Frise", "Les quatre informations reliées par une ligne, de gauche à droite."],
      ["badges", "Gros badges", "Quatre pastilles rondes et généreuses, l'information en gros."],
      ["passeport", "Passeport", "Une carte d'identité : le logo du travail en photo, les champs à côté."],
      ["ligne", "Une seule ligne", "Tout sur une ligne, séparé par des points médians, très discret."],
      ["neon", "Néon", "Contour lumineux à la couleur du travail, texte en capitales espacées."]
    ]},
    { id: "puces", ou: "travail", nom: "🏷️ Les étiquettes (sous le logo et dans la fiche)", choix: [
      ["", "Actuelles", "Les pilules pleines du site final."],
      ["pointilles", "Pointillés", "Contour en pointillés, fond transparent."],
      ["contour", "Contour fin", "Un filet de 1 px, très léger."],
      ["carrees", "Coins carrés", "Rectangles à coins à peine arrondis, plus éditorial."],
      ["capitales", "Capitales espacées", "Petites capitales, lettres espacées, sans fond."],
      ["points", "Avec un point", "Un petit point de couleur devant chaque étiquette."],
      ["verre", "Verre", "Pilules de verre floutées qui laissent passer le fond."]
    ]},
    { id: "ecrin", ou: "travail", nom: "💎 L'écrin (le haut de la page du travail)", choix: [
      ["", "Centré", "Comme sur le site final : logo, étiquettes, phrase, visuels au centre."],
      ["colonnes", "Deux colonnes", "Le logo et le texte à gauche, les visuels à droite."],
      ["magazine", "Couverture de magazine", "Le titre très grand, aligné à gauche, comme une une."],
      ["cinema", "Cinéma", "Deux bandes noires en haut et en bas, comme un film en salle."],
      ["clair", "Voile léger", "Le fond se voit davantage, le voile sombre est allégé."],
      ["sombre", "Voile profond", "Le fond s'efface, le logo ressort au maximum."],
      ["minimal", "Minimal", "Plus de visuels en éventail : le logo, les étiquettes, la phrase, les boutons."]
    ]},
    { id: "diapo", ou: "travail", nom: "🎞️ Les diaporamas", choix: [
      ["", "Actuels", "Le lecteur du site final."],
      ["verre", "Cadre de verre", "Un cadre de verre épais autour de la diapositive."],
      ["blanc", "Bord blanc", "Un passe-partout blanc, comme une photo encadrée."],
      ["incline", "Incliné 3D", "La diapositive légèrement penchée, qui se redresse au survol."],
      ["projection", "Salle de projection", "Fond très sombre, lueur de projecteur sous la diapositive."],
      ["ombre", "Grande ombre", "Une ombre portée longue et douce."]
    ]},
    { id: "tuiles", ou: "univers", nom: "🌌 Les tuiles de Mon univers", choix: [
      ["", "Actuelles", "Les tuiles et les affiches du site final."],
      ["polaroid", "Polaroïd", "Un cadre blanc épais et une légende en bas."],
      ["dore", "Cadre doré", "Un filet or autour de chaque tuile, comme le logo sarcelle et or."],
      ["verre", "Verre", "Un contour de verre et un reflet en haut."],
      ["incline", "Inclinées", "Chaque tuile légèrement penchée, droite au survol."],
      ["rondes", "Très arrondies", "Des coins de 28 px, plus doux."],
      ["flou", "Fond flou", "L'image floutée derrière, le sujet net au centre (utile pour les logos sans fond)."]
    ]},
    { id: "contact", ou: "contact", nom: "✉️ La page Contact", choix: [
      ["", "Actuelle", "La page du site final."],
      ["carte", "Carte de visite", "Les moyens de contact dans une carte blanche, comme une carte de visite."],
      ["colonnes", "Deux colonnes", "Le titre à gauche, les contacts et le formulaire à droite."],
      ["lettre", "Lettre", "Fond papier, texte foncé, formulaire comme une lettre."],
      ["minimal", "Minimal", "Plus d'aurore ni de paillettes : seulement le texte et les boutons."]
    ]},
    { id: "apropos", ou: "apropos", nom: "🙋 La page À propos", choix: [
      ["", "Actuelle", "La page du site final."],
      ["editorial", "Éditorial", "Grand titre, texte en colonne étroite, portrait plus petit."],
      ["portrait", "Portrait en avant", "Le portrait en grand, le texte en dessous."],
      ["bento", "Bento serré", "Les blocs plus serrés, en grille régulière."],
      ["minimal", "Minimal", "Sans aurore ni anneau autour du portrait."]
    ]},
    { id: "site", ou: "site", nom: "🌐 L'intégration des sites personnels", choix: [
      ["", "Actuelle", "Le site dans un cadre, comme sur le site final."],
      ["navigateur", "Fenêtre de navigateur", "Une fausse barre de navigateur avec trois points de couleur au-dessus du site."],
      ["telephone", "Téléphone", "Le site dans un cadre de téléphone, centré."],
      ["tablette", "Tablette", "Le site dans un cadre de tablette."],
      ["plein", "Plein cadre", "Le site prend toute la largeur, sans bord."]
    ]}
  ];

  function ouSuisJe() {
    var h = location.hash || "#/";
    if (/^#\/t\//.test(h)) return "travail";
    if (/^#\/univers|^#\/studio|^#\/collection/.test(h)) return "univers";
    if (/^#\/contact/.test(h)) return "contact";
    if (/^#\/a-propos/.test(h)) return "apropos";
    if (/^#\/site\//.test(h)) return "site";
    return "accueil";
  }
  function appliquer() {
    GROUPES.forEach(function (g) { var v = R[g.id] || ""; if (v) H.setAttribute("data-b-" + g.id, v); else H.removeAttribute("data-b-" + g.id); });
    try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {}
  }

  var bouton = document.createElement("button");
  bouton.className = "bp-bouton"; bouton.type = "button";
  bouton.innerHTML = "🧪 <span>Atelier</span>";
  bouton.setAttribute("aria-label", "Ouvrir l'atelier de la bêta");
  var panneau = document.createElement("aside");
  panneau.className = "bp-panneau"; panneau.setAttribute("aria-label", "Atelier de la bêta");
  document.body.appendChild(bouton); document.body.appendChild(panneau);
  bouton.onclick = function () { document.body.classList.toggle("bp-ouvert"); dessiner(); };

  function dessiner() {
    var ici = ouSuisJe();
    var html = '<div class="bp-tete"><b>🧪 L\'atelier de la bêta</b><button type="button" class="bp-x" aria-label="Fermer">×</button></div>' +
      '<p class="bp-aide">Choisis une proposition : la page change tout de suite. Les choix restent dans ce navigateur, le site final ne bouge pas.</p>' +
      '<nav class="bp-liens"><a href="#/t/galeries-lafayette">Un travail</a><a href="#/univers">Mon univers</a><a href="#/contact">Contact</a><a href="#/a-propos">À propos</a><a href="#/site/pensees-de-guigui">Un site</a><a href="beta/histoire-du-logo.html">Histoire du logo</a><a href="barres.html">Les barres</a></nav>';
    var vus = GROUPES.filter(function (g) { return g.ou === ici; });
    if (!vus.length) html += '<p class="bp-vide">Ouvre une page de travail, Mon univers, Contact, À propos ou un site personnel : les propositions de cette page apparaîtront ici.</p>';
    vus.forEach(function (g) {
      html += '<section class="bp-groupe"><h3>' + g.nom + '</h3><div class="bp-choix">' + g.choix.map(function (c) {
        var on = (R[g.id] || "") === c[0];
        return '<button type="button" class="' + (on ? "on" : "") + '" data-g="' + g.id + '" data-v="' + c[0] + '"><b>' + c[1] + '</b><small>' + c[2] + '</small></button>';
      }).join("") + '</div></section>';
    });
    html += '<button type="button" class="bp-raz">Tout remettre comme le site final</button>';
    panneau.innerHTML = html;
    panneau.querySelector(".bp-x").onclick = function () { document.body.classList.remove("bp-ouvert"); };
    panneau.querySelector(".bp-raz").onclick = function () { R = {}; appliquer(); dessiner(); };
    Array.prototype.forEach.call(panneau.querySelectorAll(".bp-choix button"), function (b) {
      b.onclick = function () { R[b.dataset.g] = b.dataset.v; appliquer(); dessiner(); };
    });
  }
  addEventListener("hashchange", function () { if (document.body.classList.contains("bp-ouvert")) setTimeout(dessiner, 60); });
  appliquer(); dessiner();
})();
