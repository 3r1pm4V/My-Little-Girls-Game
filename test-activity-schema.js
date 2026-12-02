const assert = require("assert");
const fs = require("fs");
const path = require("path");
const schema = JSON.parse(fs.readFileSync(path.join(__dirname, "activity.schema.json"), "utf8"));
const { SKILLS_CATALOG } = require("./skills.js");
const { ACTIVITIES_DATA } = require("./activities-data.js");

const skillIds = new Set(SKILLS_CATALOG.map(skill => skill.id));

function validateValue(value, rule, location, errors) {
  if (!rule || Object.keys(rule).length === 0) return;
  const actualType = Array.isArray(value) ? "array" : (Number.isInteger(value) ? "integer" : typeof value);
  if (rule.type === "number" && typeof value !== "number") errors.push(`${location} phải là number`);
  else if (rule.type && rule.type !== "number" && actualType !== rule.type) errors.push(`${location} phải là ${rule.type}`);
  if (typeof value === "string" && rule.minLength && value.length < rule.minLength) errors.push(`${location} quá ngắn`);
  if (rule.enum && !rule.enum.includes(value)) errors.push(`${location} không thuộc enum`);
  if (typeof value === "number") {
    if (rule.minimum !== undefined && value < rule.minimum) errors.push(`${location} nhỏ hơn minimum`);
    if (rule.maximum !== undefined && value > rule.maximum) errors.push(`${location} lớn hơn maximum`);
    if (rule.exclusiveMinimum !== undefined && value <= rule.exclusiveMinimum) errors.push(`${location} phải lớn hơn exclusiveMinimum`);
  }
  if (Array.isArray(value)) {
    if (rule.uniqueItems && new Set(value.map(item => JSON.stringify(item))).size !== value.length) errors.push(`${location} có phần tử trùng`);
    if (rule.items) value.forEach((item, index) => validateValue(item, rule.items, `${location}[${index}]`, errors));
  }
}

function validateActivity(activity) {
  const errors = [];
  if (!activity || typeof activity !== "object" || Array.isArray(activity)) return ["activity phải là object"];
  schema.required.forEach(field => {
    if (!Object.prototype.hasOwnProperty.call(activity, field)) errors.push(`thiếu ${field}`);
  });
  const matchesAnyOf = schema.anyOf.some(option => option.required.every(field => Object.prototype.hasOwnProperty.call(activity, field)));
  if (!matchesAnyOf) errors.push("phải có content hoặc template");
  Object.entries(schema.properties).forEach(([field, rule]) => {
    if (Object.prototype.hasOwnProperty.call(activity, field)) validateValue(activity[field], rule, field, errors);
  });
  ["skills", "prerequisites"].forEach(field => {
    if (Array.isArray(activity[field])) activity[field].forEach(id => {
      if (!skillIds.has(id)) errors.push(`${field} chứa skill ID không tồn tại: ${id}`);
    });
  });
  return errors;
}

function expectValid(activity, label) {
  assert.deepStrictEqual(validateActivity(activity), [], `${label} phải hợp lệ`);
}

function expectInvalid(activity, label) {
  assert(validateActivity(activity).length > 0, `${label} phải bị từ chối`);
}

assert.strictEqual(schema.$schema, "http://json-schema.org/draft-07/schema#");
assert.strictEqual(schema.type, "object");
assert.deepStrictEqual(schema.required, ["id", "title", "ageTier"]);
assert(schema.anyOf.some(rule => rule.required.includes("content")));
assert(schema.anyOf.some(rule => rule.required.includes("template")));
assert.deepStrictEqual(schema.properties.stage, { type: "integer", minimum: 0, maximum: 5 });
assert.deepStrictEqual(schema.properties.difficulty, { type: "integer", minimum: 1, maximum: 5 });
assert.strictEqual(schema.properties.template.enum.length, 9);
assert.strictEqual(schema.properties.theme.enum.length, 5);
assert.strictEqual(schema.properties.pillar.enum.length, 3);

expectValid({
  id: "legacy-quiz-01",
  title: "Bài cũ",
  ageTier: "preschool",
  subject: "math",
  type: "quiz",
  content: [{ question: "Có bao nhiêu?", options: [1, 2], correctAnswer: 2 }]
}, "fixture v1 tương thích ngược");

expectValid({
  id: "vi-vowel-a-01",
  title: "Tìm chữ a",
  titleEn: "Find the letter a",
  ageTier: "preschool",
  stage: 1,
  theme: "gia-dinh",
  pillar: "cognition-language",
  template: "tap_choice",
  skills: ["vi.letters.vowels"],
  prerequisites: ["vi.phonics.initial-sound"],
  difficulty: 1,
  estimatedMinutes: 3,
  reviewed: true,
  content: [{ question: "Chữ nào là chữ a?", options: [{ id: "a", text: "a" }], correctAnswer: "a", explanation: "Đây là chữ a.", hint: "Tìm chữ tròn." }]
}, "fixture v2 đầy đủ");

expectValid({ id: "template-only", title: "Bắt bóng", ageTier: "preschool", template: "bubble_pop" }, "fixture v2 chỉ có template");

expectInvalid({ title: "Thiếu ID", ageTier: "preschool", content: [] }, "thiếu field bắt buộc");
expectInvalid({ id: "no-mode", title: "Thiếu content/template", ageTier: "preschool" }, "thiếu content/template");
expectInvalid({ id: "bad-template", title: "Sai template", ageTier: "preschool", template: "unknown" }, "template ngoài enum");
expectInvalid({ id: "bad-stage", title: "Sai chặng", ageTier: "preschool", template: "tap_choice", stage: 6 }, "stage ngoài khoảng");
expectInvalid({ id: "bad-difficulty", title: "Sai độ khó", ageTier: "preschool", template: "tap_choice", difficulty: 0 }, "difficulty ngoài khoảng");
expectInvalid({ id: "bad-theme", title: "Sai chủ đề", ageTier: "preschool", template: "tap_choice", theme: "khac" }, "theme ngoài enum");
expectInvalid({ id: "bad-pillar", title: "Sai trụ cột", ageTier: "preschool", template: "tap_choice", pillar: "other" }, "pillar ngoài enum");
expectInvalid({ id: "bad-skill", title: "Sai kỹ năng", ageTier: "preschool", template: "tap_choice", skills: ["missing.skill"] }, "skill không có trong catalog");
expectInvalid({ id: "duplicate-skill", title: "Trùng kỹ năng", ageTier: "preschool", template: "tap_choice", skills: ["math.count.1-5", "math.count.1-5"] }, "skill trùng");
expectInvalid({ id: "bad-time", title: "Sai thời lượng", ageTier: "preschool", template: "tap_choice", estimatedMinutes: 0 }, "thời lượng không dương");

assert(Array.isArray(ACTIVITIES_DATA), "ACTIVITIES_DATA phải là array");
ACTIVITIES_DATA.forEach((activity, index) => expectValid(activity, `ACTIVITIES_DATA[${index}]`));

console.log(`PASS test-activity-schema.js: schema draft-07 hợp lệ; fixtures và ${ACTIVITIES_DATA.length} activity hiện có đã được kiểm tra`);
