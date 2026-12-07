// Pure matching logic. Works in the browser (window.BinBuddy) and in Node (module.exports).
(function (root) {
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9\- ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function stem(w) {
    return w.length > 3 ? w.replace(/(es|s)$/, "") : w;
  }
  // Returns matches sorted best first. Never invents: no match returns [].
  function classify(query, data) {
    var q = norm(query);
    if (!q) return [];
    var qTokens = q.split(" ").map(stem);
    var out = [];
    data.items.forEach(function (item) {
      var best = 0;
      var terms = item.keywords.concat([item.name]);
      terms.forEach(function (t) {
        var nt = norm(t);
        if (!nt) return;
        if (q === nt) best = Math.max(best, 100);
        else if (q.indexOf(nt) !== -1) best = Math.max(best, 60 + nt.length);
        else {
          var tt = nt.split(" ").map(stem);
          var hit = tt.filter(function (w) { return qTokens.indexOf(w) !== -1; }).length;
          if (hit === tt.length && hit > 0) best = Math.max(best, 50 + hit);
          else if (hit > 0) best = Math.max(best, 10 + hit);
        }
      });
      if (best >= 50) out.push({ item: item, score: best });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 5);
  }
  var api = { classify: classify, norm: norm };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BinBuddy = api;
})(typeof window !== "undefined" ? window : this);
