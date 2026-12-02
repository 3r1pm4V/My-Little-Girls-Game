const assert = require("assert");
const {
  SKILLS_CATALOG,
  Skills,
  getSkillById,
  getSkillsByStage,
  getSkillsBySubject
} = require("./skills.js");

const EXPECTED_IDS = [
  "math.count.1-5", "math.count.1-10", "math.count.11-20",
  "math.compare.moreless", "math.order.numbers", "math.addsub.within5",
  "math.addsub.within10", "math.shape.basic", "math.position.basic",
  "math.pattern.repeat", "math.sort.classify", "math.shape.3d",
  "math.size.compare", "vi.speak.express", "vi.rhyme.match",
  "vi.phonics.initial-sound", "vi.letters.vowels", "vi.letters.consonants",
  "vi.tones.six", "vi.blend.simple", "vi.read.word2",
  "vi.read.sentence-short", "vi.trace.strokes", "vi.trace.letters",
  "vi.listen.story", "en.intro.colors", "en.intro.abc",
  "en.intro.numbers", "life.emotions", "life.safety", "life.time"
];

assert.strictEqual(SKILLS_CATALOG.length, 31, "Catalog phải có đúng 31 kỹ năng");
assert.deepStrictEqual(
  [...SKILLS_CATALOG.map(skill => skill.id)].sort(),
  [...EXPECTED_IDS].sort(),
  "Catalog phải khớp toàn bộ ID trong PLAN.md mục 5.1"
);

const ids = new Set();
const subjects = new Set(["math", "vi", "en", "life"]);
const pillars = new Set(["cognition-language", "fine-motor", "readiness-habits"]);
for (const skill of SKILLS_CATALOG) {
  assert(!ids.has(skill.id), `ID trùng: ${skill.id}`);
  ids.add(skill.id);
  for (const field of ["id", "nameVi", "nameEn", "subject", "pillar"]) {
    assert.strictEqual(typeof skill[field], "string", `${skill.id}.${field} phải là string`);
    assert(skill[field].trim(), `${skill.id}.${field} không được rỗng`);
  }
  assert(subjects.has(skill.subject), `${skill.id} có subject không hợp lệ`);
  assert(Number.isInteger(skill.stage) && skill.stage >= 0 && skill.stage <= 5, `${skill.id} có stage không hợp lệ`);
  assert(pillars.has(skill.pillar), `${skill.id} có pillar không hợp lệ`);
  assert(Array.isArray(skill.prerequisites), `${skill.id}.prerequisites phải là array`);
  assert.strictEqual(typeof skill.optionalMastery, "boolean", `${skill.id}.optionalMastery phải là boolean`);
}

for (const skill of SKILLS_CATALOG) {
  for (const prerequisite of skill.prerequisites) {
    assert(ids.has(prerequisite), `${skill.id} tham chiếu prerequisite không tồn tại: ${prerequisite}`);
    assert.notStrictEqual(prerequisite, skill.id, `${skill.id} không được tự phụ thuộc`);
  }
}

const visitState = new Map();
function visit(skillId, path) {
  const state = visitState.get(skillId) || 0;
  assert.notStrictEqual(state, 1, `Phát hiện chu trình: ${[...path, skillId].join(" -> ")}`);
  if (state === 2) return;
  visitState.set(skillId, 1);
  const skill = getSkillById(skillId);
  skill.prerequisites.forEach(id => visit(id, [...path, skillId]));
  visitState.set(skillId, 2);
}
SKILLS_CATALOG.forEach(skill => visit(skill.id, []));

assert.strictEqual(getSkillById("vi.letters.vowels").nameVi, "Nhận mặt nguyên âm");
assert.strictEqual(getSkillById("missing.skill"), null);
assert(getSkillsByStage(0).length > 0);
assert(getSkillsByStage(0).every(skill => skill.stage === 0));
assert.strictEqual(getSkillsByStage(99).length, 0);
assert.strictEqual(getSkillsBySubject("math").length, 13);
assert(getSkillsBySubject("vi").every(skill => skill.subject === "vi"));
assert.strictEqual(getSkillsBySubject("missing").length, 0);
assert.strictEqual(Skills.catalog, SKILLS_CATALOG);
assert.strictEqual(Skills.getSkillById, getSkillById);

console.log("PASS test-skills.js: 31 kỹ năng hợp lệ, không trùng, không chu trình; helpers hoạt động đúng");
