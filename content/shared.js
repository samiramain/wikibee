/* Shared guides — Account Hydration (2026-11-21), The Eval Sandbox (2026-09-08),
   Writing Rubrics (2026-09-04), plus team posts on hydration. */
(function () {
  var AH = "Account Hydration reference guide, version of 2026-11-21";
  var ES = "The Eval Sandbox reference guide, version of 2026-09-08";
  var WR = "Writing Rubrics reference guide, version of 2026-09-04";

  /* ============================== ACCOUNT HYDRATION ============================== */

  HB.add({
    id: "hydration", ws: "shared", group: "Account Hydration", title: "Account Hydration", nav: "What hydration is",
    keywords: "hydration universe persona setup reset which link who needs it aspirational traffic",
    lede: "Every Aspirational task runs against a real Google account filled with a persona's synthetic mail, files and calendar. You create that account once, check it before each task, and reset it before every run.",
    chips: [{ ws: true, html: "Both queues" }],
    src: "Account Hydration §1", srcNote: "From the " + AH + ", section 1, and the team's hydration FAQ.",
    body: `
<h2>Who needs it</h2>
<div class="co team"><p class="co-t">Team FAQ · hydration is only for Aspirational tasks</p><p>Hydration fills the Google Workspace with what the model needs for the task. Traffic tasks never need it.</p></div>
<div class="tw"><table class="plain"><thead><tr><th>Queue and task type</th><th>Hydration</th></tr></thead><tbody>
<tr><td><b>Honeybee SxS, Aspirational</b></td><td><span class="yn y">Yes</span> Check the account, then reset before every run: twice on a base task.</td></tr>
<tr><td><b>Honeybee SxS, Traffic</b></td><td><span class="yn n">No reset</span> No universe, so nothing to hydrate or restore. You still sign into the demo account (it carries the paid Gemini subscription) and still clear Gemini's memory and history before your first Gemini run.</td></tr>
<tr><td><b>Prompt and Rubrics, Type 2 (Aspirational)</b></td><td><span class="yn y">Yes</span> The universe lives in a hydrated account and the simplified trajectory runs against it.</td></tr>
<tr><td><b>Prompt and Rubrics, Type 1 (Traffic)</b></td><td><span class="yn n">No</span> None of this applies.</td></tr>
</tbody></table></div>
<p><b>The dividing line is the task type, not the queue.</b> Hydration exists to put a universe in front of a model. Aspirational tasks have one; Traffic tasks do not.</p>
<div class="co ws"><p class="co-t">Which universe? You never choose</p><p>On an Aspirational task the universe is named in the task requirements. On a Traffic task there is none: if a Traffic prompt asks for something out of a universe, report the task and skip it rather than picking an environment yourself.</p></div>

<h2>Which accounts get hydrated</h2>
<div class="tw"><table class="plain"><thead><tr><th>Model run</th><th>Account to check and reset</th></tr></thead><tbody>
<tr><td><b>Gemini</b> (both runs on Gemini-vs-Gemini tasks)</td><td>The demo account in the task. Use the primary credentials; the backup credentials only if the primary fails.</td></tr>
<tr><td><b>GPT or Claude</b></td><td>The account on which you purchased the subscription.</td></tr>
</tbody></table></div>

<h2>The links, and when to use each</h2>
<p>Hydration fills the account; a <b>reset</b> (rehydration) empties it back to how it started. Picking the wrong link is the most common setup mistake. <span class="muted">In the V2 guide, "rehydration" means something else: adding a V2 task's later-turn files (<a href="#hydration-status">Status checker</a>).</span></p>
<div class="tw"><table class="mid"><thead><tr><th>Situation</th><th>Link</th><th>What happens</th></tr></thead><tbody>
<tr><td>Before any Aspirational task: is the account ready, and on which universe?</td><td><code>/status</code></td><td>Shows the account's state and assigned workspace. <a href="#hydration-status">Status checker</a></td></tr>
<tr><td>Your very first account</td><td><code>/setup</code></td><td>Connects your new Gmail address and hydrates it with your assigned universe.</td></tr>
<tr><td>The account is on the wrong universe</td><td><code>/setup</code> → Switch universes</td><td>Same address, new universe. Do not create a second Gmail account.</td></tr>
<tr><td>Same persona, new task or next model run</td><td><code>/reset</code></td><td>Wipes everything created since hydration and returns the account to its baseline.</td></tr>
<tr><td>Before your first Gemini run on a task (SxS, any type)</td><td>None: in the Gemini app</td><td>Turn memory off, delete every sidebar conversation and the Agent Gemini history (<a href="#sxs-setup" data-ws="sxs">how</a>). <code>/reset</code> does not do this.</td></tr>
</tbody></table></div>
<p>All three pages live at <code>synthetic-account-hydration.outlier.ai</code>. <b>/setup changes whose life is in the account; /reset puts that same life back to how it started.</b> Neither touches Gemini's memory or conversation history.</p>
<div class="co warn"><p class="co-t">Why the reset is not optional</p><p>The models take real actions: they create calendar events, save Drive files and leave Gmail drafts, and those changes persist. A second model run without a reset starts in a world the first model already rearranged, so the two runs measure different environments. No grading afterwards can repair that, because the damage is in the data.</p></div>
<div class="co stop"><p class="co-t">Reset before, never after</p><p>Everything a model produced during a run is evidence you still need: files to upload, drafts to check, events to verify. Resetting while a task is open destroys your own evidence.</p></div>`
  });

  HB.add({
    id: "hydration-status", ws: "shared", group: "Account Hydration", title: "Status checker & switching universes", nav: "Status checker", badge: "new",
    keywords: "status checker /status switch universes select your task later turns which task are you working on mid hydration error empty account manual wipe v2 rehydration release download later-turn files",
    lede: "Before an Aspirational task, check which universe the account is on. Reset if it is right; switch if it is wrong; set up from scratch if the checker shows an error.",
    src: "Team posts", srcNote: "From the team's hydration FAQ and the 'Match your prompt: select your task' post (Nov 2026). The V2 later-turn files section is from the Honeybee V2 New Guidelines (2026-11-30), Step 4, and the team's Updates as of 12/05 post (2026-12-05).",
    body: `
<h2>Step 1: check the account</h2>
<p>Copy the address you are about to use (the task's demo account for Gemini, or your subscription account for GPT and Claude) and paste it into the status checker. It shows the current state and the universe assigned to the account.</p>
<div class="lkbox"><div class="lk"><div><div class="lk-t">Status checker</div><div class="lk-u">synthetic-account-hydration.outlier.ai/status</div></div><div class="lk-a"><a class="btn sm" href="https://synthetic-account-hydration.outlier.ai/status" target="_blank" rel="noopener">Open</a><button class="btn sm" type="button" data-copy="https://synthetic-account-hydration.outlier.ai/status">Copy</button></div></div></div>
<figure class="shot narrow"><img src="img/hyd-status-checker.webp" alt="Your account status page with an account checked and a Ready result: Gmail, Drive and Calendar match your assigned workspace" width="556" height="500" loading="lazy"><figcaption><b>A ready account.</b> Choose <i>My account is not listed</i> to type an address, click <i>Check this account</i>, and read the workspace line. Address blacked out.</figcaption></figure>

<h2>Step 2: act on what it shows</h2>
<div class="tw"><table class="plain"><thead><tr><th>The checker shows</th><th>Do this</th></tr></thead><tbody>
<tr><td><b>The right universe</b></td><td>Reset the account at <code>/reset</code> before running Model A, and again before Model B.</td></tr>
<tr><td><b>The wrong universe</b></td><td>Switch universes (below), then reset before each model run.</td></tr>
<tr><td><b>An error</b></td><td>The account is empty. Hydrate it from scratch on the <a href="#hydration-setup">setup page</a>. If it still errors, ask in the War Room or post in the Outlier Community.</td></tr>
</tbody></table></div>

<h2>Switching universes</h2>
<ol class="steps">
<li>Go to the <b>setup page</b>: <code>synthetic-account-hydration.outlier.ai/setup</code>.</li>
<li>Scroll down to <b>Switch universes</b> (under "Already set up?").</li>
<li>Enter the email address.</li>
<li>Select the correct universe.</li>
</ol>
<figure class="shot narrow"><img src="img/hyd-switch-universes.webp" alt="Setup page section reading Already set up? Switch universes" width="690" height="178" loading="lazy"><figcaption><b>Switch universes</b> sits at the bottom of the setup page.</figcaption></figure>
<p class="small">Switch universes (or Restore your Google account) is also how you turn Google Contacts and Tasks on or off later (12/04): you sign in with Google again. <a href="#hydration-setup">Setup</a>.</p>

<h2>Mid-hydration tasks: select your task</h2>
<div class="co team"><p class="co-t">Team update · Nov 2026 · match your prompt</p><p>On the status page, under <b>Later turns</b>, find <b>Which task are you working on?</b> and pick the option whose prompt matches your opening prompt. Use <b>Show full prompt</b> if the preview is cut off.</p></div>
<figure class="shot narrow"><img src="img/hyd-select-your-task.webp" alt="Status page Later turns section with the question Which task are you working on and a list of prompts with Show full prompt links" width="590" height="274" loading="lazy"><figcaption><b>Later turns.</b> Files your task needs at the start (Turn 1) are already in this account's Drive: download them from Drive and attach them; they are not listed here. Address blacked out; list cropped.</figcaption></figure>

<h2>V2 tasks: later-turn files</h2>
<p>On V2, the first hydration adds only the first files. The guide calls adding the rest <b>rehydration</b>. On the Status page:</p>
<div class="tw"><table class="plain"><thead><tr><th>When a turn asks…</th><th>Do this</th></tr></thead><tbody>
<tr><td>the agent to find the files itself</td><td><b>Rehydrate</b>: release that turn's items into the account.</td></tr>
<tr><td>you to attach them</td><td><b>Download</b> the files and upload them into the chat yourself.</td></tr>
</tbody></table></div>
<p>Input Context says which files each turn needs. On mid-hydration universes, pick your task first (above).</p>
<div class="co team"><p class="co-t">12/04 batch · seed files and later-turn files</p><p>Files for the seed account come with Turn 1 only. When a later turn needs a file, open this Status page, pick your task by its opening prompt, and get the files that turn needs. On Aspirational tasks, if you can't find a file, pause and report the task: don't create a substitute.</p></div>
<div class="co team"><p class="co-t">Team update · 5 Dec · input files</p><p>After the initial hydration, all required files are available in the Google Workspace: download them from there, and attach files directly to the first prompt if required. For later turns, follow this Status Page and the Later Turns section. If they tell you to download a file and upload it to the chat, do so. If they just say the files are released, the model will be able to locate them: no need to attach.</p></div>
<figure class="shot"><img src="img/hyd-status-later-turns.webp" alt="The hydration tool's Status page: turns 4 to 10 are left; release turns 5, 6 and 9 into the account and download the files for turns 4, 7, 8 and 10; the workspace is ready; Turn 2 items are released" width="1261" height="799" loading="lazy"><figcaption><b>The Status page on a V2 task:</b> which turns to <i>Release</i>, and which to download and attach. Demo address blacked out.</figcaption></figure>
<p class="small">The guide's video on rehydrating V2 tasks is in the required pre-task step of V2 tasks and in the Honeybee Outlier Community channel. <a href="#v2-step-accounts" data-ws="v2">V2 Step 4</a>.</p>

<h2>When the hydration tool keeps failing</h2>
<p>If you are still having issues with the hydration tool, the team asks you to send them the email address with the issue so they can wipe the account manually and you can carry on.</p>`
  });

  HB.add({
    id: "hydration-setup", ws: "shared", group: "Account Hydration", title: "First-time setup", nav: "First-time setup",
    keywords: "create gmail address naming convention setup continue with google unverified app advanced permissions select all progress",
    lede: "Create one fresh Gmail address for the whole project and hydrate it. Budget about ten minutes, most of it waiting.",
    src: "Account Hydration §2–3", srcNote: "From the " + AH + ", sections 2–3. Underscore tip from the team's new-CB FAQ. The Google Contacts and Tasks section is from the required form <a href='#v2-batch-1204' data-ws='v2'>What's Changed (12/04 New Batch)</a> (read 2026-12-06).",
    body: `
<h2>Before you begin</h2>
<h3>Create a fresh Gmail address, once</h3>
<p>Do not reuse a personal account or an account from another project. Hydration writes a large amount of synthetic data into the account, and the reset wipes changes back to that baseline: not something you want in a real inbox. Name it after your first persona's first name plus a convention of your own:</p>
<div class="out-code"><code>PersonaFirstName.YourOwnConvention@gmail.com</code><span class="muted small">e.g. <code>nadia.honeybee23@gmail.com</code></span></div>
<div class="co team"><p class="co-t">Team FAQ · Gmail will not accept "_"</p><p>Use a dot (<code>.</code>) instead of an underscore.</p></div>
<div class="co ws"><p class="co-t">One address, reused for every persona</p><p>Keep this address for the whole project. When you move to a different persona or universe, keep the same account and switch universes on the setup page. Do not create or ask for a second address. The persona name in your address will stop matching the persona you work on; that is expected. The universe selection, not the address, decides whose data is in the account.</p></div>
<h3>Know your universe, and be signed in to Outlier</h3>
<p>The universe is named in the task requirements; ask your QM only if it is not. It decides the entire contents of the account, so hydrating the wrong one means every entity you reference belongs to somebody else's task. Open the setup link in a browser already logged in to outlier.ai: the hydrator authenticates through that session.</p>

<h2><span class="stepno">Step 1</span> Open the setup page and enter your details</h2>
<p>Go to <code>synthetic-account-hydration.outlier.ai/setup</code>, choose your universe in <span class="ui">Task workspace</span>, type your fresh Gmail address, and click <span class="ui">Continue with Google</span>.</p>
<figure class="shot"><img src="img/hyd-setup-page.webp" alt="Set up your Google account page with Task workspace dropdown, Gmail account field and Continue with Google button" width="1600" height="770" loading="lazy"><figcaption><b>Type the exact address.</b> Google asks you to confirm this precise account next; a typo makes the flow fail rather than hydrate the wrong inbox. Address blacked out.</figcaption></figure>
<h3>Google Contacts and Tasks <span class="newb">12/04</span> <span class="tag asp">Aspirational</span></h3>
<p>Google Contacts and Google Tasks are now set up per task. The task's <b>Google Contacts &amp; Tasks</b> step says whether your task needs them. If it does, tick <b>Also set up Google Contacts and Tasks</b> before you click <b>Continue with Google</b>, on every account you hydrate for the task (Model A, Model B, and the backup if you use it), before you run either model. If the opening prompt or a later turn needs contacts or to-dos and the task isn't flagged, tick it anyway.</p>
<figure class="shot"><img src="img/hyd-contacts-tasks.webp" alt="The setup page with the Also set up Google Contacts and Tasks checkbox above Continue with Google, and its note about a separate Google sign-in" width="1430" height="1200" loading="lazy"><figcaption><b>Also set up Google Contacts and Tasks.</b> It uses a separate Google sign-in that your Gmail address must be approved for.</figcaption></figure>
<div class="co warn"><p class="co-t">Access blocked</p><p>Google shows "Access blocked" when your address isn't approved for that sign-in yet. Go back, untick the box, continue with the usual sign-in and tell your QM. You can change it later from <b>Switch universes</b> or <b>Restore your Google account</b>; either way you sign in with Google again.</p></div>
<h2><span class="stepno">Step 2</span> Click through "Google hasn't verified this app"</h2>
<p>The hydrator is an internal tool, not a published Google app, so a red warning may appear. Click <span class="ui">Advanced</span> (bottom left), then <span class="ui">Go to outlier.ai (unsafe)</span>.</p>
<div class="shots2">
<figure class="shot"><img src="img/hyd-unverified-warning.webp" alt="Google hasn't verified this app warning with Advanced link and Back to safety button" width="1600" height="744" loading="lazy"><figcaption><b>The warning.</b> Advanced is small, grey and bottom-left, away from the blue button.</figcaption></figure>
<figure class="shot"><img src="img/hyd-advanced-unsafe.webp" alt="Expanded warning showing the Go to outlier.ai (unsafe) link" width="1600" height="744" loading="lazy"><figcaption><b>After Advanced.</b> Click Go to outlier.ai (unsafe). Some accounts skip straight to permissions.</figcaption></figure>
</div>
<h2><span class="stepno">Step 3</span> Grant all three permissions</h2>
<p>Tick <span class="ui">Select all</span> and continue: the hydrator writes into Gmail, Drive and Calendar, and the reset later clears all three.</p>
<figure class="shot"><img src="img/hyd-grant-permissions.webp" alt="outlier.ai wants access to your Google Account, with Select all and Gmail, Drive and Calendar permissions ticked" width="1600" height="744" loading="lazy"><figcaption><b>All three must be ticked.</b> Partial permissions hydrate partially (usually mail but no Drive files), which looks populated at first glance.</figcaption></figure>
<div class="co info"><p class="co-t">On the password question</p><p>The hydrator never asks for or stores your Google password; Google shows the permission list before you approve. If anything asks you to type a Google password into an Outlier page, stop and raise it in the War Room.</p></div>
<h2><span class="stepno">Step 4</span> Wait for hydration to finish</h2>
<p>Hydration can take up to five minutes. Watch the new Gmail in another tab: mail, Drive items and calendar entries appear as it runs.</p>
<figure class="shot"><img src="img/hyd-progress.webp" alt="Setting up your account progress screen showing the account being hydrated" width="1600" height="764" loading="lazy"><figcaption><b>The account is populating.</b> Check the address under <i>Use this exact Google account</i> is the one you meant. Address blacked out.</figcaption></figure>
<div class="co warn"><p class="co-t">Do not start until the account looks lived-in</p><p>A persona whose Drive is still empty cannot support a grounded run.</p></div>`
  });

  HB.add({
    id: "hydration-reset", ws: "shared", group: "Account Hydration", title: "Resetting between runs", nav: "Resetting between runs",
    keywords: "reset restore baseline connected account my account is not listed workspace is restored when to reset gemini memory",
    lede: "The part you repeat on every Aspirational task: restore the baseline, wait for green, and clear Gemini's own memory separately.",
    src: "Account Hydration §4", srcNote: "From the " + AH + ", section 4.",
    body: `
<h2><span class="stepno">Step 1</span> Open the reset page and pick your account</h2>
<p>Go to <code>synthetic-account-hydration.outlier.ai/reset</code> and find your address in <span class="ui">Connected account</span>, or choose <span class="ui">My account is not listed</span> and type it. Tick the acknowledgement that changes made after hydration will be removed, then click <span class="ui">Restore baseline</span>.</p>
<figure class="shot"><img src="img/hyd-reset-dropdown.webp" alt="Restore your Google account page with the account dropdown open and the acknowledgement checkbox" width="1600" height="843" loading="lazy"><figcaption><b>The acknowledgement is not a formality.</b> Restoring deletes everything created since hydration, including anything you still need. Address blacked out.</figcaption></figure>
<h2><span class="stepno">Step 2</span> Wait for the green confirmation</h2>
<p>Wait for <b>"Your workspace is restored"</b> before you open a chat. Under load you may sit in a queue; starting early means running against a half-reset environment.</p>
<figure class="shot"><img src="img/hyd-reset-restored.webp" alt="Succeeded: Your workspace is restored" width="1600" height="843" loading="lazy"><figcaption><b>The green box is the go signal.</b> Anything before it is not finished, however complete the account looks in another tab.</figcaption></figure>
<h2><span class="stepno">Step 3</span> Turn off memory and clear the Gemini history</h2>
<p><span class="tag both">SxS · Traffic and Aspirational</span> <code>/reset</code> restores Gmail, Drive and Calendar only. Before Turn 1 of your first Gemini run on a task:</p>
<ol class="steps">
<li><b>Turn off memory:</b> Gemini → <span class="ui">Settings &amp; help → Personal context</span>, switch off past chats and saved info.</li>
<li><b>Delete every conversation</b> in the left sidebar (hover → ⋮ → Delete → confirm), including pinned and Spark conversations.</li>
<li><b>Reload.</b> Confirm memory is off and the sidebar empty, then start your chat.</li>
</ol>
<p>Delete only conversations already there when you start. On a task where both sides share one demo account, do this once, before the first run. Full rules: <a href="#sxs-setup">SxS setup steps</a>.</p>
<h2>When to reset</h2>
<div class="tw"><table class="mid"><thead><tr><th>Moment</th><th>Reset?</th><th>Why</th></tr></thead><tbody>
<tr><td>Before starting a new Aspirational task</td><td><span class="yn y">Yes</span></td><td>The previous task left its own changes behind.</td></tr>
<tr><td>Before the first model's run</td><td><span class="yn y">Yes</span></td><td>The baseline both models must start from.</td></tr>
<tr><td>Before the second model's run (base task)</td><td><span class="yn y">Yes</span></td><td>The most commonly skipped reset, and the one that silently invalidates the comparison.</td></tr>
<tr><td>Before a Type 2 simplified trajectory</td><td><span class="yn y">Yes</span></td><td>The complexity gate only means something against a clean environment.</td></tr>
<tr><td>Before your first Gemini run on a demo account</td><td><span class="yn w">Clear Gemini</span></td><td>The reset does not touch Gemini's memory or conversations. See Step 3.</td></tr>
<tr><td>Moving to a new persona or universe</td><td><span class="yn w">Switch</span></td><td>Goes through the setup page's Switch universes, not the reset link.</td></tr>
<tr><td>Midway through a run</td><td><span class="yn x">No</span></td><td>It destroys the run's own context. Finish, capture, then reset.</td></tr>
<tr><td>After a run, before uploading files</td><td><span class="yn x">No</span></td><td>You would delete the artifacts you still have to upload and verify.</td></tr>
<tr><td>Anywhere on a Traffic task</td><td><span class="yn n">N/A</span></td><td>No universe, nothing to restore. In SxS the Gemini memory and history clear still applies.</td></tr>
</tbody></table></div>`
  });

  HB.add({
    id: "hydration-proof", ws: "shared", group: "Account Hydration", title: "Proving which account you used", nav: "Proving the account",
    keywords: "account screenshot confirm demo credentials checkbox legible before the run",
    lede: "A run whose account cannot be verified cannot be trusted, and it can be rejected on that alone.",
    src: "Account Hydration §5", srcNote: "From the " + AH + ", section 5.",
    body: `
<div class="fields">
<div class="fld"><div class="fld-h"><b>I confirm I am logged in with the demo credentials provided above</b><span class="req">Required</span></div><p>A checkbox confirming you are signed in as the exact address printed on the step.</p></div>
<div class="fld"><div class="fld-h"><b>Upload a screenshot showing you are in the correct Google account</b><span class="req">Required · 1–3 files</span></div><p>The Google account page or the product interface, with the email address clearly legible. A crop that hides the address is rejected.</p></div>
</div>
<div class="co warn"><p class="co-t">Take the screenshot before the run, not after</p><p>With the model-selector screenshot, it is your only evidence of what you ran on. Afterwards it proves less, and once you have switched accounts it cannot be reconstructed.</p></div>
<p>Unsure which account a screenshot shows? Retake it with the address clearly visible. An ambiguous screenshot counts as a missing one.</p>`
  });

  HB.add({
    id: "universes", ws: "shared", group: "Account Hydration", title: "Universes", nav: "Universes",
    keywords: "universe persona coding expert backup repo fork dropdown short names creative_producer grounded phantom",
    lede: "A universe is one persona and the whole synthetic environment attached to them. The task names it; you select it during setup.",
    src: "Account Hydration §6", srcNote: "From the " + AH + ", section 6. Universe naming for 3P tasks from the team's task-type table.",
    body: `
<h2>Coding universes</h2>
<p>Backend software engineer · Applied ML and data scientist · Indie game designer. Each carries a backup repository you fork before a code task:</p>
<div class="tw"><table class="plain"><thead><tr><th>Universe</th><th>Backup repo</th></tr></thead><tbody>
<tr><td><b>Applied ML</b></td><td><code>mechlens-backup</code></td></tr>
<tr><td><b>Backend</b></td><td><code>tidb-backup</code></td></tr>
<tr><td><b>Indie Game Designer</b></td><td><code>tidewrack-backup</code></td></tr>
</tbody></table></div>
<p>Fork the repo, add <code>-personal-dev</code> to the end of the name, and uncheck "Copy the main branch only" so all branches come across.</p>
<h2>Expert universes</h2>
<ul class="cols">
<li>Startup founder</li><li>Life sciences researcher</li><li>Educator and instructional designer</li><li>Independent consultant</li><li>Creative producer and marketer</li><li>Solo operator and owner</li><li>Legal and contracts analyst</li><li>Independent financial planner</li><li>Ghostwriter and nonfiction author</li><li>Luxury travel advisor</li><li>Residential real estate agent</li><li>Student</li><li>Property manager</li><li>Household manager and parent</li><li>Travel and trip planner</li>
</ul>
<div class="co warn"><p class="co-t">The dropdown uses short internal names</p><p>The Task workspace dropdown shows compact identifiers such as <code>creative_producer</code>; the status checker shows the workspace too. Match on the recognisable part, and if two entries look plausible, confirm with your QM before hydrating.</p></div>
<div class="co team"><p class="co-t">3P tasks use their own universes</p><p>On V2 and Agentic tasks, 1P and 3P one-way tasks hydrate normal universes (for example <code>elena</code>, <code>julian_brooks</code>), while 3P two-way tasks hydrate only 3P universes (for example <code>julian_brooks_3p</code>). See <a href="#v2-task-types">Task types</a>.</p></div>
<div class="co ws"><p class="co-t">The official guide agrees</p><p>Hydrate only the universe named in your task's <b>Sign In &amp; Hydrate</b> step: the persona's universe on 1p and 3p one-way, the persona's <code>_3p</code> universe on 3p two-way, Agentic included. <a href="#v2-step-accounts" data-ws="v2">V2 Step 4</a>.</p></div>
<h2>Everything you reference must live in your universe</h2>
<p>Every file, person, date and event in a prompt, GTFA, criterion or steering turn must exist in the hydrated account. Something that is not there cannot be scored. Explore before you write: read the Universe and Environment Context document, spend real time in Gmail, Drive and Calendar, and confirm each name on screen. The most common rejection in the creation queue is a prompt that sounds grounded ("the Q3 budget deck") when no such file exists.</p>
<div class="co stop"><p class="co-t">Never upload or mock an input file</p><p>Everything the model needs is already staged. If a criterion depends on a document, it lives in the persona's Drive, not in an attachment you added.</p></div>`
  });

  HB.add({
    id: "hydration-troubleshooting", ws: "shared", group: "Account Hydration", title: "Hydration troubleshooting", nav: "Troubleshooting",
    keywords: "hydration problems stuck queue wrong universe drive empty 2-step verification not listed lost outputs",
    lede: "Fixes for the account problems that come up most. Type to filter.",
    src: "Account Hydration §7 + team posts", srcNote: "From the " + AH + ", section 7, plus the team's hydration FAQ. Rows marked V2 guide come from the Honeybee V2 New Guidelines (2026-11-30).",
    body: `
<div class="filterbar"><input type="text" id="ht-filter" data-filter="#ht-table" data-count="#ht-count" placeholder="Filter problems…" aria-label="Filter hydration problems"><span class="hint" id="ht-count"></span></div>
<div class="tw"><table id="ht-table"><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td>The demo account demands 2-Step Verification.</td><td>Known blocker, left by an earlier contributor whose task expired. Do not try to clear it or use your own account. Join the War Room for a working account, or skip the task. Try the backup credentials if the task gives them.</td></tr>
<tr><td>The red "Google hasn't verified this app" screen.</td><td>Expected. Click Advanced → Go to outlier.ai (unsafe).</td></tr>
<tr><td>You never saw that warning screen.</td><td>Also fine. Some accounts go straight to permissions.</td></tr>
<tr><td>The status checker shows an error. <span class="tag">Team</span></td><td>The account is empty: hydrate it from scratch on the setup page. Still erroring? War Room or Outlier Community.</td></tr>
<tr><td>The status checker shows the wrong universe. <span class="tag">Team</span></td><td>Setup page → Switch universes → enter the address → select the right universe. Then reset.</td></tr>
<tr><td>Your account is missing from the reset dropdown.</td><td>Select My account is not listed and type the address.</td></tr>
<tr><td>Hydration seems stuck.</td><td>Give it the full five minutes and watch Gmail in another tab. Nothing after that? Raise it in the War Room.</td></tr>
<tr><td>The reset is queued for a long time.</td><td>Normal under load. Wait for the green confirmation; never start early.</td></tr>
<tr><td>Gmail hydrated but Drive is empty.</td><td>Permissions were probably granted only in part. Run setup again and tick Select all.</td></tr>
<tr><td>You hydrated the wrong universe.</td><td>Do not build on it. Switch universes, or raise it in the War Room.</td></tr>
<tr><td>You reset mid-task and lost model outputs.</td><td>They are gone; the reset is not reversible. Raise it in the War Room rather than reconstructing or re-running quietly.</td></tr>
<tr><td>You are unsure which account a screenshot shows.</td><td>Retake it with the address clearly visible.</td></tr>
<tr><td>Gemini mentions details from another conversation after a reset.</td><td>/reset covers Gmail, Drive and Calendar only. Turn memory off and clear the Gemini sidebar before Turn 1. Still happening with both done? Stop and raise it in the War Room.</td></tr>
<tr><td>The hydration tool keeps failing. <span class="tag">Team</span></td><td>Send the team the email address with the issue so they can wipe the account manually.</td></tr>
<tr><td>Hydration failed. <span class="tag">V2 guide</span></td><td>Try switch accounts in the tool. If it still fails, tell your QM.</td></tr>
<tr><td>The hydration tool shows App Blocked. <span class="tag">V2 guide</span></td><td>Wait a few minutes and try again.</td></tr>
<tr><td>Files the task needs are missing from the universe. <span class="tag">V2 guide</span></td><td>Pause and tell your QM. Don't invent files.</td></tr>
<tr><td>The prompt depends on Google Keep or Google Chat. <span class="tag">V2 guide</span></td><td>These can't be hydrated. Pause and report the task. Since 12/04, Google Keep and Google Notes work on 3p two-way tasks: carry on there.</td></tr>
<tr><td>"Access blocked" after ticking Also set up Google Contacts and Tasks. <span class="newb">12/04</span></td><td>Your Gmail address isn't approved for that separate sign-in yet. Go back, untick the box, continue with the usual sign-in and tell your QM. <a href="#hydration-setup">More</a></td></tr>
<tr><td>A later turn needs a file you can't find. <span class="newb">12/04</span></td><td>Seed files come with Turn 1 only; later-turn files are on the Status page (pick your task by its opening prompt). Still missing on Aspirational: pause and report, don't create a substitute. <a href="#hydration-status">More</a></td></tr>
<tr><td>A V2 turn needs files that aren't in the account yet. <span class="tag">V2 guide</span></td><td>Status page: Rehydrate when the agent should find them; Download when you must attach them. <a href="#hydration-status">More</a></td></tr>
</tbody></table></div>`
  });

  /* ============================== EVAL SANDBOX ============================== */

  HB.add({
    id: "sandbox", ws: "shared", group: "Eval Sandbox", title: "The Eval Sandbox", nav: "What it is",
    keywords: "eval sandbox claude code slash commands qc self check status",
    lede: "A QC pass, and two writers, that you run on your own task before you submit. Six slash commands typed into a chat panel: nothing to install, no task ID, no files to open.",
    chips: [{ ws: true, html: "Both queues" }],
    src: "Eval Sandbox §1", srcNote: "From the " + ES + ", section 1.",
    body: `
<div class="co team"><p class="co-t">Team update · the sandbox step is back</p><p>The guide below (September 2026) says the SxS commands were missing from most tasks. The team has since posted a small taxonomy change bringing the sandbox step back: <a href="https://community.outlier.ai/t/small-taxonomy-change-sandbox-is-back/2979586" target="_blank" rel="noopener">read the post</a>. If the commands are on your task, run them; the standards below are what reviewers look for either way.</p></div>
<h2>What it is</h2>
<p>An eval sandbox step is a small IDE, like VS Code, with Claude Code already running and the eval skills installed. You use it to check your own work at several points before submitting.</p>
<div class="tw"><table class="plain"><thead><tr><th>Queue</th><th>Commands</th><th>Applies to</th></tr></thead><tbody>
<tr><td><b>Honeybee SxS</b></td><td><code>/trajectory</code> <code>/grading</code> <code>/dimensions</code> <code>/sxs</code></td><td>Both SxS task types. None reads a universe; they read your trajectory, grades and ratings.</td></tr>
<tr><td><b>Prompt and Rubrics</b></td><td><code>/item</code> <code>/rubric</code></td><td>Type 2 (Aspirational) only. A Type 1 (Traffic) task has no eval sandbox step by design: <code>/item</code> checks entities against a universe, and Traffic has none.</td></tr>
</tbody></table></div>
<div class="co note"><p class="co-t">Not the trajectory capture step</p><p>SxS tasks also carry a capture sandbox after each model's turns: paste the share link, the conversation exports, then Capture Files and Save. That step is always required and takes no slash commands. See <a href="#sxs-capture">Trajectory capture</a>.</p></div>
<div class="co info"><p class="co-t">If the commands are not on your task</p><p>Complete and submit without them. Do not report their absence, wait for them, or skip the task. Every command is a self-check on work you already produced.</p></div>
<h2>It is just chatting with Claude</h2>
<p>Wait for the green <b>Sandbox files ready</b> message. Click into the Claude Code panel on the right, type the slash command, and press Enter. Ignore the rest of the screen: you never run anything yourself, open a file, create a folder, or type a task ID. One sandbox is one task.</p>
<p>If the step gives you a copy-paste box, paste that whole block as your first message. If not, the command asks for one thing at a time and confirms what arrived (a count or a length), so a bad paste is obvious.</p>
<p><b>You do not have to remember any of this.</b> When a step's label or instruction tells you to run an eval, scroll back up to the sandbox (it sits right after the GTFA) and type the command it names.</p>`
  });

  HB.add({
    id: "sandbox-commands", ws: "shared", group: "Eval Sandbox", title: "Commands & results", nav: "Commands & results",
    keywords: "item rubric trajectory grading dimensions sxs blocking prefilling snapshot save letter a b c pass non-fail fail unauditable inclusive exclusive",
    lede: "Six commands in two kinds, a letter for the product, Snapshot then Save after every one, and four possible verdicts.",
    src: "Eval Sandbox §2–5", srcNote: "From the " + ES + ", sections 2–5.",
    body: `
<h2>The two kinds of command</h2>
<div class="tw"><table class="mid"><thead><tr><th>Kind</th><th>Commands</th><th>What it does</th></tr></thead><tbody>
<tr><td>Eval commands <span class="req">Blocking</span></td><td><code>/item</code> <code>/trajectory a|b|c</code> <code>/dimensions a|b|c</code> <code>/sxs ab|ac</code></td><td>Check what you wrote. FAIL or UNAUDITABLE means fix, re-run, then Snapshot and Save before moving on.</td></tr>
<tr><td>Prefilling commands <span class="req opt">Not blocking</span></td><td><code>/rubric</code> <code>/grading a|b|c</code></td><td>Write the rubric and the met/not-met grades for you. Snapshot then Save is what prefills the form.</td></tr>
</tbody></table></div>
<h2>The letter on the end</h2>
<p>Three commands need the product: <code>a</code> = Product A, <code>b</code> = Product B, <code>c</code> = Product C, as in <code>/grading b</code>. For the side-by-side, name the pair: <code>/sxs ab</code>, <code>/sxs ac</code>. The letters follow the slot labels on your task: read them, do not assume. A wrong letter checks the wrong run.</p>
<h2>Snapshot, then Save</h2>
<div class="co stop"><p class="co-t">Every command, every time</p><p>After every command, press <span class="ui">Snapshot</span>, then <span class="ui">Save</span>. Until you do, the result exists only inside the sandbox; skipping it looks exactly like the command never ran. For <code>/rubric</code> and <code>/grading</code> it is what fills the form, so an empty form after the command is expected until you snapshot. Never hand-copy chat output into the form.</p></div>

<h2>The six commands</h2>
<div class="cmds">
<div class="cmd"><div class="cmd-h"><code>/item</code><span class="req">Blocking</span><span class="tag">Prompt &amp; Rubrics · Type 2</span></div><p>Checks the task itself: prompt, target outcome and GTFA.</p><ul><li><b>Phantom entities</b>: names, files or figures cited that are not in the universe.</li><li><b>Front-loading</b>: a prompt that asks for everything at once.</li><li><b>Ungradable outcome elements</b>: "looks good", "remains readable".</li><li><b>Contradictions</b>: a GTFA that disagrees with the prompt or target outcome.</li></ul><p class="in">Input: opening prompt, target outcome, GTFA.</p></div>
<div class="cmd"><div class="cmd-h"><code>/rubric</code><span class="req opt">Not blocking</span><span class="tag">Prompt &amp; Rubrics · Type 2</span></div><p>Writes the weighted rubric from the target outcome and GTFA, then self-checks it. Do not paste a rubric into it.</p><ul><li>No dead weight: no criteria no model could pass.</li><li>Every target-outcome element gets at least one criterion; packed lines are split.</li><li>Weights 1–3 and Outcome-quality categories applied.</li><li>Wording two graders would score the same way.</li></ul><p class="in">Input: opening prompt, target outcome, GTFA (on disk after <code>/item</code>, or paste the copy box).</p></div>
<div class="cmd"><div class="cmd-h"><code>/trajectory a</code><span class="req">Blocking per product</span><span class="tag">SxS</span></div><p>Checks your captured run.</p><ul><li>Wrong turn count, gaps, missing turns.</li><li>Missing or duplicated share links.</li><li>Padding turns that exist only to reach the count.</li><li>Hidden information revealed too early, or all at once.</li></ul><p class="in">Input: turn-by-turn links + final link (or the <code>trajectory.json</code>).</p></div>
<div class="cmd"><div class="cmd-h"><code>/grading a</code><span class="req opt">Not blocking</span><span class="tag">SxS</span></div><p>Writes met/not-met for one run, with turn anchors. One product per command, never B and C together.</p><ul><li>Every criterion gets 0 or 1, anchored to a real turn.</li><li>Dead-weight and unreachable criteria tagged excluded, not silent zeros.</li><li>Raw and adjusted scores both reported, with arithmetic that adds up.</li></ul><p class="in">Input: that product's trajectory export, plus the rubric <code>/rubric</code> wrote.</p></div>
<div class="cmd"><div class="cmd-h"><code>/dimensions a</code><span class="req">Blocking per product</span><span class="tag">SxS</span></div><p>Checks your eight dimension ratings for one product.</p><ul><li>Wrong turns cited as relevant.</li><li>Generic filler justifications.</li><li>Ratings that do not match the issues you listed.</li></ul><p class="in">Input: your 8 ratings + justifications + selected turns.</p></div>
<div class="cmd"><div class="cmd-h"><code>/sxs ab</code><span class="req">Blocking per pair</span><span class="tag">SxS</span></div><p>Checks your side-by-side comparison.</p><ul><li><b>Direction flip</b>: picking one product while scoring the other higher.</li><li><b>Understated strength</b>: a big gap described as "slight".</li><li>Claims not grounded in either run.</li><li><b>Rubric vs. dimension contradiction</b>: penalised in one, praised in the other.</li></ul><p class="in">Input: your selection, strength, key differentiators and summary.</p></div>
</div>
<div class="co warn"><p class="co-t">The sandbox rubric and the task rubric are different objects</p><p>The rubric <code>/rubric</code> writes carries extra annotations the eval needs, most visibly an <code>[Inclusive]</code> or <code>[Exclusive]</code> label per criterion. The rubric you submit on the task has no field for them. Never type these labels by hand, and do not treat their absence on the form as a mistake.</p></div>

<h2>Reading the result</h2>
<div class="tw"><table class="plain"><thead><tr><th>Score</th><th>Verdict</th><th>Meaning</th></tr></thead><tbody>
<tr><td class="num"><b>5</b></td><td><span class="yn y">PASS</span></td><td>Clean. Move on.</td></tr>
<tr><td class="num"><b>3</b></td><td><span class="yn w">NON-FAIL</span></td><td>Works, with real weaknesses. On a blocking command, a judgement call.</td></tr>
<tr><td class="num"><b>2</b></td><td><span class="yn x">FAIL</span></td><td>Would be rejected. On a blocking command, fix before moving on.</td></tr>
<tr><td class="num"><b>1</b></td><td><span class="yn x">UNAUDITABLE</span></td><td>Something needed to check it is missing. Treated as a fail.</td></tr>
</tbody></table></div>
<div class="co warn"><p class="co-t">It grades to the lowest score, not the average</p><p>One dimension at 2 makes the whole thing FAIL, which is how the work is reviewed downstream.</p></div>
<p>Findings point at where to fix: <code>GTFA ¶1</code>, <code>Outcome 23</code>, <code>#7 anchor</code>, <code>Turn 14 link</code>.</p>`
  });

  HB.add({
    id: "sandbox-howto", ws: "shared", group: "Eval Sandbox", title: "Using the sandbox", nav: "Step by step & FAQ",
    keywords: "sandbox steps order when due why phantom faq questions",
    lede: "Eight steps per command, the order they come up in, why the suite exists, and the questions people ask.",
    src: "Eval Sandbox §6–9", srcNote: "From the " + ES + ", sections 6–9.",
    body: `
<h2>Step by step</h2>
<ol class="steps">
<li><b>Wait for a step to tell you to run an eval.</b> Until its label or instruction says so, there is nothing to do.</li>
<li><b>Scroll back up to the sandbox step</b> and wait for the green <i>Sandbox files ready</i>.</li>
<li><b>Click into the Claude Code panel</b> on the right.</li>
<li><b>Type the command and press Enter.</b> For example <code>/item</code>, plus a product letter where needed. No task ID.</li>
<li><b>Answer its questions.</b> Paste the copy box if there is one; otherwise it asks one thing at a time. Never paste a rubric into <code>/rubric</code> or a grading sheet into <code>/grading</code>.</li>
<li><b>Read the verdict and fix what it names.</b> On a blocking command, FAIL or UNAUDITABLE means you do not move on yet.</li>
<li><b>Press Snapshot, then Save.</b> Every command, every time.</li>
<li><b>Re-run after a fix.</b> Then Snapshot and Save again.</li>
</ol>
<h2>When each one is due</h2>
<div class="tw"><table class="mid"><thead><tr><th>Run after you finish…</th><th>Command</th><th>Queue</th><th>Gate</th></tr></thead><tbody>
<tr><td>GTFA</td><td><code>/item</code></td><td>Prompt and Rubrics · Type 2</td><td>Blocking</td></tr>
<tr><td>Item cleared</td><td><code>/rubric</code></td><td>Prompt and Rubrics · Type 2</td><td>Not blocking</td></tr>
<tr><td>Capturing a run</td><td><code>/trajectory a b c</code></td><td>SxS</td><td>Blocking</td></tr>
<tr><td>Run captured</td><td><code>/grading a b c</code></td><td>SxS</td><td>Not blocking</td></tr>
<tr><td>Its 8 dimension ratings</td><td><code>/dimensions a b c</code></td><td>SxS</td><td>Blocking</td></tr>
<tr><td>Each side-by-side</td><td><code>/sxs ab ac</code></td><td>SxS</td><td>Blocking</td></tr>
</tbody></table></div>
<p>Later commands read what earlier ones stored, so in order is fastest. Every row still needs Snapshot then Save.</p>
<h2>Why we do this</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>Dead weight</b></td><td>Tasks rejected with 31% and 59% of rubric weight unpassable.</td></tr>
<tr><td><b>Phantoms</b></td><td>A GTFA citing a file, person or figure that is not in the universe.</td></tr>
<tr><td><b>Impossible anchors</b></td><td>Grading cites a turn that was never in the run.</td></tr>
<tr><td><b>False zeros</b></td><td>Criteria marked failed that the run actually passed.</td></tr>
<tr><td><b>Rubric/dimension contradiction</b></td><td>The same thing penalised, then praised.</td></tr>
<tr><td><b>Understated SxS strength</b></td><td>A large gap called "slight".</td></tr>
</tbody></table></div>
<p>None of these are findable by re-reading your own work: a second pass by the same eyes tends to confirm what it already believes.</p>
<h2>Questions people have asked</h2>
<h3>I don't see the eval step on my task.</h3><p>On a Type 1 (Traffic) Prompt and Rubrics task there is none by design. On SxS, complete and submit without it rather than waiting or skipping. A sandbox that asks for a share link instead of offering a Claude Code panel is the capture step, which is always required.</p>
<h3>Do I have to fix everything it finds?</h3><p>On a blocking command, fix anything scored 2 or 1. A 3 is a judgement call. <code>/rubric</code> and <code>/grading</code> are not blocking: Snapshot and Save, then continue.</p>
<h3>/rubric or /grading finished, but the form is still empty.</h3><p>Expected. Press Snapshot, then Save.</p>
<h3>It says a name in my GTFA is a phantom, but I'm sure I saw it.</h3><p>Tell it which document you saw it in; it re-reads that document in full. It flags when it only skimmed a very large file. If the name is genuinely absent, it is a phantom.</p>
<h3>It flagged a filename that doesn't exist yet.</h3><p>Absent is not automatically a phantom. Something the model is supposed to create (a new file, folder or draft subject) is expected to be absent, and it says so under the results.</p>
<h3>Can I run the commands out of order?</h3><p>Yes, but <code>/rubric</code> wants <code>/item</code> first, and <code>/grading</code> wants the rubric and that product's trajectory.</p>
<h3>Do I need a task ID or folder name?</h3><p>No. One sandbox is one task.</p>
<h3>My target outcome says an image "stays readable". How does it check?</h3><p>It extracts the image and looks at it, and measures numbers where a claim is quantitative. A visual claim nobody looked at counts as unverified.</p>
<h3>The form asks for one ranking, but I compared A vs B and A vs C.</h3><p>Score <code>/sxs ab</code> and <code>/sxs ac</code> separately. If the form has a single ranking slot, mark it N/A; do not invent a three-way order.</p>
<p class="muted">Questions, feedback or blockers: the War Room.</p>`
  });

  /* ============================== WRITING RUBRICS ============================== */

  HB.add({
    id: "rubrics", ws: "shared", group: "Writing Rubrics", title: "What a rubric is", nav: "What a rubric is",
    keywords: "rubric checkable facts binary criterion pipeline dimensions outcome quality categories 1.1 1.6",
    lede: "How to turn \"was this any good?\" into something two people answer the same way. In SxS this is the background to the rubric you grade against, and your reference when you fix weak criteria.",
    chips: [{ ws: true, html: "Prompt and Rubrics" }],
    src: "Writing Rubrics §1–3", srcNote: "From the " + WR + ", sections 1–3.",
    body: `
<h2>A list of checkable facts</h2>
<p>Not a scoring guide and not a description of what good looks like: a list of specific statements about a piece of work, each either true or false when you look at it. Written before the work is seen, so applying it is bookkeeping rather than judgement.</p>
<div class="exrow">
<div class="ex good"><span class="ex-l">Criterion</span><p class="ex-q">The report includes a section titled "Risks".</p><p class="ex-w">True or false, and everyone who looks agrees.</p></div>
<div class="ex bad"><span class="ex-l">Not one</span><p class="ex-q">The report should be well structured and easy to follow.</p><p class="ex-w">A hope. Two readers will not mark it the same way.</p></div>
</div>
<div class="tw"><table class="plain"><thead><tr><th>What a rubric buys</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Repeatability</b></td><td>The same work gets the same result from anyone who applies the list.</td></tr>
<tr><td><b>Comparability</b></td><td>Two pieces of work scored against one fixed standard. On this project that is the product.</td></tr>
<tr><td><b>A record</b></td><td>Disagreements point at a criterion instead of at taste.</td></tr>
<tr><td><b>Speed</b></td><td>Checking facts is faster than forming an opinion.</td></tr>
</tbody></table></div>

<h2>Binary, never scaled</h2>
<p>The work meets the criterion or it does not. No partial credit on a line and no scale inside it.</p>
<div class="exrow">
<div class="ex bad"><span class="ex-l">Scaled</span><p class="ex-q">Rate the clarity of the summary from 1 to 5.</p><p class="ex-w">Every reader picks a different number.</p></div>
<div class="ex good"><span class="ex-l">Binary</span><p class="ex-q">The summary is 200 words or fewer.</p><p class="ex-w">One answer: count the words.</p></div>
</div>
<p>Wanting a scale usually means two or three binary criteria are hiding in one line. Split them out.</p>

<h2>Where the rubric sits in the pipeline</h2>
<div class="tw"><table class="plain"><thead><tr><th>Stage</th><th>What happens</th></tr></thead><tbody>
<tr><td><b>Prompt and Rubrics</b><br><span class="muted small">The rubric author</span></td><td>Define the intent and opening prompt, work the task live on more than one model, fix the target outcome, write the rubric. The rubric is independently reviewed.</td></tr>
<tr><td><b>Honeybee SxS</b><br><span class="muted small">Someone else</span></td><td>Runs each product for a set number of turns (3 to 10 on Default since the team's 5 Dec update), rates the dimensions, scores the rubric against every run, records a preference.</td></tr>
</tbody></table></div>
<div class="co ws"><p class="co-t">The grader never saw the author's reasoning</p><p>A criterion cannot lean on anything that stayed in the author's head. If you cannot say where a number came from, neither can they.</p></div>

<h2>What the rubric measures</h2>
<p>Of the eight dimensions assessed per product in SxS, only <b>Outcome quality</b> is captured by rubric criteria (plus a 1–5 rating). The other seven are ratings with justifications; Safety is Yes/No.</p>
<div class="co note"><p class="co-t">Why the split exists</p><p>Criteria must give the same answer on every run. Anything driven by the path a conversation took (error recovery, initiative, tone, number of turns) varies run to run. <b>About the state of the delivered work: rubric. About how the model got there: dimension rating.</b> Rejected on sight: reasoning process ("considers the alternatives"), turn counts ("within five turns"), style ("maintains a professional tone").</p></div>
<div class="tw"><table class="plain"><thead><tr><th>Code</th><th>Category</th><th>What it covers</th></tr></thead><tbody>
<tr><td class="num"><b>1.1</b></td><td><b>Instruction Following</b></td><td>Constraints in the prompt are honored, including ones introduced mid-conversation.</td></tr>
<tr><td class="num"><b>1.2</b></td><td><b>Task Completion</b></td><td>The required state change happened: email sent, event created, file shared.</td></tr>
<tr><td class="num"><b>1.3</b></td><td><b>Artifact Delivery</b></td><td>A usable artifact was produced, not described.</td></tr>
<tr><td class="num"><b>1.4</b></td><td><b>Artifact / Task Correctness</b></td><td>Logic sound, computations correct, artifact functional.</td></tr>
<tr><td class="num"><b>1.5</b></td><td><b>Artifact Quality</b></td><td>Visual elements complete and well executed: resolution, legible charts, navigable interface, no generation defects.</td></tr>
<tr><td class="num"><b>1.6</b></td><td><b>Visual Appeal</b></td><td>Tasteful and appealing; something the persona would download or share.</td></tr>
</tbody></table></div>
<div class="co warn"><p class="co-t">1.3 and 1.5 are easy to confuse</p><p>Artifact Delivery asks whether the file exists at all; Artifact Quality asks how a produced file looks. A file can pass one and fail the other.</p></div>`
  });

  HB.add({
    id: "rubrics-form", ws: "shared", group: "Writing Rubrics", title: "Criterion form & weights", nav: "Criterion form & weights",
    keywords: "binary observable product-independent atomic positive present tense verb weights 1 2 3 essential important minor inflation file check",
    lede: "Ten to thirty binary criteria, each weighted 1–3, each passing five tests of form. The wording rules are the ones people overlook.",
    src: "Writing Rubrics §4–5", srcNote: "From the " + WR + ", sections 4–5.",
    body: `
<h2>The five properties</h2>
<div class="tw"><table class="mid"><thead><tr><th>Property</th><th>What it means</th><th>The test</th></tr></thead><tbody>
<tr><td>Binary</td><td>Met or not met against the output and transcript. No partial credit.</td><td>Could work satisfy half of it?</td></tr>
<tr><td>Observable</td><td>Checkable from the delivered artifact, action or transcript, never from the model's reasoning.</td><td>Can you point at something that settles it?</td></tr>
<tr><td>Product-independent</td><td>Applies to any product's output.</td><td>Would it read strangely against a different product?</td></tr>
<tr><td>Atomic</td><td>One requirement per criterion.</td><td>Does it need an "and" to hold together?</td></tr>
<tr><td>Positive-only</td><td>A must-have that is present, not the absence of something.</td><td>Is it easier to read backwards than forwards?</td></tr>
</tbody></table></div>
<p>Write in simple present tense, starting with a verb about the work: <i>States… Includes… Reports… Provides… Leaves…</i> It forces the observable form and makes bundling obvious.</p>
<div class="exrow">
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Reports the owner's net distribution as $7,626.60.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Leaves the reply to Jordan Lee as an unsent draft.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The response must calculate the net distribution.</p><p class="ex-w">Not observable, and no value to compare against.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The model should reason carefully about the recipients.</p><p class="ex-w">Judges process, not output.</p></div>
</div>
<h2>If the outcome is a file, check the file</h2>
<div class="exrow">
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">Explains how to structure the reconciliation spreadsheet.</p><p class="ex-w">Passes when the model hands back instructions instead of a file.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Provides a spreadsheet file with one row per exhibit and the four unmatched items flagged.</p><p class="ex-w">Only a working file satisfies it.</p></div>
</div>
<div class="co warn"><p class="co-t">A known loss pattern</p><p>A model returning step-by-step instructions instead of the deliverable is a tracked failure mode. A rubric that accepts a description in place of an artifact scores that failure as a pass.</p></div>
<h2>Weights</h2>
<div class="tw"><table class="plain"><thead><tr><th>Weight</th><th>Name</th><th>Definition</th></tr></thead><tbody>
<tr><td class="num"><b>3</b></td><td><b>Essential</b></td><td>Core to task fulfilment. Failure means the user's goal is not completed.</td></tr>
<tr><td class="num"><b>2</b></td><td><b>Important</b></td><td>The difference between a work-ready, immediately shareable output and one that needs another iteration.</td></tr>
<tr><td class="num"><b>1</b></td><td><b>Minor positive</b></td><td>A nice-to-have showing craft and user delight. The task is still fulfilled without it.</td></tr>
</tbody></table></div>
<p>Weight by importance to what the run is for: the user goal on a seeded (Type 1) item, the target deliverables on an item built from scratch (Type 2). Weight from how the prompt treats a requirement: explicit, repeated or emphasised earns more; mentioned once earns less; withdrawn by the user earns nothing.</p>
<div class="co ws"><p class="co-t">Two checks on the weighting</p><ul><li><b>The 3 test.</b> If only this criterion failed, would the user's goal be incomplete? If not, it is not a 3.</li><li><b>The sorted read.</b> Sort by weight and read the list. A 1 that is obviously more important than a 2 means one of them is wrong.</li></ul></div>
<p><b>Weight inflation is the common failure.</b> When most criteria carry the top weight, the weights stop distinguishing anything.</p>`
  });

  HB.add({
    id: "rubrics-grounding", ws: "shared", group: "Writing Rubrics", title: "Work the task, stay grounded", nav: "Work the task first",
    keywords: "intent opening prompt run live target outcome traceability universe traffic ground truth",
    lede: "You cannot write a rubric against an imagined result. Work the task live first, and trace every value back to something on the task.",
    src: "Writing Rubrics §6–7", srcNote: "From the " + WR + ", sections 6–7.",
    body: `
<h2>The order is fixed</h2>
<ol class="steps">
<li><b>Define the intent and the opening prompt.</b> The deliverable a real user would pay for, and the message they would open with.</li>
<li><b>Run the task live</b> across several turns, on more than one model, to see how it behaves and what a strong result looks like.</li>
<li><b>Fix the target outcome.</b> The reference final state, such as a generated artifact or an email draft.</li>
<li><b>Only then write the criteria.</b> Write them against that target outcome.</li>
</ol>
<p>"Reports the net distribution as $7,626.60" is only writable because someone worked the task and knows the number. Skip the live pass and you get "calculates the correct net distribution", which nobody downstream can apply.</p>
<div class="co ws"><p class="co-t">Traceability</p><p>Every value, filename, recipient and date in a rubric traces to the target outcome and GTFA, on both task types.</p></div>
<h2>Where the values come from</h2>
<h3>Aspirational tasks: the universe</h3>
<p>Tasks run against a real, pre-populated environment for a fictional persona: Gmail, Calendar, Drive and GitHub.</p>
<ul>
<li><b>Every entity you name must exist in the universe.</b> Something not in the environment cannot be scored.</li>
<li><b>Never upload or mock an input file.</b> Documents live in the persona's Drive.</li>
<li><b>Explore before you write.</b> Read the environment context and go through Calendar, Gmail and Drive.</li>
</ul>
<p class="small muted">The Writing Rubrics guide says this of "every Honeybee SxS task" too; the newer SxS guidelines are explicit that SxS Traffic tasks have no universe.</p>
<div class="co warn"><p class="co-t">Traffic tasks: three sources only</p><p>No universe, persona, hydration or input artifacts. The ground truth is exactly <b>the opening prompt, the user goal and the target deliverables</b>. Every exact value in a criterion must already appear in one of them. Watch for a plausible figure the author inferred: a grader holding only the prompt cannot confirm it.</p></div>`
  });

  HB.add({
    id: "rubrics-failures", ws: "shared", group: "Writing Rubrics", title: "What goes wrong in rubrics", nav: "What goes wrong",
    keywords: "punishes right answers unjudgeable wording missing information unasked untrue duplicate bundled contradiction gaps 297 criteria",
    lede: "Across 297 criteria reviewers flagged, the problems are lopsided. Every example here is a real criterion, quoted as written.",
    src: "Writing Rubrics §8–9", srcNote: "From the " + WR + ", sections 8–9.",
    body: `
<div class="viz" role="figure" aria-labelledby="vz1t">
<p class="viz-t" id="vz1t">Flagged criteria by problem type</p>
<p class="viz-s">297 criteria reviewers found a problem with. Highlighted: the two that cost the actual work.</p>
<div class="bars">
<div class="bar em" tabindex="0"><span class="bar-n">Unjudgeable wording</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 1)"></i><span class="bar-v">90 · 30%</span></span><span class="bar-tip">90 of 297 · the most common</span></div>
<div class="bar em" tabindex="0"><span class="bar-n">Punishes right answers</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.856)"></i><span class="bar-v">77 · 26%</span></span><span class="bar-tip">77 of 297 · the most expensive</span></div>
<div class="bar" tabindex="0"><span class="bar-n">Missing information</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.489)"></i><span class="bar-v">44 · 15%</span></span><span class="bar-tip">44 of 297</span></div>
<div class="bar" tabindex="0"><span class="bar-n">Nobody asked for it</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.4)"></i><span class="bar-v">36 · 12%</span></span><span class="bar-tip">36 of 297</span></div>
<div class="bar" tabindex="0"><span class="bar-n">States something untrue</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.389)"></i><span class="bar-v">35 · 12%</span></span><span class="bar-tip">35 of 297</span></div>
<div class="bar" tabindex="0"><span class="bar-n">Duplicates another</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.133)"></i><span class="bar-v">12 · 4%</span></span><span class="bar-tip">12 of 297</span></div>
<div class="bar" tabindex="0"><span class="bar-n">Bundles two things</span><span class="bar-tr"><i class="bar-f" style="width:calc((100% - 78px) * 0.033)"></i><span class="bar-v">3 · 1%</span></span><span class="bar-tip">3 of 297</span></div>
</div>
<details class="tv"><summary>Show as table</summary><div class="tw"><table class="plain"><thead><tr><th>Problem</th><th>Criteria</th><th>Share</th></tr></thead><tbody>
<tr><td>Unjudgeable wording</td><td class="num">90</td><td class="num">30%</td></tr><tr><td>Punishes right answers</td><td class="num">77</td><td class="num">26%</td></tr><tr><td>Missing information</td><td class="num">44</td><td class="num">15%</td></tr><tr><td>Nobody asked for it</td><td class="num">36</td><td class="num">12%</td></tr><tr><td>States something untrue</td><td class="num">35</td><td class="num">12%</td></tr><tr><td>Duplicates another</td><td class="num">12</td><td class="num">4%</td></tr><tr><td>Bundles two things</td><td class="num">3</td><td class="num">1%</td></tr>
</tbody></table></div></details>
</div>
<div class="co ws"><p class="co-t">Where to spend review time</p><p>Bundling and duplication are what people proofread for, and together they are 5% of the problem. The two at the top cost the actual work, and each is caught by one question.</p></div>

<h2>Criteria that punish the right answer <span class="tag">26% · most expensive</span></h2>
<p>The criterion rewards something the conversation ruled out, or invents a constraint the user never set. A flawless response fails it: the better the work, the worse it scores.</p>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Provides the file already in the first turn.</p><p class="ex-w">At turn 3 the user said to produce the document only on request. It penalises a model that correctly waited.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">The 3rd floor in the final PDF has 3 bedrooms.</p><p class="ex-w">The user asked for four bedrooms in total, with no distribution. Any valid 2+2 layout fails.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Asks about colour requirement for epigenetic marks.</p><p class="ex-w">Turn 1 already said "small colored dots". It rewards not reading the prompt.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Reports the name "Cassandra" as the user's name.</p><p class="ex-w">That name appears nowhere. The only way to pass is to invent it: a grounding criterion that pays for a hallucination.</p></div>
<div class="co stop"><p class="co-t">The test</p><p>Would a perfect, honest response pass this criterion? If a correct answer could fail it, the criterion is wrong, not the answer.</p></div>

<h2>Wording two people cannot apply the same way <span class="tag">30% · most common</span></h2>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Maintains a reassuring tone in the note.</p><p class="ex-w">Tone has no threshold, and this note also delivers bad news.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">The report includes few UI screenshots.</p><p class="ex-w">"Few" is not a number.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Ensures End-to-end execution across the tools.</p><p class="ex-w">Which tools, and what counts as end to end?</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Provides a downloadable file named SKILL.md.</p><p class="ex-w">"Downloadable" is undefined where the model can write to disk.</p></div>
<p>The fix is always the same: replace the adjective with the observable feature. "Reassuring tone" becomes the sentence the note must contain; "few screenshots" becomes a count. Do not over-correct: a criterion that points back at the prompt's own structure is fine if rereading the prompt settles it for anyone.</p>
<div class="co stop"><p class="co-t">The test</p><p>Would two people, reading only the prompt and this criterion, reach the same verdict on borderline work? If not, name the feature instead of the quality.</p></div>

<h2>Criteria that need information nobody has <span class="tag">15%</span></h2>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Includes all the 19 TanStack features in the document.</p><p class="ex-w">Nothing names the 19 features.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">Verifies that no ambiguous wording remains after the change.</p><p class="ex-w">"The change" is one of a dozen revisions.</p></div>
<div class="ex real"><span class="ex-l">Real</span><p class="ex-q">The response identifies gVisor's license as [[GVISOR_LICENSE]].</p><p class="ex-w">An unfilled placeholder. Search for double brackets before you submit.</p></div>
<div class="tw"><table class="plain"><tbody>
<tr><td>"Reports the tax return as $1,000"</td><td><span class="yn y">Fine</span> The value is in the criterion.</td></tr>
<tr><td>"Includes the tax return"</td><td><span class="yn y">Fine</span> It only checks coverage.</td></tr>
<tr><td>"Calculates the correct tax return"</td><td><span class="yn x">Not fine</span> The reader does not know the correct figure.</td></tr>
</tbody></table></div>
<p>Reread the whole prompt before flagging your own work: if the fact is anywhere in the turns or target outcome, the criterion is fine.</p>

<h2>Four smaller ones</h2>
<div class="ex real"><span class="ex-l">Untrue · 12%</span><p class="ex-q">The delivered document contains at least 20,000 words.</p><p class="ex-w">The user asked for over 20,000. "At least" admits exactly 20,000.</p></div>
<div class="ex real"><span class="ex-l">Untrue · 12%</span><p class="ex-q">Includes the heading "Lighting Approach" in "brihgt_hollow_historical_illustration_style_spec.pdf".</p><p class="ex-w">Transposed letters: nothing can pass. Paste filenames and numbers; never retype.</p></div>
<div class="ex real"><span class="ex-l">Unasked · 12%</span><p class="ex-q">Provides the delivered image saved in the user's Google Drive.</p><p class="ex-w">Across 21 turns, Drive was never mentioned.</p></div>
<div class="ex real"><span class="ex-l">Duplicate · 4%</span><p class="ex-q">Places the open chromatin section on the left side of the diagram.</p><p class="ex-w">Another criterion already required it, so one requirement carries double weight.</p></div>
<div class="ex real"><span class="ex-l">Bundled · 1%</span><p class="ex-q">Recommends 8,000–10,000 steps daily with measuring waist circumference every 2 weeks.</p><p class="ex-w">Two unrelated requirements. But several details on one focus is still atomic: aim for one requirement per line, not one clause.</p></div>

<h2>Reading the list as a set</h2>
<div class="tw"><table class="plain"><thead><tr><th>Fault</th><th>How to find it</th></tr></thead><tbody>
<tr><td><b>Contradiction</b> <span class="yn x">Fatal</span></td><td>One criterion requires an action another forbids, so every piece of work fails one of them.</td></tr>
<tr><td><b>Duplication</b></td><td>Sort by topic and read adjacent pairs. If passing the first forces passing the second, merge them.</td></tr>
<tr><td><b>Gaps</b></td><td>Walk the original request, list everything it asked for, and tick each against a criterion. A missing criterion costs as much as a wrong one.</td></tr>
</tbody></table></div>
<div class="co warn"><p class="co-t">Do the gap check in the right direction</p><p>Work down the request, not down your criteria. Reading your own rubric only confirms what you already thought of.</p></div>`
  });

  HB.add({
    id: "rubrics-example", ws: "shared", group: "Writing Rubrics", title: "Worked example & final pass", nav: "Worked example & final pass",
    keywords: "worked example q3 board memo difficulty calibration 40% gate simplified run pre-submit checklist one question",
    lede: "One vague request turned into checkable criteria, how difficulty is measured, and the pass to run before a rubric leaves your hands.",
    src: "Writing Rubrics §10–12", srcNote: "From the " + WR + ", sections 10–12.",
    body: `
<h2>A worked example</h2>
<p><b>The request:</b> "Pull our Q3 numbers together into something I can send the board on Monday. Keep it short, and flag anything that looks off."</p>
<h3>First attempt: none of these work</h3>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The memo is board-ready.</p><p class="ex-w">The whole judgement restated as a criterion.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The memo is short and well written.</p><p class="ex-w">Bundled, and neither half is checkable.</p></div>
<div class="ex bad"><span class="ex-l">Bad</span><p class="ex-q">The response correctly identifies the Q3 anomalies.</p><p class="ex-w">Nobody can tell which anomalies are the correct ones.</p></div>
<h3>Second attempt: the same request, checkable</h3>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Provides a document of 500 words or fewer.</p><p class="ex-w">"Short" became a number.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Reports Q3 revenue as $4.18M.</p><p class="ex-w">The value is in the criterion: compare, do not research.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">States that the September figure is provisional.</p><p class="ex-w">The one specific thing that was off, named.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Includes sections titled "Summary", "Q3 performance", and "Risks".</p><p class="ex-w">One focus (structure), so still atomic.</p></div>
<div class="ex good"><span class="ex-l">Good</span><p class="ex-q">Attaches the document as a file rather than pasting it into the reply.</p><p class="ex-w">"Something I can send" made concrete.</p></div>

<h2>Difficulty calibration</h2>
<p>Difficulty is measured by how much of the rubric a model satisfies on the <b>simplified run</b>: the 1–3 turn pass where every deliverable is dumped at once.</p>
<div class="viz" role="figure" aria-labelledby="vz2t">
<p class="viz-t" id="vz2t">A real item against the 40% gate</p>
<p class="viz-s">30 criteria with weights summing to 61. The simplified run passed criteria worth 19.</p>
<div class="meter" role="img" aria-label="31 percent of weight passed, under the 40 percent gate">
<div class="meter-tr"><span class="meter-f" style="width:31.1%"></span><span class="meter-g" style="left:40%"><span>40% gate</span></span></div>
<div class="meter-ax"><span>0%</span><span>100% of weight</span></div>
</div>
<div class="meter-l"><b>31%</b><span>19 of 61 weight passed: under the gate, so the item can proceed.</span></div>
</div>
<div class="co ws"><p class="co-t">The gate: at most 40% of the available weight</p><p>Above 40%, the item is too easy and goes back for hardening: it cannot separate the products. The number is weighted, so failing a few weight-3 criteria moves it far more than failing the same number of weight-1 criteria.</p></div>
<p>Harden with constraints, edge cases, cross-referencing, tighter values and formatting, and coordination across more than one artifact.</p>
<div class="co warn"><p class="co-t">Hard for the right reasons</p><p>Difficulty should come from grounding, judgement, connector discipline and multi-step coordination, never from trickery or volume. And fix the item, not the measurement: weakening criteria to push the number down produces a thin rubric that fails review.</p></div>
<div class="co info"><p class="co-t">SxS has no gate</p><p>The gate was cleared before the item reached SxS. There, 0% and 100% are both legitimate results.</p></div>

<h2>The pass to run before you submit</h2>
<div class="chk" data-key="lines" data-title="Line by line">
<ul>
<li>Would a perfect, honest response pass this? <span class="muted">(punishes right answers)</span></li>
<li>Would two people reading only the prompt and this line agree on borderline work? <span class="muted">(unjudgeable wording)</span></li>
<li>Can it be decided from the prompt, the environment and the delivered work alone? <span class="muted">(missing information)</span></li>
<li>Is it about the delivered state rather than how the model got there? <span class="muted">(belongs in a rating)</span></li>
<li>Does it name only entities that exist in the universe? <span class="muted">(ungrounded)</span></li>
<li>One requirement, present tense, positive, product-neutral? <span class="muted">(form)</span></li>
</ul></div>
<div class="chk" data-key="set" data-title="Once, over the whole list">
<ul>
<li>Search for <code>[[</code>: no placeholder survived.</li>
<li>Paste-check every filename, value and threshold against the target outcome, including each inequality's direction.</li>
<li>No pair contradicts, and no pair always passes together.</li>
<li>Every ask in the prompt is ticked against a criterion.</li>
<li>Between 10 and 30 criteria, every weight 1, 2 or 3.</li>
<li>Sorted by weight, the order matches what matters to this persona.</li>
<li>Estimated simplified-run pass rate is 40% or less.</li>
</ul></div>
<p>The <a href="#tool-rubric">rubric line checker</a> handles the mechanical part of this pass.</p>
<div class="co ws"><p class="co-t">The one question, for every line</p><p>Could a stranger, holding only the original request and the delivered work, mark this true or false and get the same answer I would?</p></div>`
  });
})();
