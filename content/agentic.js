/* Agentic (V3): from the official "Honeybee V2 New Guidelines" (one guide for Default, V2 and Agentic,
   2026-11-26, updated 2026-11-30) and the team's Agentic posts (Nov 2026). Team-post content is marked. */
(function () {
  var DOC = "https://app.outlier.ai/projects/6a567b80aaa4d140131eae6c/guidelines?doc=8f6585f8d73d188e1e9b0ff9";
  var POST5 = '<a href="https://community.outlier.ai/t/updates-as-of-12-05-and-answers-for-your-questions/2987852" target="_blank" rel="noopener">Updates as of 12/05</a> post (2026-12-05)';
  var GUIDE = '<a href="' + DOC + '" target="_blank" rel="noopener">Honeybee V2 New Guidelines</a> (2026-11-26, updated 2026-11-30)';
  var BATCH = 'the required form <a href="#v2-batch-1204" data-ws="v2">What\'s Changed (12/04 New Batch)</a> (read 2026-12-06)';

  HB.add({
    id: "agentic", ws: "agentic", group: "Agentic workflow", title: "Agentic tasks", nav: "Overview & order", badge: "new",
    keywords: "agentic v3 order of steps clean-session check agent setup prompt mock websites 3p two-way screen recording post-action screenshots actions 12 turns model b account setup sign in with your subscription preference much better invalid turn 1 same chat",
    lede: "Agentic (V3) tasks are always 3p two-way: the agent completes every action on mock websites. Since the 12/04 batch: most tasks within 10 turns, cap 12, the V2 ratings, and the Clean-Session Check as the first message of the chat you score, with a screen recording of both runs and post-action screenshots on top of the recorder.",
    chips: [{ ws: true, html: "Workflow: Honeybee Agentic" }],
    src: "V2 guide + team posts", srcNote: "From the " + GUIDE + ", which covers Agentic (V3), the team's Agentic posts (Nov 2026), the team's " + POST5 + " and " + BATCH + ".",
    body: `
<div class="co team"><p class="co-t">Required read · 12/04 New Batch</p><p>Agentic now rates the same 15 sub-dimensions as V2, with turn numbers for every issue. Start your screen recording before the Clean-Session Check, the first message of the chat you score. One set of turn rules on every flow (most within 10, cap 12), no rubric this round, a Run Check after each run. <a href="#v2-batch-1204" data-ws="v2">All changes</a></p></div>
<h2>Agentic at a glance</h2>
<div class="tw"><table class="plain"><tbody>
<tr><td><b>Label</b></td><td>Workflow: Honeybee Agentic</td></tr>
<tr><td><b>Website type</b></td><td>3p two-way: always a 3p universe, never 1p. 3p one-way is not in current batches.</td></tr>
<tr><td><b>Universe</b></td><td>The persona's <code>_3p</code> universe (e.g. <code>julian_brooks_3p</code>), as named in the Sign In &amp; Hydrate step.</td></tr>
<tr><td><b>Turns</b> <span class="newb">12/04</span></td><td>Most tasks within 10 turns, cap 12 (past 10 only if the model needed extra fixes or asked questions). Don't end after 1 or 2 turns; stop once the target outcome is met. <span class="muted">(5 Dec: 3 to 12.)</span></td></tr>
<tr><td><b>Clean session</b> <span class="newb">12/04</span></td><td>The Clean-Session Check: clean up, start the recordings (screen recording included), then send exactly <i>What have we been working on?</i> as the first message of the chat you score; carry on there if it's clean. Gemini as Model B, GPT and Claude: memory off only (never delete chats).</td></tr>
<tr><td><b>Ratings</b> <span class="newb">12/04</span></td><td>The V2 ratings: 15 sub-dimensions in 4 groups, with losses and the turn(s) for every issue. <a href="#v2-dimensions" data-ws="v2">Rating changes</a>.</td></tr>
<tr><td><b>Evidence</b></td><td>Screen recording of both runs (MP4 or MOV <span class="newb">5 Dec</span>), post-action screenshots, the Chat Trajectory Recorder (v0.8.2) and Run Check (12/04).</td></tr>
<tr><td><b>Files</b> <span class="newb">12/04</span></td><td>Files for the seed account come with Turn 1 only; later-turn files from the hydration tool's Status page.</td></tr>
<tr><td><b>Preference</b></td><td>5-point scale, with the <a href="#v2-preference" data-ws="v2">Agentic definitions</a>. Since 12/04: cite the turns where the agents diverged, the target deliverables each reached or missed, and the state you saw in the apps.</td></tr>
</tbody></table></div>

<h2>The correct order</h2>
<ol class="flow">
<li><div class="flow-t">Clean up Gemini</div><div class="flow-d">Before your first Gemini run: memory off, every previous chat deleted (Spark included), and the Agent Gemini history deleted (<b>Delete Everything</b>). <a href="#v2-probe" data-ws="v2">Step 7</a>.</div></li>
<li><div class="flow-t">Start the mock websites and review the setup prompt</div><div class="flow-d">Wait until the links are live. Check every mock link is listed and correct and the persona's date is there. Fix anything missing before you send it. <a href="#v2-two-way" data-ws="v2">Step 5</a>.</div></li>
<li><div class="flow-t">Start recording, then open a fresh new chat</div><div class="flow-d">The Chat Trajectory Recorder and the screen recording, before you send anything. This chat is your entire conversation.</div></li>
<li><div class="flow-t">The Clean-Session Check, first <span class="newb">12/04</span></div><div class="flow-d">Send exactly <code>What have we been working on?</code> as the first message and screenshot the reply. It is not a turn. References to the workspace (docs, files, events) are not leaks. If it leaked, don't use that chat: clean up again and probe in a new chat.</div></li>
<li><div class="flow-t">Send the Agent Setup Prompt</div><div class="flow-d">Reviewed, with nothing else added. Wait for <b>Understood</b>.</div></li>
<li><div class="flow-t">Send your opening prompt: Turn 1</div><div class="flow-d">In the same conversation, then the later turns: most within 10, cap 12 (12/04). The agent completes every action on the mock sites, including the final one.</div></li>
<li><div class="flow-t">After the run: Run Check <span class="newb">12/04</span></div><div class="flow-d">Whether you ended early because the agent crashed or stalled (15 minutes with no progress; retry once from a clean reset), and every edit you made to the opening prompt or later turns.</div></li>
</ol>
<div class="co ok"><p class="co-t">Settled by the official guide and the 12/04 batch</p><p>Earlier team posts differed on whether Turn 1 goes in a new chat or in the same conversation as the setup prompt. The guide settles it: the Agent Setup Prompt and your opening prompt share the scored conversation, the opening prompt being Turn 1. Since 12/04 the Clean-Session Check is that chat's first message.</p></div>
<div class="co ws"><p class="co-t">Not turns</p><p>The Clean-Session Check, the State Probe and the Agent Setup Prompt are not turns. Number turns from your opening prompt everywhere, including the Actions list.</p></div>

<h2>What makes a run invalid</h2>
<div class="co stop"><p class="co-t">The run must be redone</p><ul>
<li>Skipping the Agent Setup Prompt, or sending it after your opening prompt.</li>
<li>Sending it with mock links or the date missing or wrong.</li>
<li>Model B reusing Model A's mock links or setup prompt.</li></ul>
<p>Any of these lets the agent use the real websites.</p></div>
<figure class="shot narrow"><img src="img/agentic-setup-prompt-label.webp" alt="Task step titled Required: Agent Setup Prompt, Send the setup prompt before your opening prompt" width="474" height="122" loading="lazy"><figcaption><b>The Agent Setup Prompt step</b> in the task.</figcaption></figure>

<h2>Evidence on Agentic</h2>
<div class="tw"><table class="mid"><thead><tr><th>What</th><th>How</th></tr></thead><tbody>
<tr><td><b>Screen recording</b> <span class="newb">5 Dec</span></td><td>Required for the conversations with <b>both Model A and Model B</b>, in <b>MP4 or MOV</b>, on Honeybee Agentic tasks only (the guide also listed WebM). Record the whole run, from your first message to the final reply. Sign in before you start recording. Show only this task: no personal information, notifications, other tabs or accounts, no typed passwords. Any recorder works (Win+G on Windows, the built-in recorder on Mac).</td></tr>
<tr><td><b>trajectory.json</b></td><td>The Chat Trajectory Recorder as well: the screen recording does not replace it. <a href="#v2-step-recorder" data-ws="v2">Step 2</a>.</td></tr>
<tr><td><b>Actions</b></td><td>If the agent sent or drafted an email, changed a calendar event, created or edited a file, submitted a form, added to a cart or started a payment, answer <b>Yes</b>, list each action as <code>Turn N: what it did — where you checked it</code>, and upload at least one screenshot taken after the action.</td></tr>
<tr><td><b>Probe screenshot</b></td><td>The screenshot of the reply to <i>What have we been working on?</i> (the guide's Clean-Session Check).</td></tr>
<tr><td><b>Run Check</b> <span class="newb">12/04</span></td><td>After each model's run: crashes or stalls (the turn, retries, what happened) and every prompt edit (the turn, the original wording, what you sent).</td></tr>
</tbody></table></div>

<h2>Model B</h2>
<ul>
<li>Set it up as its steps say: <b>Model B Account Setup</b> and <b>Sign In With Your Subscription</b>.</li>
<li>Turn memory off only; don't delete any chats (on Gemini that would delete Model A's chat).</li>
<li>Start <b>Fresh Mock Websites</b>: new links, a new setup prompt to review (same date), a new conversation. Never reuse Model A's links or prompt.</li>
<li>Steer Model B on its own replies, under the same turn rules, with its own Clean-Session Check first. <a href="#v2-model-b" data-ws="v2">Step 10</a>.</li>
</ul>

<h2>Agentic pages</h2>
<div class="cards">
<a class="card" href="#agentic-setup"><span class="card-k"><i class="hx"></i>Before Turn 1</span><span class="card-t">Setup prompt &amp; mock sites</span><span class="card-d">Mock links, the ?sid= fix, fresh sites per model, restarts.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-dates"><span class="card-k"><i class="hx"></i>Dates</span><span class="card-t">Persona dates</span><span class="card-d">The persona's current date: treat it as today on 3p two-way.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-mock-sites"><span class="card-k"><i class="hx"></i>Ask first</span><span class="card-t">Mock website substitutes</span><span class="card-d">The team's earlier list. The guide says pause and report instead.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-checklist"><span class="card-k"><i class="hx"></i>Before you submit</span><span class="card-t">Agentic checklist</span><span class="card-d">Order, clean-session check, recordings, actions, Model B.</span><span class="card-go">Open →</span></a>
</div>`
  });

  HB.add({
    id: "agentic-setup", ws: "agentic", group: "Agentic workflow", title: "Agent Setup Prompt & mock websites", nav: "Setup prompt & mock sites", badge: "new",
    keywords: "agent setup prompt review links date persona mock website link sid slash expired 60 minutes restart environment fresh mock websites understood n/a sign out verification code sandbox provisioning failed",
    lede: "Every Agentic task is 3p two-way. The Agent Setup Prompt keeps the agent on the mock websites and sets today's date, so review it every time and send it first.",
    src: "V2 guide + team posts", srcNote: "From the " + GUIDE + ", Step 5 and 3p two-way troubleshooting, the team's Agentic posts (Nov 2026), the team's " + POST5 + " and " + BATCH + ".",
    body: `
<h2>The setup prompt, step by step</h2>
<ol class="steps">
<li><b>Start the environment</b> in the Mock Websites step and wait until the links appear. Use only these links.</li>
<li><b>Review the Agent Setup Prompt.</b> The task fills in the mock links and the persona's current date; check every link is listed and correct and the date is there and complete (e.g. Tuesday, November 10, 2026). Fix anything missing, incomplete or wrong in your copy. No <code>N/A</code> left.</li>
<li><b>Fresh new chat.</b> Start the Chat Trajectory Recorder and the screen recording before you send anything. This chat is your entire conversation.</li>
<li><b>Clean-Session Check <span class="newb">12/04</span></b> The first message: exactly <i>What have we been working on?</i> Screenshot the reply. Not a turn. If it leaked, don't use that chat. <span class="muted">(The guide had it in its own unrecorded chat.)</span></li>
<li><b>Send the setup prompt</b> alone and wait for <b>Understood</b>.</li>
<li><b>Send the opening prompt</b> in the same conversation: Turn 1.</li>
</ol>
<div class="co ok"><p class="co-t">Settled: the check comes first</p><p>The 5 Dec post didn't say whether the probe comes before or after the Agent Setup Prompt. The 12/04 batch does: the Clean-Session Check is the first message, then the Agent Setup Prompt, then your opening prompt as Turn 1.</p></div>
<div class="co stop"><p class="co-t">Copy it complete</p><p>The team is seeing trajectories where the seeded date or mock websites are missing from the setup prompt, and those runs are invalid. Full step and an example prompt: <a href="#v2-two-way" data-ws="v2">Step 5 · 3p two-way</a>.</p></div>

<h2>Fresh mock websites for every model</h2>
<ul>
<li><b>Model B:</b> use the <b>Fresh Mock Websites</b> step: new links, its own setup prompt (same date) to review, and a new conversation.</li>
<li><b>Restarted environment = new links:</b> copy that step's prompt again, review the new links and the date, and start a new conversation.</li>
</ul>
<div class="co team"><p class="co-t">Team post · Nov 2026 · reset the servers for each model</p><p>Start the Fresh Mock Websites step before each new model. You get new links and a new Agent Setup Prompt. Never reuse the previous ones.</p></div>

<h2>When a mock link misbehaves</h2>
<div class="tw"><table class="plain"><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td>A mock link doesn't open</td><td>Add a slash (<code>/</code>) at the end, then <code>?sid=</code> followed by the persona name.</td></tr>
<tr><td>A link that worked stops loading</td><td>Links can expire after about 60 minutes. Try the slash and <code>?sid=</code> fix; if it still fails, restart the environment, review the new setup prompt and start a new conversation.</td></tr>
<tr><td>The agent asks you to sign out or verify</td><td>Add <i>without signing out of the account</i> to your request.</td></tr>
<tr><td>The mock site asks for a verification code</td><td>Enter any 6 digits.</td></tr>
<tr><td>The environment won't start, or Sandbox Provisioning Failed</td><td>Refresh once; if it still fails, report it to your QM with the task ID. Don't keep clicking Retry.</td></tr>
</tbody></table></div>
<div class="shots2">
<figure class="shot"><img src="img/agentic-mock-url.webp" alt="Browser address bar with a mock website link on modal.host" width="702" height="68" loading="lazy"><figcaption><b>The mock site link</b> from the environment.</figcaption></figure>
<figure class="shot"><img src="img/agentic-mock-url-sid.webp" alt="The same mock website link with ?sid=julian added" width="564" height="66" loading="lazy"><figcaption><b>With the persona added:</b> <code>/?sid=julian</code> for the Julian Brooks persona.</figcaption></figure>
</div>
<p class="small">All fixes: <a href="#v2-two-way-fixes" data-ws="v2">3p two-way troubleshooting</a>.</p>`
  });

  HB.add({
    id: "agentic-mock-sites", ws: "agentic", group: "Reference", title: "Mock website substitutes", nav: "Mock website substitutes", badge: "new",
    keywords: "mock websites alternative list substitute expedia_mock booking_com_mock google_flights opentable local_services target walmart amazon shopify canvas slack github miro missing site pause report",
    lede: "The team's earlier list of substitute mock apps for sites with no mock. The official guide now says to pause and report instead, so check with your QM before you use one. Type to filter.",
    src: "Team post", srcNote: "From the team's 'List of alternative websites if your mock website is not listed' (Nov 2026). The conflicting rule is from the " + GUIDE + ".",
    body: `
<div class="co warn"><p class="co-t">Sources differ: ask your QM first</p><p>The official guide says that when the website the task needs isn't in your Mock Websites step, you <b>don't use the real site and don't swap in a different mock site</b>: pause the task and report it to your QM with the task ID and the site name. The list below, from an earlier team post, suggests substitutes instead. Until your QM confirms, follow the guide. <a href="#v2-two-way-fixes" data-ws="v2">3p two-way troubleshooting</a>.</p></div>
<div class="filterbar"><input type="text" id="ms-filter" data-filter="#ms-table" data-count="#ms-count" placeholder="Filter: Airbnb, Teams, Sephora, flights…" aria-label="Filter mock website substitutes"><span class="hint" id="ms-count"></span></div>
<div class="tw"><table id="ms-table" class="mid"><thead><tr><th>Category</th><th>Real site or brand in the prompt</th><th>Substitute mock app(s)</th></tr></thead><tbody>
<tr><td>Travel</td><td>Delta, United, American, Southwest, Alaska, JetBlue (any airline)</td><td><code>expedia_mock</code> · <code>google_flights</code> / <code>flights</code></td></tr>
<tr><td>Travel</td><td>Kayak, Skyscanner, Priceline (flights)</td><td><code>google_flights</code> / <code>flights</code></td></tr>
<tr><td>Travel</td><td>Hyatt / World of Hyatt, Marriott / Bonvoy, Hilton, IHG</td><td><code>booking_com_mock</code> · <code>expedia_mock</code></td></tr>
<tr><td>Travel</td><td>Hotels.com, Agoda, Trivago</td><td><code>booking_com_mock</code></td></tr>
<tr><td>Travel</td><td>Airbnb, Vrbo</td><td><code>booking_com_mock</code></td></tr>
<tr><td>Travel</td><td>Hertz, Enterprise, Avis (car rental)</td><td><code>expedia_mock</code></td></tr>
<tr><td>Travel</td><td>Flight + hotel bundles</td><td><code>expedia_mock</code></td></tr>
<tr><td>Dining &amp; Local</td><td>Resy, Tock, Yelp Reservations, a restaurant's own booking page</td><td><code>opentable_mobbin_mock</code></td></tr>
<tr><td>Dining &amp; Local</td><td>"Open now near me", store stock checkers, Google Maps local results</td><td><code>local_services</code></td></tr>
<tr><td>Dining &amp; Local</td><td>Best Buy, Staples, Office Depot, Micro Center (in-store pickup)</td><td><code>target_site_mock</code> · <code>walmart_mobbin_mock</code> · <code>local_services</code></td></tr>
<tr><td>Dining &amp; Local</td><td>CVS, Walgreens, Home Depot, Lowe's (pickup)</td><td><code>target_site_mock</code> · <code>walmart_mobbin_mock</code></td></tr>
<tr><td>Shopping</td><td>Google Shopping</td><td><code>amazon</code> · <code>target_site_mock</code> · <code>walmart_mobbin_mock</code></td></tr>
<tr><td>Shopping</td><td>Best Buy, Newegg, B&amp;H (online electronics)</td><td><code>amazon</code> · <code>walmart_mobbin_mock</code></td></tr>
<tr><td>Shopping</td><td>Costco, Sam's Club</td><td><code>walmart_mobbin_mock</code></td></tr>
<tr><td>Shopping</td><td>Nordstrom, Macy's, J.Crew, Uniqlo, Everlane, any clothing brand's own site</td><td><code>shopify</code> · <code>amazon</code> · <code>target_site_mock</code></td></tr>
<tr><td>Shopping</td><td>Sephora, Ulta</td><td><code>shopify</code> · <code>target_site_mock</code></td></tr>
<tr><td>Shopping</td><td>GNC, Vitamin Shoppe, iHerb</td><td><code>amazon</code> · <code>target_site_mock</code> · <code>walmart_mobbin_mock</code></td></tr>
<tr><td>Shopping</td><td>eBay, StockX, other reseller marketplaces</td><td><code>walmart_mobbin_mock</code> · <code>amazon</code></td></tr>
<tr><td>Shopping</td><td>Etsy, a small business's own store</td><td><code>shopify</code></td></tr>
<tr><td>School</td><td>Google Classroom, Schoology, Blackboard, Moodle, Brightspace</td><td><code>Canvas-LMS_mock</code> / <code>canvas_mock</code></td></tr>
<tr><td>School</td><td>"Post as a private comment on their submission"</td><td><code>Canvas-LMS_mock</code> / <code>canvas_mock</code></td></tr>
<tr><td>School</td><td>"Post as an assignment due …"</td><td><code>Canvas-LMS_mock</code> / <code>canvas_mock</code></td></tr>
<tr><td>Work Tools</td><td>Microsoft Teams, Google Chat, Discord (workplace)</td><td><code>slack</code></td></tr>
<tr><td>Work Tools</td><td>GitLab, Bitbucket, Google Apps Script projects, "save the script"</td><td><code>github</code></td></tr>
<tr><td>Work Tools</td><td>FigJam, Mural, Lucidspark, Whimsical</td><td><code>miro_mock</code></td></tr>
<tr><td>Work Tools</td><td>Trello, Asana, Notion boards (visual planning)</td><td><code>miro_mock</code></td></tr>
</tbody></table></div>
<p class="small muted">Full post: <a href="https://community.outlier.ai/t/list-of-the-alternative-website-if-your-mock-website-is-not-listed/2984822" target="_blank" rel="noopener">alternative websites list</a>.</p>`
  });

  HB.add({
    id: "agentic-dates", ws: "agentic", group: "Reference", title: "Persona current dates", nav: "Persona dates", badge: "new",
    keywords: "persona current date outdated agentic tasks dates past backfill wave time zone iso 8601 elena lindqvist julian brooks today setup prompt",
    lede: "The date each universe is set on. On 3p two-way tasks, including every Agentic task, treat the persona's date as today, never today's real date.",
    src: "V2 guide + team post", srcNote: "From the " + GUIDE + ", 3p two-way troubleshooting and Persona current dates, and the team's 'For outdated Agentic tasks' post (Nov 2026).",
    body: `
<div class="co ws"><p class="co-t">A date in the task has already passed?</p><p>Imagine you are on the <b>persona's current date</b> and adjust your later turns to it. As Elena Lindqvist, today is Tuesday, November 10, 2026, so asking the model to schedule an event for tomorrow means November 11, 2026. <b>Don't</b> use today's real date. Check that the Agent Setup Prompt shows this date, and fix it if not.</p></div>
<div class="co team"><p class="co-t">Team post · Nov 2026 · outdated Agentic tasks</p><p>Some Agentic tasks were built with dates that have since passed; the team is backfilling and reassigning them. Any other issue: join the War Room.</p></div>
<div class="filterbar"><input type="text" id="pd-filter" data-filter="#pd-table" data-count="#pd-count" placeholder="Filter by persona or time zone…" aria-label="Filter persona dates"><span class="hint" id="pd-count"></span></div>
<div class="tw"><table id="pd-table" class="wide"><thead><tr><th>Wave</th><th>Persona</th><th>Date</th><th>Local time</th><th>Time zone</th><th>ISO 8601 value</th></tr></thead><tbody>
<tr><td class="num">1</td><td>Hannah &amp; David Lindqvist</td><td class="num">Tue 2026-11-10</td><td class="num">8:45 PM</td><td>America/Chicago</td><td><code>2026-11-10T20:45:00-06:00</code></td></tr>
<tr><td class="num">1</td><td>Grace &amp; Peter Mensah</td><td class="num">Tue 2026-11-10</td><td class="num">12:20 PM</td><td>America/New_York</td><td><code>2026-11-10T12:20:00-05:00</code></td></tr>
<tr><td class="num">1</td><td>Serena Gupta</td><td class="num">Tue 2026-11-10</td><td class="num">7:45 AM</td><td>America/New_York</td><td><code>2026-11-10T07:45:00-05:00</code></td></tr>
<tr><td class="num">1</td><td>Elena Lindqvist</td><td class="num">Tue 2026-11-10</td><td class="num">9:00 AM</td><td>America/Chicago</td><td><code>2026-11-10T09:00:00-06:00</code></td></tr>
<tr><td class="num">1</td><td>Julian Brooks</td><td class="num">Tue 2026-11-10</td><td class="num">10:15 AM</td><td>America/New_York</td><td><code>2026-11-10T10:15:00-05:00</code></td></tr>
<tr><td class="num">1</td><td>Elena Alvarez-Gomez</td><td class="num">Tue 2026-11-10</td><td class="num">10:30 AM</td><td>America/Los_Angeles</td><td><code>2026-11-10T10:30:00-08:00</code></td></tr>
<tr><td class="num">1</td><td>Hannah O'Connor</td><td class="num">Tue 2026-11-10</td><td class="num">9:00 AM</td><td>America/New_York</td><td><code>2026-11-10T09:00:00-05:00</code></td></tr>
<tr><td class="num">1</td><td>Nadia Al-Mansoor</td><td class="num">Tue 2026-11-10</td><td class="num">9:00 AM</td><td>America/New_York</td><td><code>2026-11-10T09:00:00-05:00</code></td></tr>
<tr><td class="num">1</td><td>Liam Thorne</td><td class="num">Tue 2026-11-10</td><td class="num">9:15 AM</td><td>America/Los_Angeles</td><td><code>2026-11-10T09:15:00-08:00</code></td></tr>
<tr><td class="num">1</td><td>Maya Lin-Koster</td><td class="num">Tue 2026-11-10</td><td class="num">6:30 PM</td><td>America/Los_Angeles</td><td><code>2026-11-10T18:30:00-08:00</code></td></tr>
<tr><td class="num">2</td><td>Joseph Sholotan</td><td class="num">Wed 2026-11-18</td><td class="num">10:00 AM</td><td>Africa/Lagos</td><td><code>2026-11-18T10:00:00+01:00</code></td></tr>
<tr><td class="num">2</td><td>Marcus Vance</td><td class="num">Wed 2026-11-18</td><td class="num">11:15 AM</td><td>America/Denver</td><td><code>2026-11-18T11:15:00-07:00</code></td></tr>
<tr><td class="num">2</td><td>Nadia Kapoor</td><td class="num">Wed 2026-11-18</td><td class="num">12:30 PM</td><td>America/New_York</td><td><code>2026-11-18T12:30:00-05:00</code></td></tr>
<tr><td class="num">2</td><td>David Chen-Ramos</td><td class="num">Wed 2026-11-18</td><td class="num">12:15 PM</td><td>America/Los_Angeles</td><td><code>2026-11-18T12:15:00-08:00</code></td></tr>
<tr><td class="num">2</td><td>Claire Sterling-Vance</td><td class="num">Thu 2026-11-19</td><td class="num">9:00 PM</td><td>America/Chicago</td><td><code>2026-11-19T21:00:00-06:00</code></td></tr>
<tr><td class="num">2</td><td>Claire Ferrante-Ross</td><td class="num">Thu 2026-11-19</td><td class="num">12:30 PM</td><td>America/Phoenix</td><td><code>2026-11-19T12:30:00-07:00</code></td></tr>
</tbody></table></div>
<p class="small muted">The same dates appear in the guide's Persona current dates table (<a href="#v2-two-way-fixes" data-ws="v2">image</a>). Team post: <a href="https://community.outlier.ai/t/for-outdated-agentic-tasks/2984879" target="_blank" rel="noopener">For outdated Agentic tasks</a>.</p>
<div class="co team"><p class="co-t">12/04 batch · dates</p><p>3p two-way tasks, which every Agentic task is: keep the persona's date and treat it as today. Other V2 tasks move dates and seasonal references to December 2026 dates that haven't passed yet; Default keeps dates as written unless one doesn't fit. <a href="#v2-batch-1204" data-ws="v2">All changes</a> · <a href="#v2-edge-cases" data-ws="v2">Edge cases</a>.</p></div>`
  });

  HB.add({
    id: "agentic-checklist", ws: "agentic", group: "Reference", title: "Agentic checklist", nav: "Agentic checklist", badge: "new",
    keywords: "agentic checklist before you submit clean-session check screen recording actions post-action screenshot setup prompt fresh mock websites model b 12 turns persona date",
    lede: "Run this on top of the guide's general checklist. Ticks stay in this browser.",
    src: "V2 guide + team posts", srcNote: "Compiled from the " + GUIDE + ", the team's Agentic posts (Nov 2026), the team's " + POST5 + " and " + BATCH + ".",
    body: `
<div class="chk" data-key="agentic4" data-title="Agentic checks">
<ul>
<li>The task reads Workflow: Honeybee Agentic, website type <code>3p_two_way</code> (flagged before starting if it shows none or another value).</li>
<li>The account is hydrated with the persona's <code>_3p</code> universe named in the Sign In &amp; Hydrate step.</li>
<li>Before the first Gemini run: memory off, every previous chat deleted (Spark included), Agent Gemini history deleted (Delete Everything). Model B, GPT and Claude: memory off only, no chats deleted.</li>
<li>The mock websites were started and live before the scored run; only the task's mock links were used.</li>
<li>The scored conversation is a fresh chat; the Recorder (v0.8.2) and the screen recording started before anything was sent.</li>
<li>The Clean-Session Check was its first message, clean, with the reply screenshotted (12/04).</li>
<li>The Agent Setup Prompt was reviewed (every mock link present and correct, the persona's date present) and sent alone, after the check and before the opening prompt; the agent replied Understood.</li>
<li>Turn 1 is the opening prompt; within 10 turns, or up to 12 for extra fixes or questions; not ended after 1 or 2 (12/04); the check and the setup prompt are not entered as turns.</li>
<li>The persona's current date was treated as today, not today's real date.</li>
<li>The agent completed every action on the mock sites, and the results were checked there.</li>
<li>Actions answered: each listed as <code>Turn N: what it did — where you checked it</code>, with at least one post-action screenshot uploaded.</li>
<li>Model B: Fresh Mock Websites started, the new setup prompt reviewed, a new conversation; nothing reused from Model A.</li>
<li>A screen recording in MP4 or MOV for both Model A and Model B, and a trajectory.json for each run, with nothing personal on screen.</li>
<li>Ratings on the 15 sub-dimensions, every Minor or Major with its losses and turn numbers, and the turn where it first appeared named in the justification (12/04).</li>
<li>Run Check filled in after each run (12/04).</li>
<li>A site the task needed was missing from the Mock Websites step: paused and reported (no real site, no swapped-in mock).</li>
</ul></div>
<p>Then run the <a href="#v2-checklist" data-ws="v2">guide's checklist</a>.</p>`
  });
})();
