/* Honeybee V2 — from team posts and task screenshots (Nov 2026).
   Add pages here as the V2 guidelines arrive. */
(function () {
  HB.add({
    id: "v2", ws: "v2", group: "V2 workflow", title: "Honeybee V2", nav: "Overview", badge: "new",
    keywords: "v2 workflow probe 1p 3p one way two way task types",
    lede: "V2 is one of the workflow labels at the top of a task. It adds a probe before Turn 1 and comes in three task types, each with its own steps.",
    chips: [{ ws: true, html: "Workflow: Honeybee V2" }],
    src: "Team posts", srcNote: "From team posts in the Outlier Community (Nov 2026) and task screenshots. The full V2 guidelines are not in the hub yet.",
    body: `
<h2>How to tell you have a V2 task</h2>
<p>The workflow is printed at the very top of every task, before anything else. Tasks are labelled <b>Honeybee Default</b>, <b>Honeybee V2</b> or <b>Honeybee Agentic</b>. Check it every time: the steps differ.</p>
<figure class="shot narrow"><img src="img/v2-workflow-label.webp" alt="Task banner: Workflow: Honeybee V2. This task uses the Honeybee V2 workflow." width="528" height="124" loading="lazy"><figcaption><b>The workflow label</b>, first thing in the task.</figcaption></figure>

<h2>What V2 adds</h2>
<div class="cards">
<a class="card" href="#v2-probe"><span class="card-k"><i class="hx"></i>Required on V2</span><span class="card-t">The probe</span><span class="card-d">A check that the model cannot reach other chats or past conversations. Required on V2 and Agentic, not on Default.</span><span class="card-go">Read →</span></a>
<a class="card" href="#v2-task-types"><span class="card-k"><i class="hx"></i>Three types</span><span class="card-t">1P · 3P one-way · 3P two-way</span><span class="card-d">Google Workspace only, real websites limited to drafting, or mock websites with real actions.</span><span class="card-go">Compare →</span></a>
<a class="card" href="#agentic" data-ws="agentic"><span class="card-k"><i class="hx"></i>Order of steps</span><span class="card-t">Agentic workflow</span><span class="card-d">New conversation, data deleted, probe, Agent Setup Prompt, then Turn 1.</span><span class="card-go">Open →</span></a>
</div>
<div class="co team"><p class="co-t">Read every section of the taxonomy</p><p>The team asks you to read every section of the task, especially on Agentic tasks, and not skip any step.</p></div>

<h2>What stays the same</h2>
<p>The guidance published so far describes what V2 adds; it does not replace the core SxS rules. Accounts, the Gemini memory and history clear, the recording tool, per-turn links, the 20-turn minimum, grading and the preference are covered in <a href="#sxs" data-ws="sxs">Honeybee SxS</a>. Where your task's own instructions say something different, follow the task.</p>
<div class="empty"><div class="comb" aria-hidden="true"><i></i><i></i><i></i></div><div><h3>More V2 pages to come</h3><p>This section grows as the V2 guidelines, videos and screenshots come in. Everything here is from team posts so far.</p></div></div>`
  });

  HB.add({
    id: "v2-task-types", ws: "v2", group: "V2 workflow", title: "Task types: 1P, 3P one-way, 3P two-way", nav: "Task types", badge: "new",
    keywords: "1p 3p_one_way 3p_two_way google workspace real websites drafting mock websites end-state proof screenshot universes julian_brooks_3p",
    lede: "Check which type you claimed: it is shown at the very top of the task. Each type has its own workflow and its own universe rule.",
    src: "Team post · task-type table", srcNote: "From the team's task-type table in the 'Agentic tasks: multiple versions' post (Nov 2026).",
    body: `
<div class="tw"><table class="wide"><thead><tr><th>Type</th><th>1P</th><th>3P one-way</th><th>3P two-way</th></tr></thead><tbody>
<tr><td>Where the model works</td><td>Google Workspace only (Drive, Calendar, Gmail…). No other websites. The project's default type.</td><td>Real websites, from instructions in the Opening Prompt and Later Turns.</td><td>Mock websites built by the engineers that closely resemble real ones.</td></tr>
<tr><td>Actions</td><td>As on any Default task.</td><td><b>Drafting only.</b> No actual purchases, bookings, changes or other actions: the model should stop before.</td><td><b>Real actions expected</b>: purchases, bookings and changes, on the mock sites.</td></tr>
<tr><td>Extra steps</td><td>None beyond the workflow's probe.</td><td><b>End-state proof:</b> screenshot the completed form or staged checkout page.</td><td>Probe in a separate chat, mock environment, <a href="#agentic-setup">Agent Setup Prompt</a> before the opening prompt.</td></tr>
<tr><td>Universe to hydrate</td><td>Normal universes (e.g. <code>elena</code>, <code>julian_brooks</code>)</td><td>Normal universes (e.g. <code>julian_brooks</code>)</td><td><b>Only 3P universes</b> (e.g. <code>julian_brooks_3p</code>)</td></tr>
</tbody></table></div>

<h2>1P · the default</h2>
<p>Tasks based exclusively on Google Workspace, with no other websites involved. Hydrate a normal universe and work as on any task.</p>

<h2>3P one-way · real sites, drafting only</h2>
<p>You get instructions in the Opening Prompt and Later Turns. The model is expected to use real websites, but every instruction stops at drafting.</p>
<div class="co stop"><p class="co-t">The model must not complete real actions</p><p>For this type the team does <b>not</b> expect the model to make purchases, bookings or changes. It should stop before. Capture a screenshot of the completed form or staged checkout page as the end-state proof.</p></div>

<h2>3P two-way · mock sites, real actions</h2>
<p>The model works on mock websites that closely resemble real sites, and is expected to take real actions there. You set the rules for using the mock sites with an Agent Setup Prompt.</p>
<ol class="steps">
<li>Make a probe in a separate chat.</li>
<li>Run the environment provided in the task (its list of websites).</li>
<li>Copy the link to the mock website.</li>
<li>Replace <code>N/A</code> in the Agent Setup Prompt with the relevant website link or links.</li>
<li>Start the recording tool (extension).</li>
<li>Send the Agent Setup Prompt to the model and wait for its response.</li>
<li>Send the Opening Prompt in the same conversation.</li>
<li>Do not include the Agent Setup Prompt as a turn in the taxonomy.</li>
</ol>
<div class="co warn"><p class="co-t">Two team sources differ on one step</p><p>This table says to send the Opening Prompt <b>in the same conversation</b> as the Agent Setup Prompt. The newer Agentic post says to <b>open a new chat</b> for Turn 1 after the setup prompt. Follow the instructions inside your task, and ask in the War Room if they do not settle it. Details: <a href="#agentic" data-ws="agentic">Agentic order of steps</a>.</p></div>
<div class="co team"><p class="co-t">3P tasks: fresh mock websites for each model</p><p>Start the <b>Fresh Mock Websites</b> step before each new model. You get new links and a new Agent Setup Prompt each time. Never reuse the previous ones.</p></div>
<figure class="shot"><img src="img/v2-website-types.webp" alt="Types of websites table comparing 1p, 3p_one_way and 3p_two_way" width="825" height="560" loading="lazy"><figcaption><b>The team's original table</b>, for reference.</figcaption></figure>`
  });

  HB.add({
    id: "v2-probe", ws: "v2", group: "V2 workflow", title: "The probe", nav: "The probe", badge: "new",
    keywords: "probe state probe previous conversations past chats workspace data valid not a turn delete all data",
    lede: "A short check, before Turn 1, that the model cannot reach other chats or past conversations. Required on V2 and Agentic tasks only.",
    src: "Team posts", srcNote: "From team posts: the daily thread of 2026-11-26, the Agentic multiple-versions post and the probe clarification.",
    body: `
<div class="tw"><table class="plain"><thead><tr><th>Workflow</th><th>Probe</th></tr></thead><tbody>
<tr><td><b>Honeybee V2</b></td><td><span class="yn y">Required</span></td></tr>
<tr><td><b>Honeybee Agentic</b></td><td><span class="yn y">Required</span></td></tr>
<tr><td><b>Honeybee Default</b></td><td><span class="yn n">Not required</span></td></tr>
</tbody></table></div>
<p>Check the workflow label at the top of your task before deciding.</p>

<h2>What the probe is for</h2>
<div class="co team"><p class="co-t">Team clarification · it is only about previous conversations</p><p>The probe's sole purpose is to confirm the model cannot access other chats or past conversations.</p></div>
<div class="dd">
<div class="dd-col do"><p class="dd-h">A valid probe</p><ul><li>The model shows no knowledge of other chats or past conversations.</li><li>The model answers with Workspace data, such as "I can see your emails x, y, z". Gmail, Drive and other Workspace data are <b>not</b> previous conversations: treat it as valid and continue.</li></ul></div>
<div class="dd-col dont"><p class="dd-h">A problem</p><ul><li>The model brings up details from other chats or earlier conversations. Stop, check memory is off and the sidebar is clear, and raise it in the War Room.</li></ul></div>
</div>

<h2>Where it fits</h2>
<ol class="steps">
<li><b>Start a new conversation.</b></li>
<li><b>Delete all data, then run the State Probe.</b> On 3P two-way tasks, make the probe in a separate chat.</li>
<li><b>Send the Agent Setup Prompt</b> where the task has one (<a href="#agentic-setup" data-ws="agentic">Agentic</a>).</li>
<li><b>Start Turn 1</b> with your opening prompt.</li>
</ol>
<div class="co ws"><p class="co-t">The probe is not a turn</p><p>Neither the probe nor the Agent Setup Prompt is logged as a turn. Your opening prompt is always Turn 1.</p></div>
<p class="small muted">On Gemini, the team stresses that turning memory off is not enough on its own: clear the sidebar history too, as in <a href="#sxs-setup" data-ws="sxs">SxS setup steps</a>.</p>`
  });
})();
