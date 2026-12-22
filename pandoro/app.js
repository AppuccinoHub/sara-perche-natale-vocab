(function () {
  "use strict";
  var STORAGE_KEY = "pandoro_star_v1";
  var STOPS = [
    {
      id: "gubbio", num: 1, type: "nat", typeLabel: "Natale",
      title: "Gubbio",
      subtitle: "L'Albero di Natale più grande del mondo",
      shortBlurb: "Enormous 750-meter Christmas tree of lights on Monte Ingino in Umbria.",
      thumb: "art/foto-gubbio.webp", tip: [0, -130],
      video: { url: "https://www.youtube.com/watch?v=i9ejkPtJtCs&t=557s", label: "Watch Real Clip (Optional)" },
      watch: [
        { img: "art/foto-gubbio.webp", credit: "Foto: Wikimedia Commons · Adri08 · CC BY-SA 3.0", audio: "audio/gubbio_w1.mp3", it: "Benvenuti a Gubbio, in Umbria! Sul Monte Ingino splende l'Albero di Natale più grande del mondo.", en: "Welcome to Gubbio, in Umbria! On Monte Ingino shines the largest Christmas tree in the world." },
        { img: "art/foto-gubbio.webp", credit: "Foto: Wikimedia Commons · Adri08 · CC BY-SA 3.0", audio: "audio/gubbio_w2.mp3", it: "Questo albero gigante è alto 750 metri ed è fatto di centinaia di luci colorate sulla montagna.", en: "This giant tree is 750 meters tall and made of hundreds of colorful lights on the mountainside." },
        { img: "art/foto-gubbio.webp", credit: "Foto: Wikimedia Commons · Adri08 · CC BY-SA 3.0", audio: "audio/gubbio_w3.mp3", it: "Ogni anno il 7 dicembre tutta la città guarda le luci accendersi sotto il cielo d'inverno.", en: "Every year on December 7, the whole town watches the lights turn on under the winter sky." }
      ],
      identify: [
        { q: "Where is the giant Christmas tree in Gubbio located?", audio: "audio/v_montagna.mp3", audioLabel: "la montagna", choices: ["On the slope of Monte Ingino (a mountain)", "Inside a shopping mall", "Floating on a boat in the sea"], correct: 0, explain: "Sì! The 750-meter tree of lights is built right across the slope of Monte Ingino." },
        { q: "How tall is l'Albero di Natale di Gubbio?", audio: "audio/v_albero.mp3", audioLabel: "l'albero di Natale", choices: ["75 meters", "750 meters", "15 meters"], correct: 1, explain: "Esatto! At 750 meters tall, it holds the record as the largest Christmas tree display in the world." },
        { q: "When do the lights of Gubbio's giant tree turn on every year?", audio: "audio/v_sette_dic.mp3", audioLabel: "il sette dicembre", choices: ["December 7 (il 7 dicembre)", "December 31", "January 6"], correct: 0, explain: "Bravissimo! Every year on December 7, the town lights up the entire mountainside." }
      ],
      match: [
        { it: "l'albero di Natale", en: "the Christmas tree", audio: "audio/v_albero.mp3" },
        { it: "la montagna", en: "the mountain", audio: "audio/v_montagna.mp3" },
        { it: "le luci colorate", en: "the colorful lights", audio: "audio/v_luci_col.mp3" },
        { it: "il sette dicembre", en: "December 7", audio: "audio/v_sette_dic.mp3" }
      ],
      proof: [
        { img: "art/foto-gubbio.webp", q: "Which Italian town is famous for this giant mountainside tree of lights?", choices: ["Gubbio", "Napoli", "Roma"], correct: 0 },
        { q: "In which Italian region is Gubbio located?", choices: ["Sicilia", "Umbria", "Alto Adige"], correct: 1 },
        { q: "What does «l'albero più grande del mondo» mean?", choices: ["The biggest tree in the world", "The coldest mountain in Italy", "The oldest bridge in Rome"], correct: 0 }
      ]
    },
    {
      id: "mercatini", num: 2, type: "nat", typeLabel: "Natale",
      title: "Mercatini di Natale",
      subtitle: "Casette di legno, cioccolata calda e regali",
      shortBlurb: "Alpine wooden holiday markets like Bolzano with handmade gifts & hot chocolate.",
      thumb: "art/foto-mercatini.webp", tip: [113, -65],
      video: { url: "https://www.youtube.com/watch?v=KY-Fkm0mGzc", label: "Watch Real Clip (Optional)" },
      watch: [
        { img: "art/foto-mercatini.webp", credit: "Foto: Wikimedia Commons · Nonunabanana · CC0", audio: "audio/merc_w1.mp3", it: "Nel nord Italia, come a Bolzano in Alto Adige, le piazze diventano magici mercatini di Natale.", en: "In northern Italy, like in Bolzano in Alto Adige, the piazzas become magical Christmas markets." },
        { img: "art/foto-mercatini.webp", credit: "Foto: Wikimedia Commons · Nonunabanana · CC0", audio: "audio/merc_w2.mp3", it: "Ci sono tante casette di legno decorate con luci calde e regali fatti a mano.", en: "There are lots of wooden stalls decorated with warm lights and handmade gifts." },
        { img: "art/foto-mercatini.webp", credit: "Foto: Wikimedia Commons · Nonunabanana · CC0", audio: "audio/merc_w3.mp3", it: "Le persone passeggiano nella piazza, bevono la cioccolata calda e mangiano i biscotti d'inverno.", en: "People stroll through the piazza, drink hot chocolate, and eat winter cookies." }
      ],
      identify: [
        { q: "Which northern Italian city is famous for its alpine mercatino di Natale?", audio: "audio/v_mercatino.mp3", audioLabel: "il mercatino di Natale", choices: ["Bolzano (Alto Adige)", "Napoli", "Palermo"], correct: 0, explain: "Esatto! Bolzano in Alto Adige hosts one of Italy's most famous alpine Christmas markets." },
        { q: "What are the market stalls (le casette di legno) made of?", audio: "audio/v_casette.mp3", audioLabel: "le casette di legno", choices: ["Glass domes", "Wood (legno)", "Metal tents"], correct: 1, explain: "Sì! «Legno» means wood — the stalls look like cozy little wooden chalets." },
        { q: "What warm drink and treat do people enjoy while strolling through the market?", audio: "audio/v_cioccolata.mp3", audioLabel: "la cioccolata calda", choices: ["Cioccolata calda e biscotti (hot chocolate & cookies)", "Iced lemonade and pasta", "Lentils and cotechino"], correct: 0, explain: "Perfetto! Hot chocolate (cioccolata calda) and winter cookies keep everyone warm." }
      ],
      match: [
        { it: "il mercatino di Natale", en: "the Christmas market", audio: "audio/v_mercatino.mp3" },
        { it: "le casette di legno", en: "the wooden stalls", audio: "audio/v_casette.mp3" },
        { it: "la cioccolata calda", en: "the hot chocolate", audio: "audio/v_cioccolata.mp3" },
        { it: "i regali fatti a mano", en: "handmade gifts", audio: "audio/v_regali.mp3" }
      ],
      proof: [
        { img: "art/foto-mercatini.webp", q: "Which Italian holiday tradition is shown in this alpine piazza?", choices: ["I mercatini di Natale", "La tombola", "Il tuffo nel Tevere"], correct: 0 },
        { q: "What does «fatti a mano» mean when shopping at the wooden stalls?", choices: ["Made of snow", "Handmade", "Very cold"], correct: 1 },
        { q: "Which Italian phrase means «the wooden stalls»?", choices: ["Le casette di legno", "Gli struffoli", "Le lenticchie"], correct: 0 }
      ]
    },
    {
      id: "luci", num: 3, type: "nat", typeLabel: "Natale",
      title: "Luci d'Artista",
      subtitle: "Le luci di Natale in piazza",
      shortBlurb: "Towns like Salerno glowing with giant light sculptures, tunnels & piazzas.",
      thumb: "art/foto-luci.webp", tip: [113, 65],
      video: { url: "https://www.youtube.com/watch?v=7f1pRihC7aI", label: "Watch Real Clip (Optional)" },
      watch: [
        { img: "art/foto-luci.webp", credit: "Foto: Wikimedia Commons · Roquejaw · CC BY-SA 3.0", audio: "audio/luci_w1.mp3", it: "A Salerno, vicino al mare, l'inverno brilla con il festival chiamato Luci d'Artista.", en: "In Salerno, near the sea, winter shines with the festival called Luci d'Artista." },
        { img: "art/foto-luci2.webp", credit: "Foto: Wikimedia Commons · Archenzo · CC BY-SA 3.0", audio: "audio/luci_w2.mp3", it: "Le strade e le piazze si riempiono di tunnel luminosi, stelle giganti e sculture di luce.", en: "The streets and piazzas fill with glowing tunnels, giant stars, and sculptures of light." },
        { img: "art/foto-luci.webp", credit: "Foto: Wikimedia Commons · Roquejaw · CC BY-SA 3.0", audio: "audio/luci_w3.mp3", it: "Le famiglie e gli amici fanno una passeggiata la sera per vedere l'arte luminosa all'aperto.", en: "Families and friends take an evening stroll to see the glowing outdoor art." }
      ],
      identify: [
        { q: "Which coastal Italian city is famous for the Luci d'Artista winter light festival?", audio: "audio/v_luci_art.mp3", audioLabel: "le luci d'artista", choices: ["Salerno", "Gubbio", "Bolzano"], correct: 0, explain: "Esatto! Salerno lights up every winter with giant open-air light sculptures." },
        { q: "What fills the streets and piazzas during Luci d'Artista?", audio: "audio/v_stelle.mp3", audioLabel: "le stelle luminose", choices: ["Snowman contests", "Glowing tunnels, giant stars, and light sculptures", "River boat races"], correct: 1, explain: "Sì! Artists transform entire streets and piazzas into glowing galleries." },
        { q: "What does «fare una passeggiata» mean?", audio: "audio/v_passeggiata.mp3", audioLabel: "la passeggiata", choices: ["To take a relaxing stroll / walk", "To bake holiday cookies", "To jump into a river"], correct: 0, explain: "Bravissimo! La passeggiata is the classic Italian evening walk with family and friends." }
      ],
      match: [
        { it: "le luci d'artista", en: "artistic light displays", audio: "audio/v_luci_art.mp3" },
        { it: "la piazza", en: "the town square", audio: "audio/v_piazza.mp3" },
        { it: "la passeggiata", en: "the evening stroll", audio: "audio/v_passeggiata.mp3" },
        { it: "le stelle luminose", en: "the glowing stars", audio: "audio/v_stelle.mp3" }
      ],
      proof: [
        { img: "art/foto-luci.webp", q: "Which Italian festival transforms Salerno's streets with giant glowing art?", choices: ["Luci d'Artista", "Il tuffo nel Tevere", "I mercatini di Bolzano"], correct: 0 },
        { q: "Where do people experience Luci d'Artista?", choices: ["Inside a movie theater", "Outdoors in the streets and piazzas (all'aperto)", "On top of Monte Ingino"], correct: 1 },
        { q: "Which Italian word means «the town square»?", choices: ["La piazza", "La finestra", "La montagna"], correct: 0 }
      ]
    },
    {
      id: "napoli", num: 4, type: "nat", typeLabel: "Natale",
      title: "Napoli",
      subtitle: "Gli struffoli e la tombola",
      shortBlurb: "Honey-glazed fried dough balls (struffoli) and family holiday bingo (tombola).",
      thumb: "art/foto-struffoli.webp", tip: [0, 130],
      video: { url: "https://www.youtube.com/watch?v=vi5jbG45aEo", label: "Watch Real Clip (Optional)" },
      watch: [
        { img: "art/foto-gregorio.webp", credit: "Foto: Wikimedia Commons · Photo2023 · CC BY 4.0", audio: "audio/nap_w1.mp3", it: "A Natale a Napoli le famiglie si riuniscono intorno alla tavola piena di dolci e giochi.", en: "At Christmas in Naples, families gather around a table full of sweets and games." },
        { img: "art/foto-struffoli.webp", credit: "Foto: Wikimedia Commons · Enzo Rippa · CC BY-SA 4.0", audio: "audio/nap_w2.mp3", it: "Il dolce tipico sono gli struffoli: piccole palline fritte coperte di miele dolce e zuccherini colorati.", en: "The signature sweet is struffoli: little fried dough balls covered in sweet honey and colorful sprinkles." },
        { img: "art/foto-tombola.webp", credit: "Foto: Wikimedia Commons · Square87 · CC BY-SA 3.0", audio: "audio/nap_w3.mp3", it: "Dopo cena tutti giocano a tombola, il famoso bingo italiano con i numeri da 1 a 90.", en: "After dinner everyone plays tombola, the famous Italian bingo game with numbers from 1 to 90." }
      ],
      identify: [
        { q: "What are gli struffoli coated with?", audio: "audio/v_struffoli.mp3", audioLabel: "gli struffoli", choices: ["Sweet honey (miele) and colorful sprinkles", "Tomato sauce and basil", "Hot chocolate only"], correct: 0, explain: "Sì! Gli struffoli are stacked into a golden pyramid glazed with sweet honey and sprinkles." },
        { q: "What kind of game is la tombola?", audio: "audio/v_tombola.mp3", audioLabel: "la tombola", choices: ["A soccer match", "Traditional Italian family bingo (numbers 1–90)", "A mountain race"], correct: 1, explain: "Esatto! Families play la tombola together all through the winter holidays." },
        { q: "Which Italian city is the birthplace of gli struffoli and la tombola?", audio: "audio/v_famiglia.mp3", audioLabel: "la famiglia", choices: ["Bolzano", "Gubbio", "Napoli"], correct: 2, explain: "Bravissimo! Both struffoli and tombola are iconic Neapolitan traditions." }
      ],
      match: [
        { it: "gli struffoli", en: "honey-glazed dough balls", audio: "audio/v_struffoli.mp3" },
        { it: "il miele", en: "honey", audio: "audio/v_miele.mp3" },
        { it: "la tombola", en: "Italian holiday bingo", audio: "audio/v_tombola.mp3" },
        { it: "la famiglia", en: "the family", audio: "audio/v_famiglia.mp3" }
      ],
      proof: [
        { img: "art/foto-struffoli.webp", q: "Which sweet and holiday game are classic Neapolitan Christmas traditions?", choices: ["Gli struffoli e la tombola", "Le lenticchie e il cotechino", "Le casette di legno e i biscotti"], correct: 0 },
        { q: "What numbers are used in la tombola?", choices: ["1 to 20", "1 to 90 (da uno a novanta)", "1 to 500"], correct: 1 },
        { q: "Which Italian word means «honey»?", choices: ["Il miele", "Il ponte", "Il regalo"], correct: 0 }
      ]
    },
    {
      id: "capodanno-fortuna", num: 5, type: "cap", typeLabel: "Capodanno",
      title: "Capodanno: Fortuna",
      subtitle: "L'intimo rosso e le lenticchie",
      shortBlurb: "Wearing red for luck & eating lentils with cotechino at midnight for wealth.",
      thumb: "art/foto-lenticchie.webp", tip: [-113, 65],
      video: { url: "https://www.corriere.it/tecnologia/cards/tradizioni-capodanno-lenticchie-vischio/perche-mangiamo-le-lenticchie-e-il-cotechino_principale.shtml", label: "Read More: Capodanno traditions (Optional)" },
      watch: [
        { img: "../v3/art/i/capo-rosso.webp", credit: "Illustrazione approvata · Sue's approved school-safe art", audio: "audio/cap1_w1.mp3", it: "A Capodanno in tutta Italia la gente segue tradizioni divertenti per avere buona fortuna nel nuovo anno.", en: "On New Year's Eve across Italy, people follow fun traditions to have good luck in the new year." },
        { img: "../v3/art/i/capo-rosso.webp", credit: "Illustrazione approvata · Sue's approved school-safe art", audio: "audio/cap1_w2.mp3", it: "Prima di mezzanotte molti indossano l'intimo rosso come simbolo di fortuna, energia e amore.", en: "Before midnight many people wear red underwear/undershirts as a symbol of luck, energy, and love." },
        { img: "art/foto-lenticchie.webp", credit: "Foto: Wikimedia Commons · J.P.Lon · CC BY-SA 3.0", audio: "audio/cap1_w3.mp3", it: "A mezzanotte si mangiano le lenticchie con il cotechino: le lenticchie sembrano piccole monete e portano soldi e fortuna!", en: "At midnight people eat lentils with cotechino: lentils look like little coins and bring money and luck!" }
      ],
      identify: [
        { q: "Why do Italians eat le lenticchie (lentils) at midnight on Capodanno?", audio: "audio/v_lenticchie.mp3", audioLabel: "le lenticchie", choices: ["They look like little coins (monete) and bring money & luck", "They keep away winter snow", "They taste like sweet pandoro"], correct: 0, explain: "Esatto! Round flat lentils look like tiny coins, symbolizing prosperity in the new year." },
        { q: "What color do people wear on New Year's Eve (l'intimo rosso) for good luck?", audio: "audio/v_intimo.mp3", audioLabel: "l'intimo rosso", choices: ["Blue (blu)", "Red (rosso)", "Green (verde)"], correct: 1, explain: "Sì! Red (rosso) is Italy's classic Capodanno color for luck and energy." },
        { q: "What savory dish is traditionally served with le lenticchie at midnight?", audio: "audio/v_cotechino.mp3", audioLabel: "il cotechino", choices: ["Il cotechino", "Gli struffoli", "La cioccolata calda"], correct: 0, explain: "Bravissimo! Lenticchie con cotechino is the classic Italian midnight dish." }
      ],
      match: [
        { it: "Capodanno", en: "New Year's Eve / Day", audio: "audio/v_capodanno.mp3" },
        { it: "l'intimo rosso", en: "red undershirt / underwear for luck", audio: "audio/v_intimo.mp3" },
        { it: "le lenticchie", en: "lentils (look like coins)", audio: "audio/v_lenticchie.mp3" },
        { it: "la buona fortuna", en: "good luck", audio: "audio/v_fortuna.mp3" }
      ],
      proof: [
        { img: "art/foto-lenticchie.webp", q: "What do le lenticchie symbolize at midnight on Capodanno?", choices: ["Coins (monete), money & luck", "Falling winter snow", "A mountainside tree"], correct: 0 },
        { img: "../v3/art/i/capo-rosso.webp", q: "What is the Italian phrase for wearing red for New Year's luck?", choices: ["Le luci d'artista", "L'intimo rosso", "La tombola"], correct: 1 },
        { q: "When do Italians eat le lenticchie con il cotechino?", choices: ["At midnight on New Year's Eve (a mezzanotte)", "On December 7", "On Christmas morning"], correct: 0 }
      ]
    },
    {
      id: "capodanno-roma", num: 6, type: "cap", typeLabel: "Capodanno",
      title: "Capodanno: Roma e Sud",
      subtitle: "Il tuffo nel Tevere e cose vecchie dalla finestra",
      shortBlurb: "Rome's New Year's Day Tiber dive (since 1946) & tossing old things out for a fresh start.",
      thumb: "art/foto-tevere.webp", tip: [-113, -65],
      video: { url: "https://www.youtube.com/watch?v=KbcaNVJWtjM", label: "Watch Real Clip (Optional)" },
      watch: [
        { img: "art/foto-tevere.webp", credit: "Foto: Wikimedia Commons · Fabrizio Bonifazi · CC BY-SA 4.0", audio: "audio/cap2_w1.mp3", it: "Il primo gennaio a Roma, dal 1946, i tuffatori coraggiosi fanno il tuffo nel fiume Tevere!", en: "On January 1 in Rome, since 1946, brave divers take the plunge into the Tiber River!" },
        { img: "art/foto-tevere.webp", credit: "Foto: Wikimedia Commons · Fabrizio Bonifazi · CC BY-SA 4.0", audio: "audio/cap2_w2.mp3", it: "Si lanciano dal Ponte Cavour nell'acqua gelida mentre centinaia di persone applaudono dal ponte.", en: "They leap from Ponte Cavour into the freezing water while hundreds of people cheer from the bridge." },
        { img: "art/foto-finestra.webp", credit: "Foto: Wikimedia Commons · Irene Grassi from Italy · CC BY-SA 2.0", audio: "audio/cap2_w3.mp3", it: "Nel Sud Italia, un'antica tradizione simbolica era buttare cose vecchie dalla finestra per fare spazio al nuovo anno!", en: "In Southern Italy, an old symbolic tradition was tossing old things out the window to make room for the new year!" }
      ],
      identify: [
        { q: "From which famous bridge in Rome do divers jump during il tuffo nel Tevere?", audio: "audio/v_ponte.mp3", audioLabel: "il ponte", choices: ["Ponte Cavour", "Ponte di Rialto", "Monte Ingino"], correct: 0, explain: "Esatto! Divers leap off Ponte Cavour into the icy Tiber River every January 1." },
        { q: "Since what year has Rome's New Year's Day Tiber dive been a tradition?", audio: "audio/v_tuffo.mp3", audioLabel: "il tuffo nel Tevere", choices: ["2020", "1946", "1800"], correct: 1, explain: "Sì! The tradition started in 1946 and still draws huge crowds every New Year's Day." },
        { q: "What does the old Southern Italian tradition of «buttare cose vecchie dalla finestra» symbolize?", audio: "audio/v_cose_vecchie.mp3", audioLabel: "le cose vecchie", choices: ["Letting go of the past for a fresh start in the new year", "Shopping at wooden market stalls", "Playing holiday bingo"], correct: 0, explain: "Bravissimo! Out with the old, in with the new — a symbolic fresh start for the year ahead." }
      ],
      match: [
        { it: "il tuffo nel Tevere", en: "the dive into the Tiber River", audio: "audio/v_tuffo.mp3" },
        { it: "il ponte", en: "the bridge", audio: "audio/v_ponte.mp3" },
        { it: "la finestra", en: "the window", audio: "audio/v_finestra.mp3" },
        { it: "le cose vecchie", en: "old things", audio: "audio/v_cose_vecchie.mp3" }
      ],
      proof: [
        { img: "art/foto-tevere.webp", q: "In which Italian city does this famous January 1 river dive take place?", choices: ["Roma", "Salerno", "Gubbio"], correct: 0 },
        { img: "art/foto-finestra.webp", q: "Which Italian phrase describes this old Southern Italian New Year's tradition?", choices: ["Mangiare gli struffoli", "Buttare cose vecchie dalla finestra", "Accendere l'albero gigante"], correct: 1 },
        { q: "What date does il tuffo nel Tevere happen every year?", choices: ["January 1 (il primo gennaio)", "December 7", "December 24"], correct: 0 }
      ]
    }
  ];

  function loadState() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        completed: raw.completed || {},
        initials: Array.isArray(raw.initials) ? raw.initials : ["", ""],
        slow: !!raw.slow
      };
    } catch (e) {
      return { completed: {}, initials: ["", ""], slow: false };
    }
  }
  var state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function isDone(idx) { return !!state.completed[STOPS[idx].id]; }
  function isUnlocked(idx) { return idx === 0 || isDone(idx - 1) || isDone(idx); }
  function doneCount() {
    var c = 0;
    for (var i = 0; i < STOPS.length; i++) if (isDone(i)) c++;
    return c;
  }
  function firstIncompleteIdx() {
    for (var i = 0; i < STOPS.length; i++) if (!isDone(i)) return i;
    return 0;
  }

  var currentView = "hub";
  var selectedStopIdx = firstIncompleteIdx();
  var activeStop = null;
  var activeStage = 0;
  var lastProofScore = 0;
  var initSlot = 0;
  var resetArmed = false;

  /* AUDIO (Kokoro if_sara MP3 ONLY) */
  var audioEl = new Audio();
  audioEl.preload = "auto";
  var audioCallback = null;
  var activeAudioBtn = null;

  function stopAudio() {
    audioEl.pause();
    audioEl.currentTime = 0;
    audioCallback = null;
    if (activeAudioBtn) {
      activeAudioBtn.classList.remove("playing");
      activeAudioBtn = null;
    }
  }
  function playClip(src, btn, onEnded) {
    stopAudio();
    audioEl.src = src;
    audioEl.playbackRate = state.slow ? 0.88 : 1.0;
    activeAudioBtn = btn || null;
    if (activeAudioBtn) activeAudioBtn.classList.add("playing");
    audioCallback = onEnded || null;
    var p = audioEl.play();
    if (p && p.catch) {
      p.catch(function () {
        if (activeAudioBtn) activeAudioBtn.classList.remove("playing");
      });
    }
  }
  audioEl.addEventListener("ended", function () {
    if (activeAudioBtn) {
      activeAudioBtn.classList.remove("playing");
      activeAudioBtn = null;
    }
    var cb = audioCallback;
    audioCallback = null;
    if (cb) cb();
  });

  /* 45:00 NON-PUNITIVE LESSON TIMER */
  var timerSeconds = 45 * 60;
  var timerRunning = false;
  var timerInt = null;
  var timerDisplay = document.getElementById("timerDisplay");
  var timerToggle = document.getElementById("timerToggle");
  var timerReset = document.getElementById("timerReset");

  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function renderTimer() {
    var m = Math.floor(timerSeconds / 60);
    var s = timerSeconds % 60;
    timerDisplay.textContent = pad2(m) + ":" + pad2(s);
    timerToggle.textContent = timerRunning ? "Pause" : (timerSeconds === 0 ? "Done" : "Start");
  }
  timerToggle.addEventListener("click", function () {
    if (timerSeconds === 0) timerSeconds = 45 * 60;
    timerRunning = !timerRunning;
    if (timerRunning) {
      timerInt = setInterval(function () {
        if (timerSeconds > 0) { timerSeconds--; renderTimer(); }
        else { timerRunning = false; clearInterval(timerInt); renderTimer(); }
      }, 1000);
    } else {
      clearInterval(timerInt);
    }
    renderTimer();
  });
  timerReset.addEventListener("click", function () {
    timerRunning = false;
    clearInterval(timerInt);
    timerSeconds = 45 * 60;
    renderTimer();
  });
  renderTimer();

  /* SPEED TOGGLE */
  var speedBtn = document.getElementById("speedBtn");
  function renderSpeed() {
    speedBtn.textContent = state.slow ? "🐢 Lento (0.88×)" : "🔊 Normale";
    speedBtn.classList.toggle("speed-slow", state.slow);
    audioEl.playbackRate = state.slow ? 0.88 : 1.0;
  }
  speedBtn.addEventListener("click", function () {
    state.slow = !state.slow;
    saveState();
    renderSpeed();
  });
  renderSpeed();

  /* TOP BAR */
  function renderTopBar() {
    var count = doneCount();
    document.getElementById("progText").textContent = count + " / 6";
    var pips = "";
    for (var i = 0; i < STOPS.length; i++) {
      var st = STOPS[i];
      pips += '<span class="pip ' + st.type + (isDone(i) ? " done" : "") + '" title="' + st.title + '">★</span>';
    }
    document.getElementById("topPips").innerHTML = pips;
    document.getElementById("homeBtn").classList.toggle("active", currentView === "hub");
    document.getElementById("fineBtn").classList.toggle("active", currentView === "fine");
  }

  function showView(name) {
    stopAudio();
    currentView = name;
    var views = document.querySelectorAll(".view");
    for (var i = 0; i < views.length; i++) views[i].classList.remove("active");
    document.getElementById("view-" + name).classList.add("active");
    renderTopBar();
    if (name === "hub") renderHub();
    if (name === "fine") renderFine();
    window.scrollTo(0, 0);
  }

  document.getElementById("homeBtn").addEventListener("click", function () { showView("hub"); });
  document.getElementById("fineBtn").addEventListener("click", function () { showView("fine"); });
  document.getElementById("backToHubBtn").addEventListener("click", function () { showView("hub"); });

  /* HUB */
  function renderHub() {
    var TIPS = [[50.0, 13.5], [81.6, 31.8], [81.6, 68.2], [50.0, 86.5], [18.4, 68.2], [18.4, 31.8]];
    var tipsHtml = "";
    var nextIdx = firstIncompleteIdx();
    for (var i = 0; i < STOPS.length; i++) {
      var st = STOPS[i];
      var done = isDone(i);
      var unlocked = isUnlocked(i);
      var selected = i === selectedStopIdx;
      var cls = "tip-badge " + st.type + (done ? " done" : (unlocked ? " unlocked" : " locked")) + (selected ? " selected" : "") + (unlocked && !done && i === nextIdx ? " next" : "");
      tipsHtml += '<button type="button" class="' + cls + '" data-idx="' + i + '" style="left:' + TIPS[i][0] + '%;top:' + TIPS[i][1] + '%" aria-label="Slice ' + st.num + ": " + st.title + (done ? " (lit up)" : (unlocked ? "" : " (locked)")) + '">';
      tipsHtml += '<span class="tip-num">' + (done ? "★" : (unlocked ? st.num : "🔒")) + "</span></button>";
    }
    var tipsEl = document.getElementById("starTips");
    tipsEl.innerHTML = tipsHtml;
    var tipBtns = tipsEl.querySelectorAll(".tip-badge");
    for (var t = 0; t < tipBtns.length; t++) {
      tipBtns[t].addEventListener("click", function () {
        selectedStopIdx = Number(this.dataset.idx);
        renderHub();
      });
    }
    var cc = document.getElementById("cakeCount");
    if (cc) cc.textContent = doneCount() + "/6";
    var cakeBox = document.getElementById("cakeBox");
    if (cakeBox) cakeBox.classList.toggle("all-lit", doneCount() === STOPS.length);

    var cardsHtml = "";
    for (var j = 0; j < STOPS.length; j++) {
      var s = STOPS[j];
      var d = isDone(j);
      var u = isUnlocked(j);
      var sel = j === selectedStopIdx;
      var sc = state.completed[s.id];
      var isNext = u && !d && j === nextIdx;
      cardsHtml += '<button type="button" class="stop-card ' + s.type + (d ? " done" : "") + (!u ? " locked" : "") + (sel ? " selected" : "") + (isNext ? " next" : "") + '" data-pos="' + j + '" data-idx="' + j + '">';
      cardsHtml += '<span class="stop-thumb-wrap"><img class="stop-thumb" src="' + s.thumb + '" alt="' + s.title + '" loading="lazy"><span class="stop-num ' + s.type + '">' + (d ? "★" : s.num) + "</span></span>";
      cardsHtml += '<div class="stop-meta"><div class="stop-top"><span class="stop-name">' + s.title + '</span><span class="tag tag-' + s.type + '">' + s.typeLabel + "</span></div>";
      cardsHtml += '<div class="stop-sub">' + (u ? s.shortBlurb : ("🔒 Finish Point " + (s.num - 1) + " to unlock")) + "</div>";
      if (d) cardsHtml += '<span class="play-chip done-chip">✓ Done · Proof ' + sc.proofScore + "/" + sc.total + "</span>";
      else if (isNext) cardsHtml += '<span class="play-chip">▶ PLAY NOW</span>';
      else if (u) cardsHtml += '<span class="play-chip replay-chip">▶ Play</span>';
      cardsHtml += "</div></button>";
    }
    var cardsEl = document.getElementById("hubCards");
    cardsEl.innerHTML = cardsHtml;
    var cBtns = cardsEl.querySelectorAll(".stop-card");
    for (var c = 0; c < cBtns.length; c++) {
      cBtns[c].addEventListener("click", function () {
        var idx = Number(this.dataset.idx);
        selectedStopIdx = idx;
        renderHub();
        if (window.innerWidth <= 760 && isUnlocked(idx)) openStop(idx);
      });
    }

    var cur = STOPS[selectedStopIdx];
    var curDone = isDone(selectedStopIdx);
    var curUnl = isUnlocked(selectedStopIdx);
    var curSc = state.completed[cur.id];
    var panel = document.getElementById("previewPanel");
    panel.className = "panel " + (cur.type === "cap" ? "panel-cap" : "panel-nat");
    var pHtml = '<div class="preview-head"><span class="tag tag-' + cur.type + '">POINT ' + cur.num + " OF 6 · " + cur.typeLabel.toUpperCase() + "</span>";
    if (curDone) pHtml += '<span class="tag tag-done">✓ Completed · Proof ' + curSc.proofScore + "/" + curSc.total + "</span>";
    else if (curUnl) pHtml += '<span class="tag tag-' + cur.type + '">Ready to play</span>';
    else pHtml += '<span class="tag tag-lock">🔒 Locked</span>';
    pHtml += "</div>";
    pHtml += '<h3 class="preview-title">' + cur.title + "</h3>";
    pHtml += '<p class="preview-sub">' + cur.subtitle + "</p>";
    pHtml += '<div class="preview-img-wrap"><img src="' + cur.thumb + '" alt="' + cur.title + '"><span class="preview-img-badge">📷 Foto reali · Real photos + Recall</span></div>';
    pHtml += '<div class="pacing-strip"><div class="pace-box"><strong>1. Watch</strong><span>30s story</span></div><div class="pace-box"><strong>2. Identify</strong><span>3 tap Qs</span></div><div class="pace-box"><strong>3. Match</strong><span>4 vocab pairs</span></div><div class="pace-box"><strong>4. Proof</strong><span>Recall check</span></div></div>';
    if (curUnl) {
      pHtml += '<button type="button" class="cta-btn cta-' + cur.type + '" id="launchStopBtn">' + (curDone ? "↻ Replay Point " : "▶ PLAY NOW · Point ") + cur.num + ": " + cur.title + (curDone ? " →" : "") + "</button>";
    } else {
      pHtml += '<button type="button" class="cta-btn cta-sec" disabled>🔒 Complete Point ' + (cur.num - 1) + " (" + STOPS[selectedStopIdx - 1].title + ") to unlock</button>";
    }
    pHtml += '<div class="hub-foot-note"><span>Finish all 6 points → take 1 screenshot on <strong>La mia pagina finale</strong>.</span><span>Tap-only · No typing</span></div>';
    panel.innerHTML = pHtml;
    var launchBtn = document.getElementById("launchStopBtn");
    if (launchBtn) launchBtn.addEventListener("click", function () { openStop(selectedStopIdx); });
  }

  /* STOP WORKSPACE */
  function openStop(idx) {
    activeStop = STOPS[idx];
    activeStage = 0;
    streak = 0;
    showView("stop");
    document.getElementById("stopTitle").textContent = activeStop.num + ". " + activeStop.title;
    var tag = document.getElementById("stopTag");
    tag.textContent = activeStop.typeLabel;
    tag.className = "tag tag-" + activeStop.type;
    renderStage();
  }

  function renderStageStrip() {
    var names = ["1. Watch", "2. Identify", "3. Match", "4. Proof"];
    var html = "";
    for (var i = 0; i < names.length; i++) {
      var cls = i < activeStage ? "done" : (i === activeStage ? ("active " + activeStop.type) : "");
      html += '<div class="stage-pill ' + cls + '">' + (i < activeStage ? "✓ " : "") + names[i] + "</div>";
    }
    var pct = Math.round((Math.min(activeStage, 4) / 4) * 100);
    html += '<div class="stage-progress" aria-hidden="true"><div class="stage-progress-bar ' + activeStop.type + '" style="width:' + (activeStage >= 4 ? 100 : Math.max(6, pct)) + '%"></div></div>';
    document.getElementById("stageStrip").innerHTML = html;
  }

  function renderStage() {
    stopAudio();
    renderStageStrip();
    if (activeStage === 0) renderWatch();
    else if (activeStage === 1) renderIdentify();
    else if (activeStage === 2) renderMatch();
    else if (activeStage === 3) renderProof();
    else renderStopComplete();
  }

  /* STAGE 1: WATCH */
  function renderWatch() {
    var frames = activeStop.watch;
    var fIdx = 0;
    var seen = { 0: true };
    var autoPlaying = false;
    var box = document.getElementById("stageContent");

    function drawFrame(playNow) {
      var f = frames[fIdx];
      seen[fIdx] = true;
      var pct = Math.round(((fIdx + 1) / frames.length) * 100);
      var dots = "";
      for (var i = 0; i < frames.length; i++) {
        dots += '<button type="button" class="frame-dot ' + (i === fIdx ? "active" : (seen[i] ? "seen" : "")) + '" data-f="' + i + '" aria-label="Scene ' + (i + 1) + '"></button>';
      }
      var h = '<div class="watch-grid"><div>';
      h += '<div class="cinema-frame ' + (playNow ? "playing" : "") + '" id="cinemaFrame"><img src="' + f.img + '" alt="' + activeStop.title + '"><span class="frame-counter">Scene ' + (fIdx + 1) + " / " + frames.length + "</span></div>";
      h += '<div class="watch-progress"><div class="watch-progress-bar ' + activeStop.type + '" style="width:' + pct + '%"></div></div>';
      h += '<div class="frame-dots">' + dots + "</div>";
      if (f.credit) h += '<div class="photo-credit">' + f.credit + "</div>";
      h += '</div><div>';
      h += '<span class="tag tag-' + activeStop.type + '" style="margin-bottom:10px">STAGE 1 · WATCH &amp; LISTEN</span>';
      h += '<p class="caption-it">' + f.it + "</p>";
      h += '<p class="caption-en">' + f.en + "</p>";
      h += '<div class="watch-controls"><button type="button" class="audio-btn ' + activeStop.type + '" id="watchPlayAudio">🔊 Ascolta in italiano</button><button type="button" class="cta-sec" id="watchAutoBtn">▶ Play Full Story</button></div>';
      if (activeStop.video) h += '<div class="video-link-row"><a class="video-link" href="' + activeStop.video.url + '" target="_blank" rel="noopener noreferrer">' + (activeStop.video.url.indexOf("youtube") !== -1 ? "🎬 " : "📖 ") + activeStop.video.label + ' ↗</a></div>';
      h += '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">';
      if (fIdx > 0) h += '<button type="button" class="cta-sec" id="watchPrev">← Back</button>';
      if (fIdx < frames.length - 1) {
        h += '<button type="button" class="cta-btn cta-' + activeStop.type + '" style="flex:1;min-width:180px" id="watchNext">Next Scene (' + (fIdx + 2) + "/" + frames.length + ") →</button>";
      } else {
        h += '<button type="button" class="cta-btn cta-ok" style="flex:1;min-width:200px" id="watchDone">Continue to 2. Identify →</button>';
      }
      h += "</div></div></div>";
      box.innerHTML = h;

      var audioBtn = document.getElementById("watchPlayAudio");
      audioBtn.addEventListener("click", function () {
        autoPlaying = false;
        document.getElementById("cinemaFrame").classList.add("playing");
        playClip(f.audio, audioBtn);
      });
      document.getElementById("watchAutoBtn").addEventListener("click", function () {
        autoPlaying = true;
        fIdx = 0;
        drawFrame(true);
      });
      var dBtns = box.querySelectorAll(".frame-dot");
      for (var d = 0; d < dBtns.length; d++) {
        dBtns[d].addEventListener("click", function () {
          autoPlaying = false;
          fIdx = Number(this.dataset.f);
          drawFrame(true);
        });
      }
      var prevBtn = document.getElementById("watchPrev");
      if (prevBtn) prevBtn.addEventListener("click", function () { autoPlaying = false; fIdx--; drawFrame(true); });
      var nextBtn = document.getElementById("watchNext");
      if (nextBtn) nextBtn.addEventListener("click", function () { autoPlaying = false; fIdx++; drawFrame(true); });
      var doneBtn = document.getElementById("watchDone");
      if (doneBtn) doneBtn.addEventListener("click", function () { activeStage = 1; renderStage(); });

      if (playNow) {
        playClip(f.audio, audioBtn, function () {
          if (autoPlaying && fIdx < frames.length - 1) {
            fIdx++;
            setTimeout(function () { drawFrame(true); }, 450);
          } else {
            autoPlaying = false;
          }
        });
      }
    }
    drawFrame(false);
  }

  /* STAGE 2: IDENTIFY */
  function renderIdentify() {
    var qs = activeStop.identify;
    var qIdx = 0;
    var box = document.getElementById("stageContent");

    function drawQ() {
      var q = qs[qIdx];
      var cHtml = "";
      for (var i = 0; i < q.choices.length; i++) {
        cHtml += '<button type="button" class="choice-btn" data-i="' + i + '"><span>' + q.choices[i] + '</span><span class="ch-ico"></span></button>';
      }
      var h = '<div class="q-meta"><span class="tag tag-' + activeStop.type + '">STAGE 2 · IDENTIFY</span><span class="q-badge">Question ' + (qIdx + 1) + " of " + qs.length + "</span>' + streakBadgeHtml() + '</div>";
      h += '<p class="q-prompt">' + q.q + "</p>";
      if (q.audio) h += '<div style="margin-bottom:14px"><button type="button" class="audio-btn ' + activeStop.type + '" id="qAudioBtn">🔊 ' + q.audioLabel + "</button></div>";
      h += '<div class="choices" id="idChoices">' + cHtml + "</div>";
      h += '<div class="feedback" id="idFeedback"></div>';
      h += '<div style="margin-top:16px;display:none" id="idNextWrap"><button type="button" class="cta-btn cta-' + activeStop.type + '" id="idNextBtn">' + (qIdx < qs.length - 1 ? "Next Question →" : "Continue to 3. Match →") + "</button></div>";
      box.innerHTML = h;

      var aBtn = document.getElementById("qAudioBtn");
      if (aBtn) aBtn.addEventListener("click", function () { playClip(q.audio, aBtn); });

      var solved = false;
      var btns = box.querySelectorAll(".choice-btn");
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener("click", function () {
          if (solved) return;
          var pick = Number(this.dataset.i);
          var fb = document.getElementById("idFeedback");
          if (pick === q.correct) {
            solved = true;
            this.classList.add("correct");
            this.querySelector(".ch-ico").textContent = "✓";
            for (var k = 0; k < btns.length; k++) btns[k].disabled = true;
            fb.className = "feedback show ok";
            fb.innerHTML = '<strong class="shout-inline">' + SHOUTS[shoutIdx % SHOUTS.length] + "</strong> " + q.explain;
            goodHit(this);
            document.getElementById("idNextWrap").style.display = "block";
          } else {
            var self = this;
            self.classList.add("wrong");
            setTimeout(function () { self.classList.remove("wrong"); }, 420);
            fb.className = "feedback show err";
            missHit();
            fb.textContent = "Not quite — try another answer!";
          }
        });
      }
      document.getElementById("idNextBtn").addEventListener("click", function () {
        if (qIdx < qs.length - 1) { qIdx++; drawQ(); }
        else { activeStage = 2; renderStage(); }
      });
    }
    drawQ();
  }

  /* STAGE 3: MATCH */
  function renderMatch() {
    var pairs = activeStop.match;
    var rightOrder = pairs.map(function (p, i) { return { en: p.en, idx: i }; });
    rightOrder.sort(function () { return Math.random() - 0.5; });
    if (rightOrder[0].idx === 0 && rightOrder[1].idx === 1) rightOrder.reverse();

    var selLeft = null;
    var matched = {};
    var matchedCount = 0;
    var box = document.getElementById("stageContent");

    function draw() {
      var lHtml = "", rHtml = "";
      for (var i = 0; i < pairs.length; i++) {
        var m = !!matched[i];
        lHtml += '<button type="button" class="match-item ' + (m ? "matched" : (selLeft === i ? "selected" : "")) + '" data-side="L" data-i="' + i + '"' + (m ? " disabled" : "") + '><span>' + pairs[i].it + "</span><span>" + (m ? "✓" : "🔊") + "</span></button>";
      }
      for (var j = 0; j < rightOrder.length; j++) {
        var ro = rightOrder[j];
        var mr = !!matched[ro.idx];
        rHtml += '<button type="button" class="match-item ' + (mr ? "matched" : "") + '" data-side="R" data-i="' + ro.idx + '"' + (mr ? " disabled" : "") + '><span>' + ro.en + "</span><span>" + (mr ? "✓" : "") + "</span></button>";
      }
      var h = '<div class="q-meta"><span class="tag tag-' + activeStop.type + '">STAGE 3 · MATCH VOCABULARY</span><span class="q-badge">' + matchedCount + " / " + pairs.length + " matched</span>' + streakBadgeHtml() + '</div>";
      h += '<p class="q-prompt" style="font-size:1.08rem;margin-bottom:6px">Tap an Italian word on the left to hear it, then tap its English match on the right.</p>';
      h += '<div class="match-grid"><div class="match-col"><div class="match-col-title">Italiano (tap to listen)</div>' + lHtml + '</div><div class="match-col"><div class="match-col-title">English meaning</div>' + rHtml + "</div></div>";
      h += '<div class="feedback" id="matchFb"></div>';
      if (matchedCount === pairs.length) {
        h += '<div style="margin-top:16px"><button type="button" class="cta-btn cta-ok" id="matchNextBtn">All Matched! Continue to 4. Proof →</button></div>';
      }
      box.innerHTML = h;

      var items = box.querySelectorAll(".match-item");
      for (var k = 0; k < items.length; k++) {
        items[k].addEventListener("click", function () {
          var side = this.dataset.side;
          var idx = Number(this.dataset.i);
          if (side === "L") {
            selLeft = idx;
            playClip(pairs[idx].audio, this);
            var lBtns = box.querySelectorAll('.match-item[data-side="L"]');
            for (var x = 0; x < lBtns.length; x++) lBtns[x].classList.remove("selected");
            this.classList.add("selected");
          } else {
            var fb = document.getElementById("matchFb");
            if (selLeft === null) {
              fb.className = "feedback show err";
              fb.textContent = "Tap an Italian word on the left first!";
              return;
            }
            if (selLeft === idx) {
              matched[idx] = true;
              matchedCount++;
              selLeft = null;
              draw();
              goodHit(document.getElementById("matchFb"));
              var mfb = document.getElementById("matchFb");
              if (mfb) { mfb.className = "feedback show ok"; mfb.innerHTML = '<strong class="shout-inline">' + SHOUTS[(shoutIdx + SHOUTS.length - 1) % SHOUTS.length] + "</strong> " + (matchedCount === pairs.length ? "All matched! ⭐" : matchedCount + " / " + pairs.length + " matched"); }
            } else {
              var self = this;
              self.classList.add("wrong");
              setTimeout(function () { self.classList.remove("wrong"); }, 400);
              fb.className = "feedback show err";
              missHit();
              fb.textContent = "Try again — listen to the Italian word and pick its match!";
            }
          }
        });
      }
      var nextBtn = document.getElementById("matchNextBtn");
      if (nextBtn) nextBtn.addEventListener("click", function () { activeStage = 3; renderStage(); });
    }
    draw();
  }

  /* STAGE 4: PROOF */
  function renderProof() {
    var qs = activeStop.proof;
    var qIdx = 0;
    var firstTryScore = 0;
    var box = document.getElementById("stageContent");

    function drawQ() {
      var q = qs[qIdx];
      var triedWrong = false;
      var solved = false;
      var cHtml = "";
      for (var i = 0; i < q.choices.length; i++) {
        cHtml += '<button type="button" class="choice-btn" data-i="' + i + '"><span>' + q.choices[i] + '</span><span class="ch-ico"></span></button>';
      }
      var h = '<div class="q-meta"><span class="tag tag-' + activeStop.type + '">STAGE 4 · PROOF (RECALL FROM MEMORY)</span><span class="q-badge">Check ' + (qIdx + 1) + " of " + qs.length + " · No hints</span>' + streakBadgeHtml() + '</div>";
      if (q.img) h += '<img class="q-img" src="' + q.img + '" alt="Identify this Italian holiday tradition">';
      h += '<p class="q-prompt">' + q.q + "</p>";
      h += '<div class="choices">' + cHtml + "</div>";
      h += '<div class="feedback" id="proofFb"></div>';
      h += '<div style="margin-top:16px;display:none" id="proofNextWrap"><button type="button" class="cta-btn cta-ok" id="proofNextBtn">' + (qIdx < qs.length - 1 ? "Next Recall Check →" : "Finish &amp; Light Up Star Point ★") + "</button></div>";
      box.innerHTML = h;

      var btns = box.querySelectorAll(".choice-btn");
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener("click", function () {
          if (solved) return;
          var pick = Number(this.dataset.i);
          var fb = document.getElementById("proofFb");
          if (pick === q.correct) {
            solved = true;
            if (!triedWrong) firstTryScore++;
            this.classList.add("correct");
            this.querySelector(".ch-ico").textContent = "✓";
            for (var k = 0; k < btns.length; k++) btns[k].disabled = true;
            fb.className = "feedback show ok";
            fb.innerHTML = '<strong class="shout-inline">' + SHOUTS[shoutIdx % SHOUTS.length] + "</strong> " + (triedWrong ? "Got it! ★" : "First-try recall ★");
            goodHit(this);
            document.getElementById("proofNextWrap").style.display = "block";
          } else {
            triedWrong = true;
            var self = this;
            self.classList.add("wrong");
            setTimeout(function () { self.classList.remove("wrong"); }, 400);
            fb.className = "feedback show err";
            missHit();
            fb.textContent = "Try again from memory!";
          }
        });
      }
      document.getElementById("proofNextBtn").addEventListener("click", function () {
        if (qIdx < qs.length - 1) { qIdx++; drawQ(); }
        else {
          lastProofScore = firstTryScore;
          var prev = state.completed[activeStop.id];
          var best = prev ? Math.max(prev.proofScore, firstTryScore) : firstTryScore;
          state.completed[activeStop.id] = { proofScore: best, total: qs.length };
          saveState();
          renderTopBar();
          activeStage = 4;
          renderStage();
        }
      });
    }
    drawQ();
  }

  /* STOP COMPLETE */
  function renderStopComplete() {
    launchConfetti();
    var allDone = doneCount() === STOPS.length;
    playClip(allDone ? "audio/ui_finito.mp3" : "audio/ui_bravo.mp3");
    var nextIdx = activeStop.num < STOPS.length ? activeStop.num : -1;
    selectedStopIdx = nextIdx !== -1 ? nextIdx : activeStop.num - 1;

    var h = '<div class="complete-box"><div class="complete-star" aria-hidden="true">' + (activeStop.type === "cap" ? "🌟" : "⭐") + "</div>";
    h += '<div class="complete-shout">★ Stella accesa! · Slice ' + activeStop.num + ' lit up!</div>';
    h += "<h3>Bravissimo! Point " + activeStop.num + " Complete: " + activeStop.title + "!</h3>";
    h += "<p>Proof Recall Score: <strong>" + lastProofScore + " / " + activeStop.proof.length + "</strong> · " + (allDone ? "All 6 Pandoro Star points are lit up!" : ("Point " + (activeStop.num + 1) + " (" + STOPS[nextIdx].title + ") is now unlocked!")) + "</p>";
    h += '<div class="complete-actions">';
    if (allDone) {
      h += '<button type="button" class="cta-btn cta-ok" style="width:auto;min-width:260px" id="goFineNow">🏆 Open La mia pagina finale →</button>';
    } else {
      h += '<button type="button" class="cta-btn cta-' + STOPS[nextIdx].type + '" style="width:auto;min-width:240px" id="goNextStop">Start Point ' + (nextIdx + 1) + ": " + STOPS[nextIdx].title + " →</button>";
    }
    h += '<button type="button" class="cta-sec" id="goHubNow">★ Back to Pandoro Star</button></div></div>';
    document.getElementById("stageContent").innerHTML = h;

    var gn = document.getElementById("goNextStop");
    if (gn) gn.addEventListener("click", function () { openStop(nextIdx); });
    var gf = document.getElementById("goFineNow");
    if (gf) gf.addEventListener("click", function () { showView("fine"); });
    document.getElementById("goHubNow").addEventListener("click", function () { showView("hub"); });
  }

  /* LA MIA PAGINA FINALE */
  function renderFine() {
    var count = doneCount();
    var allDone = count === STOPS.length;
    var totalRecall = 0, maxRecall = 0;
    for (var i = 0; i < STOPS.length; i++) {
      maxRecall += STOPS[i].proof.length;
      if (state.completed[STOPS[i].id]) totalRecall += state.completed[STOPS[i].id].proofScore;
    }
    var today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    var alphaHtml = "";
    for (var a = 0; a < letters.length; a++) {
      alphaHtml += '<button type="button" class="alpha-btn" data-l="' + letters[a] + '">' + letters[a] + "</button>";
    }
    var cardsHtml = "";
    for (var j = 0; j < STOPS.length; j++) {
      var st = STOPS[j];
      var done = isDone(j);
      var unl = isUnlocked(j);
      var sc = state.completed[st.id];
      cardsHtml += '<div class="fine-card ' + st.type + (done ? " done" : "") + '"><div class="fine-card-top"><img src="' + st.thumb + '" alt="' + st.title + '"><div><span class="tag tag-' + st.type + '">Point ' + st.num + " · " + st.typeLabel + '</span><div style="font-weight:900;font-size:1rem;margin-top:3px">' + st.title + "</div></div></div>";
      cardsHtml += '<div style="font-size:.84rem;color:var(--muted)">' + st.subtitle + "</div>";
      cardsHtml += '<div style="margin-top:auto">';
      if (done) cardsHtml += '<span class="tag tag-done" style="font-size:.78rem;padding:5px 10px">✓ Done · Proof ' + sc.proofScore + "/" + sc.total + "</span>";
      else if (unl) cardsHtml += '<button type="button" class="cta-sec jump-stop" data-i="' + j + '" style="width:100%">Go to Point ' + st.num + " →</button>";
      else cardsHtml += '<span class="tag tag-lock" style="font-size:.76rem;padding:5px 10px">🔒 Finish Point ' + (st.num - 1) + " first</span>";
      cardsHtml += "</div></div>";
    }

    var h = '<div class="fine-banner ' + (allDone ? "all-done" : "") + '"><div><span class="tag ' + (allDone ? "tag-done" : "tag-nat") + '" style="margin-bottom:6px">' + (allDone ? "🏆 HO FINITO! · READY FOR GOOGLE CLASSROOM" : "PROGRESS TRACKER · LA MIA PAGINA FINALE") + "</span>";
    h += '<h2 style="margin:4px 0 4px;font-size:1.55rem;font-weight:900">' + (allDone ? "Bravissimo! Take a Screenshot to Turn In!" : ("La Stella del Pandoro (" + count + " of 6 Points Complete)")) + "</h2>";
    h += '<p style="margin:0;color:var(--muted);font-size:.94rem">' + (allDone ? "Pick your 2 initials below, then screenshot this page for Google Classroom." : "Complete all 6 star points (4 Natale + 2 Capodanno) to unlock your Ho finito! banner.") + "</p></div>";
    h += '<div class="fine-stats"><div class="stat-box"><strong>' + count + ' / 6</strong><span>Star Points</span></div><div class="stat-box"><strong>' + totalRecall + " / " + maxRecall + '</strong><span>Proof Recall</span></div><div class="stat-box"><strong>' + today + "</strong><span>Date</span></div></div></div>";
    h += '<div class="initials-panel"><div class="initials-top"><div><strong style="font-size:1rem">Student Initials (Tap 2 letters · No typing)</strong><div style="font-size:.82rem;color:var(--muted)">Tap a box, then tap your letter.</div></div><div class="initials-display"><button type="button" class="init-slot ' + (initSlot === 0 ? "active" : "") + '" id="slot0">' + (state.initials[0] || "—") + '</button><button type="button" class="init-slot ' + (initSlot === 1 ? "active" : "") + '" id="slot1">' + (state.initials[1] || "—") + '</button><button type="button" class="cta-sec" id="clearInit" style="min-height:40px;padding:6px 12px;font-size:.8rem">Clear</button></div></div><div class="alpha-grid">' + alphaHtml + "</div></div>";
    h += '<div class="fine-grid">' + cardsHtml + "</div>";
    h += '<div style="margin-top:20px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><button type="button" class="cta-sec" id="fineBackHub">← Back to Pandoro Star</button><button type="button" class="cta-sec" id="resetProgBtn" style="font-size:.8rem;opacity:.75">' + (resetArmed ? "Tap again to confirm reset" : "↺ Reset Progress") + "</button></div>";

    var el = document.getElementById("fineContent");
    el.innerHTML = h;
    document.getElementById("slot0").addEventListener("click", function () { initSlot = 0; renderFine(); });
    document.getElementById("slot1").addEventListener("click", function () { initSlot = 1; renderFine(); });
    document.getElementById("clearInit").addEventListener("click", function () { state.initials = ["", ""]; initSlot = 0; saveState(); renderFine(); });
    var aBtns = el.querySelectorAll(".alpha-btn");
    for (var x = 0; x < aBtns.length; x++) {
      aBtns[x].addEventListener("click", function () {
        state.initials[initSlot] = this.dataset.l;
        initSlot = initSlot === 0 ? 1 : 0;
        saveState();
        renderFine();
      });
    }
    var jBtns = el.querySelectorAll(".jump-stop");
    for (var y = 0; y < jBtns.length; y++) {
      jBtns[y].addEventListener("click", function () { openStop(Number(this.dataset.i)); });
    }
    document.getElementById("fineBackHub").addEventListener("click", function () { showView("hub"); });
    document.getElementById("resetProgBtn").addEventListener("click", function () {
      if (!resetArmed) {
        resetArmed = true;
        renderFine();
        setTimeout(function () { resetArmed = false; }, 4500);
      } else {
        resetArmed = false;
        state.completed = {};
        state.initials = ["", ""];
        selectedStopIdx = 0;
        saveState();
        renderTopBar();
        renderFine();
      }
    });
  }


  /* GAME FEEL: streak + shoutouts (positive only) */
  var streak = 0;
  var SHOUTS = ["Bravissimo!", "Perfetto!", "Stella accesa!", "Esatto!", "Fantastico!", "Grandioso!"];
  var shoutIdx = 0;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function streakBadgeHtml() {
    return '<span class="streak-badge' + (streak >= 2 ? " hot" : "") + '" id="streakBadge" aria-live="polite">' + (streak >= 2 ? "🔥 " + streak + " in a row!" : "⭐ Streak: " + streak) + "</span>";
  }
  function updateStreakBadge() {
    var b = document.getElementById("streakBadge");
    if (!b) return;
    b.outerHTML = streakBadgeHtml();
    var nb = document.getElementById("streakBadge");
    if (nb && !reduceMotion) { nb.classList.add("pop"); }
  }
  function shout(anchor, big) {
    var word = SHOUTS[shoutIdx % SHOUTS.length];
    shoutIdx++;
    var el = document.createElement("div");
    el.className = "shout" + (big ? " big" : "");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<span class="shout-star">★</span> ' + word;
    var host = anchor || document.getElementById("stageContent");
    if (!host) return;
    host.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, big ? 2200 : 1500);
  }
  function burstAt(el) {
    if (reduceMotion || !el) return;
    var r = el.getBoundingClientRect();
    var cvs = document.getElementById("confetti");
    var ctx = cvs.getContext("2d");
    cvs.width = window.innerWidth; cvs.height = window.innerHeight;
    var colors = ["#d97706", "#f59e0b", "#c41e3a", "#9e1422", "#047857", "#fde68a", "#ffffff"];
    var parts = [];
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < 26; i++) {
      var a = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 5;
      parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, r: 3 + Math.random() * 4, rot: Math.random() * 6, drot: (Math.random() - .5) * .3, col: colors[i % colors.length], star: i % 3 === 0 });
    }
    var frames = 0;
    function star(c, R) { c.beginPath(); for (var k = 0; k < 10; k++) { var rr = k % 2 ? R * .45 : R; var an = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); c.fill(); }
    function tick() {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      for (var j = 0; j < parts.length; j++) {
        var p = parts[j];
        p.x += p.vx; p.y += p.vy; p.vy += 0.18; p.rot += p.drot;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, 1 - frames / 55);
        if (p.star) star(ctx, p.r * 1.6); else ctx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r);
        ctx.restore();
      }
      frames++;
      if (frames < 55) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cvs.width, cvs.height);
    }
    requestAnimationFrame(tick);
  }
  function goodHit(btn, stageCard) {
    streak++;
    updateStreakBadge();
    burstAt(btn);
    shout(stageCard || document.getElementById("stageContent"), false);
  }
  function missHit() {
    streak = 0;
    updateStreakBadge();
  }

  /* CONFETTI */
  function launchConfetti() {
    var cvs = document.getElementById("confetti");
    var ctx = cvs.getContext("2d");
    cvs.width = window.innerWidth;
    cvs.height = window.innerHeight;
    var colors = ["#d97706", "#f59e0b", "#b91c1c", "#7f1d3a", "#047857", "#fde68a"];
    var parts = [];
    for (var i = 0; i < 85; i++) {
      parts.push({
        x: Math.random() * cvs.width,
        y: -15 - Math.random() * 140,
        r: 4 + Math.random() * 5,
        dx: (Math.random() - 0.5) * 4,
        dy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        drot: (Math.random() - 0.5) * 0.2,
        col: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    var frames = 0;
    function tick() {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      for (var j = 0; j < parts.length; j++) {
        var p = parts[j];
        p.x += p.dx; p.y += p.dy; p.rot += p.drot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
        ctx.restore();
      }
      frames++;
      if (frames < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, cvs.width, cvs.height);
    }
    requestAnimationFrame(tick);
  }

  renderTopBar();
  renderHub();
})();