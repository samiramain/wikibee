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
  /* The API takes at most 32 MB a request. When one call's images would pass about 24 MB once base64-encoded,
     each is redrawn smaller by the same factor until they fit, so every image the prompt lists still goes with the call. */
  var API_IMG_B64 = 24 * 1048576;
  function fitImages(imgs, pass) {
    function total(list) { return list.reduce(function (n, b) { return n + Math.ceil((b.size || 0) / 3) * 4; }, 0); }
    var t = total(imgs);
    if (t <= API_IMG_B64 || pass >= 3 || typeof createImageBitmap !== "function") return Promise.resolve(imgs);
    var f = Math.sqrt(API_IMG_B64 / t) * 0.9;
    return Promise.all(imgs.map(function (b) {
      return createImageBitmap(b).then(function (bm) {
        var w = Math.max(1, Math.round(bm.width * f)), h = Math.max(1, Math.round(bm.height * f)), c = document.createElement("canvas"), g;
        c.width = w; c.height = h; g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(bm, 0, 0, w, h);
        if (bm.close) bm.close();
        return new Promise(function (res) { c.toBlob(function (x) { c.width = c.height = 0; res(x || b); }, "image/jpeg", 0.8); });
      }, function () { return b; });
    })).then(function (out) { return fitImages(out, pass + 1); });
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
      return fitImages(imgs, 0).then(function (fit) { imgs = fit; return Promise.all(imgs.map(blobB64)); }).then(function (b64) { return { Anthropic: Anthropic, b64: b64 }; });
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
  /* ------------------------------------------------------------------ file readers
     Replaces ai.js's pdfText, readOne and readFiles. readOne(file) and readFiles(list) turn any dropped
     file into text plus images for Claude:
       item = { name, size, type, kind, text, chars, images: [{ blob, label, w, h }], note?, error? }
     Images are JPEG blobs, longest side at most 1568 px (video frames 1280 px). `note` says what couldn't
     be read and why; `error` is set only when nothing could be read. The promises never reject, every step
     has a time limit, and a file that runs out of time returns what was read so far.
     Besides loadPdf, htmlFileText, jsonText and clean above, this uses only browser built-ins:
     DecompressionStream("deflate-raw") for ZIP-based files, DOMParser, createImageBitmap, canvas,
     <video>/<audio> and TextDecoder. */
  var RD = {
    TEXT_MAX: 100 * 1048576,   // files read whole: PDF, HTML, JSON, MHTML, RTF, text, images
    ZIP_MAX: 150 * 1048576,    // bytes unpacked from one dropped file (ZIP, Office, OpenDocument)
    ZIP_FILES: 200, ZIP_DEPTH: 2,
    IMG_SIDE: 1568, IMG_Q: 0.85, FRAME_SIDE: 1280, FRAME_Q: 0.8,
    IMG_CAP: 40,               // images sent per dropped file
    MEDIA_MIN: 15 * 1024,      // embedded images below this are icons, bullets or tracking pixels
    PDF_PAGES: 1000, PDF_MIN: 40, PDF_W: 1400,
    STEP: 8000, OPEN: 20000, FILE: 60000, ARCHIVE: 120000
  };
  var RD_EXT = {}, RD_MIME = {};
  function rdMap(fam, exts) { exts.split(" ").forEach(function (x) { RD_EXT[x] = fam; }); }
  rdMap("pdf", "pdf");
  rdMap("json", "json");
  rdMap("jsonl", "jsonl ndjson");
  rdMap("html", "html htm xhtml xht shtml");
  rdMap("mhtml", "mhtml mht");
  rdMap("zip", "zip");
  rdMap("docx", "docx docm dotx dotm");
  rdMap("xlsx", "xlsx xlsm xltx xltm");
  rdMap("pptx", "pptx pptm potx potm ppsx ppsm");
  rdMap("odf", "odt ods odp ott ots otp");
  rdMap("rtf", "rtf");
  rdMap("image", "png apng jpg jpeg jpe jfif pjpeg pjp webp gif bmp dib avif ico cur heic heif tif tiff jxl");
  rdMap("video", "mp4 m4v mov qt webm mkv avi ogv 3gp 3g2 mpg mpeg wmv flv");
  rdMap("audio", "mp3 m4a m4b wav wave ogg oga opus aac flac weba wma aif aiff aifc amr");
  rdMap("text", "txt text md markdown csv tsv log yaml yml xml svg ini cfg conf toml srt vtt");
  ("pdf application/pdf|json application/json|jsonl application/x-ndjson|html text/html|htm text/html|txt text/plain|" +
   "md text/markdown|csv text/csv|tsv text/tab-separated-values|log text/plain|xml application/xml|svg image/svg+xml|" +
   "rtf application/rtf|zip application/zip|png image/png|jpg image/jpeg|jpeg image/jpeg|gif image/gif|webp image/webp|" +
   "bmp image/bmp|avif image/avif|heic image/heic|tif image/tiff|tiff image/tiff|mp4 video/mp4|m4v video/mp4|" +
   "mov video/quicktime|webm video/webm|mkv video/x-matroska|avi video/x-msvideo|mp3 audio/mpeg|m4a audio/mp4|" +
   "wav audio/wav|ogg audio/ogg|opus audio/ogg|flac audio/flac|aac audio/aac|mhtml multipart/related|mht multipart/related|" +
   "docx application/vnd.openxmlformats-officedocument.wordprocessingml.document|" +
   "xlsx application/vnd.openxmlformats-officedocument.spreadsheetml.sheet|" +
   "pptx application/vnd.openxmlformats-officedocument.presentationml.presentation|" +
   "odt application/vnd.oasis.opendocument.text|ods application/vnd.oasis.opendocument.spreadsheet|" +
   "odp application/vnd.oasis.opendocument.presentation").split("|").forEach(function (x) { x = x.split(" "); RD_MIME[x[0]] = x[1]; });
  var RD_KIND = { pdf: "PDF", json: "JSON", jsonl: "JSON", html: "HTML", mhtml: "Web archive (MHTML)", zip: "ZIP archive",
    docx: "Word document", xlsx: "Spreadsheet", pptx: "Slides", odf: "OpenDocument", rtf: "Rich text", image: "Image",
    video: "Video", audio: "Audio", text: "Text", ole: "Office file (old format)", archive: "Archive", other: "Other" };
  var RD_WHAT = { pdf: "a PDF", zip: "a ZIP archive", docx: "a Word document", xlsx: "a spreadsheet", pptx: "slides",
    odf: "an OpenDocument file", rtf: "rich text", image: "an image", video: "a video", audio: "audio", html: "a web page",
    mhtml: "a web archive", ole: "an old-format Office file", archive: "a compressed archive", text: "text" };
  var RD_OLD = { doc: "Word document", dot: "Word document", xls: "Spreadsheet", xlt: "Spreadsheet", ppt: "Slides", pps: "Slides", pot: "Slides" };
  var RD_WHOLE = { pdf: 1, rtf: 1, mhtml: 1, html: 1, json: 1, jsonl: 1, image: 1 };
  var RD_TEXTY = { text: 1, json: 1, jsonl: 1, html: 1 }, RD_ZIPLIKE = { zip: 1, docx: 1, xlsx: 1, pptx: 1, odf: 1 };

  /* small helpers */
  function rdExt(n) { var m = /\.([a-z0-9]{1,6})$/i.exec(String(n || "")); return m ? m[1].toLowerCase() : ""; }
  function rdBase(p) { return String(p).replace(/\/+$/, "").split("/").pop() || "file"; }
  function rdSize(n) { return n < 1024 ? n + " bytes" : n < 1048576 ? Math.round(n / 1024) + " KB" : (n / 1048576).toFixed(1) + " MB"; }
  function rdClock(t) {
    t = Math.max(0, Math.floor(t || 0));
    var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function rdPlural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  /* why: a short reason for lists ("password-protected"); say: a full sentence shown as the file's error */
  function rdErr(why, say) { var e = new Error(say || why); e.why = why; if (say) e.say = say; return e; }
  function rdStep(p, ms, onTimeout) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () {
        if (onTimeout) { try { onTimeout(); } catch (e) { /* already stopped */ } }
        rej(rdErr("timed out"));
      }, ms);
      Promise.resolve(p).then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
    });
  }
  function rdSeq(list, fn) {
    var i = 0;
    function next() {
      if (i >= list.length) return Promise.resolve();
      var k = i++;
      return Promise.resolve().then(function () { return fn(list[k], k); }).then(next);
    }
    return next();
  }
  /* True when less than `ms` is left for this file (or a tenth of its time, when that is shorter). */
  function rdLate(ctx, ms) { return Date.now() > ctx.until - Math.min(ms, (ctx.until - ctx.t0) / 10); }
  function rdSlot(ctx) { if (ctx.budget.left > 0) { ctx.budget.left--; return true; } ctx.budget.skipped++; return false; }
  function rdUnslot(ctx) { ctx.budget.left++; }
  function rdBuf(f) { return rdStep(f.arrayBuffer(), RD.OPEN); }
  function rdSlice(f, a, b) { return rdStep(f.slice(a, b).arrayBuffer(), RD.STEP).then(function (x) { return new Uint8Array(x); }); }
  function rdBin(u) { var out = []; for (var i = 0; i < u.length; i += 32768) out.push(String.fromCharCode.apply(null, u.subarray(i, i + 32768))); return out.join(""); }
  function rdBytes(s) { var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; }
  function rdDec(u, enc) { try { return new TextDecoder(enc || "utf-8").decode(u); } catch (e) { return new TextDecoder("utf-8").decode(u); } }
  function rdBom(h) {
    if (h[0] === 0xEF && h[1] === 0xBB && h[2] === 0xBF) return "utf-8";
    if (h[0] === 0xFF && h[1] === 0xFE) return "utf-16le";
    if (h[0] === 0xFE && h[1] === 0xFF) return "utf-16be";
    return "";
  }
  /* The encoding of text, or "" when the bytes don't look like text. */
  function rdTextEnc(h) {
    var bom = rdBom(h); if (bom) return bom;
    var n = h.length, nul = 0, nulOdd = 0, ctl = 0, hi = 0, i, c;
    if (!n) return "utf-8";
    for (i = 0; i < n; i++) {
      c = h[i];
      if (c === 0) { nul++; if (i & 1) nulOdd++; }
      else if (c < 32 && c !== 9 && c !== 10 && c !== 13 && c !== 12 && c !== 11 && c !== 27 && c !== 8) ctl++;
      else if (c > 127) hi++;
    }
    if (nul) {   // UTF-16 without a byte order mark: every other byte is zero
      if (n > 3 && nulOdd > n * 0.4 && nul - nulOdd < n * 0.02) return "utf-16le";
      if (n > 3 && nul - nulOdd > n * 0.4 && nulOdd < n * 0.02) return "utf-16be";
      return "";
    }
    if (ctl > Math.max(2, n * 0.005)) return "";
    if (!hi) return "utf-8";
    var s = new TextDecoder("utf-8").decode(h, { stream: true }), bad = (s.match(/\uFFFD/g) || []).length;
    if (bad <= Math.max(2, s.length * 0.002)) return "utf-8";
    return hi < n * 0.3 ? "windows-1252" : "";
  }
  /* A web page's or XML file's declared encoding (byte order mark, <meta charset>, <?xml encoding>). */
  function rdCharset(h) {
    var bom = rdBom(h); if (bom) return bom;
    var s = rdBin(h.subarray(0, 4096)), m = /<meta[^>]+charset\s*=\s*["']?\s*([\w.:-]+)/i.exec(s) || /^\s*<\?xml[^>]+encoding\s*=\s*["']([\w.:-]+)/i.exec(s);
    if (m && !/^utf-?16/i.test(m[1])) { try { return new TextDecoder(m[1]).encoding; } catch (e) { /* unknown label */ } }
    return "";
  }
  function rdLower(s) { s = String(s || "").split(/[.;:]\s/)[0].replace(/\.$/, ""); return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ------------------------------------------------------------------ entry points */
  function rdCtx(f, o) {
    var p = o && o.parent, name = (f && f.name) || "file";
    return {
      name: name, ext: rdExt(name), path: (o && o.path) || name, ref: p ? o.path + " in " + p.ref : name, top: !p,
      zipDepth: p ? p.zipDepth + 1 : 0, budget: p ? p.budget : { left: RD.IMG_CAP, skipped: 0 },
      zipLeft: p ? p.zipLeft : { n: RD.ZIP_MAX }, t0: Date.now(),
      until: Math.min(p ? p.until : Infinity, Date.now() + RD.FILE),
      kind: "", mismatch: "", partial: null, stop: false, cleanup: []
    };
  }
  function readOne(f, o) {
    var ctx = rdCtx(f, o);
    return new Promise(function (res) {
      var over = false, timer = null;
      function arm() {   // the limit can grow (a ZIP gets longer), so check again when the timer fires
        timer = setTimeout(function () {
          if (Date.now() < ctx.until + 1500) arm();
          else end(ctx.partial ? ctx.partial() : { error: "Reading this file took too long, so it was stopped." }, true);
        }, Math.max(250, ctx.until + 1500 - Date.now()));
      }
      function end(r, late) {
        if (over) return;
        over = true; clearTimeout(timer); ctx.stop = true;
        ctx.cleanup.forEach(function (fn) { try { fn(); } catch (e) { /* already gone */ } });
        r = r || {};
        if (late && !r.error) r.note = (r.note ? r.note + " " : "") + "Reading stopped at the time limit, so this is only part of the file.";
        res(rdItem(f, ctx, r));
      }
      arm();
      var p;
      try { p = rdRead(f, ctx); } catch (e) { p = Promise.reject(e); }
      p.then(function (r) { end(r); }, function (e) { end({ error: (e && e.say) || "This file couldn't be read here" + (e && e.why ? ": " + e.why : "; it may be damaged") + "." }); });
    });
  }
  function readFiles(list) {
    var files = Array.prototype.slice.call(list || []), out = [], next = 0, lanes = [];
    function lane() {
      if (next >= files.length) return Promise.resolve();
      var k = next++;
      return readOne(files[k]).then(function (it) { out[k] = it; }, function () {
        out[k] = { name: (files[k] && files[k].name) || "file", size: (files[k] && files[k].size) || 0, type: "", kind: "Other", text: "", chars: 0, images: [], error: "This file couldn't be read here." };
      }).then(lane);
    }
    for (var i = 0; i < Math.min(2, files.length); i++) lanes.push(lane());
    return Promise.all(lanes).then(function () { return out; });
  }
  function rdItem(f, ctx, r) {
    var it = { name: ctx.name, size: (f && f.size) || 0, type: (f && f.type) || RD_MIME[ctx.ext] || "",
      kind: r.kind || ctx.kind || "Other", text: r.text == null ? "" : String(r.text), chars: 0, images: r.images || [] };
    it.chars = it.text.length;
    var notes = [];
    if (ctx.mismatch && !r.error) notes.push(ctx.mismatch);
    if (r.note) notes.push(r.note);
    if (ctx.top && ctx.budget.skipped) notes.push(rdPlural(ctx.budget.skipped, "more image was", "more images were") + " left out: at most " + RD.IMG_CAP + " images are sent per file.");
    if (notes.length) it.note = notes.join(" ");
    if (r.error) it.error = r.error;
    return it;
  }
  function rdRead(f, ctx) {
    if (!f || typeof f.slice !== "function") return Promise.resolve({ kind: "Other", error: "This isn't a file." });
    if (!f.size) return Promise.resolve({ kind: RD_KIND[RD_EXT[ctx.ext]] || "Other", note: "The file is empty." });
    return rdSlice(f, 0, 65536).then(function (head) {
      var fam = rdFamily(f, ctx, head);
      ctx.kind = RD_KIND[fam] || "";
      if (RD_WHOLE[fam] && f.size > RD.TEXT_MAX) return { error: "Over 100 MB: too large to read here." };
      if (fam === "pdf") return pdfText(f, ctx);
      if (RD_ZIPLIKE[fam]) return zipFamily(f, ctx);
      if (fam === "rtf") return rdBuf(f).then(function (b) { var t = rtfText(new Uint8Array(b)); return { kind: "Rich text", text: t, note: t ? "" : "No text was found in this file." }; });
      if (fam === "mhtml") return mhtmlRead(f, ctx);
      if (fam === "html") return htmlRead(f, ctx, head);
      if (fam === "json" || fam === "jsonl") return jsonRead(f, ctx, head, fam);
      if (fam === "image") return imageRead(f, ctx);
      if (fam === "video") return videoRead(f, ctx);
      if (fam === "audio") return audioRead(f, ctx);
      if (fam === "ole") return { kind: RD_OLD[ctx.ext] || RD_KIND.ole, note: "Older Office files (.doc, .xls, .ppt) and password-protected Office files can't be read here; save it as .docx, .xlsx, .pptx or PDF." };
      if (fam === "archive") return { kind: "Archive" + (ctx.ext ? " (." + ctx.ext + ")" : ""), note: "Only ZIP archives can be opened here; unpack it and add the files, or send a ZIP." };
      return textRead(f, ctx, head);   // text, SVG and unknown types
    });
  }

  /* ------------------------------------------------------------------ what is it? */
  function rdFamily(f, ctx, h) {
    var named = RD_EXT[ctx.ext] || "", want = named || rdMimeFam(f.type), sn = rdSniff(h, f.size);
    if ((sn === "html" || sn === "svg") && RD_TEXTY[want]) sn = "";   // keep the text reader the name asks for
    if (sn === "svg") sn = "text";
    if ((sn === "video" || sn === "audio") && (want === "video" || want === "audio")) sn = want;
    if (sn && named && sn !== named && !(sn === "zip" && RD_ZIPLIKE[named])) ctx.mismatch = "Named ." + ctx.ext + " but it holds " + RD_WHAT[sn] + ", so it was read as that.";
    return sn || want || "";
  }
  function rdMimeFam(t) {
    t = String(t || "").toLowerCase();
    if (!t) return "";
    if (t === "application/pdf") return "pdf";
    if (/^image\/svg/.test(t)) return "text";
    if (/^image\//.test(t)) return "image";
    if (/^video\//.test(t)) return "video";
    if (/^audio\//.test(t)) return "audio";
    if (/ndjson|jsonl/.test(t)) return "jsonl";
    if (/json/.test(t)) return "json";
    if (t === "text/html" || t === "application/xhtml+xml") return "html";
    if (/^multipart\/related|mimearchive/.test(t)) return "mhtml";
    if (/wordprocessingml/.test(t)) return "docx";
    if (/spreadsheetml/.test(t)) return "xlsx";
    if (/presentationml/.test(t)) return "pptx";
    if (/opendocument/.test(t)) return "odf";
    if (/zip/.test(t)) return "zip";
    if (/rtf/.test(t)) return "rtf";
    if (/^text\//.test(t)) return "text";
    return "";
  }
  /* The family the first bytes show, or "" when they don't say. */
  function rdSniff(h, size) {
    function is(at, sig) {
      if (h.length < at + sig.length) return false;
      for (var k = 0; k < sig.length; k++) if (h[at + k] !== sig.charCodeAt(k)) return false;
      return true;
    }
    if (is(0, "%PDF-")) return "pdf";
    if (is(0, "PK\x03\x04") || is(0, "PK\x05\x06") || is(0, "PK\x07\x08")) return "zip";
    if (is(0, "{\\rtf")) return "rtf";
    if (is(0, "\x89PNG") || is(0, "\xff\xd8\xff") || is(0, "GIF8") || (is(0, "RIFF") && is(8, "WEBP")) || is(0, "II*\x00") ||
        is(0, "MM\x00*") || is(0, "\xff\x0a") || is(4, "JXL ") || is(0, "8BPS") || (is(0, "\x00\x00\x01\x00") && h[4] > 0 && h[5] === 0 && h[9] === 0) ||
        (is(0, "BM") && h.length > 6 && ((h[2] | h[3] << 8 | h[4] << 16 | h[5] << 24) >>> 0) === size)) return "image";
    if (is(4, "ftyp")) {
      var brand = rdBin(h.subarray(8, 12));
      if (/^(avif|avis|heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(brand)) return "image";
      if (/^(M4A |M4B |M4P |F4A |F4B )$/.test(brand)) return "audio";
      return "video";
    }
    if (/^(moov|mdat|wide|free|skip|pnot)$/.test(rdBin(h.subarray(4, 8)))) return "video";
    if (is(0, "\x1aE\xdf\xa3") || (is(0, "RIFF") && is(8, "AVI "))) return "video";
    if ((is(0, "RIFF") && is(8, "WAVE")) || is(0, "OggS") || is(0, "fLaC") || is(0, "ID3") || (is(0, "FORM") && is(8, "AIF"))) return "audio";
    if (is(0, "\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")) return "ole";
    if (is(0, "7z\xbc\xaf\x27\x1c") || is(0, "Rar!\x1a\x07") || is(0, "\x1f\x8b") || is(0, "BZh") || is(0, "\xfd7zXZ\x00") || is(257, "ustar")) return "archive";
    var s = rdBin(h.subarray(0, 8192)).replace(/^\xef\xbb\xbf/, "").replace(/^\s+/, "").toLowerCase();
    if (/^(from|mime-version|content-type|subject|date|snapshot-content-location|message-id)\s*:/.test(s) && /content-type:\s*multipart\/related/.test(s)) return "mhtml";
    s = s.replace(/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*/, "");
    if (/^(<!doctype html|<html[\s>])/.test(s)) return "html";
    if (/^(<!doctype svg[^>]*>\s*)?<svg[\s>]/.test(s)) return "svg";
    return "";
  }

  /* ------------------------------------------------------------------ text, JSON, HTML */
  function textRead(f, ctx, head) {
    var enc = rdTextEnc(head), kd = "Text" + (ctx.ext ? " (." + ctx.ext + ")" : "");
    if (!enc) return Promise.resolve({ kind: "Other", text: "", note: "Not a readable type: only its name, type and size are passed on." });
    if (f.size > RD.TEXT_MAX) return Promise.resolve({ kind: kd, error: "Over 100 MB: too large to read here." });
    return rdBuf(f).then(function (b) {
      var t = rdDec(new Uint8Array(b), enc);
      if (!RD_EXT[ctx.ext] && /^\s*[\[{]/.test(t)) {   // JSON without a .json name
        try { JSON.parse(t); return jsonText(ctx.path, t); } catch (e) { /* plain text */ }
      }
      return { kind: kd, text: t, note: enc === "windows-1252" ? "This text isn't UTF-8, so it was read as Windows-1252." : "" };
    });
  }
  function jsonRead(f, ctx, head, fam) {
    return rdBuf(f).then(function (b) {
      var t = rdDec(new Uint8Array(b), rdBom(head) || "utf-8");
      if (fam === "jsonl") {   // one JSON value per line: read as one list
        var rows = [], ok = true;
        t.split(/\r?\n/).forEach(function (l) { if (!ok || !l.trim()) return; try { rows.push(JSON.parse(l)); } catch (e) { ok = false; } });
        if (ok && rows.length) t = JSON.stringify(rows);
      }
      return jsonText(ctx.path, t);
    });
  }
  function htmlRead(f, ctx, head) {
    return rdBuf(f).then(function (b) {
      var text = htmlFileText(rdDec(new Uint8Array(b), rdCharset(head) || rdTextEnc(head) || "utf-8"));
      return { kind: "HTML", text: text, note: clean(text.replace(/^Page title:.*/, "")) ? "" : "No readable text was found on this page; it may need scripts to show its content." };
    });
  }

  /* ------------------------------------------------------------------ images */
  function rdCanvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  /* Decode an image blob: createImageBitmap first, then an <img> (which knows a few more formats in some browsers). */
  function rdPic(blob) {
    var p = typeof createImageBitmap === "function" ? rdStep(createImageBitmap(blob), RD.STEP) : Promise.reject(new Error("none"));
    return p.then(function (b) {
      if (!b.width || !b.height) throw new Error("empty");
      return { src: b, w: b.width, h: b.height, close: function () { if (b.close) b.close(); } };
    }).then(null, function () {
      var url = URL.createObjectURL(blob), img = new Image();
      return rdStep(new Promise(function (res, rej) {
        img.onload = function () { if (img.naturalWidth && img.naturalHeight) res(); else rej(new Error("empty")); };
        img.onerror = function () { rej(new Error("undecodable")); };
        img.src = url;
      }), RD.STEP).then(function () {
        return { src: img, w: img.naturalWidth, h: img.naturalHeight, close: function () { URL.revokeObjectURL(url); } };
      }, function (e) { URL.revokeObjectURL(url); throw e; });
    });
  }
  /* Draw onto a white canvas, longest side at most `side`, and encode as JPEG. */
  function rdJpeg(src, w, h, side, q) {
    var s = Math.min(1, side / Math.max(w, h)), cw = Math.max(1, Math.round(w * s)), ch = Math.max(1, Math.round(h * s));
    var c = rdCanvas(cw, ch), g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, cw, ch);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(src, 0, 0, cw, ch);
    return rdStep(new Promise(function (res, rej) {
      c.toBlob(function (b) { if (b) res(b); else rej(new Error("encode")); }, "image/jpeg", q);
    }), RD.STEP).then(function (b) { c.width = c.height = 0; return { blob: b, w: cw, h: ch }; },
      function (e) { c.width = c.height = 0; throw e; });
  }
  function rdImage(blob, label) {
    return rdPic(blob).then(function (d) {
      return rdJpeg(d.src, d.w, d.h, RD.IMG_SIDE, RD.IMG_Q).then(function (j) { d.close(); return { blob: j.blob, label: label, w: j.w, h: j.h }; },
        function (e) { d.close(); throw e; });
    }).then(null, function () { return null; });
  }
  function imageRead(f, ctx) {
    if (!rdSlot(ctx)) return Promise.resolve({ kind: "Image", text: "" });
    return rdImage(f, ctx.ref).then(function (im) {
      if (im) return { kind: "Image", text: "", images: [im] };
      rdUnslot(ctx);
      return { kind: "Image", text: "", note: "This image format can't be decoded in this browser; convert it to PNG or JPEG." };
    });
  }

  /* ------------------------------------------------------------------ video and audio */
  function rdMedia(f, tag) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(f), el = document.createElement(tag), t = null, over = false;
      function done() {
        try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) { /* gone */ }
        URL.revokeObjectURL(url);
      }
      function fin(ok) {
        if (over) return;
        over = true; clearTimeout(t);
        el.removeEventListener("loadedmetadata", good); el.removeEventListener("error", bad);
        if (ok) res({ el: el, done: done }); else { done(); rej(rdErr("can't be played")); }
      }
      function good() { fin(true); }
      function bad() { fin(false); }
      el.muted = true; el.preload = tag === "video" ? "auto" : "metadata";
      if (tag === "video") { el.playsInline = true; el.setAttribute("playsinline", ""); }
      el.addEventListener("loadedmetadata", good); el.addEventListener("error", bad);
      t = setTimeout(bad, RD.STEP * 2);
      el.src = url;
    });
  }
  /* Recordings made in the browser (MediaRecorder WebM) report no duration until the end is reached. */
  function rdDuration(el) {
    if (isFinite(el.duration) && el.duration > 0) return Promise.resolve(el.duration);
    var evs = ["durationchange", "timeupdate", "seeked"];
    return new Promise(function (res) {
      var t = setTimeout(fin, RD.STEP);
      function chk() { if (isFinite(el.duration) && el.duration > 0) fin(); }
      function fin() {
        clearTimeout(t);
        evs.forEach(function (n) { el.removeEventListener(n, chk); });
        res(isFinite(el.duration) && el.duration > 0 ? el.duration : 0);
      }
      evs.forEach(function (n) { el.addEventListener(n, chk); });
      try { el.currentTime = 1e101; } catch (e) { fin(); }
    });
  }
  function rdSeek(el, t) {
    return new Promise(function (res, rej) {
      var tm = setTimeout(function () { off(); rej(rdErr("seek timed out")); }, RD.STEP);
      function ok() { off(); res(); }
      function bad() { off(); rej(rdErr("decode error")); }
      function off() { clearTimeout(tm); el.removeEventListener("seeked", ok); el.removeEventListener("error", bad); }
      el.addEventListener("seeked", ok); el.addEventListener("error", bad);
      try { el.currentTime = t; } catch (e) { bad(); }
    });
  }
  /* Frames evenly across the run, one near the start and one near the end, at least a second apart (labels are M:SS). */
  function rdTimes(d) {
    if (!(d > 0)) return [0];
    var e = Math.min(0.5, d / 10), a = e, b = Math.max(a, d - e), out = [];
    var n = Math.min(16, Math.max(6, Math.ceil(d / 30)));
    n = Math.max(1, Math.min(n, 1 + Math.floor(b - a)));
    for (var i = 0; i < n; i++) out.push(n === 1 ? a : a + (b - a) * i / (n - 1));
    return out;
  }
  function videoRead(f, ctx) {
    var who = "Video " + ctx.ref;
    return rdMedia(f, "video").then(function (m) {
      var v = m.el;
      ctx.cleanup.push(m.done);
      return rdDuration(v).then(function (d) {
        var W = v.videoWidth, H = v.videoHeight, len = d ? "duration " + rdClock(d) : "duration unknown";
        if (!W || !H) {
          m.done();
          return { kind: "Video", text: who + ": " + len + "; no picture.", note: "No picture could be decoded (the file may hold only sound, or a video codec this browser can't play), so no frames were taken." };
        }
        var imgs = [], at = [], miss = 0, late = 0, fails = 0;
        return rdSeq(rdTimes(d), function (t) {
          if (ctx.stop) return;
          if (rdLate(ctx, 1500)) { late++; return; }
          if (fails >= 2 || v.error) { miss++; return; }
          if (!rdSlot(ctx)) return;
          return rdSeek(v, t).then(function () { return rdJpeg(v, W, H, RD.FRAME_SIDE, RD.FRAME_Q); }).then(function (j) {
            fails = 0;
            imgs.push({ blob: j.blob, label: "frame at " + rdClock(t) + " of " + ctx.ref, w: j.w, h: j.h }); at.push(rdClock(t));
          }, function () { rdUnslot(ctx); miss++; fails++; });
        }).then(function () {
          m.done();
          return {
            kind: "Video", images: imgs,
            text: who + ": " + len + ", " + W + "×" + H + "; " + (imgs.length ? rdPlural(imgs.length, "frame", "frames") + " taken at " + at.join(", ") : "no frames taken") + ".",
            note: [!imgs.length && miss && !late ? "No frames could be taken from this video in this browser." : miss ? rdPlural(miss, "frame", "frames") + " couldn't be taken." : "",
              late ? rdPlural(late, "frame was", "frames were") + " not taken: the time limit was reached." : ""].filter(Boolean).join(" ")
          };
        });
      });
    }, function () {
      return { kind: "Video", text: who + " (" + rdSize(f.size) + ").", note: "This video can't be played in this browser, so no frames were taken; its name and size are passed on." };
    });
  }
  function audioRead(f, ctx) {
    return rdMedia(f, "audio").then(function (m) {
      ctx.cleanup.push(m.done);
      return rdDuration(m.el).then(function (d) { m.done(); return { kind: "Audio", text: "Audio " + ctx.ref + ": " + (d ? "duration " + rdClock(d) : "duration unknown") + "." }; });
    }, function () {
      return { kind: "Audio", text: "Audio " + ctx.ref + " (" + rdSize(f.size) + ").", note: "This audio can't be played in this browser; its name and size are passed on." };
    });
  }

  /* ------------------------------------------------------------------ PDF: text per page; pages without a text layer as images */
  function pdfText(file, ctx) {
    ctx = ctx || rdCtx(file);
    var lib = null;
    return rdStep(loadPdf(), RD.OPEN).then(function (l) { lib = l; return rdBuf(file); }, function () {
      throw rdErr("", "The PDF reader couldn't be loaded. Check your connection, or paste the PDF's text instead.");
    }).then(function (buf) {
      // isEvalSupported: false keeps a crafted font from running code in pdf.js 3.x (CVE-2024-4367).
      var task = lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false });
      ctx.cleanup.push(function () { task.destroy(); });
      return rdStep(task.promise, RD.OPEN).then(null, function (e) {
        if (e && e.name === "PasswordException") throw rdErr("", "This PDF is password-protected. Remove the password, or paste its text instead.");
        throw rdErr("", "This PDF couldn't be read here; it may be damaged. Paste its text instead.");
      });
    }).then(function (doc) {
      var total = doc.numPages, n = Math.min(total, RD.PDF_PAGES), pages = [], low = [], imgs = [], shown = {}, blank = {};
      var failed = [], undrawn = [], capped = 0, late = 0, halted = false, i = 0;
      function build() {
        if (!pages.length && halted) return { error: "Reading this PDF took too long, so it was stopped." };
        var text = pages.map(function (p) {
          return "[Page " + p.n + "]" + (p.text ? "\n" + p.text : "") +
            (shown[p.n] ? "\n(No text layer: this page is sent as an image.)" : blank[p.n] ? "\n(Blank page.)" : "");
        }).join("\n\n");
        if (total > pages.length) text += "\n[… " + (total - pages.length) + " more pages not read]";
        var nt = [];
        if (halted) nt.push("Reading stopped after page " + pages.length + " of " + total + " at the time limit.");
        else if (total > n) nt.push("Only the first " + n + " of " + total + " pages were read.");
        var lost = failed.filter(function (k) { return !shown[k]; });   // a page whose text failed may still have been drawn
        if (lost.length) nt.push((lost.length > 1 ? "Pages " : "Page ") + lost.join(", ") + " couldn't be read.");
        if (capped) nt.push(rdPlural(capped, "more page", "more pages") + " without a text layer " + (capped > 1 ? "weren't" : "wasn't") + " sent as images (at most " + RD.IMG_CAP + " per file).");
        if (late) nt.push(rdPlural(late, "page", "pages") + " without a text layer " + (late > 1 ? "weren't" : "wasn't") + " sent as images: the time limit was reached.");
        if (undrawn.length) nt.push((undrawn.length > 1 ? "Pages " : "Page ") + undrawn.join(", ") + " couldn't be drawn as images.");
        var kd = imgs.length && (imgs.length + Object.keys(blank).length) * 2 > pages.length ? "PDF (scanned pages as images)" : "PDF";
        return { kind: kd, text: text, images: imgs, note: nt.join(" ") };
      }
      ctx.partial = build;
      function textPass() {
        if (i >= n || ctx.stop) return Promise.resolve();
        if (rdLate(ctx, 3000)) { halted = true; return Promise.resolve(); }
        var k = ++i;
        return rdStep(doc.getPage(k), RD.STEP).then(function (pg) {
          return rdStep(pg.getTextContent(), RD.STEP).then(function (tc) {
            var rows = [], line = "", lastY = null;
            tc.items.forEach(function (it) {
              var y = it.transform ? it.transform[5] : null;
              if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) { rows.push(line); line = ""; }
              line += it.str; if (it.hasEOL) { rows.push(line); line = ""; }
              lastY = y;
            });
            rows.push(line);
            var t = rows.map(function (x) { return x.replace(/\s+/g, " ").trim(); }).filter(Boolean).join("\n");
            pages.push({ n: k, text: t });
            if (clean(t).length < RD.PDF_MIN) low.push(k);
            try { pg.cleanup(); } catch (e) { /* fine */ }
          });
        }).then(null, function () { failed.push(k); low.push(k); pages.push({ n: k, text: "" }); }).then(textPass);
      }
      return textPass().then(function () {
        return rdSeq(low, function (k) {
          if (ctx.stop) return;
          if (imgs.length >= RD.IMG_CAP) { capped++; return; }
          if (rdLate(ctx, 2000)) { late++; return; }
          if (!rdSlot(ctx)) return;
          return rdStep(doc.getPage(k), RD.STEP).then(function (pg) {
            return pdfPage(pg, "page " + k + " of " + ctx.ref + " (no text layer)");
          }).then(function (im) {
            if (im) { imgs.push(im); shown[k] = 1; } else { rdUnslot(ctx); blank[k] = 1; }
          }, function () { rdUnslot(ctx); undrawn.push(k); });
        });
      }).then(function () { try { doc.destroy(); } catch (e) { /* gone */ } return build(); });
    });
  }
  function pdfPage(pg, label) {
    var v1 = pg.getViewport({ scale: 1 }), s = Math.min(RD.PDF_W / v1.width, RD.IMG_SIDE / Math.max(v1.width, v1.height));
    if (!(s > 0) || !isFinite(s)) s = 1;
    var vp = pg.getViewport({ scale: s }), c = rdCanvas(Math.max(1, Math.floor(vp.width)), Math.max(1, Math.floor(vp.height))), g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    var task = pg.render({ canvasContext: g, viewport: vp });
    return rdStep(task.promise, RD.STEP * 2, function () { task.cancel(); }).then(function () {
      return rdBlank(c) ? null : rdJpeg(c, c.width, c.height, RD.IMG_SIDE, RD.IMG_Q).then(function (j) { return { blob: j.blob, label: label, w: j.w, h: j.h }; });
    }).then(function (r) { try { pg.cleanup(); } catch (e) { /* fine */ } c.width = c.height = 0; return r; },
      function (e) { c.width = c.height = 0; throw e; });
  }
  /* A page that drew pure white is left out rather than sent as an empty image. */
  function rdBlank(c) {
    var d;
    try { d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; } catch (e) { return false; }
    for (var i = 0, ink = 0; i < d.length; i += 16) if ((d[i] < 200 || d[i + 1] < 200 || d[i + 2] < 200) && ++ink > 8) return false;
    return true;
  }

  /* ------------------------------------------------------------------ RTF */
  var RTF_SKIP = {}, RTF_OUT = { par: "\n", line: "\n", sect: "\n\n", page: "\n\n", tab: "\t", cell: " | ", nestcell: " | ", row: "\n",
    nestrow: "\n", emdash: "\u2014", endash: "\u2013", bullet: "\u2022", lquote: "\u2018", rquote: "\u2019", ldblquote: "\u201c",
    rdblquote: "\u201d", emspace: " ", enspace: " ", qmspace: " " };
  ("fonttbl colortbl stylesheet info pict object filetbl header headerl headerr headerf footer footerl footerr footerf footnote " +
   "shprslt nonshppict xe tc txe rxe fldinst pn listtable listoverridetable revtbl rsidtbl generator themedata colorschememapping " +
   "datastore latentstyles xmlnstbl pgdsctbl").split(" ").forEach(function (w) { RTF_SKIP[w] = 1; });
  function rtfCp(n) {
    var m = { 874: "windows-874", 932: "shift_jis", 936: "gbk", 949: "euc-kr", 950: "big5", 10000: "macintosh" }[n] || (n >= 1250 && n <= 1258 ? "windows-" + n : "");
    try { if (m) return new TextDecoder(m).encoding; } catch (e) { /* unsupported */ }
    return "windows-1252";
  }
  function rtfText(u) {
    var n = u.length, i = 0, out = [], pend = [], cp = "windows-1252", depth = 0, skip = 0, uc = 1, ucs = [], drop = 0, fresh = false;
    function isL(c) { return (c >= 65 && c <= 90) || (c >= 97 && c <= 122); }
    function flush() { if (pend.length) { out.push(rdDec(new Uint8Array(pend), cp)); pend = []; } }
    function put(s) { if (!skip) { flush(); out.push(s); } }
    function byte(b) { if (skip) return; if (drop > 0) { drop--; return; } pend.push(b); }
    while (i < n) {
      var c = u[i];
      if (c === 123) { depth++; ucs.push(uc); fresh = true; i++; continue; }
      if (c === 125) { if (skip && depth <= skip) skip = 0; depth--; uc = ucs.length ? ucs.pop() : 1; drop = 0; fresh = false; i++; continue; }
      if (c === 13 || c === 10) { i++; continue; }
      if (c !== 92) { fresh = false; byte(c); i++; continue; }
      var d = u[i + 1];
      if (d === undefined) break;
      var first = fresh;
      fresh = false;
      if (isL(d)) {   // control word: \name, optional number, optional space
        var j = i + 1, k, neg = false, arg = null, ds;
        while (j < n && isL(u[j])) j++;
        var w = rdBin(u.subarray(i + 1, j));
        k = j;
        if (u[k] === 45) { neg = true; k++; }
        ds = k;
        while (k < n && u[k] >= 48 && u[k] <= 57) k++;
        if (k > ds) arg = parseInt(rdBin(u.subarray(ds, k)), 10) * (neg ? -1 : 1); else if (neg) k--;
        if (u[k] === 32) k++;
        i = k;
        if (w === "bin") { i += Math.max(0, arg || 0); continue; }
        if (skip) continue;
        if (first && RTF_SKIP[w]) { skip = depth; continue; }
        if (w === "u" && arg !== null) { put(String.fromCharCode(arg < 0 ? arg + 65536 : arg)); drop = uc; continue; }
        if (w === "uc" && arg !== null) { uc = arg; continue; }
        if (w === "ansicpg" && arg) { flush(); cp = rtfCp(arg); continue; }
        if (RTF_OUT.hasOwnProperty(w)) put(RTF_OUT[w]);
        continue;
      }
      i += 2;   // control symbol
      if (d === 39) { var hx = parseInt(rdBin(u.subarray(i, i + 2)), 16); i += 2; if (!isNaN(hx)) byte(hx); continue; }
      if (skip) continue;
      if (d === 42) { if (first) skip = depth; continue; }   // {\* ...}: a destination a reader may ignore
      if (d === 123 || d === 125 || d === 92) byte(d);
      else if (d === 126) put("\u00a0");
      else if (d === 95) put("\u2011");
      else if (d === 13 || d === 10) put("\n");
    }
    flush();
    return out.join("").replace(/\uF0B7/g, "\u2022").replace(/\uF0A7/g, "\u25AA").replace(/\uF0D8/g, "\u27A2").replace(/\uF0FC/g, "\u2713")   // Symbol/Wingdings list bullets
      .replace(/ \| \n/g, "\n").replace(/ \| $/, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  /* ------------------------------------------------------------------ MHTML (Chrome's "Save page as single file") */
  function rdMimeHead(s, p) {
    var h = {}, last = "", end = s.length;
    while (p < end) {
      var nl = s.indexOf("\n", p); if (nl < 0) nl = end;
      var line = s.slice(p, nl).replace(/\r$/, "");
      p = nl + 1;
      if (!line) break;
      if (/^[ \t]/.test(line)) { if (last) h[last] += " " + line.trim(); continue; }   // folded header
      var c = line.indexOf(":");
      if (c <= 0) continue;
      last = line.slice(0, c).trim().toLowerCase();
      if (!(last in h)) h[last] = line.slice(c + 1).trim(); else last = "";
    }
    return { h: h, end: Math.min(p, end) };
  }
  function rdParam(v, name) { var m = new RegExp("(?:^|;)\\s*" + name + "\\s*=\\s*(?:\"([^\"]*)\"|([^;\\s]+))", "i").exec(v || ""); return m ? (m[1] != null ? m[1] : m[2]) : ""; }
  function rdMimeType(v) { return String(v || "").split(";")[0].trim().toLowerCase(); }
  function rdMimeSplit(s, start, end, bd, out, depth) {
    var d = "--" + bd, i = s.indexOf(d, start);
    while (i >= 0 && i < end) {
      var a = i + d.length;
      if (s.substr(a, 2) === "--") break;   // closing delimiter
      var ls = s.indexOf("\n", a);
      if (ls < 0 || ls >= end) break;
      var nx = s.indexOf("\n" + d, ls);
      if (nx < 0 || nx > end) nx = end;
      var pe = nx > 0 && s.charAt(nx - 1) === "\r" ? nx - 1 : nx;
      var hd = rdMimeHead(s, ls + 1), ct = hd.h["content-type"] || "", ib = rdParam(ct, "boundary");
      if (/^multipart\//i.test(ct) && ib && depth < 4) rdMimeSplit(s, hd.end, pe, ib, out, depth + 1);
      else out.push({ h: hd.h, body: s.slice(Math.min(hd.end, pe), pe) });
      i = nx + 1;
    }
  }
  function rdQP(s) {
    s = s.replace(/=\r?\n/g, "");
    var u = new Uint8Array(s.length), n = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c === 61 && /^[0-9A-Fa-f]{2}$/.test(s.substr(i + 1, 2))) { u[n++] = parseInt(s.substr(i + 1, 2), 16); i += 2; }
      else u[n++] = c & 255;
    }
    return u.subarray(0, n);
  }
  function rdB64(s) {
    s = s.replace(/[^A-Za-z0-9+\/]/g, "");
    if (s.length % 4 === 1) s = s.slice(0, -1);
    while (s.length % 4) s += "=";
    try { return rdBytes(atob(s)); } catch (e) { return new Uint8Array(0); }
  }
  function rdMimeBytes(p) {
    var enc = String(p.h["content-transfer-encoding"] || "").trim().toLowerCase();
    return enc === "base64" ? rdB64(p.body) : enc === "quoted-printable" ? rdQP(p.body) : rdBytes(p.body);
  }
  function rdMimeText(p, html) {
    var u = rdMimeBytes(p), cs = rdParam(p.h["content-type"], "charset");
    return rdDec(u, rdBom(u) || cs || (html && rdCharset(u.subarray(0, 4096))) || rdTextEnc(u.subarray(0, 65536)) || "utf-8");
  }
  function mhtmlRead(f, ctx) {
    return rdBuf(f).then(function (b) {
      var s = rdBin(new Uint8Array(b)), top = rdMimeHead(s, 0), ct = top.h["content-type"] || "", bd = rdParam(ct, "boundary"), parts = [];
      if (/^multipart\//i.test(ct) && bd) rdMimeSplit(s, top.end, s.length, bd, parts, 0);
      else parts.push({ h: top.h, body: s.slice(top.end) });
      s = "";
      var html = [], plain = [], pics = [], lines = [], seen = {};
      parts.forEach(function (p) {
        var t = rdMimeType(p.h["content-type"] || "text/plain");
        if (t === "text/html" || t === "application/xhtml+xml") html.push(p);
        else if (t === "text/plain") plain.push(p);
        else if (/^image\/(png|jpe?g|pjpeg|gif|webp|bmp|avif)$/.test(t)) pics.push(p);   // CSS, fonts, scripts and SVG are skipped
      });
      var from = top.h["snapshot-content-location"] || (html[0] && html[0].h["content-location"]) || "";
      if (from) lines.push("Saved from: " + from);
      if (top.h.date) lines.push("Saved on: " + top.h.date);
      html.forEach(function (p, k) {
        var t = htmlFileText(rdMimeText(p, true)), key = clean(t);
        if (!key || seen[key]) return;
        seen[key] = 1;
        if (!k) lines.push(t);
        else if (clean(t.replace(/^Page title:.*/, "")).length >= 40) lines.push("=== Frame " + k + (p.h["content-location"] && !/^cid:/i.test(p.h["content-location"]) ? ": " + p.h["content-location"] : "") + " ===\n" + t);
      });
      if (!html.length) plain.forEach(function (p) { var t = rdMimeText(p, false).trim(); if (t) lines.push(t); });
      var imgs = [];
      return rdSeq(pics, function (p) {
        if (ctx.stop) return;
        var enc = String(p.h["content-transfer-encoding"] || "").toLowerCase();
        if ((enc.indexOf("base64") >= 0 ? p.body.replace(/\s+/g, "").length * 0.75 : p.body.length) <= RD.MEDIA_MIN) return;
        var u = rdMimeBytes(p);
        if (u.length <= RD.MEDIA_MIN || !rdSlot(ctx)) return;
        return rdImage(new Blob([u], { type: rdMimeType(p.h["content-type"]) }), "image " + (imgs.length + 1) + " in " + ctx.ref).then(function (im) {
          if (im) imgs.push(im); else rdUnslot(ctx);
        });
      }).then(function () {
        return { kind: "Web archive (MHTML)", text: lines.join("\n"), images: imgs, note: html.length || plain.length ? "" : "No web page was found inside this file." };
      });
    });
  }

  /* ------------------------------------------------------------------ ZIP: central directory, stored and deflated entries */
  function rdU64(dv, at) { return dv.getUint32(at, true) + dv.getUint32(at + 4, true) * 4294967296; }
  function zipOpen(f) {
    var size = f.size, base = Math.max(0, size - 65557 - 20);
    return rdSlice(f, base, size).then(function (t) {
      var dv = new DataView(t.buffer, t.byteOffset, t.byteLength), e = -1, i;
      for (i = t.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
      if (e < 0) throw rdErr("not a ZIP file");
      var count = dv.getUint16(e + 10, true), cdSize = dv.getUint32(e + 12, true), cdOff = dv.getUint32(e + 16, true);
      if ((count === 0xFFFF || cdSize === 0xFFFFFFFF || cdOff === 0xFFFFFFFF) && e >= 20 && dv.getUint32(e - 20, true) === 0x07064b50) {
        var at = rdU64(dv, e - 12);   // ZIP64 end of central directory record
        return rdSlice(f, at, at + 56).then(function (r) {
          var d2 = new DataView(r.buffer, r.byteOffset, r.byteLength);
          if (r.length < 56 || d2.getUint32(0, true) !== 0x06064b50) throw rdErr("damaged");
          return zipDir(f, rdU64(d2, 48), rdU64(d2, 40), 0);
        });
      }
      var shift = Math.max(0, base + e - (cdOff + cdSize));   // data in front of the archive (self-extracting files)
      return zipDir(f, cdOff + shift, cdSize, shift);
    });
  }
  function zipDir(f, off, len, shift) {
    if (off + len > f.size || len > 64 * 1048576) return Promise.reject(rdErr("damaged"));
    return rdSlice(f, off, off + len).then(function (cd) {
      var dv = new DataView(cd.buffer, cd.byteOffset, cd.byteLength), p = 0, list = [], by = {};
      while (p + 46 <= cd.length && dv.getUint32(p, true) === 0x02014b50) {
        var flags = dv.getUint16(p + 8, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
        var e = { flags: flags, method: dv.getUint16(p + 10, true), csize: dv.getUint32(p + 20, true), usize: dv.getUint32(p + 24, true), off: dv.getUint32(p + 42, true) };
        var raw = cd.subarray(p + 46, p + 46 + nl), nm;
        if (flags & 0x800) nm = rdDec(raw, "utf-8");
        else { try { nm = new TextDecoder("utf-8", { fatal: true }).decode(raw); } catch (x) { nm = rdDec(raw, "windows-1252"); } }
        e.name = nm.replace(/\\/g, "/").replace(/^(\.?\/)+/, "");
        for (var x = p + 46 + nl, xe = x + xl; x + 4 <= xe; ) {   // ZIP64 sizes and offset
          var id = dv.getUint16(x, true), sz = dv.getUint16(x + 2, true), q = x + 4, qe = Math.min(q + sz, xe);
          if (id === 1) {
            if (e.usize === 0xFFFFFFFF && q + 8 <= qe) { e.usize = rdU64(dv, q); q += 8; }
            if (e.csize === 0xFFFFFFFF && q + 8 <= qe) { e.csize = rdU64(dv, q); q += 8; }
            if (e.off === 0xFFFFFFFF && q + 8 <= qe) { e.off = rdU64(dv, q); q += 8; }
          }
          x += 4 + sz;
        }
        e.off += shift;
        e.dir = /\/$/.test(e.name);
        list.push(e);
        if (!by[e.name]) by[e.name] = e;
        p += 46 + nl + xl + cl;
      }
      if (!list.length && len) throw rdErr("damaged");
      return { list: list, by: by };
    });
  }
  /* An entry's bytes as a Blob: stored entries are a slice of the file; deflated ones are unpacked, at most `max` bytes. */
  function zipData(f, e, max) {
    if (e.flags & 1) return Promise.reject(rdErr("password-protected"));
    if (e.method !== 0 && e.method !== 8) return Promise.reject(rdErr("packed in a way this browser can't unpack"));
    if (e.usize > max) return Promise.reject(rdErr("over the " + Math.round(RD.ZIP_MAX / 1048576) + " MB unpacking limit"));
    return rdSlice(f, e.off, e.off + 30).then(function (h) {
      var dv = new DataView(h.buffer, h.byteOffset, h.byteLength);
      if (h.length < 30 || dv.getUint32(0, true) !== 0x04034b50) throw rdErr("damaged");
      var at = e.off + 30 + dv.getUint16(26, true) + dv.getUint16(28, true), raw = f.slice(at, at + e.csize);
      if (e.method === 0) return raw;
      var ds;
      try { ds = new DecompressionStream("deflate-raw"); } catch (x) { throw rdErr("this browser can't unpack ZIP files"); }
      var rd = raw.stream().pipeThrough(ds).getReader(), parts = [], got = 0, lim = Math.min(max, e.usize + 1024);
      return rdStep(new Promise(function (res, rej) {
        (function pump() {
          rd.read().then(function (r) {
            if (r.done) { res(new Blob(parts)); return; }
            got += r.value.byteLength;
            if (got > lim) { rd.cancel().catch(function () { /* stopped */ }); rej(rdErr("damaged: it unpacks larger than it says")); return; }
            parts.push(r.value);
            pump();
          }, function () { rej(rdErr("damaged")); });
        })();
      }), RD.OPEN, function () { rd.cancel().catch(function () { /* stopped */ }); });
    });
  }
  function zipText(f, e, ctx) {
    if (!e) return Promise.resolve("");
    return zipData(f, e, ctx.zipLeft.n).then(function (b) {
      ctx.zipLeft.n -= b.size;
      return rdStep(b.arrayBuffer(), RD.OPEN);
    }).then(function (ab) { var u = new Uint8Array(ab); return rdDec(u, rdBom(u) || "utf-8"); });
  }
  function rdJunk(n) { var b = rdBase(n); return /^__MACOSX\//.test(n) || /^\._/.test(b) || b === ".DS_Store" || b === "Thumbs.db" || b === "desktop.ini"; }
  function rdNum(a, b) {
    var x = +((/(\d+)\D*$/.exec(a.name) || [0, 0])[1]), y = +((/(\d+)\D*$/.exec(b.name) || [0, 0])[1]);
    return x - y || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  }
  function zipKind(z) {
    var by = z.by;
    if (by["word/document.xml"]) return "docx";
    if (by["xl/workbook.xml"]) return "xlsx";
    if (by["ppt/presentation.xml"]) return "pptx";
    if (by["content.xml"] && (by.mimetype || by["META-INF/manifest.xml"])) return "odf";
    if (by["[Content_Types].xml"]) {
      for (var i = 0; i < z.list.length; i++) { var m = /^(word|xl|ppt)\//.exec(z.list[i].name); if (m) return { word: "docx", xl: "xlsx", ppt: "pptx" }[m[1]]; }
    }
    return "zip";
  }
  function zipFamily(f, ctx) {
    return rdStep(zipOpen(f), RD.OPEN).then(function (z) {
      var k = zipKind(z), named = RD_EXT[ctx.ext];
      if (RD_ZIPLIKE[named] && named !== k) ctx.mismatch = "Named ." + ctx.ext + " but it holds " + RD_WHAT[k] + ", so it was read as that.";
      ctx.kind = RD_KIND[k];
      if (k === "docx") return docxRead(f, ctx, z);
      if (k === "xlsx") return xlsxRead(f, ctx, z);
      if (k === "pptx") return pptxRead(f, ctx, z);
      if (k === "odf") return odfRead(f, ctx, z);
      if (ctx.zipDepth >= RD.ZIP_DEPTH) return { kind: "ZIP archive", note: "Not opened: ZIP files inside ZIP files are opened only one level down." };
      return zipRead(f, ctx, z);
    }, function () {
      throw rdErr("", "This " + ({ docx: "Word document", xlsx: "spreadsheet", pptx: "slide deck", odf: "OpenDocument file" }[RD_EXT[ctx.ext]] || "ZIP file") + " couldn't be opened; it may be damaged.");
    });
  }
  /* Every entry goes back through readOne (a ZIP inside a ZIP is opened once). */
  function zipRead(f, ctx, z) {
    var all = z.list.filter(function (e) { return !e.dir && !rdJunk(e.name); }), files = all.slice(0, RD.ZIP_FILES);
    var out = [], imgs = [], bad = [], notes = [];
    if (ctx.top) ctx.until = Math.max(ctx.until, ctx.t0 + RD.ARCHIVE);
    function build() {
      var nt = [];
      if (all.length > files.length) nt.push("Only the first " + files.length + " of " + all.length + " files were read.");
      if (bad.length) nt.push("Not read: " + bad.join("; ") + ".");
      if (notes.length) nt.push(notes.join(" "));
      return {
        kind: "ZIP archive (" + rdPlural(all.length, "file", "files") + ")", images: imgs.slice(), note: nt.join(" "),
        text: "Files in " + ctx.ref + ": " + (all.length ? all.map(function (e) { return e.name; }).join(", ") : "none") + (out.length ? "\n\n" + out.join("\n\n") : "")
      };
    }
    ctx.partial = build;
    return rdSeq(files, function (e) {
      if (ctx.stop) return;
      if (rdLate(ctx, 1500)) { bad.push(e.name + " (time limit reached)"); return; }
      var ext = rdExt(e.name), fam = RD_EXT[ext], media = e.method === 0 && (fam === "video" || fam === "audio");
      if ((RD_WHOLE[fam] || fam === "text") && e.usize > RD.TEXT_MAX) { bad.push(e.name + " (over 100 MB: too large to read here)"); return; }
      return zipData(f, e, media ? Infinity : ctx.zipLeft.n).then(function (blob) {
        if (!media) ctx.zipLeft.n -= blob.size;   // stored video and audio are read in place, not unpacked
        return readOne(new File([blob], rdBase(e.name), { type: RD_MIME[ext] || "" }), { parent: ctx, path: e.name });
      }).then(function (it) {
        if (ctx.stop) return;
        if (it.error) bad.push(e.name + " (" + rdLower(it.error) + ")");
        else if (it.kind === "Other") bad.push(e.name + " (not a readable type)");
        if (it.text || it.images.length) out.push("=== " + e.name + " (" + it.kind + ") ===\n" + (it.text || "[sent as " + (it.images.length > 1 ? it.images.length + " images" : "an image") + "]"));
        if (it.note && !it.error && it.kind !== "Other") notes.push(e.name + ": " + it.note);
        imgs.push.apply(imgs, it.images);
      }, function (err) { bad.push(e.name + " (" + ((err && err.why) || "couldn't be unpacked") + ")"); });
    }).then(build);
  }

  /* ------------------------------------------------------------------ Office and OpenDocument helpers */
  function rdXml(s) {
    var d;
    try { d = new DOMParser().parseFromString(String(s || "").replace(/^\ufeff/, ""), "application/xml"); } catch (e) { return null; }
    var root = d && d.documentElement;
    if (!root || root.localName === "parsererror") return null;
    Array.prototype.slice.call(d.getElementsByTagName("parsererror")).forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
    return d;   // a damaged part still gives what was read before the damage
  }
  function rdKids(el) { var a = [], c = el ? el.firstElementChild : null; while (c) { a.push(c); c = c.nextElementSibling; } return a; }
  function rdKid(el, name) { var c = el ? el.firstElementChild : null; while (c) { if (c.localName === name) return c; c = c.nextElementSibling; } return null; }
  function rdAttr(el, name) {
    if (!el || !el.attributes) return null;
    for (var i = 0; i < el.attributes.length; i++) if (el.attributes[i].localName === name) return el.attributes[i].value;
    return null;
  }
  function rdEnt(s) {
    return String(s).replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-fA-F]+);/g, function (m, e) {
      if (e === "lt") return "<"; if (e === "gt") return ">"; if (e === "amp") return "&"; if (e === "quot") return "\""; if (e === "apos") return "'";
      try { return String.fromCodePoint(e.charAt(1) === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)); } catch (x) { return ""; }
    });
  }
  function rdAttrRe(a, name) {
    var m = new RegExp("(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')").exec(a || "");
    return m ? rdEnt(m[1] != null ? m[1] : m[2]) : null;
  }
  function rdRels(xml) {
    var by = {}, list = [], re = /<(?:\w+:)?Relationship\b([^>]*)>/g, m;
    while ((m = re.exec(xml || ""))) {
      if (rdAttrRe(m[1], "TargetMode") === "External") continue;
      var r = { id: rdAttrRe(m[1], "Id"), type: rdAttrRe(m[1], "Type") || "", target: rdAttrRe(m[1], "Target") || "" };
      by[r.id] = r; list.push(r);
    }
    return { by: by, list: list };
  }
  function rdRelsOf(path) { return path.replace(/([^\/]*)$/, "_rels/$1.rels"); }
  function rdDir(path) { return path.replace(/[^\/]*$/, ""); }
  function rdJoin(dir, t) {
    try { t = decodeURIComponent(t); } catch (e) { /* keep as is */ }
    var out = [];
    (t.charAt(0) === "/" ? t.slice(1) : dir + t).split("/").forEach(function (p) { if (p === "..") out.pop(); else if (p && p !== ".") out.push(p); });
    return out.join("/");
  }
  /* The main part (word/document.xml etc.), from _rels/.rels when it isn't where it usually is. */
  function rdMainPart(f, ctx, z, dflt) {
    if (z.by[dflt]) return Promise.resolve(dflt);
    return zipText(f, z.by["_rels/.rels"], ctx).then(function (x) {
      var r = rdRels(x).list.filter(function (r) { return /\/officeDocument$/.test(r.type); })[0], p = r && rdJoin("", r.target);
      if (!p || !z.by[p]) throw rdErr("damaged");
      return p;
    });
  }
  /* Embedded pictures over 15 KB, as images. */
  function rdZipImages(f, ctx, entries, label) {
    var out = [];
    return rdSeq(entries, function (e) {
      if (ctx.stop || !e || e.usize < RD.MEDIA_MIN || !/\.(png|jpe?g|gif|webp|bmp)$/i.test(e.name) || !rdSlot(ctx)) return;
      return zipData(f, e, ctx.zipLeft.n).then(function (b) {
        ctx.zipLeft.n -= b.size;
        return rdImage(b, label(out.length + 1, e));
      }).then(function (im) { if (im) out.push(im); else rdUnslot(ctx); }, function () { rdUnslot(ctx); });
    }).then(function () { return out; });
  }

  /* ------------------------------------------------------------------ Word (.docx) */
  function docxRead(f, ctx, z) {
    return rdMainPart(f, ctx, z, "word/document.xml").then(function (main) {
      return zipText(f, z.by[main], ctx).then(function (xml) {
        var parts = [docxText(xml, "body")], dir = rdDir(main);
        var extra = [["footnotes", "Footnotes", "footnote"], ["endnotes", "Endnotes", "endnote"], ["comments", "Comments", "comment"], ["(?:header|footer)\\d*", "Headers and footers", "hf"]];
        return rdSeq(extra, function (x) {
          var re = new RegExp("^" + dir.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&") + x[0] + "\\.xml$"), lines = [];
          return rdSeq(z.list.filter(function (e) { return re.test(e.name); }).sort(rdNum), function (e) {
            return zipText(f, e, ctx).then(function (t) {
              docxText(t, x[2]).split("\n").forEach(function (l) { if (l && (x[2] !== "hf" || lines.indexOf(l) < 0)) lines.push(l); });
            }, function () { /* an unreadable extra part is skipped */ });
          }).then(function () { if (lines.length) parts.push("=== " + x[1] + " ===\n" + lines.join("\n")); });
        }).then(function () {
          var media = z.list.filter(function (e) { return e.name.indexOf(dir + "media/") === 0; }).sort(rdNum);
          return rdZipImages(f, ctx, media, function (k) { return "image " + k + " in " + ctx.ref; });
        }).then(function (imgs) {
          var text = parts.filter(Boolean).join("\n\n");
          return { kind: "Word document", text: text, images: imgs, note: text || imgs.length ? "" : "No text was found in this document." };
        });
      });
    });
  }
  function docxText(xml, mode) {
    var d = rdXml(xml), lines = [];
    if (!d) return "";
    var root = d.documentElement;
    if (mode === "body") docxBlocks(rdKid(root, "body") || root, lines);
    else if (mode === "hf") docxBlocks(root, lines);
    else rdKids(root).forEach(function (n) {
      if (n.localName !== mode) return;
      var ty = rdAttr(n, "type");
      if (ty && ty !== "normal") return;   // separator lines
      var sub = [];
      docxBlocks(n, sub);
      var t = sub.join(" ").replace(/\s+/g, " ").trim();
      if (t) lines.push(mode === "comment" ? "- " + (rdAttr(n, "author") || "Comment") + ": " + t : "[" + (rdAttr(n, "id") || lines.length + 1) + "] " + t);
    });
    return lines.join("\n");
  }
  function docxBlocks(el, lines) {
    rdKids(el).forEach(function (n) {
      var ln = n.localName;
      if (ln === "p") docxPara(n, lines);
      else if (ln === "tbl") docxTable(n, lines);
      else if (ln === "AlternateContent") { var c = rdKids(n)[0]; if (c) docxBlocks(c, lines); }   // Choice; Fallback repeats it
      else if (ln !== "del" && ln !== "moveFrom" && ln !== "sectPr" && ln !== "tblPr" && ln !== "tblGrid") docxBlocks(n, lines);
    });
  }
  function docxPara(p, lines) {
    var buf = "", extra = [];
    (function inl(el) {
      rdKids(el).forEach(function (n) {
        var ln = n.localName;
        if (ln === "t") buf += n.textContent;
        else if (ln === "tab" || ln === "ptab") buf += "\t";
        else if (ln === "br" || ln === "cr") buf += "\n";
        else if (ln === "noBreakHyphen") buf += "-";
        else if (ln === "footnoteReference" || ln === "endnoteReference") buf += "[" + (rdAttr(n, "id") || "") + "]";
        else if (ln === "txbxContent") docxBlocks(n, extra);
        else if (ln === "AlternateContent") { var c = rdKids(n)[0]; if (c) inl(c); }
        else if (ln !== "pPr" && ln !== "rPr" && ln !== "del" && ln !== "moveFrom" && ln !== "delText" && ln !== "instrText" && ln !== "fldData") inl(n);
      });
    })(p);
    var pr = rdKid(p, "pPr"), st = rdAttr(rdKid(pr, "pStyle"), "val") || "", t = buf.replace(/^[ \t]+|\s+$/g, "");
    if (t) lines.push((/^(heading|title)/i.test(st) ? "## " : rdKid(pr, "numPr") || /^list/i.test(st) ? "- " : "") + t);
    extra.forEach(function (l) { lines.push(l); });
  }
  function docxTable(t, lines) {
    (function rows(el) {
      rdKids(el).forEach(function (r) {
        if (r.localName === "tr") {
          var cells = [];
          (function tcs(x) {
            rdKids(x).forEach(function (c) {
              if (c.localName === "tc") { var sub = []; docxBlocks(c, sub); cells.push(sub.join(" ").replace(/\s+/g, " ").trim()); }
              else if (c.localName === "sdt" || c.localName === "sdtContent" || c.localName === "customXml") tcs(c);
            });
          })(r);
          while (cells.length && !cells[cells.length - 1]) cells.pop();
          if (cells.length) lines.push(cells.join(" | "));
        } else if (r.localName === "sdt" || r.localName === "sdtContent" || r.localName === "customXml") rows(r);
      });
    })(t);
  }

  /* ------------------------------------------------------------------ Excel (.xlsx): read with patterns, so large sheets stay light */
  function rdOx(s) { return rdEnt(s).replace(/_x([0-9A-Fa-f]{4})_/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); }); }
  function xlsxRich(s) {
    s = String(s || "").replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, "");   // phonetic guides
    var t = "", re = /<(?:\w+:)?t\b[^>]*>([\s\S]*?)<\/(?:\w+:)?t>/g, m;
    while ((m = re.exec(s))) t += m[1];
    return rdOx(t);
  }
  function xlsxStrings(xml) {
    var out = [], re = /<(?:\w+:)?si\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?si>)/g, m;
    while ((m = re.exec(xml || ""))) out.push(m[1] ? xlsxRich(m[1]) : "");
    return out;
  }
  function xlsxCol(s) { var n = 0; for (var i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; }
  function xlsxRows(xml, sst) {
    var rows = [], reRow = /<(?:\w+:)?row\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g, m;
    while ((m = reRow.exec(xml))) {
      if (!m[1]) continue;
      var cells = [], reC = /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g, c, col = 0, any = false;
      while ((c = reC.exec(m[1]))) {
        var a = c[1], body = c[2] || "", r = /(?:^|\s)r\s*=\s*"([A-Z]+)\d*"/.exec(a), ty = (/(?:^|\s)t\s*=\s*"(\w+)"/.exec(a) || [])[1] || "n";
        if (r) col = xlsxCol(r[1]);
        var v = /<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(body), val;
        if (ty === "s") val = v ? sst[+v[1]] || "" : "";
        else if (ty === "inlineStr") val = xlsxRich(body);
        else if (ty === "b") val = v ? (v[1] === "1" ? "TRUE" : "FALSE") : "";
        else val = v ? rdOx(v[1]) : "";
        if (val !== "") { cells[col] = val.replace(/[\t\r\n]+/g, " "); any = true; }
        col++;
      }
      if (any) { for (var i = 0; i < cells.length; i++) if (cells[i] == null) cells[i] = ""; rows.push(cells.join("\t")); }
    }
    return rows;
  }
  function xlsxRead(f, ctx, z) {
    return rdMainPart(f, ctx, z, "xl/workbook.xml").then(function (wb) {
      return Promise.all([zipText(f, z.by[wb], ctx), zipText(f, z.by[rdRelsOf(wb)], ctx), zipText(f, z.by[rdDir(wb) + "sharedStrings.xml"], ctx)]).then(function (r) {
        var sst = xlsxStrings(r[2]), rels = rdRels(r[1]), sheets = [], parts = [], miss = [], re = /<(?:\w+:)?sheet\b([^>]*?)\/?>/g, m;
        while ((m = re.exec(r[0]))) {
          var rel = rels.by[rdAttrRe(m[1], "\\w+:id")], state = rdAttrRe(m[1], "state");
          sheets.push({ name: rdAttrRe(m[1], "name") || "Sheet " + (sheets.length + 1), path: rel ? rdJoin(rdDir(wb), rel.target) : "", hidden: state === "hidden" || state === "veryHidden" });
        }
        if (!sheets.length) sheets = z.list.filter(function (e) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(e.name); }).sort(rdNum).map(function (e, k) { return { name: "Sheet " + (k + 1), path: e.name }; });
        return rdSeq(sheets, function (s) {
          if (ctx.stop) return;
          if (!z.by[s.path]) { miss.push(s.name); return; }
          return zipText(f, z.by[s.path], ctx).then(function (xml) {
            var rows = xlsxRows(xml, sst);
            parts.push("=== Sheet: " + s.name + (s.hidden ? " (hidden)" : "") + " ===\n" + (rows.length ? rows.join("\n") : "(empty)"));
          }, function (e) { miss.push(s.name + " (" + ((e && e.why) || "damaged") + ")"); });
        }).then(function () { return { kind: "Spreadsheet", text: parts.join("\n\n"), note: miss.length ? "Sheets not read: " + miss.join(", ") + "." : "" }; });
      });
    });
  }

  /* ------------------------------------------------------------------ PowerPoint (.pptx) */
  function pptxPara(p) {
    var s = "";
    rdKids(p).forEach(function (n) {
      if (n.localName === "r" || n.localName === "fld") { var t = rdKid(n, "t"); if (t) s += t.textContent; }
      else if (n.localName === "br") s += "\n";
    });
    return s;
  }
  function pptxLines(el, lines) {
    rdKids(el).forEach(function (n) {
      var ln = n.localName;
      if (ln === "AlternateContent") { var c = rdKids(n)[0]; if (c) pptxLines(c, lines); }
      else if (ln === "tbl") rdKids(n).forEach(function (tr) {
        if (tr.localName !== "tr") return;
        var cells = rdKids(tr).filter(function (c) { return c.localName === "tc"; }).map(function (c) { return pptxLines(c, []).join(" ").replace(/\s+/g, " ").trim(); });
        while (cells.length && !cells[cells.length - 1]) cells.pop();
        if (cells.length) lines.push(cells.join(" | "));
      });
      else if (ln === "p") { var t = pptxPara(n).trim(); if (t) lines.push(t); }
      else pptxLines(n, lines);
    });
    return lines;
  }
  function pptxRead(f, ctx, z) {
    return rdMainPart(f, ctx, z, "ppt/presentation.xml").then(function (pres) {
      return Promise.all([zipText(f, z.by[pres], ctx), zipText(f, z.by[rdRelsOf(pres)], ctx)]).then(function (r) {
        var rels = rdRels(r[1]), order = [], re = /<(?:\w+:)?sldId\b([^>]*?)\/?>/g, m, parts = [], media = [], slideOf = {};
        while ((m = re.exec(r[0]))) {   // slides in presentation order, which file names don't follow after a reorder
          var rel = rels.by[rdAttrRe(m[1], "\\w+:id")], p = rel && rdJoin(rdDir(pres), rel.target);
          if (p && z.by[p]) order.push(p);
        }
        if (!order.length) order = z.list.filter(function (e) { return /^ppt\/slides\/slide\d+\.xml$/.test(e.name); }).sort(rdNum).map(function (e) { return e.name; });
        return rdSeq(order, function (path, idx) {
          if (ctx.stop) return;
          var no = idx + 1;
          return Promise.all([zipText(f, z.by[path], ctx), zipText(f, z.by[rdRelsOf(path)], ctx)]).then(function (x) {
            var d = rdXml(x[0]), lines = d ? pptxLines(d.documentElement, []) : [], notes = "";
            rdRels(x[1]).list.forEach(function (rl) {
              var t = rdJoin(rdDir(path), rl.target);
              if (/\/notesSlide$/.test(rl.type)) notes = t;
              else if (/\/image$/.test(rl.type) && z.by[t] && !slideOf[t]) { slideOf[t] = no; media.push(z.by[t]); }
            });
            var head = "=== Slide " + no + (d && rdAttr(d.documentElement, "show") === "0" ? " (hidden)" : "") + " ===" + (lines.length ? "\n" + lines.join("\n") : "");
            if (!z.by[notes]) { parts.push(head); return; }
            return zipText(f, z.by[notes], ctx).then(function (nx) {
              var nd = rdXml(nx), nl = [];
              if (nd) Array.prototype.forEach.call(nd.getElementsByTagNameNS("*", "sp"), function (sp) {
                var ph = sp.getElementsByTagNameNS("*", "ph")[0];
                if (ph && rdAttr(ph, "type") === "body") pptxLines(sp, nl);
              });
              parts.push(head + (nl.length ? "\nNotes: " + nl.join("\n") : ""));
            }, function () { parts.push(head); });
          }, function () { parts.push("=== Slide " + no + " ===\n(couldn't be read)"); });
        }).then(function () {
          return rdZipImages(f, ctx, media, function (k, e) { return "image " + k + " in " + ctx.ref + " (slide " + slideOf[e.name] + ")"; });
        }).then(function (imgs) { return { kind: "Slides", text: parts.join("\n\n"), images: imgs }; });
      });
    });
  }

  /* ------------------------------------------------------------------ OpenDocument (.odt, .ods, .odp) */
  function odfInline(el, extra) {
    var s = "";
    Array.prototype.forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3) { s += n.nodeValue.replace(/[ \t\r\n]+/g, " "); return; }
      if (n.nodeType !== 1) return;
      var ln = n.localName;
      if (ln === "s") s += new Array(Math.min(+rdAttr(n, "c") || 1, 200) + 1).join(" ");
      else if (ln === "tab") s += "\t";
      else if (ln === "line-break") s += "\n";
      else if (ln === "note") { var b = rdKid(n, "note-body"), sub = []; if (b) { odfBlocks(b, sub, {}); s += " [Note: " + sub.join(" ") + "]"; } }
      else if (ln === "frame" || ln === "text-box" || ln === "custom-shape" || ln === "g") odfBlocks(n, extra, {});
      else if (!/^(annotation|annotation-end|bookmark|bookmark-start|bookmark-end|soft-page-break|change|change-start|change-end|note-citation|reference-mark|reference-mark-start|reference-mark-end)$/.test(ln)) s += odfInline(n, extra);
    });
    return s;
  }
  function odfBlocks(el, lines, st) {
    rdKids(el).forEach(function (n) {
      var ln = n.localName, extra = [], t;
      if (ln === "h" || ln === "p") {
        t = odfInline(n, extra).replace(/^ +| +$/g, "");
        if (t) lines.push((ln === "h" ? "## " : "") + t);
        extra.forEach(function (l) { lines.push(l); });
      } else if (ln === "list-item" || ln === "list-header") {
        var sub = [];
        odfBlocks(n, sub, st);
        sub.forEach(function (l, k) { lines.push(k || /^(- |## )/.test(l) ? l : "- " + l); });
      } else if (ln === "table") {
        if (st.sheets) lines.push("=== Sheet: " + (rdAttr(n, "name") || "Sheet") + " ===");
        odfTable(n, lines);
      } else if (ln === "page") {
        st.slide = (st.slide || 0) + 1;
        lines.push("=== Slide " + st.slide + " ===");
        odfBlocks(n, lines, st);
      } else if (ln === "notes") {   // the notes frame only, not the page thumbnail or the page-number placeholder
        var nl = [];
        rdKids(n).forEach(function (fr) { if (rdAttr(fr, "class") === "notes") odfBlocks(fr, nl, {}); });
        if (nl.length) lines.push("Notes: " + nl.join("\n"));
      } else if (!/^(tracked-changes|annotation|sequence-decls|variable-decls|user-field-decls|forms|named-expressions|database-ranges|table-columns|table-column|table-column-group)$/.test(ln)) odfBlocks(n, lines, st);
    });
  }
  function odfTable(t, lines) {
    (function rows(el) {
      rdKids(el).forEach(function (r) {
        if (r.localName === "table-row") {
          var cells = [];
          rdKids(r).forEach(function (c) {
            if (c.localName !== "table-cell" && c.localName !== "covered-table-cell") return;
            var sub = [], rep = Math.max(1, +rdAttr(c, "number-columns-repeated") || 1), v;
            odfBlocks(c, sub, {});
            v = sub.join(" ").replace(/\s+/g, " ").trim();
            for (var k = 0; k < Math.min(rep, v ? 50 : 1000); k++) cells.push(v);
          });
          while (cells.length && !cells[cells.length - 1]) cells.pop();
          if (cells.length) lines.push(cells.join(" | "));
        } else if (/^table-(rows|header-rows|row-group)$/.test(r.localName)) rows(r);
      });
    })(t);
  }
  function odfRead(f, ctx, z) {
    return zipText(f, z.by["content.xml"], ctx).then(function (xml) {
      var d = rdXml(xml);
      if (!d) throw rdErr("damaged");
      var body = rdKid(d.documentElement, "body"), inner = rdKids(body)[0], tag = inner ? inner.localName : "text", lines = [];
      odfBlocks(inner || d.documentElement, lines, { sheets: tag === "spreadsheet" });
      var media = z.list.filter(function (e) { return /^Pictures\//.test(e.name); }).sort(rdNum);
      return rdZipImages(f, ctx, media, function (k) { return "image " + k + " in " + ctx.ref; }).then(function (imgs) {
        return {
          kind: tag === "spreadsheet" ? "OpenDocument spreadsheet" : tag === "presentation" || tag === "drawing" ? "OpenDocument presentation" : "OpenDocument text",
          text: lines.join("\n"), images: imgs
        };
      });
    });
  }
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
