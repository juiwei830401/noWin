// 數值核心:水滴(全國人數,個位數亂數)與民調(台北,以 0.01% 為單位的整數)全部由 JavaScript 產生與驗證。
// 兩位候選人的民調相加永遠是 100%:蔣不聽 = 100% − 黑熊。Ink 只負責劇情,透過 External Functions 呼叫這裡。
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const f2 = v => (v / 100).toFixed(2);
const fd = v => v.toLocaleString('en-US');
const sg = (n, f) => (n >= 0 ? '+' : '−') + f(Math.abs(n));
const CFG = { minGap: 500, good: 25300, mid: 18700 };          // minGap=最終差距至少 5%;good/mid 為水滴門檻
const ACTIONS = {                                                // d=水滴增加量, p=黑熊民調增加量(0.01%)
  tour:     { d: [1800, 2600], p: [5, 25] },
  sweep:    { d: [300, 700],   p: [60, 110] },
  debate:   { d: [800, 2200],  p: [30, 90] },
  market:   { d: [500, 1100],  p: [25, 60] },
  live:     { d: [2400, 3600], p: [0, 20] },
  rural:    { d: [1500, 2300], p: [0, 15] },
  policy:   { d: [300, 800],   p: [50, 100] },
  meetup:   { d: [1400, 2200], p: [15, 40] },
  bluebird: { d: [2000, 3000], p: [15, 45] },                    // 青鳥出巢
  droplet:  { d: [2600, 3600], p: [0, 25] }                      // 水滴洗版
};
const RANDOM_EVENTS = {                                          // 每週選完行動後隨機抽一件,5 週不重複;p 可為負
  debate:     { d: [1200, 2200], p: [20, 60] },                  // 電視辯論登場
  poll_tight: { d: [900, 1700],  p: [15, 45] },                  // 民調拉近
  viral:      { d: [1800, 3000], p: [5, 30] },                   // 留言海嘯
  old_essay:  { d: [700, 1500],  p: [-20, -5] },                 // 舊文重現
  star_rally: { d: [1000, 2000], p: [25, 55] },                  // 名人站台
  leak:       { d: [600, 1300],  p: [10, 35] },                  // 題目外洩風波
  city_quiz:  { d: [400, 1000],  p: [30, 70] },                  // 市政大考
  rain_care:  { d: [800, 1600],  p: [20, 50] }                   // 雨中關心
};
const FINAL_EVENTS = {                                           // 鎖螺絲事件:固定在最後,無論怎麼選兩個數值都減少
  joke:    { d: [300, 700],   p: [40, 80] },
  explain: { d: [600, 1100],  p: [25, 50] },
  rally:   { d: [900, 1500],  p: [10, 30] }
};

const Core = {
  s: null,
  rival() { return 10000 - this.s.poll; },
  reset() { this.s = { drops: ri(2500, 3500), poll: ri(5050, 5250), wasAhead: false, pool: [] }; },
  report(d, p) { return '水滴 ' + sg(d, fd) + ' ｜ 黑熊 ' + sg(p, f2) + '%'; },
  act(id) {
    const a = ACTIONS[id]; if (!a) throw new Error('未知行動: ' + id);
    const d = ri(...a.d), p = ri(...a.p), s = this.s;
    s.drops += d; s.poll = Math.min(10000, s.poll + p);
    return this.report(d, p);
  },
  pickEvent() {
    const s = this.s;
    if (!s.pool.length) s.pool = Object.keys(RANDOM_EVENTS).sort(() => Math.random() - .5);
    return s.pool.pop();
  },
  applyEvent(id) {
    const e = RANDOM_EVENTS[id]; if (!e) throw new Error('未知事件: ' + id);
    const d = ri(...e.d), p = ri(...e.p), s = this.s;
    s.drops += d; s.poll = Math.max(0, Math.min(10000, s.poll + p));
    return this.report(d, p);
  },
  event(id) {
    const e = FINAL_EVENTS[id]; if (!e) throw new Error('未知事件: ' + id);
    const d = ri(...e.d), p = ri(...e.p), s = this.s;
    s.drops = Math.max(0, s.drops - d); s.poll = Math.max(0, s.poll - p);
    return this.report(-d, -p);
  },
  finalize() {                                                   // 結局前才校正;回傳 2=好 1=普通 0=壞
    const s = this.s, maxPoll = Math.floor((10000 - CFG.minGap) / 2);   // 黑熊 ≤ 47.50% → 蔣不聽 ≥ 52.50%
    s.wasAhead = s.poll > 10000 - s.poll;
    s.poll = Math.min(s.poll, maxPoll - ri(0, 300));
    return s.drops >= CFG.good ? 2 : s.drops >= CFG.mid ? 1 : 0;
  },
  status() {
    const s = this.s;
    return '【水滴 ' + fd(s.drops) + ' 滴 ｜ 黑熊 ' + f2(s.poll) + '% ｜ 蔣不聽 ' + f2(this.rival()) + '%】';
  }
};
if (typeof module !== 'undefined') module.exports = { Core, CFG, ACTIONS, RANDOM_EVENTS, FINAL_EVENTS };

function boot() {
  const $ = id => document.getElementById(id);
  const out = $('out'), ch = $('ch'), st = $('st');
  let story;
  const p = t => { const d = document.createElement('p'); d.textContent = t; out.appendChild(d); d.scrollIntoView(); };
  function bind() {
    const B = (n, f) => story.BindExternalFunction(n, f);
    B('act', id => Core.act(id));
    B('pick_event', () => Core.pickEvent());
    B('apply_event', id => Core.applyEvent(id));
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
    Core.reset(); out.innerHTML = ''; st.textContent = Core.status();
    if (typeof inkjs === 'undefined') return p('[缺少檔案] 找不到 lib/ink.js(或它不是瀏覽器可用的版本)。請把 inkjs 的 dist/ink.js 複製到 lib/ink.js。');
    if (!window.STORY_JSON) return p('[缺少檔案] 找不到 story/main.json.js。請先用 Inky 匯出 story/main.json,再執行 node build.js。');
    try {
      story = new inkjs.Story(window.STORY_JSON);
      story.onError = m => p('[Ink 錯誤] ' + m);
      bind(); step();
    } catch (e) { p('[啟動失敗] ' + e.message); }
  }
  window.addEventListener('error', e => p('[程式錯誤] ' + e.message));
  $('new').onclick = start;
  start();
}
if (typeof window !== 'undefined') window.addEventListener('load', boot);
