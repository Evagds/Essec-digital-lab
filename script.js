/* ESSEC Digital Lab · by Eva Godes Girard
   Plain JavaScript, no framework.
   Each guest speaker session = 5 ideas + 5 missions, described as data in SESSIONS.
   To add a session: add an entry to SESSIONS, a route in ROUTES and a link in index.html. */
(function () {
  "use strict";

  /* ================= SETTINGS ================= */
  /* Supabase (likes & comments). The publishable key is designed to be public:
     access is controlled by the table policies (read + insert only). */
  var SUPABASE_URL = "https://oovkgdrycwswhxtdivkn.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_kcxry3Q-MpLDWfYFldwWbg_1oFkNsVI";
  var LIKED_KEY = "edl-liked";

  var KEYS = ["A", "B", "C", "D"];
  var CHECK = "M5 12.5l4.5 4.5L19 7.5", CROSS = "M6 6l12 12M18 6L6 18", ARROW = "M5 12h14M13 6l6 6-6 6";
  var C = {
    violet: ["#5B4FC4", "#EFEDFB"], amber: ["#9A5B00", "#FBF1E1"], slate: ["#3D4A5C", "#ECEFF3"],
    blue: ["#1D5BD8", "#E8EFFC"], berry: ["#A21D6B", "#FAE8F1"], rose: ["#A85A69", "#F6E4E4"]
  };

  /* ================= SESSION 01 · LaunchLab ================= */
  var S01 = {
    id: "s01", num: "01", route: "session", storeKey: "edl-best-s01",
    title: "From Idea to Launch", date: "9 October", speaker: "LaunchLab",
    cardSpeakers: "with LaunchLab · Yibo Yang, Nirvan Anand, Rishabh Modi",
    cardDesc: "Be the founder of NoteSwap and take it from idea to a live product with user accounts.",
    eyebrow: "Session 01 · 9 October · LaunchLab",
    lede: "You are the founder of NoteSwap, a website where ESSEC students share revision notes. Read the five ideas below, then take NoteSwap from idea to live product in five quick missions.",
    credits: 'Speakers: Yibo Yang, Nirvan Anand and Rishabh Modi (LaunchLab). Real products they showed: <a href="https://snapiq.tools/" target="_blank" rel="noopener">Snapiq</a> and <a href="https://doq.world/" target="_blank" rel="noopener">Doq.world</a>.',
    ideasHint: "One per tool, in the order you use them",
    mapTitle: "How the five tools work together",
    prose: "Each tool hands its work to the next: a design becomes files, files become a shared repository, the repository becomes a live site, and the live site gains a memory. That chain is what turns an idea into a working digital platform.",
    missions: [
      { id: "m1", key: "Claude Design", c: C.violet, title: "Design your product", type: "pick",
        milestone: "Product Designed",
        idea: "Prompt like a brief: role, goal, audience, pages, style, key features and the output you expect.",
        takeaway: "NoteSwap has a design. Remember: every line of a good prompt removes a guess; vague lines like “make it nice” add none.",
        scenario: "Before any code, you brief Claude Design on how NoteSwap should look. A strong brief has seven ingredients. Some lines below only sound useful.",
        instr: "Tap the seven lines that belong in a strong prompt. Each vague line you tap costs a point.",
        start: "Tap a line to test it.", doneMsg: "All seven ingredients found.",
        items: [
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
        ],
        map: { role: "Turns a written brief into the look of the site.", link: "→ Handoff to Claude Code" } },
      { id: "m2", key: "Claude Code", c: C.amber, title: "Bring it to life", type: "sort", mono: true,
        milestone: "Prototype Built",
        idea: "A site has three layers: HTML is the content, CSS is the look, JavaScript is the behaviour.",
        takeaway: "NoteSwap is real files now. Name the layer (content, look or behaviour) and Claude Code changes exactly what you meant.",
        scenario: "Claude Code turned your design into real files. Your co-founder sends six change requests. Pick the file you would open for each one.",
        choices: [{ id: "html", label: "index.html" }, { id: "css", label: "styles.css" }, { id: "js", label: "script.js" }],
        items: [
          { id: "label", text: "Change the main button’s text to “Share your notes”", a: "html", why: "Text people read lives in index.html." },
          { id: "click", text: "Open the upload form when the button is clicked", a: "js", why: "Reacting to a click is behaviour: script.js." },
          { id: "orange", text: "Make that button orange", a: "css", why: "Colour is part of the look: styles.css." },
          { id: "empty", text: "Warn the user if they submit an empty form", a: "js", why: "Reacting to a submit is behaviour: script.js." },
          { id: "faq", text: "Add an FAQ heading with two short paragraphs", a: "html", why: "New content belongs in index.html." },
          { id: "phone", text: "Stack the note cards in one column on phones", a: "css", why: "How the page adapts to a phone is part of the look: styles.css." }
        ],
        map: { role: "Turns the design into HTML, CSS and JavaScript.", link: "→ Commit and push to GitHub" } },
      { id: "m3", key: "GitHub", c: C.slate, title: "Collaborate with GitHub", type: "seq",
        milestone: "Team Collaboration Ready",
        idea: "Commit saves a snapshot on your computer, push uploads it, a pull request asks the team to review before merging.",
        takeaway: "Your team can work safely. Nothing reaches GitHub until you push, and nothing reaches main until it is reviewed and merged.",
        scenario: "Your co-founder Léa wants to add a “Save note” button without overwriting your work. Rebuild her workflow.",
        instr: "Tap Léa’s steps in the order she does them. A wrong tap costs a point.",
        start: "Which step comes first?", doneMsg: "Workflow complete: clone, edit, commit, push, pull request, merge.",
        poolDone: "All six steps placed.", seqEmpty: "Her workflow builds up here.", seqLabel: "Léa’s workflow so far",
        wrong: function (info) { return "first Léa needs to " + info.d.charAt(0).toLowerCase() + info.d.slice(1) + "."; },
        order: ["clone", "edit", "commit", "push", "pr", "merge"],
        shown: ["push", "clone", "merge", "commit", "pr", "edit"],
        info: {
          clone: { t: "Clone the repository", d: "Copy the repo from GitHub onto her computer" },
          edit: { t: "Edit the files", d: "Add the “Save note” button locally" },
          commit: { t: "Commit", d: "Save a snapshot with a short note" },
          push: { t: "Push", d: "Send her commits up to GitHub" },
          pr: { t: "Open a pull request", d: "Ask you to review the change" },
          merge: { t: "Merge", d: "Combine the approved change into main" }
        },
        mistakeQ: "What comes next in Léa’s workflow?",
        map: { role: "Stores the code and its history for the whole team.", link: "→ Connected to Vercel" } },
      { id: "m4", key: "Vercel", c: C.blue, title: "Launch your website", type: "choice", sim: true,
        milestone: "Website Live",
        idea: "Connect your GitHub repo to Vercel once: every push then updates the live site automatically.",
        takeaway: "NoteSwap is online. GitHub stores the code; Vercel turns it into a live site and redeploys on every push.",
        scenario: "NoteSwap’s code is on GitHub, but nobody can visit it yet. Make four decisions and watch the deployment move.",
        steps: [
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
        ],
        map: { role: "Builds the repo and hosts it at a public link.", link: "→ The live site calls Supabase" } },
      { id: "m5", key: "Supabase", c: C.berry, title: "Scale your product", type: "choice",
        milestone: "User Accounts Enabled",
        idea: "A static site forgets everyone. To remember users, add authentication and a database, such as Supabase.",
        takeaway: "Students can log in. Users and their notes live in a database on another computer, and logging in is just an API call that returns a token.",
        scenario: "NoteSwap is live. Then students write in: “Why are my saved notes gone when I reopen the tab?” and “Can I have my own account?”",
        steps: [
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
        ],
        map: { role: "Adds accounts and a database: the site remembers users.", link: "NoteSwap is a working platform" } }
    ]
  };

  /* ================= SESSION 02 · Nick Goh, Yellow Pages ================= */
  var S02 = {
    id: "s02", num: "02", route: "s02", storeKey: "edl-best-s02",
    title: "Building an AI Marketing Team", date: "30 October", speaker: "Nick Goh · Yellow Pages",
    cardSpeakers: "with Nick Goh · CMO, Yellow Pages Singapore",
    cardDesc: "NoteSwap needs a launch campaign. Build an AI marketing team in Claude: brief, validate, strategise, create and review.",
    eyebrow: "Session 02 · 30 October · Yellow Pages",
    lede: "NoteSwap is live. Now it needs a launch campaign, and you have no agency budget. Read the five ideas below, then build and run your own AI marketing team in five quick missions.",
    credits: "Speaker: Nick Goh, CEO of INSPIRO Consulting and CMO of Yellow Pages Singapore. In the session, a lite agentic workflow with Claude ran a fictional luxury handbag launch from brief to creative review.",
    ideasHint: "One per mission, in the order the work flows",
    mapTitle: "The handoff chain: who does what",
    prose: "Like a real agency, each role hands its work to the next, and you stay in the loop: nothing goes into production until you approve the strategy. A Claude Project, Skills, Connectors and Scheduled tasks are what turn that chain into a lite agentic workflow.",
    chain: [
      { label: "Step 1", tool: "Brief Writer", role: "Drafts the brief from Project context: goal, audience, budget, timing.", link: "→ Draft brief", color: C.violet[0] },
      { label: "Step 2", tool: "Brief Validator", role: "Critiques it in a new chat: objective, audience, message, metric.", link: "→ Verdict and top fixes", color: C.slate[0] },
      { label: "Step 3", tool: "Strategist", role: "Digests the validated brief and develops the Big Idea.", link: "→ Big Idea one-pager", color: C.blue[0] },
      { label: "Step 4", tool: "You", role: "Approve, and save the work to the knowledge base.", link: "→ Human sign-off", color: C.rose[0] },
      { label: "Step 5", tool: "Designer + Copywriter", role: "Key visuals via Higgsfield, plus messaging per channel.", link: "→ KVs and channel copy", color: C.amber[0] },
      { label: "Step 6", tool: "Reviewer", role: "Checks brand voice and that the work delivers the brief.", link: "→ Edits and sign-off", color: C.berry[0] }
    ],
    missions: [
      { id: "m1", key: "Claude setup", c: C.violet, title: "Set up your team", type: "sort",
        milestone: "Team Assembled",
        idea: "In Claude, a Project holds the shared knowledge, Skills are reusable roles, Connectors reach your tools and Scheduled tasks run work automatically.",
        takeaway: "Your AI team is set up. The Project is its shared memory, Skills are the roles, Connectors are the tools, Scheduled tasks are the automation.",
        scenario: "Following Nick Goh’s method, you build your marketing team inside Claude. First, decide which Claude feature does each job.",
        choices: [{ id: "project", label: "Project" }, { id: "skill", label: "Skill" }, { id: "connector", label: "Connector" }, { id: "schedule", label: "Scheduled" }],
        items: [
          { id: "kb", text: "Keep the brand guide and research files available in every chat", a: "project", why: "A Project’s context files are the team’s shared knowledge base." },
          { id: "brief", text: "Draft every brief with the same step-by-step instructions", a: "skill", why: "A Skill packages reusable instructions, like the Marketing Brief Builder." },
          { id: "gmail", text: "Read the latest “Marketing Brief” email in Gmail", a: "connector", why: "A Connector lets Claude reach your tools, such as Gmail." },
          { id: "daily", text: "Run the brief builder automatically every day", a: "schedule", why: "A Scheduled task runs the work on its own, like the session’s daily email trigger." },
          { id: "kv", text: "Generate key visuals with Higgsfield", a: "connector", why: "Higgsfield is plugged in as a Connector for the Designer." },
          { id: "score", text: "Score creative work against the brief, the same way every time", a: "skill", why: "The Creative Review Scorer is a Skill: same method, every time." }
        ] },
      { id: "m2", key: "Handoff chain", c: C.amber, title: "Run the handoff chain", type: "seq",
        milestone: "Workflow Mapped",
        idea: "Six roles hand work to each other: Brief Writer, Brief Validator, Strategist, you, Designer + Copywriter, Reviewer.",
        takeaway: "The work flows like a relay: brief, validation, Big Idea, your approval, production, review. You sit in the middle as the human in the loop.",
        scenario: "Your team has six roles. Each one hands its work to the next, like a relay.",
        instr: "Tap the six roles in the order the work flows. A wrong tap costs a point.",
        start: "Who starts?", doneMsg: "Chain complete: writer, validator, strategist, you, designer + copywriter, reviewer.",
        poolDone: "All six roles placed.", seqEmpty: "The chain builds up here.", seqLabel: "The handoff chain so far",
        wrong: function (info) { return "the next role is the " + info.t + ": " + info.d.charAt(0).toLowerCase() + info.d.slice(1) + "."; },
        order: ["writer", "validator", "strategist", "you", "design", "review"],
        shown: ["strategist", "review", "writer", "you", "validator", "design"],
        info: {
          writer: { t: "Brief Writer", d: "Drafts the brief from Project context" },
          validator: { t: "Brief Validator", d: "Critiques it in a new chat, with fresh eyes" },
          strategist: { t: "Strategist", d: "Digests the validated brief and shapes the Big Idea" },
          you: { t: "You", d: "Approve and save to the knowledge base" },
          design: { t: "Designer + Copywriter", d: "Create key visuals and channel messaging" },
          review: { t: "Reviewer", d: "Checks brand voice and the brief" }
        },
        mistakeQ: "Which role comes next in the chain?" },
      { id: "m3", key: "Brief Validator", c: C.slate, title: "Validate the brief", type: "sort",
        milestone: "Brief Validated",
        idea: "Critique the brief in a new chat, with fresh eyes: one clear objective, a defined audience, one message, a measurable metric.",
        takeaway: "A good validator checks objective, audience, message and metric, then returns a verdict with the top fixes. Fresh eyes catch what the writer can’t.",
        scenario: "Your Brief Writer has drafted the NoteSwap launch brief. You open a new chat and act as the Brief Validator: fresh eyes, no attachment to the draft.",
        choices: [{ id: "keep", label: "Keep" }, { id: "flag", label: "Flag" }],
        items: [
          { id: "obj", text: "Objective: 2,000 ESSEC student sign-ups before the January exams.", a: "keep", why: "One clear, measurable objective." },
          { id: "aud", text: "Audience: everyone.", a: "flag", why: "Too broad: name who you are talking to, such as first-year Master’s students." },
          { id: "msg", text: "Message: NoteSwap is fast, free, social, secure and fun.", a: "flag", why: "Five messages is no message: keep one single-minded idea." },
          { id: "kpi", text: "Success metric: go viral.", a: "flag", why: "Not measurable: a metric needs a definition, a data source and a baseline." },
          { id: "budget", text: "Budget: S$1,500 [to confirm].", a: "keep", why: "Marking an unknown as [to confirm] is right: never invent missing facts." },
          { id: "chan", text: "Channels: Instagram for awareness, campus ambassadors for sign-ups.", a: "keep", why: "Each channel is tied to an objective." }
        ] },
      { id: "m4", key: "Strategist + Copywriter", c: C.blue, title: "Shape the message", type: "choice",
        milestone: "Big Idea Ready",
        idea: "Missing facts stay [to confirm], never invented. The Strategist turns the brief into one Big Idea; the copy grows from one core promise.",
        takeaway: "The Strategist turns the validated brief into one Big Idea; the Copywriter builds the messaging from one core promise and adapts it per channel. Unknowns stay [to confirm].",
        scenario: "The brief is validated. Your Strategist and Copywriter take over.",
        steps: [
          { q: "The brief doesn’t say when the campaign starts. What should the Brief Writer do?", correct: 1,
            options: [{ label: "Invent a likely date so the brief looks complete", why: "An invented fact spreads to every later step as if it were true." },
                      { label: "Mark it [to confirm] and list it as an open question", why: "Gaps are flagged, never filled with guesses: that is how the briefs in the session were built." },
                      { label: "Leave the field out", why: "Dropping it silently hides the gap from the people who must fill it." }] },
          { q: "The validated brief reaches the Strategist. What does the Strategist deliver?", correct: 0,
            options: [{ label: "A Big Idea one-pager", why: "The Strategist digests the brief and develops the Big Idea for the whole team." },
                      { label: "The final Instagram captions", why: "That is the Copywriter’s job, later in the chain." },
                      { label: "The key visuals", why: "That is the Designer’s job, after you approve the strategy." }] },
          { q: "The Copywriter builds the messaging hierarchy. What comes first?", correct: 2,
            options: [{ label: "Hashtags for each platform", why: "Hashtags come last, when the copy is adapted per channel." },
                      { label: "A list of every feature, in any order", why: "Features become proof points under a promise, not the top of the hierarchy." },
                      { label: "One core promise, then supporting messages, proof points and a call to action", why: "One promise at the top keeps every message, on every channel, pulling the same way." }] }
        ] },
      { id: "m5", key: "Designer + Reviewer", c: C.berry, title: "Create and review", type: "choice",
        milestone: "Campaign Ready",
        idea: "Score creative against the brief, not taste. Never fake a real person’s likeness or publish an unverified claim.",
        takeaway: "Your campaign is ready for sign-off. Judge creative against the brief, respect real people’s likeness, and keep every claim verified.",
        scenario: "Your Designer creates key visuals with Higgsfield, and your Reviewer gets the last word before anything goes out.",
        steps: [
          { q: "A teammate asks the AI to paste a famous celebrity’s face onto your campaign model. What’s the right call?", correct: 2,
            options: [{ label: "Do it: it’s only for a class project", why: "A realistic image of a real person can be taken as genuine once it leaves the room." },
                      { label: "Do it, but blur the face a little", why: "A blurred likeness still borrows a real person’s identity without consent." },
                      { label: "Use an invented model, or real photos you have the rights to", why: "In the session, Claude declined this swap: it would imply an endorsement the person never gave." }] },
          { q: "The Creative Review Scorer compared visuals for the same brief. Which kind scored higher?", correct: 1,
            options: [{ label: "A wide desert-sunset shot with a strong headline", why: "It scored lower: pretty but generic, with the idea living only in the headline." },
                      { label: "A close-up of a hand on the bag’s clasp", why: "It scored higher (6.7/10): a desire-led moment that shows the craft, so the idea is visible in the picture." },
                      { label: "Both scored the same", why: "They didn’t: the close-up beat the desert shots." }] },
          { q: "What does the Reviewer check before sign-off?", correct: 0,
            options: [{ label: "Brand voice, and that the work delivers the brief and the Big Idea", why: "The Reviewer is the brand’s last line of defence." },
                      { label: "Only spelling and grammar", why: "Too narrow: the Reviewer checks the work against the brand and the brief." },
                      { label: "How many likes it will get", why: "Nobody can check that before launch; fit with the brief can be checked." }] }
        ] }
    ]
  };

  var SESSIONS = { s01: S01, s02: S02 };
  var ROUTES = { "#/session": "s01", "#/s01": "s01", "#/s02": "s02" };

  /* ================= GAME STATE ================= */
  function blankMission(m) {
    if (m.type === "pick") return { tapped: {} };
    if (m.type === "sort") return { ans: {} };
    if (m.type === "seq") return { seq: [], wrong: [], flash: null };
    return { p: [], cur: 0 };
  }
  function blankSession(S) { var g = {}; S.missions.forEach(function (m) { g[m.id] = blankMission(m); }); return g; }
  function loadBest(S) { try { var v = parseInt(window.localStorage.getItem(S.storeKey), 10); return isNaN(v) ? null : v; } catch (e) { return null; } }
  function saveBest(S, v) { try { window.localStorage.setItem(S.storeKey, String(v)); } catch (e) {} }
  function missionMax(m) {
    if (m.type === "pick") return m.items.filter(function (x) { return x.good; }).length;
    if (m.type === "sort") return m.items.length;
    if (m.type === "seq") return m.order.length;
    return m.steps.length;
  }

  var state = { view: "home", g: {}, best: {}, msg: {} };
  Object.keys(SESSIONS).forEach(function (k) { state.g[k] = blankSession(SESSIONS[k]); state.best[k] = loadBest(SESSIONS[k]); });

  function evalMission(m, s) {
    var max = missionMax(m);
    if (m.type === "pick") {
      var good = 0, bad = 0;
      m.items.forEach(function (x) { if (s.tapped[x.id]) { if (x.good) good++; else bad++; } });
      return { done: good === max, score: Math.max(0, max - bad), max: max, progress: good + " of " + max + " found" };
    }
    if (m.type === "sort") {
      var ans = 0, ok = 0;
      m.items.forEach(function (x) { if (s.ans[x.id]) { ans++; if (s.ans[x.id] === x.a) ok++; } });
      return { done: ans === max, score: ok, max: max, progress: ans + " of " + max + " answered" };
    }
    if (m.type === "seq") return { done: s.seq.length === max, score: Math.max(0, max - s.wrong.length), max: max, progress: s.seq.length + " of " + max + " placed" };
    var k = 0; s.p.forEach(function (p, i) { if (p === m.steps[i].correct) k++; });
    return { done: s.p.length === max, score: k, max: max, progress: s.p.length + " of " + max + " decided" };
  }
  function evalSession(S) {
    var g = state.g[S.id], r = S.missions.map(function (m) { return evalMission(m, g[m.id]); });
    var total = 0, doneCount = 0, maxTotal = 0;
    r.forEach(function (x) { maxTotal += x.max; if (x.done) { total += x.score; doneCount++; } });
    return { r: r, total: total, doneCount: doneCount, allDone: doneCount === r.length, maxTotal: maxTotal };
  }
  function afterChange(S) {
    var e = evalSession(S), b = state.best[S.id];
    if (e.allDone && (b == null || e.total > b)) { state.best[S.id] = e.total; saveBest(S, e.total); }
    render();
  }
  function findMission(el) {
    var S = SESSIONS[el.dataset.s]; if (!S) return null;
    var m = S.missions.filter(function (x) { return x.id === el.dataset.m; })[0];
    return m ? { S: S, m: m, s: state.g[S.id][m.id] } : null;
  }

  /* ================= ACTIONS ================= */
  var actions = {
    pick: function (el) {
      var f = findMission(el); if (!f) return;
      var x = f.m.items.filter(function (i) { return i.id === el.dataset.id; })[0];
      if (!x || f.s.tapped[x.id] || evalMission(f.m, f.s).done) return;
      f.s.tapped[x.id] = true;
      state.msg[f.S.id + f.m.id] = x.good ? { ok: true, t: "Yes: “" + x.tag + "” is an ingredient." } : { ok: false, t: "−1 point. " + x.why };
      afterChange(f.S);
    },
    sort: function (el) {
      var f = findMission(el); if (!f || f.s.ans[el.dataset.id]) return;
      f.s.ans[el.dataset.id] = el.dataset.c; afterChange(f.S);
    },
    seq: function (el) {
      var f = findMission(el); if (!f) return;
      var id = el.dataset.id, seq = f.s.seq;
      if (seq.length === f.m.order.length || seq.indexOf(id) >= 0) return;
      var expected = f.m.order[seq.length], key = f.S.id + f.m.id;
      if (id === expected) {
        seq.push(id); f.s.flash = null;
        state.msg[key] = { ok: true, t: "Step " + seq.length + ": " + f.m.info[id].t + ". " + f.m.info[id].d + "." };
      } else {
        f.s.wrong.push({ tapped: id, expected: expected }); f.s.flash = id;
        state.msg[key] = { ok: false, t: "−1 point. Not yet: " + f.m.wrong(f.m.info[expected]) };
      }
      afterChange(f.S);
    },
    choose: function (el) {
      var f = findMission(el); if (!f || f.s.p[f.s.cur] != null) return;
      f.s.p[f.s.cur] = parseInt(el.dataset.i, 10); afterChange(f.S);
    },
    next: function (el) {
      var f = findMission(el); if (!f) return;
      if (f.s.cur < f.m.steps.length - 1) f.s.cur++;
      afterChange(f.S);
      focusSoon('[data-act="choose"][data-s="' + f.S.id + '"][data-m="' + f.m.id + '"]');
    },
    jump: function (el) {
      var t = document.getElementById(el.dataset.target);
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    },
    retry: function (el) {
      var S = SESSIONS[el.dataset.s]; if (!S) return;
      state.g[S.id] = blankSession(S);
      Object.keys(state.msg).forEach(function (k) { if (k.indexOf(S.id) === 0) delete state.msg[k]; });
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    },
    like: function () { likeSite(); }
  };

  /* ================= HELPERS ================= */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(path, size, sw) { return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"></path></svg>'; }
  var LOCK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>';
  function focusSoon(sel) { setTimeout(function () { var el = document.querySelector(sel + ":not([disabled])"); if (el) el.focus({ preventScroll: true }); }, 0); }
  function attrs(S, m) { return ' data-s="' + S.id + '" data-m="' + m.id + '"'; }
  function chipRow(S) {
    return S.missions.map(function (m, i) {
      return (i > 0 ? '<span class="tarrow" aria-hidden="true">' + icon("M9 6l6 6-6 6", 12, 2.4) + "</span>" : "") +
        '<span class="tchip" style="background:' + m.c[1] + ";color:" + m.c[0] + '"><span class="tdot" style="background:' + m.c[0] + '"></span>' + esc(m.key) + "</span>";
    }).join("");
  }

  /* ================= HOME ================= */
  function sessionCard(S, isNew) {
    var e = evalSession(S), best = state.best[S.id];
    var badge = e.allDone ? "Completed" : (e.doneCount > 0 ? e.doneCount + " of 5 done" : (isNew ? "New" : "Available"));
    var cta = e.doneCount === 0 ? "Start" : (e.allDone ? "Play again" : "Continue");
    return '<article class="session-card" aria-labelledby="' + S.id + '-h">' +
      '<div class="card-top"><span class="num">Session ' + S.num + " · " + esc(S.date) + '</span><span class="badge badge-avail">' + badge + '</span></div>' +
      '<div class="stack g8"><h3 class="h2" id="' + S.id + '-h">' + esc(S.title) + '</h3><p class="hint">' + esc(S.cardSpeakers) + '</p></div>' +
      '<p class="muted">' + esc(S.cardDesc) + '</p>' +
      '<div class="tchips" aria-label="The five missions, in order">' + chipRow(S) + '</div>' +
      '<div class="card-foot"><div class="stack g4"><span class="ps-score">' + e.total + " / " + e.maxTotal + ' points</span>' +
        '<span class="hint">' + (best == null ? "No best score yet" : "Your best: " + best + " / " + e.maxTotal) + '</span></div>' +
        '<a class="btn btn-primary" href="#/' + S.route + '">' + cta + '</a></div>' +
    '</article>';
  }
  function viewHome() {
    return '' +
      '<div class="wrap"><section class="hero-rose fade" aria-labelledby="hero-h"><div class="stack g16">' +
        '<p class="eyebrow">ESSEC · Digital Platforms</p>' +
        '<h1 id="hero-h"><span class="wordmark" style="display:block">digital lab</span><span class="hero-tag" style="display:block">Learn by Building. Master by Doing.</span></h1>' +
        '<p class="lede">One page per guest speaker session. Read the key ideas, then play five quick missions that put them to work. Every answer gets instant feedback.</p>' +
        '<span class="signature"><span class="sig-dot" aria-hidden="true">EG</span>A project by <b>Eva Godes Girard</b></span>' +
        '<div class="hero-actions"><button class="btn btn-primary btn-lg" type="button" data-act="jump" data-target="sessions">Choose a session ' + icon("M12 5v14M6 13l6 6 6-6", 18) + '</button>' +
        '<span class="meta">2 sessions · 10 missions · about 15 minutes each</span></div>' +
      '</div></section></div>' +
      '<div style="height:56px"></div>' +
      '<section class="wrap section" id="sessions" aria-labelledby="sessions-h" style="scroll-margin-top:90px">' +
        '<h2 class="label" id="sessions-h" style="margin-bottom:16px">Sessions</h2>' +
        '<div class="session-grid">' + sessionCard(S01, false) + sessionCard(S02, true) +
          '<article class="session-card is-locked wide" aria-labelledby="s03-h">' +
            '<div class="lock-ico" aria-hidden="true">' + LOCK + '</div>' +
            '<div class="stack g4" style="flex:1"><span class="num">Session 03</span><h3 class="h3" id="s03-h">Coming soon</h3><p class="muted small">Opens after the next guest speaker session.</p></div>' +
            '<span class="badge badge-lock">Locked</span>' +
          '</article>' +
        '</div>' +
      '</section>' +
      '<section class="wrap section" id="wall" aria-labelledby="wall-h">' + wallHtml() + '</section>';
  }

  /* ================= MISSIONS ================= */
  function cardHead(S, m, i, r) {
    return '<div class="mcard-head"><span class="tool-tag" style="background:' + m.c[1] + ";color:" + m.c[0] + '">0' + (i + 1) + " · " + esc(m.key) + '</span>' +
      '<span class="score-chip' + (r.done ? " is-done" : "") + '">' + (r.done ? r.score + " / " + r.max + " pts" : r.progress) + '</span></div>' +
      '<h3 class="m-title" id="' + S.id + m.id + '-h">' + esc(m.title) + '</h3>' +
      '<p class="m-scn">' + esc(m.scenario) + '</p>' + (m.instr ? '<p class="m-instr">' + esc(m.instr) + '</p>' : "");
  }
  function doneStrip(m, r) {
    if (!r.done) return "";
    return '<div class="done-strip fade" style="background:' + m.c[1] + '"><span class="done-ico" aria-hidden="true" style="background:' + m.c[0] + '">' + icon(CHECK, 14, 3) + '</span>' +
      '<div class="stack g4"><span class="done-k" style="color:' + m.c[0] + '">Milestone · ' + esc(m.milestone) + '</span><span class="done-t">' + esc(m.takeaway) + '</span></div></div>';
  }
  function msgLine(S, m, fallback) {
    var mm = state.msg[S.id + m.id];
    return '<p class="msg ' + (mm ? (mm.ok ? "ok" : "bad") : "info") + '" aria-live="polite">' + esc(mm ? mm.t : fallback) + '</p>';
  }
  function bodyPick(S, m, s, r) {
    var items = m.items.map(function (x) {
      var t = !!s.tapped[x.id];
      return '<button class="tap' + (t ? (x.good ? " is-ok" : " is-bad") : "") + '" type="button" data-act="pick"' + attrs(S, m) + ' data-id="' + x.id + '"' + (t || r.done ? " disabled" : "") + '>' +
        '<span>' + esc(x.text) + '</span>' + (t ? '<span class="tap-tag">' + (x.good ? "✓ " + esc(x.tag) : "✕ Vague") + '</span>' : "") + '</button>';
    }).join("");
    return '<div class="tap-grid" role="group" aria-labelledby="' + S.id + m.id + '-h">' + items + '</div>' + msgLine(S, m, r.done ? m.doneMsg : m.start);
  }
  function labelOf(m, id) { for (var i = 0; i < m.choices.length; i++) { if (m.choices[i].id === id) return m.choices[i].label; } return "—"; }
  function bodySort(S, m, s) {
    return '<ul class="sort-list">' + m.items.map(function (x) {
      var a = s.ans[x.id], answered = !!a, ok = a === x.a, rid = S.id + m.id + "-" + x.id;
      var btns = m.choices.map(function (c) {
        var on = a === c.id;
        var cls = "segbtn" + (m.mono ? "" : " plain") + (answered && c.id === x.a ? " is-correct" : "") + (answered && on && c.id !== x.a ? " is-wrong" : "");
        return '<button class="' + cls + '" type="button" data-act="sort"' + attrs(S, m) + ' data-id="' + x.id + '" data-c="' + c.id + '" aria-pressed="' + on + '"' + (answered ? " disabled" : "") + '>' + esc(c.label) + '</button>';
      }).join("");
      return '<li class="sort-item' + (answered ? (ok ? " is-ok" : " is-bad") : "") + '"><p class="sort-text" id="' + rid + '">' + esc(x.text) + '</p>' +
        '<div class="segctl" role="group" aria-labelledby="' + rid + '">' + btns + '</div>' +
        (answered ? '<p class="sort-res ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? "Correct. " : "Not quite: ") + esc(x.why) + '</p>' : "") + '</li>';
    }).join("") + '</ul>';
  }
  function bodySeq(S, m, s, r) {
    var pool = m.shown.filter(function (id) { return s.seq.indexOf(id) < 0; }).map(function (id) {
      return '<button class="tap' + (s.flash === id ? " is-flash" : "") + '" type="button" data-act="seq"' + attrs(S, m) + ' data-id="' + id + '">' +
        '<span style="font-weight:600">' + esc(m.info[id].t) + '</span><span class="hint">' + esc(m.info[id].d) + '</span></button>';
    }).join("");
    var seq = s.seq.length ? s.seq.map(function (id, i) {
      return '<li class="seq-item"><span class="seq-n" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(m.info[id].t) + '</span></li>';
    }).join("") : '<li class="seq-empty">' + esc(m.seqEmpty) + '</li>';
    return '<div class="seq-wrap"><div class="seq-pool" role="group" aria-label="Steps to place">' + pool + (r.done ? '<p class="hint">' + esc(m.poolDone) + '</p>' : "") + '</div>' +
      '<ol class="seq" aria-label="' + esc(m.seqLabel) + '">' + seq + '</ol></div>' + msgLine(S, m, r.done ? m.doneMsg : m.start);
  }
  function simPanel(s) {
    var r = s.p.length;
    var n2cls = "node" + (r >= 3 ? " is-done" : (r >= 1 ? " is-active" : ""));
    var n2 = r >= 3 ? "Deployed" : (r === 2 ? "Repo imported" : (r === 1 ? "Signed in" : "Not connected"));
    var site = r >= 3
      ? '<span class="site-name">NoteSwap</span><span class="site-btn" style="background:' + (r >= 4 ? "#B45309" : "#3A2228") + '">Share your notes</span><span class="site-ver">' + (r >= 4 ? "Version 2 · after your push" : "Version 1") + '</span>'
      : '<span class="site-ver">Live site: nothing deployed yet</span>';
    var arrow = '<span class="pipe-arrow" aria-hidden="true">' + icon(ARROW, 16, 2.2) + '</span>';
    return '<div class="sim" aria-label="Deployment simulation"><div class="sim-bar"><span class="sim-url">' + (r >= 3 ? "noteswap.vercel.app (simulated)" : "vercel.com/new") + '</span><span class="sim-tag">Simulation</span></div>' +
      '<div class="pipe"><div class="node is-done"><span class="node-name">GitHub</span><span class="node-state">' + (r >= 4 ? "New push received" : "Code pushed") + '</span></div>' + arrow +
      '<div class="' + n2cls + '"><span class="node-name">Vercel</span><span class="node-state">' + n2 + '</span></div>' + arrow +
      '<div class="node' + (r >= 3 ? " is-done" : "") + '"><span class="node-name">Live site</span><span class="node-state">' + (r >= 4 ? "Updated automatically" : (r >= 3 ? "Live" : "Not deployed")) + '</span></div></div>' +
      '<div class="site">' + site + '</div></div>';
  }
  function bodyChoice(S, m, s) {
    var st = m.steps[s.cur], picked = s.p[s.cur], rev = picked != null, ok = rev && picked === st.correct, qid = S.id + m.id + "-q";
    var opts = st.options.map(function (o, i) {
      var cls = "opt" + (rev && i === st.correct ? " is-correct" : "") + (rev && i === picked && i !== st.correct ? " is-wrong" : "");
      return '<button class="' + cls + '" type="button" data-act="choose"' + attrs(S, m) + ' data-i="' + i + '"' + (rev ? " disabled" : "") + '>' +
        '<span class="opt-key" aria-hidden="true">' + KEYS[i] + '</span><span class="opt-label">' + esc(o.label) + '</span></button>';
    }).join("");
    var fb = "";
    if (rev) {
      var text = ok ? st.options[st.correct].why : st.options[picked].why + " Better: " + st.options[st.correct].label + ". " + st.options[st.correct].why;
      fb = '<div class="feedback fade ' + (ok ? "is-ok" : "is-bad") + '"><span class="fb-ico" aria-hidden="true">' + icon(ok ? CHECK : CROSS, 14, 3) + '</span>' +
        '<div class="stack g4"><p class="fb-title">' + (ok ? "Correct" : "Not quite") + '</p><p class="fb-text">' + esc(text) + '</p></div></div>';
      if (s.cur < m.steps.length - 1) fb += '<div><button class="btn btn-primary" type="button" data-act="next"' + attrs(S, m) + '>Next decision</button></div>';
    }
    return (m.sim ? simPanel(s) : "") +
      '<div class="stack g8"><span class="label">Decision ' + (s.cur + 1) + " of " + m.steps.length + '</span><p class="q-sm" id="' + qid + '">' + esc(st.q) + '</p></div>' +
      '<div class="opts" role="group" aria-labelledby="' + qid + '">' + opts + '</div>' +
      '<div aria-live="polite" class="stack g12">' + fb + '</div>';
  }
  function missionCard(S, m, i, r) {
    var s = state.g[S.id][m.id];
    var body = m.type === "pick" ? bodyPick(S, m, s, r) : m.type === "sort" ? bodySort(S, m, s) : m.type === "seq" ? bodySeq(S, m, s, r) : bodyChoice(S, m, s);
    return '<article class="mcard" id="' + S.id + '-' + m.id + '" aria-labelledby="' + S.id + m.id + '-h">' + cardHead(S, m, i, r) + body + doneStrip(m, r) + '</article>';
  }

  /* ================= RESULTS ================= */
  function mistakes(S) {
    var out = [], g = state.g[S.id];
    S.missions.forEach(function (m, i) {
      var s = g[m.id];
      function add(o) { o.m = m; o.i = i; out.push(o); }
      if (m.type === "pick") m.items.forEach(function (x) { if (!x.good && s.tapped[x.id]) add({ q: "A vague line in your prompt", yours: "“" + x.text + "”", correct: "Leave it out", why: x.why }); });
      if (m.type === "sort") m.items.forEach(function (x) { var a = s.ans[x.id]; if (a && a !== x.a) add({ q: "“" + x.text + "”", yours: labelOf(m, a), correct: labelOf(m, x.a), why: x.why }); });
      if (m.type === "seq") s.wrong.forEach(function (w) { add({ q: m.mistakeQ, yours: m.info[w.tapped].t, correct: m.info[w.expected].t, why: m.info[w.expected].d + "." }); });
      if (m.type === "choice") s.p.forEach(function (p, j) { var st = m.steps[j]; if (p !== st.correct) add({ q: st.q, yours: st.options[p].label, correct: st.options[st.correct].label, why: st.options[st.correct].why }); });
    });
    return out;
  }
  function results(S, e) {
    var best = state.best[S.id], pct = e.total / e.maxTotal;
    var bestShort = best == null ? "No best score yet" : "Best " + best + " / " + e.maxTotal;
    var verdict = pct >= 0.9 ? "Excellent: you master the whole chain." : (pct >= 0.7 ? "A strong result. Open your mistakes below to polish the last details." : "Good start. Review your mistakes, then try again to beat your best.");
    var nodes = S.chain ? S.chain : S.missions.map(function (m, i) {
      var r = e.r[i];
      return { label: "0" + (i + 1) + " · " + (r.done ? r.score + "/" + r.max : "to do"), tool: m.key, role: m.map.role, link: m.map.link, color: m.c[0] };
    });
    var map = nodes.map(function (n) {
      return '<li class="lm-node" style="border-top-color:' + n.color + '"><span class="label" style="color:' + n.color + '">' + esc(n.label) + '</span>' +
        '<span class="lm-tool">' + esc(n.tool) + '</span><span class="lm-role">' + esc(n.role) + '</span><span class="lm-link">' + esc(n.link) + '</span></li>';
    }).join("");
    var mk = mistakes(S), mkHtml = "";
    if (e.allDone && mk.length) {
      mkHtml = '<details class="more"><summary>Review my mistakes (' + mk.length + ')</summary><div class="stack g12" style="padding:0 16px 16px">' +
        mk.map(function (x) {
          return '<div class="stack g8" style="border-top:1px solid #EFDFDC;padding-top:12px"><span class="tool-tag" style="background:' + x.m.c[1] + ";color:" + x.m.c[0] + '">0' + (x.i + 1) + " · " + esc(x.m.key) + '</span>' +
            '<p style="font-weight:600">' + esc(x.q) + '</p><div class="ans-grid"><div class="ans bad"><span class="ans-k">Your answer</span><span>' + esc(x.yours) + '</span></div>' +
            '<div class="ans ok"><span class="ans-k">Better answer</span><span>' + esc(x.correct) + '</span></div></div><p class="muted small">' + esc(x.why) + '</p></div>';
        }).join("") + '</div></details>';
    }
    return '<section class="block" id="results" aria-labelledby="res-h"><div class="card stack g24">' +
      '<div class="mcard-head"><h2 class="h2" id="res-h">' + (e.allDone ? "Your result" : "Your progress") + '</h2><span class="ps-best">' + bestShort + '</span></div>' +
      (e.allDone
        ? '<div class="score-row"><span class="score-xl">' + e.total + '</span><span class="score-unit">/ ' + e.maxTotal + '</span></div><p class="muted">' + verdict + '</p>'
        : '<p class="muted">Finish all five missions to see your final score. ' + e.doneCount + ' of 5 done so far.</p>') +
      '<div class="stack g12"><p class="label">' + esc(S.mapTitle) + '</p><ol class="lmap' + (nodes.length === 6 ? " six" : "") + '">' + map + '</ol>' +
      '<p class="prose">' + esc(S.prose) + '</p></div>' + mkHtml +
      '<div class="actions"><button class="btn btn-primary" type="button" data-act="retry" data-s="' + S.id + '">Try Again</button><a class="btn btn-secondary" href="#/">Back to home</a></div>' +
      '</div></section>';
  }

  /* ================= SESSION PAGE ================= */
  function viewSession(S) {
    var e = evalSession(S), best = state.best[S.id];
    var jumps = S.missions.map(function (m, i) {
      var d = e.r[i].done;
      return '<button class="jump" type="button" data-act="jump" data-target="' + S.id + '-' + m.id + '" style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:' + (d ? m.c[1] : "#FFFFFF") + ";color:" + m.c[0] + ";border:1px solid " + (d ? m.c[1] : "#EFDFDC") + '">' +
        (d ? '<span class="jump-mark" aria-hidden="true" style="background:' + m.c[0] + '">' + icon(CHECK, 10, 3.4) + '</span>' : "") + "0" + (i + 1) + " " + esc(m.key) + '</button>';
    }).join("") + '<button class="jump" type="button" data-act="jump" data-target="results" style="display:inline-flex;align-items:center;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:#FFFFFF;color:#3A2228;border:1px solid #EFDFDC">Results</button>';
    var ideas = S.missions.map(function (m, i) {
      return '<li class="tk" style="border-top-color:' + m.c[0] + '"><span class="tk-n" style="color:' + m.c[0] + '">0' + (i + 1) + " · " + esc(m.key) + '</span><span class="tk-t">' + esc(m.idea) + '</span></li>';
    }).join("");
    var cards = S.missions.map(function (m, i) { return missionCard(S, m, i, e.r[i]); }).join("");
    return '' +
      '<div class="progress-strip"><div class="wrap ps-in"><nav class="ps-jump" aria-label="Jump to a mission">' + jumps + '</nav>' +
        '<span class="ps-score" aria-live="polite">' + e.total + " / " + e.maxTotal + '</span><span class="ps-best">' + (best == null ? "No best score yet" : "Best " + best + " / " + e.maxTotal) + '</span></div></div>' +
      '<div class="wrap">' +
        '<section class="s-hero" aria-labelledby="s-h"><p class="eyebrow">' + esc(S.eyebrow) + '</p><h1 class="h1-md" id="s-h">' + esc(S.title) + '</h1>' +
          '<p class="lede">' + esc(S.lede) + '</p><p class="hint">' + S.credits + '</p></section>' +
        '<section class="block" aria-labelledby="ideas-h"><div class="block-h"><h2 class="h3" id="ideas-h">Five ideas to remember</h2><span class="hint">' + esc(S.ideasHint) + '</span></div><ol class="tk-grid">' + ideas + '</ol></section>' +
        '<section class="block" aria-labelledby="missions-h"><div class="block-h"><h2 class="h3" id="missions-h">Five missions</h2><span class="hint">Feedback on every tap. Your best score is saved on this device.</span></div>' +
          '<div class="mlist">' + cards + '</div></section>' +
        results(S, e) +
        '<section class="block" id="wall" aria-labelledby="wall-h" style="padding-bottom:72px">' + wallHtml() + '</section>' +
      '</div>';
  }

  function viewSoon() {
    return '<section class="wrap page fade"><div class="card locked-card"><span class="lock-xl" aria-hidden="true">' + LOCK + '</span>' +
      '<p class="eyebrow">Session 03</p><h1 class="h1-md">Coming soon</h1>' +
      '<p class="lede" style="max-width:460px">This page opens after the next guest speaker session, with the same format: five ideas to remember, then five quick missions.</p>' +
      '<div class="actions" style="justify-content:center"><a class="btn btn-primary" href="#/s02">Go to Session 02</a><a class="btn btn-secondary" href="#/">Back to home</a></div></div></section>';
  }

  /* ================= LIKES & COMMENTS (Supabase) ================= */
  var wall = { status: "off", likes: 0, comments: [], liked: (function () { try { return localStorage.getItem(LIKED_KEY) === "1"; } catch (e) { return false; } })(),
    name: "", msg: "", sending: false, formMsg: null };
  function sbHeaders(extra) {
    var h = { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" };
    if (SUPABASE_ANON_KEY.indexOf("eyJ") === 0) h.Authorization = "Bearer " + SUPABASE_ANON_KEY;
    for (var k in extra) h[k] = extra[k];
    return h;
  }
  function sbBase() { return SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/"; }
  function loadWall() {
    if (!(SUPABASE_URL && SUPABASE_ANON_KEY)) { wall.status = "off"; return; }
    wall.status = "loading"; render();
    Promise.all([
      fetch(sbBase() + "likes?select=id", { headers: sbHeaders({ Prefer: "count=exact", "Range-Unit": "items", Range: "0-0" }) }).then(function (r) {
        if (!r.ok && r.status !== 206 && r.status !== 416) throw new Error("likes " + r.status);
        var cr = r.headers.get("Content-Range") || ""; var n = parseInt(cr.split("/")[1], 10); return isNaN(n) ? 0 : n;
      }),
      fetch(sbBase() + "comments?select=name,message,created_at&order=created_at.desc&limit=50", { headers: sbHeaders({}) }).then(function (r) {
        if (!r.ok) throw new Error("comments " + r.status); return r.json();
      })
    ]).then(function (res) { wall.likes = res[0]; wall.comments = res[1]; wall.status = "ready"; render(); })
      .catch(function () { wall.status = "error"; render(); });
  }
  function likeSite() {
    if (wall.liked || wall.status !== "ready") return;
    wall.liked = true; wall.likes += 1; try { localStorage.setItem(LIKED_KEY, "1"); } catch (e) {}
    render();
    fetch(sbBase() + "likes", { method: "POST", headers: sbHeaders({ Prefer: "return=minimal" }), body: "{}" })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); })
      .catch(function () { wall.liked = false; wall.likes -= 1; try { localStorage.removeItem(LIKED_KEY); } catch (e) {} render(); });
  }
  function sendComment() {
    var name = wall.name.trim(), msg = wall.msg.trim();
    if (!name || !msg) { wall.formMsg = { ok: false, t: "Add your name and a message first." }; render(); return; }
    wall.sending = true; render();
    fetch(sbBase() + "comments", { method: "POST", headers: sbHeaders({ Prefer: "return=minimal" }), body: JSON.stringify({ name: name.slice(0, 40), message: msg.slice(0, 280) }) })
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
    if (wall.status === "off") return '<div class="wall">' + left + '<p class="notice">Likes and comments are coming soon.</p></div><div></div></div>';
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

  /* ================= RENDER & ROUTING ================= */
  var app = document.getElementById("app");
  function render() {
    var active = document.activeElement, key = null, fieldId = null, selStart = 0, selEnd = 0;
    if (active && active.dataset && active.dataset.field) { fieldId = active.id; selStart = active.selectionStart; selEnd = active.selectionEnd; }
    if (active && active.dataset && active.dataset.act) {
      key = '[data-act="' + active.dataset.act + '"]';
      ["s", "m", "id", "c", "i"].forEach(function (k) { if (active.dataset[k] != null) key += '[data-' + k + '="' + active.dataset[k] + '"]'; });
    }
    var S = SESSIONS[state.view];
    app.innerHTML = S ? viewSession(S) : (state.view === "soon" ? viewSoon() : viewHome());
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.dataset.nav === state.view;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (key) { var el = app.querySelector(key); if (el && !el.disabled) el.focus({ preventScroll: true }); }
    if (fieldId) { var f = document.getElementById(fieldId); if (f) { f.focus({ preventScroll: true }); try { f.setSelectionRange(selStart, selEnd); } catch (e) {} } }
  }
  function route() {
    var h = window.location.hash, view = "home";
    Object.keys(ROUTES).forEach(function (r) { if (h.indexOf(r) === 0) view = ROUTES[r]; });
    if (h.indexOf("#/soon") === 0) view = "soon";
    var changed = view !== state.view;
    state.view = view;
    render();
    if (changed) window.scrollTo(0, 0);
    var S = SESSIONS[view];
    document.title = S ? "Session " + S.num + " · " + S.title + " · ESSEC Digital Lab" : (view === "soon" ? "Coming soon · ESSEC Digital Lab" : "ESSEC Digital Lab · Eva Godes Girard");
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
  state.view = "";
  route();
  setTimeout(loadWall, 0);
})();
