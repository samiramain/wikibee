/* Ask WikiBee: a chat that answers questions about the Honeybee project from the hub's own pages.
   Claude searches and reads hub pages through two page tools and cites them; without Claude the box
   still returns the best-matching hub sections. Mounted by the "ask" page in content/hub.js. */
(function () {
  "use strict";
  var LS = "hb:ask", MAX_KEEP = 24, MAX_CTX = 8;
  var SUGGEST = [
    "Where does the State Probe go now?",
    "How many turns on a Default task?",
    "What goes in the Agent Setup Prompt?",
    "My mock link won't open. What do I do?",
    "How do I get later-turn files on a V2 task?",
    "What fails a task outright?"
  ];
  var ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
  var st = { history: load(), busy: false, ctl: null, live: null, ui: null, denied: false, raf: 0 };

  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(LS) || "[]");
      return Array.isArray(v) ? v.filter(function (t) { return t && (t.role === "user" || t.role === "assistant"); }) : [];
    } catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(LS, JSON.stringify(st.history.slice(-MAX_KEEP))); } catch (e) { /* storage blocked */ } }

  function rules() {
    return [
      "You are Ask WikiBee, the assistant inside WikiBee, a contributor hub for the Honeybee project on Outlier. Honeybee is a side-by-side AI evaluation project with three workflows: Honeybee Default (SxS), V2 and Agentic. You help contributors with anything about the project: rules, steps, accounts and hydration, tools, links, edge cases, quality checks and who to contact.",
      "",
      "How to answer:",
      "- Use only what the hub says. Each question comes with excerpts from the hub. If they aren't enough, search the hub with search_hub and read whole pages with read_page before answering (when those tools are available).",
      "- Never invent rules, numbers, links, dates, names or roles. If the hub doesn't cover something, say so plainly and suggest asking a QM, the daily thread or the War Room (page: contact).",
      "- Rules changed over time. Prefer the newest source: team updates dated later (for example the Updates as of 5 Dec page) replace older guide text where the hub says so. When the hub notes that sources disagree, say what each source says. The task's own instructions always come first.",
      "- Cite the hub pages you used as Markdown links to their ids, for example [Step 7 · Clean session](#v2-probe). Link only to ids in the catalog below, or to https links that appear in the hub.",
      "- Be direct and practical: lead with the answer, then short steps or bullets. Keep it brief unless asked for detail. Use **bold** for the key rule. Don't use tables.",
      "- Answer in the language the user writes in.",
      "- You can't see the user's task, account or screen. If the answer depends on the workflow (Default, V2, Agentic), website type (1p, 3p one-way, 3p two-way) or suite type (Traffic, Aspirational), give the difference or ask which one applies.",
      "",
      "Context: " + HB.ai.context(),
      "",
      "Page catalog (id | title | section):",
      HB.ai.catalog()
    ].join("\n");
  }
  function excerpts(q) {
    var hits = HB.ai.search(q, 7, 2);
    if (!hits.length) return "No hub sections matched this question.";
    return hits.map(function (c, i) { return "[" + (i + 1) + "] " + c.title + " › " + c.section + " (#" + c.id + ")\n" + c.text.slice(0, 1400); }).join("\n\n");
  }
  function makeTools(onAct) {
    return [
      {
        name: "search_hub",
        description: "Search every page of the WikiBee hub. Returns up to 6 matching sections, each with its page id, page title, section heading and text. Use it when the excerpts you were given don't answer the question.",
        inputSchema: { type: "object", properties: { query: { type: "string", description: "Keywords to search for, e.g. 'state probe same chat recorder'" } }, required: ["query"] },
        execute: function (input) {
          var q = String((input && input.query) || "").slice(0, 200);
          onAct({ t: "search", q: q });
          var hits = HB.ai.search(q, 6, 2);
          if (!hits.length) return "No matching sections.";
          return hits.map(function (c) { return { page_id: c.id, page_title: c.title, section: c.section, text: c.text.slice(0, 1500) }; });
        }
      },
      {
        name: "read_page",
        description: "Read one whole hub page by its id from the catalog (for example 'v2-probe' or 'contact'). Returns its title, section, summary, source and full text. Use it when a section excerpt isn't enough.",
        inputSchema: { type: "object", properties: { page_id: { type: "string", description: "A page id from the catalog" } }, required: ["page_id"] },
        execute: function (input) {
          var id = String((input && input.page_id) || "").trim().replace(/^#/, "");
          var pg = HB.ai.readPage(id, 14000);
          if (!pg) throw new Error("No hub page with id '" + id + "'. Use an id from the catalog.");
          onAct({ t: "read", id: pg.page_id });
          return pg;
        }
      }
    ];
  }

  /* ------------------------------------------------------------------ rendering */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function actsRow(acts) {
    var row = el("div", "ask-act");
    (acts || []).forEach(function (a) {
      if (a.t === "read" && HB.ai.pageExists(a.id)) {
        var l = el("a", "ask-tag", "Read: " + HB.ai.pageTitle(a.id)); l.href = "#" + a.id; row.appendChild(l);
      } else if (a.t === "search") row.appendChild(el("span", "ask-tag", "Searched: " + a.q));
    });
    return row;
  }
  function copyBtn(text) {
    var b = el("button", "btn sm ghost", "Copy"); b.type = "button";
    b.addEventListener("click", function () {
      var done = function (ok) { b.textContent = ok ? "Copied" : "Copy failed"; setTimeout(function () { b.textContent = "Copy"; }, 1600); };
      try { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    });
    return b;
  }
  function userMsg(t) { var m = el("div", "ask-msg me"); m.appendChild(el("div", "ask-b", t.content)); return m; }
  function aiMsg(t) {
    var m = el("div", "ask-msg ai"), b = el("div", "ask-b");
    if (t.local) {
      b.appendChild(el("p", null, HB.ai.kind() === "none" ? "Ask WikiBee needs Claude to write answers. These hub sections best match your question:" : "Claude isn't available for this page, so here are the hub sections that best match your question:"));
      var res = el("div", "ask-res");
      (t.hits || []).forEach(function (h) {
        if (!HB.ai.pageExists(h.id)) return;
        var a = el("a"); a.href = "#" + h.id; a.appendChild(el("b", null, h.title + " › " + h.section)); a.appendChild(el("span", null, h.snip)); res.appendChild(a);
      });
      if (!res.childNodes.length) res.appendChild(el("p", null, "Nothing in the hub matched. Try other words, or ask on the Who to contact page."));
      b.appendChild(res);
      if (HB.ai.kind() === "none") {
        var p = el("p", "ask-off"); p.appendChild(document.createTextNode("For written answers, open "));
        var l = el("a", null, "the Claude copy of WikiBee"); l.href = HB.ai.CLAUDE_COPY; l.target = "_blank"; l.rel = "noopener"; p.appendChild(l);
        p.appendChild(document.createTextNode(" or add an API key in the AI settings above.")); b.appendChild(p);
      }
    } else {
      if (t.content) b.innerHTML = HB.ai.md(t.content);
      if (t.truncated) b.appendChild(el("p", "ask-err", "The answer was cut short. Ask for less at a time."));
      if (t.error) b.appendChild(el("p", "ask-err", t.error));
    }
    m.appendChild(b);
    if (!t.local) { var row = actsRow(t.acts); if (t.content) row.appendChild(copyBtn(t.content)); m.appendChild(row); }
    return m;
  }
  function liveMsg() {
    var m = el("div", "ask-msg ai"), b = el("div", "ask-b");
    m.appendChild(b); m.appendChild(el("div", "ask-act"));
    st.ui.liveB = b; st.ui.liveAct = m.lastChild;
    paintLive(true);
    return m;
  }
  function paintLive(now) {
    if (!st.ui || !st.ui.liveB || !st.live) return;
    var draw = function () {
      st.raf = 0;
      if (!st.ui || !st.ui.liveB || !st.live) return;
      if (st.live.text) st.ui.liveB.innerHTML = HB.ai.md(st.live.text);
      else st.ui.liveB.innerHTML = '<span class="ask-think">' + (st.live.acts.length ? "Looking through the hub" : "Thinking") + ' <span class="ask-dots"><i></i><i></i><i></i></span></span>';
      var row = actsRow(st.live.acts); st.ui.liveAct.replaceWith(row); st.ui.liveAct = row;
      scrollEnd();
    };
    if (now) draw(); else if (!st.raf) st.raf = requestAnimationFrame(draw);
  }
  function scrollEnd() { var lg = st.ui && st.ui.log; if (lg) lg.scrollTop = lg.scrollHeight; }
  function renderAll() {
    var ui = st.ui; if (!ui || !ui.log.isConnected) return;
    ui.log.textContent = ""; ui.liveB = null; ui.liveAct = null;
    if (!st.history.length && !st.busy) {
      var intro = el("div", "ask-empty");
      intro.appendChild(el("p", null, "Ask about any rule, step or problem in the Honeybee project. Answers come from this hub's pages and link to them."));
      var chips = el("div", "ask-chips");
      SUGGEST.forEach(function (q) { var c = el("button", "ask-chip", q); c.type = "button"; c.addEventListener("click", function () { submit(q); }); chips.appendChild(c); });
      intro.appendChild(chips); ui.log.appendChild(intro);
    }
    st.history.forEach(function (t) { ui.log.appendChild(t.role === "user" ? userMsg(t) : aiMsg(t)); });
    if (st.busy) ui.log.appendChild(liveMsg());
    ui.stop.hidden = !st.busy; ui.send.disabled = st.busy;
    scrollEnd();
  }

  /* ------------------------------------------------------------------ asking */
  function submit(text) {
    text = String(text || "").trim();
    if (!text || st.busy) return;
    st.history.push({ role: "user", content: text.slice(0, 4000) }); save();
    if (st.ui) st.ui.input.value = "";
    st.busy = true; st.live = { text: "", acts: [] }; renderAll();
    HB.ai.detect().then(function () {
      if (HB.ai.kind() === "none" || st.denied) return answerLocal(text);
      return answerAI(text);
    });
  }
  function answerLocal(q) {
    var hits = HB.ai.search(q, 6, 2).map(function (h) { return { id: h.id, title: h.title, section: h.section, snip: HB.ai.snippet(h.text, q) }; });
    st.history.push({ role: "assistant", local: true, content: "", hits: hits });
    finish();
  }
  function answerAI(q) {
    st.ctl = new AbortController();
    var past = st.history.filter(function (t) { return !t.local && !t.error; });
    var prevQ = ""; for (var i = past.length - 2; i >= 0; i--) { if (past[i].role === "user") { prevQ = past[i].content; break; } }
    var rq = q.split(/\s+/).length < 7 && prevQ ? prevQ + " " + q : q;
    var turns = past.slice(0, -1).slice(-MAX_CTX).map(function (t) { return { role: t.role, content: t.content.slice(0, 4000) }; });
    while (turns.length && turns[0].role !== "user") turns.shift();
    turns.push({ role: "user", content: "Question: " + q + "\n\nHub excerpts that may help (found by searching the hub; not all may be relevant):\n\n" + excerpts(rq) });
    var live = st.live;
    function onAct(a) { live.acts.push(a); paintLive(); }
    HB.ai.run({
      system: rules(), turns: turns, purpose: "ask", signal: st.ctl.signal, tools: makeTools(onAct),
      onText: function (u) { live.text = u.text; paintLive(); }
    }).then(function (r) {
      st.history.push({ role: "assistant", content: r.text, acts: live.acts, truncated: !!r.truncated });
    }, function (e) {
      var kept = e && e.code !== "refused" ? (e.text || "") : "";
      if (HB.ai.fatal(e)) st.denied = true;
      st.history.push({ role: "assistant", content: kept, acts: live.acts, error: e && e.code === "cancelled" ? "Stopped." : HB.ai.errorText(e) });
    }).then(finish);
  }
  function finish() { st.busy = false; st.ctl = null; st.live = null; save(); renderAll(); }

  /* ------------------------------------------------------------------ mount */
  function mount(root) {
    var box = root.querySelector("[data-ask-root]"); if (!box) return;
    box.innerHTML =
      '<div class="ask"><div class="ask-head"><span class="ask-ic" aria-hidden="true">' + ICON + '</span>' +
      '<div class="ask-ht"><b>Ask WikiBee</b><span class="ask-sub">Answers from the pages of this hub, with links to them.</span></div>' +
      '<button class="btn sm ghost" type="button" data-a="new">New chat</button></div>' +
      '<div class="aie" data-a="engine"></div>' +
      '<div class="ask-log" data-a="log" aria-live="polite"></div>' +
      '<form class="ask-form" data-a="form"><textarea class="ask-in" data-a="in" rows="2" maxlength="4000" placeholder="Ask anything about Honeybee: rules, steps, links, edge cases…" aria-label="Your question"></textarea>' +
      '<div class="ask-row"><span class="ask-hint">Enter to send · Shift+Enter for a new line</span>' +
      '<button class="btn sm" type="button" data-a="stop" hidden>Stop</button><button class="btn pri sm" type="submit" data-a="send">Ask</button></div></form></div>' +
      '<p class="ask-note">AI answers can be wrong. Check the linked pages, and follow your task\'s own instructions first.</p>';
    var q = function (s) { return box.querySelector('[data-a="' + s + '"]'); };
    st.ui = { log: q("log"), input: q("in"), send: q("send"), stop: q("stop") };
    HB.ai.engineCard(q("engine"), "ask", function () { renderAll(); });
    q("form").addEventListener("submit", function (e) { e.preventDefault(); submit(st.ui.input.value); });
    st.ui.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(st.ui.input.value); }
    });
    st.ui.stop.addEventListener("click", function () { if (st.ctl) st.ctl.abort(); });
    q("new").addEventListener("click", function () { if (st.ctl) st.ctl.abort(); st.history = []; save(); renderAll(); st.ui.input.focus(); });
    renderAll();
  }
  HB.ask = { mount: mount };
})();
