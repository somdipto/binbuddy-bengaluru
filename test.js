const assert = require("assert");
const { classify } = require("./classify.js");
const data = require("./data.json");
const top = (q) => { const r = classify(q, data); return r.length ? r[0].item.category : null; };
const cases = [
  ["banana peel", "wet"], ["eggshells", "wet"], ["leftover rice", "wet"],
  ["milk packet", "dry"], ["pizza box", "dry"], ["old mattress", "dry"],
  ["cellphone charger", "ewaste"], ["CFL bulb", "ewaste"], ["old batteries", "ewaste"],
  ["sanitary napkin", "sanitary"], ["baby diaper", "sanitary"], ["human hair", "sanitary"],
  ["half used paint", "hazardous"], ["expired medicine", "hazardous"], ["razor", "hazardous"],
  ["broken glass table", "bulky"], ["old furniture", "bulky"],
];
let fail = 0;
for (const [q, want] of cases) {
  const got = top(q);
  if (got !== want) { console.log("FAIL", q, "want", want, "got", got); fail++; }
}
// No invention: unknown items return no match.
assert.deepStrictEqual(classify("quantum flux capacitor", data), []);
assert.deepStrictEqual(classify("", data), []);
// Every item cites a source and a reference.
for (const it of data.items) { assert(it.source.startsWith("https://"), it.name); assert(it.ref, it.name); assert(data.bins[it.category], it.name); }
console.log(cases.length + " classify cases, " + data.items.length + " items, failures: " + fail);
process.exit(fail ? 1 : 0);
