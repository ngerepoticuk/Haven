/* ai.js — lapisan AI BYOK (1 pintu). Default Gemini (ramah browser/CORS,
   key gratis dari Google AI Studio). Modul panggil AI.ask(), tak sentuh API. */
window.AI = (function () {
  function key() { return Store.get("apikey", ""); }
  function provider() { return (APP.ai && APP.ai.provider) || "gemini"; }
  function model() { return (APP.ai && APP.ai.model) || "gemini-3.6-flash"; }

  function buildRequest(o) {
    var body = { contents: [{ role: "user", parts: [{ text: o.prompt || "" }] }] };
    if (o.system) body.systemInstruction = { parts: [{ text: o.system }] };
    var config = {};
    if (o.json) config.responseMimeType = "application/json";
    if (typeof o.topP === "number") config.topP = o.topP;
    if (typeof o.maxTokens === "number") config.maxOutputTokens = o.maxTokens;
    if (typeof o.candidateCount === "number") config.candidateCount = o.candidateCount;
    if (o.stop) config.stopSequences = Array.isArray(o.stop) ? o.stop : [o.stop];
    if (Object.keys(config).length) body.generationConfig = config;
    return body;
  }

  async function gemini(k, o) {
    var url = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model()) + ":generateContent?key=" + encodeURIComponent(k);
    var r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildRequest(o))
    });
    if (!r.ok) {
      var t = await r.text(); var msg = "AI error " + r.status;
      try { msg = JSON.parse(t).error.message || msg; } catch (e) {}
      throw new Error(msg);
    }
    var d = await r.json();
    var candidate = ((d.candidates || [])[0]) || {};
    var parts = (candidate.content || {}).parts || (((candidate.output || [])[0] || {}).content || {}).parts;
    var txt = parts && parts[0] ? parts[0].text : "";
    if (o.json) {
      try { return JSON.parse(txt); } catch (e) { return txt; }
    }
    return txt;
  }

  async function ask(o) {
    o = o || {};
    var k = key();
    if (!k) { var e = new Error("Belum ada API key. Buka Pengaturan."); e.code = "NO_KEY"; throw e; }
    if (provider() !== "gemini") { throw new Error("Provider AI tidak didukung: " + provider()); }
    return gemini(k, o);
  }
  return { ask: ask, hasKey: function () { return !!key(); } };
})();
