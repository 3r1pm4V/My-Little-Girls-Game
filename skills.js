/**
 * Danh mục kỹ năng chuẩn của “Bé học vui”.
 * Nguồn ID: PLAN.md mục 5.1 (task P3-02).
 */
(function (root) {
  "use strict";

  /** @typedef {{id:string,nameVi:string,nameEn:string,subject:string,stage:number,pillar:string,prerequisites:string[],optionalMastery:boolean}} Skill */

  /** @type {Skill[]} */
  const SKILLS_CATALOG = [
    { id: "math.count.1-5", nameVi: "Đếm từ 1 đến 5", nameEn: "Count from 1 to 5", subject: "math", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },
    { id: "math.count.1-10", nameVi: "Đếm từ 1 đến 10", nameEn: "Count from 1 to 10", subject: "math", stage: 1, pillar: "cognition-language", prerequisites: ["math.count.1-5"], optionalMastery: false },
    { id: "math.count.11-20", nameVi: "Đếm từ 11 đến 20", nameEn: "Count from 11 to 20", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.count.1-10"], optionalMastery: false },
    { id: "math.compare.moreless", nameVi: "So sánh nhiều hơn và ít hơn", nameEn: "Compare more and less", subject: "math", stage: 0, pillar: "cognition-language", prerequisites: ["math.count.1-5"], optionalMastery: false },
    { id: "math.order.numbers", nameVi: "Sắp xếp thứ tự số", nameEn: "Order numbers", subject: "math", stage: 1, pillar: "cognition-language", prerequisites: ["math.count.1-10"], optionalMastery: false },
    { id: "math.addsub.within5", nameVi: "Cộng trừ trong phạm vi 5", nameEn: "Add and subtract within 5", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.count.1-5"], optionalMastery: false },
    { id: "math.addsub.within10", nameVi: "Cộng trừ trong phạm vi 10", nameEn: "Add and subtract within 10", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.addsub.within5", "math.count.1-10"], optionalMastery: false },
    { id: "math.shape.basic", nameVi: "Nhận biết hình cơ bản", nameEn: "Recognize basic shapes", subject: "math", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },
    { id: "math.position.basic", nameVi: "Nhận biết vị trí cơ bản", nameEn: "Recognize basic positions", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.shape.basic"], optionalMastery: false },
    { id: "math.pattern.repeat", nameVi: "Nhận biết quy luật lặp", nameEn: "Recognize repeating patterns", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.sort.classify"], optionalMastery: false },
    { id: "math.sort.classify", nameVi: "Phân loại đồ vật", nameEn: "Sort and classify objects", subject: "math", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },
    { id: "math.shape.3d", nameVi: "Nhận biết hình khối", nameEn: "Recognize 3D shapes", subject: "math", stage: 3, pillar: "cognition-language", prerequisites: ["math.shape.basic"], optionalMastery: true },
    { id: "math.size.compare", nameVi: "So sánh kích thước", nameEn: "Compare sizes", subject: "math", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },

    { id: "vi.speak.express", nameVi: "Kể và diễn đạt", nameEn: "Speak and express ideas", subject: "vi", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: true },
    { id: "vi.rhyme.match", nameVi: "Nhận biết tiếng bắt vần", nameEn: "Match rhyming sounds", subject: "vi", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },
    { id: "vi.phonics.initial-sound", nameVi: "Nghe âm đầu", nameEn: "Hear initial sounds", subject: "vi", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: false },
    { id: "vi.letters.vowels", nameVi: "Nhận mặt nguyên âm", nameEn: "Recognize vowels", subject: "vi", stage: 1, pillar: "cognition-language", prerequisites: ["vi.phonics.initial-sound"], optionalMastery: false },
    { id: "vi.letters.consonants", nameVi: "Nhận mặt phụ âm", nameEn: "Recognize consonants", subject: "vi", stage: 2, pillar: "cognition-language", prerequisites: ["vi.letters.vowels"], optionalMastery: false },
    { id: "vi.tones.six", nameVi: "Nhận biết sáu thanh", nameEn: "Recognize six Vietnamese tones", subject: "vi", stage: 2, pillar: "cognition-language", prerequisites: ["vi.letters.vowels"], optionalMastery: false },
    { id: "vi.blend.simple", nameVi: "Ghép vần đơn giản", nameEn: "Blend simple syllables", subject: "vi", stage: 2, pillar: "cognition-language", prerequisites: ["vi.letters.consonants", "vi.tones.six"], optionalMastery: false },
    { id: "vi.read.word2", nameVi: "Đọc từ hai tiếng", nameEn: "Read two-syllable words", subject: "vi", stage: 4, pillar: "cognition-language", prerequisites: ["vi.blend.simple"], optionalMastery: false },
    { id: "vi.read.sentence-short", nameVi: "Đọc câu ngắn", nameEn: "Read short sentences", subject: "vi", stage: 4, pillar: "cognition-language", prerequisites: ["vi.read.word2"], optionalMastery: false },
    { id: "vi.trace.strokes", nameVi: "Tô các nét cơ bản", nameEn: "Trace basic strokes", subject: "vi", stage: 1, pillar: "fine-motor", prerequisites: [], optionalMastery: true },
    { id: "vi.trace.letters", nameVi: "Tô chữ cái", nameEn: "Trace letters", subject: "vi", stage: 4, pillar: "fine-motor", prerequisites: ["vi.trace.strokes", "vi.letters.consonants"], optionalMastery: true },
    { id: "vi.listen.story", nameVi: "Nghe hiểu truyện ngắn", nameEn: "Listen to and understand short stories", subject: "vi", stage: 4, pillar: "cognition-language", prerequisites: [], optionalMastery: false },

    { id: "en.intro.colors", nameVi: "Làm quen màu sắc tiếng Anh", nameEn: "English colors", subject: "en", stage: 0, pillar: "cognition-language", prerequisites: [], optionalMastery: true },
    { id: "en.intro.abc", nameVi: "Làm quen bảng chữ cái tiếng Anh", nameEn: "English alphabet", subject: "en", stage: 1, pillar: "cognition-language", prerequisites: [], optionalMastery: true },
    { id: "en.intro.numbers", nameVi: "Làm quen số tiếng Anh", nameEn: "English numbers", subject: "en", stage: 1, pillar: "cognition-language", prerequisites: ["math.count.1-10"], optionalMastery: true },
    { id: "life.emotions", nameVi: "Nhận biết cảm xúc", nameEn: "Recognize emotions", subject: "life", stage: 0, pillar: "readiness-habits", prerequisites: [], optionalMastery: true },
    { id: "life.safety", nameVi: "Kỹ năng an toàn", nameEn: "Everyday safety", subject: "life", stage: 1, pillar: "readiness-habits", prerequisites: [], optionalMastery: true },
    { id: "life.time", nameVi: "Làm quen thời gian", nameEn: "Introduction to time", subject: "life", stage: 3, pillar: "readiness-habits", prerequisites: ["math.order.numbers"], optionalMastery: true }
  ];

  const skillIndex = Object.create(null);
  SKILLS_CATALOG.forEach(function (skill) { skillIndex[skill.id] = skill; });

  /** @param {string} id @returns {Skill|null} */
  function getSkillById(id) {
    return typeof id === "string" ? skillIndex[id] || null : null;
  }

  /** @param {number} stage @returns {Skill[]} */
  function getSkillsByStage(stage) {
    return SKILLS_CATALOG.filter(function (skill) { return skill.stage === stage; });
  }

  /** @param {string} subject @returns {Skill[]} */
  function getSkillsBySubject(subject) {
    return SKILLS_CATALOG.filter(function (skill) { return skill.subject === subject; });
  }

  const Skills = Object.freeze({
    catalog: SKILLS_CATALOG,
    getSkillById: getSkillById,
    getSkillsByStage: getSkillsByStage,
    getSkillsBySubject: getSkillsBySubject
  });

  root.SKILLS_CATALOG = SKILLS_CATALOG;
  root.Skills = Skills;
  root.getSkillById = getSkillById;
  root.getSkillsByStage = getSkillsByStage;
  root.getSkillsBySubject = getSkillsBySubject;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      SKILLS_CATALOG: SKILLS_CATALOG,
      Skills: Skills,
      getSkillById: getSkillById,
      getSkillsByStage: getSkillsByStage,
      getSkillsBySubject: getSkillsBySubject
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
