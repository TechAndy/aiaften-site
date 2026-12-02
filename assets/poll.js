/* Felles telling for storskjerm og telefon.
   Bare storskjermen (html data-lytt="ja") åpner én SSE-strøm.
   Telefonen publiserer én stemme og lytter ikke. Spørsmålet står i QR-koden.
   250 meldinger/døgn hos ntfy er sendte meldinger, ikke lytting.
   Demomodus deler bare faner lokalt. */
(function (global) {
  var cfg = global.AIAFTEN_POLL || {};
  var QUESTIONS = global.AIAFTEN_QUESTIONS || [];
  var params = new URLSearchParams(location.search);
  var host = location.hostname;
  var onLocal = host === "localhost" || host === "127.0.0.1";
  var demo = params.get("demo") === "1" || (!cfg.topic) || (onLocal && params.get("live") !== "1");
  var canControl = demo || (!!cfg.key && params.get("nokkel") === cfg.key);
  var listen = document.documentElement.getAttribute("data-lytt") === "ja";
  var urlQuestion = params.get("q") || "";
  var urlReset = parseInt(params.get("r") || "0", 10);
  if (!urlReset || urlReset < 0) urlReset = 0;
  var byId = {};
  QUESTIONS.forEach(function (q) { byId[q.id] = q; });

  function emptyCounts() {
    var counts = {};
    QUESTIONS.forEach(function (q) {
      counts[q.id] = {};
      q.options.forEach(function (op) { counts[q.id][op.id] = 0; });
    });
    return counts;
  }

  function validOption(poll, option) {
    var q = byId[poll];
    if (!q) return false;
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === option) return true;
    }
    return false;
  }

  function randomId(len) {
    var alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
    var bytes = new Uint8Array(len);
    if (global.crypto && global.crypto.getRandomValues) global.crypto.getRandomValues(bytes);
    else for (var i = 0; i < len; i++) bytes[i] = Math.floor(Math.random() * 256);
    var out = "";
    for (var j = 0; j < len; j++) out += alphabet[bytes[j] % alphabet.length];
    return out;
  }

  function voterId() {
    var key = "aiaften-voter";
    try {
      var id = localStorage.getItem(key) || "";
      if (!/^[a-z0-9]{16}$/.test(id)) {
        id = randomId(16);
        localStorage.setItem(key, id);
      }
      return id;
    } catch (e) {
      if (!global.__aiaftenVoter) global.__aiaftenVoter = randomId(16);
      return global.__aiaftenVoter;
    }
  }

  function votePageUrl() {
    if (demo) return location.origin + "/stem/?demo=1";
    return "https://aiaften.no/stem";
  }

  var listeners = [];
  var snapshot = {
    mode: demo ? "demo" : "connecting",
    active: "",
    resetAt: 0,
    counts: emptyCounts()
  };

  function emit() {
    var copy = {
      mode: snapshot.mode,
      active: snapshot.active,
      resetAt: snapshot.resetAt,
      counts: {}
    };
    Object.keys(snapshot.counts).forEach(function (pid) {
      copy.counts[pid] = {};
      Object.keys(snapshot.counts[pid]).forEach(function (oid) {
        copy.counts[pid][oid] = snapshot.counts[pid][oid];
      });
    });
    listeners.forEach(function (fn) { fn(copy); });
  }

  function recount(votes) {
    var counts = emptyCounts();
    Object.keys(votes).forEach(function (key) {
      var vote = votes[key];
      if (!vote || vote.at < snapshot.resetAt) return;
      if (!validOption(vote.poll, vote.option)) return;
      counts[vote.poll][vote.option] += 1;
    });
    snapshot.counts = counts;
  }

  /* ---------- demo: localStorage + BroadcastChannel ---------- */
  var demoVotes = {};
  var channel = null;

  function demoKey() { return "aiaften-demo-poll"; }

  function readDemo() {
    try {
      var saved = JSON.parse(localStorage.getItem(demoKey()) || "{}");
      snapshot.active = typeof saved.active === "string" ? saved.active : "";
      snapshot.resetAt = typeof saved.resetAt === "number" ? saved.resetAt : 0;
      demoVotes = saved.votes && typeof saved.votes === "object" ? saved.votes : {};
    } catch (e) {
      demoVotes = {};
    }
    recount(demoVotes);
  }

  function writeDemo() {
    var bag = { active: snapshot.active, resetAt: snapshot.resetAt, votes: demoVotes };
    try { localStorage.setItem(demoKey(), JSON.stringify(bag)); } catch (e) {}
    if (channel) {
      try { channel.postMessage(bag); } catch (e2) {}
    }
    recount(demoVotes);
    emit();
  }

  function applyDemoBag(bag) {
    if (!bag || typeof bag !== "object") return;
    snapshot.active = typeof bag.active === "string" ? bag.active : "";
    snapshot.resetAt = typeof bag.resetAt === "number" ? bag.resetAt : 0;
    demoVotes = bag.votes && typeof bag.votes === "object" ? bag.votes : {};
    recount(demoVotes);
    emit();
  }

  /* ---------- ntfy ---------- */
  var seen = {};
  var liveVotes = {};
  var es = null;
  var retryTimer = 0;

  function applyLive(envelope) {
    if (!envelope || envelope.event !== "message" || envelope.message == null) return;
    if (envelope.id && seen[envelope.id]) return;
    if (envelope.id) seen[envelope.id] = true;
    var msg = envelope.message;
    if (typeof msg === "string") {
      try { msg = JSON.parse(msg); } catch (e) { return; }
    }
    if (!msg || typeof msg !== "object") return;
    var at = typeof msg.at === "number" ? msg.at : (typeof envelope.time === "number" ? envelope.time * 1000 : 0);
    if (msg.t === "reset") {
      if (msg.k !== cfg.key) return;
      if (at < snapshot.resetAt) return;
      snapshot.resetAt = at;
      liveVotes = {};
      snapshot.active = "";
      recount(liveVotes);
      emit();
      return;
    }
    if (at < snapshot.resetAt) return;
    if (msg.t === "active") {
      if (msg.k !== cfg.key) return;
      var next = msg.poll === "" || byId[msg.poll] ? msg.poll : "";
      if (typeof next !== "string") return;
      snapshot.active = next;
      emit();
      return;
    }
    if (msg.t === "vote") {
      if (!validOption(msg.poll, msg.option)) return;
      if (!/^[a-z0-9]{16}$/.test(msg.voter || "")) return;
      var slot = msg.poll + ":" + msg.voter;
      if (liveVotes[slot]) return;
      liveVotes[slot] = { poll: msg.poll, option: msg.option, at: at };
      recount(liveVotes);
      emit();
    }
  }

  function publish(obj) {
    return fetch("https://ntfy.sh/" + cfg.topic, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(obj)
    }).then(function (res) {
      if (!res.ok) throw new Error("ntfy");
    });
  }

  function connect() {
    if (es) {
      try { es.close(); } catch (e) {}
      es = null;
    }
    clearTimeout(retryTimer);
    var src = new EventSource("https://ntfy.sh/" + cfg.topic + "/sse?since=all");
    es = src;
    src.onopen = function () {
      snapshot.mode = "ntfy";
      emit();
    };
    src.onmessage = function (ev) {
      snapshot.mode = "ntfy";
      try { applyLive(JSON.parse(ev.data)); } catch (e) {}
    };
    src.onerror = function () {
      snapshot.mode = "offline";
      emit();
      try { src.close(); } catch (e2) {}
      if (es === src) es = null;
      retryTimer = setTimeout(connect, 4000);
    };
  }

  function setActive(poll, force) {
    if (!canControl || !demo) return;
    var id = poll && byId[poll] ? poll : "";
    if (snapshot.active === id && !force) return;
    snapshot.active = id;
    writeDemo();
  }

  function vote(poll, option) {
    if (!validOption(poll, option)) return Promise.reject(new Error("valg"));
    var id = voterId();
    var at = Date.now();
    if (demo) {
      var slot = poll + ":" + id;
      if (!demoVotes[slot] || demoVotes[slot].at < snapshot.resetAt) {
        demoVotes[slot] = { poll: poll, option: option, at: at };
        writeDemo();
      }
      return Promise.resolve(snapshot);
    }
    var slotLive = poll + ":" + id;
    if (liveVotes[slotLive]) return Promise.resolve(snapshot);
    liveVotes[slotLive] = { poll: poll, option: option, at: at };
    recount(liveVotes);
    emit();
    return publish({ t: "vote", poll: poll, option: option, voter: id, at: at }).catch(function (err) {
      delete liveVotes[slotLive];
      recount(liveVotes);
      snapshot.mode = "offline";
      emit();
      throw err;
    });
  }

  function reset() {
    if (!canControl) return Promise.resolve();
    var at = Date.now();
    if (demo) {
      snapshot.resetAt = at;
      demoVotes = {};
      writeDemo();
      return Promise.resolve();
    }
    return publish({ t: "reset", k: cfg.key, at: at });
  }

  function choiceKey() { return "aiaften-valg"; }

  function savedChoice(poll) {
    try {
      var bag = JSON.parse(localStorage.getItem(choiceKey()) || "{}");
      if (!bag || bag.resetAt !== snapshot.resetAt) return "";
      var value = bag.choices && bag.choices[poll];
      return typeof value === "string" ? value : "";
    } catch (e) { return ""; }
  }

  function saveChoice(poll, option) {
    var choices = {};
    try {
      var prev = JSON.parse(localStorage.getItem(choiceKey()) || "{}");
      if (prev && prev.resetAt === snapshot.resetAt && prev.choices) choices = prev.choices;
    } catch (e) {}
    choices[poll] = option;
    try {
      localStorage.setItem(choiceKey(), JSON.stringify({ resetAt: snapshot.resetAt, choices: choices }));
    } catch (e2) {}
  }

  if (demo) {
    readDemo();
    try {
      channel = new BroadcastChannel("aiaften-demo-poll");
      channel.onmessage = function (ev) { applyDemoBag(ev.data); };
    } catch (e) {}
    global.addEventListener("storage", function (ev) {
      if (ev.key === demoKey()) readDemo(), emit();
    });
    snapshot.mode = "demo";
  } else if (listen) {
    connect();
  } else {
    snapshot.mode = "publish";
    snapshot.resetAt = urlReset;
  }

  /* ---------- QR, samme tegner som fjellhoy-presentasjonen ---------- */
  var GF = (function () {
    var exp = new Uint8Array(512), log = new Uint8Array(256), i, x = 1;
    for (i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (i = 255; i < 512; i++) exp[i] = exp[i - 255];
    return { exp: exp, log: log };
  })();

  function rs(data, eccLen) {
    var exp = GF.exp, log = GF.log;
    var gen = [1], i, j;
    for (i = 0; i < eccLen; i++) {
      var ng = new Array(gen.length + 1).fill(0);
      for (j = 0; j < gen.length; j++) {
        ng[j] ^= gen[j];
        ng[j + 1] ^= gen[j] ? exp[log[gen[j]] + i] : 0;
      }
      gen = ng;
    }
    var res = data.concat(new Array(eccLen).fill(0));
    for (i = 0; i < data.length; i++) {
      var coef = res[i];
      if (!coef) continue;
      for (j = 0; j < gen.length; j++) {
        res[i + j] ^= gen[j] ? exp[(log[gen[j]] + log[coef]) % 255] : 0;
      }
    }
    return res.slice(data.length);
  }

  var SPEC = {
    1: { ecc: 10, blocks: [[1, 16]], align: [] },
    2: { ecc: 16, blocks: [[1, 28]], align: [18] },
    3: { ecc: 26, blocks: [[1, 44]], align: [22] },
    4: { ecc: 18, blocks: [[2, 32]], align: [26] },
    5: { ecc: 24, blocks: [[2, 43]], align: [30] },
    6: { ecc: 16, blocks: [[4, 27]], align: [34] }
  };

  function capacity(v) {
    var n = 0;
    SPEC[v].blocks.forEach(function (b) { n += b[0] * b[1]; });
    return n;
  }

  function chooseVersion(len) {
    for (var v = 1; v <= 6; v++) if (capacity(v) >= len + 3) return v;
    return 6;
  }

  function makeData(text, v) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i) & 255);
    var cap = capacity(v);
    var bits = [];
    function push(val, n) { for (var k = n - 1; k >= 0; k--) bits.push((val >>> k) & 1); }
    push(0b0100, 4);
    push(bytes.length, 8);
    bytes.forEach(function (b) { push(b, 8); });
    var maxBits = cap * 8;
    push(0, Math.min(4, maxBits - bits.length));
    while (bits.length % 8) bits.push(0);
    var out = [];
    for (i = 0; i < bits.length; i += 8) {
      var n = 0;
      for (var j = 0; j < 8; j++) n = (n << 1) | bits[i + j];
      out.push(n);
    }
    var toggle = 0xec;
    while (out.length < cap) { out.push(toggle); toggle = toggle === 0xec ? 0x11 : 0xec; }
    return out;
  }

  function interleave(data, v) {
    var spec = SPEC[v], blocks = [], offset = 0;
    spec.blocks.forEach(function (group) {
      for (var bi = 0; bi < group[0]; bi++) {
        var chunk = data.slice(offset, offset + group[1]);
        offset += group[1];
        blocks.push({ data: chunk, ecc: rs(chunk, spec.ecc) });
      }
    });
    var out = [], maxD = 0, i;
    blocks.forEach(function (bl) { if (bl.data.length > maxD) maxD = bl.data.length; });
    for (i = 0; i < maxD; i++) blocks.forEach(function (bl) { if (i < bl.data.length) out.push(bl.data[i]); });
    for (i = 0; i < spec.ecc; i++) blocks.forEach(function (bl) { out.push(bl.ecc[i]); });
    return out;
  }

  function finder(m, r, c) {
    for (var y = -1; y <= 7; y++) for (var x = -1; x <= 7; x++) {
      var rr = r + y, cc = c + x;
      if (rr < 0 || cc < 0 || rr >= m.length || cc >= m.length) continue;
      var inside = x >= 0 && x <= 6 && y >= 0 && y <= 6;
      var on = inside && ((x === 0 || x === 6 || y === 0 || y === 6) || (x >= 2 && x <= 4 && y >= 2 && y <= 4));
      m[rr][cc] = on ? 1 : 0;
    }
  }

  function maskBit(mask, r, c) {
    if (mask === 0) return (r + c) % 2 === 0;
    if (mask === 1) return r % 2 === 0;
    if (mask === 2) return c % 3 === 0;
    if (mask === 3) return (r + c) % 3 === 0;
    if (mask === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    if (mask === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
    if (mask === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }

  function formatBits(mask) {
    var data = mask;
    var rem = data << 10;
    for (var i = 14; i >= 10; i--) if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    return ((data << 10) | rem) ^ 0x5412;
  }

  function applyFormat(m, bits) {
    var size = m.length, i;
    var coords = [];
    for (i = 0; i < 6; i++) coords.push([8, i]);
    coords.push([8, 7], [8, 8], [7, 8]);
    for (i = 5; i >= 0; i--) coords.push([i, 8]);
    coords.forEach(function (p, idx) { m[p[0]][p[1]] = (bits >>> (14 - idx)) & 1; });
    for (i = 0; i < 7; i++) m[size - 1 - i][8] = (bits >>> (14 - i)) & 1;
    m[size - 8][8] = 1;
    for (i = 0; i < 8; i++) m[8][size - 1 - i] = (bits >>> (7 - i)) & 1;
  }

  function penalty(m) {
    var size = m.length, score = 0, r, c, run;
    for (r = 0; r < size; r++) {
      run = 1;
      for (c = 1; c < size; c++) {
        if (m[r][c] === m[r][c - 1]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (c = 0; c < size; c++) {
      run = 1;
      for (r = 1; r < size; r++) {
        if (m[r][c] === m[r - 1][c]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    return score;
  }

  function qrMatrix(text) {
    var v = chooseVersion(text.length), size = 21 + 4 * (v - 1);
    var m = [], reserved = [], y, x;
    for (y = 0; y < size; y++) {
      m.push(new Array(size).fill(null));
      reserved.push(new Array(size).fill(false));
    }
    function reserve(r, c) { if (r >= 0 && c >= 0 && r < size && c < size) reserved[r][c] = true; }
    [[0, 0], [0, size - 7], [size - 7, 0]].forEach(function (p) {
      finder(m, p[0], p[1]);
      for (y = -1; y <= 7; y++) for (x = -1; x <= 7; x++) reserve(p[0] + y, p[1] + x);
    });
    for (x = 0; x < size; x++) {
      if (m[6][x] == null) m[6][x] = x % 2 === 0 ? 1 : 0;
      if (m[x][6] == null) m[x][6] = x % 2 === 0 ? 1 : 0;
      reserve(6, x); reserve(x, 6);
    }
    var pos = [6].concat(SPEC[v].align);
    for (var i = 0; i < pos.length; i++) for (var j = 0; j < pos.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
      var cy = pos[i], cx = pos[j];
      for (y = -2; y <= 2; y++) for (x = -2; x <= 2; x++) {
        m[cy + y][cx + x] = Math.max(Math.abs(x), Math.abs(y)) !== 1 ? 1 : 0;
        reserve(cy + y, cx + x);
      }
    }
    m[size - 8][8] = 1; reserve(size - 8, 8);
    for (y = 0; y < 9; y++) { reserve(y, 8); reserve(8, y); }
    for (i = 0; i < 8; i++) { reserve(8, size - 1 - i); reserve(size - 1 - i, 8); }
    var codewords = interleave(makeData(text, v), v);
    var bits = [];
    codewords.forEach(function (cw) { for (var b = 7; b >= 0; b--) bits.push((cw >>> b) & 1); });
    var bit = 0, upward = true;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (var k = 0; k < size; k++) {
        var row = upward ? size - 1 - k : k;
        for (var c2 = 0; c2 < 2; c2++) {
          var cc = col - c2;
          if (reserved[row][cc]) continue;
          m[row][cc] = bit < bits.length ? bits[bit++] : 0;
        }
      }
      upward = !upward;
    }
    var best = null, bestScore = Infinity, mask;
    for (mask = 0; mask < 8; mask++) {
      var copy = m.map(function (row) { return row.slice(); });
      for (var r = 0; r < size; r++) for (var c = 0; c < size; c++) {
        if (!reserved[r][c] && maskBit(mask, r, c)) copy[r][c] ^= 1;
      }
      applyFormat(copy, formatBits(mask));
      var score = penalty(copy);
      if (score < bestScore) { bestScore = score; best = copy; }
    }
    return best;
  }

  function paintQr(canvas, text, px) {
    var matrix;
    try { matrix = qrMatrix(text); }
    catch (e) { return; }
    var n = matrix.length;
    var ctx = canvas.getContext("2d");
    var q = px || 320;
    canvas.width = q;
    canvas.height = q;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, q, q);
    var cell = Math.floor(q / (n + 8));
    var off = Math.floor((q - cell * n) / 2);
    ctx.fillStyle = "#14213D";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (matrix[r][c]) ctx.fillRect(off + c * cell, off + r * cell, cell, cell);
    }
  }

  global.AiaftenPoll = {
    demo: demo,
    canControl: canControl,
    questions: QUESTIONS,
    question: function (id) { return byId[id] || null; },
    votePageUrl: votePageUrl,
    urlQuestion: urlQuestion,
    voterId: voterId,
    savedChoice: savedChoice,
    saveChoice: saveChoice,
    subscribe: function (fn) { listeners.push(fn); fn(snapshot); },
    vote: vote,
    setActive: setActive,
    reset: reset,
    paintQr: paintQr,
    getState: function () { return snapshot; }
  };
})(window);
