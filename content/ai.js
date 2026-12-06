/* WikiBee AI layer, shared by Ask WikiBee (content/ask.js) and a private Toolkit page:
   the hub's own pages as a searchable knowledge base, two ways to reach Claude, file reading,
   and safe rendering of model output.

   Engines
   - "claude": in the Claude copy of the hub, the artifact runtime's `sample` capability asks Claude on the
     viewer's own Claude account. The copy declares capabilities: {sample: {}, downloads: true}.
   - "api": anywhere else, an Anthropic API key the viewer enters (kept in this browser only) calls the
     Messages API through the official TypeScript SDK, loaded from jsDelivr.
   Everything Claude writes is untrusted: it is escaped before it reaches the page. */
(function () {
  "use strict";
  var MODEL = "claude-opus-5-5";
  var SDK_URL = "https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.12.0/+esm";
  var PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  var PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  var CLAUDE_COPY = "https://claude.ai/artifact/PMA3UFQwJWh8mgH1T55joo";
  var KEY = "hb:ai-key";

  /* ------------------------------------------------------------------ text helpers */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clean(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function htmlToText(html) {
    var t = document.createElement("template"); t.innerHTML = String(html || ""); return clean(t.content.textContent);
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEMPLATE: 1, INPUT: 1, BUTTON: 1, SELECT: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  var INLINE = { A: 1, ABBR: 1, B: 1, BR: 1, CODE: 1, EM: 1, I: 1, KBD: 1, MARK: 1, S: 1, SMALL: 1, SPAN: 1, STRONG: 1, SUB: 1, SUP: 1, U: 1, IMG: 1, LABEL: 1, TIME: 1, Q: 1 };
  function skipEl(n) { return SKIP[n.tagName] || String(n.tagName).toLowerCase() === "svg" || (n.classList && n.classList.contains("btn")); }
  function inlineText(el) {
    var out = "";
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) out += n.nodeValue;
      else if (n.nodeType === 1 && !skipEl(n)) {
        if (n.tagName === "IMG") out += " [image: " + (n.getAttribute("alt") || "") + "] ";
        else if (n.tagName === "BR") out += " ";
        else if (n.tagName === "UL" || n.tagName === "OL") out += " ";
        else out += inlineText(n);
      }
    });
    return out;
  }
  /* Readable lines from a DOM tree: headings as "## ", list items as "- ", table rows as "a | b". */
  function walk(el, lines) {
    var buf = "";
    function flush() { var t = clean(buf); if (t) lines.push(t); buf = ""; }
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { buf += n.nodeValue; return; }
      if (n.nodeType !== 1 || skipEl(n)) return;
      var tag = n.tagName;
      if (INLINE[tag]) { buf += tag === "IMG" ? " [image: " + (n.getAttribute("alt") || "") + "] " : inlineText(n); return; }
      flush();
      if (/^H[1-6]$/.test(tag)) { var h = clean(n.textContent); if (h) lines.push("## " + h); }
      else if (tag === "TR") {
        var cells = [];
        n.querySelectorAll("th,td").forEach(function (c) { var v = clean(inlineText(c)); if (v) cells.push(v); });
        if (cells.length) lines.push(cells.join(" | "));
      } else if (tag === "LI") {
        var li = clean(inlineText(n)); if (li) lines.push("- " + li);
        n.querySelectorAll(":scope > ul, :scope > ol").forEach(function (l) { walk(l, lines); });
      } else if (tag === "DT") { var dt = clean(n.textContent); if (dt) lines.push(dt + ":"); }
      else if (tag === "P" || tag === "DD" || tag === "FIGCAPTION" || tag === "PRE" || tag === "BLOCKQUOTE") {
        var tx = clean(tag === "PRE" ? n.textContent : inlineText(n));
        if (tx) lines.push(n.classList && n.classList.contains("co-t") ? "[" + tx + "]" : tx);
        if (tag !== "PRE") n.querySelectorAll(":scope > ul, :scope > ol").forEach(function (l) { walk(l, lines); });
      } else walk(n, lines);
    });
    flush();
  }

  /* ------------------------------------------------------------------ the hub as a knowledge base */
  var STOP = {};
  ("a about above after again all also am an and any are as at be been before being below between both but by can could did do " +
   "does doing down during each few for from further had has have having here how i if in into is it its itself just me more most " +
   "my no nor not now of off on once only or other our out over own same should so some such than that the their them then there " +
   "these they this those through to too under until up very was we were what when where which while who whom why will with would " +
   "you your yours get got use used using").split(" ").forEach(function (w) { STOP[w] = 1; });
  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 3 && /[^s]s$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function toks(s) {
    var out = [];
    String(s || "").toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9.]+/).forEach(function (w) {
      w = w.replace(/^\.+|\.+$/g, "");
      if (!w || STOP[w] || (w.length < 2 && !/\d/.test(w))) return;
      out.push(stem(w));
    });
    return out;
  }
  function tf(list, map, weight) { list.forEach(function (t) { map[t] = (map[t] || 0) + weight; }); }

  var KB = null;
  function sxsStatus() { return (HB.status && HB.status.sxs) || ""; }
  function pageLines(p) {
    var t = document.createElement("template"); t.innerHTML = p.body || "";
    var root = t.content, st = sxsStatus();
    root.querySelectorAll("[data-when]").forEach(function (el) { if (st && el.getAttribute("data-when") !== st) el.remove(); });
    root.querySelectorAll("[data-status-text]").forEach(function (el) {
      var k = el.getAttribute("data-status-text"); if (HB.status && HB.status[k]) el.textContent = HB.status[k];
    });
    var lines = []; walk(root, lines); return lines;
  }
  function wsName(p) { var w = HB.ws && HB.ws[p.ws]; return (w && w.name) || p.ws; }
  function kb() {
    if (KB) return KB;
    var pages = HB.pages.filter(function (p) { return p.id !== "ask" && p.id !== "magic" && !p.hidden; });
    var chunks = [], byId = {};
    pages.forEach(function (p) {
      var lines = pageLines(p), sec = "Overview", buf = [htmlToText(p.lede)];
      byId[p.id] = { p: p, lines: lines };
      function push() {
        var text = buf.filter(Boolean).join("\n").trim(); if (!text) return;
        for (var i = 0; i < text.length; i += 1300) {
          chunks.push({ id: p.id, title: p.title, ws: p.ws, section: sec, text: text.slice(i, i + 1600) });
          if (text.length - i <= 1600) break;
        }
      }
      lines.forEach(function (l) { if (l.indexOf("## ") === 0) { push(); sec = l.slice(3); buf = []; } else buf.push(l); });
      push();
    });
    var df = {}, total = 0;
    chunks.forEach(function (c) {
      var m = {}, p = byId[c.id].p;
      tf(toks(c.text), m, 1); tf(toks(c.title + " " + (p.nav || "")), m, 3); tf(toks(c.section), m, 2); tf(toks(p.keywords), m, 0.5);
      c.tf = m; c.len = 0; for (var k in m) { c.len += m[k]; df[k] = (df[k] || 0) + 1; }
      total += c.len;
    });
    KB = { chunks: chunks, byId: byId, df: df, avg: total / Math.max(1, chunks.length), n: chunks.length };
    return KB;
  }
  /* BM25 over page sections, at most `perPage` sections from one page. */
  function search(q, n, perPage) {
    var K = kb(), qt = toks(q), seen = {}, uniq = [];
    qt.forEach(function (t) { if (!seen[t]) { seen[t] = 1; uniq.push(t); } });
    if (!uniq.length) return [];
    var ql = clean(q).toLowerCase(), scored = [];
    K.chunks.forEach(function (c) {
      var s = 0;
      uniq.forEach(function (t) {
        var f = c.tf[t]; if (!f) return;
        var idf = Math.log(1 + (K.n - K.df[t] + 0.5) / (K.df[t] + 0.5));
        s += idf * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * c.len / K.avg));
      });
      if (s > 0 && ql.length > 8 && c.text.toLowerCase().indexOf(ql) >= 0) s += 3;
      if (s > 0) scored.push({ c: c, s: s });
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    var out = [], per = {};
    for (var i = 0; i < scored.length && out.length < (n || 6); i++) {
      var c = scored[i].c; per[c.id] = (per[c.id] || 0) + 1;
      if (per[c.id] > (perPage || 2)) continue;
      out.push(c);
    }
    return out;
  }
  function snippet(text, q, len) {
    len = len || 220;
    var low = text.toLowerCase(), at = -1;
    toks(q).some(function (t) { var i = low.indexOf(t); if (i >= 0) { at = i; return true; } return false; });
    var start = Math.max(0, at - 60), s = text.slice(start, start + len).replace(/\s+/g, " ");
    return (start > 0 ? "…" : "") + s + (start + len < text.length ? "…" : "");
  }
  function readPage(id, max) {
    var e = kb().byId[String(id || "").replace(/^#/, "")];
    if (!e) return null;
    var p = e.p, text = e.lines.join("\n");
    max = max || 14000;
    return {
      page_id: p.id, title: p.title, section: wsName(p) + " › " + (p.group || ""),
      summary: htmlToText(p.lede), source: htmlToText(p.srcNote || p.src || ""),
      text: text.length > max ? text.slice(0, max) + "\n[… cut for length]" : text
    };
  }
  function catalog() {
    return HB.pages.filter(function (p) { return p.id !== "ask" && p.id !== "magic" && !p.hidden; }).map(function (p) {
      return p.id + " | " + p.title + " | " + wsName(p) + " › " + (p.group || "");
    }).join("\n");
  }
  function pageExists(id) { return HB.pages.some(function (p) { return p.id === id; }); }
  function pageTitle(id) { var p = HB.pages.filter(function (x) { return x.id === id; })[0]; return p ? p.title : id; }
  function context() {
    var s = HB.status || {};
    return "Today is " + new Date().toISOString().slice(0, 10) + ". The hub was last updated " + (s.updated || "recently") +
      ". Honeybee SxS status: " + (s.sxs || "unknown") + (s.asOf ? " (as of " + s.asOf + ")" : "") +
      (s.threadDate ? ". Latest daily thread: " + s.threadDate : "") + ".";
  }

  /* ------------------------------------------------------------------ safe Markdown subset */
  function inline(s) {
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    s = s.replace(/\[([^\]]+)\]\((#[a-z0-9-]+|https:\/\/[^\s)]+)\)/g, function (m, label, href) {
      if (href.charAt(0) === "#") return pageExists(href.slice(1)) ? '<a href="' + href + '">' + label + "</a>" : label;
      return '<a href="' + href + '" target="_blank" rel="noopener">' + label + "</a>";
    });
    return s;
  }
  function md(src) {
    var lines = esc(src).replace(/\r/g, "").split("\n"), html = [], list = null, para = [];
    function flushP() { if (para.length) { html.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } }
    function closeL() { if (list) { html.push("</" + list + ">"); list = null; } }
    lines.forEach(function (raw) {
      var l = raw.trim(), m;
      if (!l) { flushP(); closeL(); return; }
      if ((m = l.match(/^#{1,6}\s+(.*)$/))) { flushP(); closeL(); html.push("<h4>" + inline(m[1]) + "</h4>"); return; }
      if ((m = l.match(/^[-*•]\s+(.*)$/))) { flushP(); if (list !== "ul") { closeL(); html.push("<ul>"); list = "ul"; } html.push("<li>" + inline(m[1]) + "</li>"); return; }
      if ((m = l.match(/^(\d+)[.)]\s+(.*)$/))) { flushP(); if (list !== "ol") { closeL(); html.push("<ol>"); list = "ol"; } html.push("<li>" + inline(m[2]) + "</li>"); return; }
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(l)) { flushP(); closeL(); return; }
      closeL(); para.push(l);
    });
    flushP(); closeL();
    return html.join("");
  }

  /* ------------------------------------------------------------------ engines */
  var eng = { sample: null, tools: false, maxBytes: 0, images: null, ready: null, done: false };
  function inClaude() { return !!(window.claude && typeof window.claude.use === "function"); }
  function detect() {
    if (eng.ready) return eng.ready;
    eng.ready = new Promise(function (res) {
      function resolve(v) { eng.done = true; res(v); }
      if (!inClaude()) { resolve(eng); return; }
      var p; try { p = window.claude.use("sample"); } catch (e) { resolve(eng); return; }
      Promise.resolve(p).then(function (s) {
        if (!s) { resolve(eng); return; }
        eng.sample = s;
        var lim = typeof s.limits === "function" ? Promise.resolve().then(function () { return s.limits(); }).catch(function () { return null; }) : Promise.resolve(null);
        lim.then(function (l) { eng.tools = !!(l && l.tools); eng.maxBytes = l && typeof l.maxPromptBytes === "number" ? l.maxPromptBytes : 0; eng.images = l && l.images && l.images.maxCount ? l.images : null; resolve(eng); });
      }, function () { resolve(eng); });
    });
    return eng.ready;
  }
  function getKey() { try { return sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function setKey(k, remember) {
    try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); if (k) (remember ? localStorage : sessionStorage).setItem(KEY, k); } catch (e) { /* storage blocked */ }
  }
  function keyRemembered() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  function kind() { return eng.sample ? "claude" : (getKey() ? "api" : "none"); }
  function engineLabel(purpose) {
    var k = kind();
    if (k === "claude") return purpose === "deep" ? "Claude in this page · Opus 5.5 only · highest effort" : "Claude in this page · your Claude plan";
    if (k === "api") return purpose === "deep" ? "Anthropic API · Opus 5.5 only · max effort · 1M context" : "Anthropic API · Opus 5.5";
    return "No AI engine";
  }
  function parseJSON(t) {
    if (typeof t !== "string") return undefined;
    try { return JSON.parse(t); } catch (e) { /* try the fenced or braced part */ }
    var m = t.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (m) { try { return JSON.parse(m[1]); } catch (e) { /* fall through */ } }
    var a = t.indexOf("{"), b = t.lastIndexOf("}");
    if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { /* none */ } }
    return undefined;
  }
  /* QC calls (deep review, reading in parts, verification) run on Opus 5.5 only, at the highest effort each engine accepts. */
  var QC = { deep: 1, read: 1, verify: 1 };
  function runSample(o) {
    var input = [{ role: "user", content: o.system }].concat(o.turns);
    var opt = { cache: false };
    if (o.onText) opt.onText = o.onText;
    if (o.signal) opt.signal = o.signal;
    if (QC[o.purpose]) { opt.model = MODEL; opt.modelTier = "complex"; opt.effort = "high"; }
    else opt.modelTier = "default";
    if (o.tools && o.tools.length && eng.tools) opt.tools = o.tools;
    if (o.images && o.images.length && eng.images) opt.images = o.images.slice(0, eng.images.maxCount);
    if (QC[o.purpose]) {
      /* The plain call reports which model answered (the JSON call doesn't), so anything but Opus 5.5 is set aside. */
      return eng.sample(input, opt).then(function (r) {
        if (r.modelApplied !== MODEL) throw { code: "not_opus", message: "Answered by " + (r.modelApplied || "the " + (r.modelTierApplied || "fallback") + " tier"), text: r.text };
        if (r.truncated) throw { code: "invalid_json", message: "The reply was cut short.", text: r.text };
        var res = { text: r.text, truncated: false, engine: "claude", model: r.modelApplied };
        if (o.json) {
          var d = parseJSON(r.text);
          if (d === undefined) throw { code: "invalid_json", message: "The reply held no JSON.", text: r.text };
          res.data = d;
        }
        return res;
      });
    }
    if (o.json) return eng.sample.json(input, opt).then(function (d) { return { data: d, engine: "claude" }; });
    return eng.sample(input, opt).then(function (r) { return { text: r.text, truncated: r.truncated, engine: "claude" }; });
  }
  function blobB64(b) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { var u = String(fr.result || ""); res(u.slice(u.indexOf(",") + 1)); };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsDataURL(b);
    });
  }
  var sdkP = null;
  function sdk() {
    if (!sdkP) {
      sdkP = import(SDK_URL).then(function (m) { return m.default || m.Anthropic; });
      sdkP.catch(function () { sdkP = null; });
    }
    return sdkP;
  }
  function mergeTurns(turns) {
    var out = [];
    turns.forEach(function (t) {
      var last = out[out.length - 1];
      if (last && last.role === t.role) last.content += "\n\n" + t.content;
      else out.push({ role: t.role, content: t.content });
    });
    return out;
  }
  function runApi(o) {
    var qc = !!QC[o.purpose], imgs = (o.images || []).slice(0, 100);
    return sdk().then(null, function () { throw { code: "sdk_unavailable", message: "The Anthropic SDK could not be loaded." }; }).then(function (Anthropic) {
      return Promise.all(imgs.map(blobB64)).then(function (b64) { return { Anthropic: Anthropic, b64: b64 }; });
    }).then(function (x) {
      var Anthropic = x.Anthropic, client = new Anthropic({ apiKey: getKey(), dangerouslyAllowBrowser: true });
      var messages = mergeTurns(o.turns);
      if (x.b64.length) {
        var last = messages[messages.length - 1];
        last.content = x.b64.map(function (d, i) { return { type: "image", source: { type: "base64", media_type: imgs[i].type || "image/jpeg", data: d } }; })
          .concat([{ type: "text", text: last.content }]);
      }
      var params = {
        model: MODEL,
        max_tokens: qc ? 128000 : 16000,
        thinking: { type: "adaptive" },
        output_config: { effort: qc ? "max" : "medium" },
        system: [{ type: "text", text: o.system, cache_control: { type: "ephemeral" } }],
        messages: messages
      };
      if (!qc) { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }   // the QC never falls back to another model
      var stream = client.beta.messages.stream(params);
      if (o.signal) {
        if (o.signal.aborted) stream.abort();
        else o.signal.addEventListener("abort", function () { stream.abort(); }, { once: true });
      }
      var acc = "";
      stream.on("text", function (delta) { acc += delta; if (o.onText) { try { o.onText({ text: acc, delta: delta }); } catch (e) { /* UI only */ } } });
      return stream.finalMessage().then(function (msg) {
        if (msg.stop_reason === "refusal") throw { code: "refused", message: "Claude declined this request." };
        if (qc && String(msg.model || MODEL).indexOf(MODEL) !== 0) throw { code: "not_opus", message: "Answered by " + msg.model };
        var text = (msg.content || []).filter(function (b) { return b.type === "text"; }).map(function (b) { return b.text; }).join("");
        var res = { text: text, truncated: msg.stop_reason === "max_tokens", engine: "api" };
        if (o.json) {
          var d = parseJSON(text);
          if (d === undefined) throw { code: "invalid_json", message: "The reply held no JSON.", text: text };
          res.data = d;
        }
        return res;
      }, function (err) {
        if (err && err.code) throw err;
        var code = "upstream_error";
        if (o.signal && o.signal.aborted) code = "cancelled";
        else if (Anthropic.APIUserAbortError && err instanceof Anthropic.APIUserAbortError) code = "cancelled";
        else if (Anthropic.AuthenticationError && err instanceof Anthropic.AuthenticationError) code = "auth";
        else if (Anthropic.PermissionDeniedError && err instanceof Anthropic.PermissionDeniedError) code = "auth";
        else if (Anthropic.RateLimitError && err instanceof Anthropic.RateLimitError) code = "rate_limited";
        else if (Anthropic.BadRequestError && err instanceof Anthropic.BadRequestError) code = "invalid_request";
        else if (Anthropic.APIConnectionError && err instanceof Anthropic.APIConnectionError) code = "connection";
        throw { code: code, message: (err && err.message) || "API error", text: acc || undefined };
      });
    });
  }
  /* o: {system, turns, onText, signal, tools, purpose: "ask"|"deep", json} */
  function run(o) {
    return detect().then(function () {
      var k = kind();
      if (k === "claude") return runSample(o);
      if (k === "api") return runApi(o);
      throw { code: "no_engine", message: "No AI engine" };
    });
  }
  var ERR = {
    cancelled: "Stopped.",
    not_granted: "Claude isn't allowed for this page. You can allow it from the page's Permissions menu, then try again.",
    sampling_disabled: "Claude isn't available for this account or organization.",
    not_declared: "This copy of the hub can't use Claude.",
    capability_disabled: "Claude can't be used in this view.",
    capability_removed: "Claude can't be used in this view.",
    rate_limited: "Too many requests, or you've reached your usage limit. Wait a bit, then try again.",
    session_expired: "Your Claude session expired. Sign in again, then try again.",
    refused: "Claude declined this request. Try rephrasing it or sending less material.",
    empty_completion: "No answer came back. Try asking more simply.",
    prompt_too_large: "That's too much text at once. Send less material, or start a new chat.",
    invalid_json: "The reply couldn't be read as a report. Try running it again.",
    tools_unavailable: "Search tools aren't available in this view. Try again.",
    auth: "The API key was rejected. Check it in the AI settings above.",
    sdk_unavailable: "The Anthropic SDK couldn't be loaded. Check your connection, then try again.",
    connection: "Couldn't reach the Anthropic API. Check your connection, then try again.",
    invalid_request: "The request was rejected as invalid. Try sending less material.",
    no_engine: "No AI engine is set up here. Open the Claude copy, or add an API key in the AI settings.",
    not_opus: "Opus 5.5 didn't answer this call (Claude used another model, or this Claude app couldn't confirm the model), so the result was set aside: the QC accepts only Opus 5.5. Try again later, in an up-to-date browser or app, or use the API option.",
    upstream_error: "Something went wrong on the way. Try again."
  };
  function errorText(e) { return ERR[(e && e.code) || "upstream_error"] || ERR.upstream_error; }
  function fatal(e) { return !!e && /^(not_granted|sampling_disabled|not_declared|capability_disabled|capability_removed)$/.test(e.code); }

  /* ------------------------------------------------------------------ files */
  var pdfP = null;
  function loadPdf() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (!pdfP) {
      pdfP = new Promise(function (res, rej) {
        var s = document.createElement("script"); s.src = PDFJS; s.async = true;
        s.onload = function () {
          if (!window.pdfjsLib) { rej(new Error("pdf.js missing")); return; }
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; res(window.pdfjsLib);
        };
        s.onerror = function () { rej(new Error("pdf.js failed to load")); };
        document.head.appendChild(s);
      });
      pdfP.catch(function () { pdfP = null; });
    }
    return pdfP;
  }
  function pdfText(file) {
    return Promise.all([loadPdf(), file.arrayBuffer()]).then(function (r) {
      return r[0].getDocument({ data: new Uint8Array(r[1]) }).promise.then(function (doc) {
        var n = Math.min(doc.numPages, 1000), out = [], i = 0;
        function next() {
          if (++i > n) return out.join("\n\n") + (doc.numPages > n ? "\n[… " + (doc.numPages - n) + " more pages not read]" : "");
          return doc.getPage(i).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
            var rows = [], line = "", lastY = null;
            tc.items.forEach(function (it) {
              var y = it.transform ? it.transform[5] : null;
              if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) { rows.push(line); line = ""; }
              line += it.str; if (it.hasEOL) { rows.push(line); line = ""; }
              lastY = y;
            });
            rows.push(line);
            out.push("[Page " + i + "]\n" + rows.map(function (x) { return x.replace(/\s+/g, " ").trim(); }).filter(Boolean).join("\n"));
            return next();
          });
        }
        return next();
      });
    });
  }
  function htmlFileText(t) {
    var d = new DOMParser().parseFromString(String(t), "text/html");
    var lines = []; if (d.body) walk(d.body, lines);
    var title = d.title ? "Page title: " + clean(d.title) + "\n" : "";
    return title + lines.join("\n");
  }
  /* trajectory.json and other JSON: find conversation arrays (objects with a `role`), summarize them, keep a transcript. */
  function jsonText(name, raw) {
    var data;
    try { data = JSON.parse(raw); } catch (e) { return { kind: "JSON (invalid)", text: String(raw).slice(0, 4000000), note: "Not valid JSON: sent as text" }; }
    var convos = [], models = {}, urls = {}, times = [];
    (function visit(v, path, depth) {
      if (depth > 12 || v == null) return;
      if (Array.isArray(v)) {
        var withRole = v.filter(function (x) { return x && typeof x === "object" && typeof x.role === "string"; });
        if (withRole.length >= 1 && withRole.length >= v.length / 2) convos.push({ path: path || "(root)", items: withRole });
        v.forEach(function (x, i) { visit(x, path + "[" + i + "]", depth + 1); });
        return;
      }
      if (typeof v === "object") {
        Object.keys(v).forEach(function (k) {
          var x = v[k];
          if (typeof x === "string") {
            if (/model/i.test(k) && x.length < 80) models[x] = 1;
            if (/^https:\/\//.test(x) && x.length < 400) urls[x] = 1;
            if (/(time|date|_at|ts)$/i.test(k) && x.length < 40) times.push(x);
          } else if (typeof x === "number" && /(time|_at|ts)$/i.test(k)) times.push(String(x));
          visit(x, path ? path + "." + k : k, depth + 1);
        });
      }
    })(data, "", 0);
    function contentOf(m) {
      var c = m.content != null ? m.content : (m.text != null ? m.text : (m.message != null ? m.message : m.parts));
      if (typeof c === "string") return c;
      if (Array.isArray(c)) return c.map(function (p) { return typeof p === "string" ? p : (p && (p.text || p.content || "")) || ""; }).join("\n");
      if (c && typeof c === "object") return c.text || JSON.stringify(c).slice(0, 2000);
      return "";
    }
    var lines = [];
    if (convos.length) {
      convos.sort(function (a, b) { return b.items.length - a.items.length; });
      convos.slice(0, 3).forEach(function (cv, ci) {
        var counts = {};
        cv.items.forEach(function (m) { counts[m.role] = (counts[m.role] || 0) + 1; });
        lines.push("Conversation " + (ci + 1) + " at " + cv.path + ": " + Object.keys(counts).map(function (r) { return counts[r] + " " + r; }).join(", "));
        cv.items.forEach(function (m, i) {
          var meta = [m.model, m.timestamp || m.time || m.created_at || m.sent_at].filter(Boolean).join(" · ");
          var body = contentOf(m).replace(/\s+\n/g, "\n").trim();
          if (body.length > 60000) body = body.slice(0, 60000) + " [… cut]";
          lines.push("[" + (i + 1) + "] " + m.role + (meta ? " (" + meta + ")" : "") + ": " + body);
        });
      });
    }
    var head = "JSON file " + name + ". " +
      (convos.length ? "Found " + convos.length + " conversation list(s). " : "No conversation list found. ") +
      (Object.keys(models).length ? "Models named: " + Object.keys(models).slice(0, 12).join(", ") + ". " : "") +
      (times.length ? "Timestamps from " + times[0] + " to " + times[times.length - 1] + ". " : "") +
      (Object.keys(urls).length ? "Links: " + Object.keys(urls).slice(0, 20).join(" ") + ". " : "");
    var body = convos.length ? lines.join("\n") : JSON.stringify(data, null, 1);
    return { kind: convos.length ? "Trajectory JSON" : "JSON", text: head + "\n" + body };
  }
  function readOne(f) {
    var name = f.name || "file", ext = (name.split(".").pop() || "").toLowerCase();
    function done(o) { o.name = name; o.size = f.size; o.text = String(o.text || ""); o.chars = o.text.length; return o; }
    if (f.size > 30 * 1024 * 1024) return Promise.resolve({ name: name, size: f.size, error: "Over 30 MB" });
    if (ext === "pdf" || f.type === "application/pdf") {
      return pdfText(f).then(function (t) { return done({ kind: "PDF", text: t }); },
        function () { return { name: name, size: f.size, error: "This PDF couldn't be read here. Paste its text instead." }; });
    }
    if (ext === "json" || f.type === "application/json") return f.text().then(function (t) { return done(jsonText(name, t)); });
    if (/^(html?|xhtml)$/.test(ext) || f.type === "text/html") return f.text().then(function (t) { return done({ kind: "HTML", text: htmlFileText(t) }); });
    if (/^(mhtml|mht)$/.test(ext)) return Promise.resolve({ name: name, size: f.size, error: "Save the page as PDF or HTML instead of MHTML." });
    if (/^(txt|md|markdown|csv|tsv|log|text|yaml|yml)$/.test(ext) || /^text\//.test(f.type)) return f.text().then(function (t) { return done({ kind: ext.toUpperCase() || "Text", text: t }); });
    return Promise.resolve({ name: name, size: f.size, error: "Unsupported type. Use PDF, JSON, HTML or text." });
  }
  function readFiles(list) { return Promise.all(Array.prototype.slice.call(list || []).map(readOne)); }
  function bytes(s) { try { return new TextEncoder().encode(s).length; } catch (e) { return String(s).length * 2; } }

  /* ------------------------------------------------------------------ the engine card shown on both pages */
  function engineCard(box, purpose, onChange) {
    function render() {
      var k = kind(), html;
      if (k === "claude") {
        html = '<div class="aie-row"><span class="aie-dot on"></span><b>' + esc(engineLabel(purpose)) + '</b></div>' +
          '<p class="aie-p">Uses your own Claude plan. The first ' + (purpose === "deep" ? "run" : "question") + ' asks you to allow it.' +
          (purpose === "deep" ? " Every call runs on Opus 5.5 at the highest effort a page can request here (high: Claude pages can't ask for more), and a reply from any other model is set aside. One call carries about 250,000 characters, so longer files are read in parts first. Max effort and the full 1M-token window need the API option on the website version." : "") + "</p>";
      } else if (inClaude() && !eng.done) {
        html = '<div class="aie-row"><span class="aie-dot"></span><b>Connecting to Claude…</b></div>';
      } else {
        var has = !!getKey();
        html = '<div class="aie-row"><span class="aie-dot' + (has ? " on" : " off") + '"></span><b>' + esc(has ? engineLabel(purpose) : "AI needs Claude") + "</b></div>" +
          '<p class="aie-p">' + (has ? "Your API key is set for this browser" + (keyRemembered() ? " (remembered on this device)" : " (until you close the tab)") + ". Calls are billed to your Anthropic Console account." + (purpose === "deep" ? " Every call runs on Opus 5.5 at max effort, with no fallback to another model, and reads up to its 1M-token window in each pass, so a large task can use several hundred thousand tokens per pass." : "") :
            'Two ways: open the <a href="' + CLAUDE_COPY + '" target="_blank" rel="noopener">Claude copy of WikiBee</a>, which uses your Claude plan, or add an Anthropic API key here.') + "</p>" +
          '<details class="aie-key"' + (has ? "" : "") + '><summary>' + (has ? "Change or remove the API key" : "Use an Anthropic API key") + "</summary>" +
          '<p class="aie-p">The key stays in this browser and goes only to api.anthropic.com. Anyone using this browser profile could use it, so don\'t do this on a shared computer.</p>' +
          '<div class="aie-form"><input type="password" class="aie-in" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" aria-label="Anthropic API key">' +
          '<label class="aie-rem"><input type="checkbox"> Remember on this device</label>' +
          '<button class="btn sm pri" type="button" data-k="save">Save key</button>' + (has ? '<button class="btn sm" type="button" data-k="del">Remove key</button>' : "") + "</div></details>";
      }
      box.innerHTML = html;
      var save = box.querySelector('[data-k="save"]'), del = box.querySelector('[data-k="del"]');
      if (save) save.addEventListener("click", function () {
        var v = clean(box.querySelector(".aie-in").value);
        if (!/^sk-ant-/.test(v)) { box.querySelector(".aie-in").setCustomValidity("An Anthropic API key starts with sk-ant-"); box.querySelector(".aie-in").reportValidity(); return; }
        setKey(v, box.querySelector(".aie-rem input").checked); render(); if (onChange) onChange();
      });
      if (del) del.addEventListener("click", function () { setKey(""); render(); if (onChange) onChange(); });
    }
    render();
    detect().then(function () { render(); if (onChange) onChange(); });
    return { render: render };
  }

  HB.ai = {
    MODEL: MODEL, CLAUDE_COPY: CLAUDE_COPY,
    esc: esc, md: md, clean: clean, kb: kb, search: search, snippet: snippet, readPage: readPage, catalog: catalog,
    pageExists: pageExists, pageTitle: pageTitle, context: context,
    detect: detect, kind: kind, engineLabel: engineLabel, run: run, errorText: errorText, fatal: fatal, parseJSON: parseJSON,
    readFiles: readFiles, bytes: bytes, engineCard: engineCard,
    maxPromptBytes: function () { return eng.maxBytes || 262144; },
    imageLimits: function () { return eng.images; },
    tools: function () { return !!eng.tools; }
  };
})();
