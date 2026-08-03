/* =========================================================================
   CARTOUCHE — daily historical-map guessing game
   One puzzle per day, chosen deterministically from CARTOUCHE_PUZZLES.
   Pure client-side: no build step, no backend. Progress + stats live in
   localStorage. Works from file:// or any static host (GitHub Pages).
   ========================================================================= */
(function () {
  "use strict";

  const PUZZLES   = window.CARTOUCHE_PUZZLES;
  const COUNTRIES = window.CARTOUCHE_COUNTRIES;

  // Zoom schedule: background-size % per stage (index 0 = tightest crop).
  const STAGES = [550, 420, 320, 230, 165, 120, 100];
  const MAX_GUESSES = 6;

  // Day 1 of Cartouche. Puzzle for a given day = PUZZLES[dayIndex % PUZZLES.length].
  const EPOCH = new Date(2026, 6, 21); // 2026-07-21, local midnight (month is 0-based)

  const K_PLAY     = "cartouche:play:";      // + dateKey  -> daily play state
  const K_PRACTICE = "cartouche:practice:";  // + puzzleId -> archive/practice state
  const K_STATS    = "cartouche:stats";
  const K_HARD     = "cartouche:hard";       // "1" = hard mode (no compass arrow)
  const K_THEME    = "cartouche:theme";      // "dark" | "light" (absent = follow system)
  const SITE_URL   = location.origin && location.origin !== "null"
    ? location.origin + location.pathname
    : "https://sergitorrent.github.io/Cartouche/";

  /* ---------------------------- date / day helpers ---------------------------- */
  function dayIndexOf(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return Math.round((d - EPOCH) / 86400000);
  }
  function dateOfDayIndex(idx) {
    const d = new Date(EPOCH); d.setDate(d.getDate() + idx); return d;
  }
  function dateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }
  function longDate(date) {
    // Always English, regardless of the browser's language ("21 July 2026").
    return date.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  }
  function puzzleForDay(idx) {
    const n = PUZZLES.length;
    return PUZZLES[((idx % n) + n) % n];
  }

  /* ---------------------------- image / source URLs ----------------------------
     A puzzle is EITHER a Wikimedia Commons file (`file`) or a direct-URL map
     from another repository (`image` + `source`, e.g. the Library of Congress
     IIIF service). `credit` names the holding institution for attribution. */
  function encFile(file) { return encodeURIComponent(file.replace(/ /g, "_")); }
  function imageURL(p, width) {
    if (p.image) return p.image;                 // pre-built URL (already sized)
    // The tightest crop renders the image ~5.5× the viewport width, so fetch a
    // large thumbnail (up to the source's native size) to stay sharp at max
    // zoom. Wikimedia just returns the native size if it's smaller.
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encFile(p.file)}?width=${width || 2560}`;
  }
  function sourceURL(p) {
    if (p.source) return p.source;
    return `https://commons.wikimedia.org/wiki/File:${encFile(p.file)}`;
  }
  function creditOf(p) {
    return p.credit || (p.image ? "its source" : "Wikimedia Commons");
  }

  /* ---------------------------- geo helpers ---------------------------- */
  const R = 6371, MAX_KM = 20015;
  const toRad = d => d * Math.PI / 180;
  function haversineKm(a1, o1, a2, o2) {
    const dLat = toRad(a2 - a1), dLng = toRad(o2 - o1);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a1)) * Math.cos(toRad(a2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  function bearing(a1, o1, a2, o2) {
    const y = Math.sin(toRad(o2 - o1)) * Math.cos(toRad(a2));
    const x = Math.cos(toRad(a1)) * Math.sin(toRad(a2)) - Math.sin(toRad(a1)) * Math.cos(toRad(a2)) * Math.cos(toRad(o2 - o1));
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  const ARROWS = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];
  const ARROWS_EMOJI = ["⬆️", "↗️", "➡️", "↘️", "⬇️", "↙️", "⬅️", "↖️"];
  const arrowIdx = deg => Math.round(deg / 45) % 8;
  // Continuous 0..5 proximity from distance, via piecewise-linear anchors.
  // Keeps the sharp near/far feel of the old thresholds but returns a fraction,
  // so the bar can show a partial box (à la Worldle) for finer distance detail.
  const PROX_ANCHORS = [[0,5],[500,4.5],[1200,4],[2500,3],[5000,2],[8500,1],[13000,0]];
  function proximity(dist) {
    const a = PROX_ANCHORS;
    if (dist <= a[0][0]) return 5;
    for (let i = 1; i < a.length; i++) {
      if (dist <= a[i][0]) {
        const [d0, u0] = a[i - 1], [d1, u1] = a[i];
        return u0 + (u1 - u0) * (dist - d0) / (d1 - d0);
      }
    }
    return 0;
  }
  // 5-cell bar: full green cells, then one amber cell partially filled to the
  // fraction, then empties — so the last box conveys the sub-unit distance.
  function proxBarHTML(dist) {
    const p = proximity(dist);
    const full = Math.floor(p + 1e-9);
    const frac = p - full;
    let cells = "";
    for (let i = 0; i < 5; i++) {
      if (i < full) cells += '<span class="cell full"></span>';
      else if (i === full && frac > 0.05) cells += `<span class="cell part" style="--fill:${Math.round(frac * 100)}%"></span>`;
      else cells += '<span class="cell"></span>';
    }
    return `<span class="bar" aria-hidden="true">${cells}</span>`;
  }

  function findCountry(query) {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return COUNTRIES.find(c => c.name.toLowerCase() === q || c.aliases.some(a => a === q)) || null;
  }
  function isCorrect(puzzle, country) {
    return puzzle.accept.includes(country.name.toLowerCase()) ||
           puzzle.accept.some(a => country.aliases.includes(a));
  }

  /* ---------------------------- storage ---------------------------- */
  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
  }
  function defaultStats() {
    return { played: 0, wins: 0, curStreak: 0, maxStreak: 0, lastDay: null, dist: { 1:0,2:0,3:0,4:0,5:0,6:0, X:0 } };
  }
  const hardSetting = () => { try { return localStorage.getItem(K_HARD) === "1"; } catch { return false; } };
  const setHardSetting = on => { try { localStorage.setItem(K_HARD, on ? "1" : "0"); } catch {} };

  /* ---------------------------- theme ---------------------------- */
  function applyTheme(mode) {
    // mode: "dark" | "light" | null (follow system)
    if (mode) document.documentElement.setAttribute("data-theme", mode);
    else document.documentElement.removeAttribute("data-theme");
  }
  function storedTheme() { try { return localStorage.getItem(K_THEME); } catch { return null; } }
  function currentDark() {
    const t = storedTheme();
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function toggleTheme() {
    const nextDark = !currentDark();
    try { localStorage.setItem(K_THEME, nextDark ? "dark" : "light"); } catch {}
    applyTheme(nextDark ? "dark" : "light");
    syncThemeBtn();
  }
  function syncThemeBtn() {
    const b = document.getElementById("themeBtn");
    if (b) { const d = currentDark(); b.textContent = d ? "☀" : "☾"; b.title = d ? "Light mode" : "Dark mode"; }
  }

  /* ---------------------------- state ---------------------------- */
  const todayIndex = dayIndexOf(new Date());
  let state = null;

  function playKeyFor(st) {
    return st.mode === "daily" ? K_PLAY + st.dateKey : K_PRACTICE + st.puzzle.id;
  }

  function newState(dayIdx, mode) {
    const date = dateOfDayIndex(dayIdx);
    const puzzle = puzzleForDay(dayIdx);
    const st = {
      mode,                     // "daily" | "practice"
      dayIndex: dayIdx,
      dateKey: dateKey(date),
      date,
      puzzle,
      stage: 0,
      guesses: [],
      done: false,
      won: false,
      counted: false,
      hard: hardSetting()        // frozen at first guess; may change before then
    };
    const saved = read(playKeyFor(st), null);
    // Restore in-progress and finished DAILY plays (a finished daily stays
    // locked until the next day). For PRACTICE, only resume an *in-progress*
    // game — a finished practice map should start fresh so it stays replayable.
    const restore = saved && saved.puzzleId === puzzle.id &&
      !(st.mode === "practice" && saved.done);
    if (restore) {
      st.stage = saved.stage;
      st.guesses = saved.guesses || [];
      st.done = !!saved.done;
      st.won = !!saved.won;
      st.counted = !!saved.counted;
      if (typeof saved.hard === "boolean") st.hard = saved.hard;
    }
    return st;
  }

  function persist() {
    write(playKeyFor(state), {
      puzzleId: state.puzzle.id,
      stage: state.stage,
      guesses: state.guesses,
      done: state.done,
      won: state.won,
      counted: state.counted,
      hard: state.hard
    });
  }

  /* ---------------------------- DOM refs ---------------------------- */
  const $ = id => document.getElementById(id);
  const el = {
    viewport: $("viewport"), crop: $("mapCrop"),
    guessCount: $("guessCount"), seals: $("seals"),
    input: $("guessInput"), btn: $("guessBtn"), suggest: $("suggestions"),
    msg: $("msg"), log: $("log"),
    reveal: $("reveal"), revealTitle: $("revealTitle"), revealMeta: $("revealMeta"),
    revealFact: $("revealFact"), revealSource: $("revealSource"), streakLine: $("streakLine"),
    resultActions: $("resultActions"), shareBtn: $("shareBtn"), countdown: $("countdown"),
    againBtn: $("againBtn"), practiceBtn: $("practiceBtn"), todayBtn: $("todayBtn"),
    dayNum: $("dayNum"), dayDate: $("dayDate"), dayMode: $("dayMode"),
    toast: $("toast")
  };

  /* ---------------------------- rendering ---------------------------- */
  let cropToken = 0;
  function renderCrop() {
    const p = state.puzzle;
    const url = imageURL(p);
    const token = ++cropToken;
    el.viewport.classList.add("loading");
    const pre = new Image();
    pre.onload = () => {
      if (token !== cropToken) return; // a newer puzzle started loading
      el.viewport.classList.remove("loading");
    };
    pre.onerror = () => { if (token === cropToken) el.viewport.classList.remove("loading"); };
    pre.src = url;
    el.crop.style.backgroundImage = `url("${url}")`;
    el.crop.style.backgroundSize = `${STAGES[state.stage]}% auto`;
    el.crop.style.backgroundPosition = `${p.focus.x}% ${p.focus.y}%`;
  }
  function renderSeals() {
    el.seals.innerHTML = "";
    for (let i = 0; i < MAX_GUESSES; i++) {
      const d = document.createElement("span");
      d.className = "seal-dot";
      if (state.won && i === state.guesses.length - 1) d.classList.add("won");
      else if (i < state.guesses.length) d.classList.add("used");
      el.seals.appendChild(d);
    }
  }
  function renderGuessCount() {
    el.guessCount.textContent = state.done
      ? (state.won ? "Solved" : "Out of guesses")
      : `Guess ${state.guesses.length + 1} of ${MAX_GUESSES}`;
  }
  function renderDayStrip() {
    const practice = state.mode === "practice";
    el.dayNum.textContent = `Cartouche #${state.dayIndex + 1}`;
    // The date only means something for the daily; practice maps are out of order.
    el.dayDate.textContent = practice ? "" : longDate(state.date);
    el.dayDate.hidden = practice;
    el.dayMode.hidden = !practice;
    // main-screen controls: offer "Today" only while in practice
    if (el.todayBtn) el.todayBtn.hidden = !practice;
    if (el.practiceBtn) el.practiceBtn.textContent = practice ? "Another random map" : "Practice a random map";
  }
  function renderLog() {
    el.log.innerHTML = "";
    state.guesses.forEach(g => appendLog(g, false));
  }
  function appendLog(g, animate) {
    const li = document.createElement("li");
    if (g.correct) li.className = "correct";
    else li.className = g.dist < 2000 ? "close" : g.dist > 7000 ? "far" : "";
    if (!animate) li.style.animation = "none";
    if (g.correct) {
      li.innerHTML = `<span class="name">${g.name} — that's it 🎯</span>`;
    } else {
      const dir = state.hard ? "" : `<span class="dir">${ARROWS[arrowIdx(g.dir)]}</span>`;
      li.innerHTML = `
        <span class="name">${g.name}</span>
        ${proxBarHTML(g.dist)}
        <span class="dist">${Math.round(g.dist).toLocaleString("en-US")} km</span>
        ${dir}`;
    }
    el.log.prepend(li);
  }

  function render() {
    renderDayStrip();
    renderCrop();
    renderSeals();
    renderGuessCount();
    renderLog();
    el.msg.textContent = "";
    el.reveal.hidden = true;
    el.input.value = "";
    hideSuggestions();
    if (state.done) {
      finishUI(false);
    } else {
      el.input.disabled = false;
      el.btn.disabled = false;
      el.input.focus({ preventScroll: true });
    }
  }

  /* ---------------------------- guessing ---------------------------- */
  function submitGuess() {
    if (state.done) return;
    const raw = el.input.value;
    const country = findCountry(raw);
    if (!country) {
      el.msg.textContent = `I don't recognize "${raw.trim()}" — try a country name.`;
      return;
    }
    if (state.guesses.some(g => g.name === country.name)) {
      el.msg.textContent = `You already guessed ${country.name}. Try somewhere else.`;
      el.input.value = "";
      hideSuggestions();
      return;
    }
    el.msg.textContent = "";
    if (state.guesses.length === 0) state.hard = hardSetting(); // freeze mode now
    const p = state.puzzle;
    const correct = isCorrect(p, country);
    const dist = haversineKm(country.lat, country.lng, p.target.lat, p.target.lng);
    const dir = bearing(country.lat, country.lng, p.target.lat, p.target.lng);
    const g = { name: country.name, dist, dir, correct };
    state.guesses.push(g);
    appendLog(g, true);
    el.input.value = "";
    hideSuggestions();

    if (correct) {
      state.done = true; state.won = true;
      finishUI(true); persist(); return;
    }
    state.stage = Math.min(state.stage + 1, STAGES.length - 1);
    renderCrop(); renderSeals(); renderGuessCount();
    if (state.guesses.length >= MAX_GUESSES) {
      state.done = true; state.won = false;
      finishUI(true);
    }
    persist();
  }

  function finishUI(justFinished) {
    el.input.disabled = true;
    el.btn.disabled = true;
    state.stage = STAGES.length - 1;
    renderSeals(); renderGuessCount(); renderCrop();

    const p = state.puzzle;
    el.revealTitle.textContent = (state.won ? "Solved — " : "Revealed — ") + p.title;
    el.revealMeta.textContent = `${p.maker} · ${p.year}`;
    el.revealFact.textContent = p.fact;
    el.revealSource.href = sourceURL(p);
    el.revealSource.textContent = `View the full map on ${creditOf(p)} →`;
    el.reveal.hidden = false;

    el.msg.textContent = state.won
      ? `Found it in ${state.guesses.length} guess${state.guesses.length === 1 ? "" : "es"}.`
      : `Out of guesses — the answer was ${p.answerDisplay}.`;

    if (state.mode === "daily" && justFinished && !state.counted) {
      recordStats();
      state.counted = true;
    }
    // Show the running win streak on a solved daily (Worldle-style).
    if (el.streakLine) {
      const s = read(K_STATS, defaultStats());
      if (state.mode === "daily" && state.won && s.curStreak > 0) {
        el.streakLine.textContent = `🔥 Win streak: ${s.curStreak} day${s.curStreak === 1 ? "" : "s"}`;
        el.streakLine.hidden = false;
      } else {
        el.streakLine.hidden = true;
      }
    }
    // Daily is time-gated (countdown to the next map); practice is unlimited
    // (offer another map right away).
    if (state.mode === "daily") {
      el.againBtn.hidden = true;
      startCountdown();
    } else {
      clearInterval(countdownTimer);
      el.countdown.textContent = "";
      el.againBtn.hidden = false;
    }
  }

  /* ---------------------------- stats ---------------------------- */
  function recordStats() {
    const s = read(K_STATS, defaultStats());
    s.played += 1;
    if (state.won) {
      s.wins += 1;
      s.dist[state.guesses.length] = (s.dist[state.guesses.length] || 0) + 1;
      s.curStreak = (s.lastDay === state.dayIndex - 1) ? s.curStreak + 1 : 1;
    } else {
      s.dist.X = (s.dist.X || 0) + 1;
      s.curStreak = 0;
    }
    s.maxStreak = Math.max(s.maxStreak, s.curStreak);
    s.lastDay = state.dayIndex;
    write(K_STATS, s);
  }

  /* ---------------------------- countdown ---------------------------- */
  let countdownTimer = null;
  function startCountdown() {
    if (state.mode !== "daily") { el.countdown.textContent = ""; return; }
    clearInterval(countdownTimer);
    const tick = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      let s = Math.max(0, Math.floor((next - now) / 1000));
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      el.countdown.innerHTML = `Next map in <b>${h}:${m}:${ss}</b>`;
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* ---------------------------- share ---------------------------- */
  function buildShare() {
    const score = state.won ? state.guesses.length : "X";
    const flags = [state.mode === "practice" ? "Practice" : null, state.hard ? "🔒 Hard" : null]
      .filter(Boolean).join(" · ");
    const head = `Cartouche #${state.dayIndex + 1}  ${score}/${MAX_GUESSES}` + (flags ? `  ${flags}` : "");
    const rows = state.guesses.map(g => {
      if (g.correct) return "🟩🟩🟩🟩🟩🎯";
      // full green boxes, one 🟨 for a meaningful partial, then empties
      const p = proximity(g.dist);
      const full = Math.floor(p + 1e-9);
      const half = (p - full >= 0.25 && full < 5) ? 1 : 0;
      const bar = "🟩".repeat(full) + "🟨".repeat(half) + "⬜".repeat(Math.max(0, 5 - full - half));
      return state.hard ? bar : bar + ARROWS_EMOJI[arrowIdx(g.dir)]; // no arrow in hard mode
    });
    const lines = [head, ...rows];
    // Win-streak brag line (daily wins only — practice/losses don't count).
    if (state.mode === "daily" && state.won) {
      const s = read(K_STATS, defaultStats());
      if (s.curStreak > 0) lines.push(`🔥 Win streak: ${s.curStreak}`);
    }
    lines.push(SITE_URL);
    return lines.join("\n");
  }
  async function share() {
    const text = buildShare();
    try {
      if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
        await navigator.share({ text });
        return;
      }
    } catch { /* fall through to clipboard */ }
    try {
      await navigator.clipboard.writeText(text);
      toast("Result copied to clipboard");
    } catch {
      toast("Copy failed — long-press to copy", text);
    }
  }
  let toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2200);
  }

  /* ---------------------------- autocomplete ---------------------------- */
  let hiIndex = -1;
  function hideSuggestions() { el.suggest.hidden = true; el.suggest.innerHTML = ""; hiIndex = -1; }
  el.input.addEventListener("input", () => {
    const q = el.input.value.trim().toLowerCase();
    if (!q) { hideSuggestions(); return; }
    // Rank so prefix matches come first: name starts-with (0), alias starts-with
    // (1), name contains (2), alias contains (3). Alphabetical within each tier.
    // So "el" surfaces "El Salvador" before "Belarus", "Iceland", etc.
    const scored = [];
    for (const c of COUNTRIES) {
      const name = c.name.toLowerCase();
      let rank = 99;
      if (name.startsWith(q)) rank = 0;
      else if (c.aliases.some(a => a.startsWith(q))) rank = 1;
      else if (name.includes(q)) rank = 2;
      else if (c.aliases.some(a => a.includes(q))) rank = 3;
      if (rank < 99) scored.push({ c, rank });
    }
    scored.sort((a, b) => a.rank - b.rank || a.c.name.localeCompare(b.c.name));
    const matches = scored.slice(0, 7).map(s => s.c);
    if (!matches.length) { hideSuggestions(); return; }
    el.suggest.innerHTML = "";
    matches.forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c.name;
      b.addEventListener("click", () => { el.input.value = c.name; hideSuggestions(); submitGuess(); });
      el.suggest.appendChild(b);
    });
    el.suggest.hidden = false;
    hiIndex = -1;
  });
  el.input.addEventListener("keydown", e => {
    const items = [...el.suggest.querySelectorAll("button")];
    if (e.key === "ArrowDown" && items.length) {
      e.preventDefault(); hiIndex = Math.min(hiIndex + 1, items.length - 1);
      items.forEach((it, i) => it.classList.toggle("hi", i === hiIndex));
      items[hiIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp" && items.length) {
      e.preventDefault(); hiIndex = Math.max(hiIndex - 1, 0);
      items.forEach((it, i) => it.classList.toggle("hi", i === hiIndex));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (hiIndex >= 0 && items[hiIndex]) items[hiIndex].click();
      else { hideSuggestions(); submitGuess(); }
    } else if (e.key === "Escape") {
      hideSuggestions();
    }
  });
  document.addEventListener("click", e => { if (!e.target.closest(".input-wrap")) hideSuggestions(); });
  el.btn.addEventListener("click", submitGuess);
  el.shareBtn.addEventListener("click", share);

  /* ---------------------------- settings ---------------------------- */
  const themeBtn = $("themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  // follow system changes only while the user hasn't picked a theme
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (!storedTheme()) { applyTheme(null); syncThemeBtn(); }
    });
  }
  const hardToggle = $("hardToggle");
  if (hardToggle) {
    hardToggle.checked = hardSetting();
    hardToggle.addEventListener("change", () => {
      setHardSetting(hardToggle.checked);
      // apply immediately if this puzzle hasn't been started yet; otherwise the
      // mode is locked for it, so tell the player the change lands next time.
      if (state && state.guesses.length === 0 && !state.done) {
        state.hard = hardToggle.checked;
        renderLog();
      } else if (state && state.hard !== hardToggle.checked) {
        toast(hardToggle.checked ? "Hard mode on — applies to your next map" : "Hard mode off — applies to your next map");
      }
    });
  }

  /* ---------------------------- modals ---------------------------- */
  function openModal(id) { $(id).hidden = false; }
  function closeModal(id) { $(id).hidden = true; }
  document.querySelectorAll("[data-open]").forEach(b =>
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-open");
      if (id === "statsModal") renderStatsModal();
      if (id === "archiveModal") renderArchive();
      openModal(id);
    }));
  document.querySelectorAll("[data-close]").forEach(b =>
    b.addEventListener("click", () => closeModal(b.getAttribute("data-close"))));
  document.querySelectorAll(".modal-backdrop").forEach(bd =>
    bd.addEventListener("click", e => { if (e.target === bd) bd.hidden = true; }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal-backdrop").forEach(bd => bd.hidden = true);
  });

  function renderStatsModal() {
    const s = read(K_STATS, defaultStats());
    const winPct = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    $("statPlayed").textContent = s.played;
    $("statWin").textContent = winPct;
    $("statCur").textContent = s.curStreak;
    $("statMax").textContent = s.maxStreak;
    const maxCount = Math.max(1, ...[1,2,3,4,5,6].map(k => s.dist[k] || 0), s.dist.X || 0);
    const rows = [1,2,3,4,5,6].map(k => distRow(k, s.dist[k] || 0, maxCount, false))
      .concat(distRow("✗", s.dist.X || 0, maxCount, true));
    $("distRows").innerHTML = rows.join("");
  }
  function distRow(label, count, max, isFail) {
    const w = 100 * count / max;
    return `<div class="dist-row"><span class="k">${label}</span>
      <span class="bar ${count === 0 ? "zero" : (isFail ? "" : "hit")}" style="width:${Math.max(8, w)}%">${count}</span></div>`;
  }

  function renderArchive() {
    const list = $("archiveList");
    list.innerHTML = "";
    for (let i = todayIndex; i >= 0; i--) {
      const date = dateOfDayIndex(i);
      const pz = puzzleForDay(i);
      const isToday = i === todayIndex;
      const saved = read(isToday ? K_PLAY + dateKey(date) : K_PRACTICE + pz.id, null);
      const solved = saved && saved.puzzleId === pz.id && saved.done;
      const b = document.createElement("button");
      b.className = "archive-item";
      const status = isToday
        ? '<span class="ad">Today</span>'
        : (solved
            ? `<span class="ad">${saved.won ? '<span class="tick">✓ solved</span>' : '<span class="cross">✗ revealed</span>'}</span>`
            : '<span class="ad">practice</span>');
      b.innerHTML = `<span class="an">#${i + 1}</span>${status}<span>${longDate(date)}</span>`;
      b.addEventListener("click", () => { loadDay(i); closeModal("archiveModal"); });
      list.appendChild(b);
    }
  }

  /* ---------------------------- boot / navigation ---------------------------- */
  function loadDay(dayIdx) {
    const mode = dayIdx === todayIndex ? "daily" : "practice";
    state = newState(dayIdx, mode);
    el.againBtn.hidden = true;
    render();
  }
  // Practice: play a random map from the whole pool, non-scoring, unlimited.
  // We pick a day index whose puzzle differs from the current one so "another"
  // always changes the map.
  function loadRandomPractice() {
    const n = PUZZLES.length;
    if (n === 0) return;
    const curId = state && state.puzzle ? state.puzzle.id : null;
    let idx = Math.floor(Math.random() * n);
    for (let tries = 0; tries < 10 && puzzleForDay(idx).id === curId; tries++) {
      idx = Math.floor(Math.random() * n);
    }
    // Always practice mode, even if idx happens to be today's puzzle — its
    // progress is stored separately (by puzzle id) from the daily play.
    state = newState(idx, "practice");
    el.againBtn.hidden = true;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (el.practiceBtn) el.practiceBtn.addEventListener("click", loadRandomPractice);
  if (el.againBtn) el.againBtn.addEventListener("click", loadRandomPractice);
  if (el.todayBtn) el.todayBtn.addEventListener("click", () => {
    loadDay(todayIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  applyTheme(storedTheme());   // null => follow system via CSS media query
  syncThemeBtn();
  loadDay(todayIndex);
})();
