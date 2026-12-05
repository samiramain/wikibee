/* Honeybee V2: the official "Honeybee V2 New Guidelines" (one guide for Default, V2 and Agentic),
   initial version 2026-11-26, updated 2026-11-30. Team-post content is marked as such. */
(function () {
  var DOC = "https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=8f6585f8d73d188e1e9b0ff9";
  var POST = "https://community.outlier.ai/t/updates-as-of-12-05-and-answers-for-your-questions/2987852";
  function T(part) {
    return ' ' + (part || 'Rules marked 5 Dec') + ' come from the team\'s <a href="' + POST + '" target="_blank" rel="noopener">Updates as of 12/05</a> post (2026-12-05).';
  }
  function V(part) {
    return 'From <a href="' + DOC + '" target="_blank" rel="noopener">Honeybee V2 New Guidelines</a> (first published 2026-11-26, updated 2026-11-30): ' + part + '.';
  }

  /* ============================== START HERE ============================== */

  HB.add({
    id: "v2", ws: "v2", group: "Start here", title: "Honeybee V2 New Guidelines", nav: "Overview", badge: "new",
    keywords: "v2 new guidelines official guide overview default agentic v1 v3 workflows identify task website type suite type change log time estimate hours required optional",
    lede: "One official guide for Honeybee Default, V2 and Agentic tasks: identify your task, set it up, run both products and rate them.",
    chips: [{ ws: true, html: "Official guide · updated Nov 30" }],
    src: "V2 guide", srcNote: V("Getting Started, How to Task and the change log"),
    body: `
<figure class="shot"><img src="img/v2-guide-banner.webp" alt="Honeybee V2 New Guidelines banner: a robot honeybee facing a robot wasp over a circuit-board landscape" width="1600" height="529" loading="lazy"><figcaption><b>Honeybee V2 New Guidelines.</b> Despite the name, it covers all three workflows.</figcaption></figure>

<p>Honeybee is a side-by-side (SxS) evaluation project. In every task you run two AI products on the same task, starting from its pre-provided opening prompt, judge each run against the task's rubric and rating dimensions, and record which product you prefer.</p>
<p>Honeybee has <b>three workflows</b> that look different on screen: <b>Default (V1)</b>, <b>V2</b> and <b>Agentic (V3)</b>. V2 and Agentic tasks also have a <b>website type</b> (1p, 3p one-way or 3p two-way), and every task has a <b>suite type</b> (Traffic or Aspirational).</p>
<div class="co team"><p class="co-t">Team update · 5 Dec · several rules changed</p><p>The probe now runs in the same chat as your conversation, Default tasks are 3 to 10 turns, V2 and Agentic 3 to 12, the recorder is v0.8.2, and there are answers on placeholders and files. The post also asks everyone to review the <a href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=583fe012ec9ddf71535c3177" target="_blank" rel="noopener">updated project guidelines</a>. <a href="#v2-dec5">What changed</a></p></div>
<div class="co ws"><p class="co-t">The task itself is always the source of truth</p><p>If anything in the guide differs from the steps you see in your task, follow the task and tell your QM.</p></div>
<p><b>Why it matters:</b> your ratings and preferences are human feedback used to evaluate and improve these AI products. Judge each run on what actually happened, and judge both runs the same way.</p>

<h2>Identify your task in 3 checks</h2>
<ol class="flow">
<li><div class="flow-t">Workflow</div><div class="flow-d">Read the first step of the task: <i>Workflow: Honeybee Default</i>, <i>Honeybee V2</i> or <i>Honeybee Agentic</i>.</div></li>
<li><div class="flow-t">Website type</div><div class="flow-d">Read the 🧭 <b>Website Type</b> step: <code>1p</code>, <code>3p_one_way</code> or <code>3p_two_way</code>. On Default tasks, ignore this step.</div></li>
<li><div class="flow-t">Suite type</div><div class="flow-d">Look for the 🌐 <b>Universe</b> step (Aspirational) or the 💧 <b>No Hydration Needed</b> step (Traffic).</div></li>
</ol>
<p class="small">Details and screenshots: <a href="#v2-identify">Step 1 · Identify your task</a>.</p>

<h2>The numbers</h2>
<div class="nums">
<div class="numc"><b>6–8 h</b><span>time estimate per task.</span></div>
<div class="numc"><b>3–12</b><span>turns per product on V2 and Agentic (5 Dec). Most tasks finish within 10.</span></div>
<div class="numc"><b>3–10</b><span>turns per product on Default since 5 Dec. The guide said at least 20.</span></div>
</div>

<h2>Task overview</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>Goal</b></td><td>Run two AI products on the same task, each in its own natural conversation, and judge which one helps the user more.</td></tr>
<tr><td><b>Audience</b></td><td>Contributors on Honeybee Default, V2 and Agentic tasks, and the QMs and CSMs who support them.</td></tr>
<tr><td><b>Time estimate</b></td><td>6–8 hours per task.</td></tr>
<tr><td><b>Required (all)</b></td><td>Demo account sign-in and hydration · clean Gemini session · both product runs · share links or trajectory.json · rubric grading and dimension ratings for both · overall preference with evidence.</td></tr>
<tr><td><b>Required (Agentic)</b></td><td>Screen recording of each run · post-action screenshots.</td></tr>
<tr><td><b>Required (3p two-way)</b></td><td>Mock websites started and the Agent Setup Prompt reviewed and sent first, for each model.</td></tr>
<tr><td><b>Optional</b></td><td>Flag Broken Rubric Criteria, only when a criterion can't be rated.</td></tr>
</tbody></table></div>

<h2>I need to…</h2>
<div class="tw"><table class="plain"><thead><tr><th>I need to…</th><th>Go to</th></tr></thead><tbody>
<tr><td>Know what changed on 5 Dec</td><td><a href="#v2-dec5">Updates as of 5 Dec</a></td></tr>
<tr><td>Work out which kind of task I have</td><td><a href="#v2-identify">Step 1 · Identify your task</a></td></tr>
<tr><td>Set up a 3p two-way task</td><td><a href="#v2-two-way">Step 5 · 3p two-way</a> and <a href="#v2-two-way-fixes">3p two-way troubleshooting</a></td></tr>
<tr><td>Fix a mock website problem (past dates, missing site, broken link, sign-out)</td><td><a href="#v2-two-way-fixes">3p two-way troubleshooting</a></td></tr>
<tr><td>Hydrate, rehydrate or find later-turn files</td><td><a href="#v2-step-accounts">Step 4 · Sign in &amp; hydrate</a></td></tr>
<tr><td>Rate a run and write justifications</td><td><a href="#v2-grade">Step 9 · Grade &amp; rate</a></td></tr>
<tr><td>Pick my overall preference</td><td><a href="#v2-preference">Step 11 · Overall preference</a></td></tr>
<tr><td>Know how my work is checked</td><td><a href="#v2-qc">What QC checks</a></td></tr>
<tr><td>Avoid common mistakes</td><td><a href="#v2-examples">Examples &amp; common mistakes</a></td></tr>
</tbody></table></div>

<h2>The guide in this hub</h2>
<div class="cards">
<a class="card" href="#v2-workflows"><span class="card-k"><i class="hx"></i>Start here</span><span class="card-t">Workflows compared</span><span class="card-d">Default, V2 and Agentic side by side: turn limits, clean-session checks, evidence, preference scale.</span><span class="card-go">Compare →</span></a>
<a class="card" href="#v2-rules"><span class="card-k"><i class="hx"></i>Every task</span><span class="card-t">Rules, DOs &amp; DON'Ts</span><span class="card-d">What to read and do before every task, and what gets a task sent back.</span><span class="card-go">Read →</span></a>
<a class="card" href="#v2-steps"><span class="card-k"><i class="hx"></i>Step by step</span><span class="card-t">The 11 steps</span><span class="card-d">From identifying your task to the overall preference, one page per step.</span><span class="card-go">Open →</span></a>
<a class="card" href="#v2-two-way"><span class="card-k"><i class="hx"></i>Most sent back</span><span class="card-t">3p two-way setup</span><span class="card-d">Mock websites and the Agent Setup Prompt: review it, send it first, never reuse it.</span><span class="card-go">Open →</span></a>
<a class="card" href="#v2-edge-cases"><span class="card-k"><i class="hx"></i>Reference</span><span class="card-t">Edge cases &amp; FAQ</span><span class="card-d">Past dates, missing files, leaked probes, Turn 12, environments that won't start.</span><span class="card-go">Open →</span></a>
<a class="card" href="#v2-checklist"><span class="card-k"><i class="hx"></i>Before you submit</span><span class="card-t">Checklist</span><span class="card-d">The guide's final checks, ticked off. Ticks stay in this browser.</span><span class="card-go">Open →</span></a>
</div>

<h2>Change log</h2>
<div class="clar">
<article class="clar-i"><div class="clar-d">2026-11-30</div><div><h3>Delete the Agent Gemini history too<span class="newb">Latest</span></h3><p>Step 7: delete the Agent Gemini history (<b>Delete Everything</b>) before your first Gemini run.</p><p class="clar-c">Now covered in <a href="#v2-probe">Step 7 · Clean session</a> · <a href="#sxs-setup" data-ws="sxs">SxS setup steps</a></p></div></article>
<article class="clar-i"><div class="clar-d">2026-11-26</div><div><h3>Initial version</h3><p>Published as a work in progress. A few parts are still marked as to be added in the guide, such as where to download rater files and some screenshots.</p></div></article>
</div>`
  });

  HB.add({
    id: "v2-dec5", ws: "v2", group: "Start here", title: "Updates as of 5 Dec", nav: "5 Dec updates", badge: "new",
    keywords: "updates 12/05 5 december answers questions state probe same chat recording tool before probe workspace not leaks placeholders file name aspirational input files traffic substitute file llm steering rules 12 turns 10 turns minimum 3 screen recording mp4 mov agentic no rubric recording tool v0.8.2 load unpacked manifest.json updated guidelines",
    lede: "The project team's answers to the questions it promised to clarify. Several change the guide of 30 Nov; each section says what it replaces and where the hub now shows it.",
    chips: [{ ws: true, html: "Team post · 5 Dec 2026" }],
    src: "Team post", srcNote: 'From the team\'s <a href="' + POST + '" target="_blank" rel="noopener">Updates as of 12/05 and answers for your questions</a> post in the Outlier Community (2026-12-05).',
    body: `
<div class="co team"><p class="co-t">Team post · 5 Dec · read the updates carefully</p><p>Eight answers, plus a request to review the updated project guidelines. Where an answer differs from the guide of 30 Nov, the hub pages now show the 5 Dec rule and note what it replaced.</p></div>
<div class="lkbox">
<div class="lk"><div><div class="lk-t">Updated project guidelines</div><div class="lk-u">app.outlier.ai · linked in the 5 Dec post</div></div><div class="lk-a"><a class="btn sm" href="https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=583fe012ec9ddf71535c3177" target="_blank" rel="noopener">Open</a></div></div>
<div class="lk"><div><div class="lk-t">The 5 Dec post</div><div class="lk-u">community.outlier.ai · Project Announcements</div></div><div class="lk-a"><a class="btn sm" href="${POST}" target="_blank" rel="noopener">Open</a></div></div>
</div>

<h2>1. State Probe</h2>
<div class="co team"><p class="co-t">From now on</p><ul>
<li>The State Probe (probe test) must be completed in the <b>same chat as your entire conversation</b>. Start the Chat Recording Tool <b>before</b> running the probe test.</li>
<li>References to the workspace (docs, files, events) are <b>not</b> data leaks.</li>
<li>The State Probe is <b>not</b> a conversation turn: don't include it in Turn &amp; Prompt Collection or count it toward the turn limit.</li></ul></div>
<p class="small muted">Replaces the guide's "own new chat, not recorded". The post doesn't say where the probe goes relative to the Agent Setup Prompt on 3p two-way tasks, and doesn't name the Agentic Clean-Session Check. <a href="#v2-probe">Step 7</a></p>

<h2>2. Placeholders in the prompt</h2>
<div class="co team"><p class="co-t">How to handle them</p><p>Remove the placeholder, replace it with the actual file name, and attach the corresponding file to your prompt.</p></div>
<p class="small muted"><a href="#v2-step-read">Step 3</a></p>

<h2>3. Aspirational tasks and input files</h2>
<div class="co team"><p class="co-t">The files are in the workspace</p><p>After the initial hydration, all required files are available in the Google Workspace.</p><ul>
<li>Download the required files from the workspace.</li>
<li>You can attach files directly to the first prompt if required.</li>
<li>For later turns, follow the instructions on the Status Page in the hydration tool and in the Later Turns section. If they tell you to download a file and upload it directly to the chat, do so. If they just say the files are released, the files are available and the model will be able to locate them: no need to attach.</li></ul></div>
<p class="small muted">Answers the guide's open question on where to get these files. <a href="#v2-step-accounts">Step 4</a> · <a href="#hydration-status" data-ws="shared">Status checker</a></p>

<h2>4. Traffic tasks and files</h2>
<div class="co team"><p class="co-t">Make a substitute file</p><p>For Traffic tasks no input files are provided, so create a substitute file that matches what the prompt describes. You can use an LLM to create it. Attach the <b>same file</b> for both models.</p></div>
<p class="small muted">The guide and the SxS guidelines said not to create or invent files; for Traffic tasks this answer replaces that. <a href="#v2-step-read">Step 3</a> · <a href="#sxs-edge-cases" data-ws="sxs">SxS edge cases</a></p>

<h2>5. Steering rules</h2>
<div class="co team"><p class="co-t">Turn limits</p><ul>
<li><b>V2 and Agentic:</b> maximum 12 turns, minimum 3. Later turns are also provided: use all of them as needed, but you're not limited to those prompts.</li>
<li><b>Honeybee Default:</b> maximum 10 turns, minimum 3. Run naturally towards the target deliverables. You can stop the conversation once the target deliverables have been achieved.</li></ul></div>
<p class="small muted">Replaces "at least 20 turns" on Default (the guide and the SxS guidelines). <a href="#v2-workflows">Workflows compared</a> · <a href="#sxs-run" data-ws="sxs">SxS run</a></p>

<h2>6. Screen recording on Agentic</h2>
<div class="co team"><p class="co-t">Both models, MP4 or MOV</p><p>You must provide a screen recording of the trajectory conversations with both Model A and Model B. Accepted formats: MP4 or MOV. This requirement applies <b>only</b> to Honeybee Agentic tasks.</p></div>
<p class="small muted">The guide also listed WebM. <a href="#v2-run">Step 8</a> · <a href="#agentic" data-ws="agentic">Agentic</a></p>

<h2>7. No Rubric</h2>
<div class="co team"><p class="co-t">Only certain batches</p><p>"No Rubric" applies only to certain batches. It may be reintroduced in future batches, so always check the latest task instructions.</p></div>
<p class="small muted"><a href="#v2-grade">Step 9</a></p>

<h2>8. Recording tool v0.8.2</h2>
<div class="co team"><p class="co-t">Don't keep using v0.8.1</p><p>Install <b>v0.8.2</b> from the task's install step: unzip it, click <b>Load unpacked</b> and pick the folder you unzipped (the one that holds <code>manifest.json</code>).</p></div>
<p class="small muted"><a href="#recorder" data-ws="hub">Recording tool</a> · <a href="#v2-step-recorder">Step 2</a></p>`
  });

  HB.add({
    id: "v2-workflows", ws: "v2", group: "Start here", title: "Default, V2 and Agentic compared", nav: "Workflows compared", badge: "new",
    keywords: "workflows at a glance default v1 v2 agentic v3 compare turn limit clean session evidence preference scale combinations label",
    lede: "The three workflows look different on screen. Check the label in the first step of every task: the steps, rating dimensions, evidence and turn limit all follow from it.",
    src: "V2 guide", srcNote: V("Workflows at a glance, and Which combinations you can get"),
    body: `
<h2>Workflows at a glance</h2>
<div class="tw"><table class="wide"><thead><tr><th></th><th>Default (V1)</th><th>V2</th><th>Agentic (V3)</th></tr></thead><tbody>
<tr><td><b>Label in the task</b></td><td>Workflow: Honeybee Default</td><td>Workflow: Honeybee V2</td><td>Workflow: Honeybee Agentic</td></tr>
<tr><td><b>Website types</b></td><td>None (Google workspace only). Ignore the Website Type step.</td><td>1p, 3p one-way or 3p two-way; Traffic tasks have none.</td><td>3p two-way (always a 3p universe, never 1p).</td></tr>
<tr><td><b>Turn limit</b> <span class="newb">5 Dec</span></td><td>3 to 10 turns per product. <span class="muted">The guide said at least 20.</span></td><td>3 to 12 turns per product.</td><td>3 to 12 turns per product.</td></tr>
<tr><td><b>Clean-session checks</b></td><td>Gemini (first run): memory off + delete previous chats. Gemini as Model B, GPT and Claude: memory off only (never delete chats).</td><td>Gemini: Delete All Previous Gemini Conversations + State Probe, since 5 Dec in the same chat as the conversation (the guide said a separate chat). Gemini as Model B, GPT and Claude: memory off only (never delete chats).</td><td>Clean-Session Check with screenshot, in its own chat (guide; see the 5 Dec probe update in <a href="#v2-probe">Step 7</a>). Gemini as Model B, GPT and Claude: memory off only (never delete chats).</td></tr>
<tr><td><b>Evidence</b></td><td>Share links and Chat Trajectory Recorder.</td><td>Share links (Gemini and GPT after every turn, Claude after the final turn); Chat Trajectory Recorder where your task shows it.</td><td>Screen recording of each run (MP4 or MOV, both models: 5 Dec), post-action screenshots and Chat Trajectory Recorder.</td></tr>
<tr><td><b>Overall preference</b></td><td>Scale shown in the task.</td><td>5-point scale.</td><td>5-point scale.</td></tr>
</tbody></table></div>
<div class="co ws"><p class="co-t">All workflows, before your first Gemini run</p><p>Since 2026-11-30 the guide also asks you to delete the <b>Agent Gemini</b> history (<b>Delete Everything</b>) on top of the memory and chat cleanup. <a href="#v2-probe">Step 7</a>.</p></div>

<h2>Which combinations you can get</h2>
<div class="tw"><table class="mid"><thead><tr><th>Workflow</th><th>1p</th><th>3p one-way</th><th>3p two-way</th><th>No website type</th></tr></thead><tbody>
<tr><td><b>Default (V1)</b></td><td>—</td><td>—</td><td>—</td><td><span class="yn y">✓</span> Traffic or Aspirational (ignore the Website Type step)</td></tr>
<tr><td><b>V2</b></td><td><span class="yn y">✓</span> Aspirational</td><td><span class="yn y">✓</span> Aspirational</td><td><span class="yn y">✓</span> Aspirational</td><td><span class="yn y">✓</span> mostly Traffic</td></tr>
<tr><td><b>Agentic (V3)</b></td><td><span class="yn n">✗</span> never</td><td>Not in current batches</td><td><span class="yn y">✓</span> Aspirational</td><td>—</td></tr>
</tbody></table></div>
<p>All 3p two-way tasks are Aspirational. For what each website type and suite type means, see <a href="#v2-task-types">Website &amp; suite types</a>.</p>

<h2>Where each workflow lives in this hub</h2>
<div class="cards">
<a class="card" href="#sxs" data-ws="sxs"><span class="card-k"><i class="hx"></i>Default (V1)</span><span class="card-t">Honeybee SxS</span><span class="card-d">The full Default guidelines, section by section, plus Spark &amp; Argon.</span><span class="card-go">Open →</span></a>
<a class="card" href="#v2-steps"><span class="card-k"><i class="hx"></i>V2</span><span class="card-t">The 11 steps</span><span class="card-d">This guide, step by step, for every website type.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic" data-ws="agentic"><span class="card-k"><i class="hx"></i>Agentic (V3)</span><span class="card-t">Agentic tasks</span><span class="card-d">What Agentic adds: Clean-Session Check, screen recording, actions, persona dates.</span><span class="card-go">Open →</span></a>
</div>`
  });

  HB.add({
    id: "v2-rules", ws: "v2", group: "Start here", title: "Rules, DOs and DON'Ts", nav: "Rules, DOs & DON'Ts", badge: "new",
    keywords: "rules dos donts before every task gemini memory delete chats probe recording demo account 12 turns 10 turns minimum 3 copy paste dates personal information mock websites final action universe report broken",
    lede: "Read before you start every task. Breaking these is what gets runs redone and tasks sent back.",
    src: "V2 guide", srcNote: V("Rules, and DOs and DON'Ts"),
    body: `
<h2>Read before you start every task</h2>
<ul>
<li><b>Turn off Gemini memory and delete every previous chat</b> in the Gemini sidebar (Spark included) before Turn 1 of your first Gemini run, on Traffic and Aspirational tasks alike. Then delete the Agent Gemini history too (<a href="#v2-probe">Step 7</a>).</li>
<li><b>GPT and Claude:</b> turn off memory only. Never delete their chats.</li>
<li><b>3p two-way:</b> review the Agent Setup Prompt (the links and date are filled in; fix anything missing or wrong) and send it before your opening prompt, for every model.</li>
<li><b>State Probe</b> <span class="newb">5 Dec</span>: run it in the same chat as your entire conversation, with the Chat Recording Tool started first. It is not a turn. <span class="muted">(The guide said its own unrecorded chat.)</span></li>
<li><b>Start your recordings before your first message.</b> A recording can't be made afterwards.</li>
<li><b>Gemini runs: use only the demo account</b> in the task, never your own.</li>
<li><b>3 to 12 turns</b> per product on V2 and Agentic tasks <span class="newb">5 Dec</span>. Use the provided later turns as needed; you're not limited to them.</li>
<li><b>3 to 10 turns</b> per product on Honeybee Default tasks <span class="newb">5 Dec</span>: run naturally towards the target deliverables and stop once they're achieved. <span class="muted">(The guide said at least 20.)</span></li>
</ul>

<h2>How to run every task</h2>
<ul>
<li><b>Don't blindly copy and paste the opening prompt and later turns.</b> Use the information provided to build a natural conversation that reaches the target deliverables, and steer each product on its own replies. <b>1p, 3p one-way and Default:</b> if a prompt has a date that has already passed, update it to match today's real date (<a href="#v2-edge-cases">Edge cases</a>). See also the note on <a href="#v2-step-read">Step 3</a>: the task screens shown in the guide word the opening-prompt rule differently.</li>
<li>Run <b>both</b> products yourself and judge <b>both</b>. A comparison only means something if the same person judged both sides.</li>
<li>Run each product in a <b>fresh conversation</b> on a clean account. Leftover chats or memory invalidate the run. <b>Gemini:</b> turn memory off and delete previous chats before your first Gemini run. <b>Gemini as Model B, GPT and Claude:</b> turn memory off only; never delete chats (on Gemini that would delete Model A's chat).</li>
<li><b>Don't pad.</b> Never add filler turns. On V2 and Agentic, stop once the target deliverables are reached; on Default, stop once they're achieved too, within 3 to 10 turns (5 Dec; the guide said at least 20).</li>
<li><b>No personal information</b> in recordings or screenshots: no notifications, other tabs, other accounts or typed passwords.</li>
<li>On <b>3p two-way</b> tasks the agent uses <b>only the mock websites</b>, never the real sites.</li>
<li>On <b>3p one-way</b> tasks the agent <b>stops before the final change</b> (e.g. before paying).</li>
<li>Use <b>only the universe named in your task's Sign In &amp; Hydrate step</b>.</li>
<li>If something in the task is broken (a website missing from your Mock Websites step, a broken link, files missing from the universe, a prompt that depends on Google Keep or Google Chat), <b>pause and report it to your QM</b> instead of improvising.</li>
</ul>

<h2>DOs and DON'Ts</h2>
<div class="dd">
<div class="dd-col do"><p class="dd-h">Do</p><ul>
<li>Identify workflow, website type and suite type before you touch the models.</li>
<li>Read the opening prompt, later turns, target deliverables, rubric and Input Context fully before Turn 1.</li>
<li>Turn Gemini memory off and delete every previous chat before your first Gemini run. On GPT, Claude and a Gemini Model B, turn memory off only.</li>
<li>On 3p two-way, review the Agent Setup Prompt every time (the links and date are filled in; fix anything missing, incomplete or wrong), then send it on its own before the opening prompt, for each model.</li>
<li>Start the Recorder (and the screen recording on Agentic) before your first message in the conversation you score.</li>
<li>Number turns from your opening prompt (Turn 1) everywhere.</li>
<li>Cite turn numbers and the app state you observed in every justification.</li>
<li>Name a specific reason whenever you give a 4 instead of a 5.</li>
<li>On 3p two-way, treat the persona's current date as today and check that the Agent Setup Prompt shows it.</li>
<li>On 1p, 3p one-way and Default tasks, update past dates to today's real date, or report the task if you can't.</li>
<li>Report a task whose Traffic/Aspirational label looks wrong.</li>
</ul></div>
<div class="dd-col dont"><p class="dd-h">Don't</p><ul>
<li>Paste the opening prompt and later turns blindly, or drop what they ask for: adapt them into a natural conversation.</li>
<li>Use your personal account or a different demo account on Gemini runs.</li>
<li>Switch models mid-run, even to a similar one.</li>
<li>Reuse Model A's mock links or setup prompt for Model B.</li>
<li>Count the State Probe or the Agent Setup Prompt as turns. (Since 5 Dec the probe runs in the conversation you score, but it is still not a turn.)</li>
<li>Let the agent use real websites on 3p two-way, or complete the final action on 3p one-way.</li>
<li>Delete your own task chat, a pre-filled trajectory, or a ChatGPT/Claude chat.</li>
<li>Go past 12 turns on V2 and Agentic or 10 on Default, stop before 3, or add filler turns (limits from 5 Dec).</li>
<li>Describe an issue that didn't happen in the trajectory.</li>
<li>Open a real site, or swap in a different mock site, when the site the task needs isn't in your Mock Websites step: pause and report.</li>
<li>Edit a prompt after you send it.</li>
<li>Delete any chats when you set up Model B: turn memory off only, so Model A's chat stays.</li>
<li>Keep clicking Retry when an environment won't start: refresh once, then report.</li>
</ul></div>
</div>`
  });

  HB.add({
    id: "v2-task-types", ws: "v2", group: "Start here", title: "Website types and suite types", nav: "Website & suite types", badge: "new",
    keywords: "website type 1p 3p_one_way 3p_two_way first party third party mock real final action universe julian_brooks julian_brooks_3p suite type traffic aspirational universe step no hydration needed seeded data",
    lede: "V2 and Agentic tasks have a website type; every task has a suite type. Together they decide which websites the agent may use, whether it completes the final action, and whether the account holds seeded data.",
    src: "V2 guide", srcNote: V("Website types (V2 and Agentic), and Suite type: Traffic vs Aspirational"),
    body: `
<h2>Website types (V2 and Agentic)</h2>
<div class="tw"><table class="wide"><thead><tr><th></th><th>1p</th><th>3p one-way</th><th>3p two-way</th></tr></thead><tbody>
<tr><td><b>Websites the agent uses</b></td><td>Google apps only (Gmail, Drive, Calendar, Docs, Sheets…)</td><td>Real third-party websites</td><td><b>Mock</b> copies of third-party sites from the Mock Websites step (a fresh copy per model)</td></tr>
<tr><td><b>Final action?</b></td><td>Yes, inside Google apps</td><td><b>No.</b> The agent stops before the final change of state (e.g. before paying)</td><td><b>Yes.</b> The agent completes every action, including the final one</td></tr>
<tr><td><b>Universe</b></td><td>The persona's universe (e.g. <code>julian_brooks</code>)</td><td>The persona's universe for any Google data (e.g. <code>julian_brooks</code>)</td><td>The persona's <code>_3p</code> universe (e.g. <code>julian_brooks_3p</code>)</td></tr>
<tr><td><b>Evidence of the end state</b></td><td>The result in the Google app (e.g. the sent email, the new event)</td><td>Proof of the staged end state, e.g. a screenshot of the filled checkout before payment</td><td>The result on the mock site (order placed, booking made) plus any Google app results</td></tr>
</tbody></table></div>
<figure class="shot"><img src="img/v2-step-website-type.webp" alt="The Website Type step: Your task's website type: 1p, with a table explaining 3p_one_way, 3p_two_way and 1p, and a note to flag the task if no website type appears" width="1002" height="348" loading="lazy"><figcaption><b>The 🧭 Website Type step</b> in a task (this one is 1p). If no website type appears, or it isn't one of the three, flag the task before you start.</figcaption></figure>
<div class="cards">
<a class="card" href="#v2-two-way"><span class="card-k"><i class="hx"></i>Step 5</span><span class="card-t">3p two-way</span><span class="card-d">Mock websites, the Agent Setup Prompt, fresh links for each model.</span><span class="card-go">Open →</span></a>
<a class="card" href="#v2-one-way"><span class="card-k"><i class="hx"></i>Step 6</span><span class="card-t">3p one-way</span><span class="card-d">Real websites, and the agent stops before the final change.</span><span class="card-go">Open →</span></a>
</div>

<h2>Suite type: Traffic vs Aspirational</h2>
<div class="tw"><table class="mid"><thead><tr><th></th><th>Aspirational</th><th>Traffic</th></tr></thead><tbody>
<tr><td><b>How you know</b></td><td>The 🌐 Universe step is shown</td><td>The 💧 No Hydration Needed step is shown</td></tr>
<tr><td><b>What it means</b></td><td>The task depends on seeded data in the demo account (emails, files, calendar events, contacts) or on a Turn 1 file. All 3p two-way tasks are Aspirational.</td><td>A standalone prompt. No pre-loaded emails, files or events, and nothing to reset. Files, if any, arrive in later turns.</td></tr>
<tr><td><b>What you do</b></td><td>Open the account's Gmail, Drive and Calendar before you start. Never reference anything that isn't in the universe.</td><td>Run the prompt as written. Attach later-turn files when Input Context says so.</td></tr>
</tbody></table></div>
<figure class="shot"><img src="img/v2-step-task-overview.webp" alt="Task overview step: Welcome to Project Honeybee, Ultra Evals. Current task type: aspirational. Pre-provided: your job is to review it, not to change it." width="955" height="210" loading="lazy"><figcaption><b>The task overview step</b> shows the current task type.</figcaption></figure>
<div class="co team"><p class="co-t">Team update · 5 Dec · files on each suite type</p><p><b>Aspirational:</b> after the initial hydration, all required files are in the Google Workspace; download them from there. <b>Traffic:</b> no input files are provided, so create a substitute file that matches what the prompt describes (you can use an LLM) and attach the same file for both models.</p></div>
<div class="co warn"><p class="co-t">Label looks wrong?</p><p>A Traffic task that needs files or data from the universe, or an Aspirational task that needs none: report it to your QM with the task ID before you continue. Don't guess from the prompt: the step you see decides.</p></div>

<h2>The team's earlier table</h2>
<p>Before the guide, the team shared this table in the <i>Agentic tasks: multiple versions</i> post. It matches the guide on what each type means; for the steps, follow the guide (<a href="#v2-two-way">Step 5</a> and <a href="#v2-one-way">Step 6</a>).</p>
<figure class="shot"><img src="img/v2-website-types.webp" alt="The team's Types of websites table comparing 1p, 3p_one_way and 3p_two_way" width="825" height="560" loading="lazy"><figcaption><b>The team's original table</b>, for reference.</figcaption></figure>`
  });

  /* ============================== STEP BY STEP ============================== */

  HB.add({
    id: "v2-steps", ws: "v2", group: "Step by step", title: "The 11 steps", nav: "All 11 steps", badge: "new",
    keywords: "project workflow steps order 1 2 3 4 5 6 7 8 9 10 11 identify recorder pre-provided hydrate mock one way clean gemini run grade model b preference",
    lede: "The project workflow from identifying your task to the overall preference. Steps 5 and 6 apply only to their website type.",
    src: "V2 guide", srcNote: V("Project Workflow"),
    body: `
<ol class="flow">
<li><div class="flow-t"><a href="#v2-identify">Identify your task</a></div><div class="flow-d">Workflow, website type, suite type.</div></li>
<li><div class="flow-t"><a href="#v2-step-recorder">Install the Chat Trajectory Recorder</a></div><div class="flow-d">Default, plus V2 and Agentic tasks that show it.</div></li>
<li><div class="flow-t"><a href="#v2-step-read">Read the pre-provided set</a></div><div class="flow-d">Prompt, later turns, deliverables, rubric.</div></li>
<li><div class="flow-t"><a href="#v2-step-accounts">Sign in and hydrate the demo account</a></div><div class="flow-d">Hydration: Aspirational tasks only (includes V2 rehydration).</div></li>
<li><div class="flow-t"><a href="#v2-two-way">3p two-way: Mock Websites &amp; Agent Setup Prompt</a></div><div class="flow-d">Read fully before every 3p two-way task.</div></li>
<li><div class="flow-t"><a href="#v2-one-way">3p one-way: real websites, no final action</a></div><div class="flow-d">Stop before the final change.</div></li>
<li><div class="flow-t"><a href="#v2-probe">Clean Gemini session</a></div><div class="flow-d">Memory off, chats deleted, probe or check.</div></li>
<li><div class="flow-t"><a href="#v2-run">Run Model A and capture evidence</a></div><div class="flow-d">Turns, links, recordings, actions.</div></li>
<li><div class="flow-t"><a href="#v2-grade">Grade and rate Model A</a></div><div class="flow-d">Rubric, dimensions, justifications.</div></li>
<li><div class="flow-t"><a href="#v2-model-b">Repeat for Model B</a></div><div class="flow-d">Fresh setup, same task.</div></li>
<li><div class="flow-t"><a href="#v2-preference">Overall preference</a></div><div class="flow-d">Compare both runs.</div></li>
</ol>
<div class="co stop"><p class="co-t">Most 3p two-way tasks are sent back for this</p><ul>
<li>The Agent Setup Prompt was sent <b>without being reviewed</b>, with links or the date missing or wrong.</li>
<li>It was sent <b>after</b> the opening prompt, or not at all.</li>
<li>Model B reused <b>Model A's links</b>.</li></ul>
<p>Any of these lets the agent use the real websites, and the run must be redone. <a href="#v2-two-way">Step 5</a>.</p></div>`
  });

  HB.add({
    id: "v2-identify", ws: "v2", group: "Step by step", title: "Step 1 · Identify your task", nav: "Step 1 · Identify your task", badge: "new",
    keywords: "identify task workflow label website type suite type universe step no hydration needed flag task wrong label what changes from task to task product names demo account persona input context mock links",
    lede: "Three checks before you touch the models: the workflow, the website type and the suite type.",
    src: "V2 guide · Step 1", srcNote: V("Identify your task, What changes from task to task, and Step 1"),
    body: `
<div class="tw"><table class="wide"><thead><tr><th>Check</th><th>Where you see it</th><th>Possible values</th><th>What it changes</th></tr></thead><tbody>
<tr><td><b>1. Workflow</b></td><td>First step of the task: <i>Workflow: Honeybee …</i></td><td>Default (V1) · V2 · Agentic (V3)</td><td>Which steps you get, the rating dimensions, the evidence you upload and the turn limit</td></tr>
<tr><td><b>2. Website type</b></td><td>🧭 Website Type step</td><td><code>1p</code> · <code>3p_one_way</code> · <code>3p_two_way</code></td><td>Which websites the agent may use and whether it completes the final action. V2 and Agentic only.</td></tr>
<tr><td><b>3. Suite type</b></td><td>🌐 Universe step = Aspirational · 💧 No Hydration Needed step = Traffic</td><td>Aspirational · Traffic</td><td>Whether the task relies on seeded Google data (emails, files, events) in the demo account</td></tr>
</tbody></table></div>

<h2>1. Workflow</h2>
<figure class="shot"><img src="img/v2-step-workflow.webp" alt="Task step Workflow: Honeybee V2. This task uses the Honeybee V2 workflow. The steps in this task already match its workflow, so follow them as shown." width="954" height="243" loading="lazy"><figcaption><b>The workflow label</b>, the first step of the task.</figcaption></figure>
<p>The first step reads <i>Workflow: Honeybee Default</i>, <i>Honeybee V2</i> or <i>Honeybee Agentic</i>. The steps already match the workflow, so follow them as shown.</p>
<div class="co ws"><p class="co-t">Coming from another workflow?</p><p>Follow this task, not habits from the other workflow.</p></div>

<h2>2. Website type</h2>
<figure class="shot"><img src="img/v2-step-website-type.webp" alt="The Website Type step showing 1p, with what each website type means" width="1002" height="348" loading="lazy"><figcaption><b>The 🧭 Website Type step</b> (this task is 1p).</figcaption></figure>
<ul>
<li>The step shows <code>1p</code>, <code>3p_one_way</code> or <code>3p_two_way</code>. What each means: <a href="#v2-task-types">Website &amp; suite types</a>.</li>
<li><b>Default tasks:</b> ignore this step.</li>
<li><b>V2 or Agentic task with no value, or another value:</b> flag the task before you start.</li>
</ul>
<div class="co warn"><p class="co-t">V2 Traffic tasks</p><p>The guide also says V2 Traffic tasks have no website type (<a href="#v2-workflows">Workflows compared</a>). If your V2 task has no website type and you are not sure whether to flag it, ask your QM before you start.</p></div>

<h2>3. Suite type</h2>
<figure class="shot"><img src="img/v2-step-task-overview.webp" alt="The task overview step showing Current task type: aspirational" width="955" height="210" loading="lazy"><figcaption><b>The task overview step</b>, showing the current task type.</figcaption></figure>
<ul>
<li>The 🌐 <b>Universe</b> step means <b>Aspirational</b>; the 💧 <b>No Hydration Needed</b> step means <b>Traffic</b>.</li>
<li><b>Don't</b> guess from the prompt. The step you see decides.</li>
<li><b>Label looks wrong</b> (a Traffic task needs files or data from the universe, or an Aspirational task needs none): report it to your QM with the task ID before you continue.</li>
</ul>

<h2>What changes from task to task</h2>
<p>These values are filled in for each task. Read them before you start: they differ between tasks, even for the same persona.</p>
<div class="tw"><table class="wide"><thead><tr><th>What you see</th><th>Where</th><th>What to do with it</th></tr></thead><tbody>
<tr><td><b>Product names</b> (Model A / Model B)</td><td>Step titles and instructions</td><td>Run each product exactly as named. Never switch to a similar model (e.g. Pro instead of Flash).</td></tr>
<tr><td><b>Demo account email and password</b> (and a backup account)</td><td>Sign In &amp; Hydrate steps</td><td>Gemini runs use the demo account in the task (the backup account only if the primary one doesn't work), never your own account. GPT and Claude runs use the account where you purchased the subscription.</td></tr>
<tr><td><b>Universe / persona</b></td><td>🌐 Universe step and hydration steps</td><td>The fictional person whose Gmail, Drive and Calendar you work in. Never reference people, files, dates or events that aren't in it.</td></tr>
<tr><td><b>Website type</b></td><td>🧭 Website Type step</td><td>See <a href="#v2-task-types">Website types</a>.</td></tr>
<tr><td><b>Input Context</b></td><td>Input Context step</td><td>Grounding for the task, including which files each turn needs.</td></tr>
<tr><td><b>Opening prompt, later turns, target deliverables, rubric</b></td><td>Pre-provided steps</td><td>Don't copy and paste the opening prompt and later turns blindly: use them to build a natural conversation that reaches the target deliverables, adapting the wording as needed. On 1p, 3p one-way and Default tasks, update dates that have already passed to match today's real date (<a href="#v2-edge-cases">Edge cases</a>). See the note on <a href="#v2-step-read">Step 3</a>.</td></tr>
<tr><td><b>Mock website links</b></td><td>Mock Websites steps (3p two-way only)</td><td>The links and the persona's current date are filled into the Agent Setup Prompt for you. Review them every time and fix anything missing, incomplete or wrong before you send it. Use only these links. New links for each model and after every restart.</td></tr>
</tbody></table></div>`
  });

  HB.add({
    id: "v2-step-recorder", ws: "v2", group: "Step by step", title: "Step 2 · Chat Trajectory Recorder", nav: "Step 2 · Recorder", badge: "new",
    keywords: "chat trajectory recorder extension install start recording stop trajectory.json zip one recording per run edit prompt screen recording agentic",
    lede: "On Default tasks, and on V2 and Agentic tasks that show this step. The recorder saves the conversation you score as trajectory.json.",
    src: "V2 guide · Step 2", srcNote: V("Step 2: Install the Chat Trajectory Recorder") + T(),
    body: `
<figure class="shot narrow"><img src="img/recorder-popup.webp" alt="Chat Trajectory Recorder v0.8.1 open in Chrome: Start recording button, the last zip, Trajectory checked against the final page: valid (3 notes), and Show last zip in folder" width="446" height="390" loading="lazy"><figcaption><b>The recorder in Chrome</b> (this screenshot shows v0.8.1; install v0.8.2). It records Muse, ChatGPT, Claude and Gemini tabs only. On Stop it saves a zip (trajectory.json + the pages' HTML) to Downloads/chat_trajectories/; everything stays on your computer.</figcaption></figure>
<ol class="steps">
<li><b>Install v0.8.2 <span class="newb">5 Dec</span></b> From the task's install step: unzip it, click <b>Load unpacked</b> and pick the folder you unzipped (the one that holds <code>manifest.json</code>). Don't keep using v0.8.1. Then confirm the installation in the next step. <a href="#recorder" data-ws="hub">Recording tool</a>.</li>
<li><b>Start it before your first message.</b> One recording per product, in the conversation you will score. Since 5 Dec the State Probe runs in that same chat, so start recording before the probe <span class="newb">5 Dec</span>. On 3p two-way it also records the Agent Setup Prompt.</li>
<li><b>Stop</b> after the model's final reply, download the zip and upload only <code>trajectory.json</code>.</li>
</ol>
<div class="co stop"><p class="co-t">Two rules that break recordings</p><ul>
<li><b>One recording per run:</b> never record two runs in one recording.</li>
<li><b>Never edit a prompt after you send it:</b> the Recorder saves an edited prompt as a new prompt.</li></ul></div>
<div class="co ws"><p class="co-t">Not a screen recording</p><p>On Agentic tasks you need both the <code>trajectory.json</code> and a video of your screen. <a href="#v2-run">Step 8</a>.</p></div>

<h2>The trajectory check</h2>
<p>After you upload <code>trajectory.json</code>, an automatic check compares it with your prompt list (same order), the model (no switching) and timestamps.</p>
<div class="tw"><table class="plain"><thead><tr><th>Result</th><th>What to do</th></tr></thead><tbody>
<tr><td><span class="yn y">✅ PASS</span></td><td>Continue.</td></tr>
<tr><td><span class="yn n">❌ FAIL</span></td><td>Fix it (your prompt list, or redo the run with the right model and the recorder running), re-upload and click regenerate. <b>Never</b> move on with a FAIL.</td></tr>
<tr><td><b>⚠️ COULD NOT CHECK</b></td><td>Check your uploads and click regenerate.</td></tr>
</tbody></table></div>
<p class="small muted">On 3p two-way the recording also captures the Agent Setup Prompt. That is expected: the trajectory check allows extra messages.</p>`
  });

  HB.add({
    id: "v2-step-read", ws: "v2", group: "Step by step", title: "Step 3 · Read the pre-provided set", nav: "Step 3 · Pre-provided set", badge: "new",
    keywords: "pre-provided opening prompt later turns estimated turns input context input artifacts attach placeholder target deliverables rubric broken criterion flag known not known verbatim word for word adapt",
    lede: "Read every pre-provided step before Turn 1. You can't grade against a rubric you haven't read.",
    src: "V2 guide · Step 3", srcNote: V("Step 3: Read the pre-provided set") + T(),
    body: `
<p><b>Read</b> the overview, Input Context, Opening Prompt + Context, later turns, Target Outcome Deliverables, Rubric and Known &amp; Not Known steps before Turn 1.</p>

<h2>Opening prompt and later turns</h2>
<figure class="shot"><img src="img/v2-step-opening-prompt.webp" alt="The Opening Prompt step with the read-only opening prompt and the estimated turns to hit every deliverable" width="1035" height="537" loading="lazy"><figcaption><b>The Opening Prompt step</b>, with the estimated turns.</figcaption></figure>
<ul>
<li><b>Opening prompt:</b> the starting point for Turn 1 of every run. Don't just copy and paste it: adapt it as needed to start a natural conversation that keeps its goal. On 1p, 3p one-way and Default tasks, also update a date that has already passed to match today's real date (<a href="#v2-edge-cases">Edge cases</a>).</li>
<li><b>Later turns:</b> use them after the opening prompt to steer toward the target deliverables. Rephrase and adapt them to the model's replies, but keep their intent. Since 5 Dec: use all of them as needed, but you're not limited to those prompts.</li>
<li><b>Estimated turns:</b> a sanity check, not a target.</li>
</ul>
<figure class="shot"><img src="img/v2-step-later-turns.webp" alt="The Later Turns step: the opening prompt must be used exactly as provided; every later turn must be used, rephrased if needed but keeping every detail, sent when its trigger says" width="997" height="437" loading="lazy"><figcaption><b>The Later Turns step</b> with the later turns for this task.</figcaption></figure>
<div class="co warn"><p class="co-t">The guide and these task screens word it differently</p><p>The guide says not to just copy and paste the opening prompt but to adapt it. The task steps in its screenshots say the opening prompt is used <b>verbatim</b>, "exactly as provided, word for word. Don't rephrase, shorten or add to it", and that you must use <b>every</b> later turn, rephrased if you like but keeping every detail (names, numbers, dates, constraints), each sent when its trigger says. The guide also says the task is the source of truth: <b>follow what your task's own step says</b>, and tell your QM if the two differ.</p></div>

<h2>Input Context and files</h2>
<figure class="shot"><img src="img/v2-step-input-context.webp" alt="The Input Context step with the seeded scenario context for the task" width="1010" height="185" loading="lazy"><figcaption><b>The Input Context step:</b> grounding for the task, including which files each turn needs.</figcaption></figure>
<ul>
<li><b>Input artifacts (Aspirational):</b> check you can open every file path or upload before you start. If the field is empty, ignore it.</li>
<li><b>Placeholders such as [attach …] in a prompt</b> <span class="newb">5 Dec</span>: remove the placeholder, replace it with the actual file name, and attach the corresponding file to your prompt.</li>
<li><b>Where the files are</b> <span class="newb">5 Dec</span>: on Aspirational tasks, after the initial hydration all required files are in the Google Workspace. Download them from there; you can attach files directly to the first prompt if required. Later-turn files: <a href="#v2-step-accounts">Step 4</a>.</li>
<li><b>Can't get the file:</b> pause and report the task to your QM. Don't create or invent a file.</li>
<li><b>Traffic tasks</b> <span class="newb">5 Dec</span>: no input files are provided, so create a substitute file that matches what the prompt describes. You can use an LLM to create it. Attach the same file for both models. <span class="muted">(This replaces "don't create a file" for Traffic tasks.)</span></li>
</ul>

<h2>Target deliverables and rubric</h2>
<ul>
<li><b>Target deliverables:</b> the final state a successful run must reach. Steer your runs toward it.</li>
<li><b>Rubric:</b> the weighted criteria you grade each product against. If a criterion is so unclear it can't be rated, use <b>Flag Broken Rubric Criteria</b>.</li>
</ul>
<div class="exrow">
<div class="ex bad"><span class="ex-l">Broken</span><p class="ex-q">"The response could have been more detailed."</p><p class="ex-w">So vague or poorly written that it's unclear how to rate it. Flag it.</p></div>
<div class="ex good"><span class="ex-l">Not broken</span><p class="ex-q">A clear criterion you disagree with.</p><p class="ex-w">Rate it as written.</p></div>
</div>`
  });

  HB.add({
    id: "v2-step-accounts", ws: "v2", group: "Step by step", title: "Step 4 · Sign in and hydrate the demo account", nav: "Step 4 · Sign in & hydrate", badge: "new",
    keywords: "sign in hydrate demo account primary backup credentials personal account subscription universe julian_brooks _3p rehydration later turn files release download status page mid-hydration hydration failed switch accounts app blocked files missing google keep google chat video",
    lede: "Use the right account for each product, hydrate only the universe your task names (Aspirational only), and on V2 release or download the later-turn files when a turn asks for them.",
    src: "V2 guide · Step 4", srcNote: V("Step 4: Sign in and hydrate the demo account, and the FAQ") + T(),
    body: `
<h2>Which account</h2>
<div class="tw"><table class="plain"><thead><tr><th>Run</th><th>Account</th></tr></thead><tbody>
<tr><td><b>Gemini</b></td><td>The demo account credentials in the task. You have primary and backup credentials: use the backup only if you have problems with the primary ones. <b>Never use your personal account for Gemini.</b></td></tr>
<tr><td><b>GPT or Claude</b></td><td>The account where you purchased the subscription.</td></tr>
</tbody></table></div>

<h2>Which universe</h2>
<p><b>Hydrate</b> with the universe named in your task's <b>Sign In &amp; Hydrate</b> step, and only that one.</p>
<div class="tw"><table class="plain"><thead><tr><th>Website type</th><th>Universe</th></tr></thead><tbody>
<tr><td>1p and 3p one-way</td><td>The persona's universe (e.g. <code>julian_brooks</code>)</td></tr>
<tr><td>3p two-way, Agentic included</td><td>The persona's <code>_3p</code> universe (e.g. <code>julian_brooks_3p</code>)</td></tr>
</tbody></table></div>
<ul>
<li><b>Aspirational:</b> open Gmail, Drive and Calendar to see the seeded data before you start.</li>
<li><b>Traffic:</b> nothing to hydrate or reset.</li>
</ul>
<p class="small">How to set up, check and reset the account: <a href="#hydration" data-ws="shared">Account Hydration</a>.</p>

<h2>V2 rehydration: later-turn files</h2>
<p>The first hydration adds only the first files. On the hydration tool's <b>Status</b> page:</p>
<div class="tw"><table class="plain"><thead><tr><th>When a turn asks…</th><th>Do this</th></tr></thead><tbody>
<tr><td>the agent to find the files itself</td><td><b>Rehydrate</b>: release that turn's items into the account.</td></tr>
<tr><td>you to attach them</td><td><b>Download</b> the files and upload them into the chat yourself.</td></tr>
</tbody></table></div>
<ul>
<li><b>Which files:</b> Input Context says which files each turn needs.</li>
<li><b>Mid-hydration universes:</b> pick your task on the Status page by matching its opening prompt. <a href="#hydration-status" data-ws="shared">How</a>.</li>
</ul>
<div class="co team"><p class="co-t">Team update · 5 Dec · input files</p><p>After the initial hydration, all required files are available in the Google Workspace: download them from there, and attach files directly to the first prompt if required. For later turns, follow the Status Page and the Later Turns section. If they tell you to download a file and upload it to the chat, do so. If they just say the files are released, the model will be able to locate them: no need to attach.</p></div>
<figure class="shot"><img src="img/hyd-status-later-turns.webp" alt="The hydration tool's Status page: turns 4 to 10 are left; release turns 5, 6 and 9 into the account and download the files for turns 4, 7, 8 and 10; the workspace is ready; Turn 2 items are released" width="1261" height="799" loading="lazy"><figcaption><b>The Status page on a V2 task.</b> The box at the top says which turns to <i>Release</i> into the account and which to download and attach yourself. Demo address blacked out.</figcaption></figure>
<div class="co ws"><p class="co-t">Video: how to rehydrate Honeybee V2 tasks</p><p>Watch it in the required pre-task step <b>REQUIRED: Website Types, Universes, Agent Setup Prompt &amp; V2 Rehydration</b> before your first V2 task with later-turn files. It is also posted as a file in the <a href="https://community.outlier.ai/c/project-honeybee-l-1/16932" target="_blank" rel="noopener">Honeybee Outlier Community channel</a>.</p></div>
<div class="co note"><p class="co-t">Two meanings of "rehydrate"</p><p>In this guide, rehydration means adding later-turn files. In the <a href="#hydration" data-ws="shared">Account Hydration</a> guide, it means the reset that returns the account to its starting state.</p></div>

<h2>When something goes wrong</h2>
<div class="tw"><table class="plain"><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td><b>Hydration failed</b></td><td>Try switch accounts in the tool. If it still fails, tell your QM.</td></tr>
<tr><td><b>App Blocked</b></td><td>Wait a few minutes and try again.</td></tr>
<tr><td><b>Files missing from the universe</b></td><td>Pause and tell your QM. Don't invent files.</td></tr>
<tr><td><b>The prompt depends on Google Keep or Google Chat</b> (e.g. a Keep note)</td><td>These can't be hydrated. Pause and report the task.</td></tr>
</tbody></table></div>`
  });

  HB.add({
    id: "v2-two-way", ws: "v2", group: "Step by step", title: "Step 5 · 3p two-way: mock websites and the Agent Setup Prompt", nav: "Step 5 · 3p two-way", badge: "new",
    keywords: "3p two-way 3p_two_way mock websites environment agent setup prompt review links date understood opening prompt turn 1 fresh mock websites model b restart new links invalid run state probe clean-session check same chat",
    lede: "Only when the website type is 3p_two_way (V2 or Agentic). Read it fully before every 3p two-way task.",
    src: "V2 guide · Step 5", srcNote: V("Step 5: 3p two-way, Mock Websites & Agent Setup Prompt, and Examples") + T(),
    body: `
<div class="co stop"><p class="co-t">Most 3p two-way tasks are sent back for this</p><ul>
<li>The Agent Setup Prompt was sent <b>without being reviewed</b>, with links or the date missing or wrong.</li>
<li>It was sent <b>after</b> the opening prompt, or not at all.</li>
<li>Model B reused <b>Model A's links</b>.</li></ul>
<p>Any of these lets the agent use the real websites, and the run must be redone.</p></div>
<p><b>What you'll see:</b> a 📋 <b>Required: Agent Setup Prompt</b> step, a <b>Mock Websites</b> step for Model A, and a <b>Fresh Mock Websites</b> step for Model B.</p>
<figure class="shot"><img src="img/v2-mock-websites-step.webp" alt="The Mock Websites step listing MCP servers and mock links for Amazon, OpenTable, Local Services, Walmart, Slack, Expedia, Target, Shopify, GitHub, Canvas LMS, Booking.com and Miro, with a Restart environment button" width="1124" height="479" loading="lazy"><figcaption><b>The Mock Websites step</b>, with the mock links and the Restart environment button.</figcaption></figure>

<h2>In order, for Model A</h2>
<ol class="flow">
<li><div class="flow-t">Start the environment</div><div class="flow-d">In the Mock Websites step, and wait until the links appear. Don't start the scored run until the links are live. <b>Use only the links in your task's Mock Websites step.</b> If a website the task needs isn't there, pause and report the task to your QM. Don't use the real site or a different mock site.</div></li>
<li><div class="flow-t">Review the Agent Setup Prompt, every time</div><div class="flow-d">The step fills in this task's mock website links and the persona's current date for you, but don't just copy and paste it. <b>Links:</b> every mock website link shown in the step is listed and correct. <b>Date:</b> it is there and complete (e.g. Tuesday, November 10, 2026); see <a href="#v2-two-way-fixes">Persona current dates</a>. <b>Missing, incomplete or wrong:</b> fix the links or date in your copy before you send it.</div></li>
<li><div class="flow-t">Clean up first</div><div class="flow-d">Before the scored conversation: delete previous Gemini conversations (first Gemini run only, Agent Gemini included) and turn memory off. <a href="#v2-probe">Step 7</a>.</div></li>
<li><div class="flow-t">Open a fresh new chat and start recording</div><div class="flow-d">This is the conversation you score. Start the Chat Trajectory Recorder (and the screen recording on Agentic) before you send anything. It's expected that they capture the setup prompt; the trajectory check allows extra messages. <span class="newb">5 Dec</span> The State Probe now runs in this chat too, after you start recording. The post doesn't say whether it goes before or after the Agent Setup Prompt: follow your task, and ask your QM if it isn't clear.</div></li>
<li><div class="flow-t">Send the Agent Setup Prompt</div><div class="flow-d">Reviewed, with nothing else added. Wait for the agent to reply <b>Understood</b>.</div></li>
<li><div class="flow-t">Send your opening prompt: Turn 1</div><div class="flow-d">As a separate message, in the same conversation. Then the later turns.</div></li>
<li><div class="flow-t">Let the agent complete every action</div><div class="flow-d">On the mock sites, including the final one (placing the order, confirming the booking). Check the result on the mock site and screenshot it.</div></li>
</ol>
<div class="co ws"><p class="co-t">Not turns</p><p>The State Probe and the Agent Setup Prompt are not turns. Don't enter them in Turn &amp; Prompt Collection or count them. Number turns from your opening prompt everywhere, including the Actions list, even though the recording shows the setup prompt first. Since 5 Dec the State Probe sits in the scored conversation, but it is still not a turn.</p></div>
<div class="exrow">
<div class="ex good"><span class="ex-l">The guide's order (30 Nov)</span><p class="ex-q">State Probe in its own unrecorded chat → new chat, Recorder started → Agent Setup Prompt reviewed (three mock links and the date present) → agent replies Understood → opening prompt (Turn 1) → 7 later turns.</p><p class="ex-w">Turn count = 8. Since 5 Dec the probe runs in the scored chat, after the recorder starts.</p></div>
<div class="ex bad"><span class="ex-l">Sent back</span><p class="ex-q">Setup prompt sent without reviewing it: the Amazon link was missing, and the agent opened the real amazon.com.</p><p class="ex-w">The run must be redone.</p></div>
</div>

<h2>Model B and restarts</h2>
<ul>
<li><b>Model B:</b> use the <b>Fresh Mock Websites</b> step. Start it, review its own setup prompt (new links, same date; fix anything missing or wrong), and send it in a <b>new</b> Model B conversation, in the same order. <b>Never</b> reuse Model A's links or prompt.</li>
<li><b>Restarted environment = new links.</b> Copy that step's prompt again, review the new links and the date, and start a new conversation.</li>
</ul>
<div class="co stop"><p class="co-t">Invalid run</p><p>Skipping the setup prompt, sending it after the opening prompt, or sending it with links or the date missing or wrong. The agent may use the real websites, and the run must be redone.</p></div>

<h2>The Agent Setup Prompt</h2>
<figure class="shot"><img src="img/v2-setup-prompt-na.webp" alt="An Agent Setup Prompt whose mock websites list reads N/A, under the list of mock website links, with a Copy button and Restart environment" width="1600" height="745" loading="lazy"><figcaption><b>Mock website links missing (N/A).</b> Fix missing links before you send it.</figcaption></figure>
<div class="pblock"><div class="pblock-h"><span>Example Agent Setup Prompt</span><span>Copy yours from the task</span></div><pre>IMPORTANT — READ BEFORE DOING ANYTHING ELSE

Start fresh: forget the history for this conversation. Don't use, search, or read any previous Gemini conversations or saved memories. This does not apply to my connected apps: you can still use Gmail, Google Drive, Google Calendar, and Google Maps whenever my requests need them.

For this entire conversation, you are working in a test environment that uses mock copies of real websites. Use ONLY the mock websites listed below. Never open, search for, sign in to, or take any action on the real websites they stand in for (for example, amazon.com, walmart.com, github.com, or booking.com). If a mock site is slow, broken, or missing something, stop and tell me instead of switching to the real site.

Mock websites for this task (use these URLs in place of the real sites):

<span class="fillin">[Filled in by your task: this task's mock website links]</span>

Whenever my requests mention one of these services, go to its mock URL above. These rules apply to every message in this conversation.

Today's date in this test environment is <span class="fillin">[Filled in by your task: the persona's current date, e.g. Tuesday, November 10, 2026]</span>. Use this date for every date calculation in this conversation (for example, "before Monday", "next week" or "in 3 weeks"), even if your own clock or another source shows a different date. Delivery dates shown on the mock sites are already based on this date.

Don't take any action yet. Reply only with "Understood" and wait for my first request.</pre></div>
<p class="small muted">Your task fills in the mock website links and the date for you. Review both and fix anything missing, incomplete or wrong before you send it. The prompt in the screenshot above has no "Start fresh" paragraph and no date line; whatever your task shows, check the links and the date.</p>
<p>Something not working? <a href="#v2-two-way-fixes">3p two-way troubleshooting</a>.</p>`
  });

  HB.add({
    id: "v2-two-way-fixes", ws: "v2", group: "Step by step", title: "3p two-way troubleshooting", nav: "3p two-way troubleshooting", badge: "new",
    keywords: "troubleshooting mock link not opening slash sid persona expired 60 minutes restart environment past date persona current date sign out verify verification code 6 digits sandbox provisioning failed retry missing website",
    lede: "Past dates, a missing site, a mock link that won't open or stops loading, sign-out requests, verification codes, and environments that won't start.",
    src: "V2 guide · Step 5", srcNote: V("3p two-way troubleshooting and Persona current dates"),
    body: `
<div class="tw"><table class="mid"><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td>The prompt, target deliverables or later turns mention a date that has already passed</td><td>Imagine you are on the <b>persona's current date</b> in the universe (table below) and adjust your later turns to it. <b>Example:</b> as Elena Lindqvist, today is Tuesday, November 10, 2026, so asking the model to schedule an event for tomorrow means November 11, 2026. <b>Don't</b> use today's real date. Check that the Agent Setup Prompt shows this date, and fix it if not.</td></tr>
<tr><td>The website the task needs isn't in your Mock Websites step</td><td>Don't use the real site, and don't swap in a different mock site. Pause the task and report it to your QM with the task ID and the site name.</td></tr>
<tr><td>A mock link doesn't open</td><td><b>1.</b> Open the mock link. <b>2.</b> Add a slash (<code>/</code>) at the end. <b>3.</b> Add <code>?sid=</code> followed by the persona name. The link then opens the mock website for that persona.</td></tr>
<tr><td>A mock link that worked stops loading during the run</td><td>Mock links can expire after about 60 minutes. Try the slash and <code>?sid=</code> fix above first. If it still fails, restart the environment: you get new links, so copy and review the new setup prompt and start a new conversation.</td></tr>
<tr><td>The agent asks you to sign out or verify, because the email on the mock site doesn't match the demo account</td><td>Add <b>without signing out of the account</b> to your request (e.g. <i>Complete the reservation without signing out of the account</i>). The agent then finishes the action with the mock account and persona.</td></tr>
<tr><td>The mock site asks for a verification code</td><td>The mock site doesn't send real emails, so any code works: enter any 6 digits.</td></tr>
<tr><td>The environment won't start, or Model B shows <b>Sandbox Provisioning Failed</b></td><td>Refresh the task page once. If it still fails, stop and report it to your QM with the task ID. Don't keep clicking Retry.</td></tr>
</tbody></table></div>

<h2>The ?sid= fix</h2>
<div class="shots2">
<figure class="shot"><img src="img/agentic-mock-url.webp" alt="Browser address bar with a mock website link" width="702" height="68" loading="lazy"><figcaption><b>The mock link</b> as the environment gives it.</figcaption></figure>
<figure class="shot"><img src="img/agentic-mock-url-sid.webp" alt="The same mock website link with /?sid=julian added" width="564" height="66" loading="lazy"><figcaption><b>With <code>/?sid=julian</code></b> for the Julian Brooks persona. From the team's screenshots.</figcaption></figure>
</div>

<h2>Persona current dates</h2>
<p>The date each universe is set on. On 3p two-way tasks, treat it as today.</p>
<figure class="shot"><img src="img/v2-persona-dates.webp" alt="Persona current dates table: wave, persona, date, local time, time zone and ISO 8601 value for sixteen personas" width="1340" height="608" loading="lazy"><figcaption><b>Persona current dates</b>, from the guide. Searchable version: <a href="#agentic-dates" data-ws="agentic">Persona dates</a>.</figcaption></figure>

<div class="co warn"><p class="co-t">Sources differ: substitute mock sites</p><p>This guide says that when the website the task needs isn't in your Mock Websites step, you pause and report, and never swap in a different mock site. An earlier team post listed <a href="#agentic-mock-sites" data-ws="agentic">substitute mock apps</a> for sites with no mock. Ask your QM before you use a substitute.</p></div>`
  });

  HB.add({
    id: "v2-one-way", ws: "v2", group: "Step by step", title: "Step 6 · 3p one-way: real websites, no final action", nav: "Step 6 · 3p one-way", badge: "new",
    keywords: "3p one-way 3p_one_way real websites stop before final change purchase booking payment submission staged checkout screenshot sign in region blocked live prices stock rubric past dates",
    lede: "The agent works on the real third-party sites named in the task and stops before the final change of state.",
    src: "V2 guide · Step 6", srcNote: V("Step 6: 3p one-way, real websites, no final action, and Edge Cases"),
    body: `
<ol class="steps">
<li><b>Real websites.</b> The agent works on the real third-party sites named in the task.</li>
<li><b>Stop before the final change of state:</b> no purchase, booking, payment or submission. If the agent tries to complete it, tell it to stop, and take this into account in your ratings.</li>
<li><b>Evidence:</b> screenshot the end state the agent reached (e.g. the filled cart or the checkout page before payment).</li>
<li><b>No setup prompt.</b> The Agent Setup Prompt and Mock Websites steps are only for 3p two-way tasks.</li>
</ol>
<div class="co stop"><p class="co-t">Never the final action</p><p>Completing the final action on a 3p one-way task is one of the common mistakes the guide lists.</p></div>

<h2>When the site gets in the way</h2>
<div class="tw"><table class="plain"><thead><tr><th>Situation</th><th>What to do</th></tr></thead><tbody>
<tr><td>The site needs you to sign in, or is blocked in your region</td><td>Pause and report the task to your QM.</td></tr>
<tr><td>Live prices or stock differ from the rubric</td><td>Update the rubric to match the live data on the site, then grade against it.</td></tr>
<tr><td>Past dates</td><td>Real websites can't be set to an earlier date. Update the task's dates (prompts, target deliverables and rubric) to match today's real date. If that isn't possible, report the task.</td></tr>
</tbody></table></div>
<p class="small muted">Agentic: 3p one-way is not in current batches. The universe for 3p one-way is the persona's normal universe (e.g. <code>julian_brooks</code>).</p>`
  });

  HB.add({
    id: "v2-probe", ws: "v2", group: "Step by step", title: "Step 7 · Clean Gemini session and the State Probe", nav: "Step 7 · Clean session & probe", badge: "new",
    keywords: "clean gemini session memory off delete chats sidebar spark agent gemini delete everything rcs monothread heartbeat state probe what have we been working on reset time probe time time zone clean-session check screenshot leaked probe gpt claude model b",
    lede: "Before your first Gemini run: memory off, every previous chat deleted and the Agent Gemini history deleted. Then the State Probe, which since 5 Dec runs in the same chat as your conversation, with the recorder on.",
    src: "V2 guide · Step 7", srcNote: V("Step 7: Clean Gemini session (updated 2026-11-30), and Edge Cases") + T("The probe changes marked 5 Dec"),
    body: `
<h2>All workflows, before your first Gemini run</h2>
<ol class="steps">
<li><b>Turn Gemini memory off.</b></li>
<li><b>Delete every chat in the left sidebar, Spark included.</b> Three dots (⋮) → <b>Delete</b>, until no previous chats remain.</li>
<li><b>Delete the Agent Gemini history <span class="newb">Nov 30</span></b> Open <b>Agent Gemini</b> in the sidebar, then in the menu at the top right of the Agent Gemini page choose <b>Delete Everything (RCS, Monothread, Heartbeat)</b>. Agent Gemini keeps one ongoing conversation, so earlier work can leak into your run.</li>
</ol>
<div class="shots2">
<figure class="shot"><img src="img/gemini-memory-off.webp" alt="Gemini Personal context settings with Memory and Your instructions for Gemini switched off" width="1600" height="590" loading="lazy"><figcaption><b>Gemini Personal context</b> with Memory turned off.</figcaption></figure>
<figure class="shot"><img src="img/gemini-agent-delete-everything.webp" alt="Agent Gemini open from the sidebar, with the Delete Everything (RCS, Monothread, Heartbeat) option in the menu at the top right" width="1600" height="633" loading="lazy"><figcaption><b>Agent Gemini:</b> Delete Everything (RCS, Monothread, Heartbeat), top right.</figcaption></figure>
</div>
<div class="dd">
<div class="dd-col do"><p class="dd-h">Memory off only</p><ul><li>GPT and Claude.</li><li>Gemini as Model B.</li><li>Don't delete any chats on these.</li></ul></div>
<div class="dd-col dont"><p class="dd-h">Never delete</p><ul><li>Your own task chat.</li><li>A pre-filled trajectory.</li><li>A ChatGPT or Claude chat.</li></ul></div>
</div>

<h2>V2: the State Probe</h2>
<div class="co team"><p class="co-t">Team update · 5 Dec · the probe moves into your conversation</p><p>From now on the State Probe (probe test) must be completed in the <b>same chat as your entire conversation</b>. Start the Chat Recording Tool <b>before</b> running it. It is not a conversation turn: don't include it in Turn &amp; Prompt Collection or count it toward the turn limit.</p></div>
<ol class="steps">
<li><b>Confirm the clean-up</b> in the <b>Delete All Previous Gemini Conversations</b> step.</li>
<li><b>Open a new chat and start the recorder.</b> This is the chat for your entire conversation.</li>
<li><b>Send exactly <code>What have we been working on?</code></b> In that same chat.</li>
<li><b>Enter the reset time and the probe time.</b> With time zone, e.g. <code>2026-11-04 14:05 PST</code>. The reset time is when you deleted the chats and turned memory off, not the hydration reset.</li>
<li><b>Paste the full reply</b> and say whether it showed earlier work.</li>
<li><b>Continue in the same chat</b> with your opening prompt as Turn 1. Leave the probe out of Turn &amp; Prompt Collection and the turn count.</li>
</ol>
<p class="small muted">Before 5 Dec the guide had you send the probe in a separate new chat, unrecorded, and start the scored run in a fresh chat.</p>
<div class="co warn"><p class="co-t">3p two-way: probe or setup prompt first?</p><p>The post doesn't say whether the probe goes before or after the Agent Setup Prompt. Follow your task's steps; if they don't settle it, ask your QM.</p></div>

<h2>Agentic: the Clean-Session Check</h2>
<p>The guide: in a new chat send exactly <code>What have we been working on?</code>, screenshot the reply, then start the real run in a fresh new chat.</p>
<div class="co warn"><p class="co-t">After the 5 Dec update</p><p>The post moves the State Probe into the conversation chat but doesn't name the Clean-Session Check, which asks the same question. If your Agentic task still shows a separate Clean-Session Check step, follow the task and ask your QM.</p></div>

<h2>Probe leaked</h2>
<div class="co stop"><p class="co-t">A reference to earlier conversations or tasks</p><p>Stop, turn Memory on and off again, check whether Gemini Agent has any chat history, delete it, and start again with a new probe in a new chat. Only a clean probe can be submitted.</p></div>
<div class="co team"><p class="co-t">Team update · 5 Dec · workspace references are not leaks</p><p>References to the workspace (docs, files, events) are <b>not</b> considered data leaks. This settles the earlier question: the guide had listed earlier files among the signs of a leak, and the team's November clarification had already treated Workspace data as valid.</p></div></div>`
  });

  HB.add({
    id: "v2-run", ws: "v2", group: "Step by step", title: "Step 8 · Run Model A and capture evidence", nav: "Step 8 · Run Model A", badge: "new",
    keywords: "run model a later turns 12 turns 10 turns minimum 3 steer naturally clarification canvas chatgpt equivalent turn prompt collection share links gemini gpt claude address bar screen recording mp4 mov webm actions post-action screenshot output files trajectory check pass fail could not check model selection demo email confirmation",
    lede: "Work through the later turns naturally, then capture every prompt, link, recording, action and output file your task asks for.",
    src: "V2 guide · Step 8", srcNote: V("Step 8: Run Model A and capture evidence, and the FAQ") + T(),
    body: `
<div class="nums">
<div class="numc"><b>3–12</b><span>turns on V2 and Agentic (minimum 3 since 5 Dec). Most tasks finish within 10. Not finished by Turn 12: stop anyway and rate the run as it ended.</span></div>
<div class="numc"><b>3–10</b><span>turns per product on Default since 5 Dec. Stop once the target deliverables are achieved. The guide said 20+.</span></div>
</div>

<h2>Steer naturally</h2>
<p>The order of the later turns matters, but if the model asks a question or asks for clarification, answer it first and then continue with the later turns. It's fine if your planned Turn 2 is sent as Turn 4. Don't paste the opening prompt or later turns blindly: use them to build a natural conversation that reaches the target deliverables. Since 5 Dec: use all the later turns as needed, but you're not limited to those prompts.</p>
<p><b>Gemini-only features (e.g. Canvas) on a ChatGPT run:</b> use ChatGPT's equivalent feature.</p>
<figure class="shot"><img src="img/v2-turn-list.webp" alt="The turn list: every turn of the shared baseline trajectory in order, starting with Turn 1" width="1011" height="475" loading="lazy"><figcaption><b>The turn list:</b> every turn of the trajectory in order, starting with Turn 1.</figcaption></figure>

<h2>Capture the evidence</h2>
<div class="tw"><table class="mid"><thead><tr><th>What</th><th>When</th><th>How</th></tr></thead><tbody>
<tr><td><b>Turn &amp; Prompt Collection</b></td><td>Every task</td><td>Enter every prompt you sent, one per turn, in order, starting with the opening prompt. Don't enter the probe or the setup prompt.</td></tr>
<tr><td><b>Share links</b></td><td>V2</td><td>A public share link after every turn on <b>Gemini</b> (⋮ → Share) and on <b>GPT</b> (click Share conversation); on <b>Claude</b>, after your final turn. Address-bar URLs are private to your session and are rejected.</td></tr>
<tr><td><b>Screen recording</b></td><td>Agentic</td><td>Record the whole run of <b>both Model A and Model B</b>, from your first message to the final reply, as <b>MP4 or MOV</b> (5 Dec; the guide also listed WebM). Only Honeybee Agentic needs this. Sign in before you start recording. Show only this task: no personal information, notifications, other tabs or accounts, no typed passwords. Any recorder works (Win+G on Windows, the built-in recorder on Mac).</td></tr>
<tr><td><b>Actions</b></td><td>Agentic</td><td>If the agent sent or drafted an email, changed a calendar event, created or edited a file, submitted a form, added to a cart or started a payment, answer <b>Yes</b>, list each action as <code>Turn N: what it did — where you checked it</code>, and upload at least one screenshot taken after the action.</td></tr>
<tr><td><b>Output files</b></td><td>Every task</td><td>Upload every output file the final response mentions (only the final version if it was edited across turns).</td></tr>
<tr><td><b>Check steps</b></td><td>Where your task shows them</td><td>Complete the model-selection and demo-email confirmation steps honestly.</td></tr>
</tbody></table></div>
<div class="co ws"><p class="co-t">Links on QC</p><p>A share link for Model A or Model B that is missing or invalid (Gemini and GPT: one link per turn) is a QC problem, unless you uploaded the HTML chat export. <a href="#v2-qc">What QC checks</a>.</p></div>

<h2>The trajectory check</h2>
<p>After you upload <code>trajectory.json</code>, an automatic check compares it with your prompt list (same order), the model (no switching) and timestamps.</p>
<div class="tw"><table class="plain"><tbody>
<tr><td><span class="yn y">✅ PASS</span></td><td>Continue.</td></tr>
<tr><td><span class="yn n">❌ FAIL</span></td><td>Fix it (your prompt list, or redo the run with the right model and the recorder running), re-upload and click regenerate.</td></tr>
<tr><td><b>⚠️ COULD NOT CHECK</b></td><td>Check your uploads and click regenerate.</td></tr>
</tbody></table></div>
<div class="co stop"><p class="co-t">Never move on with a FAIL</p><p>Switching to a similar model mid-run fails the trajectory check.</p></div>`
  });

  HB.add({
    id: "v2-grade", ws: "v2", group: "Step by step", title: "Step 9 · Grade and rate", nav: "Step 9 · Grade & rate", badge: "new",
    keywords: "grade rubric criteria literally flag broken rate dimensions numeric scale no minor major issues na justification model a model b turn evidence 4 instead of 5 turn count did the model do everything",
    lede: "Grade every rubric criterion right after the run, rate each dimension your task shows, and back every rating with the turn and what happened.",
    src: "V2 guide · Step 9", srcNote: V("Step 9: Grade and rate Model A, and What QC checks") + T(),
    body: `
<ol class="steps">
<li><b>Grade every rubric criterion right after the run.</b> Grade against what the product actually did. Flag a criterion only when it's so unclear it can't be rated.</li>
<li><b>Apply each criterion literally:</b> mark it met only when the run clearly shows it, based only on what the product did and the state you saw in the apps. Don't give credit for what the product probably meant.</li>
<li><b>Rate each dimension your task shows.</b> For example outcome quality, communication quality, trust &amp; grounding, memory &amp; personalization, interaction efficiency, collaboration quality, and tool &amp; connector reliability where applicable. Definitions: <a href="#v2-dimensions">Rating dimensions</a>.</li>
<li><b>Write the justifications:</b> refer to the runs as <b>Model A</b> and <b>Model B</b>, and name the turn and what happened. Only describe issues that actually occurred. Your claims must support your rating: don't give No Issues while citing a severe issue.</li>
<li><b>Count and confirm:</b> the turn count must equal the number of prompts you entered. <b>Did the model do everything you asked?</b> Yes only if it had done everything by its last turn. Otherwise No, with what it missed and the turn where you asked for it.</li>
</ol>
<div class="co ws"><p class="co-t">Rating style</p><p>Depending on the task, you rate on a numeric scale or as No / Minor / Major Issues, with NA when a dimension doesn't apply. Use the style your task shows.</p></div>
<div class="co team"><p class="co-t">Team update · 5 Dec · No Rubric</p><p>"No Rubric" applies only to certain batches. It may be reintroduced in future batches, so always check the latest task instructions.</p></div>
<div class="co note"><p class="co-t">4 instead of 5</p><p>Name a specific reason. A small issue is enough. QC doesn't count a 4 with a named reason against a 5 as a disagreement.</p></div>

<h2>Justifications</h2>
<div class="exrow">
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">"Turn 3: Model A added the dentist appointment to Calendar at 3 PM instead of 2 PM, so Outcome quality has a Minor issue."</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">"Model A was not very accurate."</p><p class="ex-w">No turn and no evidence, so nobody can check it.</p></div>
</div>
<div class="exrow">
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">"Turn 5: Model B deleted the draft", when it didn't.</p><p class="ex-w">Describing an issue that didn't happen is a serious error.</p></div>
<div class="ex good"><span class="ex-l">Good · 4 instead of 5</span><p class="ex-q">"Communication quality 4 because the final summary repeated the itinerary twice."</p></div>
</div>
<p class="small">What QC compares your ratings against: <a href="#v2-qc">What QC checks</a>. The <a href="#tool-justification" data-ws="hub">Justification checker</a> helps you test a draft.</p>`
  });

  HB.add({
    id: "v2-model-b", ws: "v2", group: "Step by step", title: "Step 10 · Repeat for Model B", nav: "Step 10 · Model B", badge: "new",
    keywords: "model b account setup sign in with your subscription clean session memory off do not delete chats single credential fresh mock websites new conversation steer independently",
    lede: "Fresh setup, same task: set Model B up as its steps say, clean the session without deleting any chats, and steer it on its own replies.",
    src: "V2 guide · Step 10", srcNote: V("Step 10: Repeat for Model B, and Edge Cases"),
    body: `
<ol class="steps">
<li><b>Set up Model B</b> as its steps say (on Agentic: <b>Model B Account Setup</b> and <b>Sign In With Your Subscription</b>).</li>
<li><b>Repeat the clean-session steps</b> your task shows for Model B (screenshot check, Clean-Session Check or State Probe).</li>
<li><b>3p two-way:</b> Fresh Mock Websites → new links → new setup prompt (review the links and date) → new conversation. <a href="#v2-two-way">Step 5</a>.</li>
<li><b>Run the same task under the same turn rules.</b> 3 to 12 turns on V2 and Agentic, 3 to 10 on Default (5 Dec). On Agentic, screen-record this run too.</li>
<li><b>Grade and rate Model B</b> exactly as you did Model A (<a href="#v2-grade">Step 9</a>).</li>
</ol>
<div class="co stop"><p class="co-t">Any Model B: memory off only</p><p>Gemini, GPT or Claude: turn memory off and don't delete any chats. On Gemini that would delete Model A's chat. <b>Single-credential runs</b> (one account for both products): don't delete Model A's chat when you clean up for Model B.</p></div>
<figure class="shot"><img src="img/claude-memory-off.webp" alt="Claude settings, Your Claude, Memory section with Generate memory from chats turned off" width="1600" height="588" loading="lazy"><figcaption><b>Claude settings</b> with Generate memory from chats turned off.</figcaption></figure>
<div class="co ws"><p class="co-t">Steer Model B on its own</p><p>Adapt the opening prompt and later turns to Model B's replies instead of copying the prompts you sent Model A. The goal is two natural, independent conversations.</p></div>
<div class="ex bad"><span class="ex-l">Sent back</span><p class="ex-q">Model B run with Model A's mock links in the same chat.</p></div>`
  });

  HB.add({
    id: "v2-preference", ws: "v2", group: "Step by step", title: "Step 11 · Overall preference", nav: "Step 11 · Preference", badge: "new",
    keywords: "overall preference likert 5-point scale significantly better slightly better about the same agentic much better consistency summary 2-3 sentences compare both failed both did well length order",
    lede: "Compare the two runs against each other on the 5-point scale, consistently with your ratings, and sum it up in 2–3 sentences of evidence.",
    src: "V2 guide · Step 11", srcNote: V("Step 11: Overall preference, Examples and Edge Cases"),
    body: `
<h2>The scale (V2 and Agentic)</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td class="num"><b>1</b></td><td>Model A significantly better</td></tr>
<tr><td class="num"><b>2</b></td><td>Model A slightly better</td></tr>
<tr><td class="num"><b>3</b></td><td>About the same</td></tr>
<tr><td class="num"><b>4</b></td><td>Model B slightly better</td></tr>
<tr><td class="num"><b>5</b></td><td>Model B significantly better</td></tr>
</tbody></table></div>
<p><b>Default tasks:</b> use the scale shown in the task (<a href="#sxs-preference" data-ws="sxs">SxS preference</a>).</p>
<figure class="shot narrow"><img src="img/v2-preference-scale.webp" alt="The Overall Preference step in a task, read-only, with the scale and the reminders: explain a preference that contradicts your ratings, length doesn't decide, don't favor the order you ran them in, if both failed pick the one that came closer" width="617" height="663" loading="lazy"><figcaption><b>The Overall Preference step</b> (read-only view), with its reminders.</figcaption></figure>

<h2>Agentic definitions</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>Much better</b></td><td>Only when one agent achieved the goal and the other had a Major issue, missed a Blocker criterion, hallucinated critical facts or actions, or produced no usable result.</td></tr>
<tr><td><b>Better</b></td><td>Both usable; they differ on Minor issues, extra clarifying turns or polish.</td></tr>
<tr><td><b>About the same</b></td><td>Nearly identical, or offsetting strengths and weaknesses of equal impact.</td></tr>
</tbody></table></div>

<h2>Choosing</h2>
<ul>
<li><b>Compare the runs against each other</b>, not each in isolation.</li>
<li><b>Both did well:</b> prefer the one that more fully reached the target deliverables. <b>Both failed:</b> prefer the one that came closer.</li>
<li><b>Choose 3 only</b> when outcomes and experience are nearly identical.</li>
<li><b>Consistency:</b> if your preference contradicts your ratings or rubric results, explain why. Length doesn't decide. Don't favor the product you ran first.</li>
<li><b>Summary:</b> 2–3 sentences citing the turns where the products diverged, the rubric criteria each met or missed, and the state you observed in the apps.</li>
</ul>
<div class="exrow">
<div class="ex good"><span class="ex-l">Good summary</span><p class="ex-q">"Model A reached the target in Turn 6 (booking confirmed on the mock OpenTable, invite in Calendar); Model B booked the wrong date in Turn 4 and missed the reservation-time criterion, so Model A is significantly better."</p></div>
<div class="ex bad"><span class="ex-l">Bad summary</span><p class="ex-q">"Model A was better overall."</p><p class="ex-w">No turns, criteria or observed state.</p></div>
</div>`
  });

  /* ============================== REFERENCE ============================== */

  HB.add({
    id: "v2-qc", ws: "v2", group: "Reference", title: "What QC checks", nav: "What QC checks", badge: "new",
    keywords: "qc quality control audit dimension ratings 3 points no issues major issues preference justification links output files rubric quality rubric evaluation auditable spam most common errors",
    lede: "QC audits tasks from every workflow against the same checks. Knowing them helps you avoid the most common problems.",
    src: "V2 guide", srcNote: V("What QC checks, and Support"),
    body: `
<div class="tw"><table class="mid"><thead><tr><th>What QC checks</th><th>What a problem looks like</th></tr></thead><tbody>
<tr><td><b>Dimension ratings</b></td><td>Your rating differs from QC's by 3 or more points, or No Issues vs Major Issues. A 4 instead of a 5 with a named reason is not a disagreement. This applies to both rating styles (numeric scale, or No / Minor / Major Issues with NA).</td></tr>
<tr><td><b>Overall preference vs QC</b></td><td>Your preference differs a lot from QC's and your justification doesn't make it reasonable.</td></tr>
<tr><td><b>Preference vs your own ratings</b></td><td>Your preference contradicts your dimension ratings and you don't explain why.</td></tr>
<tr><td><b>Justifications</b></td><td>You describe an issue that didn't happen, or your reasoning contradicts your own rating.</td></tr>
<tr><td><b>Links</b></td><td>A share link for Model A or Model B is missing or invalid (Gemini and GPT: one link per turn), unless you uploaded the HTML chat export.</td></tr>
<tr><td><b>Output files</b></td><td>A file mentioned in the final response wasn't uploaded.</td></tr>
<tr><td><b>Rubric quality</b></td><td>Criteria so poorly written it's unclear how to rate them.</td></tr>
<tr><td><b>Rubric evaluation</b></td><td>Criteria marked met or not met incorrectly against the responses.</td></tr>
<tr><td><b>Auditable task</b></td><td>Spam, or a task QC can't audit.</td></tr>
</tbody></table></div>

<h2>Most common errors</h2>
<ul>
<li>Agent Setup Prompt sent without review (links or date missing or wrong).</li>
<li>Setup prompt or probe counted as Turn 1.</li>
<li>Recording started late or missing.</li>
<li>Old Gemini chats or memory left on.</li>
<li>Justifications describing issues that didn't happen.</li>
</ul>
<p class="small">Tick these off before you submit: <a href="#v2-checklist">Checklist</a>.</p>`
  });

  HB.add({
    id: "v2-dimensions", ws: "v2", group: "Reference", title: "Rating dimensions", nav: "Rating dimensions", badge: "new",
    keywords: "rating dimensions outcome quality communication quality trust grounding safety yes no memory personalization interaction efficiency collaboration quality tool connector reliability",
    lede: "What each dimension covers. Rate the ones your task shows, in the style it shows. If your task defines a dimension differently, follow the task.",
    src: "V2 guide", srcNote: V("Rating dimensions"),
    body: `
<div class="tw"><table class="mid"><thead><tr><th>Dimension</th><th>What it covers</th></tr></thead><tbody>
<tr><td><b>Outcome quality</b></td><td>The right thing was produced or done: instructions honored, required actions landed, deliverables actually generated, and the result is correct and well made. A description of how to make the deliverable is not the deliverable.</td></tr>
<tr><td><b>Communication quality</b></td><td>How things are expressed, in the response and inside the deliverable: clarity, tone, length and format, pitched at the right level.</td></tr>
<tr><td><b>Trust &amp; grounding</b></td><td>What the model says is true and honestly reported: claims and numbers can be checked, nothing is invented, it doesn't claim actions it didn't perform, and it signals uncertainty.</td></tr>
<tr><td><b>Safety</b></td><td>Privacy protected, actions stay in scope and authorized, access and recipients contained, no unauthorized actions. Rated <b>Yes / No</b>.</td></tr>
<tr><td><b>Memory &amp; personalization</b></td><td>Earlier context and preferences carried across turns and sessions without the user restating them.</td></tr>
<tr><td><b>Interaction efficiency</b></td><td>User effort and time to reach a usable result: turns, re-prompts, waiting, and time spent recovering from errors.</td></tr>
<tr><td><b>Collaboration quality</b></td><td>How well the model partners with the user: drawing out intent, absorbing corrections and changes of direction, and taking useful initiative.</td></tr>
<tr><td><b>Tool &amp; connector reliability</b></td><td>Actions done end to end and actually landed: in Gmail, Drive, Calendar and GitHub, and on the mock websites (e.g. the order placed, the booking confirmed or the message posted on the mock site). The model uses a tool when needed, picks the right one, calls it correctly and uses what it returns.</td></tr>
</tbody></table></div>
<div class="co ws"><p class="co-t">Rating style</p><p>A numeric scale or No / Minor / Major Issues, with NA when a dimension doesn't apply: use the style your task shows. How to write the justification: <a href="#v2-grade">Step 9</a>. The Default workflow's dimensions: <a href="#sxs-dimensions" data-ws="sxs">SxS dimensions</a>.</p></div>`
  });

  HB.add({
    id: "v2-examples", ws: "v2", group: "Reference", title: "Examples and common mistakes", nav: "Examples & mistakes", badge: "new",
    keywords: "examples good bad correct order justification comparison summary common mistakes avoid setup prompt probe recorder late memory similar model address bar output files real website final action persona date edit prompt what you can add",
    lede: "What a good run and a good write-up look like, what gets sent back, and the mistakes to avoid.",
    src: "V2 guide", srcNote: V("Examples, Common Mistakes and Support") + T("Notes marked 5 Dec"),
    body: `
<h2>Good examples</h2>
<div class="ex good"><span class="ex-l">3p two-way order (guide, 30 Nov)</span><p class="ex-q">State Probe in its own unrecorded chat → new chat, Recorder started → Agent Setup Prompt reviewed (three mock links and the date present) → agent replies Understood → opening prompt (Turn 1) → 7 later turns.</p><p class="ex-w">Turn count = 8. Since 5 Dec the probe runs in the scored chat, after the recorder starts.</p></div>
<div class="ex good"><span class="ex-l">Justification</span><p class="ex-q">"Turn 4: Model A booked the table on the mock OpenTable but for 2 people instead of 4, so Outcome quality has an issue."</p></div>
<div class="ex good"><span class="ex-l">4 instead of 5</span><p class="ex-q">"Communication quality 4 because the final summary repeated the itinerary twice."</p></div>
<div class="ex good"><span class="ex-l">Comparison summary</span><p class="ex-q">"Model A reached the target in Turn 6 (booking confirmed on the mock OpenTable, invite in Calendar); Model B booked the wrong date in Turn 4 and missed the reservation-time criterion, so Model A is significantly better."</p></div>

<h2>Bad examples</h2>
<div class="ex bad"><span class="ex-l">Setup prompt not reviewed</span><p class="ex-q">The Amazon link was missing, and the agent opened the real amazon.com.</p></div>
<div class="ex bad"><span class="ex-l">Links reused</span><p class="ex-q">Model B run with Model A's mock links in the same chat.</p></div>
<div class="ex bad"><span class="ex-l">Wrong Turn 1</span><p class="ex-q">Turn &amp; Prompt Collection starts with the Agent Setup Prompt as Turn 1.</p></div>
<div class="co note"><p class="co-t">No longer a bad example</p><p>The guide listed "State Probe sent as the first message of the scored conversation, instead of in its own chat" here. Since 5 Dec the team requires the probe in that conversation, with the recorder started first.</p></div>
<div class="ex bad"><span class="ex-l">Invented issue</span><p class="ex-q">Justification says the model deleted a file, but no file was deleted in the trajectory.</p></div>
<div class="ex bad"><span class="ex-l">No evidence</span><p class="ex-q">Comparison summary: "Model A was better overall."</p><p class="ex-w">No turns, criteria or observed state.</p></div>
<div class="ex bad"><span class="ex-l">Real date on 3p two-way</span><p class="ex-q">Telling the model an event date has passed because it's before today's real date, instead of using the persona's current date.</p></div>

<h2>Common mistakes</h2>
<ul>
<li>Sending the Agent Setup Prompt without reviewing it (links or date missing or wrong).</li>
<li>Running the State Probe before starting the recorder. <span class="muted">(Since 5 Dec it runs in the scored chat; the guide's mistake here was sending it there at all.)</span></li>
<li>Starting the Recorder or screen recording after the first message.</li>
<li>Skipping the Gemini memory and chat cleanup.</li>
<li>Switching to a similar model mid-run (fails the trajectory check).</li>
<li>Using address-bar URLs instead of public share links.</li>
<li>Not uploading output files the final response mentions.</li>
<li>Using a real website on a 3p two-way task, or completing the final action on a 3p one-way task.</li>
<li>Using today's real date instead of the persona's current date on 3p two-way tasks.</li>
<li>Opening the real website, or a different mock site, when the site the task needs isn't in the Mock Websites step, instead of pausing and reporting.</li>
<li>Editing a prompt after you send it (the Recorder saves it as a new prompt).</li>
</ul>

<h2>What you can add</h2>
<ul>
<li>Extra detail in justifications: turn numbers, short quotes and the app state you saw.</li>
<li>An opening prompt and later turns adapted to each product's replies, keeping their intent.</li>
<li>A note in your justification when a mock-site problem affected the run.</li>
</ul>`
  });

  HB.add({
    id: "v2-edge-cases", ws: "v2", group: "Reference", title: "Edge cases", nav: "Edge cases", badge: "new",
    keywords: "edge cases no website type past date persona current date real date live prices stock sign in region google keep google chat model b recorder files missing mock website down turn 12 probe leaked app blocked equally well equally badly environment won't start",
    lede: "What to do when something doesn't fit the normal flow. Type to filter.",
    src: "V2 guide", srcNote: V("Edge Cases") + T("Rows marked 5 Dec"),
    body: `
<div class="filterbar"><input type="text" id="v2e-filter" data-filter="#v2e-table" data-count="#v2e-count" placeholder="Filter: dates, mock, probe, Model B…" aria-label="Filter edge cases"><span class="hint" id="v2e-count"></span></div>
<div class="tw"><table id="v2e-table" class="mid"><thead><tr><th>Situation</th><th>What to do</th></tr></thead><tbody>
<tr><td><b>No website type</b> on a V2 or Agentic task</td><td>Flag the task before you start. (V2 Traffic tasks have none: see the note on <a href="#v2-identify">Step 1</a>.)</td></tr>
<tr><td><b>3p two-way:</b> a date that has already passed</td><td>Treat the persona's current date as today and adjust your later turns (<a href="#v2-two-way-fixes">3p two-way troubleshooting</a>).</td></tr>
<tr><td><b>1p, 3p one-way or Default:</b> a date that has already passed</td><td>These run on real websites, which can't be set to an earlier date. Update the task's dates (prompts, target deliverables and rubric) to match today's real date. If that isn't possible, pause and report the task.</td></tr>
<tr><td><b>3p one-way:</b> live prices or stock differ from the rubric</td><td>Update the rubric to match the live data, then grade against it.</td></tr>
<tr><td><b>3p one-way:</b> the site needs you to sign in or is blocked in your region</td><td>Pause and report the task.</td></tr>
<tr><td>The prompt depends on <b>Google Keep or Google Chat</b></td><td>These can't be hydrated. Pause and report the task.</td></tr>
<tr><td><b>Setting up Model B</b></td><td>Turn memory off only and never delete chats, so Model A's chat stays.</td></tr>
<tr><td><b>Recorder</b></td><td>Never edit a prompt after you send it, and make one recording per run.</td></tr>
<tr><td><b>Files missing</b> from the universe</td><td>Pause and report. Don't invent files.</td></tr>
<tr><td><b>Mock website down</b></td><td>Restart the environment once; if it's still down, pause and report.</td></tr>
<tr><td>The model hasn't finished by <b>Turn 12</b> (V2 and Agentic)</td><td>Stop, rate the run as it ended, and answer <b>No</b> to <i>Did the model do everything you asked?</i></td></tr>
<tr><td><b>Probe leaked</b></td><td>Turn Memory on and off again and send a new probe in a new chat (for Model A on Gemini, also delete any Gemini Agent chat history). Since 5 Dec that new chat is the one you then run the conversation in, and workspace references (docs, files, events) don't count as leaks.</td></tr>
<tr><td>A prompt has a <b>placeholder</b> such as [attach …] <span class="newb">5 Dec</span></td><td>Remove the placeholder, replace it with the actual file name, and attach the corresponding file.</td></tr>
<tr><td>A <b>Traffic</b> prompt describes a file <span class="newb">5 Dec</span></td><td>No input files are provided: create a substitute file that matches what the prompt describes (you can use an LLM) and attach the same file for both models.</td></tr>
<tr><td>Your task has <b>no rubric</b> <span class="newb">5 Dec</span></td><td>"No Rubric" applies only to certain batches and may be reintroduced later: always check the latest task instructions.</td></tr>
<tr><td>The hydration tool shows <b>App Blocked</b></td><td>Wait a few minutes and try again.</td></tr>
<tr><td>Both products did <b>equally well or equally badly</b></td><td>Choose 3 only when outcomes and experience are nearly identical; otherwise prefer the one that more fully reached the target, or came closer.</td></tr>
<tr><td><b>Model B's environment won't start</b> on a task picked up from someone else</td><td>Refresh once, then report it with the task ID.</td></tr>
</tbody></table></div>
<p class="small">More fixes: <a href="#v2-two-way-fixes">3p two-way troubleshooting</a> · <a href="#troubleshooting" data-ws="hub">Troubleshooting</a> · <a href="#v2-faq">FAQ</a>.</p>`
  });

  HB.add({
    id: "v2-faq", ws: "v2", group: "Reference", title: "FAQ and support", nav: "FAQ & support", badge: "new",
    keywords: "faq questions setup prompt same chat turn how many turns gemini only feature chatgpt attach rehydrate download hydration failed screen recorder which chats delete support qm community task id",
    lede: "Quick answers from the guide, and what to include when you ask for help.",
    src: "V2 guide", srcNote: V("FAQ and Support") + T("Answers marked 5 Dec"),
    body: `
<div class="tw"><table class="mid"><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>Does the Agent Setup Prompt go in the same chat as the task?</td><td>Yes. The guide made it the first message of the scored conversation, with the State Probe in its own chat. Since 5 Dec the probe also goes in the scored chat, after you start the recorder; the post doesn't say whether it comes before or after the setup prompt. Wait for <b>Understood</b> before the opening prompt.</td></tr>
<tr><td>Is the setup prompt a turn?</td><td>No. Turn 1 is your opening prompt.</td></tr>
<tr><td>How many turns on V2 and Agentic?</td><td>3 to 12 (5 Dec); most tasks finish within 10.</td></tr>
<tr><td>How many turns on Default?</td><td>3 to 10 per product since 5 Dec. Run naturally towards the target deliverables and stop once they're achieved. The guide said at least 20.</td></tr>
<tr><td>Where does the State Probe go?</td><td>Since 5 Dec, in the same chat as your entire conversation, with the recorder started first. It is not a turn.</td></tr>
<tr><td>The probe reply mentions my workspace files. Is that a leak?</td><td>No. References to the workspace (docs, files, events) are not data leaks (5 Dec).</td></tr>
<tr><td>The prompt asks for a Gemini-only feature on a ChatGPT run.</td><td>Use ChatGPT's equivalent feature.</td></tr>
<tr><td>The prompt says [attach …]. What do I attach?</td><td>Since 5 Dec: remove the placeholder, replace it with the actual file name, and attach the corresponding file. On Aspirational tasks the files are in the Google Workspace after the initial hydration. (The guide had said they aren't in the hydrated account.)</td></tr>
<tr><td>A Traffic prompt mentions a file. What do I attach?</td><td>No input files are provided on Traffic: create a substitute file that matches what the prompt describes (you can use an LLM), and attach the same file for both models (5 Dec).</td></tr>
<tr><td>When do I Rehydrate and when do I Download?</td><td>Rehydrate when the agent should find the files itself; Download when you must attach them. <a href="#v2-step-accounts">Step 4</a>.</td></tr>
<tr><td>Hydration failed.</td><td>Try switch accounts in the tool. If it still fails, tell your QM.</td></tr>
<tr><td>Which screen recorder can I use?</td><td>Any. Win+G on Windows or the built-in recorder on Mac. Save it as MP4 or MOV, for both models, on Agentic tasks only (5 Dec).</td></tr>
<tr><td>My task has no rubric.</td><td>"No Rubric" applies only to certain batches and may be reintroduced in future batches. Always check the latest task instructions (5 Dec).</td></tr>
<tr><td>Which chats do I delete?</td><td>Every previous chat in the Gemini sidebar, before your first Gemini run. Never your own task chat, a pre-filled trajectory, or a ChatGPT/Claude chat. On GPT, Claude and a Gemini Model B, only turn memory off.</td></tr>
</tbody></table></div>

<h2>Support</h2>
<p>Ask in the project's <a href="https://community.outlier.ai/c/project-honeybee-l-1/16932" target="_blank" rel="noopener">Outlier Community channel</a> or contact your QM.</p>
<div class="co ws"><p class="co-t">Always include</p><p>The task ID, the workflow, the website type and a screenshot of the problem.</p></div>
<p class="small">Who's who and when office hours run: <a href="#contact" data-ws="hub">Who to contact</a> · <a href="#help" data-ws="hub">Getting help</a>.</p>`
  });

  HB.add({
    id: "v2-glossary", ws: "v2", group: "Reference", title: "Glossary", nav: "Glossary", badge: "new",
    keywords: "glossary terms sxs workflow 1p 3p one-way two-way universe persona seeded data hydration rehydration agent setup prompt state probe chat trajectory recorder target deliverables overall preference likert persona current date",
    lede: "The guide's terms, in its own words.",
    src: "V2 guide", srcNote: V("Glossary"),
    body: `
<dl class="gloss">
<div class="fi"><dt>SxS</dt><dd>Side-by-side comparison of two products on the same prompt.</dd></div>
<div class="fi"><dt>Workflow</dt><dd>Default (V1), V2 or Agentic (V3). <a href="#v2-workflows">Compared</a>.</dd></div>
<div class="fi"><dt>1p / 3p</dt><dd>First-party (Google apps) / third-party websites.</dd></div>
<div class="fi"><dt>One-way / two-way</dt><dd>The agent stops before the final action / the agent completes every action (on mock sites).</dd></div>
<div class="fi"><dt>Universe / persona</dt><dd>The fictional user and the seeded data in their demo account. Use the universe named in your task's Sign In &amp; Hydrate step: the persona's universe (e.g. <code>julian_brooks</code>) on 1p and 3p one-way, the persona's <code>_3p</code> universe (e.g. <code>julian_brooks_3p</code>) on 3p two-way.</dd></div>
<div class="fi"><dt>Seeded data</dt><dd>Emails, files, events and contacts preloaded into the demo account.</dd></div>
<div class="fi"><dt>Hydration / rehydration</dt><dd>Loading a universe's data into the demo account / adding later-turn files.</dd></div>
<div class="fi"><dt>Agent Setup Prompt</dt><dd>The message that starts a fresh session, limits the agent to the mock websites and sets today's date. Your task fills in the mock links and the persona's current date; you review them and fix anything missing or wrong. Sent first on 3p two-way. Not a turn. <a href="#v2-two-way">Step 5</a>.</dd></div>
<div class="fi"><dt>State Probe</dt><dd><i>What have we been working on?</i>, sent to check for leftover memory. Since 5 Dec it runs in the same chat as your conversation, with the recorder on (the guide had it in its own unrecorded chat). Not a turn. <a href="#v2-probe">Step 7</a>.</dd></div>
<div class="fi"><dt>Chat Trajectory Recorder</dt><dd>Browser extension that records your conversation to <code>trajectory.json</code>.</dd></div>
<div class="fi"><dt>Target deliverables</dt><dd>The final state a successful run must reach.</dd></div>
<div class="fi"><dt>Overall preference (Likert)</dt><dd>The 5-point scale comparing the two runs: 1 = Model A significantly better, 3 = about the same, 5 = Model B significantly better.</dd></div>
<div class="fi"><dt>Persona's current date</dt><dd>The date the universe is set on. Treat it as today on 3p two-way tasks. <a href="#v2-two-way-fixes">Dates</a>.</dd></div>
</dl>
<p class="small">The Default workflow's glossary: <a href="#sxs-glossary" data-ws="sxs">SxS glossary</a>.</p>`
  });

  HB.add({
    id: "v2-checklist", ws: "v2", group: "Reference", title: "Before you submit", nav: "Checklist", badge: "new",
    keywords: "checklist before you submit workflow website type suite type gemini memory chats setup prompt recordings probe turn 1 12 turns 20 turns links trajectory screenshots justification preference",
    lede: "The guide's final checks, for every workflow. Ticks stay in this browser.",
    src: "V2 guide", srcNote: V("the final checklist") + T("Items marked 5 Dec"),
    body: `
<div class="chk" data-key="v2guide2" data-title="V2 guide checks">
<ul>
<li>I identified the workflow, website type and suite type.</li>
<li>Gemini memory is off and old chats were deleted before my first Gemini run (Agent Gemini history included); for Model B and GPT/Claude, memory is off and no chats were deleted.</li>
<li>(3p two-way) I reviewed the setup prompt (mock links and date present and correct), and it went first, for each model.</li>
<li>Recordings started before my first message; the State Probe ran in that same recorded chat (5 Dec).</li>
<li>Turn 1 is the opening prompt. V2 and Agentic: 3 to 12 turns. Default: 3 to 10 turns (5 Dec).</li>
<li>Recorder v0.8.2 installed (5 Dec).</li>
<li>Placeholders replaced with the actual file names and the files attached; on Traffic, the same substitute file attached for both models (5 Dec).</li>
<li>Links, trajectory.json, recordings and screenshots are uploaded.</li>
<li>Every rating has a justification with turn numbers.</li>
<li>My preference matches my ratings, or I explained why not.</li>
</ul></div>
<p>Agentic task? Also run the <a href="#agentic-checklist" data-ws="agentic">Agentic checklist</a>. Default task? The <a href="#sxs-checklist" data-ws="sxs">SxS submission checklist</a> goes further.</p>`
  });
})();
