/* Violencia de barrio: DC vs WIZ — copia local sin dependencias externas.
   Reproduce el comportamiento de la página original: intro animada con
   música y efectos, historia narrada en 6 partes y función completa. */
(function () {
  "use strict";
  var M = "assets/media/";
  var IMG = {
    logo: M + "logo.jpg", poster: M + "poster.jpg",
    portraitWiizz: M + "portrait-wiizz.png", portraitDc: M + "portrait-dc.png",
    clash: M + "clash.png", burst: M + "burst.png", music: M + "music.mp3",
    video: M + "opening.mp4", gameplay: M + "gameplay.mp4",
    crewCorona: M + "crew-corona.png", crewChino: M + "crew-chino.png",
    crewRubio: M + "crew-rubio.png", crewBeanie: M + "crew-beanie.png",
    miguel: M + "miguel.png", morgan: M + "morgan.png", duo: M + "duo.png",
    sponsor: M + "sponsor.mp4", promo: M + "promo.png", aliados: M + "aliados.png",
    morganMiguel: M + "morgan-miguel.jpg"
  };

  var FIGHTERS_MAIN = [
    { id: "king-dc", name: "Player 1", side: "1P", tagline: "El que llega con la hoodie y se queda con la corona.", image: IMG.portraitDc, accent: "blue", stats: [["Fuerza", 92], ["Velocidad", 78], ["Carisma", 96]] },
    { id: "wiizz", name: "Player 2", side: "2P", tagline: "Camiseta roja, puños eléctricos, cero paciencia.", image: IMG.portraitWiizz, accent: "red", stats: [["Fuerza", 88], ["Velocidad", 94], ["Carisma", 90]] }
  ];
  var FIGHTERS_CREW = [
    { id: "corona", name: "Player 3", side: "3P", tagline: "Gorra con corona, lentes de sol y la última palabra de la esquina.", image: IMG.crewCorona, accent: "blue", stats: [["Fuerza", 86], ["Velocidad", 72], ["Carisma", 93]] },
    { id: "chino", name: "Player 4", side: "4P", tagline: "El más joven de la barra, el que siempre llega primero al pleito.", image: IMG.crewChino, accent: "yellow", stats: [["Fuerza", 78], ["Velocidad", 91], ["Carisma", 88]] },
    { id: "rubio", name: "Player 5", side: "5P", tagline: "Sangre fría y reflejos de otro nivel.", image: IMG.crewRubio, accent: "gold", stats: [["Fuerza", 82], ["Velocidad", 87], ["Carisma", 80]] },
    { id: "beanie", name: "Player 6", side: "6P", tagline: "Gorro negro, sonrisa tranquila y golpes que no se ven venir.", image: IMG.crewBeanie, accent: "red", stats: [["Fuerza", 84], ["Velocidad", 85], ["Carisma", 91]] }
  ];
  var ALL_FIGHTERS = FIGHTERS_MAIN.concat(FIGHTERS_CREW);

  var SCENES = [
    { id: "studio", label: "Estudio", duration: 2200, sfx: [["riser", 0], ["impact", 900]] },
    { id: "logos", label: "Logos", duration: 3200, sfx: [["whoosh", 0], ["whoosh", 900], ["impact", 1600], ["lightning", 1700]] },
    { id: "clash", label: "Choque", duration: 2600, sfx: [["impact", 0], ["lightning", 260]] },
    { id: "roster", label: "Elenco", duration: 4200, sfx: [["whoosh", 0], ["whoosh", 600], ["impact", 1200], ["whoosh", 1500]] },
    { id: "crew", label: "La banda", duration: 3800, sfx: [["whoosh", 0], ["whoosh", 500], ["whoosh", 1000], ["whoosh", 1500], ["impact", 2400]] },
    { id: "title", label: "Título", duration: 3200, sfx: [["impact", 0], ["whoosh", 900]] },
    { id: "end", label: "Insert coin", duration: 0, sfx: [["coin", 0]] }
  ];

  var E_IMG = { src: IMG.morganMiguel, alt: "Morgan y Miguel juntos, ella con alas de vampiro y él con su armadura roja", position: "center 6%" };
  var D_IMG = { src: IMG.morganMiguel, alt: "Miguel con la armadura roja y Morgan a su lado", position: "center 42%" };
  var STORY = [
    { id: "titulo", heading: "🔥 DC y Wizz: La Amenaza que Devoró al Barrio", paragraphs: [], audio: M + "voz1.wav",
      images: [{ src: IMG.poster, alt: "La banda del barrio reunida, en caricatura" }, E_IMG] },
    { id: "heroes", heading: "🏔️ Los Héroes del Barrio", paragraphs: [
      "En lo alto de las montañas, DC entrenaba como una fuerza de la naturaleza. Su lema era conocido por todos: jamás dice que no a una trifulca. Si lo retaban, él bajaba de la montaña sin dudar.",
      "Abajo en el barrio estaba Wizz. No era tan imponente, pero su coraje no tenía límites. Había perdido 28 veces contra DC, pero jamás dejó de levantarse. Ahora, esa rivalidad quedaría en segundo plano. Algo mucho más peligroso amenazaba con destruirlo todo."],
      audio: M + "voz2.wav",
      images: [{ src: IMG.portraitDc, alt: "DC, el gigante de las montañas", position: "center 18%" }, { src: IMG.portraitWiizz, alt: "Wizz, el de más coraje del barrio", position: "center 18%" }] },
    { id: "morgan", heading: "🌑 Morgan: El Misterio que Cambió a Todo", paragraphs: [
      "Todo empezó con Morgan, la figura misteriosa que apareció de la nada junto a Miguel:",
      "🔮 Nadie supo jamás si Morgan era una mujer de belleza inquietante, o si en realidad era un hombre que había pasado por una operación tan extraordinaria y perfecta que ya no se podía distinguir qué era al principio. Era como si su verdadera identidad se hubiera perdido entre sombras y secretos.",
      "Sea como sea, Morgan ejerció sobre Miguel una influencia oscura y absoluta. Lo alejó de todos: ya no había reuniones, ni risas, ni pollitos, ni carnita asada. Miguel miraba a sus amigos desde la distancia, y la soledad se transformó en algo terrible dentro de él."],
      audio: M + "voz3.wav", images: [E_IMG, D_IMG] },
    { id: "miguel", heading: "💀 Miguel: La Amenaza Más Grande del Mundo", paragraphs: [
      "Un día, Miguel apareció transformado. Morgan estaba a su lado, y juntos emanaban un poder oscuro que hacía temblar el suelo. Miguel ya no era solo una persona amargada. Se había convertido en algo mucho peor:",
      "🌑 \"Todas esas fiestas, esas risas, todo eso es debilidad. Voy a terminar con todo. No habrá más reuniones, no habrá más alegría. Desde hoy, destruiré cada depósito, cada barril, cada lugar donde alguien se reúna para ser feliz. Y empezaré por este barrio… y luego el mundo entero.\"",
      "No eran palabras vacías. En esa misma semana, depósitos enteros de bebidas desaparecieron en distintas ciudades del mundo. Silos y bodegas se vaciaban de la nada. Miguel, con el poder que Morgan le había dado, comenzó a cumplir su amenaza. La gente salía a las calles temblando, sin saber si al día siguiente tendrían algo que brindar. El peligro no era una pelea callejera. Era el fin de la alegría humana."],
      audio: M + "voz4.wav", images: [D_IMG, { src: IMG.burst, alt: "El poder oscuro de Miguel" }] },
    { id: "batalla", heading: "⚔️ La Última Batalla del Barrio", paragraphs: [
      "DC y Wizz se miraron, y sin decir una palabra, se entendieron. Rivales de toda la vida, ahora hombro con hombro. Detrás de ellos, la bandita completa: los que jugaban en la cancha, los que encendían la parrilla, los que siempre estaban ahí. Todos sabían que quizás no regresarían, pero nadie dudó un segundo.",
      "—No vamos a pelear contra él —dijo DC con voz de trueno—. Vamos a pelear por él.",
      "—Ese no es mi hermano —gritó Wizz con los ojos llenos de determinación—. Miguel es el que se reía con nosotros. Y lo vamos a traer de vuelta. ¡Cueste lo que cueste!",
      "La batalla fue brutal. Morgan lanzaba sombras que helaban el aire, y Miguel golpeaba con una furia que casi los destruye a todos. Entre golpes y gritos, la bandita no dejaba de llamarlo por su nombre, de recordarle quién era. Pero Morgan lo tenía demasiado cegado. Miguel levantó la mano y al otro lado del continente, más depósitos desaparecieron. Estaba a punto de consumirlo todo."],
      audio: M + "voz5.wav",
      images: [{ src: IMG.clash, alt: "DC y Wizz chocando puños antes de la batalla" }, { src: IMG.aliados, alt: "Los aliados de Mikel en la calle del arcade, con la bandera del PRI", position: "center 34%" }] },
    { id: "final", heading: "❓ EL FINAL: ¿Lo lograron?", paragraphs: [], audio: M + "voz6.wav",
      images: [{ src: IMG.burst, alt: "El último golpe de la batalla" }, E_IMG] }
  ];
  var SHOT_MS = 4800;

  var TOP = [
    [1, "Grand Theft Auto 6", "El gigante del momento"], [2, "Violencia de barrio: DC vs WIZ", "Nuestro juego"],
    [3, "Elden Ring", "El reto de los jefes"], [4, "Red Dead Redemption 2", "Mundo abierto de leyenda"],
    [5, "Fortnite", "La batalla de cada día"], [6, "Minecraft", "Construir sin límites"],
    [7, "Call of Duty", "Puro reflejo"], [8, "EA Sports FC", "La cancha de siempre"],
    [9, "God of War Ragnarök", "Furia nórdica"], [10, "Mario Kart 8", "Carreras para la banda"]
  ];

  function el(id) { return document.getElementById(id); }
  function letters(text) {
    return text.split("").map(function (ch, i) {
      return '<span class="op-letter" style="--i:' + i + ';--extra:0ms">' + (ch === " " ? "\u00A0" : ch) + "</span>";
    }).join("");
  }
  function styleVars(i, extra) { return "--i:" + i + ";--extra:" + (extra || 0) + "ms"; }

  /* ---------- Contenido estático: elenco y top 10 ---------- */
  el("pageRoster").innerHTML = ALL_FIGHTERS.map(function (f) {
    return '<article class="page-fighter"><div class="page-fighter-photo"><img src="' + f.image + '" alt="Retrato de ' + f.name + ' en estilo cómic" loading="lazy"></div>' +
      '<div class="page-fighter-body"><h3 class="page-fighter-name">' + f.name + "</h3><p class=\"page-fighter-text\">" + f.tagline + "</p></div></article>";
  }).join("");
  el("topGames").innerHTML = TOP.map(function (t) {
    var ours = t[0] === 2;
    return '<li class="page-top-row' + (ours ? " is-ours" : "") + '"' + (ours ? ' data-testid="top-games-ours"' : "") + ">" +
      '<span class="page-top-rank">' + t[0] + '</span><span class="page-top-name">' + t[1] + '</span><span class="page-top-note">' + t[2] + "</span></li>";
  }).join("");

  /* ---------- Audio de la intro: música MP3 + efectos Web Audio ---------- */
  var audioCtx = null, masterGain = null, noiseBuf = null, musicEl = null;
  var muted = false, musicAvailable = true;
  var MASTER_VOL = 0.55, MUSIC_VOL = 0.5;
  function ensureCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) throw new Error("Web Audio no disponible");
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = MASTER_VOL;
      masterGain.connect(audioCtx.destination);
      noiseBuf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate), audioCtx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function playSfx(name) {
    if (muted) return;
    var ctx;
    try { ctx = ensureCtx(); } catch (e) { console.warn("[opening] no se pudo iniciar el audio", e); return; }
    var t = ctx.currentTime;
    function noise(vol, dur) {
      var src = ctx.createBufferSource(); src.buffer = noiseBuf;
      var g = ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      src.connect(g); g.connect(masterGain);
      src.start(t); src.stop(t + dur + 0.05);
      return { src: src, g: g };
    }
    if (name === "impact") {
      var o = ctx.createOscillator(); o.type = "sine";
      o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.42);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.95, t); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.5);
      o.connect(g); g.connect(masterGain); o.start(t); o.stop(t + 0.55);
      var n = noise(0.55, 0.28), f = ctx.createBiquadFilter(); f.type = "lowpass";
      f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(320, t + 0.28);
      n.src.disconnect(); n.src.connect(f); f.connect(n.g);
      return;
    }
    if (name === "whoosh") {
      var n2 = noise(0.32, 0.4), bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(320, t); bp.frequency.exponentialRampToValueAtTime(4200, t + 0.34);
      n2.src.disconnect(); n2.src.connect(bp); bp.connect(n2.g);
      return;
    }
    if (name === "lightning") {
      var n3 = noise(0.4, 0.5), hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1400;
      var sq = ctx.createOscillator(); sq.type = "square"; sq.frequency.value = 26;
      var sg = ctx.createGain(); sg.gain.value = 0.3;
      sq.connect(sg); sg.connect(n3.g.gain); sq.start(t); sq.stop(t + 0.5);
      n3.src.disconnect(); n3.src.connect(hp); hp.connect(n3.g);
      return;
    }
    if (name === "riser") {
      var saw = ctx.createOscillator(); saw.type = "sawtooth";
      saw.frequency.setValueAtTime(90, t); saw.frequency.exponentialRampToValueAtTime(880, t + 0.85);
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass";
      lp.frequency.setValueAtTime(500, t); lp.frequency.exponentialRampToValueAtTime(5200, t + 0.85);
      var rg = ctx.createGain();
      rg.gain.setValueAtTime(1e-4, t); rg.gain.exponentialRampToValueAtTime(0.28, t + 0.6); rg.gain.exponentialRampToValueAtTime(1e-4, t + 0.95);
      saw.connect(lp); lp.connect(rg); rg.connect(masterGain); saw.start(t); saw.stop(t + 1);
      return;
    }
    function coin(freq, at, dur) {
      var o = ctx.createOscillator(); o.type = "square"; o.frequency.value = freq;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.22, at); g.gain.exponentialRampToValueAtTime(1e-4, at + dur);
      o.connect(g); g.connect(masterGain); o.start(at); o.stop(at + dur + 0.02);
    }
    coin(880, t, 0.09); coin(1320, t + 0.1, 0.12);
  }
  function startMusic() {
    if (!musicEl) {
      musicEl = new Audio(IMG.music);
      musicEl.loop = true; musicEl.volume = MUSIC_VOL;
      musicEl.addEventListener("error", function () { console.warn("[opening] no se pudo cargar la música"); musicAvailable = false; });
    }
    musicEl.muted = muted; musicEl.currentTime = 0;
    musicEl.play().catch(function (e) { console.warn("[opening] la música necesita un gesto del usuario", e); musicAvailable = false; });
  }
  function stopMusic() { if (musicEl) { musicEl.pause(); musicEl.currentTime = 0; } }

  /* ---------- Escenas de la intro ---------- */
  function sceneStudio() {
    return '<div class="op-scene op-scene--studio"><div class="op-studio-glow" aria-hidden="true"></div>' +
      '<div class="op-studio"><div class="op-studio-mark"><span>MC</span><i aria-hidden="true">★</i></div>' +
      '<p class="op-studio-name">MANUEL COMICS</p><p class="op-studio-sub">presenta</p></div>' +
      '<div class="op-shine" aria-hidden="true"></div><div class="op-flash" aria-hidden="true"></div><div class="op-shock" aria-hidden="true"></div></div>';
  }
  function sceneLogos() {
    return '<div class="op-scene op-scene--logos"><div class="op-burst" style="background-image:url(' + IMG.burst + ')" aria-hidden="true"></div><div class="op-lines" aria-hidden="true"></div>' +
      '<div class="op-lockup"><div class="op-logo-row op-logo-row--top"><span class="op-player-tag op-player-tag--red">1P</span><span class="op-word op-word--red">' + letters("DC") + '</span></div>' +
      '<div class="op-vs-slot"><span class="op-vs">VS</span><span class="op-vs-spark" aria-hidden="true"></span></div>' +
      '<div class="op-logo-row op-logo-row--bottom"><span class="op-word op-word--violet">' + letters("WIZ") + '</span><span class="op-player-tag op-player-tag--blue">2P</span></div></div>' +
      '<div class="op-jolt" aria-hidden="true"></div><div class="op-flash op-flash--late" aria-hidden="true"></div></div>';
  }
  function sceneClash() {
    return '<div class="op-scene op-scene--clash"><img class="op-clash-img" src="' + IMG.clash + '" alt="" aria-hidden="true"><div class="op-lines op-lines--fast" aria-hidden="true"></div>' +
      '<div class="op-bubble op-bubble--main"><span>¡CLASH!</span></div><div class="op-bubble op-bubble--side">violencia de barrio</div><div class="op-flash" aria-hidden="true"></div></div>';
  }
  function cardMain(f, i) {
    var stats = f.stats.map(function (s) {
      return '<div class="op-stat"><span class="op-stat-label">' + s[0] + '</span><span class="op-stat-track"><i style="width:' + s[1] + '%"></i></span></div>';
    }).join("");
    return '<article class="op-card op-card--' + f.accent + '" style="' + styleVars(i) + '"><div class="op-card-photo"><img src="' + f.image + '" alt="' + f.name + ' en estilo cómic"></div>' +
      '<div class="op-card-plate"><span class="op-card-name">' + f.name + '</span></div><div class="op-card-stats">' + stats + "</div></article>";
  }
  function cardCrew(f, i) {
    return '<article class="op-crew-card" style="' + styleVars(i, 1400) + '"><div class="op-crew-photo"><img src="' + f.image + '" alt="' + f.name + ' en estilo cómic"></div>' +
      '<div class="op-crew-plate"><span class="op-crew-name">' + f.name + "</span></div></article>";
  }
  function sceneRoster() {
    return '<div class="op-scene op-scene--roster"><div class="op-roster-bg" aria-hidden="true"></div><div class="op-roster-wrap">' +
      '<div class="op-roster">' + FIGHTERS_MAIN.map(cardMain).join("") + '<div class="op-roster-vs" aria-hidden="true">VS</div></div>' +
      '<div class="op-roster-crew"><span class="op-roster-crew-label">La banda</span>' + FIGHTERS_CREW.map(cardCrew).join("") + "</div></div></div>";
  }
  function sceneCrew() {
    var big = FIGHTERS_CREW.map(function (f, i) {
      return '<article class="op-crew-big op-crew-big--' + f.accent + '" style="' + styleVars(i) + '"><div class="op-crew-big-photo"><img src="' + f.image + '" alt="' + f.name + ' en estilo cómic"></div>' +
        '<div class="op-crew-big-plate"><span class="op-crew-big-name">' + f.name + '</span></div><p class="op-crew-big-tag">' + f.tagline + "</p></article>";
    }).join("");
    return '<div class="op-scene op-scene--crew"><div class="op-roster-bg" aria-hidden="true"></div><div class="op-lines op-lines--fast" aria-hidden="true"></div>' +
      '<div class="op-crew-line">' + big + '</div><p class="op-crew-caption"><span>La banda completa</span><i aria-hidden="true">★</i></p></div>';
  }
  function sceneTitle() {
    return '<div class="op-scene op-scene--title"><div class="op-burst op-burst--dim" style="background-image:url(' + IMG.burst + ')" aria-hidden="true"></div>' +
      '<div class="op-title-lockup"><p class="op-title-kicker">Manuel Comics presenta</p>' +
      '<h2 class="op-title-main"><span class="op-title-line op-title-line--red">DC</span><span class="op-title-vs">vs</span><span class="op-title-line op-title-line--violet">WIZ</span></h2>' +
      '<p class="op-ribbon"><span>Violencia de barrio</span></p><p class="op-title-foot">Manuel Comics · edición barrio</p></div></div>';
  }
  function sceneEnd() {
    return '<div class="op-scene op-scene--end"><div class="op-end-mark" aria-hidden="true">MC</div><p class="op-insert">INSERT COIN</p>' +
      '<button type="button" class="op-arcade-btn" data-testid="opening-replay-end" id="openingReplayEnd">Ver otra vez</button>' +
      '<p class="op-end-note">© 2026 Manuel Comics · Violencia de barrio</p>' +
      (musicAvailable ? "" : '<p class="op-end-note op-end-note--warn">Sin música en este dispositivo: la intro corre igual.</p>') + "</div>";
  }
  function sceneIdle() {
    return '<div class="op-scene op-scene--idle"><div class="op-burst op-burst--idle" style="background-image:url(' + IMG.burst + ')" aria-hidden="true"></div>' +
      '<div class="op-idle-content"><p class="op-idle-kicker">Manuel Comics · árcade de barrio</p>' +
      '<div class="op-idle-lockup"><span class="op-word op-word--red op-word--idle">DC</span><span class="op-vs op-vs--idle">VS</span><span class="op-word op-word--violet op-word--idle">WIZ</span></div>' +
      '<p class="op-ribbon op-ribbon--idle"><span>Violencia de barrio</span></p>' +
      '<button type="button" class="op-start" data-testid="opening-start" id="openingStart"><span class="op-start-dot" aria-hidden="true"></span>Pulsa start</button>' +
      '<p class="op-idle-hint">15 segundos de intro · con sonido · se puede repetir</p></div></div>';
  }
  var SCENE_RENDER = { studio: sceneStudio, logos: sceneLogos, clash: sceneClash, roster: sceneRoster, crew: sceneCrew, title: sceneTitle };

  /* ---------- Estado de la intro ---------- */
  var stage = el("openingStage"), shell = el("openingShell");
  var opState = "idle", opStep = 0, opRun = 0, opTimers = [];
  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  function applyReduced() { stage.classList.toggle("is-reduced", reducedMQ.matches); }
  applyReduced();
  if (reducedMQ.addEventListener) reducedMQ.addEventListener("change", applyReduced);

  function renderProgress() {
    el("openingProgress").innerHTML = SCENES.map(function (s, n) {
      var cls = "opening-segment" + ((opState === "done" || (opState === "playing" && n < opStep)) ? " is-done" : "") + ((opState === "playing" && n === opStep) ? " is-active" : "");
      return '<span class="' + cls + '" title="' + s.label + '"></span>';
    }).join("");
  }
  function renderStage() {
    var html;
    if (opState === "idle") html = sceneIdle();
    else if (opState === "done") html = sceneEnd();
    else html = '<div class="op-scene-frame">' + SCENE_RENDER[SCENES[opStep].id]() + "</div>";
    stage.innerHTML = html + '<div class="op-frame" aria-hidden="true"></div><div class="op-scanlines" aria-hidden="true"></div>';
    stage.setAttribute("data-state", opState);
    stage.setAttribute("data-scene", opState === "playing" ? SCENES[opStep].id : opState);
    var startBtn = el("openingStart");
    if (startBtn) startBtn.addEventListener("click", startOpening);
    var replayBtn = el("openingReplayEnd");
    if (replayBtn) replayBtn.addEventListener("click", startOpening);
    var label = opState === "idle" ? "Intro lista" : opState === "done" ? "Fin de la intro" : SCENES[opStep].label;
    el("openingStatus").textContent = label;
    el("openingA11y").textContent = opState === "playing" ? "Reproduciendo: " + label :
      opState === "done" ? "La intro terminó. Puedes repetirla o grabar la pantalla para tener el video." : "Opening listo para reproducir.";
    el("openingPlay").textContent = opState === "playing" ? "Saltar" : opState === "done" ? "Repetir" : "Play";
    renderProgress();
  }
  function clearOpTimers() { opTimers.forEach(clearTimeout); opTimers = []; }
  function scheduleScene() {
    clearOpTimers();
    if (opState !== "playing") return;
    var scene = SCENES[opStep];
    if (!scene) return;
    scene.sfx.forEach(function (pair) { opTimers.push(setTimeout(function () { playSfx(pair[0]); }, pair[1])); });
    if (scene.duration === 0) {
      opState = "done"; stopMusic(); renderStage();
    } else {
      opTimers.push(setTimeout(function () { opStep += 1; renderStage(); scheduleScene(); }, scene.duration));
    }
  }
  function startOpening() { opRun += 1; opStep = 0; opState = "playing"; renderStage(); startMusic(); scheduleScene(); }
  function skipOpening() { clearOpTimers(); opStep = SCENES.length - 1; opState = "done"; stopMusic(); renderStage(); }
  function toggleMute() {
    muted = !muted;
    if (musicEl) musicEl.muted = muted;
    if (masterGain) masterGain.gain.value = muted ? 0 : MASTER_VOL;
    var b = el("openingMute");
    b.setAttribute("aria-pressed", String(muted));
    b.textContent = muted ? "Sonido off" : "Sonido on";
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); return; }
    if (shell.requestFullscreen) shell.requestFullscreen().catch(function () {});
  }
  el("openingPlay").addEventListener("click", function () { if (opState === "playing") skipOpening(); else startOpening(); });
  el("openingMute").addEventListener("click", toggleMute);
  el("openingFullscreen").addEventListener("click", toggleFullscreen);
  document.addEventListener("keydown", function (e) {
    var t = e.target;
    // Los controles nativos de medios deben recibir sus propias teclas.
    if (t instanceof HTMLElement && ["INPUT", "TEXTAREA", "BUTTON", "A", "SELECT", "VIDEO", "AUDIO"].indexOf(t.tagName) >= 0) return;
    if (e.code === "Space") { e.preventDefault(); if (opState === "playing") skipOpening(); else startOpening(); }
    else if (e.key.toLowerCase() === "m") toggleMute();
    else if (e.key.toLowerCase() === "f") toggleFullscreen();
  });
  renderStage();

  /* ---------- Historia narrada ---------- */
  var storyAudio = new Audio(); storyAudio.preload = "auto";
  var storyPart = 0, storyState = "idle", storyShot = 0, storyTimer = null;
  function storyLead(idx) {
    return idx === STORY.length - 1 ? "Aquí se acaba la historia. ¿Volverá Miguel a ser el de antes?" :
      "La amenaza que devoró al barrio, contada desde el principio. Dale play y escucha.";
  }
  function renderStoryFrame() {
    var part = STORY[storyPart];
    var imgs = part.images.map(function (im, n) {
      return '<img class="story-shot' + (n === storyShot ? " is-active" : "") + '" src="' + im.src + '" alt="' + im.alt + '" style="object-position:' + (im.position || "center") + '" loading="' + (storyPart === 0 ? "eager" : "lazy") + '">';
    }).join("");
    el("storyFrame").innerHTML = imgs + '<div class="story-frame-glow" aria-hidden="true"></div><div class="story-frame-tag">Parte ' + (storyPart + 1) + " de " + STORY.length + "</div>";
  }
  function renderStoryCaption() {
    var part = STORY[storyPart];
    el("storyHeading").textContent = part.heading;
    el("storyParas").innerHTML = part.paragraphs.length > 0
      ? part.paragraphs.map(function (p) { return '<p class="story-text"></p>'; }).join("")
      : '<p class="story-text story-text--lead"></p>';
    var nodes = el("storyParas").children;
    part.paragraphs.forEach(function (p, i) { nodes[i].textContent = p; });
    if (part.paragraphs.length === 0) nodes[0].textContent = storyLead(storyPart);
  }
  function renderStoryControls() {
    var label = storyState === "playing" ? "Pausar" : storyState === "paused" ? "Continuar" : storyState === "done" ? "Otra vez" : "Play";
    var btn = el("storyPlay");
    btn.setAttribute("aria-label", label);
    btn.innerHTML = '<span aria-hidden="true">' + (storyState === "playing" ? "❚❚" : "▶") + "</span>" + label;
    el("storyStatus").textContent = storyState === "playing" ? "Narrando…" : storyState === "paused" ? "En pausa" :
      storyState === "done" ? "Fin de la historia" : storyState === "error" ? "No se pudo cargar la voz" : "Toca Play para escuchar la historia";
    el("storyPlayer").setAttribute("data-state", storyState);
  }
  function stopStoryTimer() { if (storyTimer) { clearInterval(storyTimer); storyTimer = null; } }
  function startStoryTimer() {
    stopStoryTimer();
    if (storyState !== "playing" || STORY[storyPart].images.length < 2) return;
    storyTimer = setInterval(function () {
      storyShot = (storyShot + 1) % STORY[storyPart].images.length;
      renderStoryFrame();
    }, SHOT_MS);
  }
  function loadStoryPart(idx) {
    storyPart = idx; storyShot = 0;
    storyAudio.src = STORY[idx].audio; storyAudio.load();
    renderStoryFrame(); renderStoryCaption();
  }
  storyAudio.addEventListener("ended", function () {
    if (storyPart + 1 < STORY.length) loadStoryPart(storyPart + 1);
    else { storyState = "done"; stopStoryTimer(); renderStoryControls(); }
    if (storyState === "playing") storyAudio.play().catch(function () { storyState = "paused"; renderStoryControls(); });
  });
  storyAudio.addEventListener("error", function () { storyState = "error"; stopStoryTimer(); renderStoryControls(); });
  function setStoryPlaying(playing) {
    storyState = playing ? "playing" : "paused";
    renderStoryControls();
    if (playing) {
      storyAudio.play().catch(function (e) { console.error("story audio play blocked", e); storyState = "paused"; renderStoryControls(); });
      startStoryTimer();
    } else { storyAudio.pause(); stopStoryTimer(); }
  }
  el("storyPlay").addEventListener("click", function () {
    if (storyState === "playing") { setStoryPlaying(false); return; }
    if (storyState === "done" || storyState === "error") loadStoryPart(0);
    setStoryPlaying(true);
  });
  el("storyRestart").addEventListener("click", function () { loadStoryPart(0); setStoryPlaying(true); });
  loadStoryPart(0); renderStoryControls();

  /* ---------- Función completa (diálogo) ---------- */
  var PHASES = ["opening", "gameplay", "story"];
  var PHASE_LABELS = { opening: "Opening animado", gameplay: "El juego en movimiento", story: "La historia narrada" };
  var overlay = el("showOverlay"), showVideo = el("showVideo"), showScreen = el("showScreen");
  var showPhaseIdx = 0, showPart = 0, showShot = 0, showDone = false, showTimer = null;
  var showAudio = new Audio();
  var storyBox = document.createElement("div");
  storyBox.id = "showStoryBox";
  showScreen.insertBefore(storyBox, showVideo);
  function stopShowTimer() { if (showTimer) { clearInterval(showTimer); showTimer = null; } }
  function showPauseAll() { showVideo.pause(); showAudio.pause(); stopShowTimer(); }
  function renderShowStory() {
    var part = STORY[showPart];
    storyBox.innerHTML = part.images.map(function (im, n) {
      return '<img class="show-shot' + (n === showShot ? " is-active" : "") + '" src="' + im.src + '" alt="' + im.alt + '" style="object-position:' + (im.position || "center") + '">';
    }).join("") + '<div class="show-screen-glow" aria-hidden="true"></div>';
  }
  function renderShowCaption() {
    var phase = PHASES[showPhaseIdx];
    el("showPhase").textContent = showDone ? "Fin de la función" : PHASE_LABELS[phase] + " · " + (showPhaseIdx + 1) + " de " + PHASES.length;
    overlay.setAttribute("data-phase", showDone ? "done" : phase);
    var heading = el("showHeading"), text = el("showText");
    if (phase === "story" && !showDone) {
      heading.hidden = false; heading.textContent = STORY[showPart].heading;
      text.textContent = STORY[showPart].paragraphs[0] || storyLead(showPart);
    } else {
      heading.hidden = true;
      text.textContent = phase === "opening" ? "Logos, VS eléctrico y las fichas de los seis jugadores." : "La banda del barrio jugando en pantalla.";
    }
    el("showAgain").hidden = !showDone;
  }
  function playShowPhase() {
    var phase = PHASES[showPhaseIdx];
    if (phase === "story") {
      showVideo.hidden = true; storyBox.hidden = false;
      renderShowStory();
      showAudio.src = STORY[showPart].audio; showAudio.load();
      showAudio.play().catch(function (e) { console.error("show story audio blocked", e); });
      stopShowTimer();
      showTimer = setInterval(function () {
        showShot = (showShot + 1) % STORY[showPart].images.length;
        renderShowStory();
      }, SHOT_MS);
    } else {
      storyBox.hidden = true; showVideo.hidden = false;
      showVideo.src = phase === "opening" ? IMG.video : IMG.gameplay;
      showVideo.currentTime = 0;
      showVideo.play().catch(function (e) { console.error("show video play blocked", e); });
    }
    renderShowCaption();
  }
  function nextShowPhase() {
    if (showPhaseIdx + 1 < PHASES.length) { showPhaseIdx += 1; showPart = 0; showShot = 0; playShowPhase(); }
    else { showDone = true; renderShowCaption(); }
  }
  showVideo.addEventListener("ended", nextShowPhase);
  showAudio.addEventListener("ended", function () {
    if (PHASES[showPhaseIdx] !== "story" || showDone) return;
    if (showPart + 1 < STORY.length) {
      showPart += 1; showShot = 0; renderShowStory(); renderShowCaption();
      showAudio.src = STORY[showPart].audio; showAudio.load();
      showAudio.play().catch(function () {});
    } else { showDone = true; stopShowTimer(); renderShowCaption(); }
  });
  function openShow() {
    showDone = false; showPhaseIdx = 0; showPart = 0; showShot = 0;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    playShowPhase();
    el("showClose").focus();
  }
  function closeShow() {
    showPauseAll();
    overlay.hidden = true;
    document.body.style.overflow = "";
    showDone = false; showPhaseIdx = 0; showPart = 0; showShot = 0;
    el("showPlay").focus();
  }
  el("showPlay").addEventListener("click", openShow);
  el("showAgain").addEventListener("click", openShow);
  el("showClose").addEventListener("click", closeShow);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) closeShow();
  });
})();
