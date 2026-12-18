const el = id => document.getElementById(id);
const readings = {good:'example.org/a', bad:'example.org/b', empty:null};
function verify(reading, expected) {
  if (!reading) return 'Hold — no response. Check the encoder and retry.';
  return reading === expected ? 'Pass — the saved link matches. Ready to print.' : 'Reject — wrong link. Skip printing this card.';
}
el('check').onclick = () => {
  el('result').textContent = verify(readings[el('read').value], 'example.org/a');
};
el('read').onchange = () => {el('result').textContent = 'Ready for a new check.';};
// Synthetic call counts grouped by expected and actual destination.
const sample = [
  ['Scheduling','Scheduling',17], ['Scheduling','Billing',3],
  ['Billing','Billing',10], ['Service','Service',6], ['Service','Scheduling',4]
];
function analyze(team) {
  let total=0, errors=0;
  for (const [expected, actual, count] of sample) {
    if (team !== 'All teams' && team !== expected) continue;
    total += count;
    if (actual !== expected) errors += count;
  }
  const rate = total ? errors/total : 0;
  el('calls').textContent = errors+' of '+total+' misrouted ('+Number((rate*100).toFixed(1))+'%)';
  el('bar').value=rate;
}
el('team').onchange=()=>analyze(el('team').value);
analyze('All teams');
