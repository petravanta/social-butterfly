// Checks what the JSON Schemas can't: unique ids, and that every reference to a pain point or trait exists.
// Run: node scripts/check-data.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'data');
const load = n => JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'));
const errors = [];
const sets = ['pain-points', 'tips', 'challenges', 'traits', 'personality-items', 'cues'];
const data = Object.fromEntries(sets.map(n => [n, load(n)]));
for (const n of sets) {
  const seen = new Set();
  for (const e of data[n]) { if (seen.has(e.id)) errors.push(`${n}: id ${e.id} is used twice`); seen.add(e.id); }
}
const pp = new Set(data['pain-points'].map(p => p.id)), traits = new Set(data.traits.map(t => t.id));
for (const n of ['tips', 'challenges']) for (const e of data[n]) for (const p of e.painPoints)
  if (!pp.has(p)) errors.push(`${n}/${e.id}: unknown pain point ${p}`);
for (const p of pp) if (!data.tips.some(t => t.painPoints.includes(p))) errors.push(`pain point ${p} has no tips`);
for (const p of pp) if (!data.challenges.some(t => t.painPoints.includes(p))) errors.push(`pain point ${p} has no challenges`);
for (const t of data.traits) if (t.related && !traits.has(t.related)) errors.push(`traits/${t.id}: unknown related ${t.related}`);
for (const t of traits) if (!data['personality-items'].some(i => i.trait === t)) errors.push(`trait ${t} has no quiz items`);
for (const c of data.cues) for (const t of Object.keys(c.effects)) if (!traits.has(t)) errors.push(`cues/${c.id}: unknown trait ${t}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('data ok: ' + sets.map(n => `${data[n].length} ${n}`).join(', '));
