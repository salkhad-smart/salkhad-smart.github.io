/* MOJ Tech — Chess App (شطرنج · MOJ-007) v1.0.2 — Strict ES2017 */
var CHESS_VERSION = "1.0.2";
var CHESS_API_URL = "https://chess-api.munafjamoll451.workers.dev";

var DAILY_AI_XP_CAP = 150;
var STORAGE_PROFILE = "moj_chess_profile_v1";
var STORAGE_SETTINGS = "moj_chess_settings_v1";

var RANKS = [
  { min: 0,    name: "جندي",          icon: "♟️" },
  { min: 150,  name: "فارس",          icon: "♞" },
  { min: 400,  name: "مخطّط",         icon: "♝" },
  { min: 800,  name: "قائد القلعة",   icon: "♜" },
  { min: 1500, name: "وزير",          icon: "♛" },
  { min: 2500, name: "ملك الرقعة",    icon: "♚" },
  { min: 4500, name: "أسطورة الشطرنج", icon: "👑" }
];

var SALOUHI_LEVELS = {
  1: { name: "صلوحي رايق",       xpWin: 20, xpDraw: 8 },
  2: { name: "صلوحي مركّز",      xpWin: 35, xpDraw: 14 },
  3: { name: "صلوحي بوضع القلعة", xpWin: 55, xpDraw: 22 }
};

var SALOUHI_LINES = {
  start: [
    "أهلاً فيك! ورّيني شو عندك عالرقعة اليوم!",
    "بسم الله… جاهز تتحدّى صلوحي بملعبو؟",
    "نقلة أولى حلوة… خلّينا نشوف مين بيصمد للآخر!"
  ],
  capture: [
    "آخ! أخدتها من قدّامي؟ ما بتمرق بسهولة!",
    "حلوة هالنقلة، بس لسا الدور طويل!",
    "راحت القطعة… هلق جد الجد!"
  ],
  salCapture: [
    "هات هالقطعة لعندي، صارت ضيافة بالقلعة 😉",
    "انتبه عالرقعة… صلوحي ما بيفوّت فرصة!",
    "نقلة بنقلة، واللعبة عم تحلو!"
  ],
  check: [
    "كش ملك! فكّر منيح قبل ما تتحرّك 👑",
    "دير بالك عالملك… الكش وصل!"
  ],
  playerCheck: [
    "كش عليّ؟ والله شاطر! خلّيني دافع عن الملك.",
    "ضغط حلو… بس القلعة ما بتنهز بسهولة!"
  ],
  win: [
    "كفو عليك والله! غلبت صلوحي بجدارة 🏆",
    "برافو! لعبك نظيف وتستاهل الـ XP!"
  ],
  lose: [
    "المرة الجاي بتردّها! جرّب خطة جديدة وارجع تحدّاني 😉",
    "جولة حلوة! كل مباراة بتقوّيك أكتر للبطولة الحضورية."
  ]
};

/* Crisp Inline SVG Staunton-Style Chess Pieces (renders identically on all Android/iOS) */
function pieceSvg(code) {
  if (!code) return "";
  var isW = code.charAt(0) === "w";
  var t = code.charAt(1);
  var fill = isW ? "#F8FAFC" : "#111827";
  var stroke = isW ? "#1E293B" : "#E2C15A";
  var detail = isW ? "#334155" : "#D4AF37";
  var shapes = {
    P: '<circle cx="22.5" cy="13" r="5.2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'
      + '<path d="M16 20 C16 17 29 17 29 20 C27 25 28 30 32 34 L13 34 C17 30 18 25 16 20 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<rect x="11" y="34" width="23" height="4.5" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>',
    R: '<path d="M11 35 L34 35 L34 38.5 L11 38.5 Z M14 31 L31 31 L33 35 L12 35 Z M15 17 L30 17 L31 31 L14 31 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<path d="M12 10 L16.5 10 L16.5 13 L20 13 L20 10 L25 10 L25 13 L28.5 13 L28.5 10 L33 10 L33 17 L12 17 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>',
    N: '<path d="M14 34 C15 26 19 24 20 20 C16 21 13 21 11 19 C11 16 14 12 19 10 C20 8 22 7 24 8 C29 9 33 14 33 22 C33 27 32 31 33 34 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<circle cx="18.5" cy="14.5" r="1.4" fill="' + detail + '"/>'
      + '<rect x="11" y="34" width="23" height="4.5" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>',
    B: '<circle cx="22.5" cy="8.5" r="2.6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>'
      + '<path d="M22.5 11.5 C16.5 15 15 21 17 26 L28 26 C30 21 28.5 15 22.5 11.5 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<path d="M19.5 18.5 L25.5 18.5 M22.5 15.5 L22.5 21.5" stroke="' + detail + '" stroke-width="1.8" stroke-linecap="round"/>'
      + '<path d="M15 26 L30 26 L32 34 L13 34 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<rect x="11" y="34" width="23" height="4.5" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>',
    Q: '<circle cx="9.5" cy="14" r="2.4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
      + '<circle cx="16" cy="10.5" r="2.4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
      + '<circle cx="22.5" cy="9" r="2.6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
      + '<circle cx="29" cy="10.5" r="2.4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
      + '<circle cx="35.5" cy="14" r="2.4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
      + '<path d="M10.5 16.5 L15 29 L30 29 L34.5 16.5 L28 22.5 L22.5 12.5 L17 22.5 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<path d="M14 29 L31 29 L33 34 L12 34 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<rect x="11" y="34" width="23" height="4.5" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>',
    K: '<path d="M22.5 6.5 L22.5 13.5 M19 9.5 L26 9.5" stroke="' + stroke + '" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M14 29 C10 21 12 14 18 14 C20.5 14 22 15.8 22.5 17.5 C23 15.8 24.5 14 27 14 C33 14 35 21 31 29 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<path d="M14 29 L31 29 L33 34 L12 34 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>'
      + '<rect x="11" y="34" width="23" height="4.5" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'
  };
  return '<svg class="piece-svg" viewBox="0 0 45 45" aria-hidden="true">' + (shapes[t] || "") + "</svg>";
}

function getSyriaDay() {
  var d = new Date(Date.now() + 3 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
}

function getDailyPuzzle() {
  var day = getSyriaDay();
  var parts = day.split("-");
  var seed = (parseInt(parts[0], 10) * 366) + (parseInt(parts[1], 10) * 31) + parseInt(parts[2], 10);
  var idx = seed % ChessEngine.PUZZLES.length;
  return ChessEngine.PUZZLES[idx];
}

function getRankInfo(xp) {
  var current = RANKS[0];
  var next = RANKS[1] || null;
  for (var i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  var pct = 100;
  var remaining = 0;
  if (next) {
    var span = next.min - current.min;
    pct = Math.max(0, Math.min(100, Math.round(((xp - current.min) / span) * 100)));
    remaining = Math.max(0, next.min - xp);
  }
  return { current: current, next: next, pct: pct, remaining: remaining };
}

function escHtml(s) {
  return String(s || "").replace(/[&<>"']/g, function (c) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
  });
}

function makeLocalId() {
  return "p_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

var appState = {
  profile: {
    id: "",
    name: "",
    town: "صلخد",
    pin: "",
    xp: 0,
    elo: 1200,
    wins: 0,
    draws: 0,
    losses: 0,
    dailyAiDay: "",
    dailyAiXp: 0,
    solvedPuzzleDay: "",
    tournRegistered: false
  },
  settings: {
    sound: true,
    theme: "classic",
    salouhiLevel: 1
  },
  game: {
    active: false,
    mode: "salouhi", /* salouhi | local | puzzle | online */
    state: null,
    history: [],
    movesText: [],
    selected: null,
    legalForSelected: [],
    lastMove: null,
    flipped: false,
    playerColor: "w",
    salouhiLevel: 1,
    aiBusy: false,
    over: false,
    pendingPromo: null,
    clockEnabled: false,
    clockW: 600,
    clockB: 600,
    clockTimer: null,
    puzzle: null,
    onlineRoom: "",
    onlinePollTimer: null,
    onlineWhiteName: "",
    onlineBlackName: "",
    onlineMovesCount: 0
  },
  lb: {
    sort: "xp",
    town: "all",
    items: []
  },
  sClock: {
    baseSec: 600,
    incSec: 5,
    wSec: 600,
    bSec: 600,
    wMoves: 0,
    bMoves: 0,
    turn: null, /* 'w' | 'b' | null */
    paused: false,
    flagged: false,
    timer: null
  },
  audioCtx: null
};

/* Web Audio Sound Effects (Zero external MP3s needed) */
function playTone(freq, dur, type) {
  if (!appState.settings.sound) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!appState.audioCtx) appState.audioCtx = new AC();
    if (appState.audioCtx.state === "suspended") appState.audioCtx.resume();
    var osc = appState.audioCtx.createOscillator();
    var gain = appState.audioCtx.createGain();
    osc.type = type || "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, appState.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, appState.audioCtx.currentTime + (dur || 0.08));
    osc.connect(gain);
    gain.connect(appState.audioCtx.destination);
    osc.start();
    osc.stop(appState.audioCtx.currentTime + (dur || 0.08));
  } catch (e) {}
}

function playMoveSound(mv, inCheck) {
  if (inCheck) { playTone(560, 0.14, "sawtooth"); return; }
  if (mv && mv.cap) { playTone(240, 0.1, "square"); return; }
  playTone(380, 0.06, "triangle");
}

function showToast(msg) {
  var el = document.getElementById("chess-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._chessToastT);
  window._chessToastT = setTimeout(function () { el.classList.remove("show"); }, 2600);
}

/* Persistence */
function loadSavedData() {
  try {
    var pRaw = window.localStorage ? window.localStorage.getItem(STORAGE_PROFILE) : "";
    if (pRaw) {
      var parsed = JSON.parse(pRaw);
      for (var k in parsed) {
        if (Object.prototype.hasOwnProperty.call(appState.profile, k)) {
          appState.profile[k] = parsed[k];
        }
      }
    }
    if (!appState.profile.id) appState.profile.id = makeLocalId();

    var sRaw = window.localStorage ? window.localStorage.getItem(STORAGE_SETTINGS) : "";
    if (sRaw) {
      var sp = JSON.parse(sRaw);
      if (typeof sp.sound === "boolean") appState.settings.sound = sp.sound;
      if (sp.theme) appState.settings.theme = sp.theme;
      if (sp.salouhiLevel) appState.settings.salouhiLevel = sp.salouhiLevel;
    }
  } catch (e) {}
}

function persistProfile() {
  try {
    if (window.localStorage) {
      window.localStorage.setItem(STORAGE_PROFILE, JSON.stringify(appState.profile));
    }
  } catch (e) {}
}

function persistSettings() {
  try {
    if (window.localStorage) {
      window.localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(appState.settings));
    }
  } catch (e) {}
}

function resetDailyAiCapIfNeeded() {
  var today = getSyriaDay();
  if (appState.profile.dailyAiDay !== today) {
    appState.profile.dailyAiDay = today;
    appState.profile.dailyAiXp = 0;
  }
}

function awardXp(amount, source, resultKind) {
  resetDailyAiCapIfNeeded();
  var gained = amount;
  if (source === "salouhi") {
    var left = Math.max(0, DAILY_AI_XP_CAP - (appState.profile.dailyAiXp || 0));
    gained = Math.min(amount, left);
    appState.profile.dailyAiXp = (appState.profile.dailyAiXp || 0) + gained;
  }
  var oldRank = getRankInfo(appState.profile.xp).current.name;
  appState.profile.xp = (appState.profile.xp || 0) + gained;
  if (resultKind === "win") appState.profile.wins = (appState.profile.wins || 0) + 1;
  else if (resultKind === "draw") appState.profile.draws = (appState.profile.draws || 0) + 1;
  else if (resultKind === "loss") appState.profile.losses = (appState.profile.losses || 0) + 1;

  persistProfile();
  updateProfileUI();
  var newRank = getRankInfo(appState.profile.xp).current;
  if (newRank.name !== oldRank) {
    playTone(660, 0.2, "triangle");
    showToast("🎉 مبروك! ترقّيت إلى رتبة: " + newRank.icon + " " + newRank.name);
  }
  syncXpToCloud(gained, source, resultKind);
  return gained;
}

function syncXpToCloud(gained, source, resultKind) {
  if (!CHESS_API_URL || !appState.profile.name || !appState.profile.pin) return;
  try {
    fetch(CHESS_API_URL + "/api/sync-xp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        playerId: appState.profile.id,
        name: appState.profile.name,
        town: appState.profile.town,
        pin: appState.profile.pin,
        xpDelta: gained,
        source: source,
        result: resultKind || ""
      })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (res) {
        if (res && res.ok && res.player) {
          appState.profile.xp = Math.max(appState.profile.xp, Number(res.player.xp || 0));
          appState.profile.elo = Number(res.player.elo || appState.profile.elo);
          persistProfile();
          updateProfileUI();
        }
      }).catch(function () {});
  } catch (e) {}
}

/* Navigation & Settings */
function switchTab(tabId) {
  var panes = ["play", "leaderboard", "tournaments", "profile"];
  for (var i = 0; i < panes.length; i++) {
    var el = document.getElementById("tab-" + panes[i]);
    if (el) {
      if (panes[i] === tabId) el.classList.add("active");
      else el.classList.remove("active");
    }
  }
  var navs = document.querySelectorAll(".nav-btn");
  for (var j = 0; j < navs.length; j++) {
    if (navs[j].getAttribute("data-tab") === tabId) navs[j].classList.add("active");
    else navs[j].classList.remove("active");
  }
  if (tabId === "leaderboard") loadLeaderboard(false);
  if (tabId === "tournaments") loadTournamentInfo();
  if (tabId === "profile") updateProfileUI();
}

function toggleSound() {
  appState.settings.sound = !appState.settings.sound;
  persistSettings();
  var btn = document.getElementById("btn-sound");
  if (btn) btn.textContent = appState.settings.sound ? "🔊" : "🔇";
  if (appState.settings.sound) playTone(440, 0.08, "triangle");
}

function setBoardTheme(theme, btn) {
  appState.settings.theme = theme;
  persistSettings();
  var btns = document.querySelectorAll(".theme-chip");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("active");
  if (btn) btn.classList.add("active");
  var boardEl = document.getElementById("chess-board");
  if (boardEl) boardEl.className = "board-grid theme-" + theme;
}

function selectSalouhiLevel(lvl, btn) {
  appState.settings.salouhiLevel = lvl;
  persistSettings();
  var btns = document.querySelectorAll("[data-sal-lvl]");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("active");
  if (btn) btn.classList.add("active");
}

/* Profile UI */
function updateProfileUI() {
  resetDailyAiCapIfNeeded();
  var p = appState.profile;
  var r = getRankInfo(p.xp || 0);
  var rankLabel = r.current.icon + " " + r.current.name;

  var topR = document.getElementById("top-rank-badge");
  var topX = document.getElementById("top-xp-val");
  if (topR) topR.textContent = rankLabel;
  if (topX) topX.textContent = String(p.xp || 0) + " XP";

  var prT = document.getElementById("prof-rank-title");
  var prM = document.getElementById("prof-player-meta");
  var prX = document.getElementById("prof-xp-big");
  var prE = document.getElementById("prof-elo-big");
  var prF = document.getElementById("prof-rank-fill");
  var prN = document.getElementById("prof-next-rank");
  if (prT) prT.textContent = rankLabel;
  if (prM) prM.textContent = (p.name || "لاعب زائر") + " · " + (p.town || "صلخد");
  if (prX) prX.textContent = String(p.xp || 0) + " XP";
  if (prE) prE.textContent = "ELO " + String(p.elo || 1200);
  if (prF) prF.style.width = r.pct + "%";
  if (prN) {
    prN.textContent = r.next
      ? ("تبقّى " + r.remaining + " XP للرتبة التالية: " + r.next.icon + " " + r.next.name)
      : "👑 وصلت لأعلى رتبة في التطبيق — أسطورة الشطرنج!";
  }

  var w = document.getElementById("st-wins"), d = document.getElementById("st-draws"), l = document.getElementById("st-losses");
  if (w) w.textContent = String(p.wins || 0);
  if (d) d.textContent = String(p.draws || 0);
  if (l) l.textContent = String(p.losses || 0);

  var capEl = document.getElementById("prof-daily-cap");
  if (capEl) {
    capEl.textContent = "نقاط تحدّي صلوحي اليوم: " + (p.dailyAiXp || 0) + " / " + DAILY_AI_XP_CAP + " XP (سقف يومي لضمان عدالة الترتيب)";
  }

  var iName = document.getElementById("inp-player-name");
  var iTown = document.getElementById("inp-player-town");
  var iPin = document.getElementById("inp-player-pin");
  if (iName && !iName.value && p.name) iName.value = p.name;
  if (iTown && p.town) iTown.value = p.town;
  if (iPin && !iPin.value && p.pin) iPin.value = p.pin;

  var ladder = document.getElementById("ranks-ladder");
  if (ladder) {
    var html = "";
    for (var i = 0; i < RANKS.length; i++) {
      var rk = RANKS[i];
      var reached = (p.xp || 0) >= rk.min;
      html += '<div class="ladder-item' + (reached ? " reached" : "") + '">'
        + "<span>" + rk.icon + " " + rk.name + "</span>"
        + '<span style="direction:ltr;font-weight:800">' + rk.min + "+ XP</span>"
        + "</div>";
    }
    ladder.innerHTML = html;
  }

  var pz = getDailyPuzzle();
  var pzSub = document.getElementById("lobby-puzzle-sub");
  var pzTitle = document.getElementById("lobby-puzzle-title");
  if (pzTitle) pzTitle.textContent = "لغز اليوم: " + pz.title;
  if (pzSub) {
    pzSub.textContent = p.solvedPuzzleDay === getSyriaDay()
      ? "تم حله اليوم ✓ — يمكنك التدريب مجدداً"
      : "كش مات بنقلة واحدة · +25 XP يومياً";
  }
}

function saveProfile() {
  var name = (document.getElementById("inp-player-name").value || "").trim().slice(0, 28);
  var town = document.getElementById("inp-player-town").value || "صلخد";
  var pin = (document.getElementById("inp-player-pin").value || "").trim().slice(0, 16);
  if (!name || name.length < 2) {
    showToast("أدخل اسمك (حرفين على الأقل)");
    return;
  }
  appState.profile.name = name;
  appState.profile.town = town;
  appState.profile.pin = pin;
  persistProfile();
  updateProfileUI();

  if (!CHESS_API_URL) {
    showToast("تم حفظ بياناتك محلياً بنجاح ✓");
    return;
  }
  if (!pin || pin.length < 4) {
    showToast("تم الحفظ محلياً — أدخل رمز PIN (4 خانات) للمزامنة مع المتصدرين");
    return;
  }
  var btn = document.getElementById("btn-save-profile");
  if (btn) { btn.disabled = true; btn.textContent = "جاري المزامنة..."; }
  fetch(CHESS_API_URL + "/api/auth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      playerId: appState.profile.id,
      name: name,
      town: town,
      pin: pin,
      xp: appState.profile.xp || 0
    })
  }).then(function (r) { return r.json(); })
    .then(function (res) {
      if (btn) { btn.disabled = false; btn.textContent = "حفظ ومزامنة الحساب ✓"; }
      if (!res || !res.ok) {
        showToast((res && res.error) || "رمز PIN غير مطابق لهذا الاسم");
        return;
      }
      if (res.player) {
        appState.profile.id = res.player.id;
        appState.profile.xp = Math.max(appState.profile.xp || 0, Number(res.player.xp || 0));
        appState.profile.elo = Number(res.player.elo || 1200);
        appState.profile.wins = Math.max(appState.profile.wins || 0, Number(res.player.wins || 0));
        appState.profile.draws = Math.max(appState.profile.draws || 0, Number(res.player.draws || 0));
        appState.profile.losses = Math.max(appState.profile.losses || 0, Number(res.player.losses || 0));
        persistProfile();
        updateProfileUI();
      }
      showToast("تمت المزامنة مع لوحة المتصدرين بنجاح ✓");
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = "حفظ ومزامنة الحساب ✓"; }
      showToast("تم الحفظ محلياً — تعذّر الاتصال بالخادم حالياً");
    });
}

/* ================= GAMEPLAY ================= */
function stopGameTimers() {
  if (appState.game.clockTimer) { clearInterval(appState.game.clockTimer); appState.game.clockTimer = null; }
  if (appState.game.onlinePollTimer) { clearInterval(appState.game.onlinePollTimer); appState.game.onlinePollTimer = null; }
}

function showBoardView(show) {
  var lobby = document.getElementById("play-lobby");
  var view = document.getElementById("play-board-view");
  if (lobby && view) {
    if (show) { lobby.classList.add("hidden"); view.classList.remove("hidden"); }
    else { view.classList.add("hidden"); lobby.classList.remove("hidden"); }
  }
}

function exitGameToLobby() {
  stopGameTimers();
  appState.game.active = false;
  appState.game.aiBusy = false;
  showBoardView(false);
}

function setSalouhiSpeech(category) {
  var list = SALOUHI_LINES[category] || SALOUHI_LINES.start;
  var txt = list[Math.floor(Math.random() * list.length)];
  var el = document.getElementById("salouhi-say");
  if (el) el.textContent = txt;
}

function fmtClock(sec) {
  var s = Math.max(0, Math.floor(sec));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}

function startGameClockTicker() {
  if (appState.game.clockTimer) clearInterval(appState.game.clockTimer);
  if (!appState.game.clockEnabled) return;
  appState.game.clockTimer = setInterval(function () {
    var g = appState.game;
    if (!g.active || g.over || !g.state) return;
    if (g.state.turn === "w") {
      g.clockW = Math.max(0, g.clockW - 1);
      if (g.clockW === 0) finishGame("b", "انتهاء الوقت!");
    } else {
      g.clockB = Math.max(0, g.clockB - 1);
      if (g.clockB === 0) finishGame("w", "انتهاء الوقت!");
    }
    updatePlayerBars();
  }, 1000);
}

function resetGameUI(titleText) {
  stopGameTimers();
  appState.game.active = true;
  appState.game.over = false;
  appState.game.selected = null;
  appState.game.legalForSelected = [];
  appState.game.lastMove = null;
  appState.game.history = [];
  appState.game.movesText = [];
  appState.game.aiBusy = false;
  appState.game.pendingPromo = null;

  var title = document.getElementById("game-mode-title");
  if (title) title.textContent = titleText;

  var resCard = document.getElementById("game-result-card");
  if (resCard) resCard.classList.add("hidden");

  var salBar = document.getElementById("salouhi-bar");
  var pzBar = document.getElementById("puzzle-bar");
  var onBar = document.getElementById("online-bar");
  if (salBar) salBar.classList.toggle("hidden", appState.game.mode !== "salouhi");
  if (pzBar) pzBar.classList.toggle("hidden", appState.game.mode !== "puzzle");
  if (onBar) onBar.classList.toggle("hidden", appState.game.mode !== "online");

  var undoBtn = document.getElementById("btn-undo");
  var resignBtn = document.getElementById("btn-resign");
  if (undoBtn) undoBtn.disabled = (appState.game.mode === "online" || appState.game.mode === "puzzle");
  if (resignBtn) resignBtn.disabled = (appState.game.mode === "puzzle");

  showBoardView(true);
  switchTab("play");
}

function startSalouhiGame(color) {
  var lvl = appState.settings.salouhiLevel || 1;
  var cfg = SALOUHI_LEVELS[lvl] || SALOUHI_LEVELS[1];
  appState.game.mode = "salouhi";
  appState.game.salouhiLevel = lvl;
  appState.game.playerColor = color || "w";
  appState.game.flipped = (appState.game.playerColor === "b");
  appState.game.state = ChessEngine.createGame();
  appState.game.clockEnabled = false;

  resetGameUI("تحدّي " + cfg.name);
  setSalouhiSpeech("start");
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();

  if (appState.game.playerColor === "b") {
    triggerSalouhiTurn();
  }
}

function startLocalGame(seconds) {
  appState.game.mode = "local";
  appState.game.playerColor = "w";
  appState.game.flipped = false;
  appState.game.state = ChessEngine.createGame();
  appState.game.clockEnabled = true;
  appState.game.clockW = seconds || 600;
  appState.game.clockB = seconds || 600;

  resetGameUI("لعب محلي (شخصان)");
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();
  startGameClockTicker();
}

function startDailyPuzzle() {
  var pz = getDailyPuzzle();
  appState.game.mode = "puzzle";
  appState.game.puzzle = pz;
  appState.game.playerColor = "w";
  appState.game.flipped = false;
  appState.game.state = ChessEngine.createGame(pz.fen);
  appState.game.clockEnabled = false;

  resetGameUI("🧩 لغز اليوم");
  var pn = document.getElementById("puzzle-name");
  var ph = document.getElementById("puzzle-hint-text");
  if (pn) pn.textContent = "لغز اليوم: " + pz.title;
  if (ph) ph.textContent = "الأبيض يلعب ويفوز بكش مات بنقلة واحدة!";
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();
}

function showPuzzleHint() {
  if (!appState.game.puzzle) return;
  var ph = document.getElementById("puzzle-hint-text");
  if (ph) ph.textContent = "💡 " + appState.game.puzzle.hint;
  showToast(appState.game.puzzle.hint);
}

function flipBoard() {
  appState.game.flipped = !appState.game.flipped;
  renderBoard();
  updatePlayerBars();
}

function updatePlayerBars() {
  var g = appState.game;
  if (!g.state) return;
  var topColor = g.flipped ? "w" : "b";
  var botColor = g.flipped ? "b" : "w";

  function labelFor(col) {
    if (g.mode === "salouhi") {
      if (col === g.playerColor) return { name: appState.profile.name || "أنت", sub: col === "w" ? "الأبيض" : "الأسود" };
      var lvlCfg = SALOUHI_LEVELS[g.salouhiLevel] || SALOUHI_LEVELS[1];
      return { name: lvlCfg.name, sub: g.aiBusy ? "عم يفكّر..." : (col === "w" ? "الأبيض" : "الأسود") };
    }
    if (g.mode === "puzzle") {
      return { name: col === "w" ? (appState.profile.name || "أنت") : "الخصم (لغز اليوم)", sub: col === "w" ? "الأبيض" : "الأسود" };
    }
    if (g.mode === "online") {
      var nm = col === "w" ? (g.onlineWhiteName || "الأبيض") : (g.onlineBlackName || "بانتظار الخصم...");
      return { name: nm, sub: col === g.playerColor ? "أنت" : "خصمك أونلاين" };
    }
    return { name: col === "w" ? "اللاعب الأبيض" : "اللاعب الأسود", sub: col === "w" ? "الأبيض" : "الأسود" };
  }

  var topInfo = labelFor(topColor);
  var botInfo = labelFor(botColor);

  document.getElementById("top-p-dot").className = "pbar-dot " + topColor;
  document.getElementById("top-p-name").textContent = topInfo.name;
  document.getElementById("top-p-sub").textContent = topInfo.sub;

  document.getElementById("bot-p-dot").className = "pbar-dot " + botColor;
  document.getElementById("bot-p-name").textContent = botInfo.name;
  document.getElementById("bot-p-sub").textContent = botInfo.sub;

  document.getElementById("top-player-bar").classList.toggle("turn-active", !g.over && g.state.turn === topColor);
  document.getElementById("bot-player-bar").classList.toggle("turn-active", !g.over && g.state.turn === botColor);

  var tClk = document.getElementById("top-p-clock");
  var bClk = document.getElementById("bot-p-clock");
  if (g.clockEnabled) {
    var ts = topColor === "w" ? g.clockW : g.clockB;
    var bs = botColor === "w" ? g.clockW : g.clockB;
    tClk.textContent = fmtClock(ts);
    bClk.textContent = fmtClock(bs);
    tClk.classList.remove("hidden");
    bClk.classList.remove("hidden");
    tClk.classList.toggle("low", ts <= 30);
    bClk.classList.toggle("low", bs <= 30);
  } else {
    tClk.classList.add("hidden");
    bClk.classList.add("hidden");
  }
}

function renderBoard() {
  var g = appState.game;
  var boardEl = document.getElementById("chess-board");
  if (!boardEl || !g.state) return;
  boardEl.className = "board-grid theme-" + (appState.settings.theme || "classic");

  var st = g.state;
  var checkKing = ChessEngine.isInCheck(st, st.turn) ? ChessEngine.findKing(st.board, st.turn) : null;
  var legalMap = {};
  for (var i = 0; i < g.legalForSelected.length; i++) {
    var lm = g.legalForSelected[i];
    legalMap[lm.tr + "," + lm.tc] = lm;
  }

  var files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var html = "";
  for (var vr = 0; vr < 8; vr++) {
    for (var vc = 0; vc < 8; vc++) {
      var r = g.flipped ? (7 - vr) : vr;
      var c = g.flipped ? (7 - vc) : vc;
      var isLight = ((r + c) % 2) === 0;
      var cls = "sq " + (isLight ? "light" : "dark");
      if (g.lastMove && ((g.lastMove.fr === r && g.lastMove.fc === c) || (g.lastMove.tr === r && g.lastMove.tc === c))) {
        cls += " last-move";
      }
      if (g.selected && g.selected.r === r && g.selected.c === c) {
        cls += " selected";
      }
      if (checkKing && checkKing.r === r && checkKing.c === c) {
        cls += " in-check";
      }

      var pc = st.board[r][c];
      var targetMove = legalMap[r + "," + c];
      var inner = "";
      if (vc === 0) inner += '<span class="coord-r">' + String(8 - r) + "</span>";
      if (vr === 7) inner += '<span class="coord-f">' + files[c] + "</span>";
      if (pc) inner += pieceSvg(pc);
      if (targetMove) {
        inner += (pc || targetMove.epCapture) ? '<span class="cap-ring"></span>' : '<span class="move-dot"></span>';
      }
      html += '<div class="' + cls + '" onclick="onSquareTap(' + r + ',' + c + ')">' + inner + "</div>";
    }
  }
  boardEl.innerHTML = html;
}

function renderMovesStrip() {
  var box = document.getElementById("moves-strip");
  if (!box) return;
  var list = appState.game.movesText;
  if (!list || list.length === 0) {
    box.innerHTML = '<span style="font-size:11.5px;color:var(--muted)">ستظهر النقلات هنا…</span>';
    return;
  }
  var html = "";
  for (var i = 0; i < list.length; i++) {
    if (i % 2 === 0) html += '<span class="mv-chip num">' + String(Math.floor(i / 2) + 1) + ".</span>";
    html += '<span class="mv-chip">' + escHtml(list[i]) + "</span>";
  }
  box.innerHTML = html;
  box.scrollLeft = box.scrollWidth;
}

function canUserInteractNow() {
  var g = appState.game;
  if (!g.active || g.over || g.aiBusy || !g.state) return false;
  if (g.mode === "salouhi" && g.state.turn !== g.playerColor) return false;
  if (g.mode === "online" && g.state.turn !== g.playerColor) return false;
  if (g.mode === "puzzle" && g.state.turn !== "w") return false;
  return true;
}

function onSquareTap(r, c) {
  if (!canUserInteractNow()) return;
  var g = appState.game;
  var st = g.state;
  var pc = st.board[r][c];

  /* If a piece is already selected, check if tapping a legal target */
  if (g.selected) {
    var matching = [];
    for (var i = 0; i < g.legalForSelected.length; i++) {
      if (g.legalForSelected[i].tr === r && g.legalForSelected[i].tc === c) {
        matching.push(g.legalForSelected[i]);
      }
    }
    if (matching.length > 0) {
      if (matching.length > 1 && matching[0].promo) {
        openPromotionModal(g.selected.r, g.selected.c, r, c, st.turn);
        return;
      }
      executeUserMove(g.selected.r, g.selected.c, r, c, matching[0].promo || null);
      return;
    }
  }

  /* Select own piece */
  if (pc && pc.charAt(0) === st.turn) {
    g.selected = { r: r, c: c };
    g.legalForSelected = ChessEngine.getLegalMoves(st, r, c);
    renderBoard();
  } else {
    g.selected = null;
    g.legalForSelected = [];
    renderBoard();
  }
}

function openPromotionModal(fr, fc, tr, tc, color) {
  appState.game.pendingPromo = { fr: fr, fc: fc, tr: tr, tc: tc };
  var grid = document.getElementById("promo-grid");
  var choices = [
    { t: "Q", name: "وزير" },
    { t: "R", name: "قلعة" },
    { t: "B", name: "فيل" },
    { t: "N", name: "حصان" }
  ];
  var html = "";
  for (var i = 0; i < choices.length; i++) {
    html += '<button type="button" class="promo-btn" onclick="pickPromotion(\'' + choices[i].t + '\')">'
      + pieceSvg(color + choices[i].t)
      + "<span>" + choices[i].name + "</span></button>";
  }
  grid.innerHTML = html;
  document.getElementById("promo-modal").classList.remove("hidden");
}

function pickPromotion(promoType) {
  document.getElementById("promo-modal").classList.add("hidden");
  var p = appState.game.pendingPromo;
  appState.game.pendingPromo = null;
  if (!p) return;
  executeUserMove(p.fr, p.fc, p.tr, p.tc, promoType);
}

function executeUserMove(fr, fc, tr, tc, promo) {
  var g = appState.game;
  var prevState = g.state;
  var res = ChessEngine.makeMove(prevState, fr, fc, tr, tc, promo);
  if (!res) return;

  /* Puzzle Mode Validation */
  if (g.mode === "puzzle" && g.puzzle) {
    var uci = ChessEngine.moveToUci(res.move);
    var statusPz = ChessEngine.getStatus(res.state);
    var isMate = (statusPz.over && statusPz.reason === "checkmate") || (g.puzzle.solutions.indexOf(uci) !== -1);
    if (!isMate) {
      playTone(180, 0.14, "sawtooth");
      showToast("نقلة حلوة بس مو كش مات! جرّب نقلة تانية");
      g.selected = null;
      g.legalForSelected = [];
      renderBoard();
      return;
    }
    g.state = res.state;
    g.lastMove = res.move;
    g.selected = null;
    g.legalForSelected = [];
    g.movesText.push(ChessEngine.moveToLabel(prevState, res.move) + "#");
    playMoveSound(res.move, true);
    renderBoard();
    renderMovesStrip();
    var today = getSyriaDay();
    var gained = 0;
    if (appState.profile.solvedPuzzleDay !== today) {
      appState.profile.solvedPuzzleDay = today;
      gained = awardXp(25, "puzzle", "");
    }
    showResultBanner("🎉 كش مات! حلّيت لغز اليوم", "نقلة ذكية وحاسمة — عاشت إيدك!", gained > 0 ? ("+" + gained + " XP") : "تم الحل سابقاً اليوم ✓");
    return;
  }

  g.history.push({ state: prevState, lastMove: g.lastMove });
  g.state = res.state;
  g.lastMove = res.move;
  g.selected = null;
  g.legalForSelected = [];
  var stNow = ChessEngine.getStatus(g.state);
  g.movesText.push(ChessEngine.moveToLabel(prevState, res.move) + (stNow.reason === "checkmate" ? "#" : (stNow.inCheck ? "+" : "")));

  playMoveSound(res.move, stNow.inCheck);
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();

  if (g.mode === "online") {
    sendOnlineMove(res.move, stNow);
    return;
  }

  if (stNow.over) {
    finishGame(stNow.winner, reasonToArabic(stNow.reason));
    return;
  }

  if (g.mode === "salouhi") {
    if (stNow.inCheck) setSalouhiSpeech("playerCheck");
    else if (res.move.cap) setSalouhiSpeech("capture");
    triggerSalouhiTurn();
  }
}

function triggerSalouhiTurn() {
  var g = appState.game;
  g.aiBusy = true;
  updatePlayerBars();
  setTimeout(function () {
    if (!g.active || g.over || g.mode !== "salouhi") return;
    var prevState = g.state;
    var mv = ChessEngine.pickSalouhiMove(prevState, g.salouhiLevel);
    g.aiBusy = false;
    if (!mv) return;
    var res = ChessEngine.makeMove(prevState, mv.fr, mv.fc, mv.tr, mv.tc, mv.promo || "Q");
    if (!res) return;
    g.history.push({ state: prevState, lastMove: g.lastMove });
    g.state = res.state;
    g.lastMove = res.move;
    var stNow = ChessEngine.getStatus(g.state);
    g.movesText.push(ChessEngine.moveToLabel(prevState, res.move) + (stNow.reason === "checkmate" ? "#" : (stNow.inCheck ? "+" : "")));
    playMoveSound(res.move, stNow.inCheck);
    renderBoard();
    updatePlayerBars();
    renderMovesStrip();

    if (stNow.over) {
      finishGame(stNow.winner, reasonToArabic(stNow.reason));
    } else if (stNow.inCheck) {
      setSalouhiSpeech("check");
    } else if (res.move.cap) {
      setSalouhiSpeech("salCapture");
    }
  }, 360);
}

function reasonToArabic(reason) {
  if (reason === "checkmate") return "كش مات!";
  if (reason === "stalemate") return "تعادل (خنق الملك)";
  if (reason === "insufficient") return "تعادل (قطع غير كافية)";
  if (reason === "fifty") return "تعادل (قاعدة 50 نقلة)";
  if (reason === "repetition") return "تعادل (تكرار الوضعية)";
  return "انتهت المباراة";
}

function showResultBanner(title, sub, xpText) {
  appState.game.over = true;
  stopGameTimers();
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-sub").textContent = sub;
  var xpBadge = document.getElementById("result-xp-badge");
  if (xpText) { xpBadge.textContent = xpText; xpBadge.classList.remove("hidden"); }
  else { xpBadge.classList.add("hidden"); }
  document.getElementById("game-result-card").classList.remove("hidden");
  updatePlayerBars();
}

function finishGame(winner, reasonText) {
  var g = appState.game;
  if (g.over) return;
  g.over = true;
  stopGameTimers();

  if (g.mode === "salouhi") {
    var cfg = SALOUHI_LEVELS[g.salouhiLevel] || SALOUHI_LEVELS[1];
    if (winner === g.playerColor) {
      setSalouhiSpeech("win");
      var gainedW = awardXp(cfg.xpWin, "salouhi", "win");
      var xpTxt = gainedW > 0 ? ("+" + gainedW + " XP") : "وصلت للسقف اليومي للبوت (150 XP)";
      showResultBanner("🏆 مبروك! غلبت " + cfg.name, reasonText, xpTxt);
    } else if (winner === "draw") {
      var gainedD = awardXp(cfg.xpDraw, "salouhi", "draw");
      showResultBanner("🤝 تعادل مع " + cfg.name, reasonText, gainedD > 0 ? ("+" + gainedD + " XP") : "");
    } else {
      setSalouhiSpeech("lose");
      awardXp(5, "salouhi", "loss");
      showResultBanner("فاز " + cfg.name + " هالمرة!", reasonText, "+5 XP مشاركة");
    }
    return;
  }

  if (g.mode === "local") {
    var lbl = winner === "draw" ? "🤝 تعادل!" : (winner === "w" ? "🏆 فاز اللاعب الأبيض!" : "🏆 فاز اللاعب الأسود!");
    showResultBanner(lbl, reasonText, "");
    return;
  }

  if (g.mode === "online") {
    var titleOn = winner === "draw" ? "🤝 تعادل بالمباراة الأونلاين"
      : (winner === g.playerColor ? "🏆 فزت بالمباراة الأونلاين!" : "فاز خصمك بهذه الجولة");
    showResultBanner(titleOn, reasonText + " · تم تحديث تقييم ELO والـ XP", "");
  }
}

function undoLastMove() {
  var g = appState.game;
  if (!g.active || g.over || g.aiBusy) return;
  if (g.mode === "online" || g.mode === "puzzle") return;
  if (g.history.length === 0) return;

  if (g.mode === "salouhi" && g.history.length >= 2) {
    g.history.pop();
    var snap = g.history.pop();
    g.state = snap.state;
    g.lastMove = snap.lastMove;
    g.movesText.pop();
    g.movesText.pop();
  } else {
    var snap1 = g.history.pop();
    g.state = snap1.state;
    g.lastMove = snap1.lastMove;
    g.movesText.pop();
  }
  g.selected = null;
  g.legalForSelected = [];
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();
}

function resignGame() {
  var g = appState.game;
  if (!g.active || g.over || g.mode === "puzzle") return;
  var winner = g.mode === "local" ? (g.state.turn === "w" ? "b" : "w") : (g.playerColor === "w" ? "b" : "w");
  if (g.mode === "online" && CHESS_API_URL && g.onlineRoom) {
    fetch(CHESS_API_URL + "/api/room/resign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: g.onlineRoom, playerId: appState.profile.id, color: g.playerColor })
    }).catch(function () {});
  }
  finishGame(winner, "انسحاب");
}

function rematchCurrent() {
  var g = appState.game;
  if (g.mode === "salouhi") startSalouhiGame(g.playerColor);
  else if (g.mode === "local") startLocalGame(600);
  else if (g.mode === "puzzle") startDailyPuzzle();
  else openOnlineModal();
}

/* ================= ONLINE MULTIPLAYER (Cloudflare Worker + D1) ================= */
function openOnlineModal() {
  var note = document.getElementById("online-modal-note");
  if (note) {
    note.textContent = CHESS_API_URL
      ? "أنشئ غرفة جديدة وأرسل الرابط لصديقك عبر واتساب، أو أدخل كود غرفة صديقك للانضمام فوراً."
      : "اللعب أونلاين جاهز بالكود ويحتاج فقط نشر worker.js + D1 على Cloudflare ووضع الرابط في CHESS_API_URL داخل app.js.";
  }
  document.getElementById("online-modal").classList.remove("hidden");
}

function closeOnlineModal() {
  document.getElementById("online-modal").classList.add("hidden");
}

function createOnlineRoom() {
  if (!CHESS_API_URL) {
    showToast("فعّل Cloudflare D1 Worker أولاً لتشغيل الغرف أونلاين");
    return;
  }
  var btn = document.getElementById("btn-create-room");
  if (btn) { btn.disabled = true; btn.textContent = "جاري إنشاء الغرفة..."; }
  fetch(CHESS_API_URL + "/api/room/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      playerId: appState.profile.id,
      name: appState.profile.name || "لاعب أبيض",
      town: appState.profile.town || "صلخد"
    })
  }).then(function (r) { return r.json(); })
    .then(function (res) {
      if (btn) { btn.disabled = false; btn.textContent = "إنشاء غرفة جديدة (أبيض) ♔"; }
      if (!res || !res.ok || !res.roomId) { showToast("تعذّر إنشاء الغرفة"); return; }
      closeOnlineModal();
      enterOnlineRoom(res.roomId, "w", res.room);
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = "إنشاء غرفة جديدة (أبيض) ♔"; }
      showToast("تعذّر الاتصال بالخادم");
    });
}

function joinOnlineRoom(forcedCode) {
  if (!CHESS_API_URL) {
    showToast("فعّل Cloudflare D1 Worker أولاً للانضمام لغرفة أونلاين");
    return;
  }
  var code = String(forcedCode || document.getElementById("inp-join-code").value || "").trim().toUpperCase();
  if (!code || code.length < 4) {
    showToast("أدخل كود الغرفة الصحيح");
    return;
  }
  var btn = document.getElementById("btn-join-room");
  if (btn) { btn.disabled = true; btn.textContent = "جاري الانضمام..."; }
  fetch(CHESS_API_URL + "/api/room/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      roomId: code,
      playerId: appState.profile.id,
      name: appState.profile.name || "لاعب أسود",
      town: appState.profile.town || "صلخد"
    })
  }).then(function (r) { return r.json(); })
    .then(function (res) {
      if (btn) { btn.disabled = false; btn.textContent = "انضمام للغرفة (أسود) ♚"; }
      if (!res || !res.ok || !res.room) {
        showToast((res && res.error) || "الغرفة غير موجودة أو ممتلئة");
        return;
      }
      closeOnlineModal();
      enterOnlineRoom(code, res.color || "b", res.room);
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = "انضمام للغرفة (أسود) ♚"; }
      showToast("تعذّر الاتصال بالخادم");
    });
}

function enterOnlineRoom(roomId, color, room) {
  appState.game.mode = "online";
  appState.game.onlineRoom = roomId;
  appState.game.playerColor = color;
  appState.game.flipped = (color === "b");
  appState.game.state = ChessEngine.createGame(room && room.fen ? room.fen : ChessEngine.START_FEN);
  appState.game.clockEnabled = false;
  appState.game.onlineWhiteName = (room && room.whiteName) || "الأبيض";
  appState.game.onlineBlackName = (room && room.blackName) || "";
  appState.game.onlineMovesCount = (room && room.movesCount) || 0;

  resetGameUI("🌐 مباراة أونلاين");
  document.getElementById("online-room-code").textContent = roomId;
  renderBoard();
  updatePlayerBars();
  renderMovesStrip();

  /* Lightweight 2.5s polling with automatic resume on 3G */
  appState.game.onlinePollTimer = setInterval(pollOnlineRoom, 2500);
}

function pollOnlineRoom() {
  var g = appState.game;
  if (!g.active || g.mode !== "online" || !g.onlineRoom || !CHESS_API_URL) return;
  fetch(CHESS_API_URL + "/api/room/state?roomId=" + encodeURIComponent(g.onlineRoom))
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (res) {
      if (!res || !res.ok || !res.room) return;
      var rm = res.room;
      g.onlineWhiteName = rm.whiteName || g.onlineWhiteName;
      g.onlineBlackName = rm.blackName || "";
      if (Number(rm.movesCount || 0) > g.onlineMovesCount && rm.fen) {
        g.onlineMovesCount = Number(rm.movesCount || 0);
        g.state = ChessEngine.fromFEN(rm.fen);
        if (rm.lastMove && rm.lastMove.length >= 4) {
          var f = ChessEngine.sqToCoords(rm.lastMove.slice(0, 2));
          var t = ChessEngine.sqToCoords(rm.lastMove.slice(2, 4));
          if (f && t) g.lastMove = { fr: f.r, fc: f.c, tr: t.r, tc: t.c };
        }
        playMoveSound(null, ChessEngine.isInCheck(g.state, g.state.turn));
        renderBoard();
      }
      updatePlayerBars();
      if (rm.status === "finished" && !g.over) {
        finishGame(rm.winner || "draw", rm.reason || "انتهت المباراة");
      }
    }).catch(function () {});
}

function sendOnlineMove(mv, stNow) {
  var g = appState.game;
  var fen = ChessEngine.toFEN(g.state);
  var uci = ChessEngine.moveToUci(mv);
  g.onlineMovesCount += 1;
  fetch(CHESS_API_URL + "/api/room/move", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      roomId: g.onlineRoom,
      playerId: appState.profile.id,
      fen: fen,
      uci: uci,
      over: stNow.over,
      winner: stNow.winner || "",
      reason: stNow.over ? reasonToArabic(stNow.reason) : ""
    })
  }).then(function (r) { return r.json(); })
    .then(function (res) {
      if (stNow.over) finishGame(stNow.winner, reasonToArabic(stNow.reason));
      if (res && res.elo) {
        appState.profile.elo = Number(res.elo);
        persistProfile();
        updateProfileUI();
      }
    }).catch(function () {
      showToast("جاري إعادة محاولة إرسال النقلة على 3G...");
    });
}

function shareRoomWhatsApp() {
  var code = appState.game.onlineRoom;
  if (!code) return;
  var link = window.location.origin + window.location.pathname + "?room=" + encodeURIComponent(code);
  var msg = "♟️ بتتحّداني دور شطرنج أونلاين على تطبيق «شطرنج» من MOJ Tech؟\nكود الغرفة: " + code + "\nادخل مباشرة من هنا:\n" + link;
  window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
}

function copyRoomCode() {
  var code = appState.game.onlineRoom;
  if (!code) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(function () { showToast("تم نسخ كود الغرفة: " + code); }).catch(function () {});
  } else {
    showToast("كود الغرفة: " + code);
  }
}

/* ================= LEADERBOARD ================= */
function setLeaderboardSort(sortBy) {
  appState.lb.sort = sortBy;
  document.getElementById("sort-xp-btn").classList.toggle("active", sortBy === "xp");
  document.getElementById("sort-elo-btn").classList.toggle("active", sortBy === "elo");
  renderLeaderboardList();
}

function setLeaderboardTown(town, btn) {
  appState.lb.town = town;
  var chips = document.querySelectorAll("#town-filters .chip");
  for (var i = 0; i < chips.length; i++) chips[i].classList.remove("active");
  if (btn) btn.classList.add("active");
  renderLeaderboardList();
}

function loadLeaderboard(manual) {
  var sub = document.getElementById("lb-status-sub");
  if (!CHESS_API_URL) {
    if (sub) sub.textContent = "عرض الترتيب المحلي — اربط Cloudflare D1 لتفعيل لوحة المتصدرين الجماعية";
    appState.lb.items = [
      {
        id: appState.profile.id,
        name: appState.profile.name || "أنت (احفظ اسمك من حسابي)",
        town: appState.profile.town || "صلخد",
        xp: appState.profile.xp || 0,
        elo: appState.profile.elo || 1200,
        wins: appState.profile.wins || 0
      }
    ];
    renderLeaderboardList();
    return;
  }
  if (sub) sub.textContent = "جاري تحديث الترتيب المباشر...";
  fetch(CHESS_API_URL + "/api/leaderboard?sort=" + encodeURIComponent(appState.lb.sort))
    .then(function (r) { return r.json(); })
    .then(function (res) {
      if (res && res.ok && Array.isArray(res.players)) {
        appState.lb.items = res.players;
        if (sub) sub.textContent = "متصل مباشرةً بـ MOJ Tech · " + res.players.length + " لاعب مسجّل";
        renderLeaderboardList();
        if (manual) showToast("تم تحديث لوحة المتصدرين ✓");
      }
    }).catch(function () {
      if (sub) sub.textContent = "تعذّر جلب الترتيب المباشر — يعرض بياناتك المحلية";
      renderLeaderboardList();
    });
}

function renderLeaderboardList() {
  var box = document.getElementById("lb-list");
  if (!box) return;
  var list = appState.lb.items.slice();
  if (appState.lb.town !== "all") {
    list = list.filter(function (p) { return p.town === appState.lb.town; });
  }
  var sortKey = appState.lb.sort === "elo" ? "elo" : "xp";
  list.sort(function (a, b) { return Number(b[sortKey] || 0) - Number(a[sortKey] || 0); });

  if (list.length === 0) {
    box.innerHTML = '<div class="card"><p class="card-sub" style="text-align:center">لا يوجد لاعبون مسجّلون في هذه البلدة بعد — كن أول المتصدرين!</p></div>';
    return;
  }
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    var rk = getRankInfo(Number(p.xp || 0)).current;
    var isMe = p.id === appState.profile.id;
    var posLabel = i === 0 ? "🥇" : (i === 1 ? "🥈" : (i === 2 ? "🥉" : String(i + 1)));
    html += '<div class="lb-row' + (i === 0 ? " top1" : "") + (isMe ? " me" : "") + '">'
      + '<div class="lb-pos">' + posLabel + "</div>"
      + '<div class="lb-info">'
      + '<div class="lb-name">' + escHtml(p.name) + (isMe ? " (أنت)" : "") + "</div>"
      + '<div class="lb-meta">' + rk.icon + " " + rk.name + " · " + escHtml(p.town || "صلخد") + " · فوز: " + Number(p.wins || 0) + "</div>"
      + "</div>"
      + '<div class="lb-score"><strong>' + Number(p.xp || 0) + " XP</strong><span>ELO " + Number(p.elo || 1200) + "</span></div>"
      + "</div>";
  }
  box.innerHTML = html;
}

/* ================= TOURNAMENTS & STANDALONE CLOCK ================= */
function loadTournamentInfo() {
  var btn = document.getElementById("btn-tourn-reg");
  var note = document.getElementById("tourn-note");
  if (appState.profile.tournRegistered && btn) {
    btn.textContent = "✓ تم تسجيلك المسبق في بطولة صلخد";
  }
  if (!CHESS_API_URL) {
    if (note) note.textContent = "عند التسجيل الآن يُحفظ طلبك محلياً ويمكنك تأكيده عبر واتساب إدارة MOJ Tech.";
    return;
  }
  fetch(CHESS_API_URL + "/api/tournament/list")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (res) {
      if (res && res.ok) {
        var cnt = document.getElementById("tourn-count");
        if (cnt) cnt.textContent = String(res.count || 0);
      }
    }).catch(function () {});
}

function registerTournament() {
  var name = appState.profile.name;
  if (!name) {
    showToast("احفظ اسمك أولاً من تبويب «حسابي» قبل التسجيل");
    switchTab("profile");
    return;
  }
  var phone = (document.getElementById("inp-tourn-phone").value || "").trim().slice(0, 20);
  if (!CHESS_API_URL) {
    appState.profile.tournRegistered = true;
    persistProfile();
    loadTournamentInfo();
    var msg = "🏆 مرحباً إدارة MOJ Tech، أرغب بالتسجيل المسبق في بطولة صلخد الحضورية للشطرنج.\nالاسم: " + name + "\nالبلدة: " + (appState.profile.town || "صلخد") + (phone ? ("\nالهاتف: " + phone) : "");
    window.open("https://wa.me/963943805966?text=" + encodeURIComponent(msg), "_blank", "noopener");
    showToast("تم فتح رسالة التسجيل عبر واتساب ✓");
    return;
  }
  var btn = document.getElementById("btn-tourn-reg");
  if (btn) { btn.disabled = true; btn.textContent = "جاري التسجيل..."; }
  fetch(CHESS_API_URL + "/api/tournament/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      playerId: appState.profile.id,
      name: name,
      town: appState.profile.town || "صلخد",
      phone: phone,
      elo: appState.profile.elo || 1200,
      xp: appState.profile.xp || 0
    })
  }).then(function (r) { return r.json(); })
    .then(function (res) {
      if (btn) btn.disabled = false;
      if (res && res.ok) {
        appState.profile.tournRegistered = true;
        persistProfile();
        if (btn) btn.textContent = "✓ تم تسجيلك المسبق في بطولة صلخد";
        var cnt = document.getElementById("tourn-count");
        if (cnt && typeof res.count === "number") cnt.textContent = String(res.count);
        showToast("🏆 تم تسجيلك المسبق في بطولة صلخد بنجاح!");
      } else {
        if (btn) btn.textContent = "سجّلني مسبقاً في بطولة صلخد 🏆";
        showToast((res && res.error) || "تعذّر التسجيل حالياً");
      }
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = "سجّلني مسبقاً في بطولة صلخد 🏆"; }
      showToast("تعذّر الاتصال بالخادم");
    });
}

/* Fullscreen Standalone Tournament Clock */
function openStandaloneClock(baseSec, incSec) {
  var sc = appState.sClock;
  sc.baseSec = baseSec || 600;
  sc.incSec = typeof incSec === "number" ? incSec : 5;
  resetStandaloneClock();
  document.getElementById("clock-overlay").classList.remove("hidden");
}

function closeStandaloneClock() {
  if (appState.sClock.timer) { clearInterval(appState.sClock.timer); appState.sClock.timer = null; }
  document.getElementById("clock-overlay").classList.add("hidden");
}

function resetStandaloneClock() {
  var sc = appState.sClock;
  if (sc.timer) { clearInterval(sc.timer); sc.timer = null; }
  sc.wSec = sc.baseSec;
  sc.bSec = sc.baseSec;
  sc.wMoves = 0;
  sc.bMoves = 0;
  sc.turn = null;
  sc.paused = false;
  sc.flagged = false;
  renderStandaloneClock();
}

function renderStandaloneClock() {
  var sc = appState.sClock;
  document.getElementById("clk-top-digits").textContent = fmtClock(sc.bSec);
  document.getElementById("clk-bot-digits").textContent = fmtClock(sc.wSec);
  document.getElementById("clk-top-moves").textContent = sc.bMoves + " نقلة" + (sc.incSec ? (" · +" + sc.incSec + "ث") : "");
  document.getElementById("clk-bot-moves").textContent = sc.wMoves + " نقلة" + (sc.incSec ? (" · +" + sc.incSec + "ث") : "");

  var topPad = document.getElementById("clk-top");
  var botPad = document.getElementById("clk-bot");
  topPad.classList.toggle("running", !sc.paused && !sc.flagged && sc.turn === "b");
  botPad.classList.toggle("running", !sc.paused && !sc.flagged && sc.turn === "w");
  topPad.classList.toggle("flagged", sc.bSec <= 0);
  botPad.classList.toggle("flagged", sc.wSec <= 0);

  var pBtn = document.getElementById("clk-pause-btn");
  if (pBtn) pBtn.textContent = sc.paused ? "استئناف ▶" : "إيقاف مؤقت ⏸";
}

function tapStandaloneClock(side) {
  var sc = appState.sClock;
  if (sc.flagged || sc.paused) return;
  if (sc.turn !== null && sc.turn !== side) return;
  playTone(side === "w" ? 420 : 340, 0.05, "triangle");
  if (sc.turn === "w") { sc.wSec += sc.incSec; sc.wMoves += 1; sc.turn = "b"; }
  else if (sc.turn === "b") { sc.bSec += sc.incSec; sc.bMoves += 1; sc.turn = "w"; }
  else { sc.turn = (side === "w" ? "b" : "w"); }

  if (!sc.timer) {
    sc.timer = setInterval(function () {
      if (sc.paused || sc.flagged || !sc.turn) return;
      if (sc.turn === "w") {
        sc.wSec = Math.max(0, sc.wSec - 1);
        if (sc.wSec === 0) { sc.flagged = true; playTone(200, 0.4, "sawtooth"); }
      } else {
        sc.bSec = Math.max(0, sc.bSec - 1);
        if (sc.bSec === 0) { sc.flagged = true; playTone(200, 0.4, "sawtooth"); }
      }
      renderStandaloneClock();
    }, 1000);
  }
  renderStandaloneClock();
}

function toggleStandalonePause() {
  var sc = appState.sClock;
  if (!sc.turn || sc.flagged) return;
  sc.paused = !sc.paused;
  renderStandaloneClock();
}

/* Init */
function initChessApp() {
  loadSavedData();
  updateProfileUI();

  var btnSound = document.getElementById("btn-sound");
  if (btnSound) btnSound.textContent = appState.settings.sound ? "🔊" : "🔇";

  /* Restore active theme & Salouhi level chips */
  var thBtns = document.querySelectorAll(".theme-chip");
  for (var i = 0; i < thBtns.length; i++) {
    thBtns[i].classList.toggle("active", thBtns[i].getAttribute("data-theme") === appState.settings.theme);
  }
  var lvBtns = document.querySelectorAll("[data-sal-lvl]");
  for (var j = 0; j < lvBtns.length; j++) {
    lvBtns[j].classList.toggle("active", Number(lvBtns[j].getAttribute("data-sal-lvl")) === Number(appState.settings.salouhiLevel));
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(function () {});
    });
  }

  /* Auto-join room if opened via ?room=XXXX WhatsApp link */
  try {
    var params = new URLSearchParams(window.location.search || "");
    var roomCode = params.get("room");
    if (roomCode) {
      var inp = document.getElementById("inp-join-code");
      if (inp) inp.value = roomCode.toUpperCase();
      openOnlineModal();
    }
  } catch (e) {}
}

initChessApp();
