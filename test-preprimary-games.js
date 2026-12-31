const assert = require('assert');
const fs = require('fs');

console.log('--- TEST SUITE: BỘ 5 GAME TIỀN TIỂU HỌC (P4-PREPRIMARY-PACK) ---');

let html = '';
const mockContainer = {
  get isConnected() { return true; },
  set innerHTML(v) { html = v; },
  get innerHTML() { return html; },
  querySelector: () => null,
  querySelectorAll: () => []
};

global.window = global;
global.document = {
  getElementById: (id) => (id === 'm' ? mockContainer : null)
};
global.T = (vi) => vi;
global.kbc = () => '<nav>Breadcrumb</nav>';
global.catSet = () => {};
global.sfxOk = () => {};
global.sfxNo = () => {};
global.sfxTingTing = () => {};
global.fx = () => {};

const mathMod = require('./games/preprimary-math.js');
const lifeMod = require('./games/preprimary-life.js');

mathMod.spatialGame(true);
assert(html.includes('pp-scene-svg') && html.includes('pp-choice-btn'), 'spatialGame phải render cảnh SVG & nút chọn');

mathMod.numberBondGame(true);
assert(html.includes('pp-bond-stage') && html.includes('rv-num-choice-btn'), 'numberBondGame phải render sơ đồ tách-gộp số');

mathMod.clockTimeGame(true);
assert(html.includes('pp-clock-svg') || html.includes('pp-scene-card'), 'clockTimeGame phải render đồng hồ hoặc cảnh buổi trong ngày');

lifeMod.toneGame(true);
assert(html.includes('pp-word-big'), 'toneGame phải render thẻ chữ dấu thanh lớn');

lifeMod.lifeSkillsGame(true);
assert(html.includes('pp-choice-btn'), 'lifeSkillsGame phải render thẻ tình huống cảm xúc/kỹ năng');

const appJs = fs.readFileSync('app.js', 'utf8');
const indexHtml = fs.readFileSync('index.html', 'utf8');
['spatialGame', 'numberBondGame', 'clockTimeGame', 'toneGame', 'lifeSkillsGame'].forEach(fn => {
  assert(appJs.includes(fn), `app.js phải tích hợp ${fn}`);
});
assert(indexHtml.includes('games/preprimary-math.js'), 'index.html phải nạp games/preprimary-math.js');
assert(indexHtml.includes('games/preprimary-life.js'), 'index.html phải nạp games/preprimary-life.js');

console.log('✔ Tất cả 5 game Tiền tiểu học render & tích hợp chuẩn xác 100%!');
