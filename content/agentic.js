/* Agentic — from team posts and screenshots (Nov 2026).
   Add pages here as the Agentic guidelines arrive. */
(function () {
  HB.add({
    id: "agentic", ws: "agentic", group: "Agentic workflow", title: "Agentic tasks", nav: "Overview & order", badge: "new",
    keywords: "agentic order of steps state probe agent setup prompt fresh mock websites invalid turn 1 new chat",
    lede: "Agentic tasks add a state probe and an Agent Setup Prompt before Turn 1, and on 3P tasks the model works on mock websites. The order matters: get it wrong and the run is invalid.",
    chips: [{ ws: true, html: "Workflow: Honeybee Agentic" }],
    src: "Team posts", srcNote: "From the team's 'Agentic tasks: multiple versions, be extra careful' post and related posts (Nov 2026).",
    body: `
<div class="co team"><p class="co-t">Check which task type you claimed</p><p>It is shown at the very top of every task. V2 and Agentic tasks come in three types (1P, 3P one-way and 3P two-way), each with its own workflow. Read every section of the taxonomy and skip none. <a href="#v2-task-types" data-ws="v2">Compare the types</a>.</p></div>

<h2>The correct order</h2>
<ol class="flow">
<li><div class="flow-t">Start a new conversation</div><div class="flow-d">A clean chat for the setup steps.</div></li>
<li><div class="flow-t">Delete all data, then run the State Probe</div><div class="flow-d">Confirms the model cannot reach other chats or past conversations. <a href="#v2-probe" data-ws="v2">What a valid probe looks like</a>.</div></li>
<li><div class="flow-t">Send the Agent Setup Prompt</div><div class="flow-d">Exactly as described in the in-task instructions, complete: the seeded date and the full list of mock websites. <a href="#agentic-setup">How to prepare it</a>.</div></li>
<li><div class="flow-t">Start Turn 1 with your opening prompt</div><div class="flow-d">The team's post says to open a new chat for this. See the note below.</div></li>
</ol>
<div class="co warn"><p class="co-t">Two team sources differ on step 4</p><p>The Agentic post says: <i>"Open a new chat and start with your opening prompt (Turn 1)."</i> The task-type table for 3P two-way says: <i>"Send the Opening Prompt in the same conversation/chat."</i> Follow the instructions inside your task. If they do not settle it, ask in the War Room before you run.</p></div>

<h2>What makes a run invalid</h2>
<div class="co stop"><p class="co-t">Invalid runs</p><ul>
<li>Skipping the Agent Setup Prompt.</li>
<li>Sending the Agent Setup Prompt after your opening prompt.</li>
<li>An Agent Setup Prompt missing the seeded date or any of the mock websites.</li>
<li>Reusing a previous model's mock-website links or setup prompt on a 3P task.</li></ul></div>
<div class="co ws"><p class="co-t">Probe and setup prompt are not turns</p><p>Your opening prompt is always Turn 1. Do not log the probe or the Agent Setup Prompt in the turn entries.</p></div>
<figure class="shot narrow"><img src="img/agentic-setup-prompt-label.webp" alt="Task step titled Required: Agent Setup Prompt, Send the setup prompt before your opening prompt" width="474" height="122" loading="lazy"><figcaption><b>The Agent Setup Prompt step</b> in the task.</figcaption></figure>

<h2>Agentic pages</h2>
<div class="cards">
<a class="card" href="#agentic-setup"><span class="card-k"><i class="hx"></i>Before Turn 1</span><span class="card-t">Setup prompt &amp; mock sites</span><span class="card-d">Preparing the Agent Setup Prompt, mock-site links, and fresh sites per model.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-mock-sites"><span class="card-k"><i class="hx"></i>Reference</span><span class="card-t">Mock website substitutes</span><span class="card-d">Which mock app to use when the prompt names a real site that is not listed.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-dates"><span class="card-k"><i class="hx"></i>Outdated tasks</span><span class="card-t">Persona dates</span><span class="card-d">The "current date" for each persona, for tasks with outdated dates.</span><span class="card-go">Open →</span></a>
<a class="card" href="#agentic-checklist"><span class="card-k"><i class="hx"></i>Before you submit</span><span class="card-t">Agentic checklist</span><span class="card-d">Order, probe, setup prompt, fresh sites and dates, ticked off.</span><span class="card-go">Open →</span></a>
</div>`
  });

  HB.add({
    id: "agentic-setup", ws: "agentic", group: "Agentic workflow", title: "Agent Setup Prompt & mock websites", nav: "Setup prompt & mock sites", badge: "new",
    keywords: "agent setup prompt seeded date mock website link sid persona fresh mock websites environment replace n/a modal",
    lede: "On 3P two-way tasks the model works on engineer-built mock websites. The Agent Setup Prompt tells it the rules, and it must be complete.",
    src: "Team posts", srcNote: "From the team's task-type table and the 'Agentic tasks: multiple versions' post (Nov 2026).",
    body: `
<h2>Preparing and sending the setup prompt</h2>
<ol class="steps">
<li><b>Make the probe</b> in a separate chat.</li>
<li><b>Run the environment</b> provided in the task (its list of websites).</li>
<li><b>Copy the link</b> to each mock website.</li>
<li><b>Replace <code>N/A</code></b> in the Agent Setup Prompt with the relevant website link or links.</li>
<li><b>Start the recording tool</b> (<a href="#recorder" data-ws="hub">v0.8.1</a>).</li>
<li><b>Send the Agent Setup Prompt</b> and wait for the model's response.</li>
<li><b>Send the opening prompt</b> as Turn 1 (same chat or new chat: see the note on <a href="#agentic">the overview</a>).</li>
</ol>
<div class="co stop"><p class="co-t">Copy it complete</p><p>The Agent Setup Prompt must include the <b>seeded date</b> and the <b>full list of mock websites</b>. The team is seeing trajectories where they are missing, and those runs are invalid.</p></div>

<h2>Mock website links</h2>
<p>From the team's screenshots: the mock site link as the environment gives it, and the same link with a persona session parameter added.</p>
<figure class="shot narrow"><img src="img/agentic-mock-url.webp" alt="Browser address bar with a mock website link on modal.host" width="702" height="68" loading="lazy"><figcaption><b>The mock site link</b> from the environment.</figcaption></figure>
<figure class="shot narrow"><img src="img/agentic-mock-url-sid.webp" alt="The same mock website link with ?sid=julian added" width="564" height="66" loading="lazy"><figcaption><b>With the persona added</b>: <code>/?sid=julian</code> for the Julian Brooks persona. Follow the exact format your task gives.</figcaption></figure>

<h2>Fresh mock websites for every model</h2>
<div class="co team"><p class="co-t">3P tasks: reset the servers for each model</p><p>Start the <b>Fresh Mock Websites</b> step before each new model. You get new links and a new Agent Setup Prompt. Never reuse the previous ones.</p></div>

<h2>When a site in the prompt is not in the list</h2>
<p>If the prompt names a real site or brand with no mock, use the team's substitute list: <a href="#agentic-mock-sites">Mock website substitutes</a>.</p>`
  });

  HB.add({
    id: "agentic-mock-sites", ws: "agentic", group: "Reference", title: "Mock website substitutes", nav: "Mock website substitutes", badge: "new",
    keywords: "mock websites alternative list expedia_mock booking_com_mock google_flights opentable local_services target walmart amazon shopify canvas slack github miro",
    lede: "When the prompt names a real site or brand that is not among your mock websites, use the substitute mock app listed here. Type to filter.",
    src: "Team post", srcNote: "From the team's 'List of alternative websites if your mock website is not listed' (Nov 2026).",
    body: `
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
    id: "agentic-dates", ws: "agentic", group: "Reference", title: "Outdated tasks & persona dates", nav: "Persona dates", badge: "new",
    keywords: "outdated agentic tasks dates backfill persona current date wave time zone iso 8601 elena lindqvist julian brooks",
    lede: "Some Agentic tasks were built with dates that have since passed. The team is backfilling and reassigning them. Treat the persona's date below as today.",
    src: "Team post", srcNote: "From the team's 'For outdated Agentic tasks' post (Nov 2026).",
    body: `
<div class="co team"><p class="co-t">What to do</p><p>Imagine you are on the date listed for your persona, and adjust the conversation to it. For example, if you are <b>Elena Lindqvist</b>, your current date is <b>Tuesday, November 10, 2026</b>, so asking the model to schedule an event for the next day (November 11, 2026) is perfectly fine. Any other issue: join the War Room.</p></div>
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
<p class="small muted">The seeded date also goes into the Agent Setup Prompt. Full post: <a href="https://community.outlier.ai/t/for-outdated-agentic-tasks/2984879" target="_blank" rel="noopener">For outdated Agentic tasks</a>.</p>`
  });

  HB.add({
    id: "agentic-checklist", ws: "agentic", group: "Reference", title: "Agentic checklist", nav: "Agentic checklist", badge: "new",
    keywords: "agentic checklist before you submit probe setup prompt fresh mock",
    lede: "Run this on top of the SxS submission checklist. Ticks stay in this browser.",
    src: "Team posts", srcNote: "Compiled from the team's Agentic posts (Nov 2026).",
    body: `
<div class="chk" data-key="agentic" data-title="Agentic checks">
<ul>
<li>Workflow label and task type (1P, 3P one-way or 3P two-way) read at the top of the task.</li>
<li>The account hydrated with the right universe for the type: normal for 1P and 3P one-way, a <code>_3p</code> universe for 3P two-way.</li>
<li>A new conversation started; data deleted; the State Probe run and valid (Workspace data in the answer is fine).</li>
<li>The recording tool running before the Agent Setup Prompt.</li>
<li>The Agent Setup Prompt sent complete, before the opening prompt: seeded date included, every mock website link filled in (no <code>N/A</code> left).</li>
<li>Turn 1 is the opening prompt, in the chat your task instructions specify. The probe and setup prompt are not logged as turns.</li>
<li>3P: Fresh Mock Websites started before each new model, with new links and a new setup prompt. Nothing reused.</li>
<li>3P one-way: the model stopped before any real purchase, booking or change, and the end-state screenshot (completed form or staged checkout) is captured.</li>
<li>Outdated task: the conversation is set on the persona's listed date.</li>
<li>Substitute mock apps used where the prompt names a site with no mock.</li>
</ul></div>
<p>Then run the <a href="#sxs-checklist" data-ws="sxs">SxS submission checklist</a>.</p>`
  });
})();
