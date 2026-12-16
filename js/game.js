// 數值核心:水滴(全國人數)與民調(台北,以 0.1% 為單位的整數)全部由 JavaScript 隨機產生與驗證。
// Ink 只負責劇情,透過 External Functions 呼叫這裡。
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const f1 = v => (v / 10).toFixed(1);
const SAVE_VERSION = 1, KEY = 'itchflow_save_';
const CFG = { cap: 457, good: 13200, mid: 9000 };           // cap=45.7%
const ACTIONS = {                                              // d=水滴增加量, p=黑熊民調增加量(0.1%)
  tour:   { d: [1800, 2600], p: [1, 5] },
  sweep:  { d: [300, 700],   p: [12, 22] },
  debate: { d: [800, 2200],  p: [6, 18] },
  market: { d: [500, 1100],  p: [5, 12] },
  live:   { d: [2400, 3600], p: [0, 4] },
  rural:  { d: [1500, 2300], p: [0, 3] },
  policy: { d: [300, 800],   p: [10, 20] },
  meetup: { d: [1400, 2200], p: [3, 8] }
};
const EVENTS = {                                               // 最後一週事件:無論怎麼選,兩個數值都會減少
  joke:    { d: [300, 700],   p: [8, 16] },
  explain: { d: [600, 1100],  p: [5, 10] },
  rally:   { d: [900, 1500],  p: [2, 6] }
};

const Core = {
  s: null,
  reset() { this.s = { drops: 3000, poll: 380, rival: 350, wasAhead: false }; },
  act(id) {
    const a = ACTIONS[id]; if (!a) throw new Error('未知行動: ' + id);
    const d = ri(...a.d), p = ri(...a.p), s = this.s;
    s.drops += d; s.poll += p;
    s.rival += ri(1, 6);                                       // 蔣不聽緩慢上升,但前幾週不會超過黑熊
    if (s.rival >= s.poll) s.rival = s.poll - ri(3, 12);
    return '水滴 +' + d.toLocaleString('en-US') + ' ｜ 黑熊 +' + f1(p) + '%';
  },
  event(id) {
    const e = EVENTS[id]; if (!e) throw new Error('未知事件: ' + id);
    const d = ri(...e.d), p = ri(...e.p), s = this.s;
    s.drops = Math.max(0, s.drops - d); s.poll = Math.max(0, s.poll - p);
    return '水滴 −' + d.toLocaleString('en-US') + ' ｜ 黑熊 −' + f1(p) + '%';
  },
  finalize() {                                                 // 結局前才校正;回傳 2=好 1=普通 0=壞
    const s = this.s; s.wasAhead = s.poll > s.rival;
    s.poll = Math.min(s.poll, CFG.cap);
    s.rival = Math.min(s.rival, 1000 - s.poll - 10);
    s.rival = Math.max(s.rival, s.poll + 8);
    return s.drops >= CFG.good ? 2 : s.drops >= CFG.mid ? 1 : 0;
  },
  status() {
    const s = this.s;
    return '【水滴 ' + s.drops.toLocaleString('en-US') + ' 滴 ｜ 黑熊 ' + f1(s.poll) + '% ｜ 蔣不聽 ' + f1(s.rival) + '%】';
  },
  save(slot, ink) { localStorage.setItem(KEY + slot, JSON.stringify({ v: SAVE_VERSION, core: this.s, ink })); },
  load(slot) {
    const raw = localStorage.getItem(KEY + slot); if (!raw) return null;
    const d = JSON.parse(raw);
    if (d.v !== SAVE_VERSION) throw new Error('存檔版本不符: ' + d.v);
    this.s = d.core; return d.ink;
  }
};
if (typeof module !== 'undefined') module.exports = { Core, CFG, ACTIONS, EVENTS };

function boot() {
  const $ = id => document.getElementById(id);
  const out = $('out'), ch = $('ch'), st = $('st');
  let story;
  const p = t => { const d = document.createElement('p'); d.textContent = t; out.appendChild(d); d.scrollIntoView(); };
  function bind() {
    const B = (n, f) => story.BindExternalFunction(n, f);
    B('act', id => Core.act(id));
    B('event_choice', id => Core.event(id));
    B('status', () => Core.status());
    B('finalize', () => Core.finalize());
    B('was_ahead', () => Core.s.wasAhead ? 1 : 0);
  }
  function step() {
    try { while (story.canContinue) { const t = story.Continue().trim(); if (t) p(t); } }
    catch (e) { p('[錯誤] ' + e.message); }
    draw();
  }
  function draw() {
    ch.innerHTML = ''; st.textContent = Core.status();
    story.currentChoices.forEach(c => {
      const b = document.createElement('button'); b.textContent = c.text;
      b.onclick = () => { p('› ' + c.text); story.ChooseChoiceIndex(c.index); step(); };
      ch.appendChild(b);
    });
    if (!story.currentChoices.length) p('— 劇終 —');
  }
  function start() {
    Core.reset(); out.innerHTML = '';
    story = new inkjs.Story(window.STORY_JSON);
    story.onError = m => p('[Ink 錯誤] ' + m);
    bind(); step();
  }
  $('save').onclick = () => { Core.save($('slot').value, story.state.toJson()); p('【已存檔】'); };
  $('load').onclick = () => {
    try {
      const ink = Core.load($('slot').value); if (!ink) return p('【此欄位沒有存檔】');
      story.state.LoadJson(ink); p('【已讀檔】'); draw();
    } catch (e) { p('[讀檔失敗] ' + e.message); }
  };
  $('new').onclick = start;
  start();
}
if (typeof window !== 'undefined') window.addEventListener('load', boot);
