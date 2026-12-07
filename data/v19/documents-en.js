/* La page de chaque travail, bloc par bloc, dans l'ordre logique du travail.
   k : diapo (diaporama, s'ouvre dans la fenêtre flottante), pages (document en portrait), images, article (texte web),
       youtube, video, carrousel (gardé tel quel pour Basilic), infographie (image très haute).
   src : le document de départ dans hd.js (s1, s2…), sel : seulement certaines pages. */

const LOGICIELS_NOMS={
 canva:"Canva",indesign:"Adobe InDesign",illustrator:"Adobe Illustrator",photoshop:"Adobe Photoshop",
 "adobe-express":"Adobe Express",procreate:"Procreate",gemini:"Gemini",wordpress:"WordPress",spotify:"Spotify",deezer:"Deezer","youtube-music":"YouTube Music",
 "pixelmator-pro":"Pixelmator Pro",keynote:"Keynote",pages:"Pages","google-docs":"Google Docs",word:"Microsoft Word",
 youtube:"YouTube","google-analytics":"Google Analytics 4","davinci-resolve":"DaVinci Resolve",figma:"Figma",capcut:"CapCut",filmora:"Wondershare Filmora",affinity:"Affinity","after-effects":"Adobe After Effects","premiere-pro":"Adobe Premiere Pro",lightroom:"Adobe Lightroom"
};

/* Les logiciels lus dans les fichiers eux-mêmes (le logiciel qui a fabriqué chaque PDF ou chaque vidéo). */
const LOGICIELS={
 "livret-accueil":["keynote","pages"],
 "stage-m1":["pages","canva","pixelmator-pro","gemini","google-docs"],
 "memoire-metamorphoses":["word"],
 "kithara":["canva"],
 "zefil":["canva","illustrator","davinci-resolve","figma"],
 "a-ton-rythme":["photoshop","illustrator","indesign","adobe-express","procreate","gemini","canva","wordpress","spotify","deezer","youtube-music"],
 "audit-juridique":["canva"],
 "analyse-discours":["canva"],
 "basilic":["canva"],
 "data-ga4":["google-analytics","google-docs"],
 "newsletter-ia":["canva"],
 "gestion-projet":["google-docs"],
 "anglais-wbd":["google-docs"],
 "tx-jewelry":["keynote"],
 "audit-monoprix":["canva","google-docs"],
 "preconisations-monoprix":["canva"],
 "galeries-lafayette":["canva","google-docs"],
 "ess":["canva"],
 "petits-debrouillards":["google-docs"],
 "infography-project":["illustrator"],
 "skye-events":["illustrator","pixelmator-pro"],
 "cadrage-a69":["pages"],
 "newsletter-en-vrai":["pages"],
 "enquete-mails":["google-docs"],
 "baraka-jeux":["pages","google-docs","canva"],
 "fragonard":["canva","youtube"],
 "boz":["canva","indesign"],
 "nuit-des-musees":["canva"],
 "pere-lucien":["canva"],
 "communication-de-crise":["google-docs"],
 "odette-du-puigaudeau":["google-docs","youtube"],
 "etrange-festival":["photoshop","keynote"],
 "electric-jazzy-album":["photoshop"],
 "moodboard":["photoshop"],
 "organisations-communicantes":["canva"],
 "burn-out-numerique":["word"]
};

/* Le type de travail : une étiquette de plus, à côté du semestre, de la matière et des thèmes.
   « Recherche » est réservé au mémoire. */
const TYPES={
 "livret-accueil":["Internship assignment","Booklet","Slideshow"],
 "stage-m1":["Internship assignment","Guide","Posters","Film"],
 "memoire-metamorphoses":["Research","Thesis","Defence"],
 "kithara":["Brand creation","Slideshow","Video"],
 "zefil":["Brand creation","Brand book","Video","Podcast","Newsletter"],
 "a-ton-rythme":["Campaign","Brand guidelines","Posters","Logbook"],
 "audit-juridique":["Audit"],
 "analyse-discours":["Analysis","Oral presentation"],
 "basilic":["Audit","Oral presentation"],
 "data-ga4":["Audit","Data report"],
 "newsletter-ia":["Newsletter"],
 "gestion-projet":["Management tool"],
 "anglais-wbd":["Analysis","English"],
 "tx-jewelry":["Product launch","Slideshow"],
 "audit-monoprix":["Audit","Written report","Slideshow"],
 "preconisations-monoprix":["Recommendations","Slideshow"],
 "galeries-lafayette":["Reception study","Written report","Slideshow"],
 "ess":["Oral presentation"],
 "petits-debrouillards":["Written report"],
 "infography-project":["Graphic design","Posters"],
 "skye-events":["Graphic design","Logo","Brand identity"],
 "cadrage-a69":["Media analysis","Written report"],
 "newsletter-en-vrai":["Audit","Newsletter"],
 "enquete-mails":["Survey","Written report"],
 "baraka-jeux":["Articles","Writing","Podcast"],
 "fragonard":["Graphic design","Advertising","Video"],
 "boz":["Brand creation","Brand book"],
 "nuit-des-musees":["Survey","Press kit","Slideshow"],
 "pere-lucien":["Media planning","Social media"],
 "communication-de-crise":["Simulation","Written report"],
 "odette-du-puigaudeau":["Video","Popular science"],
 "etrange-festival":["Poster","Creative report"],
 "electric-jazzy-album":["Album cover","Graphic design"],
 "moodboard":["Mood board","Graphic design"],
 "organisations-communicantes":["Presentation","Analysis"],
 "burn-out-numerique":["Article","Analysis"]
};

/* Ce qui remplace les données de départ quand elles étaient fausses ou incomplètes. */
const CORRECTIONS={
 "zefil":{groupe:2},
 "infography-project":{
  consigne:"Following Illustrator tutorials 1, 2, 3, 5 and 6, then handing in your own version of two posters, Mesita Cocktails and The Winery, with all text in English.",
  fait:"Two posters drawn in vector in Illustrator: The Winery, the opening poster for a wine and tapas bar, and Mesita Cocktails, a cocktail glass at sunset.",
  dev:"Two technical exercises: paths, gradients, information hierarchy (name, date, place) and a limited palette that stays readable from a distance."
 },
 "skye-events":{
  consigne:"A real brief: Skye Events, which organises sports events on the Isle of Skye in Scotland, wants a new logo, simpler and readable on social media for an international audience, in colour and in black and white, with the choices explained in English.",
  fait:"The Skye Events logo: the Neist Point cliff in a circle, in emerald green and in black and white, with Caveat Brush lettering set in an arc, followed by a series of trials and variations.",
  dev:"Real brand work: a circle that fits in a profile picture, a single colour that also works in black and white, and a landscape everyone recognises."
 }
};

/* L'univers de chaque travail : la police des titres, le motif du fond, la couleur de la lueur. */
const THEMES={
 "kithara":{police:"Playfair Display",motif:"etoiles",lueur:"#f0c9a8"},
 "zefil":{police:"Playfair Display",motif:"vagues",lueur:"#7fc4f0"},
 "a-ton-rythme":{police:"Super Dream",motif:"bulles",lueur:"#b49cff"},
 "boz":{police:"Bebas Neue",motif:"burgers",lueur:"#ff4d4d"},
 "etrange-festival":{police:"Bebas Neue",motif:"neons",lueur:"#ff2bd6"},
 "fragonard":{police:"Playfair Display",motif:"fleurs",lueur:"#f4b7c8"},
 "galeries-lafayette":{police:"Playfair Display",motif:"or",lueur:"#e8d5a3"},
 "memoire-metamorphoses":{police:"Playfair Display",motif:"etoiles",lueur:"#d8b45a"},
 "tx-jewelry":{police:"Playfair Display",motif:"or",lueur:"#81d8d0"},
 "electric-jazzy-album":{police:"Playfair Display",motif:"or",lueur:"#d4a94a"},
 "infography-project":{police:"Alfa Slab One",motif:"points",lueur:"#f6c177"},
 "skye-events":{police:"Caveat Brush",motif:"vagues",lueur:"#7fd6d0"},
 "odette-du-puigaudeau":{police:"Playfair Display",motif:"dunes",lueur:"#f6e3c0"},
 "nuit-des-musees":{police:"Playfair Display",motif:"etoiles",lueur:"#5aa9ff"},
 "audit-monoprix":{police:"Bebas Neue",motif:"points",lueur:"#ff6b81"},
 "preconisations-monoprix":{police:"Bebas Neue",motif:"points",lueur:"#ff6b81"},
 "livret-accueil":{police:"Sofia Pro",motif:"points",lueur:"#f2c14e"},
 "stage-m1":{police:"Sofia Pro",motif:"points",lueur:"#4fd8bd"},
 "data-ga4":{police:"Sora",motif:"grille",lueur:"#f9ab00"}
};

const DOCS={
 "stage-m1":[
  {t:"The guide for professionals",p:"Housing, services, social life and admission: everything a health and social care professional needs to know to direct an older person towards an independent-living residence.",k:"pages",src:"s1"},
  {t:"The welcome posters",p:"Two A3 posters, one per residence, put up on the doors to welcome new residents.",k:"pages",src:"s2"},
  {t:"The point-of-view film",p:"A tour of the Marie et Marius Viple residence, as if you were walking in yourself.",k:"video",src:"video/pov-viple.mp4",vertical:true,poster:"img/travaux/stage-m1/poster-pov.webp",noyt:true}
 ],
 "livret-accueil":[
  {t:"The review presented on 10 June",p:"The slideshow from the review meeting: the approach, the staff survey, the workshops, then the booklet.",k:"diapo",src:"s1"},
  {t:"The welcome booklet, A4 format",p:"The final version of 28 June, designed for screen and print.",k:"pages",src:"s2"},
  {t:"The welcome booklet, A5 format",p:"The same version, laid out as a pocket booklet handed out on the first day.",k:"pages",src:"s3"}
 ],
 "memoire-metamorphoses":[
  {t:"The defence on 2 September 2026",p:"The defence slideshow, in dark mode.",k:"diapo",src:"s2"}
 ],
 "kithara":[
  {t:"The oral presentation",p:"The brand, its targets and personas, its editorial line, its website, its budget and a blog article, in twenty-three slides. Group project (3 students).",k:"diapo",src:"s1"},
  {t:"The boxes",p:"The mock-ups of the three boxes: Lisbon, Thailand, Latin America.",k:"diapo",src:"s2"},
  {t:"The site map",k:"diapo",src:"s3"},
  {t:"The calendar document",k:"diapo",src:"s4"}
 ],
 "zefil":[
  {t:"The videos",p:"The forty-two-second advertisement for social media, edited in DaVinci Resolve, next to footage from the shoot.",k:"verticales",items:[{v:"video/pub-zefil.mp4",img:"img/zefil/pub15.jpg",t:"The advertisement"},{img:"img/zefil/pub3.jpg",t:"The bracelet"},{img:"img/zefil/pub9.jpg",t:"The thread"}]},
  {t:"The podcast",p:"“From A to Zefil”, the brand's audio thread: its trailer, edited in DaVinci Resolve.",k:"verticales",items:[{img:"img/zefil/pub22.jpg",t:"The podcast trailer"},{img:"img/zefil/podcast-lecteur.webp",t:"From A to Zefil"},{img:"img/zefil/podcast-ecran.webp",t:"The release announcement"}]},
  {t:"The brand book",p:"The brand's graphic thread: logo, colours, typefaces, pattern.",k:"pages",src:"s2",pile:true},
  {t:"The welcome newsletter",p:"The story of Zefil from A to Z, mocked up in Figma. For the website, the designer's photos are replaced with jewellery photos from the same campaign.",k:"tranches",src:"img/zefil/newsletter-histoire.webp"},
  {t:"The behind-the-scenes newsletter",p:"Making a bracelet, from thread to hand, mocked up in Figma.",k:"tranches",src:"img/zefil/newsletter-coulisses.webp"},
  {t:"The oral presentation",p:"The brand's six threads, from its story to its community.",k:"diapo",src:"s1"}
 ],
 "a-ton-rythme":[
  {t:"The brainstorming",p:"The targets, goals, ideas and mood board, taken from the logbook.",k:"diapo",src:"s3",sel:["p15","p16","p17","p18"]},
  {t:"The brand guidelines",p:"The campaign's logo, colours, typefaces and characters.",k:"diapo",src:"s2"},
  {t:"The posters",p:"Five characters: fatigue, anxiety, isolation, sadness, and gentleness to answer them.",k:"images",ims:["img/ssu/Affiche-Fatigue-V3.jpg","img/ssu/Affiche-Anxiete-V3.jpg","img/ssu/Affiche-Isolement-V3.jpg","img/ssu/Affiche-Tristesse-V3.jpg","img/ssu/Affiche-Douceur.jpg"],portrait:true},
  {t:"The campaign",p:"The playlist covers and the materials that extend the posters.",k:"images",ims:["img/ssu/1-cover-playlist-ssu.jpg","img/ssu/2-cover-playlist-ssu.jpg","img/ssu/3-cover-playlist-ssu.jpg"]},
  {t:"The final slideshow",p:"Presenting the campaign to the University Health Service: the meeting, the heart of the project, a walk through the materials, and what comes next.",k:"diapo",src:"s4"},
  {t:"The working slideshow",p:"The group's brainstorming: the leads, the trials and the campaign choices, before the final version.",k:"diapo",src:"s1"},
  {t:"The logbook",p:"The project week by week: the meeting, the benchmark, the choices, the schedule.",k:"diapo",src:"s3"},
  {t:"The flashcards",p:"The campaign's four flashcards for the University Health Service, with titles at the same height.",k:"diapo",src:"s5"}
 ],
 "audit-juridique":[{t:"The audit",k:"diapo",src:"s1"}],
 "analyse-discours":[{t:"The oral presentation",k:"diapo",src:"s1"}],
 "basilic":[{t:"The website audit",p:"The slide carousel, as is.",k:"carrousel",src:"s1"}],
 "data-ga4":[{t:"The report",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "gestion-projet":[{t:"The risk matrix",k:"pages",src:"s1"}],
 "anglais-wbd":[{t:"The analysis",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "tx-jewelry":[{t:"The presentation",k:"diapo",src:"s1"}],
 "audit-monoprix":[
  {t:"The audit report",k:"article"},
  {t:"The oral presentation",k:"diapo",src:"s1"},
  {t:"The original report",k:"pages",src:"s2"}
 ],
 "preconisations-monoprix":[{t:"The recommendations",k:"diapo",src:"s1"}],
 "galeries-lafayette":[
  {t:"The report",k:"article"},
  {t:"The oral presentation",k:"diapo",src:"s1"},
  {t:"The original report",k:"pages",src:"s2"}
 ],
 "ess":[{t:"The presentation",k:"diapo",src:"s1"}],
 "petits-debrouillards":[{t:"The reading-group posters",p:"Two posters for the association's group reading workshops, in November and December 2024.",k:"images",portrait:true,ims:["img/travaux/petits-debrouillards/affiche-arpentage-novembre-2024.webp","img/travaux/petits-debrouillards/affiche-arpentage-decembre-2024.webp"]},{t:"The report",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "infography-project":[
  {t:"The brief sheet",p:"The Illustrator tutorials and the two posters to recreate.",k:"images",ims:["img/infography/consigne-tutoriels.webp"],portrait:true},
  {t:"The Winery, a wine bar poster",p:"First Illustrator exercise: a poster in English, drawn in vector from the tutorial, then reinterpreted.",k:"pages",src:"s1"},
  {t:"Mesita Cocktails, Illustrator practice",p:"Second exercise: a cocktail glass at sunset, all flat colours and gradients.",k:"pages",src:"s2"}
 ],
 "skye-events":[
  {t:"The brief sheet",p:"The Skye Events brief: a simpler logo, readable on social media.",k:"images",ims:["img/infography/consigne-skye.webp"],portrait:true},
  {t:"Skye Events, the logo",p:"The real brief: the Neist Point cliff in a circle, a single colour, a black and white version, the choices explained in English.",k:"images",ims:["img/hd/infography-project/s3-p01.webp"],portrait:true},
  {t:"The Skye Events logo trials",k:"images",ims:["img/infography/skye-silhouette-logo-01.jpg","img/infography/skye-logo-variante-01.jpg","img/infography/skye-logo-variante-03.jpg","img/infography/skye-logo-variante-05.jpg","img/infography/skye-logo-variante-06.jpg","img/infography/skye-logo-variante-07.jpg","img/infography/skye-logo-cover-02.jpg","img/infography/skye-logo-cover-04.jpg","img/infography/skye-text-logo-01.jpg"]}
 ],
 "cadrage-a69":[{t:"The report",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "newsletter-en-vrai":[{t:"The analysis",k:"article"},{t:"Interactive communication",p:"The presentation of the interactive communication, in fourteen slides. Group project (6 students).",k:"diapo",src:"s2"},{t:"The original document",k:"pages",src:"s1"}],
 "enquete-mails":[{t:"The survey report",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "baraka-jeux":[{t:"The articles",k:"article"},{t:"The Baraka+ podcast report",p:"The full press kit, in eleven pages: the presentation, the name, the music, the length, the frequency, the themes, the platforms, the team and the episode transcript. The participants' first names are hidden. Group project (5 students).",k:"pages",src:"s2"},{t:"The original document",k:"pages",src:"s1"}],
 "fragonard":[
  {t:"The video",p:"The reworked advertisement, on video.","k":"video","yt":"TjgDN8iSae0","src":"video/fragonard.mp4","poster":"img/fragonard/affiche-video.jpg"},
  {t:"The slideshow",p:"The artist, the painting, its colours, then the advertisement.",k:"diapo",src:"s1"}
 ],
 "boz":[
  {t:"The brand presentation",k:"diapo",src:"s1"},
  {t:"The brand book",k:"diapo",src:"s2"}
 ],
 "nuit-des-musees":[
  {t:"The press kit",p:"The written report, in portrait format: method, diagnosis and recommendations.",k:"pages",src:"s1"},
  {t:"The questionnaire results",p:"The participants' 127 answers, as summarised by the form.",k:"infographie",src:"img/musees/resultats-questionnaire.webp"},
  {t:"The slideshow",p:"The group's oral presentation.",k:"diapo",src:"s2"}
 ],
 "pere-lucien":[{t:"The media plan",k:"pages",src:"s1"}],
 "communication-de-crise":[{t:"The report",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "odette-du-puigaudeau":[
  {t:"The video",p:"The portrait of Odette du Puigaudeau, published on YouTube, with the thumbnail made for the occasion.","k":"video","src":"video/odette.mp4","vertical":true,"poster":"img/odette/miniature.jpg"},
  {t:"The creative report",p:"The research, the angle, the slide-by-slide script.",k:"article"},
  {t:"The original document",k:"pages",src:"s1"}
 ],
 "etrange-festival":[
  {t:"The poster",p:"The poster for the 31st edition, then the same poster in the street.",k:"images",ims:["img/etrange/affiche-31e-edition.jpg","img/etrange/affiche-dans-la-rue.jpg"],portrait:true},
  {t:"The creative report",p:"Sixteen pages: the festival, the mood board, the poster, its analysis and its mock-ups.",k:"diapo",src:"s1"}
 ],
 "electric-jazzy-album":[{t:"The cover",p:"The mood board, a working version, the final cover and the vinyl.",k:"images",ims:["img/m1/jazzy-album-moodboard.jpg","img/m1/jazzy-album-version-4.jpg","img/m1/jazzy-album-pochette.jpg","img/m1/jazzy-album-vinyle.jpg"]}],
 "moodboard":[{t:"The mood board",k:"images",ims:["img/m1/moodboard-personnel.jpg"]}],
 "organisations-communicantes":[{t:"The presentation",p:"The five parts of the presentation, from communication as the foundation of the organisation to today's challenges.",k:"diapo",src:"s1"}],
 "burn-out-numerique":[{t:"The article",k:"article"},{t:"The original document",k:"pages",src:"s1"}],
 "newsletter-ia":[{t:"The newsletter",p:"The full email, from the hook to the sign-up button. The speakers' names are hidden.",k:"tranches",src:"img/travaux/newsletter-ia/newsletter-conference-ia.webp"}]
};
