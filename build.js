// Inky 匯出 story/main.json 後執行:node build.js → 產生 story/main.json.js(可離線以 file:// 開啟)
const fs = require('fs');
const j = fs.readFileSync('story/main.json', 'utf8').replace(/^\uFEFF/, '');
fs.writeFileSync('story/main.json.js', 'window.STORY_JSON=' + j + ';');
console.log('OK: story/main.json.js');
