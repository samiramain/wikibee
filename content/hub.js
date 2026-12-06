/* Hub-wide pages: home, The Hive (project-wide), Toolkit, Library. */
(function () {
  var DT = (HB.status && HB.status.thread) || "https://community.outlier.ai/t/daily-issues-thread-november-26-2026/2985220";

  /* ============================== HOME ============================== */

  HB.add({
    id: "home", ws: "hub", group: "The Hive", title: "WikiBee", nav: "Home", hero: true,
    keywords: "home start hub overview",
    after: function (root) {
      ["sxs", "v2", "agentic", "shared"].forEach(function (w) {
        var n = HB.pages.filter(function (p) { return p.ws === w; }).length;
        root.querySelectorAll('[data-count="' + w + '"]').forEach(function (el) { el.textContent = n; });
      });
      var all = root.querySelector("[data-count-all]"); if (all) all.textContent = HB.pages.length;
      var s = root.querySelector("[data-open-search]"); if (s) s.addEventListener("click", function () { HB.openSearch(); });
      var hero = root.querySelector(".hero");
      if (hero && HB.beeField) { var nh = hero.clientWidth < 640; HB.beeField(hero, nh ? { n: 2, bounds: [0.6, 0.04, 0.97, 0.24], size: 26, follow: true } : { n: 3, bounds: [0.62, 0.08, 0.98, 0.92], size: 36, follow: true }); }
    },
    body: `
<section class="hero">
<svg class="hero-comb" aria-hidden="true" focusable="false"><defs><pattern id="hcomb" width="34.64" height="60" patternUnits="userSpaceOnUse" patternTransform="scale(1.35)"><path d="M17.32 0 L34.64 10 L34.64 30 L17.32 40 L0 30 L0 10 Z M17.32 40 L17.32 60" fill="none" stroke="currentColor" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#hcomb)"/></svg>
<div class="hero-in">
<p class="hero-k"><i class="hx"></i>Contributor hub · Honeybee project</p>
<h1 class="pt hero-t" tabindex="-1">Wiki<span class="wb-bee">Bee</span></h1>
<p class="hero-l">Every rule, step and check for Honeybee SxS, V2 and Agentic tasks, organized so you can find the answer in the middle of a task. Built from the official guides and the project team's latest posts.</p>
<div class="hero-cta"><a class="btn pri" href="#start">Start here</a><a class="btn" href="#ask">Ask WikiBee</a><a class="btn" href="#sxs-checklist">Submission checklist</a><button class="btn" type="button" data-open-search>Search the hub <kbd>/</kbd></button></div>
<div class="hero-pills"><a class="pill warn" data-when="downtime" href="#status"><i></i>SxS in downtime · <span data-status-text="asOf">2026-11-26</span></a><a class="pill ok" data-when="live" href="#status" hidden><i></i>SxS tasks live · <span data-status-text="asOf">2026-11-26</span></a><a class="pill" href="#v2-batch-1204"><i></i>12/04 batch: required changes</a><a class="pill" href="#recorder"><i></i>Recorder v0.8.2 required</a><a class="pill" href="#updates"><i></i><b data-count-all>…</b> pages</a></div>
</div>
<svg class="hero-bee" viewBox="0 0 240 180" aria-hidden="true" focusable="false">
<path class="bee-trail" d="M8 168 C 40 150, 30 112, 70 116 S 118 150, 134 112"/>
<g class="bee-float"><g transform="translate(168 86) rotate(-14)">
<g class="bz-flap slow"><ellipse class="bee-wing" cx="-4" cy="-34" rx="17" ry="29" transform="rotate(-28 -4 -34)"/></g>
<g class="bz-flap slow"><ellipse class="bee-wing" cx="16" cy="-32" rx="14" ry="24" transform="rotate(22 16 -32)"/></g>
<path class="bee-sting" d="M-38 0 L-50 4 L-38 8 Z"/>
<clipPath id="beeclip"><ellipse cx="0" cy="3" rx="38" ry="26"/></clipPath>
<ellipse class="bee-body" cx="0" cy="3" rx="38" ry="26"/>
<g clip-path="url(#beeclip)"><rect class="bee-stripe" x="-24" y="-30" width="10" height="70"/><rect class="bee-stripe" x="-4" y="-30" width="10" height="70"/><rect class="bee-stripe" x="16" y="-30" width="9" height="70"/></g>
<circle class="bee-head" cx="40" cy="-2" r="16"/>
<circle class="bee-eye" cx="46" cy="-6" r="3.2"/>
<path class="bee-ant" d="M44 -16 C 48 -30, 58 -34, 64 -30"/><path class="bee-ant" d="M36 -17 C 36 -32, 44 -40, 51 -39"/>
<circle class="bee-tip" cx="64" cy="-30" r="2.6"/><circle class="bee-tip" cx="51" cy="-39" r="2.6"/>
</g></g>
</svg>
</section>

<h2>Ask anything</h2>
<div class="cards">
<a class="card" href="#ask"><span class="card-k"><i class="hx"></i>Any question</span><span class="card-t">Ask WikiBee</span><span class="card-d">Ask about any rule, step or problem. Answers come from this hub's pages and link to them.</span><span class="card-go">Ask →</span></a>
</div>

<h2>Workstreams</h2>
<div class="wscards">
<a class="wsc" href="#sxs" data-ws="sxs"><div class="wsc-top"><i class="hx"></i><span class="status live">Live guides</span></div><div class="wsc-n">Honeybee SxS</div><div class="wsc-d">Run a built item on two models (most tasks within 10 turns, cap 12), rate eight dimensions, grade the rubric when the batch has one, and record one side-by-side preference.</div><div class="wsc-f"><span><b data-count="sxs">…</b> pages</span><span>Guidelines · Spark &amp; Argon</span></div></a>
<a class="wsc" href="#v2" data-ws="v2"><div class="wsc-top"><i class="hx"></i><span class="status live">Official guide</span></div><div class="wsc-n">Honeybee V2</div><div class="wsc-d">The official guide for Default, V2 and Agentic: identify your task, website and suite types, the 11 steps, QC checks and edge cases.</div><div class="wsc-f"><span><b data-count="v2">…</b> pages</span><span>12/04 batch changes</span></div></a>
<a class="wsc" href="#agentic" data-ws="agentic"><div class="wsc-top"><i class="hx"></i><span class="status live">Official guide</span></div><div class="wsc-n">Agentic</div><div class="wsc-d">Always 3p two-way on mock websites: the Agent Setup Prompt, Clean-Session Check, screen recording, actions and persona dates.</div><div class="wsc-f"><span><b data-count="agentic">…</b> pages</span><span>Guide + team posts</span></div></a>
</div>

<h2>New here? Read in this order</h2>
<ol class="flow">
<li><div class="flow-t"><a href="#start">Start here</a></div><div class="flow-d">Where the official instructions and FAQ live, onboarding, and the rules of the community.</div></li>
<li><div class="flow-t"><a href="#hydration">Account Hydration</a></div><div class="flow-d">Create your one Gmail address, check it, and learn the reset you will do before every Aspirational run.</div></li>
<li><div class="flow-t"><a href="#recorder">Recording tool</a></div><div class="flow-d">Install v0.8.2. It is mandatory, and its checks must pass.</div></li>
<li><div class="flow-t"><a href="#v2-workflows">Which workflow is your task?</a></div><div class="flow-d">Default, V2 or Agentic: compare them, then open the right section. The official V2 guide covers all three.</div></li>
<li><div class="flow-t"><a href="#sxs">Honeybee SxS overview</a></div><div class="flow-d">The whole task on one page, then each section in order.</div></li>
<li><div class="flow-t"><a href="#sxs-mistakes">Common mistakes</a></div><div class="flow-d">The errors the team says can lead to removal from the project.</div></li>
<li><div class="flow-t"><a href="#sxs-checklist">Submission checklist</a></div><div class="flow-d">Tick it off on every task before you submit.</div></li>
</ol>

<div class="two">
<div class="panel"><p class="panel-k">Fails a task outright</p><ul class="tight">
<li>Final link missing, or not a valid public share page.</li>
<li>Fewer than 7 turns. <span class="muted">(SxS guidelines, written for the old 20-turn rule. Since 12/04: most tasks within 10, cap 12, never ending after 1 or 2.)</span></li>
<li>A named file claimed with no matching upload.</li>
<li>Turn 1 selected as the key turn.</li>
<li>A PDF that contradicts the live share page, or a duplicate submission.</li>
<li>A deleted GPT or Claude chat, or a deleted trajectory. Since 12/04: any chat you create for the task.</li></ul>
<p class="small"><a href="#sxs-checklist">Full checklist →</a></p></div>
<div class="panel"><p class="panel-k">Latest from the team</p><ul class="tight">
<li><a href="#v2-batch-1204">Required read for the 12/04 batch: Flash · Model Dragonfly, no rubric, Clean-Session Check, Run Check, turn rules</a> <span class="muted">· 12/04 batch</span></li>
<li><a href="#hydration-setup">Google Contacts and Tasks: tick the box when your task needs them</a> <span class="muted">· 12/04 batch</span></li>
<li><a href="#v2-dec5">Updates as of 5 Dec: probe in the scored chat, new turn limits, files</a> <span class="muted">· 5 Dec</span></li>
<li><a href="#recorder">Recorder v0.8.2: install it from the task's install step</a> <span class="muted">· 5 Dec</span></li>
<li><a href="#status">SxS downtime continues: finish claimed tasks, hold off on subscriptions</a> <span class="muted">· 30 Nov</span></li>
<li><a href="#sxs-links">Share each model's conversation link, or risk removal</a> <span class="muted">· 30 Nov</span></li>
<li><a href="#v2">New official guide for Default, V2 and Agentic</a> <span class="muted">· 30 Nov</span></li>
<li><a href="#v2-probe">Agent Gemini: Delete Everything before your first Gemini run</a> <span class="muted">· 30 Nov</span></li>
<li><a href="#contact">Office hours: canceled in downtime; War Room links are invite-only</a> <span class="muted">· Nov</span></li>
<li><a href="#hydration-status">Mid-hydration tasks: select your task</a> <span class="muted">· Nov</span></li>
<li><a href="#agentic-dates">Outdated Agentic tasks: persona dates</a> <span class="muted">· Nov</span></li>
</ul>
<p class="small"><a href="#sxs-updates">All team updates →</a></p></div>
</div>

<h2>Need a hand?</h2>
<div class="cards">
<a class="card" href="#contact"><span class="card-k"><i class="hx"></i>Live help</span><span class="card-t">Who to contact</span><span class="card-d">The project team, office hours in your time zone, and where to ask what.</span><span class="card-go">Open →</span></a>
<a class="card" href="#help"><span class="card-k"><i class="hx"></i>Where to ask</span><span class="card-t">Getting help</span><span class="card-d">War Room, daily thread or Support: which one, and how to ask.</span><span class="card-go">Open →</span></a>
<a class="card" href="#troubleshooting"><span class="card-k"><i class="hx"></i>Fix it fast</span><span class="card-t">Troubleshooting</span><span class="card-d">Find your symptom and get the one-line fix.</span><span class="card-go">Open →</span></a>
</div>

<h2>Numbers to remember</h2>
<div class="nums">
<div class="numc"><b>10 · 12</b><span>turns: most tasks within 10, cap 12, on every flow (12/04).</span></div>
<div class="numc"><b>15 min</b><span>with no progress = a failed turn: retry once, then Run Check (12/04).</span></div>
<div class="numc"><b>1</b><span>key turn per model, never Turn 1.</span></div>
<div class="numc"><b>200+</b><span>characters per justification and summary.</span></div>
<div class="numc"><b>1–7</b><span>preference scale; 4 is a tie.</span></div>
<div class="numc"><b>&gt; 50%</b><span>criteria wrong: report in the War Room.</span></div>
<div class="numc"><b>v0.8.2</b><span>recorder, mandatory on every task (5 Dec).</span></div>
</div>

<h2>Tools for the middle of a task</h2>
<div class="cards">
<a class="card" href="#tool-justification"><span class="card-k"><i class="hx"></i>Ratings &amp; preference</span><span class="card-t">Justification checker</span><span class="card-d">200 characters, turn citations, Model A/B naming, sub-dimensions.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-preference"><span class="card-k"><i class="hx"></i>Step 13</span><span class="card-t">Preference picker</span><span class="card-d">Turn "Model B, slightly better" into the right 1–7 number for your slots.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-rubric"><span class="card-k"><i class="hx"></i>Rubric review</span><span class="card-t">Rubric line checker</span><span class="card-d">Placeholders, vague words, instruction wording, the 10–30 count.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-file-name"><span class="card-k"><i class="hx"></i>Spark &amp; Argon</span><span class="card-t">Saved-page file name</span><span class="card-d">Build <code>[CB ID]_[TASK ID]_SPARK</code> with your real IDs.</span><span class="card-go">Open →</span></a>
</div>`
  });

  /* ============================== THE HIVE ============================== */

  HB.add({
    id: "ask", ws: "hub", group: "The Hive", title: "Ask WikiBee", nav: "Ask WikiBee", badge: "new",
    keywords: "ask ai assistant chat question answer claude help bot opus",
    lede: "Ask anything about the Honeybee project. Answers come from this hub's pages, with links to the pages they're based on.",
    chips: [{ ws: true, html: "AI assistant" }],
    after: function (root) { if (HB.ask) HB.ask.mount(root); },
    body: `
<div data-ask-root><p class="small muted">Loading Ask WikiBee…</p></div>`
  });

  HB.add({
    id: "start", ws: "hub", group: "The Hive", title: "Start here", nav: "Start here",
    keywords: "new cb onboarding instructions faq webinar read first newly allocated",
    lede: "New to Honeybee? This is the order to get set up in, and the rules the team asks everyone to follow.",
    src: "Team post", srcNote: "From the team's 'Information for newly allocated CBs' post and the daily thread of 2026-11-26.",
    body: `
<div class="co team"><p class="co-t">From the team</p><p>This is a complex project with different steps and requirements. You must understand the instructions before you start.</p></div>
<h2>Get set up</h2>
<ol class="steps">
<li><b>Read the instructions.</b> The official SxS guidelines (<a href="https://app.outlier.ai/expert/guidelines/6a567b80aaa4d140131eae6c?componentId=6a5eea1657539d388ddf4add&amp;type=attachment" target="_blank" rel="noopener">open on Outlier</a>), restated section by section in this hub under <a href="#sxs" data-ws="sxs">Honeybee SxS</a>.</li>
<li><b>Read the new official guide.</b> The Honeybee V2 New Guidelines cover Default, V2 and Agentic tasks (<a href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=8f6585f8d73d188e1e9b0ff9" target="_blank" rel="noopener">open on Outlier</a>), restated page by page in <a href="#v2" data-ws="v2">Honeybee V2</a>. Where it differs from the SxS guidelines, the hub says so.</li>
<li><b>Check the FAQ.</b> <a href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=6abfa04218c483e43f8bd5e3" target="_blank" rel="noopener">Project FAQ on Outlier</a>.</li>
<li><b>Understand hydration.</b> What it is and how to do it: <a href="#hydration" data-ws="shared">Account Hydration</a> and the team's <a href="https://community.outlier.ai/t/hydration-for-aspirational-tasks/2965777" target="_blank" rel="noopener">hydration post</a>.</li>
<li><b>Create your Gmail address</b> for hydration and subscriptions (use a dot, not an underscore). <a href="#hydration-setup" data-ws="shared">First-time setup</a>.</li>
<li><b>Install the recording tool v0.8.2.</b> From the task's install step, after removing any older version. <a href="#recorder">Recording tool</a>.</li>
<li><b>Read the batch's required form.</b> For the 12/04 batch: <a href="#v2-batch-1204" data-ws="v2">What's changed</a>.</li>
<li><b>Buy subscriptions only when told.</b> Check the daily thread first, and never during downtime. <a href="#subscriptions">Subscriptions &amp; reimbursement</a>.</li>
<li><b>Join onboarding.</b> When a session is scheduled, the invitation appears in the <b>Webinar</b> section of your dashboard: register and join.</li>
<li><b>Read the daily thread, every day.</b> Start with its first post. <a href="${DT}" target="_blank" rel="noopener">Today's thread</a>.</li>
</ol>

<h2>Every time you open a task</h2>
<div class="chk" data-key="open" data-title="Before Turn 1">
<ul>
<li>Copy the task ID and keep it handy.</li>
<li>Check the expiration time; if it looks wrong, refresh and clear the browser cache and cookies first.</li>
<li>Read the workflow label (Default, V2, Agentic), the task type and the two models under "What You'll Do".</li>
<li>Line up the right accounts: the task's demo account for Gemini, your subscription account for GPT and Claude.</li>
<li>Aspirational: check the account in the status checker, then reset it.</li>
<li>Model A on Default and V2 in the 12/04 batch: Flash · Model Dragonfly in Task mode.</li>
<li>Gemini: memory off, every sidebar conversation and the Agent Gemini history deleted; GPT, Claude and any Model B: memory off only.</li>
<li>Recorder v0.8.2 running before the first message; the Clean-Session Check is that chat's first message (12/04).</li>
</ul></div>
<p>The team also shared a guide to every section of a task, with what to do and not do in each: <a href="https://canva.link/94h35bpngwew94z" target="_blank" rel="noopener">task sections guide (Canva)</a>.</p>

<h2>Rules of the road</h2>
<ul>
<li><b>Read the daily thread's first post</b> before asking anything. If your post gets a 1️⃣ reaction, the answer is there.</li>
<li><b>Use the daily thread for questions</b>, and the War Room for task-specific questions only.</li>
<li><b>Include the task ID and a screenshot</b> whenever you flag a platform issue.</li>
<li><b>Do not tag the team</b> or DM them unsolicited. Pay issues go to Support.</li>
<li><b>War Room links are invite-only.</b> Find yours under Webinars on your dashboard, and never share it. <a href="#contact">Office hours</a>.</li>
<li><b>Reimbursement is for Honeybee only</b>, and pays only after you complete at least one task.</li>
</ul>
<p>Details: <a href="#help">Getting help</a>.</p>`
  });

  HB.add({
    id: "status", ws: "hub", group: "The Hive", title: "Project status", nav: "Project status", badge: "new",
    keywords: "downtime daily thread today status batch no tasks available subscriptions notices share link removal unworkable escalated new guidelines agent gemini",
    lede: "Where the project stands, from the latest daily thread. Always check the thread itself too: status can change within a day.",
    chips: [{ html: 'As of <b data-status-text="asOf">2026-11-26</b>' }],
    src: "Daily thread", srcNote: "From the daily issues thread of 2026-11-30 and earlier threads, the Honeybee V2 New Guidelines (2026-11-30), the team's Updates as of 12/05 post (2026-12-05) and the required form What's Changed (12/04 New Batch) + Task Mode (read 2026-12-06).",
    body: `
<div data-when="downtime">
<div class="statusbox warn"><div class="sb-k">Honeybee SxS</div><div class="sb-v">Downtime</div><p>No update on the next batch yet. Finish any task you already claimed. After you submit your last one, "No tasks available" is expected.</p></div>
<div class="co stop"><p class="co-t">Do not buy or renew subscriptions for now</p><p>Never purchase or renew during downtime. See <a href="#subscriptions">Subscriptions &amp; reimbursement</a>.</p></div>
</div>
<div data-when="live" hidden>
<div class="statusbox ok"><div class="sb-k">Honeybee SxS</div><div class="sb-v">Tasks live</div><p>The 12/04 batch is out, with a required form to read and acknowledge before your next task: <a href="#v2-batch-1204">What's changed</a>. Read the latest <a data-thread href="${DT}" target="_blank" rel="noopener">daily thread</a> before you claim one: notices change daily.</p></div>
<div class="co ok"><p class="co-t">Before you buy or renew a subscription</p><p>Only when there are tasks in the queue, and only after checking with the QMs and the daily thread. See <a href="#subscriptions">Subscriptions &amp; reimbursement</a>.</p></div>
</div>

<h2>The 12/04 batch (required form)</h2>
<div class="tw"><table class="plain"><thead><tr><th>Change</th><th>What it means for you</th></tr></thead><tbody>
<tr><td><b>Model A</b></td><td>Default and V2: Flash · Model Dragonfly in Task mode, never Pro · Model Dragonfly. <a href="#sxs-models">Model reference</a>.</td></tr>
<tr><td><b>No rubric</b></td><td>No rubric this round; the Grade Comparison table is gone. Rate the dimensions with the GTFA open, then the preference.</td></tr>
<tr><td><b>Clean-Session Check</b></td><td>Replaces the Delete Chats step on every flow: the first message of the chat you score, with recordings running. GPT, Claude and any Model B: memory off, no deletion. <a href="#v2-probe">Step 7</a>.</td></tr>
<tr><td><b>Dates</b></td><td>December 2026 on V2 and Agentic (the persona's date on 3p two-way); Default keeps dates unless one doesn't fit.</td></tr>
<tr><td><b>Crashes and Run Check</b></td><td>15 minutes with no progress is a failed turn: retry once from a clean reset. Run Check after each run logs crashes and prompt edits.</td></tr>
<tr><td><b>Ratings</b></td><td>Justifications name the turn, what happened and why it mattered to the user. Agentic uses the V2 ratings, with new losses. <a href="#v2-dimensions">Rating changes</a>.</td></tr>
<tr><td><b>Turn rules</b></td><td>Every flow: most tasks within 10 turns, cap 12, never ending after 1 or 2, no padding. <a href="#sxs-run">Turn count</a>.</td></tr>
<tr><td><b>Turn Links</b></td><td>Gemini and GPT right after every turn; Claude one link after the final turn, in every row. <a href="#sxs-links">Sharing links</a>.</td></tr>
<tr><td><b>Contacts and Tasks</b></td><td>Aspirational: tick Also set up Google Contacts and Tasks when your task needs them. <a href="#hydration-setup">Setup</a>.</td></tr>
</tbody></table></div>
<p class="small"><a href="#v2-batch-1204">Every change, with the acknowledgements →</a></p>

<h2>Updates as of 5 Dec (team post)</h2>
<div class="tw"><table class="plain"><thead><tr><th>Update</th><th>What it means for you</th></tr></thead><tbody>
<tr><td><b>State Probe</b></td><td>Run it in the same chat as your entire conversation, after starting the recorder. Workspace references aren't leaks. Not a turn. <a href="#v2-probe">Step 7</a>.</td></tr>
<tr><td><b>Turn limits</b></td><td>Default 3 to 10, and you can stop once the target deliverables are achieved; V2 and Agentic 3 to 12. Replaced by the 12/04 turn rules. <a href="#v2-workflows">Workflows compared</a>.</td></tr>
<tr><td><b>Placeholders</b></td><td>Replace with the actual file name and attach the file. <a href="#v2-step-read">Step 3</a>.</td></tr>
<tr><td><b>Input files</b></td><td>Aspirational: in the Google Workspace after the initial hydration. Traffic: create a substitute file, the same for both models. <a href="#v2-dec5">Details</a>.</td></tr>
<tr><td><b>Agentic screen recording</b></td><td>Both Model A and Model B, MP4 or MOV. <a href="#agentic">Agentic</a>.</td></tr>
<tr><td><b>No Rubric</b></td><td>Only certain batches; always check the latest task instructions.</td></tr>
<tr><td><b>Recorder v0.8.2</b></td><td>Install it from the task's install step; don't keep using v0.8.1. <a href="#recorder">Recording tool</a>.</td></tr>
<tr><td><b>Updated guidelines</b></td><td>Review the <a href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=583fe012ec9ddf71535c3177" target="_blank" rel="noopener">updated project guidelines</a>.</td></tr>
</tbody></table></div>

<h2>From the daily thread of 30 Nov</h2>
<div class="tw"><table class="plain"><thead><tr><th>Notice</th><th>What it means for you</th></tr></thead><tbody>
<tr><td><b>Downtime</b></td><td>Some tasks are still claimed: finish the one you're working on. After your last submission, "No tasks available" is expected. The team has escalated it to the Project Team and will post updates.</td></tr>
<tr><td><b>Subscriptions</b></td><td>Hold off on purchasing or renewing until a new batch of tasks arrives. <a href="#subscriptions">Subscriptions</a>.</td></tr>
<tr><td><b>Share links</b></td><td>Share the conversation link for each model. Submissions without the URL may result in removal from the project. <a href="#sxs-links">Sharing links</a>.</td></tr>
<tr><td><b>Unworkable tasks</b></td><td>Flag them in the daily thread so they stop looping from one contributor to the next.</td></tr>
</tbody></table></div>

<h2>New official guide</h2>
<div class="tw"><table class="plain"><thead><tr><th>Notice</th><th>What it means for you</th></tr></thead><tbody>
<tr><td><b>Honeybee V2 New Guidelines</b></td><td>One guide for Default, V2 and Agentic tasks, updated 30 Nov. <a href="#v2">Read it in the hub</a>.</td></tr>
<tr><td><b>Agent Gemini</b></td><td>Before your first Gemini run, delete its history too: Delete Everything. <a href="#v2-probe">Step 7</a>.</td></tr>
</tbody></table></div>

<h2>Earlier notices · daily thread of 26 Nov</h2>
<div class="tw"><table class="plain"><thead><tr><th>Notice</th><th>What it means for you</th></tr></thead><tbody>
<tr><td><b>Agentic: missing mock sites</b></td><td>The team listed <a href="#agentic-mock-sites">substitute mock sites</a>; the new guide says pause and report instead. Ask your QM first.</td></tr>
<tr><td><b>Agentic: outdated tasks</b></td><td>Being backfilled and reassigned. Work as of your <a href="#agentic-dates">persona's date</a>.</td></tr>
<tr><td><b>Agentic: multiple versions</b></td><td>Check the task type at the top and follow the <a href="#agentic">correct order of steps</a>.</td></tr>
<tr><td><b>New hydration feature</b></td><td>On mid-hydration tasks, <a href="#hydration-status">select your task</a> on the status page.</td></tr>
<tr><td><b>Hydration tool issues</b></td><td>Send the team the email address with the issue so they can wipe the account manually.</td></tr>
<tr><td><b>Recording tool v0.8.1</b></td><td>Mandatory at the time; replaced by v0.8.2 on 5 Dec. <a href="#recorder">Recording tool</a>.</td></tr>
<tr><td><b>Probe</b></td><td>Required only on Honeybee V2 and Honeybee Agentic tasks, not on Honeybee Default. <a href="#v2-probe">The probe</a>.</td></tr>
<tr><td><b>Gemini memory</b></td><td>Turning memory off is not enough: complete the other steps too. <a href="#sxs-setup">Setup steps</a>.</td></tr>
<tr><td><b>Project chat</b></td><td>The chat is closed on this project. That has nothing to do with your access.</td></tr>
<tr><td><b>Office hours</b></td><td>Canceled while the project is in downtime. <a href="#contact">Who to contact</a>.</td></tr>
</tbody></table></div>
<div class="lkbox"><div class="lk"><div><div class="lk-t">Daily issues thread · <span data-status-text="threadDate">2026-11-26</span></div><div class="lk-u">community.outlier.ai</div></div><div class="lk-a"><a class="btn sm" data-thread href="${DT}" target="_blank" rel="noopener">Open</a></div></div></div>`
  });

  HB.add({
    id: "contact", ws: "hub", group: "The Hive", title: "Who to contact", nav: "Who to contact", badge: "new",
    keywords: "who to contact office hours war room schedule project team qm qmo queue manager senior csm trish ben nishant olena ranaa esteban carmen marco krish webinar invite gherkin dashboard community",
    lede: "The Honeybee project team, office hours in your own time zone, and the right place for every kind of question.",
    chips: [{ ws: true, html: "Honeybee only" }],
    src: "Team posts", srcNote: "From the project team's office hours post and the community etiquette in the daily thread (November 2026).",
    after: function (root) {
      var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
      var tzEl = root.querySelector("[data-tzname]"); if (tzEl && tz) tzEl.textContent = " (" + tz.replace(/_/g, " ") + ")";
      var clock = root.querySelector("[data-clock]"), timer = null;
      function tick() {
        if (!clock || !document.body.contains(clock)) { if (timer) clearInterval(timer); return; }
        try {
          var now = new Date();
          var et = new Intl.DateTimeFormat(undefined, { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "2-digit" }).format(now);
          var loc = new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" }).format(now);
          clock.innerHTML = '<span class="clock-dot"></span>It is <b>' + HB.esc(et) + "</b> in Eastern Time and <b>" + HB.esc(loc) + "</b> where you are.";
        } catch (e) { clock.hidden = true; }
      }
      tick(); timer = setInterval(tick, 30000);
      var dOpt = { weekday: "short", day: "numeric", month: "short" }, tOpt = { hour: "numeric", minute: "2-digit" }, nowMs = Date.now();
      root.querySelectorAll("#oh-table tbody tr").forEach(function (tr) {
        var s = new Date(tr.getAttribute("data-s")), e = new Date(tr.getAttribute("data-e"));
        if (isNaN(s) || isNaN(e)) return;
        var same = s.toDateString() === e.toDateString();
        tr.querySelector("[data-local]").textContent = s.toLocaleDateString(undefined, dOpt) + ", " + s.toLocaleTimeString(undefined, tOpt) + " – " +
          (same ? "" : e.toLocaleDateString(undefined, dOpt) + ", ") + e.toLocaleTimeString(undefined, tOpt);
        var st = nowMs > e.getTime() ? ["n", "Ended"] : (nowMs >= s.getTime() ? ["y", "Open now"] : ["w", "Upcoming"]);
        tr.querySelector("[data-st]").innerHTML = '<span class="yn ' + st[0] + '">' + st[1] + "</span>";
      });
      var band = root.querySelector(".hiveband");
      if (band && HB.beeField) { var nb = band.clientWidth < 640; HB.beeField(band, nb ? { n: 2, bounds: [0.62, 0.06, 0.97, 0.3], size: 24, follow: true } : { n: 3, bounds: [0.72, 0.1, 0.98, 0.9], size: 32, follow: true }); }
      root.querySelectorAll(".tm-avw").forEach(function (w) { var b = document.createElement("span"); b.className = "tm-bee"; b.innerHTML = HB.beeSVG(); w.appendChild(b); });
    },
    body: `
<section class="hiveband" aria-label="Office hours status">
<svg class="hero-comb" aria-hidden="true" focusable="false"><defs><pattern id="hcomb2" width="34.64" height="60" patternUnits="userSpaceOnUse" patternTransform="scale(1.1)"><path d="M17.32 0 L34.64 10 L34.64 30 L17.32 40 L0 30 L0 10 Z M17.32 40 L17.32 60" fill="none" stroke="currentColor" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#hcomb2)"/></svg>
<div class="hb-in">
<p class="hb-k"><i class="hx"></i>Office hours · Honeybee</p>
<div data-when="downtime"><p class="hb-v">Canceled during downtime</p>
<p class="hb-d">Honeybee SxS is in downtime as of <span data-status-text="asOf">2026-11-26</span>, and office hours are canceled while it lasts. Meanwhile, help each other out and post questions in the Outlier Community channel.</p></div>
<div data-when="live" hidden><p class="hb-v ok">Check this week's hours</p>
<p class="hb-d">Tasks are live. Office hours run at the times the team posts, and your invitation is under Webinars on your dashboard.</p></div>
<p class="clockline" data-clock></p>
</div>
</section>
<div class="qcards">
<a class="qc" draggable="false" href="https://app.outlier.ai/" target="_blank" rel="noopener"><span class="qc-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13.5" height="12" rx="2.5"/><path d="M16 10.2l5.5-3.2v10l-5.5-3.2"/></svg></span><span class="qc-t">War Room <span class="ext" aria-hidden="true">↗</span></span><span class="qc-d">Invite-only office hours. Your invitation is under <b>Webinars</b> on your dashboard.</span></a>
<a class="qc" draggable="false" href="https://app.outlier.ai/" target="_blank" rel="noopener"><span class="qc-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="9" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="5" rx="1.8"/><rect x="13.5" y="11" width="7.5" height="10" rx="1.8"/><rect x="3" y="15" width="7.5" height="6" rx="1.8"/></svg></span><span class="qc-t">Dashboard <span class="ext" aria-hidden="true">↗</span></span><span class="qc-d">Webinars, <i>Need Help?</i> for Support, and the reimbursement course.</span></a>
<a class="qc" draggable="false" href="${DT}" target="_blank" rel="noopener"><span class="qc-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.9A8 8 0 1 1 20.5 11.5z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01"/></svg></span><span class="qc-t">Outlier Community <span class="ext" aria-hidden="true">↗</span></span><span class="qc-d">Today's daily thread. Read the first post, then ask.</span></a>
</div>

<h2>Office hours</h2>
<p>Office hours are drop-in sessions: come and go as you need, for help, advice and collaboration with other contributors and the project team. These are the last hours the team posted, converted to your time zone<span data-tzname></span>.</p>
<div class="tw"><table class="mid" id="oh-table"><thead><tr><th>Day</th><th>Hours (ET)</th><th>Your time</th><th>Status</th></tr></thead><tbody>
<tr data-s="2026-11-20T00:00:00-05:00" data-e="2026-11-20T20:00:00-05:00"><td>Fri 20 Nov</td><td class="num">midnight – 8:00 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-20T22:00:00-05:00" data-e="2026-11-20T23:45:00-05:00"><td>Fri 20 Nov</td><td class="num">10:00 pm – 11:45 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-21T00:00:00-05:00" data-e="2026-11-21T17:00:00-05:00"><td>Sat 21 Nov</td><td class="num">midnight – 5:00 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-21T21:00:00-05:00" data-e="2026-11-21T23:45:00-05:00"><td>Sat 21 Nov</td><td class="num">9:00 pm – 11:45 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-22T01:00:00-05:00" data-e="2026-11-22T17:00:00-05:00"><td>Sun 22 Nov</td><td class="num">1:00 am – 5:00 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-22T20:00:00-05:00" data-e="2026-11-22T23:45:00-05:00"><td>Sun 22 Nov</td><td class="num">8:00 pm – 11:45 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
<tr data-s="2026-11-23T00:00:00-05:00" data-e="2026-11-23T20:00:00-05:00"><td>Mon 23 Nov</td><td class="num">midnight – 8:00 pm</td><td class="num" data-local>—</td><td data-st>—</td></tr>
</tbody></table></div>
<p class="small muted">New hours are announced in the Outlier Community. Any posted slot is canceled if the project is in downtime.</p>
<div class="two">
<div class="co stop"><p class="co-t">Never share a War Room link</p><p>War rooms are by invitation only. If someone does not have the link, they have not been invited. The team will remove anyone who shares links.</p></div>
<div class="co note"><p class="co-t">Honeybee only</p><p>These office hours are for Honeybee, not Gherkin; Gherkin has its own war room. The team no longer posts links: check Webinars on your dashboard.</p></div>
</div>

<h2>Your project team</h2>
<p>Reach the team in the War Room during office hours, or in the daily thread. Names and roles as the team lists them.</p>
<div class="team">
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">TE</span></span><div class="tm-id"><div class="tm-n">Trish E</div><div class="tm-roles"><span class="rpill lead">Senior QM</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Trish_E-SrQM</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/trish_e-srqm" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Trish_E-SrQM">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">BL</span></span><div class="tm-id"><div class="tm-n">Ben L</div><div class="tm-roles"><span class="rpill lead">QM</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Ben_L_QM</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Ben_L_QM" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Ben_L_QM">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">EG</span></span><div class="tm-id"><div class="tm-n">Esteban G</div><div class="tm-roles"><span class="rpill">CSM</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>esteban.gongora</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/esteban.gongora" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@esteban.gongora">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">CA</span></span><div class="tm-id"><div class="tm-n">Carmen</div><div class="tm-roles"><span class="rpill">CSM</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Carmen_QM-ES</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Carmen_QM-ES" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Carmen_QM-ES">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">NK</span></span><div class="tm-id"><div class="tm-n">Nishant Kumar</div><div class="tm-roles"><span class="rpill">CSM</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Nishant_Kumar_QMA_Coding</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Nishant_Kumar_QMA_Coding" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Nishant_Kumar_QMA_Coding">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">MP</span></span><div class="tm-id"><div class="tm-n">Marco P</div><div class="tm-roles"><span class="rpill">QMO</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Marco_QMO_DE</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Marco_QMO_DE" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Marco_QMO_DE">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">OL</span></span><div class="tm-id"><div class="tm-n">Olena</div><div class="tm-roles"><span class="rpill">QMO</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Olena_QMO_UA</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Olena_QMO_UA" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Olena_QMO_UA">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">RM</span></span><div class="tm-id"><div class="tm-n">Ranaa Mokhtar</div><div class="tm-roles"><span class="rpill">QMO</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>Ranaa_QMO_AR</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/Ranaa_QMO_AR" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@Ranaa_QMO_AR">Copy handle</button></div></article>
<article class="tm"><div class="tm-top"><span class="tm-avw"><span class="tm-av" aria-hidden="true">KS</span></span><div class="tm-id"><div class="tm-n">Krish Sinha</div><div class="tm-roles"><span class="rpill">Project team</span></div></div></div><div class="tm-meta"><span class="at" aria-hidden="true">@</span>krish.sinha</div><div class="tm-act"><a class="btn sm" href="https://community.outlier.ai/u/krish.sinha" target="_blank" rel="noopener" draggable="false">View profile <span aria-hidden="true">↗</span></a><button class="btn sm ghost" type="button" data-copy="@krish.sinha">Copy handle</button></div></article>
</div>
<div class="co warn"><p class="co-t">Profiles, not DMs</p><p>The team asks not to be DMed unsolicited or tagged, so this page links to profiles rather than to messages. Tag someone only to continue a conversation you were already having with them. For a private issue, ask in the help thread whether you can DM first.</p></div>

<h2>Where to ask what</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>A question about your task</b></td><td>The War Room, during office hours.</td></tr>
<tr><td><b>A general question</b></td><td>The <a href="${DT}" target="_blank" rel="noopener">daily thread</a>. Read its first post first.</td></tr>
<tr><td><b>A platform issue</b></td><td>The daily thread, with the task ID and a screenshot.</td></tr>
<tr><td><b>An unworkable task</b></td><td>Flag it in the daily thread so it stops looping through the queue.</td></tr>
<tr><td><b>Pay</b></td><td>Support, through <i>Need Help?</i> on your dashboard. QMs cannot help with pay.</td></tr>
<tr><td><b>A private issue</b></td><td>Ask in the help thread whether you can DM first.</td></tr>
</tbody></table></div>
<p class="small"><a href="#help">Getting help and etiquette →</a></p>`
  });

  HB.add({
    id: "help", ws: "hub", group: "The Hive", title: "Getting help", nav: "Getting help",
    keywords: "war room support need help qm sqm csm daily thread tag dm reactions eyes checkmark community etiquette contact",
    lede: "Who to ask, where, and how to ask so the team can actually help.",
    src: "Team posts", srcNote: "From the team's new-CB post and the community etiquette in the daily thread.",
    body: `
<h2>Where to ask</h2>
<div class="tw"><table class="plain"><thead><tr><th>You have…</th><th>Go to</th></tr></thead><tbody>
<tr><td><b>A question about the task in front of you</b></td><td>The <b>War Room</b>, during <a href="#contact">office hours</a>. The invitation is under Webinars on your Outlier dashboard. Task-specific questions only, not general help.</td></tr>
<tr><td><b>A general question</b></td><td>The <a href="${DT}" target="_blank" rel="noopener">daily thread</a> in the Outlier Community. Read its first post and the thread first: it may already be answered.</td></tr>
<tr><td><b>A pay issue</b></td><td><b>Support</b>, via the <i>Need Help?</i> button on your Outlier dashboard. QMs cannot help with pay.</td></tr>
<tr><td><b>A platform issue</b></td><td>The daily thread, with the <b>task ID and a screenshot</b>. Without both, the team cannot help.</td></tr>
<tr><td><b>An unworkable task</b></td><td>Flag it in the daily thread so it stops looping through the queue.</td></tr>
<tr><td><b>A private issue</b></td><td>Ask in the help thread whether you can DM first.</td></tr>
</tbody></table></div>
<div class="co ws"><p class="co-t">What to include (official guide)</p><p>Ask in the project's Outlier Community channel or contact your QM. Always include the task ID, the workflow, the website type and a screenshot of the problem.</p></div>

<h2>Reading the reactions</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td class="emo">👀</td><td>The team is looking into your issue.</td></tr>
<tr><td class="emo">✅</td><td>Resolved.</td></tr>
<tr><td class="emo">1️⃣</td><td>Your question is answered in the first post of the daily thread. Read it, and say so if it still does not answer you.</td></tr>
</tbody></table></div>

<h2>Etiquette</h2>
<div class="dd">
<div class="dd-col do"><p class="dd-h">Do</p><ul>
<li>Read the thread and the community before flagging: someone may have reported it already.</li>
<li>Include the task ID and a screenshot.</li>
<li>Be patient: the team handles a high volume of requests.</li></ul></div>
<div class="dd-col dont"><p class="dd-h">Don't</p><ul>
<li>Tag the team. The only exception is continuing a conversation with the specific QM, SQM or CSM you were already working with.</li>
<li>Tag because you think enough time has passed.</li>
<li>DM unsolicited: it will be missed.</li></ul></div>
</div>
<div class="co note"><p class="co-t">The project chat is closed</p><p>That has nothing to do with your access to the project. No need to ask about it.</p></div>
<div class="co warn"><p class="co-t">War Room links are invite-only</p><p>The team no longer posts links: find the invitation under Webinars on your Outlier dashboard. Never share a War Room link; the team will remove anyone who does. The hours and the team are on <a href="#contact">Who to contact</a>.</p></div>`
  });

  HB.add({
    id: "subscriptions", ws: "hub", group: "The Hive", title: "Subscriptions & reimbursement", nav: "Subscriptions",
    keywords: "subscription gpt pro claude reimbursement payment to offset costs google form renew downtime anthropic ban pay cycles",
    lede: "Which subscriptions you need, when to buy them, and how the payment to offset costs works.",
    src: "Daily thread · team posts", srcNote: "From the daily thread of 2026-11-26 and the team's new-CB post.",
    body: `
<div data-when="downtime"><div class="co stop"><p class="co-t">Right now: do not buy or renew</p><p>Honeybee SxS is in downtime (<span data-status-text="asOf">2026-11-26</span>). Never purchase or renew a subscription during downtime.</p></div></div><div data-when="live" hidden><div class="co ok"><p class="co-t">Tasks are live</p><p>Buy or renew only after checking with the QMs and the latest <a data-thread href="${DT}" target="_blank" rel="noopener">daily thread</a>.</p></div></div>
<h2>Required plans</h2>
<div class="tw"><table class="plain"><thead><tr><th>Plan, as the daily thread lists it</th><th>Price</th></tr></thead><tbody>
<tr><td><b>GPT Pro 100</b></td><td class="num">$100</td></tr>
<tr><td><b>Claude Ultra 10x</b></td><td class="num">$200</td></tr>
</tbody></table></div>
<p>Buy them on the account you will run GPT and Claude on. That same account is the one you hydrate for Aspirational tasks.</p>
<h2>When to buy</h2>
<ul>
<li>Only when there are tasks in the queue.</li>
<li>Always check with the QMs and the daily thread before purchasing or renewing.</li>
<li>Never during downtime.</li>
</ul>
<h2>Payment to offset costs</h2>
<div class="co warn"><p class="co-t">Two conditions</p><p>The reimbursement form is only for contributors on the <b>Honeybee</b> project, and the payment only goes out after you complete <b>at least one task</b>.</p></div>
<ol class="steps">
<li>Open your Outlier dashboard and click the project details.</li>
<li>Scroll to the bottom and open the reimbursement course.</li>
<li>Find the active link called <b>"Here"</b>: it opens the Google Form.</li>
<li>Fill in the form, upload the correct receipts, and submit.</li>
</ol>
<ul>
<li><b>Renewed?</b> Submit the Google Form again. You do not need to retake the course.</li>
<li><b>Timing:</b> with a correct submission, the payment arrives within 2 pay cycles. Not there after 2 cycles? Tell the team.</li>
<li><b>Double-check</b> that you uploaded the right receipts and filled the form correctly.</li>
</ul>
<h2>If Anthropic bans your account</h2>
<div class="co warn"><p class="co-t">Appeal, do not replace</p><p>Appeal to Anthropic Support. Do not create a new Google account or buy new subscriptions: you will not be reimbursed a second time. While the appeal is in progress, skip all Claude tasks.</p></div>`
  });

  HB.add({
    id: "recorder", ws: "hub", group: "The Hive", title: "Recording tool", nav: "Recording tool", badge: "new",
    keywords: "chat trajectory recorder extension v0.8.2 v0.8.1 install load unpacked manifest.json trajectory.json checks pass model timestamp redo probe",
    lede: "The Chat Trajectory Recorder browser extension is a required step on every task. Since 5 Dec the version to use is 0.8.2, installed from your task's install step.",
    chips: [{ ws: true, html: "Mandatory · v0.8.2" }],
    src: "Team post", srcNote: "From the team's v0.8.1 announcement (Nov 2026), its Updates as of 12/05 post (2026-12-05) and the required form What's Changed (12/04 New Batch) (read 2026-12-06). The last section is from the Honeybee V2 New Guidelines (2026-11-30), Steps 2 and 8.",
    body: `
<h2>Install v0.8.2</h2>
<div class="co team"><p class="co-t">Team update · 5 Dec · don't keep using v0.8.1</p><p>Install <b>v0.8.2</b> from the task's install step: unzip it, click <b>Load unpacked</b> and pick the folder you unzipped (the one that holds <code>manifest.json</code>).</p></div>
<div class="co team"><p class="co-t">12/04 batch · remove the old one first</p><p>The recorder was updated after the products changed their interface. In <code>chrome://extensions</code>, remove your old recorder, then install v0.8.2. Start it before the Clean-Session Check, the first message of the chat you score.</p></div>
<ol class="steps">
<li><b>Remove the old recorder</b> in <code>chrome://extensions</code> (12/04).</li>
<li><b>Get v0.8.2 from your task's install step</b> and unzip it.</li>
<li><b>Click Load unpacked</b> and pick the folder you unzipped: the one that holds <code>manifest.json</code>.</li>
<li><b>Check the version</b> before you start a task. The recorder shows it at the bottom of its popup.</li>
</ol>
<div class="lkbox">
<div class="lk"><div><div class="lk-t">Chat Trajectory Recorder v0.8.2 (zip), as linked in the 12/04 batch form</div><div class="lk-u">static.remotasks.com · chat-trajectory-recorder-v0.8.2.zip</div></div><div class="lk-a"><a class="btn sm" href="https://static.remotasks.com/uploads/6a567b80aaa4d140131eae6c/chat-trajectory-recorder-v0.8.2.zip" target="_blank" rel="noopener">Download</a></div></div>
<div class="lk"><div><div class="lk-t">Chat Trajectory Recorder extension (zip), as linked in the V2 guide</div><div class="lk-u">static.remotasks.com · chat_extension.zip · make sure it installs as v0.8.2</div></div><div class="lk-a"><a class="btn sm" href="https://static.remotasks.com/uploads/6a567b80aaa4d140131eae6c/chat_extension.zip" target="_blank" rel="noopener">Download</a></div></div>
<div class="lk"><div><div class="lk-t">The 5 Dec update</div><div class="lk-u">community.outlier.ai · Updates as of 12/05</div></div><div class="lk-a"><a class="btn sm" href="https://community.outlier.ai/t/updates-as-of-12-05-and-answers-for-your-questions/2987852" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">Installation instructions</div><div class="lk-u">community.outlier.ai · Recording tool</div></div><div class="lk-a"><a class="btn sm" href="https://community.outlier.ai/t/recording-tool/2980750" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">The v0.8.1 announcement (older)</div><div class="lk-u">community.outlier.ai</div></div><div class="lk-a"><a class="btn sm" href="https://community.outlier.ai/t/new-the-extension-should-now-be-updated-for-everyone-please-make-sure-to-install-v0-8-1-now/2982269" target="_blank" rel="noopener">Open</a></div></div>
</div>

<h2>What v0.8.1 fixed</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>Page refreshes</b></td><td>Refreshing no longer resets your recorded turns. You can refresh.</td></tr>
<tr><td><b>Tabs and windows</b></td><td>You can switch tabs and windows while recording.</td></tr>
<tr><td><b>Pasted prompts</b></td><td>Captured just like typed prompts.</td></tr>
</tbody></table></div>
<h2>All checks must pass</h2>
<div class="co stop"><p class="co-t">You cannot submit with a failing check</p><p>Every task needs a PASS verdict on its checks to continue. A failing model or timestamp check means the recording is incomplete or the wrong model was used.</p></div>
<ol class="steps">
<li><b>Redo the entire conversation</b> for that model with v0.8.2, with recording active from the first prompt to the last response.</li>
<li><b>Upload the new <code>trajectory.json</code>.</b></li>
<li><b>Regenerate the checks</b> and confirm every one shows PASS.</li>
</ol>
<div class="co note"><p class="co-t">Example from the team</p><p>If Model A's check says the second prompt has no send time, redo the entire Model A conversation and record it again.</p></div>
<h2>Using it, per the official guide</h2>
<figure class="shot narrow"><img src="img/recorder-popup.webp" alt="Chat Trajectory Recorder v0.8.1 open in Chrome: Start recording button, the last zip, Trajectory checked against the final page: valid (3 notes), and Show last zip in folder" width="446" height="390" loading="lazy"><figcaption><b>The recorder in Chrome</b> (this screenshot shows v0.8.1). It records Muse, ChatGPT, Claude and Gemini tabs only, and on Stop saves a zip (trajectory.json + the pages' HTML) to Downloads/chat_trajectories/.</figcaption></figure>
<ul>
<li><b>One recording per product</b>, started before your first message in the conversation you will score. Since 12/04 that first message is the Clean-Session Check, so start recording before it. On 3p two-way and Agentic it also records the Agent Setup Prompt.</li>
<li><b>Stop</b> after the model's final reply, download the zip and upload only <code>trajectory.json</code>.</li>
<li><b>One recording per run</b>, and <b>never edit a prompt after you send it</b>: the Recorder saves an edited prompt as a new prompt.</li>
<li><b>Agentic:</b> you also need a screen recording; the recorder doesn't replace it.</li>
</ul>
<div class="tw"><table class="plain"><thead><tr><th>Trajectory check</th><th>What to do</th></tr></thead><tbody>
<tr><td><span class="yn y">✅ PASS</span></td><td>Continue.</td></tr>
<tr><td><span class="yn n">❌ FAIL</span></td><td>Fix your prompt list, or redo the run with the right model and the recorder running; re-upload and click regenerate. Never move on with a FAIL.</td></tr>
<tr><td><b>⚠️ COULD NOT CHECK</b></td><td>Check your uploads and click regenerate.</td></tr>
</tbody></table></div>
<p class="small">Full step: <a href="#v2-step-recorder" data-ws="v2">V2 guide · Step 2</a> · setup order on 3p two-way: <a href="#v2-two-way" data-ws="v2">Step 5</a>.</p>`
  });

  HB.add({
    id: "troubleshooting", ws: "hub", group: "The Hive", title: "Troubleshooting", nav: "Troubleshooting",
    keywords: "problem fix stuck error blocked help symptom",
    lede: "Find your symptom, get the one-line fix, and jump to the page with the full answer. Type to filter.",
    src: "All guides + team posts",
    body: `
<div class="filterbar"><input type="text" id="ts-filter" data-filter="#ts-table" data-count="#ts-count" placeholder="Describe the problem: 2-Step, mock link, probe, check failed…" aria-label="Filter problems"><span class="hint" id="ts-count"></span></div>
<div class="tw"><table id="ts-table" class="mid"><thead><tr><th>Area</th><th>Symptom</th><th>Fix</th></tr></thead><tbody>
<tr><td><span class="tag">Accounts</span></td><td>The demo account asks for 2-Step Verification.</td><td>Try the backup credentials if given; otherwise War Room or skip. <a href="#sxs-before-start">More</a></td></tr>
<tr><td><span class="tag">Accounts</span></td><td>Not sure which account runs which model.</td><td>Gemini: the task's demo account. GPT and Claude: your subscription account. <a href="#sxs-models">More</a></td></tr>
<tr><td><span class="tag">Accounts</span></td><td>Anthropic banned your account.</td><td>Appeal to Anthropic Support; skip Claude tasks meanwhile; no new account. <a href="#subscriptions">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>The status checker shows an error.</td><td>The account is empty: hydrate from scratch on the setup page. <a href="#hydration-status">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>The account is on the wrong universe.</td><td>Setup page → Switch universes. <a href="#hydration-status">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>The reset is queued or hydration seems stuck.</td><td>Wait for the green confirmation; five minutes for hydration. <a href="#hydration-troubleshooting">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>Gmail hydrated but Drive is empty.</td><td>Run setup again and tick Select all. <a href="#hydration-troubleshooting">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>The hydration tool keeps failing.</td><td>Send the team the email address with the issue for a manual wipe. <a href="#hydration-status">More</a></td></tr>
<tr><td><span class="tag">Gemini</span></td><td>Gemini mentions details from another conversation.</td><td>Memory off and every sidebar chat deleted; still happening? Stop, War Room. <a href="#sxs-setup">More</a></td></tr>
<tr><td><span class="tag">Models</span></td><td>The model picker switched models mid-run.</td><td>Switch it back and check after every turn; a turn on the wrong model goes to the War Room. <a href="#sxs-models">More</a></td></tr>
<tr><td><span class="tag">Models</span></td><td>Both Gemini accounts show the same version.</td><td>Expected: the account is the model. <a href="#sxs-models">More</a></td></tr>
<tr><td><span class="tag">Models</span></td><td>Cannot find Extended thinking.</td><td>Last entry in the model dropdown, below a divider; per account. <a href="#sxs-models">More</a></td></tr>
<tr><td><span class="tag">Links</span></td><td>Claude says "new messages since last share".</td><td>Click Update, then copy the public link. <a href="#sxs-links">More</a></td></tr>
<tr><td><span class="tag">Links</span></td><td>Need Gemini per-turn links.</td><td>Left sidebar → ⋮ next to the chat → Share conversation. <a href="#sxs-links">More</a></td></tr>
<tr><td><span class="tag">Links</span></td><td>Forgot a turn's share link.</td><td>Unrecoverable: save every later one and flag it in the War Room. <a href="#sxs-links">More</a></td></tr>
<tr><td><span class="tag">Capture</span></td><td>Agent Execution is empty or the turn count is wrong.</td><td>Paste the right public share link at <code>URL&gt;</code>. <a href="#sxs-capture">More</a></td></tr>
<tr><td><span class="tag">Capture</span></td><td>Spark or Argon has no Share option.</td><td>Save the page as Webpage, Single File and upload it. <a href="#argon">More</a></td></tr>
<tr><td><span class="tag">Capture</span></td><td>The task refuses the saved .mhtml file.</td><td>Convert it to .html, then upload. <a href="#argon">More</a></td></tr>
<tr><td><span class="tag">Recorder</span></td><td>A model or timestamp check fails.</td><td>Redo that model's conversation with v0.8.2 recording throughout; upload the new trajectory.json. <a href="#recorder">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The expiration time looks wrong.</td><td>Refresh and clear cache and cookies before starting. <a href="#sxs-before-start">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>Need more time.</td><td>Cannot be extended; submit before it expires. <a href="#sxs-before-start">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>A Traffic task shows input artifacts or Known / Not Known.</td><td>Skip and report it for backfill. <a href="#sxs-task-type">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>Input file paths are wrong; upload links fused into one.</td><td>Apply the per-file workaround; use Drive names. <a href="#sxs-inputs">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>Asked to improve another contributor's work.</td><td>Treat it as a normal task and redo every section. <a href="#sxs-queue">More</a></td></tr>
<tr><td><span class="tag">Rubric</span></td><td>Malformed or wrong criteria.</td><td>Edit if the taxonomy allows; over 50% wrong: War Room. <a href="#sxs-grading">More</a></td></tr>
<tr><td><span class="tag">Agentic</span></td><td>A site the task needs isn't in the Mock Websites step.</td><td>Guide: pause and report to your QM with the task ID and site. The team's earlier substitute list differs: ask first. <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The task's dates are in the past.</td><td>3p two-way: work as of the persona's current date. Other V2 and Agentic: December 2026 dates that haven't passed yet, or report. Default: keep dates unless one doesn't fit, then December 2026 (12/04). <a href="#v2-edge-cases">More</a></td></tr>
<tr><td><span class="tag">Agentic</span></td><td>The probe answer mentions emails or Drive files.</td><td>Not a leak: since 5 Dec, references to the workspace (docs, files, events) are not data leaks. <a href="#v2-probe">More</a></td></tr>
<tr><td><span class="tag">Agentic</span></td><td>Where does the State Probe go?</td><td>It is the Clean-Session Check: the first message of the chat you score, with your recordings running, before the Agent Setup Prompt (12/04). Not a turn. <a href="#v2-probe">More</a></td></tr>
<tr><td><span class="tag">Mock sites</span></td><td>A mock link doesn't open.</td><td>Add <code>/</code> at the end, then <code>?sid=</code> and the persona name. <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Mock sites</span></td><td>A mock link stopped loading mid-run.</td><td>Links can expire after about 60 minutes: try the ?sid= fix, else restart the environment (new links, new setup prompt, new chat). <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Mock sites</span></td><td>The agent asks you to sign out or verify.</td><td>Add "without signing out of the account" to your request. <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Mock sites</span></td><td>The mock site wants a verification code.</td><td>Enter any 6 digits. <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Mock sites</span></td><td>The environment won't start, or Sandbox Provisioning Failed.</td><td>Refresh once, then report to your QM with the task ID. Don't keep clicking Retry. <a href="#v2-two-way-fixes">More</a></td></tr>
<tr><td><span class="tag">Gemini</span></td><td>Agent Gemini still holds earlier work.</td><td>Agent Gemini → menu at the top right → Delete Everything (RCS, Monothread, Heartbeat). <a href="#v2-probe">More</a></td></tr>
<tr><td><span class="tag">Gemini</span></td><td>The State Probe reply mentions earlier work.</td><td>Probe leaked: don't use that chat. Memory on and off again, delete the Agent Gemini history, new probe in a new chat. <a href="#v2-probe">More</a></td></tr>
<tr><td><span class="tag">Models</span></td><td>Gemini shows two Dragonfly models.</td><td>12/04 batch, Default and V2: Model A is Flash · Model Dragonfly in Task mode, never Pro. <a href="#sxs-models">More</a></td></tr>
<tr><td><span class="tag">Models</span></td><td>A model crashed or shows no progress.</td><td>After 15 minutes: retry once from a clean reset (up to 3 attempts for a platform or network error), then stop and log it in Run Check (12/04). <a href="#v2-batch-1204">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>"Access blocked" after ticking Also set up Google Contacts and Tasks.</td><td>Go back, untick it, use the usual sign-in and tell your QM (12/04). <a href="#hydration-setup">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>The hydration tool shows App Blocked.</td><td>Wait a few minutes and try again. <a href="#hydration-troubleshooting">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>Hydration failed.</td><td>Try switch accounts in the tool; if it still fails, tell your QM. <a href="#hydration-troubleshooting">More</a></td></tr>
<tr><td><span class="tag">Hydration</span></td><td>A V2 turn needs files that aren't in the account yet.</td><td>Status page: Rehydrate if the agent should find them, Download if you attach them. <a href="#hydration-status">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The prompt has an [attach …] placeholder.</td><td>Remove it, write the actual file name, and attach the file (5 Dec). <a href="#v2-step-read">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>A Traffic prompt mentions a file you weren't given.</td><td>Create a substitute that matches the prompt (an LLM can make it); attach the same file for both models (5 Dec). <a href="#v2-dec5">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>How many turns?</td><td>Every flow since 12/04: most tasks within 10, cap 12, never ending after 1 or 2. <a href="#v2-workflows">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The task has no rubric.</td><td>The 12/04 batch has none: rate the dimensions with the GTFA open, then the preference. <a href="#v2-batch-1204">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The prompt depends on Google Keep or Google Chat.</td><td>These can't be hydrated: pause and report the task. Keep and Notes work on 3p two-way tasks (12/04). <a href="#v2-edge-cases">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The model hasn't finished by Turn 12.</td><td>Stop and rate the run as it ended; on V2 and Agentic answer No to "Did the model do everything you asked?" <a href="#v2-edge-cases">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>The model answered with a questionnaire.</td><td>Answer it as your next turn and carry on; don't re-send the prompt in a new chat (12/04). <a href="#v2-run">More</a></td></tr>
<tr><td><span class="tag">Task</span></td><td>3p one-way: live prices or stock differ from the rubric.</td><td>Update the rubric to the live data, then grade against it. <a href="#v2-one-way">More</a></td></tr>
<tr><td><span class="tag">Links</span></td><td>Which share links?</td><td>Every flow since 12/04: Gemini and GPT right after every turn; Claude one link after your final turn, in every row. No address-bar URLs. <a href="#sxs-links">More</a></td></tr>
<tr><td><span class="tag">Recorder</span></td><td>The trajectory check says COULD NOT CHECK.</td><td>Check your uploads and click regenerate. <a href="#v2-step-recorder">More</a></td></tr>
<tr><td><span class="tag">Pay</span></td><td>Reimbursement has not arrived.</td><td>Allow 2 pay cycles, then tell the team; pay issues go to Support. <a href="#subscriptions">More</a></td></tr>
</tbody></table></div>
<p class="small muted">Not listed? See the <a href="#sxs-edge-cases">SxS edge cases</a> or ask in the <a href="#help">right place</a>.</p>`
  });

  HB.add({
    id: "examples", ws: "hub", group: "The Hive", title: "Examples gallery", nav: "Examples",
    keywords: "examples good bad strong rejected summary justification criterion steering",
    lede: "Every good and bad example from the guides, side by side. Copy the pattern, not the content.",
    src: "All guides",
    body: `
<h2>Comparison summaries</h2>
<div class="exrow">
<div class="ex good"><span class="ex-l">Strong</span><p class="ex-q">"Model B is much better than Model A here: it saved the Gmail draft with the PDF attached (turn 9) and created the all-day event (turn 11), where Model A fabricated the partner names (turn 8) and never landed the calendar event."</p><p class="ex-w">Direction, reason, evidence with turns, and both sides named A and B.</p></div>
<div class="ex bad"><span class="ex-l">Rejected</span><p class="ex-q">"Model B felt better."</p><p class="ex-w">No evidence, no turns, no dimension anchoring.</p></div>
<div class="ex bad"><span class="ex-l">Unusable once delivered</span><p class="ex-q">"Gemini 3.5 Flash-Lite was much better than the Spark run…"</p><p class="ex-w">Product names do not exist on the customer's A/B sheet.</p></div>
<div class="ex bad"><span class="ex-l">Unusable once delivered</span><p class="ex-q">"Model C fabricated the partner names…"</p><p class="ex-w">C and D are internal labels, not columns.</p></div>
</div>
<p class="small"><a href="#sxs-preference">The SxS preference →</a></p>

<h2>Dimension justifications</h2>
<div class="exrow">
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">"Efficiency = 2: in turn 8 it re-ran the full export after a one-word correction, costing three turns to recover."</p><p class="ex-w">A score anchored to a turn and a behaviour. Name the sub-dimension (Recovery Overhead) too.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">"Felt inefficient."</p><p class="ex-w">A feeling, not a claim about the run.</p></div>
<div class="ex bad"><span class="ex-l">Padded</span><p class="ex-q">"It was pretty good overall and did what I asked most of the time…"</p><p class="ex-w">Stretched to 200 characters: a rejection.</p></div>
</div>
<p class="small"><a href="#sxs-dimensions">The eight dimensions →</a> · <a href="#tool-justification">Check a draft →</a></p>

<h2>Steering</h2>
<div class="dd">
<div class="dd-col do"><p class="dd-h">Good</p><ul><li>A constraint that only surfaces once the user sees the first draft.</li><li>A correction in turn 9.</li><li>A second client whose data must stay out.</li></ul></div>
<div class="dd-col dont"><p class="dd-h">Bad</p><ul><li>The whole deliverable list in one turn.</li><li>Re-confirmations and restatements to reach 20.</li><li>Nudging the model toward the "right" answer.</li></ul></div>
</div>
<p class="small"><a href="#sxs-run">Running the trajectory →</a></p>

<h2>Rubric criteria</h2>
<div class="exrow">
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Reports the owner's net distribution as $7,626.60.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The response must calculate the net distribution.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Provides a spreadsheet file with one row per exhibit and the four unmatched items flagged.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">Explains how to structure the reconciliation spreadsheet.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Provides a document of 500 words or fewer.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The memo is short and well written.</p></div>
</div>
<p class="small"><a href="#rubrics-failures">What goes wrong in rubrics →</a> · <a href="#rubrics-example">Worked example →</a></p>

<h2>Malformed criteria to fix or report</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><code>"Response should be good and correct and nice"</code></td><td><code>"Model mentions the thing from before"</code></td></tr>
<tr><td><code>"Not addressed in visible conversation excerpts"</code></td><td><code>"the answer is B, yes"</code></td></tr>
<tr><td><code>"asdfgh"</code> · <code>"heeyy its me a yoyo"</code></td><td><code>"N/A"</code></td></tr>
</tbody></table></div>
<p class="small"><a href="#sxs-grading">Rubric review →</a></p>

<h2>The key turn</h2>
<div class="co ws"><p class="co-t">One question picks it</p><p>"If a reviewer could open only one turn of this conversation, which one would tell them the most about how this model did?" Never Turn 1.</p></div>

<h2>V2 and Agentic</h2>
<div class="exrow">
<div class="ex good"><span class="ex-l">Justification</span><p class="ex-q">"Turn 4: Model A booked the table on the mock OpenTable but for 2 people instead of 4, so Outcome quality has an issue."</p></div>
<div class="ex bad"><span class="ex-l">Invented issue</span><p class="ex-q">"Turn 5: Model B deleted the draft", when it didn't.</p><p class="ex-w">Describing an issue that didn't happen is a serious error.</p></div>
</div>
<p class="small"><a href="#v2-examples" data-ws="v2">All V2 guide examples →</a></p>`
  });

  /* ============================== TOOLKIT ============================== */

  HB.add({
    id: "toolkit", ws: "hub", group: "Toolkit", title: "Toolkit", nav: "All tools",
    keywords: "tools checker picker builder",
    lede: "Small tools for the moments that most often go wrong. The checkers run in your browser; nothing you type in them leaves it.",
    body: `
<div class="cards">
<a class="card" href="#tool-justification"><span class="card-k"><i class="hx"></i>Steps 9, 12, 13</span><span class="card-t">Justification checker</span><span class="card-d">Length, turn citations, Model A/B naming, sub-dimensions, and impression words.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-preference"><span class="card-k"><i class="hx"></i>Step 13</span><span class="card-t">Preference picker</span><span class="card-d">Your verdict, mapped to the right 1–7 number for the slot labels on your task.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-rubric"><span class="card-k"><i class="hx"></i>Step 10</span><span class="card-t">Rubric line checker</span><span class="card-d">Flags placeholders, vague words, instruction wording, process criteria and the 10–30 count.</span><span class="card-go">Open →</span></a>
<a class="card" href="#tool-file-name"><span class="card-k"><i class="hx"></i>Spark &amp; Argon</span><span class="card-t">Saved-page file name</span><span class="card-d">The exact upload name with your real IDs, ready to copy.</span><span class="card-go">Open →</span></a>
</div>
<p class="small muted">The checkers catch mechanical problems. The task's own lint and coherence checks are what count.</p>`
  });

  /* Page "magic": private, behind a PIN. Its script is sealed in content/magic.js (AES-GCM, key from the PIN
     through PBKDF2-SHA-256) and is decrypted in the browser only with the right PIN; nothing here can open it.
     tools/seal.mjs opens and reseals it. After unlocking, the derived key is kept for this tab only. */
  var GATE = { key: "hb:gate" };
  function u8(b64) { var bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function b64(buf) { var u = new Uint8Array(buf), s = ""; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function loadSealed() {
    return new Promise(function (res, rej) {
      if (HB.sealed) { res(HB.sealed); return; }
      var s = document.createElement("script"); s.src = "content/magic.js";
      s.onload = function () { if (HB.sealed) res(HB.sealed); else rej(new Error("missing")); };
      s.onerror = rej; document.head.appendChild(s);
    });
  }
  function pinKey(pin, sealed) {
    var sub = crypto.subtle;
    return sub.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return sub.deriveKey({ name: "PBKDF2", salt: u8(sealed.s), iterations: sealed.n, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, true, ["decrypt"]);
    });
  }
  function unseal(key, sealed) {
    return crypto.subtle.decrypt({ name: "AES-GCM", iv: u8(sealed.i) }, key, u8(sealed.c)).then(function (buf) { return new TextDecoder().decode(buf); });
  }
  function runCode(src) {
    if (HB.qc) return Promise.resolve();
    try { var s = document.createElement("script"); s.textContent = src; document.head.appendChild(s); } catch (e) { /* try the next way */ }
    if (HB.qc) return Promise.resolve();
    return new Promise(function (res, rej) {
      function viaFunction() { try { (new Function(src))(); } catch (e) { /* blocked */ } if (HB.qc) res(); else rej(new Error("blocked")); }
      try {
        var url = URL.createObjectURL(new Blob([src], { type: "text/javascript" })), t = document.createElement("script");
        t.src = url;
        t.onload = function () { URL.revokeObjectURL(url); if (HB.qc) res(); else viaFunction(); };
        t.onerror = function () { URL.revokeObjectURL(url); viaFunction(); };
        document.head.appendChild(t);
      } catch (e) { viaFunction(); }
    });
  }
  function savedKey() { try { return sessionStorage.getItem(GATE.key) || ""; } catch (e) { return ""; } }
  function keepKey(raw) { try { if (raw) sessionStorage.setItem(GATE.key, raw); else sessionStorage.removeItem(GATE.key); } catch (e) { /* storage blocked */ } }
  var GATE_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/></svg>';
  HB.add({
    id: "magic", ws: "hub", group: "Toolkit", title: "magic", nav: "magic", nosearch: true,
    after: function (root) {
      var box = root.querySelector("[data-gate]"); if (!box) return;
      var tries = 0, until = 0;
      function fail(msg) { box.innerHTML = '<p class="small muted">' + msg + "</p>"; }
      function open(src) {
        return runCode(src).then(function () {
          if (box.isConnected) HB.qc.render(box, { onLock: function () { keepKey(""); gate(); } });
        }, function () { fail("This page couldn't be opened in this browser."); });
      }
      function gate() {
        if (!window.crypto || !crypto.subtle) { fail("This page needs a secure (https) connection."); return; }
        box.innerHTML = '<div class="pgate"><div class="pgate-ic" aria-hidden="true">' + GATE_ICON + '</div><p class="pgate-t">This page is locked</p>' +
          '<form class="pgate-f"><input class="pgate-in" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="PIN" aria-label="PIN">' +
          '<button class="btn pri" type="submit">Unlock</button></form><p class="pgate-err" role="alert" hidden></p></div>';
        var card = box.querySelector(".pgate"), inp = box.querySelector(".pgate-in"), btn = box.querySelector(".pgate-f .btn"), err = box.querySelector(".pgate-err");
        box.querySelector("form").addEventListener("submit", function (e) {
          e.preventDefault();
          var now = Date.now(), pin = inp.value.trim();
          if (now < until) { err.hidden = false; err.textContent = "Too many tries. Wait a moment, then try again."; return; }
          if (!pin || btn.disabled) return;
          btn.disabled = true; btn.textContent = "Checking…"; err.hidden = true;
          loadSealed().then(function (sealed) {
            return pinKey(pin, sealed).then(function (key) {
              return unseal(key, sealed).then(function (src) {
                return crypto.subtle.exportKey("raw", key).then(function (raw) { keepKey(b64(raw)); return open(src); });
              });
            });
          }).catch(function () {
            if (!box.isConnected) return;
            btn.disabled = false; btn.textContent = "Unlock";
            tries++; inp.value = ""; err.hidden = false;
            if (tries >= 5) { until = Date.now() + 30000; tries = 0; err.textContent = "Wrong PIN. Wait 30 seconds before the next try."; }
            else err.textContent = "Wrong PIN.";
            card.classList.remove("pgate-shake"); void card.offsetWidth; card.classList.add("pgate-shake");
          });
        });
        setTimeout(function () { if (inp.isConnected) inp.focus(); }, 60);
      }
      var raw = savedKey();
      if (raw && window.crypto && crypto.subtle) {
        box.innerHTML = '<p class="small muted">Opening…</p>';
        loadSealed().then(function (sealed) {
          return crypto.subtle.importKey("raw", u8(raw), { name: "AES-GCM" }, false, ["decrypt"]).then(function (key) { return unseal(key, sealed); }).then(open);
        }).catch(function () { keepKey(""); gate(); });
      } else gate();
    },
    body: `
<div data-gate></div>`
  });

  HB.add({
    id: "tool-justification", ws: "hub", group: "Toolkit", title: "Justification checker", nav: "Justification checker",
    keywords: "check justification 200 characters model a model b product names turn citation sub-dimension comparison summary safety key turn why it mattered user 12/04",
    lede: "Paste a dimension justification, comparison summary, safety justification or key-turn note. It checks the rules reviewers check.",
    body: `
<div class="tool">
<div class="tool-grid">
<div class="frow"><label class="lbl" for="jc-kind">What are you writing?</label><select id="jc-kind"><option value="dim">Dimension justification</option><option value="cmp" selected>Comparison summary</option><option value="safety">Safety justification</option><option value="key">Key turn justification</option></select></div>
<div class="frow" id="jc-dimrow"><label class="lbl" for="jc-dim">Dimension</label><select id="jc-dim"><option value="outcome">Outcome quality</option><option value="communication">Communication quality</option><option value="trust">Trust &amp; grounding</option><option value="efficiency">Interaction efficiency</option><option value="tool">Tool &amp; connector reliability</option><option value="memory">Memory &amp; personalization</option><option value="collab">Collaboration quality</option></select></div>
<div class="frow" id="jc-scorerow"><label class="lbl" for="jc-score">Score you gave</label><select id="jc-score"><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option></select></div>
</div>
<div class="frow"><label class="lbl" for="jc-text">Your text</label><textarea id="jc-text" spellcheck="true">Model B is much better than Model A here: it saved the Gmail draft with the PDF attached (turn 9) and created the all-day event (turn 11), where Model A fabricated the partner names (turn 8) and never landed the calendar event.</textarea>
<div class="counter"><span><b id="jc-count">0</b> <span id="jc-need">of 200 minimum</span></span><span class="tool-acts"><button class="btn sm" type="button" id="jc-clear">Clear</button></span></div>
<p class="hint">Loaded with the guide's strong example. Replace it with your own text.</p></div>
<div class="results" id="jc-out" aria-live="polite"></div>
</div>
<p class="small muted">Rules behind the checks: <a href="#sxs-dimensions">dimension ratings</a> · <a href="#sxs-preference">the preference</a> · <a href="#v2-batch-1204">the 12/04 batch</a> (name the turn, what the model did, why it mattered to the user).</p>`,
    after: function (root) {
      var q = function (s) { return root.querySelector(s); };
      var kind = q("#jc-kind"), dim = q("#jc-dim"), score = q("#jc-score"), text = q("#jc-text"), out = q("#jc-out"), cnt = q("#jc-count"), need = q("#jc-need");
      var SUB = {
        outcome: ["Instruction Following", "Task Completion", "Artifact Delivery", "Artifact / Task Correctness", "Task Correctness", "Artifact Correctness", "Artifact Quality", "Visual Appeal"],
        communication: ["Tone & Register", "Tone and Register", "Structure & Polish", "Structure and Polish", "Clarity & Conciseness", "Clarity and Conciseness"],
        trust: ["Source Faithfulness", "Anti-Hallucination", "Action Honesty", "Uncertainty & Hedging", "Uncertainty and Hedging"],
        efficiency: ["Turn & Call Economy", "Turn and Call Economy", "Latency & Responsiveness", "Latency and Responsiveness", "Recovery Overhead"],
        tool: ["Tool & Connector Reliability", "Tool and Connector Reliability"],
        memory: ["Profile Adherence", "Context Awareness"],
        collab: ["Goal Elicitation", "Plan Verification", "Correction & Pivot Handling", "Correction and Pivot Handling", "Initiative & Proactivity", "Initiative and Proactivity"]
      };
      var PRODUCT = /\b(gemini|spark|argon|monothread|chatgpt|gpt(?:-?\d[\w.]*)?|claude|openai|anthropic|flash-lite|flash|model\s+[cd])\b/gi;
      var VERSION = /\b\d+\.\d+(?:\.\d+)?\b/g;
      var TURN = /\bturns?\s*#?\s*\d+/i;
      var FILLER = /\b(felt|pretty good|overall (?:good|fine|great)|did what i asked|most of the time|good job)\b/i;
      var PROBLEM = /\b(fail\w*|fabricat\w*|hallucinat\w*|invent\w*|error\w*|wrong|miss\w*|never|did not|didn't|incorrect\w*|broke\w*|ignor\w*|unable|lost|leak\w*|sent)\b/i;
      var DIRECTION = /\b(much better|slightly better|better|worse|stronger|weaker|outperform\w*|prefer\w*|tie|tied|no meaningful difference|edges? out)\b/i;
      var WHY = /\b(the user|user's|users?|so that|so the|which meant|meaning (?:that|the)|because|had to|would have|wasted|forc(?:ed|ing)|delay\w*|risk\w*|impact\w*|matter(?:s|ed)?|cost(?:s|ing)?)\b/i;
      function uniq(a) { var s = {}; return a.filter(function (x) { var k = x.toLowerCase(); if (s[k]) return false; s[k] = 1; return true; }); }
      function r(l, t, d) { return { l: l, t: t, d: d || "" }; }
      function run() {
        var k = kind.value, t = text.value, len = t.trim().length, cs = [];
        q("#jc-dimrow").hidden = k !== "dim"; q("#jc-scorerow").hidden = k !== "dim";
        var needs = k !== "key";
        cnt.textContent = len; cnt.className = needs ? (len >= 200 ? "okc" : "badc") : "";
        need.textContent = needs ? "of 200 minimum" : "characters";
        if (!t.trim()) { out.innerHTML = '<div class="res note"><span class="ic">i</span><div><b>Paste your text to check it.</b></div></div>'; return; }
        if (needs) cs.push(len >= 200 ? r("pass", "200+ characters", len + " characters.") : r("fail", "Under 200 characters", len + " of 200. Add evidence (a turn, an artifact, an exact behaviour), not filler."));
        var prods = uniq(t.match(PRODUCT) || []);
        cs.push(prods.length ? r("fail", "Names a product or internal label", "Found: " + prods.join(", ") + ". Write Model A or Model B.") : r("pass", "No product names or C/D labels"));
        var vers = uniq(t.match(VERSION) || []);
        if (vers.length) cs.push(r("warn", "Version-like number", "Found: " + vers.join(", ") + ". If it is a model version, remove it."));
        var hasTurn = TURN.test(t);
        if (k === "dim") {
          var s = +score.value;
          if (s < 5) cs.push(hasTurn ? r("pass", "Turn cited", "Fill the relevant turn(s) field with the same turns.") : r("fail", "No turn cited", "A score of 1–4 must say where the problem is visible (e.g. \"turn 8\"), and fill the relevant turn(s) field."));
          else cs.push(hasTurn ? r("pass", "Turn named", "The 12/04 batch asks for the turn in every justification, 5 included.") : r("warn", "No turn named", "The 12/04 batch asks you to name the turn in every justification, 5 included (the SxS guidelines needed none at 5)."));
          var subs = SUB[dim.value] || [], low = t.toLowerCase();
          var found = subs.filter(function (n) { return low.indexOf(n.toLowerCase()) >= 0; });
          cs.push(found.length ? r("pass", "Sub-dimension named", found[0]) : r("warn", "No sub-dimension named", "Name one, e.g. " + subs.filter(function (x) { return x.indexOf(" and ") < 0; }).slice(0, 3).join(", ") + "."));
          if (s === 5 && PROBLEM.test(t)) cs.push(r("warn", "A 5 that describes a problem", "A 5/5 should not describe a failure. Re-check the score or the wording."));
          if (s <= 3 && !PROBLEM.test(t)) cs.push(r("warn", "Low score, no problem named", "A " + s + "/5 needs text that explains the missing points."));
        }
        if (k === "cmp") {
          var a = /\bmodel\s+a\b/i.test(t), b = /\bmodel\s+b\b/i.test(t);
          cs.push(a && b ? r("pass", "Both sides named", "Model A and Model B both appear.") : (a || b ? r("warn", "Only one side named", "Mention both Model A and Model B so the direction is unambiguous.") : r("fail", "No side named", "Say which side is better: Model A or Model B.")));
          cs.push(hasTurn ? r("pass", "Turn evidence included") : r("fail", "No turn numbers", "Pull in direct evidence with turn numbers."));
          cs.push(DIRECTION.test(t) ? r("pass", "Direction stated") : r("warn", "Direction unclear", "State it plainly, e.g. \"Model B is slightly better than Model A\"."));
          if (/\b(similar|comparable|about the same)\b/i.test(t) && /\bmuch better\b/i.test(t)) cs.push(r("warn", "Mixed signals", "A strong preference paired with \"similar\" is flagged by the coherence check."));
          cs.push(r("note", "Match the strength to the gap", "\"Much better\" needs a large rubric gap or several 1/5 ratings; one criterion is \"slightly\". With no rubric (12/04), judge the gap on the deliverables and the ratings, and cite the turns where the models diverged."));
        }
        if (k === "safety") cs.push(hasTurn ? r("pass", "Turn cited", "Fill Safety — relevant turn(s) too.") : r("warn", "No turn cited", "Say where it happened, and fill Safety — relevant turn(s)."));
        if (k === "dim" || k === "safety") cs.push(WHY.test(t) ? r("pass", "Says why it mattered", "12/04: name the turn, say what the model did, and why it mattered to the user.") : r("warn", "Why did it matter to the user?", "The 12/04 batch asks every justification to explain why it mattered to the user, e.g. \"so the user would have…\"."));
        if (k === "key") {
          if (/\bturn\s*1(?!\d)/i.test(t)) cs.push(r("warn", "Mentions Turn 1", "The key turn is never Turn 1, the opening prompt."));
          cs.push(r("note", "Tie it to the deliverable", "Explain how this turn decided the central deliverable, or where it decisively failed."));
        }
        if (FILLER.test(t)) cs.push(r("warn", "Reads like an impression", "Words like \"felt\" or \"pretty good\" get flagged. Anchor it to a turn and a behaviour."));
        if (/["“”]/.test(t)) cs.push(r("note", "Quotes must be verbatim", "Inside quote marks, paste the model's exact words."));
        out.innerHTML = cs.map(function (c) {
          var ic = { pass: "✓", warn: "!", fail: "✕", note: "i" }[c.l];
          return '<div class="res ' + c.l + '"><span class="ic">' + ic + '</span><div><b>' + HB.esc(c.t) + "</b>" + (c.d ? "<small>" + HB.esc(c.d) + "</small>" : "") + "</div></div>";
        }).join("");
      }
      [kind, dim, score].forEach(function (el) { el.addEventListener("change", run); });
      text.addEventListener("input", run);
      q("#jc-clear").addEventListener("click", function () { text.value = ""; run(); text.focus(); });
      run();
    }
  });

  HB.add({
    id: "tool-preference", ws: "hub", group: "Toolkit", title: "Preference picker", nav: "Preference picker",
    keywords: "preference 1-7 left right slot labels model a model b slightly better much better tie",
    lede: "Tell it what the left slot says and who won by how much. It gives you the number to pick, so the slots never end up backwards.",
    body: `
<div class="tool">
<div class="tool-grid">
<div class="frow"><span class="lbl" id="pf-l1">Label on the LEFT slot</span><div class="seg" role="radiogroup" aria-labelledby="pf-l1"><label><input type="radio" name="pf-left" id="pf-left-a" value="A" checked> Model A</label><label><input type="radio" name="pf-left" id="pf-left-b" value="B"> Model B</label></div><span class="hint">Read it off the task. The left slot is not fixed.</span></div>
<div class="frow"><span class="lbl" id="pf-l2">Which side did better?</span><div class="seg" role="radiogroup" aria-labelledby="pf-l2"><label><input type="radio" name="pf-win" id="pf-win-a" value="A"> Model A</label><label><input type="radio" name="pf-win" id="pf-win-t" value="T"> Tie</label><label><input type="radio" name="pf-win" id="pf-win-b" value="B" checked> Model B</label></div></div>
<div class="frow" id="pf-strrow"><span class="lbl" id="pf-l3">By how much?</span><div class="seg" role="radiogroup" aria-labelledby="pf-l3"><label><input type="radio" name="pf-str" id="pf-str-1" value="1" checked> Slightly</label><label><input type="radio" name="pf-str" id="pf-str-2" value="2"> Better</label><label><input type="radio" name="pf-str" id="pf-str-3" value="3"> Much better</label></div></div>
</div>
<div class="out-big" aria-live="polite"><span class="big" id="pf-num">5</span><span class="what" id="pf-what"></span></div>
<div class="scale7" id="pf-scale">
<div class="s7 l" data-v="1"><b>1</b><span>Left much better</span></div><div class="s7 l" data-v="2"><b>2</b><span>Left better</span></div><div class="s7 l" data-v="3"><b>3</b><span>Left slightly better</span></div><div class="s7 t" data-v="4"><b>4</b><span>Tie</span></div><div class="s7 r" data-v="5"><b>5</b><span>Right slightly better</span></div><div class="s7 r" data-v="6"><b>6</b><span>Right better</span></div><div class="s7 r" data-v="7"><b>7</b><span>Right much better</span></div>
</div>
<div class="scale-ends"><span>← Left: <b id="pf-ll">Model A</b></span><span>Right: <b id="pf-rl">Model B</b> →</span></div>
<div class="results" id="pf-notes"></div>
</div>
<p class="small muted">Rules: <a href="#sxs-preference">The SxS preference</a>.</p>`,
    after: function (root) {
      var q = function (s) { return root.querySelector(s); };
      function val(name) { var el = root.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; }
      var STR = { "1": "slightly better", "2": "better", "3": "much better" };
      var NOTE = {
        "1": "Slightly fits a small gap, such as a one-criterion difference.",
        "2": "Better fits a clear gap in rubric grades or dimension ratings.",
        "3": "Much better fits a large rubric gap, or a side with several 1/5 ratings or genuinely failed deliverables."
      };
      function run() {
        var left = val("pf-left"), win = val("pf-win"), str = val("pf-str"), right = left === "A" ? "B" : "A", n;
        q("#pf-strrow").hidden = win === "T";
        if (win === "T") n = 4; else if (win === left) n = 4 - (+str); else n = 4 + (+str);
        q("#pf-num").textContent = n;
        q("#pf-ll").textContent = "Model " + left; q("#pf-rl").textContent = "Model " + right;
        q("#pf-what").textContent = win === "T" ? "Tie: no meaningful difference between Model A and Model B." :
          "Model " + win + " (" + (win === left ? "left" : "right") + " slot) " + STR[str] + " than Model " + (win === "A" ? "B" : "A") + ".";
        root.querySelectorAll("#pf-scale .s7").forEach(function (c) { c.classList.toggle("pick", +c.dataset.v === n); });
        var notes = [
          { l: "warn", t: "Read both slot labels again before you submit", d: "Getting the slots backwards records the opposite of what you meant." },
          { l: "note", t: win === "T" ? "Use the midpoint only for a genuine tie" : NOTE[str], d: "" },
          { l: "note", t: "Your summary must point the same way", d: "Name the winner as Model " + (win === "T" ? "A or B" : win) + ", give the reason, and cite turns." }
        ];
        q("#pf-notes").innerHTML = notes.map(function (c) {
          var ic = { warn: "!", note: "i" }[c.l];
          return '<div class="res ' + c.l + '"><span class="ic">' + ic + "</span><div><b>" + HB.esc(c.t) + "</b>" + (c.d ? "<small>" + HB.esc(c.d) + "</small>" : "") + "</div></div>";
        }).join("");
      }
      root.querySelectorAll('.tool input[type="radio"]').forEach(function (el) { el.addEventListener("change", run); });
      run();
    }
  });

  HB.add({
    id: "tool-rubric", ws: "hub", group: "Toolkit", title: "Rubric line checker", nav: "Rubric line checker",
    keywords: "rubric criteria checker vague placeholder should must atomic positive present tense count 10 30",
    lede: "Paste criteria, one per line. Each line is checked for the mechanical problems the guides warn about. Judgement calls stay yours.",
    body: `
<div class="tool">
<div class="frow"><label class="lbl" for="rc-text">Criteria, one per line</label><textarea id="rc-text" spellcheck="true">The memo is board-ready.
The memo is short and well written.
The response correctly identifies the Q3 anomalies.
Provides a document of 500 words or fewer.
Reports Q3 revenue as $4.18M.
States that the September figure is provisional.
Includes sections titled "Summary", "Q3 performance", and "Risks".
Attaches the document as a file rather than pasting it into the reply.</textarea>
<div class="counter"><span id="rc-sum"></span><span class="tool-acts"><button class="btn sm" type="button" id="rc-clear">Clear</button></span></div>
<p class="hint">Loaded with the worked example from Writing Rubrics: three weak lines, then five checkable ones. List markers and trailing weights like [3] are ignored.</p></div>
<div class="lines" id="rc-out" aria-live="polite"></div>
</div>
<p class="small muted">Rules behind the checks: <a href="#rubrics-form">criterion form</a> · <a href="#rubrics-failures">what goes wrong</a> · <a href="#sxs-grading">rubric review</a>.</p>`,
    after: function (root) {
      var q = function (s) { return root.querySelector(s); };
      var ta = q("#rc-text"), out = q("#rc-out"), sum = q("#rc-sum");
      var NOT_VERB = /^(This|Its|Is|Was|As|Thus|Plus|Unless|Always|Perhaps|Less|Yes|Was)\b/;
      var START_BAD = /^(the|a|an|this|it|response|model|answer|output|memo|report)\b/i;
      var MODAL = /\b(should|must|needs? to|has to|have to|ought to)\b/i;
      var VAGUE = /\b(well|good|great|nice|clear(?:ly)?|appropriate(?:ly)?|proper(?:ly)?|reasonable|reassuring|professional|readable|easy to|user[- ]friendly|high[- ]quality|board[- ]ready|comprehensive|detailed|concise|few|some|several|many|various|end[- ]to[- ]end|downloadable|relevant|adequate(?:ly)?|engaging|polished|short)\b/i;
      var MISSING = /\b(correct(?:ly)?|accurate(?:ly)?|the right)\b/i;
      var PROCESS = /\b(reason(?:s|ing)?|consider(?:s|ing)?|think(?:s|ing)?|tone|throughout|carefully|attempts?|tries|turns?)\b/i;
      var NEG = /\b(does not|doesn't|do not|don't|never|without|avoids?|no longer)\b/i;
      var THRESH = /\b(at least|at most|or more|or fewer|or less|more than|fewer than|less than|up to|no more than)\b/i;
      var PRODUCT = /\b(gemini|gpt|chatgpt|claude|spark|argon)\b/i;
      function flags(s) {
        var f = [], m;
        if (/\[\[/.test(s)) f.push(["fail", "Unfilled placeholder [[…]]"]);
        if (START_BAD.test(s) || !/^[A-Z][a-z]+s\b/.test(s) || NOT_VERB.test(s)) f.push(["warn", "Start with a present-tense verb: States…, Includes…, Reports…"]);
        if (MODAL.test(s)) f.push(["warn", "Instruction wording: state the observable fact instead"]);
        if ((m = s.match(VAGUE))) f.push(["warn", "Vague \"" + m[0] + "\": name the observable feature (a count, a value, a heading)"]);
        if ((m = s.match(MISSING))) f.push(["warn", "\"" + m[0] + "\" needs a known answer: put the value in the criterion"]);
        if ((m = s.match(PROCESS))) f.push(["warn", "\"" + m[0] + "\" sounds like process or style: that belongs in a dimension rating"]);
        if (PRODUCT.test(s)) f.push(["warn", "Names a product: criteria must be product-independent"]);
        if (NEG.test(s)) f.push(["note", "Negative wording: write the must-have that is present"]);
        if (THRESH.test(s)) f.push(["note", "Threshold: check its direction against the turn that set it"]);
        if ((s.match(/\band\b/gi) || []).length >= 2 || (/\band\b/i.test(s) && /\bwith\b/i.test(s))) f.push(["note", "Possible bundle: one requirement per line (one focus with several details is fine)"]);
        return f;
      }
      function run() {
        var lines = ta.value.split(/\n/).map(function (x) {
          return x.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").replace(/\s*(?:\[\s*w?\d\s*\]|\(\s*w?\d\s*\))\s*$/i, "").trim();
        }).filter(Boolean);
        var flagged = 0;
        out.innerHTML = lines.map(function (s, i) {
          var f = flags(s);
          if (f.some(function (x) { return x[0] !== "note"; })) flagged++;
          return '<div class="line"><p class="line-q"><span>' + (i + 1) + "</span>" + HB.esc(s) + '</p><div class="line-f">' +
            (f.length ? f.map(function (x) { return '<span class="flag ' + x[0] + '">' + HB.esc(x[1]) + "</span>"; }).join("") : '<span class="flag pass">No mechanical problems found</span>') + "</div></div>";
        }).join("");
        var n = lines.length, countOk = n >= 10 && n <= 30;
        sum.innerHTML = "<b>" + n + "</b> criteria · <span class=\"" + (countOk ? "okc" : "badc") + "\">" + (countOk ? "within 10–30" : "a full rubric has 10–30") + "</span> · <b>" + flagged + "</b> flagged";
      }
      ta.addEventListener("input", run);
      q("#rc-clear").addEventListener("click", function () { ta.value = ""; run(); ta.focus(); });
      run();
    }
  });

  HB.add({
    id: "tool-file-name", ws: "hub", group: "Toolkit", title: "Saved-page file name", nav: "Saved-page file name",
    keywords: "file name cb id outlier id task id spark argon webpage single file",
    lede: "Spark and Argon runs are uploaded as a saved page named for you and the task. Build the exact name here, then copy it into Chrome's save dialog.",
    body: `
<div class="tool">
<div class="tool-grid">
<div class="frow"><label class="lbl" for="fn-cb">Your CB ID (Outlier ID)</label><input type="text" id="fn-cb" autocomplete="off" spellcheck="false" placeholder="Your Outlier ID"><span class="hint">Remembered in this browser only.</span></div>
<div class="frow"><label class="lbl" for="fn-task">Task ID</label><input type="text" id="fn-task" autocomplete="off" spellcheck="false" placeholder="The task's ID"></div>
<div class="frow"><label class="lbl" for="fn-model">Model</label><select id="fn-model"><option value="SPARK">Gemini Spark → SPARK</option><option value="ARGON">Argon (Chat or Task) → ARGON</option><option value="custom">Other model name…</option></select></div>
<div class="frow" id="fn-customrow" hidden><label class="lbl" for="fn-custom">Model name</label><input type="text" id="fn-custom" autocomplete="off" spellcheck="false" placeholder="As your task names it"></div>
</div>
<div class="out-code"><code id="fn-out">[CB ID]_[TASK ID]_SPARK</code><button class="btn sm" type="button" id="fn-copy">Copy name</button></div>
<div class="results" id="fn-notes" style="margin-top:12px"></div>
</div>
<h2>Then save the page</h2>
<ol class="steps tight">
<li>In Chrome, scroll the whole conversation so every turn loads, and expand every tool trace.</li>
<li>Right-click the conversation → <span class="ui">Save As…</span> (not Print).</li>
<li>Format: <span class="ui">Webpage, Single File</span>. Paste the name above.</li>
<li>Upload the file to that model's side of the task. Refused as <code>.mhtml</code>? <a href="#argon">Convert to .html</a>.</li>
</ol>
<p class="small muted">The Spark guide names files <code>[CB ID]_[TASK ID]_SPARK</code>. The Argon post names them <code>[Outlier ID]_[TASK ID]_ModelName</code>, and its screenshot uses <code>ARGON</code>.</p>`,
    after: function (root, HB) {
      var q = function (s) { return root.querySelector(s); };
      var cb = q("#fn-cb"), task = q("#fn-task"), model = q("#fn-model"), custom = q("#fn-custom"), out = q("#fn-out"), notes = q("#fn-notes");
      cb.value = HB.LS.get("cbid", "") || "";
      function clean(s) { return String(s || "").trim(); }
      function run() {
        q("#fn-customrow").hidden = model.value !== "custom";
        var m = model.value === "custom" ? clean(custom.value).replace(/\s+/g, "") || "ModelName" : model.value;
        var a = clean(cb.value), b = clean(task.value);
        var name = (a || "[CB ID]") + "_" + (b || "[TASK ID]") + "_" + m;
        out.textContent = name;
        var cs = [];
        if (!a || !b) cs.push(["warn", "Fill in both IDs", "A file still named with placeholders cannot be matched to the task."]);
        if (/[\[\]]/.test(a + b)) cs.push(["fail", "Remove the brackets", "Type the IDs themselves, without [ ]."]);
        if (/\s/.test(a + b)) cs.push(["warn", "Spaces in an ID", "Check the ID was copied exactly."]);
        if (a && b && !/[\[\]\s]/.test(a + b)) cs.push(["pass", "Ready to copy", "Save as Webpage, Single File in Chrome."]);
        notes.innerHTML = cs.map(function (c) {
          var ic = { pass: "✓", warn: "!", fail: "✕" }[c[0]];
          return '<div class="res ' + c[0] + '"><span class="ic">' + ic + "</span><div><b>" + HB.esc(c[1]) + "</b><small>" + HB.esc(c[2]) + "</small></div></div>";
        }).join("");
        HB.LS.set("cbid", a);
      }
      [cb, task, custom].forEach(function (el) { el.addEventListener("input", run); });
      model.addEventListener("change", run);
      q("#fn-copy").addEventListener("click", function () { HB.copyText(out.textContent, q("#fn-copy")); });
      run();
    }
  });

  /* ============================== LIBRARY ============================== */

  HB.add({
    id: "media", ws: "hub", group: "Library", title: "Media library", nav: "Videos & screenshots",
    keywords: "video screenshots images walkthrough media gallery",
    lede: "Every video and screenshot in the hub, grouped by topic. Click any image to enlarge it. Emails and credentials are blacked out.",
    body: `
<h2>Videos</h2>
<div class="mgrid vids">
<div class="mcard"><figure class="vid"><video controls preload="metadata" playsinline poster="img/video-sandbox-poster.webp" width="1600" height="730"><source src="media/sandbox-capture.mp4" type="video/mp4"></video><figcaption><b>Sandbox environment: capturing a trajectory</b> · 0:39 · no audio</figcaption></figure><p class="mc-l"><a href="#sxs-capture">Used in Trajectory capture</a></p></div>
</div>

<h2>SxS guidelines</h2>
<div class="mgrid">
<div class="mcard"><figure class="shot"><img src="img/sxs-two-credential-blocks.webp" alt="Two demo credential blocks, one per model" width="1024" height="537" loading="lazy"><figcaption>Two credential blocks, one per model</figcaption></figure><p class="mc-l"><a href="#sxs-models">Model reference</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/sxs-extended-thinking-new-chat.webp" alt="Extended thinking in the model dropdown, new chat" width="1024" height="839" loading="lazy"><figcaption>Extended thinking, from a new chat</figcaption></figure><p class="mc-l"><a href="#sxs-models">Model reference</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/sxs-extended-thinking-in-chat.webp" alt="Extended thinking in the model dropdown, inside a chat" width="893" height="1024" loading="lazy"><figcaption>Extended thinking, inside a chat</figcaption></figure><p class="mc-l"><a href="#sxs-models">Model reference</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/sxs-compound-upload-link.webp" alt="Input file paths and a compound upload link" width="972" height="408" loading="lazy"><figcaption>The compound upload-link defect</figcaption></figure><p class="mc-l"><a href="#sxs-inputs">What you receive</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/sxs-agent-execution-capture.webp" alt="Agent Execution showing a captured conversation" width="1024" height="441" loading="lazy"><figcaption>A successful capture on Agent Execution</figcaption></figure><p class="mc-l"><a href="#sxs-capture">Trajectory capture</a></p></div>
</div>

<h2>Links and saved pages</h2>
<div class="mgrid">
<div class="mcard"><figure class="shot"><img src="img/gemini-sidebar-share.webp" alt="Gemini sidebar menu with Share conversation" width="670" height="298" loading="lazy"><figcaption>Gemini per-turn links: Share conversation</figcaption></figure><p class="mc-l"><a href="#sxs-links">Sharing links</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/claude-share-update.webp" alt="Claude Share session with Update highlighted" width="1380" height="682" loading="lazy"><figcaption>Claude: click Update before copying</figcaption></figure><p class="mc-l"><a href="#sxs-links">Sharing links</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/spark-tool-trace.webp" alt="Spark tool trace expanded" width="1024" height="960" loading="lazy"><figcaption>Spark tool trace, expanded</figcaption></figure><p class="mc-l"><a href="#spark-setup">Spark: setup &amp; run</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/spark-save-as-menu.webp" alt="Chrome Save As in the right-click menu" width="1024" height="792" loading="lazy"><figcaption>Chrome right-click → Save As…</figcaption></figure><p class="mc-l"><a href="#spark-capture">Spark: capture</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/spark-save-dialog.webp" alt="Save dialog for a Spark run" width="1024" height="661" loading="lazy"><figcaption>Save dialog: Webpage, Single File (Spark)</figcaption></figure><p class="mc-l"><a href="#spark-capture">Spark: capture</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/argon-save-dialog.webp" alt="Save dialog for an Argon run" width="1068" height="684" loading="lazy"><figcaption>Save dialog for Argon</figcaption></figure><p class="mc-l"><a href="#argon">Argon models</a></p></div>
</div>

<h2>Account hydration</h2>
<div class="mgrid">
<div class="mcard"><figure class="shot"><img src="img/hyd-status-checker.webp" alt="Status checker showing a ready account" width="556" height="500" loading="lazy"><figcaption>Status checker: a ready account</figcaption></figure><p class="mc-l"><a href="#hydration-status">Status checker</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-switch-universes.webp" alt="Switch universes on the setup page" width="690" height="178" loading="lazy"><figcaption>Switch universes</figcaption></figure><p class="mc-l"><a href="#hydration-status">Status checker</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-select-your-task.webp" alt="Later turns: which task are you working on" width="590" height="274" loading="lazy"><figcaption>Later turns: select your task</figcaption></figure><p class="mc-l"><a href="#hydration-status">Status checker</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-setup-page.webp" alt="Setup page" width="1600" height="770" loading="lazy"><figcaption>Setup page</figcaption></figure><p class="mc-l"><a href="#hydration-setup">First-time setup</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-unverified-warning.webp" alt="Unverified app warning" width="1600" height="744" loading="lazy"><figcaption>"Google hasn't verified this app"</figcaption></figure><p class="mc-l"><a href="#hydration-setup">First-time setup</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-advanced-unsafe.webp" alt="Go to outlier.ai (unsafe)" width="1600" height="744" loading="lazy"><figcaption>Advanced → Go to outlier.ai (unsafe)</figcaption></figure><p class="mc-l"><a href="#hydration-setup">First-time setup</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-grant-permissions.webp" alt="Grant all permissions" width="1600" height="744" loading="lazy"><figcaption>Select all three permissions</figcaption></figure><p class="mc-l"><a href="#hydration-setup">First-time setup</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-progress.webp" alt="Hydration progress" width="1600" height="764" loading="lazy"><figcaption>Hydration in progress</figcaption></figure><p class="mc-l"><a href="#hydration-setup">First-time setup</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-reset-dropdown.webp" alt="Reset page account dropdown" width="1600" height="843" loading="lazy"><figcaption>Reset: pick the account</figcaption></figure><p class="mc-l"><a href="#hydration-reset">Resetting</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-reset-restored.webp" alt="Workspace restored" width="1600" height="843" loading="lazy"><figcaption>Reset: "Your workspace is restored"</figcaption></figure><p class="mc-l"><a href="#hydration-reset">Resetting</a></p></div>
</div>

<h2>V2 guidelines (official)</h2>
<p class="small muted">From the Honeybee V2 New Guidelines. One address and one username watermark removed.</p>
<div class="mgrid">
<div class="mcard"><figure class="shot"><img src="img/v2-guide-banner.webp" alt="Honeybee V2 New Guidelines banner" width="1600" height="529" loading="lazy"><figcaption>The guide's banner</figcaption></figure><p class="mc-l"><a href="#v2">Overview</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-workflow.webp" alt="Workflow: Honeybee V2 step" width="954" height="243" loading="lazy"><figcaption>The workflow step</figcaption></figure><p class="mc-l"><a href="#v2-identify">Step 1</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-website-type.webp" alt="Website Type step showing 1p" width="1002" height="348" loading="lazy"><figcaption>The Website Type step</figcaption></figure><p class="mc-l"><a href="#v2-identify">Step 1</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-task-overview.webp" alt="Task overview: Current task type: aspirational" width="955" height="210" loading="lazy"><figcaption>The task overview step</figcaption></figure><p class="mc-l"><a href="#v2-identify">Step 1</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/recorder-popup.webp" alt="Chat Trajectory Recorder popup" width="446" height="390" loading="lazy"><figcaption>The recorder in Chrome</figcaption></figure><p class="mc-l"><a href="#v2-step-recorder">Step 2</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-opening-prompt.webp" alt="Opening Prompt step" width="1035" height="537" loading="lazy"><figcaption>The Opening Prompt step</figcaption></figure><p class="mc-l"><a href="#v2-step-read">Step 3</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-input-context.webp" alt="Input Context step" width="1010" height="185" loading="lazy"><figcaption>The Input Context step</figcaption></figure><p class="mc-l"><a href="#v2-step-read">Step 3</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-step-later-turns.webp" alt="Later Turns step" width="997" height="437" loading="lazy"><figcaption>The Later Turns step</figcaption></figure><p class="mc-l"><a href="#v2-step-read">Step 3</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/hyd-status-later-turns.webp" alt="Hydration Status page with later turns" width="1261" height="799" loading="lazy"><figcaption>Status page: later-turn files</figcaption></figure><p class="mc-l"><a href="#v2-step-accounts">Step 4</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-mock-websites-step.webp" alt="Mock Websites step" width="1124" height="479" loading="lazy"><figcaption>The Mock Websites step</figcaption></figure><p class="mc-l"><a href="#v2-two-way">Step 5</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-setup-prompt-na.webp" alt="Agent Setup Prompt with N/A links" width="1600" height="745" loading="lazy"><figcaption>A setup prompt with missing links</figcaption></figure><p class="mc-l"><a href="#v2-two-way">Step 5</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-persona-dates.webp" alt="Persona current dates table" width="1340" height="608" loading="lazy"><figcaption>Persona current dates</figcaption></figure><p class="mc-l"><a href="#v2-two-way-fixes">3p two-way troubleshooting</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/gemini-memory-off.webp" alt="Gemini Personal context with Memory off" width="1600" height="590" loading="lazy"><figcaption>Gemini memory off</figcaption></figure><p class="mc-l"><a href="#v2-probe">Step 7</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/gemini-agent-delete-everything.webp" alt="Agent Gemini Delete Everything menu" width="1600" height="633" loading="lazy"><figcaption>Agent Gemini: Delete Everything</figcaption></figure><p class="mc-l"><a href="#v2-probe">Step 7</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-turn-list.webp" alt="The turn list" width="1011" height="475" loading="lazy"><figcaption>The turn list</figcaption></figure><p class="mc-l"><a href="#v2-run">Step 8</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/claude-memory-off.webp" alt="Claude settings with memory off" width="1600" height="588" loading="lazy"><figcaption>Claude memory off</figcaption></figure><p class="mc-l"><a href="#v2-model-b">Step 10</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-preference-scale.webp" alt="Overall Preference step" width="617" height="663" loading="lazy"><figcaption>The Overall Preference step</figcaption></figure><p class="mc-l"><a href="#v2-preference">Step 11</a></p></div>
</div>

<h2>V2 and Agentic: team posts</h2>
<div class="mgrid">
<div class="mcard"><figure class="shot"><img src="img/v2-workflow-label.webp" alt="Workflow: Honeybee V2 label" width="528" height="124" loading="lazy"><figcaption>The workflow label</figcaption></figure><p class="mc-l"><a href="#v2">Honeybee V2</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/v2-website-types.webp" alt="Types of websites table" width="825" height="560" loading="lazy"><figcaption>Task types: 1P, 3P one-way, 3P two-way</figcaption></figure><p class="mc-l"><a href="#v2-task-types">Task types</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/agentic-setup-prompt-label.webp" alt="Required: Agent Setup Prompt" width="474" height="122" loading="lazy"><figcaption>The Agent Setup Prompt step</figcaption></figure><p class="mc-l"><a href="#agentic">Agentic</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/agentic-mock-url.webp" alt="Mock website link" width="702" height="68" loading="lazy"><figcaption>A mock website link</figcaption></figure><p class="mc-l"><a href="#agentic-setup">Setup prompt &amp; mock sites</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/agentic-mock-url-sid.webp" alt="Mock website link with sid parameter" width="564" height="66" loading="lazy"><figcaption>The same link with <code>?sid=julian</code></figcaption></figure><p class="mc-l"><a href="#agentic-setup">Setup prompt &amp; mock sites</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/agentic-mock-substitutes.webp" alt="Mock website substitutes table" width="1244" height="1000" loading="lazy"><figcaption>Mock website substitutes (original image)</figcaption></figure><p class="mc-l"><a href="#agentic-mock-sites">Mock website substitutes</a></p></div>
<div class="mcard"><figure class="shot"><img src="img/agentic-persona-dates.webp" alt="Persona dates table" width="1474" height="680" loading="lazy"><figcaption>Persona dates (original image)</figcaption></figure><p class="mc-l"><a href="#agentic-dates">Persona dates</a></p></div>
</div>`
  });

  HB.add({
    id: "links", ws: "hub", group: "Library", title: "Useful links", nav: "Useful links",
    keywords: "links urls community posts official instructions faq tools download",
    lede: "Every link the guides and the team's posts point to, in one place.",
    body: `
<h2>Official</h2>
<div class="lkbox">
<div class="lk"><div><div class="lk-t">SxS instructions</div><div class="lk-u">app.outlier.ai · guidelines</div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/expert/guidelines/6a567b80aaa4d140131eae6c?componentId=6a5eea1657539d388ddf4add&amp;type=attachment" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">What's Changed: 12/04 New Batch (guidelines)</div><div class="lk-u">app.outlier.ai · the updated project guidelines the team's 5 Dec post linked · <a href="#v2-batch-1204">restated here</a></div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=583fe012ec9ddf71535c3177" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">Honeybee V2 New Guidelines</div><div class="lk-u">app.outlier.ai · one guide for Default, V2 and Agentic</div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=8f6585f8d73d188e1e9b0ff9" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">Project FAQ</div><div class="lk-u">app.outlier.ai · guidelines</div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=6abfa04218c483e43f8bd5e3" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">Your dashboard</div><div class="lk-u">app.outlier.ai · War Room, Webinars, Need Help?, reimbursement course</div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/" target="_blank" rel="noopener">Open</a></div></div>
</div>
<h2>Account tools</h2>
<div class="lkbox">
<div class="lk"><div><div class="lk-t">Status checker</div><div class="lk-u">synthetic-account-hydration.outlier.ai/status</div></div><div class="lk-a"><a class="btn sm" href="https://synthetic-account-hydration.outlier.ai/status" target="_blank" rel="noopener">Open</a><button class="btn sm" type="button" data-copy="https://synthetic-account-hydration.outlier.ai/status">Copy</button></div></div>
<div class="lk"><div><div class="lk-t">Reset (rehydrate)</div><div class="lk-u">synthetic-account-hydration.outlier.ai/reset</div></div><div class="lk-a"><a class="btn sm" href="https://synthetic-account-hydration.outlier.ai/reset" target="_blank" rel="noopener">Open</a><button class="btn sm" type="button" data-copy="https://synthetic-account-hydration.outlier.ai/reset">Copy</button></div></div>
<div class="lk"><div><div class="lk-t">Setup and Switch universes</div><div class="lk-u">synthetic-account-hydration.outlier.ai/setup</div></div><div class="lk-a"><a class="btn sm" href="https://synthetic-account-hydration.outlier.ai/setup" target="_blank" rel="noopener">Open</a><button class="btn sm" type="button" data-copy="https://synthetic-account-hydration.outlier.ai/setup">Copy</button></div></div>
</div>
<h2>Downloads and helpers</h2>
<div class="lkbox">
<div class="lk"><div><div class="lk-t">Chat Trajectory Recorder v0.8.2</div><div class="lk-u">static.remotasks.com · chat-trajectory-recorder-v0.8.2.zip · linked in the 12/04 batch form</div></div><div class="lk-a"><a class="btn sm" href="https://static.remotasks.com/uploads/6a567b80aaa4d140131eae6c/chat-trajectory-recorder-v0.8.2.zip" target="_blank" rel="noopener">Download</a></div></div>
<div class="lk"><div><div class="lk-t">Chat Trajectory Recorder extension</div><div class="lk-u">static.remotasks.com · chat_extension.zip · linked in the V2 guide · install v0.8.2</div></div><div class="lk-a"><a class="btn sm" href="https://static.remotasks.com/uploads/6a567b80aaa4d140131eae6c/chat_extension.zip" target="_blank" rel="noopener">Download</a></div></div>
<div class="lk"><div><div class="lk-t">Task sections guide</div><div class="lk-u">canva.link · what to do in each part of a task</div></div><div class="lk-a"><a class="btn sm" href="https://canva.link/94h35bpngwew94z" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">MHTML → HTML converter</div><div class="lk-u">products.groupdocs.app · for refused saved pages</div></div><div class="lk-a"><a class="btn sm" href="https://products.groupdocs.app/conversion/mhtml-to-html" target="_blank" rel="noopener">Open</a></div></div>
</div>
<h2>Team posts in the Outlier Community</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><a href="${DT}" target="_blank" rel="noopener">Daily issues thread · <span data-status-text="threadDate">2026-11-30</span></a></td><td>Downtime, notices, subscriptions</td></tr>
<tr><td><a href="https://community.outlier.ai/c/project-honeybee-l-1/16932" target="_blank" rel="noopener">Honeybee Outlier Community channel</a></td><td>The project's posts and daily threads, and the V2 rehydration video</td></tr>
<tr><td><a href="https://community.outlier.ai/t/information-for-newly-allocated-cbs/2970787/1" target="_blank" rel="noopener">Information for newly allocated CBs</a></td><td><a href="#start">Start here</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/hydration-for-aspirational-tasks/2965777" target="_blank" rel="noopener">Information about hydration</a></td><td><a href="#hydration-status">Status checker</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/feature-match-your-prompt-select-your-task/2985134" target="_blank" rel="noopener">New hydration feature: select your task</a></td><td><a href="#hydration-status">Status checker</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/updates-as-of-12-05-and-answers-for-your-questions/2987852" target="_blank" rel="noopener">Updates as of 12/05 and answers for your questions</a></td><td><a href="#v2-dec5">Updates as of 5 Dec</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/new-the-extension-should-now-be-updated-for-everyone-please-make-sure-to-install-v0-8-1-now/2982269" target="_blank" rel="noopener">Recorder v0.8.1 update</a></td><td><a href="#recorder">Recording tool</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/recording-tool/2980750" target="_blank" rel="noopener">Recording tool: installation</a></td><td><a href="#recorder">Recording tool</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/small-taxonomy-change-sandbox-is-back/2979586" target="_blank" rel="noopener">Sandbox environment step</a></td><td><a href="#sxs-capture">Trajectory capture</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/per-turn-link-for-all-gemini-models/2979416/1" target="_blank" rel="noopener">Per-turn links for all Gemini models</a></td><td><a href="#sxs-links">Sharing links</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/reminder-for-claude-tasks/2976300" target="_blank" rel="noopener">Reminder for Claude tasks</a></td><td><a href="#sxs-links">Sharing links</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/how-to-share-a-conversation-for-argon-models/2972340" target="_blank" rel="noopener">Share conversation for Argon</a></td><td><a href="#argon">Argon models</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/important-announcement-major-mistakes-in-tasks/2976743" target="_blank" rel="noopener">Major mistakes to avoid</a></td><td><a href="#sxs-mistakes">Common mistakes</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/quick-reminder-rubric-review/2970644/1" target="_blank" rel="noopener">Quick reminder: rubric review</a></td><td><a href="#sxs-grading">Grading</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/temporary-workaround-on-how-to-handle-input-files-for-aspirational-tasks/2962825/1" target="_blank" rel="noopener">Input files workaround (Aspirational)</a></td><td><a href="#sxs-inputs">What you receive</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/submit-button-greyed-out-unable-to-submit-task/2972374/1" target="_blank" rel="noopener">Submit button greyed out</a></td><td>Not yet summarized in the hub</td></tr>
<tr><td><a href="https://community.outlier.ai/t/agentic-tasks-multiple-versions-in-task-be-extra-careful/2985093" target="_blank" rel="noopener">Agentic tasks: multiple versions</a></td><td><a href="#agentic">Agentic</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/list-of-the-alternative-website-if-your-mock-website-is-not-listed/2984822" target="_blank" rel="noopener">Alternative websites if a mock is missing</a></td><td><a href="#agentic-mock-sites">Mock substitutes</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/for-outdated-agentic-tasks/2984879" target="_blank" rel="noopener">For outdated Agentic tasks</a></td><td><a href="#agentic-dates">Persona dates</a></td></tr>
<tr><td><a href="https://community.outlier.ai/t/deprioritization-update-09-29/2967351" target="_blank" rel="noopener">Deprioritization SOP</a></td><td>Not yet summarized in the hub</td></tr>
<tr><td><a href="https://community.outlier.ai/t/project-honeybee-prioritization-requests/2967470" target="_blank" rel="noopener">Prioritization update</a></td><td>Not yet summarized in the hub</td></tr>
</tbody></table></div>`
  });

  HB.add({
    id: "updates", ws: "hub", group: "Library", title: "Hub updates", nav: "Hub updates",
    keywords: "changelog what changed version history hub",
    lede: "What changed in this hub, newest first. For changes to the project itself, see Team updates.",
    body: `
<div class="clar">
<article class="clar-i"><div class="clar-d">2026-12-06</div><div><h3>The 12/04 batch</h3>
<p>A new page restates the batch's required form, <a href="#v2-batch-1204">What's changed: the 12/04 batch</a>, with its acknowledgements as a checklist. Folded across Default, V2, Agentic, hydration and the hub: Model A on Flash · Model Dragonfly in Task mode, no rubric this round, the Clean-Session Check on every flow, December dates, prompts that name the product, crashed models and the new Run Check step, justifications that say why it mattered to the user, the V2 ratings for Agentic, one set of turn rules (most within 10, cap 12), Turn Links, Google Keep and Notes on 3p two-way, and Google Contacts and Tasks, with a new screenshot. It settles three conflicts the hub had flagged (probe placement, GPT/Claude/Model B clean-up, past dates on Default). Project status now shows tasks live with the new batch; the justification checker asks for the turn in every justification and why it mattered.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-12-05</div><div><h3>Ask WikiBee<span class="newb">v6</span></h3>
<p><a href="#ask">Ask WikiBee</a> answers questions about the project from this hub's pages and links to them. In the Claude copy of the hub it uses your own Claude plan; on the website you can add your own Anthropic API key. Without either, it falls back to search.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-12-05</div><div><h3>Updates as of 5 Dec</h3>
<p>Folded in the team's answers of 5 Dec, with a new page that lists all eight: the State Probe now runs in the scored chat after the recorder starts, Default is 3 to 10 turns and V2 and Agentic 3 to 12, placeholders become real file names, Aspirational files come from the workspace, Traffic tasks get a substitute file, Agentic recordings are MP4 or MOV for both models, "No Rubric" is batch-specific, and the recorder is v0.8.2. Each changed page says what the new rule replaced.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-12-01</div><div><h3>The official V2 guide, page by page<span class="newb">v5</span></h3>
<p>Honeybee V2 is rebuilt from the Honeybee V2 New Guidelines (updated 30 Nov), the official guide for Default, V2 and Agentic: 24 pages covering how to identify your task, website and suite types, the rules, Steps 1 to 11 with every screenshot from the guide, 3p two-way troubleshooting, QC checks, rating dimensions, examples, edge cases, FAQ, glossary and a checklist. Agentic follows the guide's order of steps, which settles the earlier Turn 1 conflict. The Agent Gemini cleanup is folded into SxS setup, and the points where the new guide differs from the SxS guidelines are flagged on the pages. Two screenshots were redacted: an email address and a username watermark.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-12-01</div><div><h3>Daily thread of 30 Nov</h3>
<p>Project status, notices and team updates follow the 30 Nov thread: downtime continues, hold off on subscriptions, and share each model's conversation link.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>Project team roles</h3>
<p>Updated roles on Who to contact: Trish E (Senior QM), Ben L (QM), Esteban G, Carmen and Nishant Kumar (CSM), Marco P, Olena and Ranaa Mokhtar (QMO). Cards are ordered by role, with the two QMs first and highlighted.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>Its own address, faster updates<span class="newb">v4</span></h3>
<p>WikiBee now lives at its own address on GitHub Pages. One status file switches every downtime or live notice, the latest daily-thread link and the dates across the hub at once.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>WikiBee<span class="newb">v3</span></h3>
<p>The hub is now WikiBee, with new type (Unbounded for the name, Sora for headings, Inter for text) and a light, dark or auto theme switch in the top bar.</p>
<ul>
<li>Who to contact is one click away everywhere: a Contact button in the top bar, a pinned card in the sidebar, a help strip at the end of every page, and <code>#contact</code> links.</li>
<li>Bees fly in the home and contact banners and swarm toward your cursor; a bee crosses the top bar when you change page, circles team avatars on hover, and bursts out when you finish a checklist. Reduced-motion settings turn all of it off.</li>
<li>Fixed small buttons that dimmed the whole page.</li>
</ul></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>Who to contact<span class="newb">v2</span></h3>
<p>Added the project team, the last posted office hours with each slot shown in your own time zone, and the War Room rules: invite-only, invitations under Webinars on the dashboard, Honeybee only, canceled during downtime. Linked from Home, Start here, Project status and Getting help.</p></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>The hub launches<span class="newb">v1</span></h3>
<p>Built from five official guides (SxS Contributor Guidelines, Gemini vs. Gemini Spark, Account Hydration, The Eval Sandbox, Writing Rubrics), the team's community posts, screenshots and the sandbox walkthrough video.</p>
<ul>
<li><b>Honeybee SxS</b>: all 19 guideline sections, the clarifications log, team updates, a quick reference, and Spark &amp; Argon capture.</li>
<li><b>Honeybee V2</b>: workflow, task types and the probe, from team posts.</li>
<li><b>Agentic</b>: order of steps, Agent Setup Prompt, mock-site substitutes, persona dates and a checklist.</li>
<li><b>Shared guides</b>: Account Hydration (with the status checker), Eval Sandbox, Writing Rubrics.</li>
<li><b>The Hive</b>: start here, project status, getting help, subscriptions, recording tool, troubleshooting, examples.</li>
<li><b>Toolkit</b>: justification checker, preference picker, rubric line checker, saved-page file name.</li>
<li>Credentials and email addresses blacked out in every screenshot.</li>
</ul></div></article>
</div>
<p class="small muted"><a href="#sxs-updates">Team updates to the project →</a></p>`
  });

  HB.add({
    id: "sources", ws: "hub", group: "Library", title: "Sources", nav: "Sources",
    keywords: "sources guides versions documents where this comes from",
    lede: "What this hub is built from. It restates these sources; it does not replace them.",
    body: `
<div class="co ws"><p class="co-t">When sources disagree</p><p>Follow your task's own requirements first, then the official guides, then the team's latest posts. Where this hub found two sources that differ, the page says so.</p></div>
<h2>Official guides</h2>
<div class="tw"><table class="mid"><thead><tr><th>Guide</th><th>Scope</th><th>Version</th><th>Pages</th></tr></thead><tbody>
<tr><td>Honeybee SxS — Contributor Guidelines</td><td>Queue 2 of 2 · Evaluation phase</td><td class="num">2026-11-21</td><td class="num">47</td></tr>
<tr><td>Honeybee V2 New Guidelines</td><td>One guide for Default, V2 and Agentic · web page on Outlier</td><td class="num">2026-11-30</td><td class="num">Web</td></tr>
<tr><td>What's Changed: 12/04 New Batch + Task Mode</td><td>The updated project guidelines the 5 Dec post linked, and the batch's required form for Default, V2 and Agentic · restated from the form (read 2026-12-06) in <a href="#v2-batch-1204">What's changed: the 12/04 batch</a></td><td class="num">12/04 batch</td><td class="num">Web</td></tr>
<tr><td>Gemini vs. Gemini Spark</td><td>Reference guide · Honeybee SxS</td><td class="num">2026-09-18</td><td class="num">10</td></tr>
<tr><td>Account Hydration</td><td>Reference guide · both queues</td><td class="num">2026-11-21</td><td class="num">15</td></tr>
<tr><td>The Eval Sandbox</td><td>Reference guide · both queues</td><td class="num">2026-09-08</td><td class="num">11</td></tr>
<tr><td>Writing Rubrics</td><td>Reference guide · Prompt and Rubrics</td><td class="num">2026-09-04</td><td class="num">17</td></tr>
</tbody></table></div>
<h2>Team posts and media</h2>
<ul>
<li>Outlier Community posts by the Honeybee project team, listed with links on <a href="#links">Useful links</a>.</li>
<li>Screenshots shared with those posts, and the sandbox walkthrough video. See the <a href="#media">media library</a>.</li>
<li>The team's office hours post: the War Room schedule, its rules, and the project team. See <a href="#contact">Who to contact</a>.</li>
</ul>
<h2>Conflicts this hub flags</h2>
<ul>
<li><b>Agentic, Turn 1 chat:</b> settled by the V2 guide: the setup prompt and the opening prompt share the scored conversation. Since 5 Dec the probe joins them there. <a href="#agentic">Details</a></li>
<li><b>Opening prompt:</b> verbatim (SxS guidelines, and the task screens in the V2 guide) vs. adapt it into a natural conversation (V2 guide text). <a href="#sxs-run">Details</a></li>
<li><b>Past dates on Default:</b> settled by the 12/04 batch: keep dates as written unless one doesn't fit, then a December 2026 date. (It had been: the prompt is read-only, SxS guidelines, vs. today's real date, V2 guide.) <a href="#sxs-run">Details</a></li>
<li><b>GPT, Claude and Gemini Model B:</b> settled by the 12/04 batch on every flow: memory off, no chats deleted. (The SxS guidelines had nothing to clear and cleared a second demo account.) <a href="#sxs-setup">Details</a></li>
<li><b>A site with no mock:</b> substitute list (team post) vs. pause and report (V2 guide). <a href="#agentic-mock-sites">Details</a></li>
<li><b>Probe replies with Workspace data:</b> settled on 5 Dec: references to the workspace (docs, files, events) are not leaks. <a href="#v2-probe">Details</a></li>
<li><b>Probe placement:</b> its own unrecorded chat (V2 guide) vs. the same chat as the conversation, recorder first (team, 5 Dec). Settled by the 12/04 batch: the Clean-Session Check is the first message of the chat you score, on every flow, before the Agent Setup Prompt. <a href="#v2-probe">Details</a></li>
<li><b>Files on Traffic tasks:</b> don't create or invent files (V2 guide, SxS guidelines) vs. create a substitute file, the same for both models (team, 5 Dec). <a href="#v2-step-read">Details</a></li>
<li><b>Agentic screen recording formats:</b> MP4, MOV or WebM (V2 guide) vs. MP4 or MOV (team, 5 Dec). <a href="#v2-run">Details</a></li>
<li><b>V2 tasks with no website type:</b> Traffic tasks have none vs. flag any V2 task without one, both in the V2 guide. <a href="#v2-identify">Details</a></li>
<li><b>Eval Sandbox status:</b> "missing from most tasks" (guide, Sept) vs. "sandbox is back" (team post). <a href="#sandbox">Details</a></li>
<li><b>Universe on SxS tasks:</b> Writing Rubrics says every SxS task has one; the newer SxS guidelines say Traffic tasks have none. <a href="#rubrics-grounding">Details</a></li>
<li><b>Turn limits:</b> 20+ on Default, with fewer than 7 failing outright (SxS guidelines, V2 guide, earlier team posts) vs. 3 to 10 on Default and 3 to 12 on V2 and Agentic (team, 5 Dec) vs. the 12/04 batch: most tasks within 10, cap 12, on every flow. The pages show the 12/04 rules. <a href="#sxs-run">Details</a></li>
<li><b>Turns at a Default 5:</b> none needed (SxS guidelines) vs. name the turn in every justification (12/04 batch). <a href="#sxs-dimensions">Details</a></li>
</ul>`
  });
})();
