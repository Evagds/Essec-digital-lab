/* ESSEC Digital Lab — Session 01 "From Idea to Launch"
   Plain JavaScript, no framework. Content first, then state, then rendering.
   To add a session later: add its data and a render function, plus a nav link. */
(function () {
  "use strict";

  /* ================= CONTENT ================= */
  var KEYS = ["A", "B", "C", "D"];
  var FILES = [{ id: "html", label: "index.html" }, { id: "css", label: "styles.css" }, { id: "js", label: "script.js" }];
  var CHECK = "M5 12.5l4.5 4.5L19 7.5", CROSS = "M6 6l12 12M18 6L6 18", ARROW = "M5 12h14M13 6l6 6-6 6";
  var STORE_KEY = "edl-best-s01";

  /* Supabase (likes & comments). Paste your Project URL and anon / publishable key here.
     The anon key is designed to be public: access is controlled by the table policies. */
  var SUPABASE_URL = "https://oovkgdrycwswhxtdivkn.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_kcxry3Q-MpLDWfYFldwWbg_1oFkNsVI";
  var LIKED_KEY = "edl-liked";
  var MAX_TOTAL = 26;

  var TOOLS = [
    { tool: "Claude Design", color: "#5B4FC4", tint: "#EFEDFB", milestone: "Product Designed", max: 7,
      idea: "Prompt like a brief: role, goal, audience, pages, style, key features and the output you expect.",
      takeaway: "NoteSwap has a design. Remember: every line of a good prompt removes a guess; vague lines like “make it nice” add none.",
      role: "Turns a written brief into the look of the site.", link: "→ Handoff to Claude Code" },
    { tool: "Claude Code", color: "#9A5B00", tint: "#FBF1E1", milestone: "Prototype Built", max: 6,
      idea: "A site has three layers: HTML is the content, CSS is the look, JavaScript is the behaviour.",
      takeaway: "NoteSwap is real files now. Name the layer (content, look or behaviour) and Claude Code changes exactly what you meant.",
      role: "Turns the design into HTML, CSS and JavaScript.", link: "→ Commit and push to GitHub" },
    { tool: "GitHub", color: "#3D4A5C", tint: "#ECEFF3", milestone: "Team Collaboration Ready", max: 6,
      idea: "Commit saves a snapshot on your computer, push uploads it, a pull request asks the team to review before merging.",
      takeaway: "Your team can work safely. Nothing reaches GitHub until you push, and nothing reaches main until it is reviewed and merged.",
      role: "Stores the code and its history for the whole team.", link: "→ Connected to Vercel" },
    { tool: "Vercel", color: "#1D5BD8", tint: "#E8EFFC", milestone: "Website Live", max: 4,
      idea: "Connect your GitHub repo to Vercel once: every push then updates the live site automatically.",
      takeaway: "NoteSwap is online. GitHub stores the code; Vercel turns it into a live site and redeploys on every push.",
      role: "Builds the repo and hosts it at a public link.", link: "→ The live site calls Supabase" },
    { tool: "Supabase", color: "#A21D6B", tint: "#FAE8F1", milestone: "User Accounts Enabled", max: 3,
      idea: "A static site forgets everyone. To remember users, add authentication and a database, such as Supabase.",
      takeaway: "Students can log in. Users and their notes live in a database on another computer, and logging in is just an API call that returns a token.",
      role: "Adds accounts and a database: the site remembers users.", link: "NoteSwap is a working platform" }
  ];

  var M1 = [
    { id: "role", good: true, tag: "Role", text: "You are an expert web designer for student products." },
    { id: "nice", good: false, text: "Make it look modern and nice.", why: "Too vague: describe the style instead." },
    { id: "goal", good: true, tag: "Goal", text: "Design a responsive website for NoteSwap, where students share revision notes." },
    { id: "aud", good: true, tag: "Target audience", text: "It is for Master’s students, on laptop and phone." },
    { id: "judge", good: false, text: "Use your best judgement for everything else.", why: "Hands the decisions back to the model: generic result." },
    { id: "pages", good: true, tag: "Core pages", text: "Pages: Landing, Browse notes, Upload a note, Profile." },
    { id: "many", good: false, text: "Add as many features as possible.", why: "More is not better: name the key features." },
    { id: "style", good: true, tag: "Design style", text: "Style: clean, light background, bold headings, friendly type." },
    { id: "feat", good: true, tag: "Key features", text: "Key features: clear Upload and Browse buttons, mobile-first." },
    { id: "out", good: true, tag: "Output", text: "Output: page layouts plus a reusable note-card template." }
  ];
  var M2 = [
    { id: "label", text: "Change the main button’s text to “Share your notes”", a: "html", why: "Text people read lives in index.html." },
    { id: "click", text: "Open the upload form when the button is clicked", a: "js", why: "Reacting to a click is behaviour: script.js." },
    { id: "orange", text: "Make that button orange", a: "css", why: "Colour is part of the look: styles.css." },
    { id: "empty", text: "Warn the user if they submit an empty form", a: "js", why: "Reacting to a submit is behaviour: script.js." },
    { id: "faq", text: "Add an FAQ heading with two short paragraphs", a: "html", why: "New content belongs in index.html." },
    { id: "phone", text: "Stack the note cards in one column on phones", a: "css", why: "How the page adapts to a phone is part of the look: styles.css." }
  ];
  var M3 = {
    order: ["clone", "edit", "commit", "push", "pr", "merge"],
    shown: ["push", "clone", "merge", "commit", "pr", "edit"],
    info: {
      clone: { t: "Clone the repository", d: "Copy the repo from GitHub onto her computer" },
      edit: { t: "Edit the files", d: "Add the “Save note” button locally" },
      commit: { t: "Commit", d: "Save a snapshot with a short note" },
      push: { t: "Push", d: "Send her commits up to GitHub" },
      pr: { t: "Open a pull request", d: "Ask you to review the change" },
      merge: { t: "Merge", d: "Combine the approved change into main" }
    }
  };
  var M4 = [
    { q: "You open vercel.com for the first time. How do you sign up?", correct: 0,
      options: [{ label: "Continue with GitHub", why: "Signing up with GitHub lets Vercel see your repositories." },
                { label: "Continue with Email", why: "You’d have an account, but Vercel couldn’t see your repos." },
                { label: "Upload a zip of the site", why: "That’s the tiiny.host approach. Vercel connects to your repo instead." }] },
    { q: "On your dashboard, how do you bring NoteSwap in?", correct: 1,
      options: [{ label: "Drag the project files into the browser", why: "A one-off upload is never kept in sync." },
                { label: "New Project → Import Git Repository → noteswap", why: "Importing the repo lets Vercel watch it from now on." },
                { label: "Paste the code into a new file on Vercel", why: "Vercel builds from your repository, not pasted code." }] },
    { q: "Vercel has detected your setup. What’s next?", correct: 2,
      options: [{ label: "Configure a server by hand", why: "Not needed: Vercel detects the setup for you." },
                { label: "Open a pull request on Vercel", why: "Pull requests happen on GitHub, not Vercel." },
                { label: "Click Deploy", why: "Seconds later you get a live public link." }] },
    { q: "A week later you push a fix that turns the button orange. What do you do on Vercel?", correct: 0,
      options: [{ label: "Nothing: Vercel rebuilds on every push", why: "Every push updates the live site automatically." },
                { label: "Re-import the repository", why: "You connect once; Vercel keeps watching." },
                { label: "Download and re-upload the site", why: "With Vercel you never upload anything again." }] }
  ];
  var M5 = [
    { q: "What should you add so NoteSwap remembers users and their notes?", correct: 1,
      options: [{ label: "More JavaScript in script.js", why: "Browser code can’t remember users once the tab closes." },
                { label: "A backend like Supabase: authentication + database", why: "Users and notes are stored on another computer, so nothing is lost." },
                { label: "Redeploy the site on Vercel", why: "Redeploying publishes code; it doesn’t give the site a memory." }] },
    { q: "James logs in. What does his browser receive so he isn’t asked for his password on every click?", correct: 2,
      options: [{ label: "A copy of his password", why: "Passwords stay scrambled in the user table and are never sent back." },
                { label: "A new row in the user table", why: "That happens at sign-up, not at log-in." },
                { label: "A token", why: "A temporary pass that says “this is James” and expires on its own." }] },
    { q: "Sign up, log in, log out: what do they have in common?", correct: 0,
      options: [{ label: "Each is a request to another computer, an API call", why: "Your site asks Supabase and gets an answer back each time." },
                { label: "Each happens only inside the browser", why: "Then nothing would be remembered." },
                { label: "Each needs a new deployment", why: "Deployment publishes code; accounts work while the site is live." }] }
  ];
  var CHOICES = { m4: M4, m5: M5 };

  /* ================= STATE ================= */
  function blank() { return { m1: {}, m2: {}, m3: { seq: [], wrong: [], flash: null }, m4: { p: [], cur: 0 }, m5: { p: [], cur: 0 } }; }
  function loadBest() { try { var v = parseInt(window.localStorage.getItem(STORE_KEY), 10); return isNaN(v) ? null : v; } catch (e) { return null; } }
  function saveBest(v) { try { window.localStorage.setItem(STORE_KEY, String(v)); } catch (e) {} }

  var state = { view: "home", g: blank(), best: loadBest(), msg1: null, msg3: null };
  var wall = { status: "off", likes: 0, comments: [], liked: (function () { try { return localStorage.getItem("edl-liked") === "1"; } catch (e) { return false; } })(),
    name: "", msg: "", sending: false, formMsg: null };

  function evalAll(g) {
    var good1 = 0, bad1 = 0;
    M1.forEach(function (sn) { if (g.m1[sn.id]) { if (sn.good) good1++; else bad1++; } });
    var ans2 = 0, ok2 = 0;
    M2.forEach(function (it) { if (g.m2[it.id]) { ans2++; if (g.m2[it.id] === it.a) ok2++; } });
    var ok4 = 0; g.m4.p.forEach(function (p, i) { if (p === M4[i].correct) ok4++; });
    var ok5 = 0; g.m5.p.forEach(function (p, i) { if (p === M5[i].correct) ok5++; });
    var r = [
      { done: good1 === 7, score: Math.max(0, 7 - bad1), progress: good1 + " of 7 found" },
      { done: ans2 === 6, score: ok2, progress: ans2 + " of 6 answered" },
      { done: g.m3.seq.length === 6, score: Math.max(0, 6 - g.m3.wrong.length), progress: g.m3.seq.length + " of 6 placed" },
      { done: g.m4.p.length === 4, score: ok4, progress: g.m4.p.length + " of 4 decided" },
      { done: g.m5.p.length === 3, score: ok5, progress: g.m5.p.length + " of 3 decided" }
    ];
    var total = 0, doneCount = 0;
    r.forEach(function (x) { if (x.done) { total += x.score; doneCount++; } });
    return { r: r, total: total, doneCount: doneCount, allDone: doneCount === 5 };
  }

  function afterChange() {
    var e = evalAll(state.g);
    if (e.allDone && (state.best == null || e.total > state.best)) { state.best = e.total; saveBest(state.best); }
    render();
  }

  /* ================= ACTIONS ================= */
  var actions = {
    tap1: function (el) {
      var sn = M1.filter(function (x) { return x.id === el.dataset.id; })[0];
      if (!sn || state.g.m1[sn.id] || evalAll(state.g).r[0].done) return;
      state.g.m1[sn.id] = true;
      state.msg1 = sn.good ? { ok: true, t: "Yes: “" + sn.tag + "” is an ingredient." } : { ok: false, t: "−1 point. " + sn.why };
      afterChange();
    },
    pick2: function (el) {
      var id = el.dataset.id; if (state.g.m2[id]) return;
      state.g.m2[id] = el.dataset.f; afterChange();
    },
    tap3: function (el) {
      var id = el.dataset.id, seq = state.g.m3.seq;
      if (seq.length === 6 || seq.indexOf(id) >= 0) return;
      var expected = M3.order[seq.length];
      if (id === expected) {
        seq.push(id); state.g.m3.flash = null;
        state.msg3 = { ok: true, t: "Step " + seq.length + ": " + M3.info[id].t + ". " + M3.info[id].d + "." };
      } else {
        state.g.m3.wrong.push({ tapped: id, expected: expected }); state.g.m3.flash = id;
        var d = M3.info[expected].d;
        state.msg3 = { ok: false, t: "−1 point. Not yet: first Léa needs to " + d.charAt(0).toLowerCase() + d.slice(1) + "." };
      }
      afterChange();
    },
    pickC: function (el) {
      var key = el.dataset.key, c = state.g[key];
      if (c.p[c.cur] != null) return;
      c.p[c.cur] = parseInt(el.dataset.i, 10); afterChange();
    },
    nextC: function (el) {
      var key = el.dataset.key, c = state.g[key];
      if (c.cur < CHOICES[key].length - 1) c.cur++;
      afterChange();
      focusSoon("[data-act=pickC][data-key=" + key + "]");
    },
    jump: function (el) {
      var t = document.getElementById(el.dataset.target);
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    },
    like: function () { likeSite(); },
    retry: function () {
      state.g = blank(); state.msg1 = null; state.msg3 = null;
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  /* ================= HELPERS ================= */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(path, size, sw) { return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"></path></svg>'; }
  var LOCK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>';
  function fileLabel(id) { for (var i = 0; i < FILES.length; i++) { if (FILES[i].id === id) return FILES[i].label; } return "—"; }
  function focusSoon(sel) { setTimeout(function () { var el = document.querySelector(sel + ":not([disabled])"); if (el) el.focus({ preventScroll: true }); }, 0); }

  /* ================= VIEWS ================= */
  function toolChips() {
    return TOOLS.map(function (T, i) {
      return (i > 0 ? '<span class="tarrow" aria-hidden="true">' + icon("M9 6l6 6-6 6", 12, 2.4) + "</span>" : "") +
        '<span class="tchip" style="background:' + T.tint + ";color:" + T.color + '"><span class="tdot" style="background:' + T.color + '"></span>' + esc(T.tool) + "</span>";
    }).join("");
  }

  function viewHome() {
    var e = evalAll(state.g), best = state.best;
    var badge = e.allDone ? "Completed" : (e.doneCount > 0 ? e.doneCount + " of 5 done" : "Available");
    var cta = e.doneCount === 0 ? "Start" : (e.allDone ? "Play again" : "Continue");
    return '' +
      '<div class="wrap"><section class="hero-rose fade" aria-labelledby="hero-h"><div class="stack g16">' +
        '<p class="eyebrow">ESSEC · Digital Platforms</p>' +
        '<h1 id="hero-h"><span class="wordmark" style="display:block">digital lab</span><span class="hero-tag" style="display:block">Learn by Building. Master by Doing.</span></h1>' +
        '<p class="lede">One page per guest speaker session. Read the key ideas, then play five quick missions that put them to work. Every answer gets instant feedback.</p>' +
        '<span class="signature"><span class="sig-dot" aria-hidden="true">EG</span>A project by <b>Eva Godes Girard</b></span>' +
        '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="#/session">' + (e.doneCount === 0 ? "Start Session 01" : "Continue Session 01") + " " + icon(ARROW, 18) + '</a>' +
        '<span class="meta">Session 01 · 5 missions · about 15 minutes</span></div>' +
      '</div></section></div>' +
      '<div style="height:56px"></div>' +
      '<section class="wrap section" aria-labelledby="sessions-h">' +
        '<h2 class="label" id="sessions-h" style="margin-bottom:16px">Sessions</h2>' +
        '<div class="session-grid">' +
          '<article class="session-card" aria-labelledby="s01-h">' +
            '<div class="card-top"><span class="num">Session 01 · 9 October</span><span class="badge badge-avail">' + badge + '</span></div>' +
            '<div class="stack g8"><h3 class="h2" id="s01-h">From Idea to Launch</h3><p class="hint">with LaunchLab · Yibo Yang, Nirvan Anand, Rishabh Modi</p></div>' +
            '<p class="muted">Be the founder of NoteSwap and take it from idea to a live product with user accounts.</p>' +
            '<div class="tchips" aria-label="The five tools, in order">' + toolChips() + '</div>' +
            '<div class="card-foot"><div class="stack g4"><span class="ps-score">' + e.total + " / " + MAX_TOTAL + ' points</span>' +
              '<span class="hint">' + (best == null ? "No best score yet" : "Your best: " + best + " / " + MAX_TOTAL) + '</span></div>' +
              '<a class="btn btn-primary" href="#/session">' + cta + '</a></div>' +
          '</article>' +
          '<article class="session-card is-locked" aria-labelledby="s02-h">' +
            '<div class="card-top"><span class="num">Session 02</span><span class="badge badge-lock">Locked</span></div>' +
            '<div class="lock-ico" aria-hidden="true">' + LOCK + '</div>' +
            '<h3 class="h2" id="s02-h">Coming soon</h3><p class="muted">Opens after the next guest speaker session.</p>' +
          '</article>' +
        '</div>' +
      '</section>' +
      '<section class="wrap section" id="wall" aria-labelledby="wall-h">' + wallHtml() + '</section>';
  }

  /* ================= LIKES & COMMENTS (Supabase) ================= */
  function sbHeaders(extra) {
    var h = { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" };
    if (SUPABASE_ANON_KEY.indexOf("eyJ") === 0) h.Authorization = "Bearer " + SUPABASE_ANON_KEY;
    for (var k in extra) h[k] = extra[k];
    return h;
  }
  function wallReady() { return !!(SUPABASE_URL && SUPABASE_ANON_KEY); }
  function loadWall() {
    if (!wallReady()) { wall.status = "off"; return; }
    wall.status = "loading"; render();
    var base = SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/";
    Promise.all([
      fetch(base + "likes?select=id", { headers: sbHeaders({ Prefer: "count=exact", "Range-Unit": "items", Range: "0-0" }) }).then(function (r) {
        if (!r.ok && r.status !== 206 && r.status !== 416) throw new Error("likes " + r.status);
        var cr = r.headers.get("Content-Range") || ""; var n = parseInt(cr.split("/")[1], 10); return isNaN(n) ? 0 : n;
      }),
      fetch(base + "comments?select=name,message,created_at&order=created_at.desc&limit=50", { headers: sbHeaders({}) }).then(function (r) {
        if (!r.ok) throw new Error("comments " + r.status); return r.json();
      })
    ]).then(function (res) { wall.likes = res[0]; wall.comments = res[1]; wall.status = "ready"; render(); })
      .catch(function () { wall.status = "error"; render(); });
  }
  function likeSite() {
    if (wall.liked || wall.status !== "ready") return;
    wall.liked = true; wall.likes += 1; try { localStorage.setItem(LIKED_KEY, "1"); } catch (e) {}
    render();
    fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/likes", { method: "POST", headers: sbHeaders({ Prefer: "return=minimal" }), body: "{}" })
      .catch(function () { wall.liked = false; wall.likes -= 1; render(); });
  }
  function sendComment() {
    var name = wall.name.trim(), msg = wall.msg.trim();
    if (!name || !msg) { wall.formMsg = { ok: false, t: "Add your name and a message first." }; render(); return; }
    wall.sending = true; render();
    fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/comments", { method: "POST", headers: sbHeaders({ Prefer: "return=minimal" }), body: JSON.stringify({ name: name.slice(0, 40), message: msg.slice(0, 280) }) })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        wall.comments.unshift({ name: name.slice(0, 40), message: msg.slice(0, 280), created_at: new Date().toISOString() });
        wall.msg = ""; wall.sending = false; wall.formMsg = { ok: true, t: "Thank you! Your comment is on the wall." }; render();
      })
      .catch(function () { wall.sending = false; wall.formMsg = { ok: false, t: "Couldn’t send your comment. Please try again." }; render(); });
  }
  function timeAgo(iso) {
    var s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return "just now"; if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago"; return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }
  function wallHtml() {
    var heart = '<svg width="20" height="20" viewBox="0 0 24 24" fill="' + (wall.liked ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg>';
    var left = '<div class="stack g16"><p class="eyebrow">Your turn</p><h2 class="h2" id="wall-h">Did this help you revise?</h2>' +
      '<p class="muted">Leave a like or a comment for Eva: what you learned, what to improve, or which session you want next.</p>';
    if (wall.status === "off") {
      return left + '<p class="notice">Likes and comments are coming soon.</p></div>';
    }
    left += '<div class="row"><button class="like-btn' + (wall.liked ? " is-on" : "") + '" type="button" data-act="like"' + (wall.liked || wall.status !== "ready" ? " disabled" : "") + ' aria-pressed="' + wall.liked + '">' + heart +
      (wall.liked ? "Liked" : "Like this site") + '</button><span class="hint" aria-live="polite">' + (wall.status === "ready" ? wall.likes + (wall.likes === 1 ? " like" : " likes") + " · " + wall.comments.length + (wall.comments.length === 1 ? " comment" : " comments") : "") + '</span></div>' +
      '<form class="stack g12" data-form="comment" novalidate>' +
        '<div class="field"><label for="c-name">Your name</label><input id="c-name" data-field="name" maxlength="40" autocomplete="given-name" value="' + esc(wall.name) + '"></div>' +
        '<div class="field"><label for="c-msg">Your comment</label><textarea id="c-msg" data-field="msg" maxlength="280">' + esc(wall.msg) + '</textarea><span class="count" id="c-count">' + wall.msg.length + ' / 280</span></div>' +
        '<div class="row"><button class="btn btn-primary" type="submit"' + (wall.sending || wall.status !== "ready" ? " disabled" : "") + '>' + (wall.sending ? "Sending…" : "Post comment") + '</button>' +
        (wall.formMsg ? '<span class="msg ' + (wall.formMsg.ok ? "ok" : "bad") + '" role="status">' + esc(wall.formMsg.t) + '</span>' : "") + '</div>' +
      '</form></div>';
    var right;
    if (wall.status === "loading") right = '<p class="notice">Loading comments…</p>';
    else if (wall.status === "error") right = '<p class="notice">Comments couldn’t load right now. Please refresh in a moment.</p>';
    else if (!wall.comments.length) right = '<p class="notice">No comments yet. Be the first!</p>';
    else right = '<ul class="comments" aria-label="Comments">' + wall.comments.map(function (c) {
      return '<li class="comment"><div class="comment-top"><span class="comment-name">' + esc(c.name) + '</span><span>' + esc(timeAgo(c.created_at)) + '</span></div><p class="comment-msg">' + esc(c.message) + '</p></li>';
    }).join("") + '</ul>';
    return '<div class="wall">' + left + '<div class="stack g12"><p class="label">Comments</p>' + right + '</div></div>';
  }

  function cardHead(i, title, hId) {
    var T = TOOLS[i], r = evalAll(state.g).r[i];
    return '<div class="mcard-head"><span class="tool-tag" style="background:' + T.tint + ";color:" + T.color + '">0' + (i + 1) + " · " + esc(T.tool) + '</span>' +
      '<span class="score-chip' + (r.done ? " is-done" : "") + '">' + (r.done ? r.score + " / " + T.max + " pts" : r.progress) + '</span></div>' +
      '<h3 class="m-title" id="' + hId + '">' + esc(title) + '</h3>';
  }
  function doneStrip(i) {
    var T = TOOLS[i];
    if (!evalAll(state.g).r[i].done) return "";
    return '<div class="done-strip fade" style="background:' + T.tint + '"><span class="done-ico" aria-hidden="true" style="background:' + T.color + '">' + icon(CHECK, 14, 3) + '</span>' +
      '<div class="stack g4"><span class="done-k" style="color:' + T.color + '">Milestone · ' + esc(T.milestone) + '</span><span class="done-t">' + esc(T.takeaway) + '</span></div></div>';
  }
  function msg(m, fallback) {
    return '<p class="msg ' + (m ? (m.ok ? "ok" : "bad") : "info") + '" aria-live="polite">' + esc(m ? m.t : fallback) + '</p>';
  }

  function mission1() {
    var g = state.g, done = evalAll(g).r[0].done;
    var items = M1.map(function (sn) {
      var t = !!g.m1[sn.id];
      return '<button class="tap' + (t ? (sn.good ? " is-ok" : " is-bad") : "") + '" type="button" data-act="tap1" data-id="' + sn.id + '"' + (t || done ? " disabled" : "") + '>' +
        '<span>' + esc(sn.text) + '</span>' + (t ? '<span class="tap-tag">' + (sn.good ? "✓ " + esc(sn.tag) : "✕ Vague") + '</span>' : "") + '</button>';
    }).join("");
    return '<article class="mcard" id="m1" aria-labelledby="m1-h">' + cardHead(0, "Design your product", "m1-h") +
      '<p class="m-scn">Before any code, you brief Claude Design on how NoteSwap should look. A strong brief has seven ingredients. Some lines below only sound useful.</p>' +
      '<p class="m-instr">Tap the seven lines that belong in a strong prompt. Each vague line you tap costs a point.</p>' +
      '<div class="tap-grid" role="group" aria-labelledby="m1-h">' + items + '</div>' +
      msg(state.msg1, done ? "All seven ingredients found." : "Tap a line to test it.") + doneStrip(0) + '</article>';
  }

  function mission2() {
    var g = state.g;
    var rows = M2.map(function (it) {
      var a = g.m2[it.id], answered = !!a, ok = a === it.a;
      var btns = FILES.map(function (f) {
        var on = a === f.id;
        var cls = "segbtn" + (answered && f.id === it.a ? " is-correct" : "") + (answered && on && f.id !== it.a ? " is-wrong" : "");
        return '<button class="' + cls + '" type="button" data-act="pick2" data-id="' + it.id + '" data-f="' + f.id + '" aria-pressed="' + on + '"' + (answered ? " disabled" : "") + '>' + f.label + '</button>';
      }).join("");
      return '<li class="sort-item' + (answered ? (ok ? " is-ok" : " is-bad") : "") + '"><p class="sort-text" id="req-' + it.id + '">' + esc(it.text) + '</p>' +
        '<div class="segctl" role="group" aria-labelledby="req-' + it.id + '">' + btns + '</div>' +
        (answered ? '<p class="sort-res ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? "Correct. " : "Not quite: ") + esc(it.why) + '</p>' : "") + '</li>';
    }).join("");
    return '<article class="mcard" id="m2" aria-labelledby="m2-h">' + cardHead(1, "Bring it to life", "m2-h") +
      '<p class="m-scn">Claude Code turned your design into real files. Your co-founder sends six change requests. Pick the file you would open for each one.</p>' +
      '<ul class="sort-list">' + rows + '</ul>' + doneStrip(1) + '</article>';
  }

  function mission3() {
    var g = state.g, done = evalAll(g).r[2].done;
    var pool = M3.shown.filter(function (id) { return g.m3.seq.indexOf(id) < 0; }).map(function (id) {
      return '<button class="tap' + (g.m3.flash === id ? " is-flash" : "") + '" type="button" data-act="tap3" data-id="' + id + '">' +
        '<span style="font-weight:600">' + esc(M3.info[id].t) + '</span><span class="hint">' + esc(M3.info[id].d) + '</span></button>';
    }).join("");
    var seq = g.m3.seq.length ? g.m3.seq.map(function (id, i) {
      return '<li class="seq-item"><span class="seq-n" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(M3.info[id].t) + '</span></li>';
    }).join("") : '<li class="seq-empty">Her workflow builds up here.</li>';
    return '<article class="mcard" id="m3" aria-labelledby="m3-h">' + cardHead(2, "Collaborate with GitHub", "m3-h") +
      '<p class="m-scn">Your co-founder Léa wants to add a “Save note” button without overwriting your work. Rebuild her workflow.</p>' +
      '<p class="m-instr">Tap Léa’s steps in the order she does them. A wrong tap costs a point.</p>' +
      '<div class="seq-wrap"><div class="seq-pool" role="group" aria-label="Steps to place">' + pool + (done ? '<p class="hint">All six steps placed.</p>' : "") + '</div>' +
      '<ol class="seq" aria-label="Léa’s workflow so far">' + seq + '</ol></div>' +
      msg(state.msg3, done ? "Workflow complete: clone, edit, commit, push, pull request, merge." : "Which step comes first?") + doneStrip(2) + '</article>';
  }

  function choiceBlock(key) {
    var data = CHOICES[key], c = state.g[key], st = data[c.cur], picked = c.p[c.cur], rev = picked != null, ok = rev && picked === st.correct;
    var qid = key + "-q";
    var opts = st.options.map(function (o, i) {
      var cls = "opt" + (rev && i === st.correct ? " is-correct" : "") + (rev && i === picked && i !== st.correct ? " is-wrong" : "");
      return '<button class="' + cls + '" type="button" data-act="pickC" data-key="' + key + '" data-i="' + i + '"' + (rev ? " disabled" : "") + '>' +
        '<span class="opt-key" aria-hidden="true">' + KEYS[i] + '</span><span class="opt-label">' + esc(o.label) + '</span></button>';
    }).join("");
    var fb = "";
    if (rev) {
      var text = ok ? st.options[st.correct].why : st.options[picked].why + " Better: " + st.options[st.correct].label + ". " + st.options[st.correct].why;
      fb = '<div class="feedback fade ' + (ok ? "is-ok" : "is-bad") + '"><span class="fb-ico" aria-hidden="true">' + icon(ok ? CHECK : CROSS, 14, 3) + '</span>' +
        '<div class="stack g4"><p class="fb-title">' + (ok ? "Correct" : "Not quite") + '</p><p class="fb-text">' + esc(text) + '</p></div></div>';
      if (c.cur < data.length - 1) fb += '<div><button class="btn btn-primary" type="button" data-act="nextC" data-key="' + key + '">Next decision</button></div>';
    }
    return '<div class="stack g8"><span class="label">Decision ' + (c.cur + 1) + " of " + data.length + '</span><p class="q-sm" id="' + qid + '">' + esc(st.q) + '</p></div>' +
      '<div class="opts" role="group" aria-labelledby="' + qid + '">' + opts + '</div>' +
      '<div aria-live="polite" class="stack g12">' + fb + '</div>';
  }

  function mission4() {
    var r = state.g.m4.p.length;
    var n2cls = "node" + (r >= 3 ? " is-done" : (r >= 1 ? " is-active" : ""));
    var n2 = r >= 3 ? "Deployed" : (r === 2 ? "Repo imported" : (r === 1 ? "Signed in" : "Not connected"));
    var site = r >= 3
      ? '<span class="site-name">NoteSwap</span><span class="site-btn" style="background:' + (r >= 4 ? "#B45309" : "#17243B") + '">Share your notes</span><span class="site-ver">' + (r >= 4 ? "Version 2 · after your push" : "Version 1") + '</span>'
      : '<span class="site-ver">Live site: nothing deployed yet</span>';
    var arrow = '<span class="pipe-arrow" aria-hidden="true">' + icon(ARROW, 16, 2.2) + '</span>';
    return '<article class="mcard" id="m4" aria-labelledby="m4-h">' + cardHead(3, "Launch your website", "m4-h") +
      '<p class="m-scn">NoteSwap’s code is on GitHub, but nobody can visit it yet. Make four decisions and watch the deployment move.</p>' +
      '<div class="sim" aria-label="Deployment simulation"><div class="sim-bar"><span class="sim-url">' + (r >= 3 ? "noteswap.vercel.app (simulated)" : "vercel.com/new") + '</span><span class="sim-tag">Simulation</span></div>' +
        '<div class="pipe">' +
          '<div class="node is-done"><span class="node-name">GitHub</span><span class="node-state">' + (r >= 4 ? "New push received" : "Code pushed") + '</span></div>' + arrow +
          '<div class="' + n2cls + '"><span class="node-name">Vercel</span><span class="node-state">' + n2 + '</span></div>' + arrow +
          '<div class="node' + (r >= 3 ? " is-done" : "") + '"><span class="node-name">Live site</span><span class="node-state">' + (r >= 4 ? "Updated automatically" : (r >= 3 ? "Live" : "Not deployed")) + '</span></div>' +
        '</div><div class="site">' + site + '</div></div>' +
      choiceBlock("m4") + doneStrip(3) + '</article>';
  }

  function mission5() {
    return '<article class="mcard" id="m5" aria-labelledby="m5-h">' + cardHead(4, "Scale your product", "m5-h") +
      '<p class="m-scn">NoteSwap is live. Then students write in: “Why are my saved notes gone when I reopen the tab?” and “Can I have my own account?”</p>' +
      choiceBlock("m5") + doneStrip(4) + '</article>';
  }

  function mistakes(g) {
    var out = [];
    function add(i, o) { o.i = i; out.push(o); }
    M1.forEach(function (sn) { if (!sn.good && g.m1[sn.id]) add(0, { q: "A vague line in your prompt", yours: "“" + sn.text + "”", correct: "Leave it out", why: sn.why }); });
    M2.forEach(function (it) { var a = g.m2[it.id]; if (a && a !== it.a) add(1, { q: "“" + it.text + "”", yours: fileLabel(a), correct: fileLabel(it.a), why: it.why }); });
    g.m3.wrong.forEach(function (w) { add(2, { q: "What comes next in Léa’s workflow?", yours: M3.info[w.tapped].t, correct: M3.info[w.expected].t, why: M3.info[w.expected].d + "." }); });
    [["m4", M4, 3], ["m5", M5, 4]].forEach(function (t) {
      g[t[0]].p.forEach(function (p, i) { var st = t[1][i]; if (p !== st.correct) add(t[2], { q: st.q, yours: st.options[p].label, correct: st.options[st.correct].label, why: st.options[st.correct].why }); });
    });
    return out;
  }

  function results() {
    var e = evalAll(state.g), best = state.best, pct = e.total / MAX_TOTAL;
    var bestShort = best == null ? "No best score yet" : "Best " + best + " / " + MAX_TOTAL;
    var verdict = pct >= 0.9 ? "NoteSwap is ready to launch: you master the whole chain." : (pct >= 0.7 ? "A strong launch. Open your mistakes below to polish the last details." : "Good start. Review your mistakes, then try again to beat your best.");
    var map = TOOLS.map(function (T, i) {
      var r = e.r[i];
      return '<li class="lm-node" style="border-top-color:' + T.color + '"><span class="label" style="color:' + T.color + '">0' + (i + 1) + " · " + (r.done ? r.score + "/" + T.max : "to do") + '</span>' +
        '<span class="lm-tool">' + esc(T.tool) + '</span><span class="lm-role">' + esc(T.role) + '</span><span class="lm-link">' + esc(T.link) + '</span></li>';
    }).join("");
    var mk = mistakes(state.g), mkHtml = "";
    if (e.allDone && mk.length) {
      mkHtml = '<details class="more"><summary>Review my mistakes (' + mk.length + ')</summary><div class="stack g12" style="padding:0 16px 16px">' +
        mk.map(function (m) {
          var T = TOOLS[m.i];
          return '<div class="stack g8" style="border-top:1px solid #E2E5F0;padding-top:12px"><span class="tool-tag" style="background:' + T.tint + ";color:" + T.color + '">0' + (m.i + 1) + " · " + esc(T.tool) + '</span>' +
            '<p style="font-weight:600">' + esc(m.q) + '</p><div class="ans-grid"><div class="ans bad"><span class="ans-k">Your answer</span><span>' + esc(m.yours) + '</span></div>' +
            '<div class="ans ok"><span class="ans-k">Better answer</span><span>' + esc(m.correct) + '</span></div></div><p class="muted small">' + esc(m.why) + '</p></div>';
        }).join("") + '</div></details>';
    }
    return '<section class="block" id="results" aria-labelledby="res-h" style="padding-bottom:72px"><div class="card stack g24">' +
      '<div class="mcard-head"><h2 class="h2" id="res-h">' + (e.allDone ? "Your result" : "Your progress") + '</h2><span class="ps-best">' + bestShort + '</span></div>' +
      (e.allDone
        ? '<div class="score-row"><span class="score-xl">' + e.total + '</span><span class="score-unit">/ ' + MAX_TOTAL + '</span></div><p class="muted">' + verdict + '</p>'
        : '<p class="muted">Finish all five missions to see your final score. ' + e.doneCount + ' of 5 done so far.</p>') +
      '<div class="stack g12"><p class="label">How the five tools work together</p><ol class="lmap">' + map + '</ol>' +
      '<p class="prose">Each tool hands its work to the next: a design becomes files, files become a shared repository, the repository becomes a live site, and the live site gains a memory. That chain is what turns an idea into a working digital platform.</p></div>' +
      mkHtml +
      '<div class="actions"><button class="btn btn-primary" type="button" data-act="retry">Try Again</button><a class="btn btn-secondary" href="#/">Back to home</a></div>' +
      '</div></section>';
  }

  function viewSession() {
    var e = evalAll(state.g), best = state.best;
    var jumps = TOOLS.map(function (T, i) {
      var d = e.r[i].done;
      return '<button class="jump" type="button" data-act="jump" data-target="m' + (i + 1) + '" style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:' + (d ? T.tint : "#FFFFFF") + ";color:" + T.color + ";border:1px solid " + (d ? T.tint : "#E2E5F0") + '">' +
        (d ? '<span class="jump-mark" aria-hidden="true" style="background:' + T.color + '">' + icon(CHECK, 10, 3.4) + '</span>' : "") + "0" + (i + 1) + " " + esc(T.tool) + '</button>';
    }).join("") + '<button class="jump" type="button" data-act="jump" data-target="results" style="display:inline-flex;align-items:center;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:#FFFFFF;color:#17243B;border:1px solid #E2E5F0">Results</button>';
    var ideas = TOOLS.map(function (T, i) {
      return '<li class="tk" style="border-top-color:' + T.color + '"><span class="tk-n" style="color:' + T.color + '">0' + (i + 1) + " · " + esc(T.tool) + '</span><span class="tk-t">' + esc(T.idea) + '</span></li>';
    }).join("");
    return '' +
      '<div class="progress-strip"><div class="wrap ps-in"><nav class="ps-jump" aria-label="Jump to a mission">' + jumps + '</nav>' +
        '<span class="ps-score" aria-live="polite">' + e.total + " / " + MAX_TOTAL + '</span><span class="ps-best">' + (best == null ? "No best score yet" : "Best " + best + " / " + MAX_TOTAL) + '</span></div></div>' +
      '<div class="wrap">' +
        '<section class="s-hero" aria-labelledby="s-h"><p class="eyebrow">Session 01 · 9 October · LaunchLab</p><h1 class="h1-md" id="s-h">From Idea to Launch</h1>' +
          '<p class="lede">You are the founder of NoteSwap, a website where ESSEC students share revision notes. Read the five ideas below, then take NoteSwap from idea to live product in five quick missions.</p>' +
          '<p class="hint">Speakers: Yibo Yang, Nirvan Anand and Rishabh Modi (LaunchLab). Real products they showed: <a href="https://snapiq.tools/" target="_blank" rel="noopener">Snapiq</a> and <a href="https://doq.world/" target="_blank" rel="noopener">Doq.world</a>.</p></section>' +
        '<section class="block" aria-labelledby="ideas-h"><div class="block-h"><h2 class="h3" id="ideas-h">Five ideas to remember</h2><span class="hint">One per tool, in the order you use them</span></div><ol class="tk-grid">' + ideas + '</ol></section>' +
        '<section class="block" aria-labelledby="missions-h"><div class="block-h"><h2 class="h3" id="missions-h">Five missions</h2><span class="hint">Feedback on every tap. Your best score is saved on this device.</span></div>' +
          '<div class="mlist">' + mission1() + mission2() + mission3() + mission4() + mission5() + '</div></section>' +
        results() +
        '<section class="block" id="wall" aria-labelledby="wall-h" style="padding-bottom:72px">' + wallHtml() + '</section>' +
      '</div>';
  }

  function viewSoon() {
    return '<section class="wrap page fade"><div class="card locked-card"><span class="lock-xl" aria-hidden="true">' + LOCK + '</span>' +
      '<p class="eyebrow">Session 02</p><h1 class="h1-md">Coming soon</h1>' +
      '<p class="lede" style="max-width:460px">This page opens after the next guest speaker session, with the same format: five ideas to remember, then five quick missions.</p>' +
      '<div class="actions" style="justify-content:center"><a class="btn btn-primary" href="#/session">Go to Session 01</a><a class="btn btn-secondary" href="#/">Back to home</a></div></div></section>';
  }

  /* ================= RENDER & ROUTING ================= */
  var app = document.getElementById("app");
  function render() {
    var active = document.activeElement, key = null, fieldId = null, selStart = 0, selEnd = 0;
    if (active && active.dataset && active.dataset.field) { fieldId = active.id; selStart = active.selectionStart; selEnd = active.selectionEnd; }
    if (active && active.dataset && active.dataset.act) key = '[data-act="' + active.dataset.act + '"]' + (active.dataset.id ? '[data-id="' + active.dataset.id + '"]' : "") + (active.dataset.key ? '[data-key="' + active.dataset.key + '"]' : "") + (active.dataset.f ? '[data-f="' + active.dataset.f + '"]' : "");
    app.innerHTML = state.view === "session" ? viewSession() : (state.view === "soon" ? viewSoon() : viewHome());
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.dataset.nav === state.view;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (key) { var el = app.querySelector(key); if (el && !el.disabled) el.focus({ preventScroll: true }); }
    if (fieldId) { var f = document.getElementById(fieldId); if (f) { f.focus({ preventScroll: true }); try { f.setSelectionRange(selStart, selEnd); } catch (e) {} } }
  }
  function route() {
    var h = window.location.hash;
    var view = h.indexOf("#/session") === 0 ? "session" : (h.indexOf("#/soon") === 0 ? "soon" : "home");
    var changed = view !== state.view;
    state.view = view;
    render();
    if (changed) { window.scrollTo(0, 0); }
    document.title = view === "session" ? "Session 01 · ESSEC Digital Lab" : (view === "soon" ? "Coming soon · ESSEC Digital Lab" : "ESSEC Digital Lab");
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var fn = actions[el.dataset.act];
    if (fn) { ev.preventDefault(); fn(el); }
  });
  document.addEventListener("input", function (ev) {
    var f = ev.target.dataset && ev.target.dataset.field;
    if (!f) return;
    wall[f] = ev.target.value; wall.formMsg = null;
    if (f === "msg") { var c = document.getElementById("c-count"); if (c) c.textContent = wall.msg.length + " / 280"; }
  });
  document.addEventListener("submit", function (ev) {
    if (ev.target.dataset && ev.target.dataset.form === "comment") { ev.preventDefault(); sendComment(); }
  });
  window.addEventListener("hashchange", route);
  setTimeout(loadWall, 0);
  state.view = "";
  route();
})();
