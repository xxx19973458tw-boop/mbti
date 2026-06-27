const questions = [
  {
    tag: "日常社交",
    text: "家裡來了不熟的人，牠通常會怎麼反應？",
    hint: "選最常出現的狀態，不用選最理想的樣子。",
    answers: [
      { text: "主動靠近、聞聞看看，像是在確認新朋友", scores: { E: 2, N: 0.5 } },
      { text: "保持距離觀察，等安全了才慢慢出現", scores: { I: 2, S: 0.5 } },
      { text: "熱情營業，想要互動、摸摸或一起玩", scores: { E: 2, F: 1 } },
      { text: "設好邊界，不喜歡被突然靠近或碰觸", scores: { I: 1, T: 1.5, J: 0.5 } },
      { text: "幾乎不理會，客人來不來對牠影響不大", scores: { I: 0.8, T: 0.6, P: 0.4 } },
    ],
  },
  {
    tag: "探索方式",
    text: "遇到新的玩具、紙箱、路線或氣味時，牠更像哪一種？",
    hint: "這題看牠面對新鮮事物時是衝、等、拆解，還是無感。",
    answers: [
      { text: "馬上試，越新越有興趣", scores: { N: 2, P: 1 } },
      { text: "按熟悉步驟聞、看、繞一圈，再決定", scores: { S: 2, J: 1 } },
      { text: "先看你的反應，你興奮牠才比較願意加入", scores: { F: 1.5, E: 0.7, S: 0.3 } },
      { text: "像在研究規則，找到最有效的玩法或佔有方式", scores: { T: 2, N: 1 } },
      { text: "不太感興趣，除非牠剛好有心情", scores: { I: 0.7, P: 0.8, S: 0.5 } },
    ],
  },
  {
    tag: "陪伴需求",
    text: "你忙一整天沒怎麼陪牠，牠最常出現什麼狀態？",
    hint: "如果牠沒有明顯反應，也有對應選項。",
    answers: [
      { text: "自己安排節目，之後再淡定來找你", scores: { I: 1.5, P: 1.5 } },
      { text: "明顯表達不滿，需要補償式陪伴", scores: { E: 1, F: 2 } },
      { text: "作息照舊，只要吃喝和環境穩定就好", scores: { S: 2, J: 1 } },
      { text: "安靜靠近或守在附近，好像在讀你的狀態", scores: { F: 2, I: 1 } },
      { text: "沒什麼差別，甚至完全不理你", scores: { I: 1.5, T: 0.8, P: 0.4 } },
    ],
  },
  {
    tag: "表達需求",
    text: "牠想要某樣東西時，通常怎麼讓你知道？",
    hint: "例如食物、出門、開門、玩具或抱抱。",
    answers: [
      { text: "用聲音、眼神或動作精準提醒你", scores: { J: 1.5, T: 1 } },
      { text: "撒嬌、貼近、賣萌，讓你心軟", scores: { F: 2, E: 1 } },
      { text: "自己找替代方案，不等你批准", scores: { P: 2, T: 1 } },
      { text: "重複固定流程，直到你照規矩來", scores: { S: 1, J: 2 } },
      { text: "很少主動表達，常常要你自己猜", scores: { I: 1.4, P: 0.7, F: 0.3 } },
    ],
  },
  {
    tag: "規則感",
    text: "家裡出現新規矩時，比如不能上桌、不能進某個房間，牠會？",
    hint: "這題不判斷乖不乖，只看牠怎麼看待邊界。",
    answers: [
      { text: "很快記住邊界，規則清楚就配合", scores: { J: 2, S: 1 } },
      { text: "看情況執行，有機會還是會試探", scores: { P: 2, N: 0.8 } },
      { text: "判斷你的態度強度，再決定要不要堅持", scores: { T: 2, I: 0.5 } },
      { text: "因為在意你的反應，所以努力配合", scores: { F: 2, E: 0.6, J: 0.4 } },
      { text: "不太理解也不太在意，常常像沒聽見", scores: { P: 1.5, I: 0.7, T: 0.5 } },
    ],
  },
  {
    tag: "開心表現",
    text: "牠開心或放鬆時，最明顯的樣子是？",
    hint: "如果牠本來就很淡，也可以選低表達選項。",
    answers: [
      { text: "直接貼貼、呼嚕、搖尾或主動互動", scores: { E: 2, F: 1 } },
      { text: "待在附近安靜陪伴，存在感剛剛好", scores: { I: 2, F: 0.8 } },
      { text: "把快樂轉成行動，到處跑、玩、探索", scores: { P: 1.5, N: 1, E: 0.5 } },
      { text: "更願意配合固定互動或訓練", scores: { J: 1.2, S: 1.5 } },
      { text: "表情和動作都不明顯，但身體是放鬆的", scores: { I: 1.2, S: 0.8, T: 0.4 } },
    ],
  },
  {
    tag: "學習模式",
    text: "牠學會新習慣或新指令，主要靠什麼？",
    hint: "貓狗學習方式不同，但這題看的是動機來源。",
    answers: [
      { text: "清楚獎勵和穩定重複", scores: { S: 2, J: 1 } },
      { text: "理解你的意圖和情緒回饋", scores: { F: 2, N: 0.6 } },
      { text: "發現行為和結果之間的邏輯", scores: { T: 2, S: 0.8 } },
      { text: "用遊戲感或新鮮感激發興趣", scores: { P: 1.5, N: 1, E: 0.5 } },
      { text: "學習動力很低，除非獎勵非常明確", scores: { I: 0.7, S: 0.7, T: 0.7, P: 0.4 } },
    ],
  },
  {
    tag: "環境變化",
    text: "搬家、旅行、寄宿或換環境時，牠更接近哪一種？",
    hint: "選變化剛發生時的第一反應。",
    answers: [
      { text: "需要熟悉氣味和固定物品來安定", scores: { S: 2, I: 1 } },
      { text: "把變化當冒險，很快開始探索", scores: { N: 2, P: 1 } },
      { text: "只要你在，適應速度就明顯變快", scores: { F: 2, E: 0.8 } },
      { text: "會先建立新路線和安全秩序", scores: { J: 1.6, T: 1, S: 0.4 } },
      { text: "反應很淡，換地方也像照常過日子", scores: { S: 0.8, T: 0.8, I: 0.6 } },
    ],
  },
  {
    tag: "玩耍節奏",
    text: "牠最喜歡的互動節奏是？",
    hint: "不是問你希望牠怎樣玩，而是牠真正會持續投入的方式。",
    answers: [
      { text: "高能量、多人參與、越熱鬧越好", scores: { E: 2, P: 1 } },
      { text: "一對一、安靜但很專注", scores: { I: 2, J: 0.8 } },
      { text: "變化多的玩法，不喜歡重複太久", scores: { N: 2, P: 1 } },
      { text: "熟悉項目做到很熟，穩定拿成就感", scores: { S: 2, J: 1 } },
      { text: "不太愛玩，或常常只玩幾秒就走", scores: { I: 1, P: 0.8, T: 0.4 } },
    ],
  },
  {
    tag: "衝突處理",
    text: "被打擾、不舒服或不想配合時，牠通常會？",
    hint: "這題看邊界表達，不等於脾氣好壞。",
    answers: [
      { text: "明確拒絕，邊界感很強", scores: { T: 2, J: 0.8 } },
      { text: "先忍一下，之後用情緒表達", scores: { F: 2, I: 0.8 } },
      { text: "直接離開現場，快速結束場面", scores: { P: 1.5, I: 1 } },
      { text: "找你介入，想恢復關係平衡", scores: { E: 1, F: 2 } },
      { text: "沒什麼反應，像是不值得處理", scores: { I: 0.8, T: 0.9, P: 0.5 } },
    ],
  },
  {
    tag: "生活秩序",
    text: "牠對每天固定的吃飯、散步、睡覺或陪伴時間怎麼看？",
    hint: "如果牠時間感很弱，也可以選彈性或無感。",
    answers: [
      { text: "非常敏感，時間到了會提醒全家", scores: { J: 2, S: 1 } },
      { text: "可以彈性調整，只要整體體驗不錯", scores: { P: 2, F: 0.8 } },
      { text: "會根據環境線索提前預判", scores: { N: 0.8, T: 0.8, J: 0.4 } },
      { text: "更在意你有沒有參與，而不是時間準不準", scores: { E: 0.8, F: 2 } },
      { text: "不太在意時間，常常睡醒再說", scores: { P: 1.5, I: 0.6, S: 0.4 } },
    ],
  },
  {
    tag: "安全感來源",
    text: "牠最容易因為哪件事穩定下來？",
    hint: "選最有效的安定按鈕。",
    answers: [
      { text: "熟悉的氣味、窩、路線或固定物品", scores: { S: 2, I: 0.8 } },
      { text: "你明確在場，聲音和動作都穩定", scores: { F: 2, E: 0.6 } },
      { text: "知道接下來會發生什麼，有固定流程", scores: { J: 2, S: 0.8 } },
      { text: "可以自己選擇靠近、離開或探索", scores: { P: 1.5, T: 0.8, N: 0.5 } },
      { text: "沒有特別按鈕，牠大多自己調節", scores: { I: 1, T: 0.8, P: 0.4 } },
    ],
  },
  {
    tag: "注意力",
    text: "牠在家裡最常把注意力放在哪裡？",
    hint: "這題能幫助區分牠是關係導向、環境導向還是自我節奏導向。",
    answers: [
      { text: "人在哪裡、人在做什麼", scores: { E: 1.5, F: 1.3 } },
      { text: "聲音、氣味、門口、窗外等環境線索", scores: { S: 1.5, N: 0.7 } },
      { text: "新變化、新物件、新機會", scores: { N: 2, P: 0.8 } },
      { text: "自己的路線、地盤和固定安排", scores: { I: 1, J: 1.4, S: 0.8 } },
      { text: "看不出來，注意力常常飄忽或很隨機", scores: { P: 1.2, N: 0.5, I: 0.4 } },
    ],
  },
  {
    tag: "親密方式",
    text: "牠表達喜歡你的方式更像？",
    hint: "很多寵物不是熱烈型，但也有自己的親密表達。",
    answers: [
      { text: "主動貼近、跟隨、邀請互動", scores: { E: 2, F: 1.2 } },
      { text: "安靜待在附近，不一定要碰到你", scores: { I: 1.7, F: 0.8 } },
      { text: "把玩具、獵物、發現或成果帶給你", scores: { E: 0.8, S: 0.8, T: 0.6 } },
      { text: "在固定時間用固定方式出現", scores: { J: 1.5, S: 1 } },
      { text: "很少表達親密，喜歡保持自己的距離", scores: { I: 1.8, T: 0.8 } },
    ],
  },
  {
    tag: "核心氣質",
    text: "如果用一句話形容牠，你最想選哪一個？",
    hint: "最後一題請選擇整體印象，不必糾結單次行為。",
    answers: [
      { text: "聰明、有主見，像家裡的策略顧問", scores: { I: 0.8, N: 0.8, T: 2, J: 0.8 } },
      { text: "溫柔、敏感，很會讀空氣", scores: { I: 0.7, N: 0.7, F: 2, P: 0.6 } },
      { text: "可靠、守規矩，安全感很強", scores: { S: 2, F: 0.7, J: 1.6 } },
      { text: "活潑、即興，快樂發生器", scores: { E: 2, S: 0.6, P: 1.6 } },
      { text: "獨立、低反應，有自己的節奏", scores: { I: 1.7, T: 1, P: 0.7 } },
    ],
  },
];

const resultProfiles = {
  INTJ: {
    name: "冷靜策士",
    description: "牠有自己的判斷系統，不太被場面帶著走。喜歡可預期的空間，也會用很聰明的方式達成目標。",
    match: "適合和尊重邊界、作息穩定、情緒不過度拉扯的類型相處，例如 ISTJ、INFJ、ISFJ。太吵太黏的夥伴需要慢慢磨合。",
  },
  INTP: {
    name: "好奇研究員",
    description: "牠像小型科學家，喜歡觀察、測試、推翻結論。給牠一點自由，牠會把日常玩出新邏輯。",
    match: "適合和有耐心、願意給牠探索空間的類型相處，例如 ENTP、INFP、ISTP。規矩太硬或一直催促的對象會讓牠降溫。",
  },
  ENTJ: {
    name: "家中總指揮",
    description: "目標明確、存在感強，很擅長讓人類配合牠的節奏。適合清楚規則和有挑戰的訓練。",
    match: "適合和穩定、懂得設界線又能配合任務節奏的類型相處，例如 ESTJ、INTJ、ISFJ。遇到同樣很強勢的對象要注意資源分配。",
  },
  ENTP: {
    name: "靈感玩家",
    description: "牠反應快、點子多，喜歡新玩具和突發活動。無聊時會自己製造劇情。",
    match: "適合和愛玩、彈性高、能接住牠突發奇想的類型相處，例如 ENFP、ESTP、INTP。過度保守的夥伴可能會被牠煩到。",
  },
  INFJ: {
    name: "安靜守護者",
    description: "牠敏銳又克制，會默默觀察你的情緒。牠需要被理解，而不是被過度打擾。",
    match: "適合和溫柔、穩定、懂得慢慢靠近的類型相處，例如 INFP、ISFJ、INTJ。高能量社交型要學會放慢節奏。",
  },
  INFP: {
    name: "柔軟夢想家",
    description: "牠情緒細膩，有自己的小宇宙。溫柔陪伴比高壓訓練更能打開牠。",
    match: "適合和情緒友善、互動柔軟、不急著控制牠的類型相處，例如 INFJ、ENFJ、ISFP。太強勢的對象容易讓牠退回自己的世界。",
  },
  ENFJ: {
    name: "暖場陪伴王",
    description: "牠很會經營關係，喜歡參與家庭互動。被肯定時，會表現得更穩定也更貼心。",
    match: "適合和願意回應、喜歡陪伴、情緒穩定的類型相處，例如 INFP、ISFJ、ESFJ。太冷淡的夥伴會讓牠一直想確認關係。",
  },
  ENFP: {
    name: "快樂冒險家",
    description: "牠熱情、好奇、愛變化，最怕日子太無聊。規律裡加一點新鮮感會很適合牠。",
    match: "適合和愛玩、有彈性、願意一起探索的類型相處，例如 ENTP、ESFP、ISFP。作息型夥伴可以互補，但要安排足夠放電。",
  },
  ISTJ: {
    name: "秩序管理員",
    description: "牠重視固定作息和熟悉路線。只要規則穩定，牠就會展現很高的可靠度。",
    match: "適合和節奏穩、規矩清楚、不常突然改變的類型相處，例如 ISFJ、INTJ、ESTJ。太即興的夥伴需要循序漸進介紹。",
  },
  ISFJ: {
    name: "貼心管家",
    description: "牠溫和、忠誠，也很在意家庭氛圍。適合穩定陪伴和清楚溫柔的照顧。",
    match: "適合和溫和、守秩序、懂得回應善意的類型相處，例如 ESFJ、INFJ、ISTJ。高衝突或太粗魯的對象會讓牠緊張。",
  },
  ESTJ: {
    name: "執行隊長",
    description: "牠行動力強，喜歡明確指令和可見成果。訓練、散步、任務型互動會讓牠很滿足。",
    match: "適合和有規律、能一起完成任務、邊界明確的類型相處，例如 ISTJ、ENTJ、ESFJ。太散漫的夥伴可能會被牠推著走。",
  },
  ESFJ: {
    name: "社交甜心",
    description: "牠重視回應和連結，擅長把家裡氣氛變熱。孤單時會需要更多陪伴確認。",
    match: "適合和願意互動、情緒穩、喜歡家庭感的類型相處，例如 ISFJ、ENFJ、ESFP。低反應型也能相處，但要給牠足夠回饋。",
  },
  ISTP: {
    name: "獨立高手",
    description: "牠冷靜、靈活，喜歡自己掌控節奏。給牠安全空間，牠會在需要時主動靠近。",
    match: "適合和不黏、不逼迫、能尊重牠行動自由的類型相處，例如 INTP、ISFP、ESTP。太愛追問式互動的夥伴會讓牠閃遠。",
  },
  ISFP: {
    name: "感官藝術家",
    description: "牠溫柔隨性，喜歡舒服的觸感、氣味和環境。照顧牠要講究感受，而不只是規則。",
    match: "適合和溫柔、隨和、重視舒適感的類型相處，例如 INFP、ESFP、ISTP。太吵或太壓迫的環境會影響牠的安全感。",
  },
  ESTP: {
    name: "現場行動派",
    description: "牠愛玩、膽大、反應快，很適合高互動活動。需要足夠消耗，才不會把能量用錯地方。",
    match: "適合和精力相近、能一起玩、反應快的類型相處，例如 ENTP、ESFP、ISTP。安靜型夥伴需要保留休息距離。",
  },
  ESFP: {
    name: "派對明星",
    description: "牠外放、親人、享受當下。稱讚、遊戲和陪伴是牠每天的快樂燃料。",
    match: "適合和愛互動、願意稱讚牠、能一起享受當下的類型相處，例如 ENFP、ESFJ、ISFP。太冷淡的對象會讓牠加倍刷存在感。",
  },
};

const careTips = {
  I: "保留可退回的安全角落，別把社交安排得太滿。",
  E: "增加互動頻率，讓牠有穩定釋放精力和表達的機會。",
  S: "維持熟悉作息，用具體線索幫助牠建立安全感。",
  N: "定期更換玩法或路線，給牠一點探索和解謎空間。",
  T: "規則要清楚一致，讓牠理解行為和結果的關係。",
  F: "多用正向回應，情緒穩定比高壓糾正更有效。",
  J: "固定流程會讓牠安心，訓練目標可以拆成小步驟。",
  P: "保留彈性和選擇感，用遊戲方式引導更容易合作。",
};

const tiePreference = {
  IE: "I",
  SN: "S",
  TF: "F",
  JP: "P",
};

const state = {
  index: 0,
  answers: [],
};

const questionCount = document.querySelector("#question-count");
const progressLabel = document.querySelector("#progress-label");
const progressFill = document.querySelector("#progress-fill");
const questionTag = document.querySelector("#question-tag");
const questionText = document.querySelector("#question-text");
const questionHint = document.querySelector("#question-hint");
const answerList = document.querySelector("#answer-list");
const prevButton = document.querySelector("#prev-button");
const restartButton = document.querySelector("#restart-button");
const resultPanel = document.querySelector("#result-panel");
const resultTitle = document.querySelector("#result-title");
const resultSubtitle = document.querySelector("#result-subtitle");
const resultDescription = document.querySelector("#result-description");
const matchDescription = document.querySelector("#match-description");
const careList = document.querySelector("#care-list");
const traitBars = document.querySelector("#trait-bars");
const againButton = document.querySelector("#again-button");

function renderQuestion() {
  const question = questions[state.index];
  const total = questions.length;
  questionCount.textContent = `第 ${state.index + 1} 題`;
  progressLabel.textContent = `${state.index + 1} / ${total}`;
  progressFill.style.width = `${((state.index + 1) / total) * 100}%`;
  questionTag.textContent = question.tag;
  questionText.textContent = question.text;
  questionHint.textContent = question.hint;
  prevButton.disabled = state.index === 0;
  answerList.innerHTML = "";

  question.answers.forEach((answer, answerIndex) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<span class="answer-mark">${String.fromCharCode(65 + answerIndex)}</span><span class="answer-text">${answer.text}</span>`;
    button.addEventListener("click", () => selectAnswer(answerIndex));
    answerList.append(button);
  });
}

function selectAnswer(answerIndex) {
  state.answers[state.index] = answerIndex;

  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
    return;
  }

  renderResult();
}

function getScores() {
  const scores = { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  state.answers.forEach((answerIndex, questionIndex) => {
    const answer = questions[questionIndex].answers[answerIndex];
    Object.entries(answer.scores).forEach(([trait, value]) => {
      scores[trait] += value;
    });
  });
  return scores;
}

function pickTrait(scores, left, right, tieKey) {
  if (scores[right] > scores[left]) {
    return right;
  }
  if (scores[left] > scores[right]) {
    return left;
  }
  return tiePreference[tieKey];
}

function winningType(scores) {
  return [
    pickTrait(scores, "I", "E", "IE"),
    pickTrait(scores, "S", "N", "SN"),
    pickTrait(scores, "T", "F", "TF"),
    pickTrait(scores, "J", "P", "JP"),
  ].join("");
}

function renderResult() {
  const scores = getScores();
  const type = winningType(scores);
  const profile = resultProfiles[type];

  document.querySelector(".quiz-panel").classList.add("hidden");
  resultPanel.classList.remove("hidden");
  resultTitle.textContent = `${type}｜${profile.name}`;
  resultSubtitle.textContent = `牠的主導傾向是 ${type}。結果不是診斷，而是把日常觀察整理成更好照顧牠的線索。`;
  resultDescription.textContent = profile.description;
  matchDescription.textContent = profile.match;

  careList.innerHTML = "";
  type.split("").forEach((trait) => {
    const item = document.createElement("li");
    item.textContent = careTips[trait];
    careList.append(item);
  });

  renderTraitBars(scores);
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTraitBars(scores) {
  const pairs = [
    ["I", "E", "獨處", "外向"],
    ["S", "N", "實感", "直覺"],
    ["T", "F", "理性", "情感"],
    ["J", "P", "規律", "彈性"],
  ];

  traitBars.innerHTML = "";
  pairs.forEach(([left, right, leftLabel, rightLabel]) => {
    const total = scores[left] + scores[right] || 1;
    const percent = Math.round((scores[right] / total) * 100);
    const row = document.createElement("div");
    row.className = "trait-row";
    row.innerHTML = `
      <div class="trait-label">
        <span>${leftLabel} ${scores[left].toFixed(1)}</span>
        <span>${rightLabel} ${scores[right].toFixed(1)}</span>
      </div>
      <div class="trait-track"><div class="trait-fill" style="width: ${percent}%"></div></div>
    `;
    traitBars.append(row);
  });
}

function resetQuiz() {
  state.index = 0;
  state.answers = [];
  document.querySelector(".quiz-panel").classList.remove("hidden");
  resultPanel.classList.add("hidden");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

prevButton.addEventListener("click", () => {
  if (state.index === 0) {
    return;
  }
  state.index -= 1;
  renderQuestion();
});

restartButton.addEventListener("click", resetQuiz);
againButton.addEventListener("click", resetQuiz);

renderQuestion();
