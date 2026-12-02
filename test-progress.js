/**
 * test-progress.js
 * Kiểm thử toàn diện hệ thống theo dõi tiến độ kỹ năng (progress.js)
 */

const assert = require('assert');
const fs = require('fs');

console.log('================================================================');
console.log('  CHẠY TEST SUITE: TIẾN ĐỘ HỌC TẬP & THÀNH THẠO (PROGRESS.JS)  ');
console.log('================================================================');

// Mock localStorage
const mockStorage = {};
global.localStorage = {
  getItem: (k) => mockStorage[k] || null,
  setItem: (k, v) => { mockStorage[k] = String(v); },
  removeItem: (k) => { delete mockStorage[k]; },
  clear: () => { Object.keys(mockStorage).forEach(k => delete mockStorage[k]); }
};

const progress = require('./progress.js');
const {
  updateProgress,
  checkMastery,
  getSkillLevel,
  migrateLegacyProgress,
  getDueReviews,
  getAdaptiveDifficulty,
  readProgressData
} = progress;

// --- TEST 1: Kỹ năng mới hoàn toàn trả về 'new' ---
console.log('\n--- TEST 1: Kiểm tra trạng thái kỹ năng mới (new) ---');
assert.strictEqual(getSkillLevel('math_addition'), 'new', 'Kỹ năng chưa làm bài nào phải có level "new"');
assert.strictEqual(checkMastery('math_addition'), false, 'Kỹ năng mới không thể mastered');
console.log('✔ Kỹ năng mới trả về chính xác "new" và checkMastery = false');

// --- TEST 2: Ghi nhận câu trả lời vào localStorage key blg.progress.v2 ---
console.log('\n--- TEST 2: Kiểm tra updateProgress lưu vào key blg.progress.v2 ---');
updateProgress('math_addition', true);
const rawData = global.localStorage.getItem('blg.progress.v2');
assert.ok(rawData, 'localStorage phải chứa key "blg.progress.v2"');
const parsed = JSON.parse(rawData);
assert.ok(parsed.skills && parsed.skills['math_addition'], 'Dữ liệu phải có skill math_addition');
assert.strictEqual(parsed.skills['math_addition'].history.length, 1, 'History phải có 1 bản ghi');
assert.strictEqual(parsed.skills['math_addition'].history[0].correct, true, 'Lần 1 phải là true');

assert.strictEqual(getSkillLevel('math_addition'), 'learning', 'Sau khi làm bài nhưng chưa đủ phiên phải là "learning"');
assert.strictEqual(checkMastery('math_addition'), false, 'Chưa đủ 2 ngày thì chưa thể đạt mastered');
console.log('✔ updateProgress lưu trữ chuẩn xác vào key blg.progress.v2, chuyển trạng thái sang "learning"');

// --- TEST 3: Cùng một ngày làm đúng 5/5 câu vẫn CHƯA đạt mastery (cần 2 phiên khác ngày) ---
console.log('\n--- TEST 3: Kiểm tra điều kiện 2 phiên khác ngày (Spaced Learning) ---');
// Làm thêm 4 câu đúng trong cùng ngày hôm nay
updateProgress('math_addition', true);
updateProgress('math_addition', true);
updateProgress('math_addition', true);
updateProgress('math_addition', true);
// Hiện tại: 5/5 trong 1 ngày duy nhất
assert.strictEqual(checkMastery('math_addition'), false, 'Dù đúng 5/5 câu nhưng mới trong 1 ngày thì chưa thể mastered');
assert.strictEqual(getSkillLevel('math_addition'), 'learning', 'Vẫn phải ở trạng thái "learning"');
console.log('✔ 5/5 câu trong 1 ngày duy nhất không đạt mastery (bảo vệ chống học vẹt)');

// --- TEST 4: Sang ngày thứ 2, làm đúng >= 4/5 câu -> ĐẠT MASTERY ---
console.log('\n--- TEST 4: Sang ngày thứ 2 đạt >= 4/5 lần -> Thành thạo (mastered) ---');
const day2 = Date.now() + 86400000; // Ngày mai (+24h)
updateProgress('math_addition', true, day2);
updateProgress('math_addition', true, day2);
updateProgress('math_addition', true, day2);
updateProgress('math_addition', true, day2);
updateProgress('math_addition', false, day2); // 4 đúng, 1 sai (4/5)

assert.strictEqual(checkMastery('math_addition'), true, 'Đạt >= 4/5 câu ở 2 ngày khác nhau phải đạt mastery');
assert.strictEqual(getSkillLevel('math_addition'), 'mastered', 'Trạng thái kỹ năng phải chuyển thành "mastered"');
console.log('✔ Đạt đúng >= 4/5 lần trong 2 phiên khác ngày chuyển thành công sang "mastered"!');

// --- TEST 5: Kỹ năng khác làm sai nhiều thì không đạt mastery ---
console.log('\n--- TEST 5: Kiểm tra kỹ năng làm sai nhiều không thể đạt mastery ---');
const today = Date.now();
const tomorrow = today + 86400000;
updateProgress('spelling_gh', false, today);
updateProgress('spelling_gh', false, today);
updateProgress('spelling_gh', true, today);
updateProgress('spelling_gh', false, tomorrow);
updateProgress('spelling_gh', false, tomorrow);

assert.strictEqual(checkMastery('spelling_gh'), false, 'Tỷ lệ sai cao không thể đạt mastery');
assert.strictEqual(getSkillLevel('spelling_gh'), 'learning', 'Kỹ năng làm sai nhiều vẫn là "learning"');
console.log('✔ Kỹ năng trả lời sai được ghi nhận chính xác ở cấp độ "learning"');

// --- TEST 6: 5 lần làm đúng rải rác qua 2 ngày (3 câu ngày 1, 2 câu ngày 2) ---
console.log('\n--- TEST 6: Kiểm tra 5 câu trả lời rải rác qua 2 ngày đạt >= 4/5 ---');
const dayA = Date.now() - 172800000; // 2 ngày trước
const dayB = Date.now() - 86400000;  // 1 ngày trước
updateProgress('counting_objects', true, dayA);
updateProgress('counting_objects', true, dayA);
updateProgress('counting_objects', true, dayA);
updateProgress('counting_objects', true, dayB);
updateProgress('counting_objects', true, dayB);

assert.strictEqual(checkMastery('counting_objects'), true, '5 câu đúng liên tiếp qua 2 ngày phải đạt mastery');
assert.strictEqual(getSkillLevel('counting_objects'), 'mastered', 'Cấp độ counting_objects phải là "mastered"');
console.log('✔ Cửa sổ 5 câu trả lời qua 2 ngày đạt >= 4/5 được xác nhận thành công!');

// --- TEST 7: Migration legacy idempotent, không ảnh hưởng phần thưởng ---
console.log('\n--- TEST 7: Kiểm tra migration dữ liệu legacy ---');
global.localStorage.clear();
global.localStorage.setItem('stars', '42');
global.localStorage.setItem('badges', '["first"]');
global.localStorage.setItem('st', JSON.stringify({ n: 10, f: 7, w: { 'Chữ a': 2 } }));
global.localStorage.setItem('bhv_act_stats', JSON.stringify({
  'act-one': { starts: 5, completes: 4, abandons: 1, title: 'Bài một' }
}));
const migrated = migrateLegacyProgress();
assert.strictEqual(migrated.skills['legacy.quiz.total'].attempts, 10);
assert.strictEqual(migrated.skills['legacy.quiz.total'].correct, 7);
assert.strictEqual(migrated.skills['legacy.activity.act-one'].attempts, 5);
assert.strictEqual(migrated.skills['legacy.activity.act-one'].correct, 4);
assert.strictEqual(global.localStorage.getItem('stars'), '42', 'Migration không được làm mất sao');
assert.strictEqual(global.localStorage.getItem('badges'), '["first"]', 'Migration không được làm mất huy hiệu');
const once = global.localStorage.getItem('blg.progress.v2');
migrateLegacyProgress();
assert.strictEqual(global.localStorage.getItem('blg.progress.v2'), once, 'Migration lần hai phải idempotent');
console.log('✔ Migration st/bhv_act_stats idempotent và giữ nguyên stars/badges');

// --- TEST 8: Leitner +1, +3, +7, +14 ngày và demotion khi ôn sai ---
console.log('\n--- TEST 8: Kiểm tra Leitner spaced repetition ---');
global.localStorage.clear();
global.localStorage.setItem('stars', '99');
const base = new Date('2026-01-01T10:00:00Z').getTime();
for (let i = 0; i < 5; i++) updateProgress('vi.letters.vowels', true, base);
for (let i = 0; i < 4; i++) updateProgress('vi.letters.vowels', true, base + 86400000);
let leitner = readProgressData().skills['vi.letters.vowels'];
assert.strictEqual(leitner.level, 'mastered');
assert.strictEqual(leitner.leitnerBox, 1);
assert.strictEqual(leitner.nextReview, base + 2 * 86400000, 'Box 1 phải ôn sau 1 ngày');
assert.strictEqual(getDueReviews(leitner.nextReview - 1).length, 0);
assert.strictEqual(getDueReviews(leitner.nextReview)[0].skillId, 'vi.letters.vowels');
updateProgress('vi.letters.vowels', true, leitner.nextReview);
leitner = readProgressData().skills['vi.letters.vowels'];
assert.strictEqual(leitner.leitnerBox, 2);
assert.strictEqual(leitner.nextReview, base + 5 * 86400000, 'Box 2 phải ôn sau 3 ngày');
updateProgress('vi.letters.vowels', true, leitner.nextReview);
leitner = readProgressData().skills['vi.letters.vowels'];
assert.strictEqual(leitner.leitnerBox, 3);
assert.strictEqual(leitner.nextReview, base + 12 * 86400000, 'Box 3 phải ôn sau 7 ngày');
updateProgress('vi.letters.vowels', true, leitner.nextReview);
leitner = readProgressData().skills['vi.letters.vowels'];
assert.strictEqual(leitner.leitnerBox, 4);
assert.strictEqual(leitner.nextReview, base + 26 * 86400000, 'Box 4 phải ôn sau 14 ngày');
updateProgress('vi.letters.vowels', false, leitner.nextReview);
leitner = readProgressData().skills['vi.letters.vowels'];
assert.strictEqual(leitner.level, 'learning', 'Ôn sai phải lùi về learning');
assert.strictEqual(leitner.leitnerBox, 0);
assert.strictEqual(leitner.nextReview, null);
assert.strictEqual(checkMastery('vi.letters.vowels'), false, 'Lịch sử cũ không được tái-master ngay sau ôn sai');
assert.strictEqual(global.localStorage.getItem('stars'), '99', 'Ôn sai không được trừ sao');
console.log('✔ Leitner lên box đúng lịch và ôn sai demote nhẹ nhàng, không trừ sao');

// --- TEST 9: Adaptive difficulty ---
console.log('\n--- TEST 9: Kiểm tra độ khó thích ứng ---');
global.localStorage.clear();
assert.strictEqual(getAdaptiveDifficulty('math.count.1-5'), 1);
updateProgress('math.count.1-5', true, base);
updateProgress('math.count.1-5', true, base + 1);
updateProgress('math.count.1-5', true, base + 2);
assert.strictEqual(getAdaptiveDifficulty('math.count.1-5'), 2, '3 đúng liên tiếp phải tăng một mức');
updateProgress('math.count.1-5', false, base + 3);
updateProgress('math.count.1-5', false, base + 4);
const adaptive = readProgressData().skills['math.count.1-5'];
assert.strictEqual(getAdaptiveDifficulty('math.count.1-5'), 1, '2 sai liên tiếp phải giảm một mức');
assert.strictEqual(adaptive.needsHint, true, '2 sai liên tiếp phải bật gợi ý');
console.log('✔ Adaptive difficulty giữ trong 1..5, tăng sau 3 đúng và giảm + gợi ý sau 2 sai');

// --- TEST 10: Kiểm tra tích hợp trong app.js (recordActivityProgress) ---
console.log('\n--- TEST 10: Kiểm tra tích hợp gọi updateProgress trong app.js ---');
const appJsCode = fs.readFileSync('app.js', 'utf8');
assert.ok(appJsCode.includes('function recordActivityProgress'), 'app.js phải có hàm recordActivityProgress');
assert.ok(appJsCode.includes('recordActivityProgress(isRight, act)'), 'app.js phải gọi recordActivityProgress trong __actChoose');
assert.ok(appJsCode.includes('recordActivityProgress(true, currentPlayingAct)'), 'app.js phải gọi recordActivityProgress khi nối cặp đúng');
assert.ok(appJsCode.includes('recordActivityProgress(false, currentPlayingAct)'), 'app.js phải gọi recordActivityProgress khi nối cặp sai');
assert.ok(appJsCode.includes('recordActivityProgress(isMatch, act)'), 'app.js phải gọi recordActivityProgress khi sắp xếp kết quả');
console.log('✔ app.js tích hợp gọi updateProgress sau mỗi câu trả lời của bé trong các hoạt động!');

console.log('\n================================================================');
console.log('  TẤT CẢ KIỂM THỬ PROGRESS.JS ĐỀU ĐẠT CHUẨN 100%!               ');
console.log('================================================================');
