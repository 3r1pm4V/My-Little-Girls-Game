/**
 * games/preprimary-life.js — Nhóm trò chơi Tiếng Việt 6 Dấu Thanh & Cảm xúc / Kỹ năng sống:
 * 1. toneGame: Nhận diện 6 dấu thanh (Sắc, Huyền, Hỏi, Ngã, Nặng, Không dấu) qua chữ lớn & hình quen thuộc
 * 2. lifeSkillsGame: Cảm xúc (EQ), An toàn & Nề nếp sinh hoạt cho bé 4–6 tuổi
 */
(function () {
  const _T = (vi, en) => (typeof window !== "undefined" && window.T ? window.T(vi, en) : vi);
  const _shuf = (arr) => (typeof window !== "undefined" && window.shuf ? window.shuf([...arr]) : [...arr].sort(() => Math.random() - 0.5));
  const _pick = (arr) => (typeof window !== "undefined" && window.pick ? window.pick(arr) : arr[Math.floor(Math.random() * arr.length)]);
  const _kbc = (crumbs) => (typeof window !== "undefined" && window.kbc ? window.kbc(crumbs) : "");
  const _catSet = (st) => { if (typeof window !== "undefined" && window.catSet) window.catSet(st); };
  const _sfxOk = () => { if (typeof window !== "undefined" && window.sfxOk) window.sfxOk(); };
  const _sfxNo = () => { if (typeof window !== "undefined" && window.sfxNo) window.sfxNo(); };
  const _sfxTing = () => { if (typeof window !== "undefined" && window.sfxTingTing) window.sfxTingTing(); else _sfxOk(); };
  const _fx = () => { if (typeof window !== "undefined" && window.fx) window.fx(); };

  function getContainer() {
    return (typeof document !== "undefined" && (document.getElementById("m") || document.body)) || null;
  }

  function rewardAndAdvance(nextFn, skillKey) {
    if (typeof window !== "undefined") {
      try {
        if (typeof window.stars !== "undefined" && window.ls) {
          window.stars += 1;
          window.ls.set("stars", window.stars);
        }
        if (typeof window.head === "function") window.head();
        if (typeof window.checkBadges === "function") window.checkBadges();
        if (typeof window.recordDailyActivity === "function") window.recordDailyActivity();
        if (skillKey && typeof window.updateProgress === "function") {
          window.updateProgress(skillKey, true);
        }
      } catch (e) {}
      if (typeof window.__endlessNext === "function") {
        window.__endlessNext();
        return;
      }
    }
    if (typeof nextFn === "function") nextFn();
  }

  function renderRoundBadge(roundNum) {
    return `<div class="rv-round-badge">⭐ ${_T("Lượt " + roundNum, "Round " + roundNum)}</div>`;
  }

  // ============================================================================
  // 1. 6 DẤU THANH VUI (toneGame)
  // ============================================================================
  const TONE_MARKS = [
    {
      id: "sac",
      name: "Dấu SẮC (´)",
      hint: "Nét xiên đi lên",
      badge: "´",
      color: "#ef4444",
      rightWords: ["cá", "má", "bé", "lá", "táo"],
      wrongWords: ["cà", "mỏ", "bè", "lã", "bà"]
    },
    {
      id: "huyen",
      name: "Dấu HUYỀN (`)",
      hint: "Nét xiên đi xuống",
      badge: "`",
      color: "#2563eb",
      rightWords: ["cà", "bà", "cờ", "gà", "mèo"],
      wrongWords: ["cá", "bá", "cở", "gá", "mẻ"]
    },
    {
      id: "hoi",
      name: "Dấu HỎI (ˀ)",
      hint: "Cong như chiếc móc câu",
      badge: "?",
      color: "#16a34a",
      rightWords: ["thỏ", "mỏ", "cỏ", "hổ", "quả"],
      wrongWords: ["thò", "mó", "cọ", "hỗ", "quà"]
    },
    {
      id: "nga",
      name: "Dấu NGÃ (~)",
      hint: "Uốn lượn như sóng nước",
      badge: "~",
      color: "#9333ea",
      rightWords: ["mũ", "gỗ", "sữa", "ngã", "cũ"],
      wrongWords: ["mù", "gồ", "sửa", "ngà", "củ"]
    },
    {
      id: "nang",
      name: "Dấu NẶNG (.)",
      hint: "Chấm tròn nằm bên dưới",
      badge: ".",
      color: "#ea580c",
      rightWords: ["mẹ", "cọ", "nụ", "chị", "lọ"],
      wrongWords: ["mé", "cỏ", "nú", "chí", "ló"]
    }
  ];

  const TONE_PIC_WORDS = [
    { img: "img/animals/fish.png", right: "cá", opts: ["cá", "cà", "cả"], label: "Con cá" },
    { img: "img/animals/bunny.png", right: "thỏ", opts: ["thỏ", "thò", "thó"], label: "Chú thỏ" },
    { img: "img/animals/kitten.png", right: "mèo", opts: ["mèo", "méo", "mẻo"], label: "Chú mèo" },
    { img: "img/vocab/count_apple.png", right: "táo", opts: ["táo", "tào", "tạo"], label: "Quả táo" },
    { img: "img/vocab/count_flower.png", right: "hoa", opts: ["hoa", "hòa", "họa"], label: "Bông hoa" },
    { img: "img/vocab/count_star.png", right: "sao", opts: ["sao", "sào", "sáo"], label: "Ngôi sao" },
    { img: "img/animals/bee.png", right: "ong", opts: ["ong", "óng", "òng"], label: "Chú ong" },
    { img: "img/animals/bear.png", right: "gấu", opts: ["gấu", "gầu", "gậu"], label: "Chú gấu" }
  ];

  let tnState = { round: 1 };

  function toneGame(isReplay) {
    if (isReplay) tnState.round = 1;
    const c = getContainer();
    if (!c) return;

    const isMarkMode = (tnState.round % 2 === 1);
    let answered = false;

    const bcHtml = _kbc([
      { s: "home", t: _T("Trang chủ", "Home"), i: "🏠" },
      { s: "games", t: _T("Trò chơi", "Games"), i: "🎮" },
      { t: _T("6 Dấu thanh vui", "Vietnamese Tones"), i: "🎵" }
    ]);

    if (isMarkMode) {
      const tm = _pick(TONE_MARKS);
      const rightWord = _pick(tm.rightWords);
      const wrongs = _shuf(tm.wrongWords).slice(0, 2);
      const opts = _shuf([
        { w: rightWord, ok: true },
        { w: wrongs[0], ok: false },
        { w: wrongs[1], ok: false }
      ]);

      c.innerHTML = `
        ${bcHtml}
        <div class="rv-game-wrap">
          <div class="rv-top-bar">
            <div class="rv-ribbon-blue">${_T(`Tìm chữ có ${tm.name} nhé!`, `Find the word with ${tm.name}`)}</div>
            ${renderRoundBadge(tnState.round)}
          </div>
          <div class="pp-scene-card pp-tone-card">
            <div class="pp-tone-badge" style="color:${tm.color};border-color:${tm.color}">${tm.badge}</div>
            <div class="pp-tone-title" style="color:${tm.color}">${tm.name}</div>
            <div class="pp-tone-hint">${tm.hint}</div>
          </div>
          <div class="pp-choices-row">
            ${opts.map(o => `
              <button type="button" class="pp-choice-btn pp-word-btn" data-ok="${o.ok ? '1' : '0'}">
                <span class="pp-word-big">${o.w}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      const pw = _pick(TONE_PIC_WORDS);
      const opts = _shuf(pw.opts);

      c.innerHTML = `
        ${bcHtml}
        <div class="rv-game-wrap">
          <div class="rv-top-bar">
            <div class="rv-ribbon-blue">${_T("Hình này gọi đúng dấu thanh là chữ nào?", "Pick the right spelled word for this picture!")}</div>
            ${renderRoundBadge(tnState.round)}
          </div>
          <div class="pp-scene-card">
            <img src="${pw.img}" class="pp-pic-hero" alt="${pw.label}">
          </div>
          <div class="pp-choices-row">
            ${opts.map(w => `
              <button type="button" class="pp-choice-btn pp-word-btn" data-ok="${w === pw.right ? '1' : '0'}">
                <span class="pp-word-big">${w}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    _catSet("thinking");

    c.querySelectorAll(".pp-choice-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        if (btn.dataset.ok === "1") {
          answered = true;
          btn.classList.add("good");
          _sfxTing();
          _fx();
          _catSet("celebrate");
          setTimeout(() => {
            tnState.round++;
            rewardAndAdvance(() => toneGame(false), "vi.tones.six");
          }, 700);
        } else {
          btn.classList.add("shake-bad");
          _sfxNo();
          setTimeout(() => btn.classList.remove("shake-bad"), 450);
        }
      });
    });
  }

  // ============================================================================
  // 2. CẢM XÚC & KỸ NĂNG SỐNG (lifeSkillsGame)
  // ============================================================================
  const LIFE_SCENARIOS = [
    {
      id: "emo_happy",
      qVi: "Khi được tặng món quà sinh nhật, bạn nhỏ cảm thấy thế nào?",
      qEn: "How do you feel when getting a birthday gift?",
      hero: "🎁",
      ans: "happy",
      choices: [
        { k: "happy", vi: "Vui vẻ", en: "Happy", ico: "😄" },
        { k: "sad", vi: "Buồn bã", en: "Sad", ico: "😢" },
        { k: "angry", vi: "Tức giận", en: "Angry", ico: "😠" }
      ]
    },
    {
      id: "emo_sad",
      qVi: "Khi quả bóng bay bị tuột tay bay mất, bạn nhỏ cảm thấy thế nào?",
      qEn: "How do you feel when a balloon flies away?",
      hero: "🎈",
      ans: "sad",
      choices: [
        { k: "happy", vi: "Vui vẻ", en: "Happy", ico: "😄" },
        { k: "sad", vi: "Buồn bã", en: "Sad", ico: "😢" },
        { k: "sleepy", vi: "Buồn ngủ", en: "Sleepy", ico: "😴" }
      ]
    },
    {
      id: "polite_gift",
      qVi: "Khi được ông bà cho bánh kẹo, bé nên nói gì?",
      qEn: "What should you say when grandparents give you a treat?",
      hero: "🍬",
      ans: "thanks",
      choices: [
        { k: "thanks", vi: "Cháu cảm ơn ạ!", en: "Thank you!", ico: "🙏" },
        { k: "silent", vi: "Giật lấy luôn", en: "Grab it", ico: "🏃" },
        { k: "cry", vi: "Khóc òa lên", en: "Cry", ico: "😭" }
      ]
    },
    {
      id: "polite_sorry",
      qVi: "Nếu lỡ tay làm đổ cốc nước, bé nên làm gì?",
      qEn: "If you spill a cup of water by accident, what should you do?",
      hero: "🥛",
      ans: "sorry",
      choices: [
        { k: "sorry", vi: "Xin lỗi & lau giúp", en: "Say sorry & clean", ico: "🧻" },
        { k: "hide", vi: "Chạy trốn đi", en: "Run away", ico: "🙈" },
        { k: "laugh", vi: "Cười thật to", en: "Laugh", ico: "😜" }
      ]
    },
    {
      id: "safety_stranger",
      qVi: "Người lạ không quen cho kẹo và rủ đi theo, bé làm thế nào?",
      qEn: "A stranger offers candy and asks you to come along. What do you do?",
      hero: "🚨",
      ans: "refuse",
      choices: [
        { k: "refuse", vi: "Không nhận, gọi ba mẹ", en: "Say no & call parents", ico: "🛡️" },
        { k: "follow", vi: "Đi theo luôn", en: "Go with them", ico: "🚶" },
        { k: "eat", vi: "Ăn kẹo ngay", en: "Eat the candy", ico: "🍭" }
      ]
    },
    {
      id: "safety_plug",
      qVi: "Bé có được tự ý thò tay hay đồ chơi vào ổ cắm điện không?",
      qEn: "Should you ever put fingers or toys into a power outlet?",
      hero: "🔌",
      ans: "never",
      choices: [
        { k: "never", vi: "Không, rất nguy hiểm!", en: "No, dangerous!", ico: "⛔" },
        { k: "try", vi: "Thử một chút", en: "Try once", ico: "👉" },
        { k: "water", vi: "Đổ nước vào", en: "Pour water", ico: "💧" }
      ]
    },
    {
      id: "habit_toys",
      qVi: "Sau khi chơi đồ chơi xong, bé ngoan cần làm gì?",
      qEn: "After playing with toys, what should you do?",
      hero: "🧸",
      ans: "tidy",
      choices: [
        { k: "tidy", vi: "Cất gọn vào hộp", en: "Put them away", ico: "📦" },
        { k: "throw", vi: "Vứt khắp nhà", en: "Leave them", ico: "🌀" },
        { k: "kick", vi: "Đá ra xa", en: "Kick them", ico: "👟" }
      ]
    },
    {
      id: "habit_hands",
      qVi: "Trước khi ngồi vào bàn ăn cơm, bé cần làm gì?",
      qEn: "What should you do before eating a meal?",
      hero: "🍚",
      ans: "wash",
      choices: [
        { k: "wash", vi: "Rửa tay sạch sẽ", en: "Wash hands", ico: "🧼" },
        { k: "mud", vi: "Chơi đất tiếp", en: "Play in mud", ico: "🪨" },
        { k: "sleep", vi: "Đi ngủ ngay", en: "Go to sleep", ico: "🛌" }
      ]
    }
  ];

  let lfState = { round: 1, deck: [] };

  function nextLifeScenario() {
    if (!lfState.deck.length) lfState.deck = _shuf(LIFE_SCENARIOS);
    return lfState.deck.shift();
  }

  function lifeSkillsGame(isReplay) {
    if (isReplay) { lfState.round = 1; lfState.deck = []; }
    const c = getContainer();
    if (!c) return;
    const sc = nextLifeScenario();
    const opts = _shuf(sc.choices);
    let answered = false;

    const bcHtml = _kbc([
      { s: "home", t: _T("Trang chủ", "Home"), i: "🏠" },
      { s: "games", t: _T("Trò chơi", "Games"), i: "🎮" },
      { t: _T("Cảm xúc & Kỹ năng", "Emotions & Life Skills"), i: "💖" }
    ]);

    c.innerHTML = `
      ${bcHtml}
      <div class="rv-game-wrap">
        <div class="rv-top-bar">
          <div class="rv-ribbon-blue">${_T(sc.qVi, sc.qEn)}</div>
          ${renderRoundBadge(lfState.round)}
        </div>
        <div class="pp-scene-card">
          <div style="font-size:84px;line-height:1">${sc.hero}</div>
        </div>
        <div class="pp-choices-row">
          ${opts.map(o => `
            <button type="button" class="pp-choice-btn" data-k="${o.k}">
              <span class="pp-choice-ico">${o.ico}</span>
              <span class="pp-choice-lbl">${_T(o.vi, o.en)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    _catSet("thinking");

    c.querySelectorAll(".pp-choice-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        if (btn.dataset.k === sc.ans) {
          answered = true;
          btn.classList.add("good");
          _sfxTing();
          _fx();
          _catSet("celebrate");
          setTimeout(() => {
            lfState.round++;
            rewardAndAdvance(() => lifeSkillsGame(false), "life.skills.eq");
          }, 700);
        } else {
          btn.classList.add("shake-bad");
          _sfxNo();
          setTimeout(() => btn.classList.remove("shake-bad"), 450);
        }
      });
    });
  }

  if (typeof window !== "undefined") {
    window.toneGame = toneGame;
    window.lifeSkillsGame = lifeSkillsGame;
  }
  if (typeof globalThis !== "undefined") {
    globalThis.toneGame = toneGame;
    globalThis.lifeSkillsGame = lifeSkillsGame;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { toneGame, lifeSkillsGame };
  }
})();
