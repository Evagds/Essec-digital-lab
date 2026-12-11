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

  /* ================= SESSION 03 · Cindy Leong, LinkedIn ================= */
  var S03 = {
    id: "s03", num: "03", route: "s03", storeKey: "edl-best-s03-v2",
    title: "Connect & Influence Through LinkedIn", date: "13 November", speaker: "Cindy Leong · LinkedIn",
    cardSpeakers: "with Cindy Leong · Head of Scaled Agency Growth, APAC, LinkedIn Marketing Solutions",
    cardDesc: "Sell NoteSwap for Campus to universities: reach the whole buying group, get cited by AI, pick the right ad.",
    eyebrow: "Session 03 · 13 November · LinkedIn",
    lede: "NoteSwap now sells “NoteSwap for Campus” to universities. A university buys as a group, takes months to decide, and asks AI for a shortlist. Read the five ideas below, then win that group over on LinkedIn in five quick missions.",
    credits: 'Speaker: Cindy Leong, Head of Scaled Agency Growth, APAC, LinkedIn Marketing Solutions. All figures come from her deck “Connect &amp; Influence Through LinkedIn” (ESSEC, 13 November), which cites LinkedIn, Bain &amp; Company, Forrester, 6sense, Similarweb and Meltwater. To go further: <a href="https://www.linkedin.com/help/lms/answer/a448491" target="_blank" rel="noopener">LinkedIn Marketing Academy</a>.',
    ideasHint: "Ecosystem, audience, brand, ads",
    mapTitle: "From the ecosystem to the ad",
    prose: "LinkedIn joins the scale of a social network with the trust of a premium publisher. B2B buyers decide as a group, slowly, and from a short Day One list, so a brand must be known by the whole group and easy to defend. AI now writes that list too, and it trusts LinkedIn: original, structured content from real experts gets cited, and paid formats amplify what already works.",
    missions: [
      { id: "m1", key: "Ecosystem", c: C.violet, title: "Know the platform", type: "choice",
        milestone: "Platform Understood",
        idea: "LinkedIn has 1.3B+ members and grew from a job site to a feed to an ecosystem: from whom you know to what you know.",
        takeaway: "LinkedIn sits where social scale meets publisher trust: 1.3B+ members, first-party professional data, and quality content people take seriously.",
        scenario: "Your co-founder thinks LinkedIn is “just for CVs”. You open Cindy’s deck to show what the platform has become.",
        steps: [
          { q: "How many members does LinkedIn have worldwide?", correct: 2,
            options: [{ label: "About 400 million", why: "That was the “job site” era, before 2017." },
                      { label: "About 800 million", why: "That was the end of the “feed” era, before 2022." },
                      { label: "More than 1.3 billion", why: "The deck: 1.3B+ members, 427M+ in APAC, and 3 new members every second." }] },
          { q: "How has LinkedIn evolved since 2022?", correct: 0,
            options: [{ label: "From a job site, to a feed, to an ecosystem of creators, video and thought leadership", why: "“From whom you know to what you know”: creator-led content, new video formats and executive thought leadership." },
                      { label: "From a social network to a job board", why: "The other way round: it started as the job site." },
                      { label: "It has stayed a place to post CVs", why: "Jobs are one part; LinkedIn now covers Hire, Learn, Market and Sell." }] },
          { q: "Why is LinkedIn different from other social networks for advertisers?", correct: 1,
            options: [{ label: "It has the most entertainment content", why: "Its strength is professional, quality content, not entertainment." },
                      { label: "It combines social scale and first-party data with a premium publisher’s trust and attention", why: "The deck places LinkedIn between social media (scale, 1st-party data, engagement) and premium publishers (attentiveness, quality content, trust)." },
                      { label: "It is the cheapest place to buy ads", why: "Price isn’t the argument; audience quality and trust are." }] }
        ],
        map: { role: "1.3B+ members, social scale with publisher trust.", link: "→ Where professionals decide" } },
      { id: "m2", key: "B2B buying", c: C.amber, title: "Myth or fact?", type: "sort",
        milestone: "Buying Journey Mapped",
        idea: "B2B buying is slow and collective: about 10 months, 6 to 20+ people per buying group, and most buyers purchase from a “Day One” list of about 3 brands.",
        takeaway: "Most buyers aren’t in market today, but they already have a Day One list. Be on it before the purchase starts, and be known by the whole group.",
        scenario: "Your sales team shares its beliefs about how universities buy software. Sort each one using the deck’s data.",
        choices: [{ id: "fact", label: "Fact" }, { id: "myth", label: "Myth" }],
        items: [
          { id: "inmarket", text: "Most B2B buyers are ready to buy right now", a: "myth", why: "The 95:5 rule: most buyers are not in market today." },
          { id: "dayone", text: "86% of B2B buyers already have a “Day One” list of brands, and 92% buy from it", a: "fact", why: "Being on that short list (about 3 brands) before the search starts is decisive." },
          { id: "lost", text: "Most lost deals go to a competitor", a: "myth", why: "40–60% of deals are lost to indecision, not to competition." },
          { id: "months", text: "A B2B buying journey lasts about 10 months on average", a: "fact", why: "10.1 months (2025 B2B Buyer Experience)." },
          { id: "experts", text: "Being known by a few experts in the group is enough", a: "myth", why: "Vendors known by the whole buying group are 20x more likely to be bought; only 4% of purchases went to vendors known by a few." },
          { id: "genz", text: "Around 73% of B2B buyers are Millennials or Gen Z", a: "fact", why: "Digital natives now dominate buying groups, and 93% of them dislike traditional buying cycles." }
        ],
        map: { role: "Slow, collective journeys and a Day One list.", link: "→ Be known before they buy" } },
      { id: "m3", key: "Buyability", c: C.slate, title: "Win the buying group", type: "choice",
        milestone: "Buying Group Won",
        idea: "Sell buyability, not capability: buyers fear messing up more than missing out, so make NoteSwap easy to defend, easy to compare, and recommended by peers.",
        takeaway: "Fight indecision: help each buyer defend the choice, reach the whole group, and let happy customers speak for you.",
        scenario: "A university’s buying group (IT, teaching staff, student services, finance) is considering NoteSwap for Campus. The decision has stalled.",
        steps: [
          { q: "What is the biggest threat to closing this deal?", correct: 2,
            options: [{ label: "A cheaper competitor", why: "Competition matters less: 40% of deals get stuck because the buying group can’t agree." },
                      { label: "Missing features", why: "Features rarely decide; group dynamics do." },
                      { label: "Indecision: the group’s fear of messing up", why: "Rule #1: fear of messing up beats fear of missing out (Forrester, Bain & LinkedIn)." }] },
          { q: "Which message best answers the buyers’ top “job to be done”?", correct: 0,
            options: [{ label: "“40 universities run NoteSwap: here is the rollout plan and the support you get.”", why: "Rule #2: the top driver (34%) is feeling you could defend the decision if it went wrong." },
                      { label: "“NoteSwap has 50 features.”", why: "That sells capability; 3 of the top 5 drivers are about group dynamics, not features." },
                      { label: "“We are 20% cheaper.”", why: "Being cheaper barely moves the decision once vendors are shortlisted." }] },
          { q: "NoteSwap is on the shortlist. What will most decide who gets bought?", correct: 1,
            options: [{ label: "Promising a better product", why: "Promises barely count at this stage." },
                      { label: "Proof of previous success and peer recommendations", why: "Rule #4: previous success makes a vendor 4x, and heavy recommendation 3x, more likely to win." },
                      { label: "The lowest price", why: "“Was cheaper” scored lowest of the four drivers." }] },
          { q: "Most of the group are digital natives. What do they expect from NoteSwap?", correct: 2,
            options: [{ label: "A long PDF behind a sign-up form", why: "Digital natives expect ungated content, not forms." },
                      { label: "A sales call before seeing any price or demo", why: "93% of Millennial and Gen Z buyers dislike traditional buying cycles." },
                      { label: "Ungated content, video, and transparency about how its AI works", why: "The deck: B2B brands must be easy to compare and easy to buy from." }] }
        ],
        map: { role: "Make the choice easy to defend.", link: "→ Fight indecision" } },
      { id: "m4", key: "AI visibility", c: C.blue, title: "Get cited by AI", type: "pick",
        milestone: "Cited by AI",
        idea: "83% of AI-assisted searches end without a click. LLMs shape what buyers see first, and LinkedIn shapes what LLMs trust: it is the #2 most-cited domain, #1 for professional questions.",
        takeaway: "If AI can’t find you, it can’t recommend you. Original, structured, data-rich content from real experts, posted regularly, gets cited; virality doesn’t matter.",
        scenario: "Buyers now ask an AI “What’s the best note-sharing platform for universities?”. You plan NoteSwap’s LinkedIn content so that AI cites it.",
        instr: "Tap the six moves that help AI cite NoteSwap. Each weak move you tap costs a point.",
        start: "Tap a move to test it.", doneMsg: "All six citable moves found.",
        okMsg: "Yes: this helps AI find and cite you.",
        items: [
          { id: "article", good: true, tag: "Long-form article", text: "An 800–1,200-word LinkedIn article with clear headings and bullet lists", why: "" },
          { id: "viral", good: false, text: "Wait until a post goes viral before investing in content", why: "You don’t need virality: 35% of citations come from members with fewer than 10K followers." },
          { id: "data", good: true, tag: "Hard data", text: "Original numbers from NoteSwap’s campus pilot", why: "" },
          { id: "experts", good: true, tag: "Trusted voices", text: "Founders and campus experts posting from their own profiles", why: "" },
          { id: "copy", good: false, text: "Repost a competitor’s article with small edits", why: "72% of AI-cited content is original." },
          { id: "guide", good: true, tag: "Decision guide", text: "A “How to choose a note-sharing platform” comparison guide", why: "" },
          { id: "rhythm", good: true, tag: "Regular & fresh", text: "Educational posts 2–3 times a week", why: "" },
          { id: "opinion", good: false, text: "Mostly personal updates and opinions, no new information", why: "AI cites new knowledge and depth over opinion pieces and personal updates." },
          { id: "video", good: true, tag: "Native video", text: "Native video with a text caption and a real person speaking", why: "" }
        ],
        map: { role: "LinkedIn shapes what AI trusts.", link: "→ Found, cited, chosen" } },
      { id: "m5", key: "Ad formats", c: C.berry, title: "Pick the right ad", type: "choice",
        milestone: "Campaign Launched",
        idea: "Paid amplification doesn’t buy citations; it powers the loop that earns them. Choose the format that fits the goal: Thought Leader, Event, Video, Conversation Ads and more.",
        takeaway: "Start organic, then amplify what works with the right format: paid fuels engagement, LLM indexing and recommendation, which bring more discovery.",
        scenario: "Your content is live. You now have a budget to amplify it on LinkedIn.",
        steps: [
          { q: "Can you pay LinkedIn to make AI cite NoteSwap?", correct: 1,
            options: [{ label: "Yes: ad spend buys citations directly", why: "No: paid amplification doesn’t buy citations." },
                      { label: "No, but paid amplification feeds the loop that earns them", why: "Paid → engagement → LLM indexing → recommendation → more discovery." },
                      { label: "No: ads and AI visibility are unrelated", why: "They are linked: amplified posts gather the signals LLMs pick up." }] },
          { q: "Your co-founder’s post on campus revision habits is doing well organically. How do you amplify it?", correct: 0,
            options: [{ label: "Thought Leader Ads", why: "They promote posts by employees and executives; paid posts by individuals are more likely to appear in LLM answers." },
                      { label: "Connected TV Ads", why: "CTV builds awareness on the big screen; it doesn’t amplify a person’s post." },
                      { label: "Single Image Ads", why: "This would rebuild the message as a brand ad and lose the founder’s voice." }] },
          { q: "You want university IT heads to sign up for a live demo webinar. Which format fits?", correct: 2,
            options: [{ label: "Carousel Ads", why: "Good for telling a story card by card, not for driving event registrations." },
                      { label: "Video Ads", why: "Good for showing the product, but not built around an event sign-up." },
                      { label: "Event Ads", why: "They promote a LinkedIn Event and drive registrations." }] },
          { q: "You want a personal dialogue in the inbox, with “Tell me more” buttons. Which format?", correct: 1,
            options: [{ label: "Single Image Ads", why: "These appear in the feed, not in messaging." },
                      { label: "Conversation Ads", why: "Sponsored Messaging: a choose-your-path conversation in LinkedIn Messaging." },
                      { label: "Newsletter and Article Ads", why: "These amplify long-form content in the feed." }] }
        ],
        map: { role: "Amplify what works, with the right format.", link: "NoteSwap is on the Day One list" } }
    ]
  };

  /* ================= SESSION 04 · Vitaliy Nechaev, Cape.io ================= */
  var S04 = {
    id: "s04", num: "04", route: "s04", storeKey: "edl-best-s04",
    title: "What We’re Seeing in 2026, and What’s Coming in 2027", date: "20 November", speaker: "Vitaliy Nechaev · Cape.io",
    cardSpeakers: "with Vitaliy Nechaev · Head of ASEAN, Cape.io",
    cardDesc: "Plan your first years in Asia, then launch NoteSwap across ASEAN with creative automation.",
    eyebrow: "Session 04 · 20 November · Cape.io",
    lede: "You have graduated, moved to Singapore, and you are taking NoteSwap to Southeast Asia. Read the five ideas below, then use Vitaliy’s career rules and Cape’s creative platform in five quick missions.",
    credits: 'Speaker: Vitaliy Nechaev, Head of ASEAN at Cape.io. Content from his talk “What we’re seeing in 2026 and what is coming in 2027” (ESSEC). The salary figures come from the Singapore work-pass table he showed (Professional Services). The Cape.io figures are the company’s own. More: <a href="https://www.cape.io" target="_blank" rel="noopener">cape.io</a>.',
    ideasHint: "Career, timing, Asia, workflow, versioning",
    mapTitle: "From your career to your campaign",
    prose: "Vitaliy’s advice starts with you: market rules change every 10 years, careers and relationships compound, and young people should be where the growth is, in Asia. Then the business: B2B deals take a year from first coffee to cash, so start early and go where competition is thin. Finally the tool: Cape.io lets one team plan, create, personalise, publish and measure campaigns at scale, so people spend their time on ideas rather than on resizing ads.",
    missions: [
      { id: "m1", key: "Career math", c: C.violet, title: "Plan your first five years", type: "choice",
        milestone: "Career Plan Drafted",
        idea: "Careers compound. In Vitaliy’s story, 5 years and 5 jobs meant 5x the salary, and relationships turned a $1.0M projection into $11.5M.",
        takeaway: "Move, learn and meet people: skills, salary and network grow together. And under the AI and meme hype, the real value is data.",
        scenario: "You are starting your career in Singapore and want to plan your first five years like Vitaliy did.",
        steps: [
          { q: "What was Vitaliy’s rule from his own first years?", correct: 1,
            options: [{ label: "5 years in 1 job = a safe, stable salary", why: "He did the opposite: changing jobs is what made his salary grow." },
                      { label: "5 years = 5 jobs = 5x the salary", why: "His slide: Microsoft, then Xerox and more. Each move raised his pay and his skills." },
                      { label: "Never change jobs before 5 years", why: "His point was that moving often, early on, pays off." }] },
          { q: "His deal was projected at $1.0M and ended at $11.5M. Which book on the slide explains how?", correct: 2,
            options: [{ label: "The Lean Startup: ship fast and iterate", why: "Not on the slide. His point was about people, not product cycles." },
                      { label: "Zero to One: build a monopoly", why: "Not on the slide. The gap came from relationships." },
                      { label: "Never Eat Alone (Keith Ferrazzi): success comes from relationships", why: "Coffees, dinners and flights with clients turned $1.0M into $11.5M." }] },
          { q: "On his iceberg, AI and memes are what everyone sees. What is the bigger part underneath?", correct: 0,
            options: [{ label: "Data", why: "The hype is on top; the value sits in the data underneath." },
                      { label: "Hardware", why: "He did build a $20,000 workstation, but the iceberg’s base was data." },
                      { label: "Hashtags", why: "Hashtags are the visible part. The base was data." }] },
          { q: "To stay in Singapore at 25 (Professional Services), which monthly salary range did the slide show?", correct: 1,
            options: [{ label: "3,000 – 5,000 SGD", why: "Too low for the salary criterion he showed." },
                      { label: "7,010 – 11,014 SGD", why: "That range earns 10 to 20 points on the salary criterion of Singapore’s work-pass scoring (65th to 90th percentile of local professionals)." },
                      { label: "15,000 – 20,000 SGD", why: "Higher than the range on the slide." }] }
        ],
        map: { role: "Careers and relationships compound.", link: "→ Start early" } },
      { id: "m2", key: "Time machine", c: C.amber, title: "From coffee to cash", type: "seq",
        milestone: "Deal Timeline Mapped",
        idea: "In B2B, money arrives long after the first meeting: a first contact in June 2027 can mean cash in the bank only in June 2028.",
        takeaway: "A full year from first contact to cash. Start building relationships now, and plan how you will live until the money arrives.",
        scenario: "You launch your own agency in 2027 and your first big client says yes. Put the deal in order.",
        instr: "Tap the four steps of the deal in order. A wrong tap costs a point.",
        start: "What happens first?", doneMsg: "Deal complete: twelve months from first coffee to cash.",
        poolDone: "All four steps placed.", seqEmpty: "Your deal builds up here.", seqLabel: "Your deal so far",
        wrong: function (info) { return "first comes “" + info.t + "” (" + info.d.charAt(0).toLowerCase() + info.d.slice(1) + ")."; },
        order: ["contact", "po", "invoice", "cash"],
        shown: ["invoice", "cash", "contact", "po"],
        info: {
          contact: { t: "First contact", d: "June 2027: the first coffee meeting" },
          po: { t: "Purchase order: $100,000", d: "January 2028: the client commits" },
          invoice: { t: "Invoice", d: "March 2028: you bill the work" },
          cash: { t: "+$100,000 in the bank", d: "June 2028: the client finally pays" }
        },
        mistakeQ: "What comes next in the deal?",
        map: { role: "A year from first coffee to cash.", link: "→ Plan for the wait" } },
      { id: "m3", key: "Asia moves", c: C.slate, title: "Make your moves", type: "pick",
        milestone: "Network Growing",
        idea: "When you are young, be in Asia. Go where competition is thin, not where the crowd is, and invest in people: your network is the only asset that follows you from job to job.",
        takeaway: "Asia while you are young, thin competition, real face time, and a network you keep for life.",
        scenario: "You list the moves for your first years in Southeast Asia. Which ones follow Vitaliy’s advice?",
        instr: "Tap the six moves Vitaliy recommends. Each move that goes against his advice costs a point.",
        start: "Tap a move to test it.", doneMsg: "All six moves found.",
        okMsg: "Yes: that’s Vitaliy’s advice.", badTag: "✕ Not his advice", badQ: "A move against his advice",
        items: [
          { id: "asia", good: true, tag: "Be in Asia", text: "Move to Asia while you are young" },
          { id: "crowd", good: false, text: "Launch where the crowd already is", why: "Go where competition is thin, not where the crowd already is." },
          { id: "thin", good: true, tag: "Thin competition", text: "Pick a market where competition is thin" },
          { id: "face", good: true, tag: "Face time", text: "Say yes to coffees, dinners and flights with clients" },
          { id: "stay", good: false, text: "Find one job and stay ten years", why: "Market rules change every 10 years; moving is what grew his salary 5x." },
          { id: "keep", good: true, tag: "Network follows you", text: "Keep in touch with former colleagues and clients" },
          { id: "grow", good: true, tag: "1 → 20 → 100", text: "Win 1 customer, then 20, then 100" },
          { id: "cv", good: false, text: "Skip networking: your CV speaks for itself", why: "Your network is the only asset that follows you from job to job." },
          { id: "gtm", good: true, tag: "Show your vision", text: "Send him a one-slide ASEAN go-to-market plan" }
        ],
        map: { role: "Asia, thin competition, a network for life.", link: "→ Scale the launch" } },
      { id: "m4", key: "Cape workflow", c: C.blue, title: "Run the campaign", type: "seq",
        milestone: "Campaign Live",
        idea: "Great ideas need scale. Cape.io runs a campaign from one place: plan it, create templates, personalise, publish to every network, then measure and improve.",
        takeaway: "One platform, one flow. Cape says automation cuts manual ad production by 70% and, with more time for creative work, lifts ad performance by 30%.",
        scenario: "NoteSwap launches in Singapore, Malaysia and Thailand at the same time, with one small team using Cape.io.",
        instr: "Tap the five steps in the order a campaign runs in Cape. A wrong tap costs a point.",
        start: "Which step comes first?", doneMsg: "Campaign live: plan, create, personalise, publish, improve.",
        poolDone: "All five steps placed.", seqEmpty: "Your campaign builds up here.", seqLabel: "Your campaign so far",
        wrong: function (info) { return "first you " + info.t.charAt(0).toLowerCase() + info.t.slice(1) + ": " + info.d.charAt(0).toLowerCase() + info.d.slice(1) + "."; },
        order: ["plan", "templates", "personalise", "publish", "monitor"],
        shown: ["publish", "monitor", "plan", "personalise", "templates"],
        info: {
          plan: { t: "Plan your campaign", d: "Set it up in one unified marketing platform" },
          templates: { t: "Create interactive templates", d: "Build them in Cape’s Creative Command Centre" },
          personalise: { t: "Hyper-personalise the offer", d: "Geo-target, show price changes or seats left" },
          publish: { t: "Publish everywhere", d: "Send it to Meta, TikTok, Google, X and more" },
          monitor: { t: "Monitor and improve", d: "A/B test, track impressions, clicks, CTR and engagement" }
        },
        mistakeQ: "What comes next in the campaign?",
        map: { role: "Plan, create, personalise, publish, improve.", link: "→ Version every ad" } },
      { id: "m5", key: "Creative versions", c: C.berry, title: "Version every ad", type: "sort",
        milestone: "Ready for Every Market",
        idea: "Build once, scale endlessly: feed-powered creative updates prices, products and locations automatically, and versioning adapts each ad to the offer, theme and market.",
        takeaway: "Connect live data once, and every version stays on-brand and up to date in every market, without redrawing each ad.",
        scenario: "Your NoteSwap template is ready. Each ad now needs its own version. What kind of change is each one?",
        choices: [{ id: "offer", label: "Tailor offer" }, { id: "product", label: "Refresh product" }, { id: "theme", label: "Adapt theme" }, { id: "local", label: "Localize" }],
        items: [
          { id: "deadline", text: "Add “Offer ends Friday” and the legal disclaimer", a: "offer", why: "Deadlines, sublines and disclaimers tailor the offer and create urgency." },
          { id: "price", text: "Show the new price from the live pricing feed", a: "product", why: "Live pricing is a product detail that updates from the feed." },
          { id: "lunar", text: "Switch to Lunar New Year colours", a: "theme", why: "Seasonal colours and visuals adapt the brand theme." },
          { id: "thai", text: "Translate into Thai with a local promotion", a: "local", why: "Language and local promotions localize the campaign." },
          { id: "premium", text: "Swap the Basic plan for Premium, with its picture", a: "product", why: "Product names and images are refreshed to match what you sell." },
          { id: "campus", text: "Add the Kuala Lumpur partner campus details", a: "local", why: "Store or partner details make a global campaign feel local." },
          { id: "logo", text: "Use the “NoteSwap Campus” sub-brand logo", a: "theme", why: "Logos and visual themes adapt to sub-brands." },
          { id: "dates", text: "Change the campaign dates", a: "offer", why: "Campaign dates are part of tailoring the offer." }
        ],
        map: { role: "One template, every market.", link: "NoteSwap is live across ASEAN" } }
    ]
  };

  var SESSIONS = { s01: S01, s02: S02, s03: S03, s04: S04 };
  var ROUTES = { "#/session": "s01", "#/s01": "s01", "#/s02": "s02", "#/s03": "s03", "#/s04": "s04" };

  /* ================= DOODLES: one hand-drawn symbol per mission ================= */
  var ICO = {
    s01: ["palette", "code", "branch", "rocket", "db"],
    s02: ["sliders", "chain", "search", "bulb", "eye"],
    s03: ["globe", "people", "shield", "sparkle", "megaphone"],
    s04: ["coffee", "calendar", "plane", "layers", "copies"]
  };
  Object.keys(ICO).forEach(function (k) { SESSIONS[k].missions.forEach(function (m, i) { m.ico = ICO[k][i]; }); });
  var DOODLES = {
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1.5-1.6-1.5-3 0-1 .8-2 2-2H17a4 4 0 0 0 4-4c0-4-4-7-9-7z"/><circle cx="7.5" cy="11.5" r="1.1"/><circle cx="10" cy="7.3" r="1.1"/><circle cx="15" cy="7.6" r="1.1"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10M18 9c0 4.5-6 3.5-11.5 8.5"/>',
    rocket: '<path d="M9.5 14.5l-3-3c1.2-4 4.6-7.6 11.5-8.5.4 6.9-3.2 10.3-8.5 11.5zM6.5 11.5L4 11l2.5-3h4M12.5 17.5l.5 2.5 3-2.5v-4M5 19c.5-1.5 1.5-2.5 3-3"/><circle cx="14.5" cy="9.5" r="1.6"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    chain: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8.5 11l2 2 3.5-3.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9s1-6.3 3.5-9z"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15 14.3c2.6-.4 4.9 1 5.5 4.2"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    sparkle: '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6 1 .6 1.5 0 2.5M11.5 3.5c-.6 1 .6 1.5 0 2.5"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h3M13 14h3M8 17h3"/>',
    plane: '<path d="M3 13.5l7-1.5 5.5-7.5c.8-1 2.5-.4 2.3.9L16.5 12l4 2.5-.8 1.8-5-1-3 5.2-1.7-.4.6-5.8-6.4.2z"/>',
    layers: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
    copies: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/><path d="M11 12.5h6M11 15.5h4"/>',
    megaphone: '<path d="M3 10v4h3l7 4V6l-7 4H3zM16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>'
  };
  function doodle(name, size) {
    return '<svg class="doodle" width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (DOODLES[name] || "") + '</svg>';
  }

  /* ================= MEMO, the memory brain ================= */
  function brainSvg(mood, size) {
    var ink = "#3B348F", face;
    if (mood === "happy" || mood === "party") {
      face = '<path d="M43 57q5-6 10 0M67 57q5-6 10 0" stroke="' + ink + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M51 64q9 12 18 0z" fill="' + ink + '"/><path d="M55 68q5 4 10 0" fill="#FF8FA6"/>';
    } else if (mood === "oops") {
      face = '<circle cx="48" cy="58" r="3.6" fill="' + ink + '"/><circle cx="72" cy="58" r="3.6" fill="' + ink + '"/>' +
        '<path d="M42 50l9 2.5M78 50l-9 2.5" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M52 70q4-4 8 0t8 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M88 40q3 6 0 8q-3-2 0-8z" fill="#7FC4FF"/>';
    } else {
      face = '<ellipse cx="48" cy="58" rx="3.6" ry="4.6" fill="' + ink + '"/><ellipse cx="72" cy="58" rx="3.6" ry="4.6" fill="' + ink + '"/>' +
        '<circle cx="49.3" cy="56.4" r="1.3" fill="#fff"/><circle cx="73.3" cy="56.4" r="1.3" fill="#fff"/>' +
        '<path d="M53 66q7 6 14 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    var sparkles = mood === "party" || mood === "happy"
      ? '<g class="memo-spark" fill="#FFC93C"><path d="M14 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M106 14l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/>' + (mood === "party" ? '<path d="M110 70l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/>' : "") + '</g>' : "";
    return '<svg class="brain" width="' + size + '" height="' + Math.round(size * 0.84) + '" viewBox="0 0 120 100" aria-hidden="true">' +
      '<ellipse cx="60" cy="95" rx="34" ry="4" fill="rgba(30,42,68,.12)"/>' +
      '<path d="M30 80C14 80 7 66 13 55C3 46 9 28 24 28C26 15 42 9 53 17C61 7 79 9 83 21C97 19 109 32 103 46C113 56 107 75 92 77C88 88 72 90 64 84C56 90 40 90 30 80Z" fill="#C9C4FF" stroke="#4B44C2" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<g stroke="#4B44C2" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"><path d="M60 19c-4 10 4 14-2 24"/><path d="M28 41c6-4 12 0 10 6"/><path d="M90 37c-6-2-10 4-6 10"/><path d="M33 70c4-3 8-1 9 2"/><path d="M86 70c-4-3-8-1-9 2"/></g>' +
      '<ellipse cx="38" cy="66" rx="5.5" ry="3.4" fill="#FF9FB4" opacity=".55"/><ellipse cx="82" cy="66" rx="5.5" ry="3.4" fill="#FF9FB4" opacity=".55"/>' +
      face + sparkles + '</svg>';
  }
  var TIPS = [
    "Hi, I’m Memo! Testing yourself beats rereading: that’s why every idea comes with a mission.",
    "Try to recall an idea before you flip its memory card. The effort is what makes it stick.",
    "Come back in a few days and play again: spaced practice beats cramming the night before.",
    "Got one wrong? Great. A mistake plus feedback is one of the best ways to remember.",
    "Mix it up: switching between sessions helps you tell the ideas apart."
  ];
  var HAPPY = ["Yes! Stored in memory.", "Nice one, +1!", "That one will stick.", "Brain gain!", "Correct: filed away."];
  var OOPS = ["Oops! Read why, and it’ll stick.", "Not quite. Mistakes help you remember.", "−1, but now you know why.", "Close! Check the explanation."];
  var memo = { mood: "idle", text: "", at: 0, n: 0, timer: null };
  function memoSay(mood, text) {
    memo.mood = mood; memo.text = text; memo.at = Date.now(); memo.n++;
    updateMemo(true);
  }
  function pickOne(a) { return a[memo.n % a.length]; }
  var memoEl = document.createElement("div");
  memoEl.className = "memo";
  memoEl.setAttribute("aria-live", "polite");
  document.body.appendChild(memoEl);
  function updateMemo(bounce) {
    var S = SESSIONS[state.view];
    if (!S) { memoEl.innerHTML = ""; memoEl.hidden = true; return; }
    memoEl.hidden = false;
    var e = evalSession(S), pct = Math.round(100 * e.total / e.maxTotal);
    var show = memo.text && Date.now() - memo.at < 4200;
    memoEl.innerHTML = (show ? '<p class="memo-bubble ' + memo.mood + '">' + esc(memo.text) + '</p>' : "") +
      '<button class="memo-btn' + (bounce ? " bounce" : "") + '" type="button" data-act="memotip" aria-label="Memo, your memory buddy: ' + e.total + ' of ' + e.maxTotal + ' points remembered. Tap for a study tip.">' +
      brainSvg(show ? memo.mood : (e.allDone ? "happy" : "idle"), 74) +
      '<span class="memo-meter" aria-hidden="true"><span style="width:' + pct + '%"></span></span><span class="memo-score" aria-hidden="true">' + e.total + " / " + e.maxTotal + '</span></button>';
    clearTimeout(memo.timer);
    if (show) memo.timer = setTimeout(function () { updateMemo(false); }, 4300 - (Date.now() - memo.at));
  }
  function confetti(big) {
    var calm = false;
    try { calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    var box = document.createElement("div"), cols = ["#4453D6", "#FFC93C", "#5B4FC4", "#1D5BD8", "#FF8FA6", "#C9C4FF", "#1C6A50", "#FF7A45"];
    var n = big ? 130 : 36;
    box.className = "confetti" + (calm ? " calm" : "") + (big ? "" : " small"); box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < n; i++) {
      var p = document.createElement("span"), w = 7 + Math.round(Math.random() * 7);
      p.style.left = Math.random() * 100 + "%";
      if (calm) p.style.top = (5 + Math.random() * 60) + "%";
      p.style.background = cols[i % cols.length];
      p.style.width = w + "px"; p.style.height = (i % 3 === 0 ? w : Math.round(w * 1.6)) + "px";
      if (i % 3 === 0) p.style.borderRadius = "50%";
      p.style.setProperty("--drift", (Math.random() * 160 - 80).toFixed(0) + "px");
      p.style.setProperty("--spin", (360 + Math.random() * 720).toFixed(0) + "deg");
      p.style.animationDelay = (Math.random() * (big ? 0.9 : 0.3)).toFixed(2) + "s";
      p.style.animationDuration = (calm ? 1.8 : (big ? 2.4 : 1.6) + Math.random() * 1.2).toFixed(2) + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, big ? 4600 : 3200);
  }
  var celebEl = null, celebTimer = null;
  function celebrate(S, e) {
    closeCelebrate();
    celebEl = document.createElement("div");
    celebEl.className = "celebrate";
    celebEl.setAttribute("role", "status");
    celebEl.innerHTML = '<div class="celebrate-card">' + brainSvg("party", 120) +
      '<p class="label">Session ' + esc(S.num) + ' complete</p>' +
      '<p class="celebrate-score">' + e.total + ' <span>/ ' + e.maxTotal + '</span></p>' +
      '<p class="muted small">' + (e.total === e.maxTotal ? "Perfect score! Memo will never forget this one." : "Well done! Every point is now in memory.") + '</p>' +
      '<div class="actions" style="justify-content:center"><button class="btn btn-primary" type="button" data-act="seeresults">See my results</button>' +
      '<button class="btn btn-secondary" type="button" data-act="closecelebrate">Close</button></div></div>';
    document.body.appendChild(celebEl);
    var b = celebEl.querySelector("button"); if (b) b.focus({ preventScroll: true });
    celebTimer = setTimeout(closeCelebrate, 7000);
  }
  function closeCelebrate() {
    clearTimeout(celebTimer);
    if (celebEl) { celebEl.remove(); celebEl = null; }
  }
  var brandMark = document.querySelector(".mark");
  if (brandMark) { brandMark.innerHTML = brainSvg("idle", 38); brandMark.classList.add("mark-brain"); }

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

  var state = { view: "home", g: {}, best: {}, msg: {}, flip: {}, done: {}, mdone: {}, tip: 0 };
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
    var newlyDone = null;
    S.missions.forEach(function (m, i) {
      var k = S.id + m.id;
      if (e.r[i].done && !state.mdone[k]) { state.mdone[k] = true; newlyDone = { m: m, r: e.r[i] }; }
    });
    var sessionDone = e.allDone && !state.done[S.id];
    if (sessionDone) {
      state.done[S.id] = true;
      memo.mood = "party"; memo.text = "Session complete! " + e.total + " / " + e.maxTotal + " points in memory."; memo.at = Date.now(); memo.n++;
    } else if (newlyDone) {
      memo.mood = "party"; memo.text = "Mission complete! " + newlyDone.r.score + " / " + newlyDone.r.max + " points."; memo.at = Date.now(); memo.n++;
    }
    render();
    updateMemo(true);
    if (sessionDone) { confetti(true); setTimeout(function () { celebrate(S, e); }, 350); }
    else if (newlyDone) confetti(false);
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
      state.msg[f.S.id + f.m.id] = x.good ? { ok: true, t: f.m.okMsg || ("Yes: “" + x.tag + "” is an ingredient.") } : { ok: false, t: "−1 point. " + x.why };
      react(x.good); afterChange(f.S);
    },
    sort: function (el) {
      var f = findMission(el); if (!f || f.s.ans[el.dataset.id]) return;
      f.s.ans[el.dataset.id] = el.dataset.c;
      react(f.m.items.filter(function (i) { return i.id === el.dataset.id; })[0].a === el.dataset.c); afterChange(f.S);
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
      react(id === expected); afterChange(f.S);
    },
    choose: function (el) {
      var f = findMission(el); if (!f || f.s.p[f.s.cur] != null) return;
      f.s.p[f.s.cur] = parseInt(el.dataset.i, 10);
      react(f.s.p[f.s.cur] === f.m.steps[f.s.cur].correct); afterChange(f.S);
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
      state.g[S.id] = blankSession(S); state.done[S.id] = false; S.missions.forEach(function (m) { state.mdone[S.id + m.id] = false; }); memo.text = "";
      Object.keys(state.msg).forEach(function (k) { if (k.indexOf(S.id) === 0) delete state.msg[k]; });
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    },
    like: function () { likeSite(); },
    flip: function (el) {
      var k = el.dataset.k, on = !state.flip[k];
      state.flip[k] = on; el.classList.toggle("is-flipped", on); el.setAttribute("aria-expanded", String(on));
      var S = SESSIONS[el.dataset.s];
      if (on && S && S.missions.every(function (m, i) { return state.flip[S.id + i]; })) memoSay("happy", "All five ideas recalled. Now put them to work!");
    },
    flipall: function (el) {
      var S = SESSIONS[el.dataset.s]; if (!S) return;
      var all = S.missions.every(function (m, i) { return state.flip[S.id + i]; });
      S.missions.forEach(function (m, i) { state.flip[S.id + i] = !all; });
      app.querySelectorAll('.flip[data-s="' + S.id + '"]').forEach(function (c) { c.classList.toggle("is-flipped", !all); c.setAttribute("aria-expanded", String(!all)); });
      el.textContent = all ? "Show all" : "Hide all";
    },
    seeresults: function () {
      closeCelebrate();
      var t = document.getElementById("results");
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    },
    closecelebrate: function () { closeCelebrate(); },
    memotip: function () { state.tip = (state.tip + 1) % TIPS.length; memoSay("happy", TIPS[state.tip]); },
    hometip: function () {
      state.tip = (state.tip + 1) % TIPS.length; render();
      var b = app.querySelector(".hero-brain"); if (b) { b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce"); b.focus({ preventScroll: true }); }
    }
  };
  function react(ok) { memo.mood = ok ? "happy" : "oops"; memo.text = pickOne(ok ? HAPPY : OOPS); memo.at = Date.now(); memo.n++; }

  /* ================= HELPERS ================= */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(path, size, sw) { return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"></path></svg>'; }
  var LOCK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>';
  function focusSoon(sel) { setTimeout(function () { var el = document.querySelector(sel + ":not([disabled])"); if (el) el.focus({ preventScroll: true }); }, 0); }
  function attrs(S, m) { return ' data-s="' + S.id + '" data-m="' + m.id + '"'; }
  function chipRow(S) {
    return S.missions.map(function (m, i) {
      return (i > 0 ? '<span class="tarrow" aria-hidden="true">' + icon("M9 6l6 6-6 6", 12, 2.4) + "</span>" : "") +
        '<span class="tchip" style="background:' + m.c[1] + ";color:" + m.c[0] + '">' + doodle(m.ico, 14) + esc(m.key) + "</span>";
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
  function heroMemo() {
    var got = 0, max = 0;
    Object.keys(SESSIONS).forEach(function (k) { var S = SESSIONS[k], e = evalSession(S); max += e.maxTotal; got += state.best[k] || 0; });
    return '<div class="hero-memo"><p class="memo-bubble big" aria-live="polite">' + esc(TIPS[state.tip]) + '</p>' +
      '<button class="hero-brain" type="button" data-act="hometip" aria-label="Memo, your memory buddy. Tap for another study tip.">' + brainSvg(state.tip ? "happy" : "idle", 190) + '</button>' +
      '<div class="memo-total"><span class="label">Memo remembers</span><span class="memo-meter wide" aria-hidden="true"><span style="width:' + Math.round(100 * got / max) + '%"></span></span>' +
      '<span class="hint">' + got + ' / ' + max + ' points across your best scores</span></div></div>';
  }
  function viewHome() {
    return '' +
      '<div class="wrap"><section class="hero-rose fade" aria-labelledby="hero-h"><div class="hero-grid"><div class="stack g16">' +
        '<p class="eyebrow">ESSEC · Digital Platforms</p>' +
        '<h1 id="hero-h"><span class="wordmark" style="display:block">digital lab</span><span class="hero-tag" style="display:block">Learn by Building. <mark class="hl">Master by Doing.</mark></span></h1>' +
        '<p class="lede">One page per guest speaker session. Read the key ideas, then play five quick missions that put them to work. Every answer gets instant feedback.</p>' +
        '<span class="signature"><span class="sig-dot" aria-hidden="true">EG</span>A project by <b>Eva Godes Girard</b></span>' +
        '<div class="hero-actions"><button class="btn btn-primary btn-lg" type="button" data-act="jump" data-target="sessions">Choose a session ' + icon("M12 5v14M6 13l6 6 6-6", 18) + '</button>' +
        '<span class="meta">4 sessions · 20 missions · about 15 minutes each</span></div>' +
      '</div>' + heroMemo() + '</div></section></div>' +
      '<div style="height:56px"></div>' +
      '<section class="wrap section" id="sessions" aria-labelledby="sessions-h" style="scroll-margin-top:90px">' +
        '<h2 class="label" id="sessions-h" style="margin-bottom:16px">Sessions</h2>' +
        '<div class="session-grid">' + sessionCard(S01, false) + sessionCard(S02, false) + sessionCard(S03, false) + sessionCard(S04, true) +
          '<article class="session-card is-locked wide" aria-labelledby="s05-h">' +
            '<div class="card-top"><span class="num">Session 05</span><span class="badge badge-lock">Locked</span></div>' +
            '<div class="lock-ico" aria-hidden="true">' + LOCK + '</div>' +
            '<div class="stack g4" style="flex:1"><h3 class="h2" id="s05-h">Coming soon</h3><p class="muted small">Opens after the next guest speaker session.</p></div>' +
          '</article>' +
        '</div>' +
      '</section>' +
      '<section class="wrap section" id="wall" aria-labelledby="wall-h">' + wallHtml() + '</section>';
  }

  /* ================= MISSIONS ================= */
  function cardHead(S, m, i, r) {
    return '<div class="mcard-head"><span class="tool-tag" style="background:' + m.c[1] + ";color:" + m.c[0] + '">' + doodle(m.ico, 16) + '0' + (i + 1) + " · " + esc(m.key) + '</span>' +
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
        '<span>' + esc(x.text) + '</span>' + (t ? '<span class="tap-tag">' + (x.good ? "✓ " + esc(x.tag) : (m.badTag || (m.okMsg ? "✕ Weak signal" : "✕ Vague"))) + '</span>' : "") + '</button>';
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
      ? '<span class="site-name">NoteSwap</span><span class="site-btn" style="background:' + (r >= 4 ? "#B45309" : "#1E2A44") + '">Share your notes</span><span class="site-ver">' + (r >= 4 ? "Version 2 · after your push" : "Version 1") + '</span>'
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
      if (m.type === "pick") m.items.forEach(function (x) { if (!x.good && s.tapped[x.id]) add({ q: m.badQ ? m.badQ : m.okMsg ? "A weak signal you picked" : "A vague line in your prompt", yours: "“" + x.text + "”", correct: "Leave it out", why: x.why }); });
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
          return '<div class="stack g8" style="border-top:1px solid #E7E4DA;padding-top:12px"><span class="tool-tag" style="background:' + x.m.c[1] + ";color:" + x.m.c[0] + '">0' + (x.i + 1) + " · " + esc(x.m.key) + '</span>' +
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
      return '<button class="jump" type="button" data-act="jump" data-target="' + S.id + '-' + m.id + '" style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:' + (d ? m.c[1] : "#FFFFFF") + ";color:" + m.c[0] + ";border:1px solid " + (d ? m.c[1] : "#E7E4DA") + '">' +
        (d ? '<span class="jump-mark" aria-hidden="true" style="background:' + m.c[0] + '">' + icon(CHECK, 10, 3.4) + '</span>' : "") + "0" + (i + 1) + " " + esc(m.key) + '</button>';
    }).join("") + '<button class="jump" type="button" data-act="jump" data-target="results" style="display:inline-flex;align-items:center;font-size:13px;font-weight:600;border-radius:8px;padding:0 10px;min-height:34px;cursor:pointer;background:#FFFFFF;color:#1E2A44;border:1px solid #E7E4DA">Results</button>';
    var allFlipped = S.missions.every(function (m, i) { return state.flip[S.id + i]; });
    var ideas = S.missions.map(function (m, i) {
      var k = S.id + i, on = !!state.flip[k];
      return '<li><button class="flip' + (on ? " is-flipped" : "") + '" type="button" data-act="flip" data-s="' + S.id + '" data-k="' + k + '" aria-expanded="' + on + '">' +
        '<span class="flip-in"><span class="face front" style="border-top-color:' + m.c[0] + '"><span class="doodle-big" style="background:' + m.c[1] + ";color:" + m.c[0] + '">' + doodle(m.ico, 30) + '</span>' +
        '<span class="tk-n" style="color:' + m.c[0] + '">0' + (i + 1) + " · " + esc(m.key) + '</span><span class="flip-hint">Can you recall it? Tap to flip</span></span>' +
        '<span class="face back" style="border-top-color:' + m.c[0] + '"><span class="tk-n" style="color:' + m.c[0] + '">0' + (i + 1) + " · " + esc(m.key) + '</span><span class="tk-t">' + esc(m.idea) + '</span></span></span></button></li>';
    }).join("");
    var cards = S.missions.map(function (m, i) { return missionCard(S, m, i, e.r[i]); }).join("");
    return '' +
      '<div class="progress-strip"><div class="wrap ps-in"><nav class="ps-jump" aria-label="Jump to a mission">' + jumps + '</nav>' +
        '<span class="ps-score" aria-live="polite">' + e.total + " / " + e.maxTotal + '</span><span class="ps-best">' + (best == null ? "No best score yet" : "Best " + best + " / " + e.maxTotal) + '</span></div></div>' +
      '<div class="wrap">' +
        '<section class="s-hero" aria-labelledby="s-h"><p class="eyebrow">' + esc(S.eyebrow) + '</p><h1 class="h1-md" id="s-h">' + esc(S.title) + '</h1>' +
          '<p class="lede">' + esc(S.lede) + '</p><p class="hint">' + S.credits + '</p></section>' +
        '<section class="block" aria-labelledby="ideas-h"><div class="block-h"><h2 class="h3" id="ideas-h">Five memory cards</h2><span class="row" style="gap:12px"><span class="hint">Try to recall each idea, then flip the card.</span><button class="btn btn-secondary btn-sm" type="button" data-act="flipall" data-s="' + S.id + '">' + (allFlipped ? "Hide all" : "Show all") + '</button></span></div><ol class="tk-grid flip-grid">' + ideas + '</ol></section>' +
        '<section class="block" aria-labelledby="missions-h"><div class="block-h"><h2 class="h3" id="missions-h">Five missions</h2><span class="hint">Feedback on every tap. Your best score is saved on this device.</span></div>' +
          '<div class="mlist">' + cards + '</div></section>' +
        results(S, e) +
        '<section class="block" id="wall" aria-labelledby="wall-h" style="padding-bottom:72px">' + wallHtml() + '</section>' +
      '</div>';
  }

  function viewSoon() {
    return '<section class="wrap page fade"><div class="card locked-card"><span class="lock-xl" aria-hidden="true">' + LOCK + '</span>' +
      '<p class="eyebrow">Session 05</p><h1 class="h1-md">Coming soon</h1>' +
      '<p class="lede" style="max-width:460px">This page opens after the next guest speaker session, with the same format: five ideas to remember, then five quick missions.</p>' +
      '<div class="actions" style="justify-content:center"><a class="btn btn-primary" href="#/s04">Go to Session 04</a><a class="btn btn-secondary" href="#/">Back to home</a></div></div></section>';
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
    memo.text = ""; updateMemo(false);
    document.querySelectorAll(".confetti").forEach(function (c) { c.remove(); });
    closeCelebrate();
    document.title = S ? "Session " + S.num + " · " + S.title + " · ESSEC Digital Lab" : (view === "soon" ? "Coming soon · ESSEC Digital Lab" : "ESSEC Digital Lab · Eva Godes Girard");
  }

  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && celebEl) closeCelebrate(); });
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
