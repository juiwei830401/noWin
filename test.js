const { Core, CFG, ACTIONS, EVENTS } = require('./js/game.js');
const keys = Object.keys(ACTIONS), evs = Object.keys(EVENTS);
const best = ['live', 'tour', 'rural', 'meetup', 'debate'];
function run(picks, ev, check) {
  Core.reset();
  for (const k of picks) { Core.act(k); if (check && !(Core.s.poll > Core.s.rival)) throw new Error('前幾週黑熊未領先'); }
  const d0 = Core.s.drops, p0 = Core.s.poll; Core.event(ev);
  if (check && !(Core.s.drops < d0 && Core.s.poll < p0)) throw new Error('事件未減少數值');
  const tier = Core.finalize(), s = Core.s;
  if (check && !(s.poll <= CFG.cap && s.rival > s.poll)) throw new Error('結局校正錯誤');
  return { drops: s.drops, tier };
}
const N = 20000, stat = (f) => { const r = []; for (let i = 0; i < N; i++) r.push(f()); return r; };
const q = (r, x) => r.map(v => v.drops).sort((a, b) => a - b)[Math.floor(N * x)];
const rb = stat(() => run(best, 'joke', true)), rr = stat(() => {
  const pk = keys.slice().sort(() => Math.random() - .5).slice(0, 5); return run(pk, evs[Math.floor(Math.random() * 3)], true); });
const rate = (r, t) => (r.filter(v => v.tier >= t).length / N * 100).toFixed(1) + '%';
console.log('不變量檢查通過(前幾週黑熊領先、事件必減少、結局校正)');
console.log('最佳策略 水滴 P10/P50/P90:', q(rb, .1), q(rb, .5), q(rb, .9), ' 好結局', rate(rb, 2), ' 普通以上', rate(rb, 1));
console.log('隨機玩家 水滴 P10/P50/P90:', q(rr, .1), q(rr, .5), q(rr, .9), ' 好結局', rate(rr, 2), ' 普通以上', rate(rr, 1));
