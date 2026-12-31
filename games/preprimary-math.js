/**
 * games/preprimary-math.js — Nhóm trò chơi Toán & Tư duy Tiền tiểu học:
 * 1. spatialGame: Vị trí không gian (Trên / Dưới / Trong / Ngoài / Trái / Phải)
 * 2. numberBondGame: Tách - Gộp số trực quan phạm vi 5–10
 * 3. clockTimeGame: Xem giờ đúng (1–12 giờ) & Các buổi trong ngày
 */
(function () {
  const _T = (vi, en) => (typeof window !== "undefined" && window.T ? window.T(vi, en) : vi);
  const _shuf = (arr) => (typeof window !== "undefined" && window.shuf ? window.shuf([...arr]) : [...arr].sort(() => Math.random() - 0.5));
  const _pick = (arr) => (typeof window !== "undefined" && window.pick ? window.pick(arr) : arr[Math.floor(Math.random() * arr.length)]);
  const _R = (a, b) => (typeof window !== "undefined" && window.R ? window.R(a, b) : Math.floor(Math.random() * (b - a + 1)) + a);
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
  // 1. VỊ TRÍ KHÔNG GIAN (spatialGame): Trên/Dưới, Trong/Ngoài, Trái/Phải
  // ============================================================================
  const SPATIAL_SCENES = [
    {
      id: "on_table",
      qVi: "Chú mèo đang ở vị trí nào so với chiếc bàn?",
      qEn: "Where is the cat relative to the table?",
      ans: "top",
      choices: [
        { k: "top", labelVi: "Ở trên", labelEn: "On top", ico: "⬆️" },
        { k: "bottom", labelVi: "Ở dưới", labelEn: "Under", ico: "⬇️" },
        { k: "left", labelVi: "Bên trái", labelEn: "Left", ico: "⬅️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="40" y="96" width="180" height="16" rx="6" fill="#d97706" stroke="#92400e" stroke-width="3"/>
          <rect x="58" y="112" width="14" height="46" rx="4" fill="#b45309"/>
          <rect x="188" y="112" width="14" height="46" rx="4" fill="#b45309"/>
          <image href="img/animals/kitten.png" x="96" y="24" width="72" height="72"/>
        </svg>`
    },
    {
      id: "under_table",
      qVi: "Chú cún đang nằm ở vị trí nào so với chiếc bàn?",
      qEn: "Where is the puppy relative to the table?",
      ans: "bottom",
      choices: [
        { k: "top", labelVi: "Ở trên", labelEn: "On top", ico: "⬆️" },
        { k: "bottom", labelVi: "Ở dưới", labelEn: "Under", ico: "⬇️" },
        { k: "right", labelVi: "Bên phải", labelEn: "Right", ico: "➡️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="36" y="54" width="188" height="16" rx="6" fill="#d97706" stroke="#92400e" stroke-width="3"/>
          <rect x="54" y="70" width="14" height="86" rx="4" fill="#b45309"/>
          <rect x="192" y="70" width="14" height="86" rx="4" fill="#b45309"/>
          <image href="img/animals/puppy.png" x="96" y="84" width="70" height="70"/>
        </svg>`
    },
    {
      id: "in_box",
      qVi: "Quả táo đang nằm ở đâu so với chiếc hộp?",
      qEn: "Where is the apple relative to the box?",
      ans: "in",
      choices: [
        { k: "in", labelVi: "Ở trong", labelEn: "Inside", ico: "📦" },
        { k: "out", labelVi: "Ở ngoài", labelEn: "Outside", ico: "↗️" },
        { k: "bottom", labelVi: "Ở dưới", labelEn: "Under", ico: "⬇️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="74" y="76" width="112" height="74" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/>
          <image href="img/vocab/count_apple.png" x="98" y="52" width="64" height="64"/>
          <rect x="74" y="96" width="112" height="54" rx="8" fill="#fbbf24" fill-opacity="0.88" stroke="#d97706" stroke-width="3"/>
        </svg>`
    },
    {
      id: "out_box",
      qVi: "Quả dâu tây đang nằm ở đâu so với chiếc hộp?",
      qEn: "Where is the strawberry relative to the box?",
      ans: "out",
      choices: [
        { k: "in", labelVi: "Ở trong", labelEn: "Inside", ico: "📦" },
        { k: "out", labelVi: "Ở ngoài", labelEn: "Outside", ico: "↗️" },
        { k: "top", labelVi: "Ở trên", labelEn: "On top", ico: "⬆️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="44" y="72" width="106" height="78" rx="10" fill="#fbbf24" stroke="#d97706" stroke-width="4"/>
          <path d="M44 72 L64 50 H130 L150 72 Z" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
          <image href="img/vocab/count_strawberry.png" x="172" y="90" width="62" height="62"/>
        </svg>`
    },
    {
      id: "left_tree",
      qVi: "Chú thỏ đang đứng ở bên nào của cái cây?",
      qEn: "Which side of the tree is the bunny on?",
      ans: "left",
      choices: [
        { k: "left", labelVi: "Bên trái", labelEn: "Left", ico: "⬅️" },
        { k: "right", labelVi: "Bên phải", labelEn: "Right", ico: "➡️" },
        { k: "top", labelVi: "Ở trên", labelEn: "On top", ico: "⬆️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="136" y="88" width="22" height="66" rx="6" fill="#92400e"/>
          <circle cx="147" cy="64" r="42" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
          <image href="img/animals/bunny.png" x="34" y="78" width="74" height="74"/>
        </svg>`
    },
    {
      id: "right_tree",
      qVi: "Chú gấu đang đứng ở bên nào của cái cây?",
      qEn: "Which side of the tree is the bear on?",
      ans: "right",
      choices: [
        { k: "left", labelVi: "Bên trái", labelEn: "Left", ico: "⬅️" },
        { k: "right", labelVi: "Bên phải", labelEn: "Right", ico: "➡️" },
        { k: "bottom", labelVi: "Ở dưới", labelEn: "Under", ico: "⬇️" }
      ],
      svg: `
        <svg viewBox="0 0 260 170" class="pp-scene-svg" aria-hidden="true">
          <rect x="92" y="88" width="22" height="66" rx="6" fill="#92400e"/>
          <circle cx="103" cy="64" r="42" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
          <image href="img/animals/bear.png" x="150" y="76" width="76" height="76"/>
        </svg>`
    }
  ];

  let spState = { round: 1, deck: [] };

  function nextSpatialScene() {
    if (!spState.deck.length) spState.deck = _shuf(SPATIAL_SCENES);
    return spState.deck.shift();
  }

  function spatialGame(isReplay) {
    if (isReplay) { spState.round = 1; spState.deck = []; }
    const c = getContainer();
    if (!c) return;
    const sc = nextSpatialScene();
    const opts = _shuf(sc.choices);
    let answered = false;

    const bcHtml = _kbc([
      { s: "home", t: _T("Trang chủ", "Home"), i: "🏠" },
      { s: "games", t: _T("Trò chơi", "Games"), i: "🎮" },
      { t: _T("Vị trí không gian", "Spatial Position"), i: "🧭" }
    ]);

    c.innerHTML = `
      ${bcHtml}
      <div class="rv-game-wrap">
        <div class="rv-top-bar">
          <div class="rv-ribbon-blue">${_T(sc.qVi, sc.qEn)}</div>
          ${renderRoundBadge(spState.round)}
        </div>
        <div class="pp-scene-card">${sc.svg}</div>
        <div class="pp-choices-row">
          ${opts.map(o => `
            <button type="button" class="pp-choice-btn" data-k="${o.k}">
              <span class="pp-choice-ico">${o.ico}</span>
              <span class="pp-choice-lbl">${_T(o.labelVi, o.labelEn)}</span>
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
            spState.round++;
            rewardAndAdvance(() => spatialGame(false), "math.position.basic");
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
  // 2. TÁCH - GỘP SỐ PHẠM VI 5–10 (numberBondGame)
  // ============================================================================
  const BOND_ITEMS = [
    { img: "img/vocab/count_apple.png", vi: "quả táo" },
    { img: "img/vocab/count_strawberry.png", vi: "quả dâu" },
    { img: "img/vocab/count_orange.png", vi: "quả cam" },
    { img: "img/vocab/count_star.png", vi: "ngôi sao" },
    { img: "img/vocab/count_donut.png", vi: "bánh donut" }
  ];

  let nbState = { round: 1 };

  function numberBondGame(isReplay) {
    if (isReplay) nbState.round = 1;
    const c = getContainer();
    if (!c) return;

    const total = _R(4, 10);
    const leftVal = _R(1, total - 1);
    const rightVal = total - leftVal;
    const isSplitMode = (nbState.round % 2 === 1);
    const target = isSplitMode ? rightVal : total;
    const item = _pick(BOND_ITEMS);

    const choicesSet = new Set([target]);
    while (choicesSet.size < 4) {
      const cand = Math.max(1, Math.min(10, target + _pick([-2, -1, 1, 2, 3])));
      if (cand !== target) choicesSet.add(cand);
    }
    const choices = _shuf([...choicesSet]);
    let answered = false;

    const renderDots = (cnt) => Array.from({ length: cnt }, () => `<img src="${item.img}" class="pp-bond-icon" alt="">`).join("");

    const promptVi = isSplitMode
      ? `Có ${total} ${item.vi}, bỏ sang giỏ trái ${leftVal}. Giỏ phải còn mấy?`
      : `Giỏ trái có ${leftVal} ${item.vi}, giỏ phải có ${rightVal}. Gộp lại có tất cả mấy?`;
    const promptEn = isSplitMode
      ? `Split ${total}: ${leftVal} on the left, how many on the right?`
      : `Combine ${leftVal} and ${rightVal}: how many in total?`;

    const bcHtml = _kbc([
      { s: "home", t: _T("Trang chủ", "Home"), i: "🏠" },
      { s: "games", t: _T("Trò chơi", "Games"), i: "🎮" },
      { t: _T("Tách & Gộp số", "Number Bonds"), i: "🔢" }
    ]);

    c.innerHTML = `
      ${bcHtml}
      <div class="rv-game-wrap">
        <div class="rv-top-bar">
          <div class="rv-ribbon-blue">${_T(promptVi, promptEn)}</div>
          ${renderRoundBadge(nbState.round)}
        </div>

        <div class="pp-bond-stage">
          <div class="pp-bond-node pp-bond-total ${!isSplitMode ? 'mystery' : ''}" id="ppBondTotal">
            <div class="pp-bond-num">${isSplitMode ? total : '?'}</div>
            <div class="pp-bond-icons">${isSplitMode ? renderDots(total) : ''}</div>
          </div>

          <div class="pp-bond-branches">
            <span class="pp-branch-line left"></span>
            <span class="pp-branch-line right"></span>
          </div>

          <div class="pp-bond-parts">
            <div class="pp-bond-node pp-bond-part">
              <div class="pp-bond-num">${leftVal}</div>
              <div class="pp-bond-icons">${renderDots(leftVal)}</div>
            </div>
            <div class="pp-bond-node pp-bond-part ${isSplitMode ? 'mystery' : ''}" id="ppBondRight">
              <div class="pp-bond-num">${isSplitMode ? '?' : rightVal}</div>
              <div class="pp-bond-icons">${isSplitMode ? '' : renderDots(rightVal)}</div>
            </div>
          </div>
        </div>

        <div class="rv-tray-box">
          ${choices.map(num => `
            <button type="button" class="rv-num-choice-btn" data-k="${num}">
              <span class="ans">${num}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    _catSet("thinking");

    c.querySelectorAll(".rv-num-choice-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        const val = parseInt(btn.dataset.k, 10);
        if (val === target) {
          answered = true;
          btn.classList.add("good");
          const mys = document.getElementById(isSplitMode ? "ppBondRight" : "ppBondTotal");
          if (mys) {
            mys.classList.remove("mystery");
            mys.classList.add("good");
            mys.querySelector(".pp-bond-num").textContent = String(target);
            mys.querySelector(".pp-bond-icons").innerHTML = renderDots(target);
          }
          _sfxTing();
          _fx();
          _catSet("celebrate");
          setTimeout(() => {
            nbState.round++;
            rewardAndAdvance(() => numberBondGame(false), "math.addsub.within10");
          }, 750);
        } else {
          btn.classList.add("shake-bad");
          _sfxNo();
          setTimeout(() => btn.classList.remove("shake-bad"), 450);
        }
      });
    });
  }

  // ============================================================================
  // 3. XEM GIỜ ĐÚNG & CÁC BUỔI TRONG NGÀY (clockTimeGame)
  // ============================================================================
  const DAY_PARTS = [
    {
      id: "morning",
      qVi: "Mặt trời vừa mọc, bé thức dậy đánh răng. Đó là buổi nào?",
      qEn: "Sun rises and you brush your teeth. What time of day is it?",
      ans: "morning",
      ico: "🌅",
      sceneBg: "linear-gradient(180deg, #fef08a 0%, #bae6fd 100%)",
      choices: [
        { k: "morning", vi: "Buổi sáng", en: "Morning", ico: "🌅" },
        { k: "noon", vi: "Buổi trưa", en: "Noon", ico: "☀️" },
        { k: "night", vi: "Buổi tối", en: "Night", ico: "🌙" }
      ]
    },
    {
      id: "noon",
      qVi: "Mặt trời lên cao chói chang, cả nhà ăn cơm trưa. Đó là buổi nào?",
      qEn: "The sun is high overhead for lunch. What time of day is it?",
      ans: "noon",
      ico: "☀️",
      sceneBg: "linear-gradient(180deg, #7dd3fc 0%, #fef9c3 100%)",
      choices: [
        { k: "morning", vi: "Buổi sáng", en: "Morning", ico: "🌅" },
        { k: "noon", vi: "Buổi trưa", en: "Noon", ico: "☀️" },
        { k: "night", vi: "Buổi tối", en: "Night", ico: "🌙" }
      ]
    },
    {
      id: "afternoon",
      qVi: "Nắng dịu dần, bé tan học ra sân vui chơi. Đó là buổi nào?",
      qEn: "Gentle sunset while playing outside. What time of day is it?",
      ans: "afternoon",
      ico: "🌇",
      sceneBg: "linear-gradient(180deg, #fdba74 0%, #fde68a 100%)",
      choices: [
        { k: "noon", vi: "Buổi trưa", en: "Noon", ico: "☀️" },
        { k: "afternoon", vi: "Buổi chiều", en: "Afternoon", ico: "🌇" },
        { k: "night", vi: "Buổi tối", en: "Night", ico: "🌙" }
      ]
    },
    {
      id: "night",
      qVi: "Trăng và sao sáng trên bầu trời, bé đi ngủ. Đó là buổi nào?",
      qEn: "Moon and stars shine for bedtime. What time of day is it?",
      ans: "night",
      ico: "🌙",
      sceneBg: "linear-gradient(180deg, #1e293b 0%, #312e81 100%)",
      choices: [
        { k: "morning", vi: "Buổi sáng", en: "Morning", ico: "🌅" },
        { k: "afternoon", vi: "Buổi chiều", en: "Afternoon", ico: "🌇" },
        { k: "night", vi: "Buổi tối", en: "Night", ico: "🌙" }
      ]
    }
  ];

  let ckState = { round: 1 };

  function buildAnalogClockSvg(hour) {
    const angle = (hour % 12) * 30;
    const nums = Array.from({ length: 12 }, (_, idx) => {
      const h = idx + 1;
      const rad = ((h * 30) - 90) * Math.PI / 180;
      const x = 100 + Math.cos(rad) * 72;
      const y = 100 + Math.sin(rad) * 72 + 5;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">${h}</text>`;
    }).join("");

    return `
      <svg viewBox="0 0 200 200" class="pp-clock-svg" aria-label="Đồng hồ chỉ ${hour} giờ">
        <circle cx="100" cy="100" r="92" fill="#ffffff" stroke="#2563eb" stroke-width="6"/>
        <circle cx="100" cy="100" r="84" fill="#eff6ff"/>
        ${nums}
        <line x1="100" y1="100" x2="100" y2="34" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
        <g transform="rotate(${angle} 100 100)">
          <line x1="100" y1="100" x2="100" y2="54" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
        </g>
        <circle cx="100" cy="100" r="7" fill="#0f172a"/>
      </svg>`;
  }

  function clockTimeGame(isReplay) {
    if (isReplay) ckState.round = 1;
    const c = getContainer();
    if (!c) return;

    const isClockMode = (ckState.round % 3 !== 0);
    let answered = false;

    const bcHtml = _kbc([
      { s: "home", t: _T("Trang chủ", "Home"), i: "🏠" },
      { s: "games", t: _T("Trò chơi", "Games"), i: "🎮" },
      { t: _T("Xem giờ & Thời gian", "Clock & Time"), i: "⏰" }
    ]);

    if (isClockMode) {
      const targetHour = _R(1, 12);
      const set = new Set([targetHour]);
      while (set.size < 3) {
        const cand = ((targetHour + _pick([-3, -2, -1, 1, 2, 3]) + 11) % 12) + 1;
        if (cand !== targetHour) set.add(cand);
      }
      const opts = _shuf([...set]);

      c.innerHTML = `
        ${bcHtml}
        <div class="rv-game-wrap">
          <div class="rv-top-bar">
            <div class="rv-ribbon-blue">${_T("Đồng hồ đang chỉ mấy giờ đúng?", "What o'clock is the clock showing?")}</div>
            ${renderRoundBadge(ckState.round)}
          </div>
          <div class="pp-scene-card">${buildAnalogClockSvg(targetHour)}</div>
          <div class="pp-choices-row">
            ${opts.map(h => `
              <button type="button" class="pp-choice-btn" data-k="${h}">
                <span class="pp-choice-num">${h}</span>
                <span class="pp-choice-lbl">${_T("giờ", "o'clock")}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;

      c.querySelectorAll(".pp-choice-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (answered) return;
          if (parseInt(btn.dataset.k, 10) === targetHour) {
            answered = true;
            btn.classList.add("good");
            _sfxTing();
            _fx();
            _catSet("celebrate");
            setTimeout(() => {
              ckState.round++;
              rewardAndAdvance(() => clockTimeGame(false), "math.time.clock");
            }, 700);
          } else {
            btn.classList.add("shake-bad");
            _sfxNo();
            setTimeout(() => btn.classList.remove("shake-bad"), 450);
          }
        });
      });
    } else {
      const dp = _pick(DAY_PARTS);
      const opts = _shuf(dp.choices);

      c.innerHTML = `
        ${bcHtml}
        <div class="rv-game-wrap">
          <div class="rv-top-bar">
            <div class="rv-ribbon-blue">${_T(dp.qVi, dp.qEn)}</div>
            ${renderRoundBadge(ckState.round)}
          </div>
          <div class="pp-scene-card" style="background:${dp.sceneBg}">
            <div style="font-size:84px;line-height:1">${dp.ico}</div>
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

      c.querySelectorAll(".pp-choice-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (answered) return;
          if (btn.dataset.k === dp.ans) {
            answered = true;
            btn.classList.add("good");
            _sfxTing();
            _fx();
            _catSet("celebrate");
            setTimeout(() => {
              ckState.round++;
              rewardAndAdvance(() => clockTimeGame(false), "math.time.clock");
            }, 700);
          } else {
            btn.classList.add("shake-bad");
            _sfxNo();
            setTimeout(() => btn.classList.remove("shake-bad"), 450);
          }
        });
      });
    }
    _catSet("thinking");
  }

  if (typeof window !== "undefined") {
    window.spatialGame = spatialGame;
    window.numberBondGame = numberBondGame;
    window.clockTimeGame = clockTimeGame;
  }
  if (typeof globalThis !== "undefined") {
    globalThis.spatialGame = spatialGame;
    globalThis.numberBondGame = numberBondGame;
    globalThis.clockTimeGame = clockTimeGame;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { spatialGame, numberBondGame, clockTimeGame };
  }
})();
