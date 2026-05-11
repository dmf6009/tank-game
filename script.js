const STORAGE_KEY = "tiny-stick-edu-army";

const subjectLabels = {
  math: "数学训练",
  english: "英语单词",
  chinese: "语文积累",
};

const difficultyLabels = {
  1: "简单",
  2: "普通",
  3: "困难",
  4: "挑战",
};

const encouragements = {
  correct: [
    "答对了，金币叮当到账。",
    "真棒，火柴人又变强了一点。",
    "继续保持，连对会有额外奖励。",
    "做得好，敌军要紧张了。",
  ],
  wrong: [
    "这题先记住，再来一题就会了。",
    "没关系，想一想再试试。",
    "离正确答案很近了，继续加油。",
    "学习就是一步一步变厉害。",
  ],
};

const englishWordBank = [
  { en: "apple", zh: "苹果", category: "food" },
  { en: "book", zh: "书", category: "school" },
  { en: "cat", zh: "猫", category: "animal" },
  { en: "dog", zh: "狗", category: "animal" },
  { en: "sun", zh: "太阳", category: "nature" },
  { en: "moon", zh: "月亮", category: "nature" },
  { en: "red", zh: "红色", category: "color" },
  { en: "blue", zh: "蓝色", category: "color" },
  { en: "milk", zh: "牛奶", category: "drink" },
  { en: "water", zh: "水", category: "drink" },
  { en: "school", zh: "学校", category: "place" },
  { en: "teacher", zh: "老师", category: "people" },
  { en: "banana", zh: "香蕉", category: "food" },
  { en: "bird", zh: "小鸟", category: "animal" },
  { en: "green", zh: "绿色", category: "color" },
  { en: "juice", zh: "果汁", category: "drink" },
  { en: "pencil", zh: "铅笔", category: "school" },
  { en: "bag", zh: "书包", category: "school" },
  { en: "chair", zh: "椅子", category: "home" },
  { en: "window", zh: "窗户", category: "home" },
];

const englishSentenceBank = [
  { prompt: "I read a ____ every day.", answer: "book", options: ["book", "milk", "blue", "dog"] },
  { prompt: "The sky is ____.", answer: "blue", options: ["blue", "apple", "teacher", "banana"] },
  { prompt: "The cat can ____.", answer: "run", options: ["run", "red", "school", "juice"] },
  { prompt: "I drink ____ when I am thirsty.", answer: "water", options: ["water", "chair", "sun", "book"] },
  { prompt: "We study at ____.", answer: "school", options: ["school", "moon", "dog", "milk"] },
  { prompt: "My teacher has a ____.", answer: "bag", options: ["bag", "banana", "moon", "red"] },
  { prompt: "The bird is in the ____.", answer: "tree", options: ["tree", "juice", "book", "blue"] },
  { prompt: "I write with a ____.", answer: "pencil", options: ["pencil", "apple", "water", "chair"] },
];

const englishExtraWords = [
  { en: "run", zh: "跑" },
  { en: "tree", zh: "树" },
];

const englishDialogueBank = [
  { prompt: "A: Good morning!  B: ____", answer: "Good morning!", options: ["Good morning!", "Thank you.", "Sit down.", "I am a cat."] },
  { prompt: "A: What color is the apple?  B: It is ____.", answer: "red", options: ["red", "run", "school", "water"] },
  { prompt: "A: Are you thirsty?  B: Yes, I want some ____.", answer: "water", options: ["water", "chair", "bird", "book"] },
  { prompt: "A: Where do you study?  B: I study at ____.", answer: "school", options: ["school", "banana", "moon", "juice"] },
];

const englishMeaningBank = [
  { prompt: "哪句话的意思是“我有一只小狗”？", answer: "I have a dog.", options: ["I have a dog.", "I see a red sun.", "This is my book.", "The cat is blue."] },
  { prompt: "哪句话的意思是“天空是蓝色的”？", answer: "The sky is blue.", options: ["The sky is blue.", "The book is on the chair.", "I drink milk every day.", "My teacher has a bag."] },
  { prompt: "哪句话的意思是“我们在学校读书”？", answer: "We read at school.", options: ["We read at school.", "The dog runs in the tree.", "The moon is green.", "I have some juice."] },
];

const chineseBank = {
  antonym: [
    { prompt: "“高”的反义词是？", answer: "低", options: ["低", "大", "远", "快"] },
    { prompt: "“多”的反义词是？", answer: "少", options: ["少", "长", "白", "热"] },
    { prompt: "“前”的反义词是？", answer: "后", options: ["后", "大", "粗", "笑"] },
    { prompt: "“冷”的反义词是？", answer: "热", options: ["热", "黑", "轻", "圆"] },
  ],
  measure: [
    { prompt: "一( )小鸟，填哪个量词？", answer: "只", options: ["只", "条", "本", "朵"] },
    { prompt: "一( )书，填哪个量词？", answer: "本", options: ["本", "片", "双", "棵"] },
    { prompt: "一( )鱼，填哪个量词？", answer: "条", options: ["条", "把", "辆", "张"] },
    { prompt: "一( )花，填哪个量词？", answer: "朵", options: ["朵", "头", "杯", "支"] },
  ],
  sentence: [
    { prompt: "春天来了，桃花( )了。", answer: "开", options: ["开", "跑", "跳", "写"] },
    { prompt: "小鱼在水里快乐地( )。", answer: "游", options: ["游", "飞", "种", "画"] },
    { prompt: "早上我背上书包去( )。", answer: "学校", options: ["学校", "厨房", "果园", "邮局"] },
    { prompt: "雨停了，天空出现了七色的( )。", answer: "彩虹", options: ["彩虹", "月饼", "书桌", "衣服"] },
  ],
};

const shopItems = [
  {
    id: "woodSword",
    name: "木剑升级",
    cost: 12,
    description: "火柴人攻击力 +2。",
    apply(state) {
      state.hero.attack += 2;
    },
  },
  {
    id: "paperArmor",
    name: "纸甲护身",
    cost: 12,
    description: "火柴人最大生命 +18，并回复生命。",
    apply(state) {
      state.hero.maxHp += 18;
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 18);
    },
  },
  {
    id: "slingshot",
    name: "弹弓手伙伴",
    cost: 18,
    description: "每场战斗增加 1 个远程伙伴。",
    apply(state) {
      state.allies.archer += 1;
    },
  },
  {
    id: "braveKid",
    name: "小勇士伙伴",
    cost: 20,
    description: "每场战斗增加 1 个近战伙伴。",
    apply(state) {
      state.allies.warrior += 1;
    },
  },
  {
    id: "banner",
    name: "勇气旗帜",
    cost: 22,
    description: "营地最大血量 +20，战斗开始时全员攻击稍微提升。",
    apply(state) {
      state.base.maxHp += 20;
      state.base.hp = Math.min(state.base.maxHp, state.base.hp + 20);
      state.hero.attack += 1;
      state.hero.buff += 1;
    },
  },
  {
    id: "coinEngine",
    name: "金币风车",
    cost: 25,
    description: "答对每题额外 +1 金币。",
    apply(state) {
      state.quizBonus += 1;
    },
  },
];

const state = loadState();

const dom = {
  goldDisplay: document.getElementById("gold-display"),
  streakDisplay: document.getElementById("streak-display"),
  stageDisplay: document.getElementById("stage-display"),
  correctDisplay: document.getElementById("correct-display"),
  questionBadge: document.getElementById("question-badge"),
  rewardBadge: document.getElementById("reward-badge"),
  questionText: document.getElementById("question-text"),
  answers: document.getElementById("answers"),
  feedback: document.getElementById("feedback"),
  nextQuestionBtn: document.getElementById("next-question-btn"),
  resetProgressBtn: document.getElementById("reset-progress-btn"),
  subjectTabs: document.getElementById("subject-tabs"),
  englishDifficultyRow: document.getElementById("english-difficulty-row"),
  englishDifficultyTabs: document.getElementById("english-difficulty-tabs"),
  shopGrid: document.getElementById("shop-grid"),
  heroStats: document.getElementById("hero-stats"),
  startBattleBtn: document.getElementById("start-battle-btn"),
  healBtn: document.getElementById("heal-btn"),
  baseHpDisplay: document.getElementById("base-hp-display"),
  waveDisplay: document.getElementById("wave-display"),
  battleMessage: document.getElementById("battle-message"),
  canvas: document.getElementById("battle-canvas"),
};

const ctx = dom.canvas.getContext("2d");

let battleState = createIdleBattleState();
let currentQuestion = null;
let lastTick = performance.now();
let nextQuestionTimer = null;

function loadState() {
  const fallback = {
    gold: 20,
    streak: 0,
    stage: 1,
    totalCorrect: 0,
    subject: "math",
    englishLevel: "basic",
    quizBonus: 0,
    hero: {
      hp: 100,
      maxHp: 100,
      attack: 8,
      defense: 1,
      range: 42,
      buff: 0,
    },
    allies: {
      archer: 0,
      warrior: 0,
    },
    base: {
      hp: 120,
      maxHp: 120,
    },
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) {
      return fallback;
    }

    return {
      ...fallback,
      ...saved,
      hero: { ...fallback.hero, ...saved.hero },
      allies: { ...fallback.allies, ...saved.allies },
      base: { ...fallback.base, ...saved.base },
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function calculateQuestionReward(question) {
  const baseReward = {
    1: 3,
    2: 4,
    3: 6,
    4: 8,
  };

  const subjectBonus = {
    chinese: 0,
    english: 1,
    math: 2,
  };

  return (baseReward[question.difficulty] || 4) + (subjectBonus[question.subject] || 0);
}

function buildNumericOptions(answer) {
  const offsets = shuffle([-10, -5, -3, -2, -1, 1, 2, 3, 5, 10]);
  const options = [answer];

  for (const offset of offsets) {
    const candidate = answer + offset;
    if (candidate >= 0 && candidate <= 100 && !options.includes(candidate)) {
      options.push(candidate);
    }
    if (options.length === 4) {
      break;
    }
  }

  while (options.length < 4) {
    const candidate = randomInt(0, 100);
    if (!options.includes(candidate)) {
      options.push(candidate);
    }
  }

  return options;
}

function generateMathQuestion() {
  const templates = [
    () => {
      const b = randomInt(2, 9);
      const c = randomInt(2, 9);
      const product = b * c;
      const a = randomInt(10, 100 - product);
      return { prompt: `${a} + ${b} × ${c} = ?`, answer: a + product, difficulty: 3 };
    },
    () => {
      const b = randomInt(2, 9);
      const c = randomInt(2, 9);
      const product = b * c;
      const a = randomInt(product + 5, 100);
      return { prompt: `${a} - ${b} × ${c} = ?`, answer: a - product, difficulty: 3 };
    },
    () => {
      const a = randomInt(30, 90);
      const b = randomInt(5, 30);
      const c = randomInt(5, Math.min(30, a + b));
      return { prompt: `${a} + ${b} - ${c} = ?`, answer: a + b - c, difficulty: 3 };
    },
    () => {
      const a = randomInt(40, 100);
      const b = randomInt(5, 35);
      const c = randomInt(5, Math.min(35, 100 - a + b));
      return { prompt: `${a} - ${b} + ${c} = ?`, answer: a - b + c, difficulty: 3 };
    },
    () => {
      const divisor = randomInt(2, 9);
      const quotient = randomInt(4, 18);
      const sum = divisor * quotient;
      const a = randomInt(5, sum - 2);
      const b = sum - a;
      return { prompt: `(${a} + ${b}) ÷ ${divisor} = ?`, answer: quotient, difficulty: 4 };
    },
    () => {
      const divisor = randomInt(2, 9);
      const quotient = randomInt(2, 9);
      const dividend = divisor * quotient;
      const a = randomInt(10, 100 - quotient);
      return { prompt: `${a} + ${dividend} ÷ ${divisor} = ?`, answer: a + quotient, difficulty: 3 };
    },
    () => {
      const a = randomInt(2, 9);
      const b = randomInt(2, Math.min(9, Math.floor(100 / a)));
      const product = a * b;
      const c = randomInt(1, product - 1);
      return { prompt: `${a} × ${b} - ${c} = ?`, answer: product - c, difficulty: 3 };
    },
  ];

  for (let i = 0; i < 40; i += 1) {
    const candidate = pickRandom(templates)();
    if (candidate.answer >= 0 && candidate.answer <= 100) {
      return buildQuestion({
        subject: "math",
        prompt: candidate.prompt,
        answer: candidate.answer,
        options: buildNumericOptions(candidate.answer),
        difficulty: candidate.difficulty,
      });
    }
  }

  return buildQuestion({
    subject: "math",
    prompt: `45 + 9 × 3 = ?`,
    answer: 72,
    options: buildNumericOptions(72),
    difficulty: 3,
  });
}

function generateEnglishQuestion() {
  const allWordChoices = [...englishWordBank, ...englishExtraWords];
  const level = state.englishLevel || "basic";

  if (level === "basic") {
    const questionType = randomInt(1, 3);

    if (questionType === 1) {
      const pair = pickRandom(englishWordBank);
      const options = shuffle([
        pair.en,
        ...shuffle(englishWordBank.filter((item) => item.en !== pair.en)).slice(0, 3).map((item) => item.en),
      ]);
      return buildQuestion({
        subject: "english",
        prompt: `“${pair.zh}”的英文是哪个？`,
        answer: pair.en,
        options,
        difficulty: 1,
      });
    }

    if (questionType === 2) {
      const pair = pickRandom(englishWordBank);
      const options = shuffle([
        pair.zh,
        ...shuffle(englishWordBank.filter((item) => item.zh !== pair.zh)).slice(0, 3).map((item) => item.zh),
      ]);
      return buildQuestion({
        subject: "english",
        prompt: `英文单词 “${pair.en}” 的意思是？`,
        answer: pair.zh,
        options,
        difficulty: 1,
      });
    }

    const sentence = pickRandom(englishSentenceBank.slice(0, 4));
    return buildQuestion({
      subject: "english",
      prompt: `选词填空：${sentence.prompt}`,
      answer: sentence.answer,
      options: shuffle(sentence.options),
      difficulty: 2,
    });
  }

  if (level === "intermediate") {
    const questionType = randomInt(1, 3);

    if (questionType === 1) {
      const sentence = pickRandom(englishSentenceBank);
      return buildQuestion({
        subject: "english",
        prompt: `选词填空：${sentence.prompt}`,
        answer: sentence.answer,
        options: shuffle(sentence.options),
        difficulty: 2,
      });
    }

    if (questionType === 2) {
      const categories = ["animal", "color", "drink", "school", "food"];
      const categoryLabels = {
        animal: "动物",
        color: "颜色",
        drink: "饮品",
        school: "学习用品",
        food: "食物",
      };
      const category = pickRandom(categories);
      const correct = pickRandom(englishWordBank.filter((item) => item.category === category));
      const wrongOptions = shuffle(englishWordBank.filter((item) => item.category !== category))
        .slice(0, 3)
        .map((item) => item.en);
      return buildQuestion({
        subject: "english",
        prompt: `下面哪个单词属于“${categoryLabels[category]}”？`,
        answer: correct.en,
        options: shuffle([correct.en, ...wrongOptions]),
        difficulty: 2,
      });
    }

    const dialog = pickRandom(englishDialogueBank.slice(0, 2));
    return buildQuestion({
      subject: "english",
      prompt: `对话填空：${dialog.prompt}`,
      answer: dialog.answer,
      options: shuffle(dialog.options),
      difficulty: 3,
    });
  }

  const questionType = randomInt(1, 4);

  if (questionType === 1) {
    const pair = pickRandom(allWordChoices);
    const firstLetter = pair.en[0].toUpperCase();
    const wrongOptions = shuffle(allWordChoices.filter((item) => item.en !== pair.en))
      .slice(0, 3)
      .map((item) => item.en);
    return buildQuestion({
      subject: "english",
      prompt: `哪个单词以字母 “${firstLetter}” 开头，并且意思是“${pair.zh}”？`,
      answer: pair.en,
      options: shuffle([pair.en, ...wrongOptions]),
      difficulty: 3,
    });
  }

  if (questionType === 2) {
    const dialog = pickRandom(englishDialogueBank);
    return buildQuestion({
      subject: "english",
      prompt: `对话填空：${dialog.prompt}`,
      answer: dialog.answer,
      options: shuffle(dialog.options),
      difficulty: 4,
    });
  }

  if (questionType === 3) {
    const meaning = pickRandom(englishMeaningBank);
    return buildQuestion({
      subject: "english",
      prompt: meaning.prompt,
      answer: meaning.answer,
      options: shuffle(meaning.options),
      difficulty: 4,
    });
  }

  const sentence = pickRandom(englishSentenceBank);
  return buildQuestion({
    subject: "english",
    prompt: `选词填空：${sentence.prompt}`,
    answer: sentence.answer,
    options: shuffle(sentence.options),
    difficulty: 3,
  });
}

function generateChineseQuestion() {
  const difficultyByBucket = {
    antonym: 1,
    measure: 1,
    sentence: 2,
  };
  const bucketEntries = Object.entries(chineseBank);
  const [bucketName, group] = pickRandom(bucketEntries);
  const item = pickRandom(group);
  return buildQuestion({
    subject: "chinese",
    prompt: item.prompt,
    answer: item.answer,
    options: shuffle(item.options),
    difficulty: difficultyByBucket[bucketName] || 1,
  });
}

function buildQuestion({ subject, prompt, answer, options, difficulty = 1 }) {
  const uniqueOptions = [...new Set(options)].slice(0, 4);
  while (uniqueOptions.length < 4) {
    uniqueOptions.push(`${answer}${uniqueOptions.length}`);
  }

  return {
    subject,
    prompt,
    answer,
    options: shuffle(uniqueOptions),
    difficulty,
  };
}

function generateQuestion(subject) {
  if (subject === "english") {
    return generateEnglishQuestion();
  }
  if (subject === "chinese") {
    return generateChineseQuestion();
  }
  return generateMathQuestion();
}

function setFeedback(text, type = "normal") {
  dom.feedback.textContent = text;
  if (type === "good") {
    dom.feedback.style.color = "var(--mint-dark)";
    return;
  }
  if (type === "bad") {
    dom.feedback.style.color = "var(--berry-dark)";
    return;
  }
  dom.feedback.style.color = "var(--ink-soft)";
}

function nextQuestion() {
  if (nextQuestionTimer) {
    clearTimeout(nextQuestionTimer);
    nextQuestionTimer = null;
  }

  currentQuestion = generateQuestion(state.subject);
  dom.questionBadge.textContent = subjectLabels[state.subject];
  dom.rewardBadge.textContent = `${difficultyLabels[currentQuestion.difficulty]} · 答对 +${calculateQuestionReward(currentQuestion) + state.quizBonus} 金币`;
  dom.questionText.textContent = currentQuestion.prompt;
  dom.answers.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.dataset.option = String(option);
    button.addEventListener("click", () => answerQuestion(option, button));
    dom.answers.appendChild(button);
  });
}

function answerQuestion(option, clickedButton) {
  if (!currentQuestion) {
    return;
  }

  const buttons = [...dom.answers.querySelectorAll(".answer-btn")];
  buttons.forEach((button) => {
    button.disabled = true;
  });

  const correct = option === currentQuestion.answer;
  const correctButton = buttons.find((button) => button.dataset.option === String(currentQuestion.answer));

  if (correct) {
    clickedButton.classList.add("correct");
    const reward = calculateQuestionReward(currentQuestion) + state.quizBonus + Math.min(3, state.streak >= 2 ? 2 : 0);
    state.gold += reward;
    state.streak += 1;
    state.totalCorrect += 1;
    const message = `${pickRandom(encouragements.correct)} 获得 ${reward} 金币。`;
    setFeedback(message, "good");
    nextQuestionTimer = window.setTimeout(() => {
      nextQuestion();
      setFeedback("新题来了，继续挑战。");
    }, 700);
  } else {
    clickedButton.classList.add("wrong");
    if (correctButton) {
      correctButton.classList.add("correct");
    }
    state.streak = 0;
    const message = `${pickRandom(encouragements.wrong)} 正确答案是 ${currentQuestion.answer}。`;
    setFeedback(message, "bad");
  }

  currentQuestion = null;
  persistAndRender();
}

function renderTopStats() {
  dom.goldDisplay.textContent = state.gold;
  dom.streakDisplay.textContent = state.streak;
  dom.stageDisplay.textContent = state.stage;
  dom.correctDisplay.textContent = state.totalCorrect;
  dom.baseHpDisplay.textContent = `${Math.max(0, Math.round(state.base.hp))} / ${state.base.maxHp}`;
}

function renderTabs() {
  [...dom.subjectTabs.querySelectorAll(".subject-tab")].forEach((button) => {
    button.classList.toggle("active", button.dataset.subject === state.subject);
  });
}

function renderEnglishDifficulty() {
  const isEnglish = state.subject === "english";
  dom.englishDifficultyRow.hidden = !isEnglish;

  [...dom.englishDifficultyTabs.querySelectorAll(".difficulty-tab")].forEach((button) => {
    button.classList.toggle("active", button.dataset.level === state.englishLevel);
  });
}

function renderShop() {
  dom.shopGrid.innerHTML = "";

  shopItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "shop-card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="shop-card-footer">
        <span class="price-tag">${item.cost} 金币</span>
        <button class="buy-btn primary-btn">购买</button>
      </div>
    `;

    const button = card.querySelector("button");
    button.disabled = state.gold < item.cost;
    button.style.opacity = state.gold < item.cost ? "0.55" : "1";
    button.addEventListener("click", () => buyItem(item));
    dom.shopGrid.appendChild(card);
  });
}

function renderHeroStats() {
  dom.heroStats.innerHTML = `
    <strong>当前军团</strong><br>
    主角火柴人：生命 ${Math.round(state.hero.hp)} / ${state.hero.maxHp}，攻击 ${state.hero.attack}，防御 ${state.hero.defense}<br>
    伙伴数量：近战 ${state.allies.warrior}，远程 ${state.allies.archer}<br>
    营地血量：${Math.round(state.base.hp)} / ${state.base.maxHp}<br>
    答题额外金币：每题 +${state.quizBonus}
  `;
}

function buyItem(item) {
  if (state.gold < item.cost) {
    setFeedback("金币不够，先去答题吧。", "bad");
    return;
  }
  state.gold -= item.cost;
  item.apply(state);
  setFeedback(`已购买 ${item.name}。军团实力提升了。`, "good");
  persistAndRender();
}

function healBase() {
  if (state.gold < 8) {
    setFeedback("金币不足，补给需要 8 金币。", "bad");
    return;
  }
  if (state.base.hp >= state.base.maxHp && state.hero.hp >= state.hero.maxHp) {
    setFeedback("现在状态很好，不需要补给。");
    return;
  }
  state.gold -= 8;
  state.base.hp = Math.min(state.base.maxHp, state.base.hp + 22);
  state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 16);
  dom.battleMessage.textContent = "补给完成，准备迎战。";
  persistAndRender();
}

function createIdleBattleState() {
  return {
    running: false,
    units: [],
    projectiles: [],
    enemyQueue: [],
    stage: state.stage,
    spawnTimer: 0,
    battleTime: 0,
    rewardGranted: false,
  };
}

function createAlly(type, x) {
  if (type === "archer") {
    return {
      team: "ally",
      role: "archer",
      x,
      y: 214,
      hp: 24,
      maxHp: 24,
      attack: 6 + state.hero.buff,
      defense: 0,
      range: 150,
      speed: 14,
      cooldown: 0,
      cooldownMax: 1.05,
      color: "#2f8f68",
      facing: 1,
      attackSwing: 0,
      hitFlash: 0,
      stepCycle: Math.random() * Math.PI * 2,
    };
  }

  if (type === "hero") {
    return {
      team: "ally",
      role: "hero",
      x,
      y: 214,
      hp: state.hero.hp,
      maxHp: state.hero.maxHp,
      attack: state.hero.attack + state.hero.buff,
      defense: state.hero.defense,
      range: state.hero.range,
      speed: 16,
      cooldown: 0,
      cooldownMax: 0.8,
      color: "#1d2a57",
      facing: 1,
      attackSwing: 0,
      hitFlash: 0,
      stepCycle: Math.random() * Math.PI * 2,
    };
  }

  return {
    team: "ally",
    role: "warrior",
    x,
    y: 214,
    hp: 38,
    maxHp: 38,
    attack: 7 + state.hero.buff,
    defense: 1,
    range: 36,
    speed: 24,
    cooldown: 0,
    cooldownMax: 0.95,
    color: "#ff9e3d",
    facing: 1,
    attackSwing: 0,
    hitFlash: 0,
    stepCycle: Math.random() * Math.PI * 2,
  };
}

function createEnemy(index, stage) {
  const kind = index % 4 === 0 ? "tank" : index % 3 === 0 ? "runner" : "grunt";
  if (kind === "tank") {
    return {
      team: "enemy",
      role: "tank",
      x: 900,
      y: 214,
      hp: 42 + stage * 8,
      maxHp: 42 + stage * 8,
      attack: 7 + stage,
      defense: 1,
      range: 32,
      speed: 12,
      cooldown: 0,
      cooldownMax: 1.15,
      color: "#bb4255",
      facing: -1,
      attackSwing: 0,
      hitFlash: 0,
      stepCycle: Math.random() * Math.PI * 2,
    };
  }

  if (kind === "runner") {
    return {
      team: "enemy",
      role: "runner",
      x: 900,
      y: 214,
      hp: 18 + stage * 4,
      maxHp: 18 + stage * 4,
      attack: 4 + stage,
      defense: 0,
      range: 24,
      speed: 28,
      cooldown: 0,
      cooldownMax: 0.75,
      color: "#7a2c34",
      facing: -1,
      attackSwing: 0,
      hitFlash: 0,
      stepCycle: Math.random() * Math.PI * 2,
    };
  }

  return {
    team: "enemy",
    role: "grunt",
    x: 900,
    y: 214,
    hp: 26 + stage * 5,
    maxHp: 26 + stage * 5,
    attack: 5 + stage,
    defense: 0,
    range: 28,
    speed: 18,
    cooldown: 0,
    cooldownMax: 0.9,
    color: "#8d3743",
    facing: -1,
    attackSwing: 0,
    hitFlash: 0,
    stepCycle: Math.random() * Math.PI * 2,
  };
}

function startBattle() {
  if (battleState.running) {
    dom.battleMessage.textContent = "战斗已经开始了。";
    return;
  }

  battleState = createIdleBattleState();
  battleState.running = true;
  battleState.stage = state.stage;
  battleState.units.push(createAlly("hero", 120));

  for (let i = 0; i < state.allies.warrior; i += 1) {
    battleState.units.push(createAlly("warrior", 170 + i * 26));
  }
  for (let i = 0; i < state.allies.archer; i += 1) {
    battleState.units.push(createAlly("archer", 90 + i * 20));
  }

  const enemyCount = 4 + state.stage * 2;
  for (let i = 0; i < enemyCount; i += 1) {
    battleState.enemyQueue.push(createEnemy(i + 1, state.stage));
  }

  dom.waveDisplay.textContent = `第 ${state.stage} 关`;
  dom.battleMessage.textContent = "敌军正在逼近，守住营地。";
}

function distance(a, b) {
  return Math.abs(a.x - b.x);
}

function findTarget(unit, candidates) {
  const inRange = candidates
    .filter((target) => target.hp > 0 && distance(unit, target) <= unit.range)
    .sort((a, b) => distance(unit, a) - distance(unit, b));

  return inRange[0] || null;
}

function nearestTarget(unit, candidates) {
  return candidates
    .filter((target) => target.hp > 0)
    .sort((a, b) => distance(unit, a) - distance(unit, b))[0] || null;
}

function dealDamage(target, amount) {
  target.hp -= amount;
  target.hitFlash = 0.18;
}

function spawnArrow(attacker, target, damage) {
  battleState.projectiles.push({
    kind: "arrow",
    x: attacker.x + attacker.facing * 14,
    y: attacker.y - 28,
    startX: attacker.x + attacker.facing * 14,
    startY: attacker.y - 28,
    targetX: target.x,
    targetY: target.y - 30,
    progress: 0,
    speed: 2.9,
    arcHeight: 22 + Math.min(44, distance(attacker, target) * 0.12),
    damage,
    target,
    team: attacker.team,
  });
}

function updateBattle(delta) {
  if (!battleState.running) {
    return;
  }

  battleState.battleTime += delta;
  battleState.spawnTimer += delta;

  if (battleState.enemyQueue.length > 0 && battleState.spawnTimer >= 1.1) {
    battleState.spawnTimer = 0;
    battleState.units.push(battleState.enemyQueue.shift());
  }

  const allies = battleState.units.filter((unit) => unit.team === "ally" && unit.hp > 0);
  const enemies = battleState.units.filter((unit) => unit.team === "enemy" && unit.hp > 0);

  battleState.units.forEach((unit) => {
    if (unit.hp <= 0) {
      return;
    }

    unit.cooldown = Math.max(0, unit.cooldown - delta);
    unit.attackSwing = Math.max(0, unit.attackSwing - delta * 2.5);
    unit.hitFlash = Math.max(0, unit.hitFlash - delta * 2.8);
    const targets = unit.team === "ally" ? enemies : allies;
    const targetInRange = findTarget(unit, targets);

    if (targetInRange) {
      unit.facing = unit.team === "ally" ? 1 : -1;
      if (unit.cooldown === 0) {
        const damage = Math.max(1, unit.attack - targetInRange.defense);
        unit.attackSwing = 1;
        if (unit.role === "archer") {
          spawnArrow(unit, targetInRange, damage);
        } else {
          dealDamage(targetInRange, damage);
        }
        unit.cooldown = unit.cooldownMax;
      }
      return;
    }

    const nearest = nearestTarget(unit, targets);
    if (nearest) {
      const direction = unit.team === "ally" ? 1 : -1;
      unit.facing = direction;
      if (distance(unit, nearest) > unit.range * 0.9) {
        unit.x += direction * unit.speed * delta;
        unit.stepCycle += delta * (unit.speed * 0.18);
      }
      return;
    }

    if (unit.team === "enemy") {
      unit.facing = -1;
      unit.x -= unit.speed * delta;
      unit.stepCycle += delta * (unit.speed * 0.18);
      if (unit.x <= 70) {
        state.base.hp = Math.max(0, state.base.hp - (3 + state.stage));
        unit.hp = 0;
      }
    }
  });

  battleState.projectiles = battleState.projectiles.filter((projectile) => {
    projectile.progress += delta * projectile.speed;
    if (projectile.progress >= 1) {
      if (projectile.target && projectile.target.hp > 0) {
        dealDamage(projectile.target, projectile.damage);
      }
      return false;
    }
    return true;
  });

  battleState.units = battleState.units.filter((unit) => unit.hp > 0 && unit.x > 20 && unit.x < 940);

  const heroUnit = battleState.units.find((unit) => unit.role === "hero" && unit.team === "ally");
  state.hero.hp = heroUnit ? Math.max(0, heroUnit.hp) : 0;

  if (state.base.hp <= 0 || !heroUnit) {
    finishBattle(false);
    return;
  }

  const aliveEnemies = battleState.units.filter((unit) => unit.team === "enemy");
  if (battleState.enemyQueue.length === 0 && aliveEnemies.length === 0) {
    finishBattle(true);
  }
}

function finishBattle(win) {
  battleState.running = false;

  if (win) {
    const reward = 10 + state.stage * 3;
    state.gold += reward;
    state.stage += 1;
    state.base.hp = Math.min(state.base.maxHp, state.base.hp + 10);
    dom.battleMessage.textContent = `胜利。获得 ${reward} 金币，进入第 ${state.stage} 关。`;
  } else {
    state.base.hp = Math.max(40, Math.round(state.base.maxHp * 0.45));
    state.hero.hp = Math.max(30, Math.round(state.hero.maxHp * 0.5));
    dom.battleMessage.textContent = "这次没有守住，先答题升级再试。";
  }

  dom.waveDisplay.textContent = win ? `下一关：${state.stage}` : `停在第 ${state.stage} 关`;
  persistAndRender();
}

function drawBackground() {
  ctx.clearRect(0, 0, dom.canvas.width, dom.canvas.height);

  ctx.fillStyle = "#9be0ff";
  ctx.fillRect(0, 0, dom.canvas.width, 200);
  ctx.fillStyle = "#6ec35f";
  ctx.fillRect(0, 200, dom.canvas.width, 120);

  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.beginPath();
  ctx.arc(130, 52, 26, 0, Math.PI * 2);
  ctx.arc(160, 48, 32, 0, Math.PI * 2);
  ctx.arc(198, 56, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f4d35e";
  ctx.beginPath();
  ctx.arc(836, 58, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8d5f38";
  ctx.fillRect(18, 142, 70, 84);
  ctx.fillStyle = "#c27b46";
  ctx.beginPath();
  ctx.moveTo(8, 142);
  ctx.lineTo(54, 102);
  ctx.lineTo(98, 142);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#6a4123";
  ctx.fillRect(860, 150, 52, 76);
  ctx.fillStyle = "#9c5330";
  ctx.fillRect(848, 132, 76, 18);
}

function drawHealthBar(x, y, width, ratio, color) {
  ctx.fillStyle = "rgba(29,42,87,0.18)";
  ctx.fillRect(x, y, width, 6);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width * Math.max(0, ratio), 6);
}

function drawArrow(projectile) {
  const t = projectile.progress;
  const x = projectile.startX + (projectile.targetX - projectile.startX) * t;
  const yLinear = projectile.startY + (projectile.targetY - projectile.startY) * t;
  const arc = Math.sin(t * Math.PI) * projectile.arcHeight;
  const y = yLinear - arc;
  const dx = projectile.targetX - projectile.startX;
  const dy = projectile.targetY - projectile.startY - Math.PI * projectile.arcHeight * Math.cos(t * Math.PI);
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = "#6b4423";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, 0);
  ctx.lineTo(8, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(3, -4);
  ctx.moveTo(8, 0);
  ctx.lineTo(3, 4);
  ctx.stroke();

  ctx.strokeStyle = "#cfd8dc";
  ctx.beginPath();
  ctx.moveTo(-8, 0);
  ctx.lineTo(-12, -4);
  ctx.moveTo(-8, 0);
  ctx.lineTo(-12, 4);
  ctx.stroke();
  ctx.restore();
}

function drawStick(unit) {
  const headY = unit.y - 42;
  const facing = unit.facing || (unit.team === "ally" ? 1 : -1);
  const moveSwing = Math.sin(unit.stepCycle || 0) * 8;
  const attackSwing = Math.sin(unit.attackSwing * Math.PI) * 18;
  const armSwing = moveSwing * 0.7;
  const legSwing = moveSwing;
  const bodyColor = unit.hitFlash > 0 ? "#ffffff" : unit.color;
  const isArcher = unit.role === "archer";

  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.arc(unit.x, headY, 10, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(unit.x, headY + 12);
  ctx.lineTo(unit.x, unit.y - 8);

  const rearArmX = isArcher
    ? unit.x - facing * (8 - attackSwing * 0.12)
    : unit.x - facing * (10 + armSwing * 0.45);
  const rearArmY = isArcher
    ? unit.y - 24 - attackSwing * 0.15
    : unit.y - 24 + armSwing * 0.25;
  const frontArmX = isArcher
    ? unit.x + facing * (16 + attackSwing * 0.2)
    : unit.x + facing * (12 + attackSwing * 0.45);
  const frontArmY = isArcher
    ? unit.y - 24 - attackSwing * 0.28
    : unit.y - 24 - attackSwing * 0.35;
  const rearLegX = unit.x - facing * (8 + legSwing * 0.5);
  const frontLegX = unit.x + facing * (8 + legSwing * 0.5);

  ctx.moveTo(unit.x, headY + 24);
  ctx.lineTo(rearArmX, rearArmY);
  ctx.moveTo(unit.x, headY + 24);
  ctx.lineTo(frontArmX, frontArmY);
  ctx.moveTo(unit.x, unit.y - 8);
  ctx.lineTo(rearLegX, unit.y + 20);
  ctx.moveTo(unit.x, unit.y - 8);
  ctx.lineTo(frontLegX, unit.y + 20);
  ctx.stroke();

  if (isArcher) {
    const bowX = unit.x + facing * 16;
    const bowY = unit.y - 24;
    const pull = Math.sin(unit.attackSwing * Math.PI) * 8;
    ctx.strokeStyle = "#7b4f1d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(bowX, bowY, 8, facing > 0 ? -1 : 2.14, facing > 0 ? 1 : 4.14);
    ctx.stroke();

    ctx.strokeStyle = "#f5f5f5";
    ctx.beginPath();
    ctx.moveTo(bowX, bowY - 8);
    ctx.lineTo(bowX - facing * pull, bowY);
    ctx.lineTo(bowX, bowY + 8);
    ctx.stroke();
  }

  if (unit.role === "hero") {
    ctx.strokeStyle = "#ff9e3d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(unit.x + facing * 13, unit.y - 26);
    ctx.lineTo(unit.x + facing * (26 + attackSwing * 0.2), unit.y - 38 - attackSwing * 0.15);
    ctx.stroke();
  }

  drawHealthBar(unit.x - 16, unit.y - 62, 32, unit.hp / unit.maxHp, unit.team === "ally" ? "#2f8f68" : "#bb4255");
}

function drawBattle() {
  drawBackground();

  ctx.fillStyle = "#2f8f68";
  drawHealthBar(22, 16, 180, state.base.hp / state.base.maxHp, "#2f8f68");
  ctx.fillStyle = "#1d2a57";
  ctx.font = 'bold 16px "PingFang SC", sans-serif';
  ctx.fillText(`营地 ${Math.max(0, Math.round(state.base.hp))}/${state.base.maxHp}`, 22, 42);

  battleState.projectiles.forEach(drawArrow);
  battleState.units.forEach(drawStick);

  if (!battleState.running) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    ctx.fillRect(270, 88, 420, 118);
    ctx.fillStyle = "#1d2a57";
    ctx.font = 'bold 28px "Chalkboard SE", "PingFang SC", sans-serif';
    ctx.fillText("答题升级后，点击“开始战斗”", 304, 138);
    ctx.font = '20px "PingFang SC", sans-serif';
    ctx.fillText("守住左边营地，击退右边敌军。", 334, 176);
  }
}

function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
}

function persistAndRender() {
  saveState();
  renderTopStats();
  renderTabs();
  renderEnglishDifficulty();
  renderShop();
  renderHeroStats();
}

function bindEvents() {
  dom.nextQuestionBtn.addEventListener("click", () => {
    nextQuestion();
    setFeedback("新题来了，认真想一想。");
  });

  dom.resetProgressBtn.addEventListener("click", resetProgress);
  dom.startBattleBtn.addEventListener("click", startBattle);
  dom.healBtn.addEventListener("click", healBase);

  dom.subjectTabs.addEventListener("click", (event) => {
    const button = event.target.closest(".subject-tab");
    if (!button) {
      return;
    }
    state.subject = button.dataset.subject;
    renderTabs();
    nextQuestion();
    setFeedback(`已切换到${subjectLabels[state.subject]}。`);
    saveState();
  });

  dom.englishDifficultyTabs.addEventListener("click", (event) => {
    const button = event.target.closest(".difficulty-tab");
    if (!button) {
      return;
    }
    state.englishLevel = button.dataset.level;
    renderEnglishDifficulty();
    nextQuestion();
    setFeedback(`英语难度已切换到${button.textContent}。`);
    saveState();
  });
}

function gameLoop(now) {
  const delta = Math.min(0.033, (now - lastTick) / 1000);
  lastTick = now;
  updateBattle(delta);
  renderTopStats();
  drawBattle();
  requestAnimationFrame(gameLoop);
}

bindEvents();
persistAndRender();
nextQuestion();
drawBattle();
requestAnimationFrame(gameLoop);
