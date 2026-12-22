(function () {
  "use strict";
  var P = "../pandoro/";
  var ITEMS = [
    { id: "albero", it: "l'albero di Natale", en: "the Christmas tree", img: P + "art/foto-gubbio.webp", audio: P + "audio/v_albero.mp3" },
    { id: "mercatini", it: "i mercatini di Natale", en: "the Christmas markets", img: P + "art/foto-mercatini.webp", audio: "audio/c_mercatini.mp3" },
    { id: "luci", it: "le luci d'artista", en: "artist light displays", img: P + "art/foto-luci.webp", audio: P + "audio/v_luci_art.mp3" },
    { id: "sculture", it: "le sculture di luce", en: "the light sculptures (Torino)", img: P + "art/foto-luci2.webp", audio: "audio/c_sculture.mp3" },
    { id: "gregorio", it: "San Gregorio Armeno", en: "Napoli's nativity-scene street", img: P + "art/foto-gregorio.webp", audio: "audio/c_gregorio.mp3" },
    { id: "struffoli", it: "gli struffoli", en: "honey dough balls (Napoli)", img: P + "art/foto-struffoli.webp", audio: P + "audio/v_struffoli.mp3" },
    { id: "tombola", it: "la tombola", en: "Italian holiday bingo", img: P + "art/foto-tombola.webp", audio: P + "audio/v_tombola.mp3" },
    { id: "rosso", it: "l'intimo rosso", en: "red underwear for good luck", img: "../v3/art/i/capo-rosso.webp", audio: P + "audio/v_intimo.mp3" },
    { id: "lenticchie", it: "le lenticchie e il cotechino", en: "lentils & sausage for luck", img: P + "art/foto-lenticchie.webp", audio: "audio/c_lenticchie_cotechino.mp3" },
    { id: "tuffo", it: "il tuffo nel Tevere", en: "the New Year's dive into the Tiber", img: P + "art/foto-tevere.webp", audio: P + "audio/v_tuffo.mp3" },
    { id: "vecchie", it: "buttare le cose vecchie", en: "throwing out old things", img: P + "art/foto-finestra.webp", audio: "audio/c_buttare.mp3" }
  ];
  var LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  var CATCHUP_MS = 3000, ROUND_MS = 12000, FREEZE_MS = 1500, SOLO_FAST_MS = 4000;
  var PINFO = [{ name: "Player 1 · Rosso", short: "Rosso" }, { name: "Player 2 · Oro", short: "Oro" }];

  var settings = { mode: "duo", goal: "terno", slow: false, hint: false };
  var G = null;
  var timers = [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; if (G && G.raf) cancelAnimationFrame(G.raf); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- audio (recorded Kokoro MP3 clips) ---------- */
  var voice = new Audio();
  var actx = null;
  function unlockAudio() {
    try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) {}
  }
  function say(src, onend) {
    try {
      voice.pause();
      voice.src = src;
      voice.playbackRate = settings.slow ? 0.8 : 1.0;
      var p = voice.play();
      if (p && p.catch) p.catch(function () {});
      if (onend) { voice.onended = onend; } else { voice.onended = null; }
    } catch (e) {}
  }
  function tone(freq, start, dur, type, vol) {
    if (!actx) return;
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = type || "triangle"; o.frequency.value = freq;
    var t0 = actx.currentTime + start;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function chime(kind) {
    try {
      unlockAudio();
      if (kind === "good") { tone(880, 0, .12); tone(1318, .09, .18); }
      else if (kind === "bonus") { tone(988, 0, .1); tone(1318, .08, .1); tone(1760, .16, .22); }
      else if (kind === "bad") { tone(180, 0, .22, "sawtooth", .1); }
      else if (kind === "win") { [523, 659, 784, 1046, 1318].forEach(function (f, i) { tone(f, i * .11, .3); }); }
      else if (kind === "call") { tone(660, 0, .08, "sine", .1); }
    } catch (e) {}
  }

  /* ---------- shoutouts + confetti ---------- */
  var shoutEl = $("#shout"), shoutT = null;
  function shout(main, sub) {
    shoutEl.innerHTML = esc(main) + (sub ? "<small>" + esc(sub) + "</small>" : "");
    shoutEl.classList.remove("show"); void shoutEl.offsetWidth; shoutEl.classList.add("show");
    clearTimeout(shoutT); shoutT = setTimeout(function () { shoutEl.classList.remove("show"); }, 1300);
  }
  var cv = $("#confetti"), cx = cv.getContext("2d"), parts = [], confRunning = false;
  function confetti(n, big) {
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
    var cols = ["#c1121f", "#f2c14e", "#ffd76a", "#16a34a", "#ffffff", "#e08a00"];
    for (var i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: big ? -20 - Math.random() * H * .5 : H * .35, vx: (Math.random() - .5) * (big ? 6 : 12), vy: big ? 2 + Math.random() * 4 : -6 - Math.random() * 8, s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length], life: 0 });
    if (!confRunning) { confRunning = true; requestAnimationFrame(confStep); }
  }
  function confStep() {
    var H = cv.height;
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.y < H + 30 && p.life < 260; });
    parts.forEach(function (p) { p.life++; p.vy += .18; p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); cx.restore(); });
    if (parts.length) requestAnimationFrame(confStep); else { confRunning = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- views ---------- */
  function show(view) {
    ["start", "game", "fine"].forEach(function (v) { $("#view-" + v).hidden = v !== view; });
    renderTop(view);
    window.scrollTo(0, 0);
  }
  function renderTop(view) {
    var el = $("#topControls");
    var h = "";
    if (view === "game" && G) {
      h += '<span class="tpill" id="topClock">⏱ 0:00</span>';
      h += '<span class="tpill">' + (settings.goal === "terno" ? "⭐ Terno" : "🏆 Tombola") + "</span>";
    }
    h += '<button class="tpill btn' + (settings.slow ? " on" : "") + '" id="topSpeed" type="button">' + (settings.slow ? "🐢 Lento" : "🔊 Normale") + "</button>";
    h += '<button class="tpill btn' + (settings.hint ? " on" : "") + '" id="topHint" type="button">Hint ' + (settings.hint ? "ON" : "OFF") + "</button>";
    if (view !== "start") h += '<button class="tpill btn" id="topHome" type="button">🏠 Menu</button>';
    el.innerHTML = h;
    $("#topSpeed").onclick = function () { settings.slow = !settings.slow; renderTop(view); };
    $("#topHint").onclick = function () { settings.hint = !settings.hint; renderTop(view); if (view === "game") renderCaller(); if (view === "start") renderStartSel(); };
    if ($("#topHome")) $("#topHome").onclick = function () { clearTimers(); try { voice.pause(); } catch (e) {} G = null; show("start"); };
  }

  /* ---------- start ---------- */
  function renderStartSel() {
    $$(".seg-btn").forEach(function (b) {
      var k = b.dataset.set, v = b.dataset.val, on;
      if (k === "slow") on = (v === "1") === settings.slow;
      else if (k === "hint") on = (v === "1") === settings.hint;
      else on = settings[k] === v;
      b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  $$(".seg-btn").forEach(function (b) {
    b.onclick = function () {
      var k = b.dataset.set, v = b.dataset.val;
      if (k === "slow") settings.slow = v === "1";
      else if (k === "hint") settings.hint = v === "1";
      else settings[k] = v;
      renderStartSel(); renderTop("start"); chime("call");
    };
  });
  $("#startBtn").onclick = function () { unlockAudio(); startGame(); };

  /* ---------- game setup ---------- */
  function makePlayer(i) { return { i: i, card: shuffle(ITEMS).slice(0, 9), marked: [false,false,false,false,false,false,false,false,false], score: 0, stars: 0, wrong: 0, frozenUntil: 0, ambo: false, ternoLines: [], tombola: false, stamped: 0 }; }
  function startGame() {
    clearTimers();
    var n = settings.mode === "solo" ? 1 : 2;
    G = { players: [], deck: [], deckPos: 0, callNo: 0, round: null, over: false, startT: Date.now(), elapsed: 0, passes: 0, lastCalled: [] };
    for (var i = 0; i < n; i++) G.players.push(makePlayer(i));
    show("game");
    buildBoards();
    tickClock();
    shout("Via!", settings.mode === "solo" ? "Solo Blitz" : "Rosso vs Oro");
    later(nextCall, 900);
  }
  function tickClock() {
    if (!G || G.over) return;
    G.elapsed = Date.now() - G.startT;
    var s = Math.floor(G.elapsed / 1000), el = $("#topClock");
    if (el) el.textContent = "⏱ " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    later(tickClock, 500);
  }

  function buildBoards() {
    var b = $("#boards");
    b.className = "boards" + (G.players.length === 1 ? " solo" : "");
    b.innerHTML = G.players.map(function (p) {
      var solo = G.players.length === 1;
      return '<div class="board p' + p.i + '" id="board' + p.i + '" data-player="' + p.i + '">' +
        '<div class="board-head"><div class="pname"><span class="dot"></span>' + (solo ? "Solo Blitz · La mia cartella" : PINFO[p.i].name) + '</div>' +
        '<div class="pstats"><span class="stat" data-s="score">0 pt</span><span class="stat" data-s="stars">★ 0</span><span class="stat" data-s="stamped">0/9</span></div></div>' +
        '<div class="grid">' + p.card.map(function (it, k) {
          return '<button class="cell" type="button" data-player="' + p.i + '" data-k="' + k + '" data-id="' + it.id + '" aria-label="' + esc(it.it) + '">' +
            '<img src="' + it.img + '" alt="" draggable="false"><span class="lbl">' + esc(it.it) + '</span><span class="stamp"><b>★</b></span></button>';
        }).join("") + '</div>' +
        '<div class="board-foot"><span class="ms" data-s="ms">Ambo · Terno · Tombola</span><span>Cartella ' + (p.i + 1) + '</span></div>' +
        '<div class="freeze"><span>❄️ Wait 1.5s</span></div></div>';
    }).join("");
    $$(".cell", b).forEach(function (c) { c.onclick = function () { onTap(+c.dataset.player, +c.dataset.k, c); }; });
  }
  function updateStats() {
    G.players.forEach(function (p) {
      var bd = $("#board" + p.i); if (!bd) return;
      $('[data-s="score"]', bd).textContent = p.score + " pt";
      $('[data-s="stars"]', bd).textContent = "★ " + p.stars;
      p.stamped = p.marked.filter(Boolean).length;
      $('[data-s="stamped"]', bd).textContent = p.stamped + "/9";
      var ms = [];
      if (p.ambo) ms.push("AMBO ✓");
      if (p.ternoLines.length) ms.push("TERNO ✓" + (p.ternoLines.length > 1 ? " ×" + p.ternoLines.length : ""));
      if (p.tombola) ms.push("TOMBOLA ✓");
      $('[data-s="ms"]', bd).textContent = ms.length ? ms.join(" · ") : "Ambo · Terno · Tombola";
    });
    if (G.players.length === 2) {
      var a = G.players[0].score, c = G.players[1].score;
      $("#board0").classList.toggle("lead", a > c); $("#board1").classList.toggle("lead", c > a);
    }
  }

  /* ---------- caller ---------- */
  function drawFromDeck() {
    while (true) {
      if (G.deckPos >= G.deck.length) {
        // reshuffle, avoid repeating the last call first
        G.deck = shuffle(ITEMS.map(function (x) { return x.id; }));
        if (G.lastCalled.length && G.deck[0] === G.lastCalled[G.lastCalled.length - 1]) G.deck.push(G.deck.shift());
        G.deckPos = 0; G.passes++;
      }
      var id = G.deck[G.deckPos++];
      // skip if nobody still needs it
      var needed = G.players.some(function (p) { var k = cardIndex(p, id); return k >= 0 && !p.marked[k]; });
      if (needed) return id;
    }
  }
  function cardIndex(p, id) { for (var k = 0; k < 9; k++) if (p.card[k].id === id) return k; return -1; }
  function itemById(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; }

  function nextCall() {
    if (!G || G.over) return;
    var id = drawFromDeck();
    G.callNo++;
    G.lastCalled.push(id);
    var kind = (G.callNo % 2 === 1) ? "foto" : "voce";
    var holders = [];
    G.players.forEach(function (p) { var k = cardIndex(p, id); if (k >= 0 && !p.marked[k]) holders.push(p.i); });
    G.round = { id: id, kind: kind, holders: holders, stampedBy: [], firstBy: null, startT: Date.now(), ending: false, deadline: Date.now() + ROUND_MS, catchEnd: 0 };
    renderCaller();
    chime("call");
    say(itemById(id).audio);
    runBar();
  }
  function renderCaller() {
    if (!G || !G.round) return;
    var r = G.round, it = itemById(r.id);
    var photo = r.kind === "foto";
    var holdersTxt = "";
    if (G.players.length === 2) {
      var names = r.holders.map(function (i) { return PINFO[i].short; });
      holdersTxt = r.holders.length === 2 ? "Su tutte e due le cartelle!" : "Solo sulla cartella <b>" + names[0] + "</b>";
    } else holdersTxt = "Trova la foto sulla tua cartella!";
    var status = r.stampedBy.length ? r.stampedBy.map(function (i) { return (G.players.length === 1 ? "Preso" : PINFO[i].short + " ✓"); }).join(" · ") + (r.catchEnd ? " · l'altro giocatore ha 3 secondi!" : "") : holdersTxt;
    $("#caller").innerHTML =
      '<div class="call-photo' + (photo ? "" : " mystery") + '">' + (photo ? '<img src="' + it.img + '" alt="Chiamata">' : '<span class="q">?</span>') + '</div>' +
      '<div class="call-mid">' +
        '<div class="call-top"><span class="pill num">Chiamata ' + G.callNo + '</span><span class="pill kind">' + (photo ? "📷 FOTO · guarda!" : "🔊 VOCE · ascolta!") + '</span><span class="pill">' + (settings.goal === "terno" ? "Vince: TERNO (3 in fila)" : "Vince: TOMBOLA (9/9)") + '</span></div>' +
        (photo ? '<div class="call-label">Tocca questa foto!</div><div class="call-word">' + esc(it.it) + '</div>'
               : '<div class="call-label">Ascolta e trova la foto!</div><div class="call-word listen">' + ((settings.hint || r.stampedBy.length || r.ending) ? '🔊 ' + esc(it.it) : '🔊 ??? · Ascolta bene!') + '</div>') +
        (settings.hint ? '<div class="call-en">' + esc(it.en) + '</div>' : "") +
        '<div class="call-status" id="callStatus">' + status + '</div>' +
      '</div>' +
      '<div class="call-side"><button class="replay" id="replayBtn" type="button">🔊 Replay Italian</button>' +
        '<button class="nextbtn" id="nextBtn" type="button"' + (r.stampedBy.length ? "" : " disabled") + '>Next Call →</button></div>' +
      '<div class="timerbar"><i id="timerFill"></i></div>';
    $("#replayBtn").onclick = function () { say(it.audio); };
    $("#nextBtn").onclick = function () { if (G.round && G.round.stampedBy.length && !G.round.ending) endRound(); };
  }
  function runBar() {
    if (!G || !G.round || G.over) return;
    var r = G.round, now = Date.now();
    var end = r.catchEnd || r.deadline;
    var total = r.catchEnd ? CATCHUP_MS : ROUND_MS;
    var frac = Math.max(0, Math.min(1, (end - now) / total));
    var f = $("#timerFill"); if (f) { f.style.transform = "scaleX(" + frac + ")"; f.style.background = r.catchEnd ? "linear-gradient(90deg,#c1121f,#f2c14e)" : ""; }
    if (now >= end) {
      if (r.stampedBy.length === 0 && !r.catchEnd) {
        // nobody found it: reveal answer briefly, then move on
        revealMiss();
      } else endRound();
      return;
    }
    G.raf = requestAnimationFrame(runBar);
  }
  function revealMiss() {
    var r = G.round; if (!r || r.ending) return;
    r.ending = true;
    var it = itemById(r.id);
    r.holders.forEach(function (i) {
      var k = cardIndex(G.players[i], r.id);
      var c = $('.cell[data-player="' + i + '"][data-k="' + k + '"]');
      if (c) { c.style.outline = "4px dashed #c1121f"; c.style.outlineOffset = "-4px"; setTimeout(function () { c.style.outline = ""; }, 1600); }
    });
    var st = $("#callStatus"); if (st) st.innerHTML = "⏰ Tempo! Era <b>" + esc(it.it) + "</b>";
    later(function () { afterRound(); }, 1500);
  }
  function endRound() {
    var r = G.round; if (!r || r.ending) return;
    r.ending = true;
    later(afterRound, 650);
  }
  function afterRound() {
    if (!G || G.over) return;
    var w = checkWin();
    if (w) return finish(w);
    nextCall();
  }

  /* ---------- taps ---------- */
  function onTap(pi, k, cell) {
    if (!G || G.over || !G.round || G.round.ending) return;
    var p = G.players[pi], r = G.round, now = Date.now();
    if (now < p.frozenUntil) return;
    if (p.marked[k]) return;
    if (p.card[k].id === r.id) {
      if (r.stampedBy.indexOf(pi) >= 0) return;
      p.marked[k] = true;
      var first = r.stampedBy.length === 0;
      var fast = false;
      p.score += 1;
      if (first) {
        var quick = (now - r.startT) <= SOLO_FAST_MS;
        if (G.players.length === 2 || quick) { p.score += 2; p.stars++; fast = true; }
        r.firstBy = pi;
      }
      r.stampedBy.push(pi);
      cell.classList.add("marked");
      if (fast) { cell.classList.add("fast"); cell.setAttribute("data-bonus", "+2 ★"); }
      chime(fast ? "bonus" : "good");
      var ms = milestones(p);
      updateStats();
      if (ms) celebrateMilestone(p, ms);
      else if (fast) { shout(G.players.length === 2 ? "★ " + PINFO[pi].short + " +2" : "★ Veloce! +2", "Speed bonus"); say("audio/u_veloce.mp3"); }
      // win check happens at end of round so both players can stamp
      var remaining = r.holders.filter(function (i) { return r.stampedBy.indexOf(i) < 0; });
      if (remaining.length === 0) { renderCaller(); endRound(); }
      else {
        if (!r.catchEnd) r.catchEnd = now + CATCHUP_MS;
        renderCaller();
      }
    } else {
      p.wrong++;
      p.frozenUntil = now + FREEZE_MS;
      cell.classList.remove("wrong"); void cell.offsetWidth; cell.classList.add("wrong");
      setTimeout(function () { cell.classList.remove("wrong"); }, 450);
      var bd = $("#board" + pi); bd.classList.add("frozen");
      chime("bad");
      setTimeout(function () { bd.classList.remove("frozen"); }, FREEZE_MS);
    }
  }
  function milestones(p) {
    var best = null;
    var full = p.marked.every(Boolean);
    var newTerno = [];
    LINES.forEach(function (ln, li) {
      if (ln.every(function (k) { return p.marked[k]; }) && p.ternoLines.indexOf(li) < 0) { p.ternoLines.push(li); newTerno.push(li); }
    });
    if (!p.ambo) {
      var ambo = LINES.some(function (ln) { return ln.filter(function (k) { return p.marked[k]; }).length >= 2; });
      if (ambo) { p.ambo = true; best = "ambo"; }
    }
    if (newTerno.length) {
      best = "terno";
      if (settings.goal === "tombola" && p.ternoLines.length === newTerno.length) p.score += 5;
      newTerno.forEach(function (li) { LINES[li].forEach(function (k) { var c = $('.cell[data-player="' + p.i + '"][data-k="' + k + '"]'); if (c) c.classList.add("line"); }); });
    }
    if (full && !p.tombola) { p.tombola = true; best = "tombola"; }
    updateStats();
    return best;
  }
  function celebrateMilestone(p, ms) {
    var who = G.players.length === 2 ? PINFO[p.i].short + " · " : "";
    if (ms === "tombola") { shout("TOMBOLA!", who + "9/9 🎉"); say("audio/u_tombola.mp3"); confetti(160, true); chime("win"); }
    else if (ms === "terno") { shout("TERNO!", who + (settings.goal === "tombola" ? "+5 bonus" : "3 in fila!")); say("audio/u_terno.mp3"); confetti(70, false); }
    else { shout("AMBO!", who + "2 in fila"); say("audio/u_ambo.mp3"); }
  }

  /* ---------- win ---------- */
  function achieved(p) { return settings.goal === "terno" ? p.ternoLines.length > 0 : p.tombola; }
  function checkWin() {
    var ws = G.players.filter(achieved);
    if (!ws.length) {
      // safety: too many passes with no progress -> end
      if (G.passes > 6) return { winner: null, reason: "fine" };
      return null;
    }
    if (ws.length === 2) {
      var a = ws[0], b = ws[1];
      if (a.score === b.score) return { winner: "tie" };
      return { winner: a.score > b.score ? a.i : b.i };
    }
    return { winner: ws[0].i };
  }
  function fmtTime(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var initials = [[null, null], [null, null]], activeSlot = [0, 0];

  function finish(w) {
    G.over = true;
    G.elapsed = Date.now() - G.startT;
    clearTimers();
    var solo = G.players.length === 1;
    var goalWord = settings.goal === "terno" ? "TERNO!" : "TOMBOLA!";
    var title;
    if (solo) title = "🏆 Solo Blitz Complete! " + goalWord;
    else if (w.winner === "tie") title = "🤝 Pareggio! It's a tie — " + goalWord;
    else if (w.winner == null) title = "⏰ Tempo! Fine della partita";
    else title = "🏆 Player " + (w.winner + 1) + " (" + PINFO[w.winner].short + ") Wins — " + goalWord;
    var date = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    initials = [[null, null], [null, null]]; activeSlot = [0, 0];
    var html = '<div class="win-banner"><div class="kicker">🏆 Risultato Finale · Tombola Blitz</div><h2>' + esc(title) + '</h2>' +
      '<div class="sub">' + (settings.goal === "terno" ? "Terno · Quick (3 in a row)" : "TOMBOLA · Full Card (9/9)") + " · ⏱ " + fmtTime(G.elapsed) + " · " + G.callNo + " chiamate · " + esc(date) + '</div></div>';
    html += '<div class="shot-note">📸 Tap your initials, then take ONE screenshot for Google Classroom</div>';
    html += '<div class="results' + (solo ? " solo" : "") + '">' + G.players.map(function (p) {
      var win = !solo && w.winner === p.i;
      return '<div class="res p' + p.i + (win || solo ? " winner" : "") + '">' + (win || solo ? '<div class="crown">👑</div>' : "") +
        '<div class="pname"><span class="dot"></span>' + (solo ? "Solo Blitz" : PINFO[p.i].name) + (win ? " · WINNER" : "") + '</div>' +
        '<div class="res-grid">' +
          '<div class="res-stat"><b>' + p.score + '</b><small>Points</small></div>' +
          '<div class="res-stat"><b>' + p.stamped + '/9</b><small>Squares stamped</small></div>' +
          '<div class="res-stat"><b>★ ' + p.stars + '</b><small>Speed stars</small></div>' +
          '<div class="res-stat"><b>' + (p.tombola ? "Tombola" : p.ternoLines.length ? "Terno" : p.ambo ? "Ambo" : "—") + '</b><small>Best milestone</small></div>' +
        '</div>' +
        '<div class="mini">' + p.card.map(function (it, k) { return '<div class="cell' + (p.marked[k] ? " marked" : "") + '"><img src="' + it.img + '" alt=""><span class="lbl">' + esc(it.it) + '</span><span class="stamp"><b>★</b></span></div>'; }).join("") + '</div>' +
        '<div class="idbox"><div class="idrow"><span class="who">Iniziali · Initials:</span><span class="slot" data-p="' + p.i + '" data-s="0"></span><span class="slot" data-p="' + p.i + '" data-s="1"></span></div>' +
        '<div class="letters" data-p="' + p.i + '">' + LETTERS.map(function (L) { return '<button type="button" data-l="' + L + '">' + L + '</button>'; }).join("") + '<button type="button" class="clr" data-l="clr">⌫ Clear</button></div></div>' +
      '</div>';
    }).join("") + '</div>';
    html += '<div class="fine-actions"><button class="again" id="againBtn" type="button">🔁 Play Again (New Cards)</button><button class="home" id="menuBtn" type="button">🏠 Change Mode</button></div>';
    $("#fine").innerHTML = html;
    $$(".letters button").forEach(function (b) {
      b.onclick = function () {
        var pi = +b.parentNode.dataset.p;
        if (b.dataset.l === "clr") { initials[pi] = [null, null]; activeSlot[pi] = 0; }
        else { var s = initials[pi][0] == null ? 0 : (initials[pi][1] == null ? 1 : activeSlot[pi]); initials[pi][s] = b.dataset.l; activeSlot[pi] = s === 0 ? 1 : 0; if (s === 1) activeSlot[pi] = 0; if (s === 0) activeSlot[pi] = 1; }
        paintInitials();
      };
    });
    $$(".slot").forEach(function (s) { s.onclick = function () { activeSlot[+s.dataset.p] = +s.dataset.s; initials[+s.dataset.p][+s.dataset.s] = null; paintInitials(); }; });
    paintInitials();
    $("#againBtn").onclick = function () { unlockAudio(); startGame(); };
    $("#menuBtn").onclick = function () { G = null; show("start"); };
    show("fine");
    confetti(220, true); chime("win");
    setTimeout(function () { say(solo || w.winner == null ? P + "audio/ui_finito.mp3" : "audio/u_bravo.mp3"); }, 400);
  }
  function paintInitials() {
    $$(".slot").forEach(function (s) {
      var pi = +s.dataset.p, si = +s.dataset.s;
      s.textContent = initials[pi][si] || "";
      s.classList.toggle("active", activeSlot[pi] === si);
    });
  }

  renderStartSel();
  show("start");
  window.__tombola = { get G() { return G; }, settings: settings };
})();
