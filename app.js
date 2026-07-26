const units = [
  ["第一单元", "触摸自然", "草原|丁香结|古诗词三首|花之歌"],
  [
    "第二单元",
    "革命岁月",
    "七律·长征|狼牙山五壮士|开国大典|灯光",
  ],
  ["第三单元", "有目的地阅读", "竹节人|宇宙生命之谜|故宫博物院"],
  ["第四单元", "小说里的温暖", "桥|穷人|在柏林"],
  ["第五单元", "围绕中心意思写", "夏天里的成长|盼"],
  ["第六单元", "珍爱家园", "古诗三首|只有一个地球|青山不老|三黑和土地"],
  ["第七单元", "艺术之美", "文言文二则|月光曲|京剧趣谈|好的故事"],
  ["第八单元", "走近鲁迅", "少年闰土|我的伯父鲁迅先生|有的人——纪念鲁迅有感"],
];
const details = {
  草原: [
    "写景抒情散文",
    "跟随作者的目光，感受草原景色与蒙汉情谊的美好。",
    "明朗、勾勒、柔美、洒脱",
    "作者是按什么顺序写草原的？景物描写表达了怎样的感情？",
  ],
  丁香结: [
    "借物抒怀散文",
    "从丁香花的形态、香气写起，思考人生中“结”的意味。",
    "幽雅、朦胧、笨拙、参差",
    "“丁香结”在文中有什么象征意味？",
  ],
  古诗词三首: [
    "古诗词诵读",
    "借助注释和画面，读懂诗句，感受诗人的所见所感。",
    "移舟、愁新、翻墨、鸣蝉",
    "读古诗词时，哪些词能帮助你想象画面？",
  ],
  花之歌: [
    "散文诗",
    "把自己想象成花，用第一人称体会花与自然、人生的关系。",
    "苍穹、冠冕、旖旎、馥郁",
    "作者为什么把花写成“我”？",
  ],
  "七律·长征": [
    "七言律诗",
    "梳理红军长征路上的困难，感受革命乐观主义精神。",
    "逶迤、磅礴、云崖、开颜",
    "诗中怎样表现“难”与“不怕难”？",
  ],
  狼牙山五壮士: [
    "革命故事",
    "抓住人物的语言、动作和选择，理解英雄气概。",
    "崎岖、屹立、眺望、壮烈",
    "五壮士为什么选择走向悬崖？",
  ],
  开国大典: [
    "场面描写",
    "按时间顺序梳理典礼过程，感受人民当家作主的激动。",
    "擎着、瞻仰、肃立、汇集",
    "课文怎样写出群众的激动心情？",
  ],
  灯光: [
    "回忆性叙事",
    "连接“灯光”与人物理想，理解今天幸福生活的来之不易。",
    "憧憬、璀璨、围歼、倚靠",
    "文中两处“灯光”分别指什么？",
  ],
  我的战友邱少云: [
    "革命故事",
    "关注关键情节，体会纪律意识和牺牲精神。",
    "潜伏、山坳、蜷缩、纹丝不动",
    "为什么说邱少云的牺牲令人敬佩？",
  ],
  竹节人: [
    "童年生活",
    "梳理制作、玩耍、被老师发现的过程，感受童真。",
    "威风凛凛、别出心裁、技高一筹",
    "课文围绕竹节人写了哪几件事？",
  ],
  宇宙生命之谜: [
    "科普说明文",
    "带着“宇宙中是否有生命”这个问题筛选信息、作出判断。",
    "倾角、抵御、枯萎、昼夜",
    "作者怎样一步步得出自己的结论？",
  ],
  故宫博物院: [
    "非连续性文本",
    "根据任务选择材料，学会规划参观路线和提取信息。",
    "矗立、肃穆、鳞次栉比、金銮殿",
    "如果参观故宫，你会先看哪一部分？为什么？",
  ],
  桥: [
    "微型小说",
    "从环境、人物和情节中感受老支书舍己为人的形象。",
    "咆哮、狞笑、放肆、呻吟",
    "小说结尾为什么最后才点明人物关系？",
  ],
  穷人: [
    "小说",
    "通过人物语言、心理和行动，体会穷人的善良。",
    "汹涌澎湃、忐忑不安、抱怨、魁梧",
    "桑娜抱回孩子后为什么忐忑不安？",
  ],
  金色的鱼钩: [
    "革命故事",
    "从老班长的言行中感受责任、关爱与牺牲。",
    "收敛、奄奄一息、喜出望外、搪瓷",
    "鱼钩为什么是“金色的”？",
  ],
  夏天里的成长: [
    "说理散文",
    "抓住中心句，发现万物在夏天迅速成长的特点。",
    "苔藓、铁轨、谚语、尽量",
    "围绕中心意思，作者写了哪些事物？",
  ],
  盼: [
    "叙事作文范例",
    "学习围绕“盼”写心理变化和具体场景。",
    "斗篷、痱子、嘟囔、小心翼翼",
    "作者怎样把“盼”的心情写具体？",
  ],
  只有一个地球: [
    "说明文",
    "认识地球资源的有限性，建立保护环境的责任感。",
    "晶莹、慷慨、枯竭、滥用",
    "为什么说地球是“母亲”和“摇篮”？",
  ],
  青山不老: [
    "人物故事",
    "借助背景材料，理解老人创造绿色奇迹的意义。",
    "肆虐、盘踞、风雨同舟、归宿",
    "题目“青山不老”有哪两层意思？",
  ],
  三黑和土地: [
    "现代诗",
    "通过朗读体会农民获得土地后的喜悦与希望。",
    "耙地、荞麦、逮蝈蝈、松散",
    "诗歌表达了三黑怎样的心情？",
  ],
  文言文二则: [
    "文言文",
    "借助注释、联系上下文，读懂伯牙与戴嵩的故事。",
    "善哉、巍巍、谬矣、曝书画",
    "从人物的语言中，你读出了什么？",
  ],
  月光曲: [
    "记叙文",
    "想象月光下的画面，感受音乐带来的联想。",
    "幽静、清幽、恬静、波涛汹涌",
    "贝多芬为什么即兴创作《月光曲》？",
  ],
  京剧趣谈: [
    "说明文",
    "认识京剧的舞台艺术特点，感受传统文化的魅力。",
    "驰骋、尴尬、凸显、约定俗成",
    "京剧表演怎样做到“无”而有味？",
  ],
  少年闰土: [
    "小说节选",
    "通过外貌、语言和经历，认识一个鲜活的少年闰土。",
    "郑重、伶俐、祭祀、无端",
    "闰土给“我”讲了哪些新鲜事？",
  ],
  好的故事: [
    "散文诗",
    "用朗读和想象进入梦境般的画面，感受鲁迅的美好向往。",
    "膝髁、伽蓝、皱蹙、骤然",
    "“好的故事”给你怎样的画面感？",
  ],
  我的伯父鲁迅先生: [
    "回忆录",
    "从多个小故事认识鲁迅先生对人民的关爱。",
    "追悼、囫囵吞枣、恍然大悟、碰壁",
    "伯父说“碰壁”真正指什么？",
  ],
  有的人: [
    "现代诗",
    "通过对比朗读，理解诗歌赞美与批判的态度。",
    "俯下身子、摔垮、记住、刻骨铭心",
    "诗中两种“人”有什么不同？",
  ],
  在柏林: [
    "微型小说",
    "从一节短短的车厢故事中，理解战争给普通家庭带来的创伤。",
    "缓缓、神志不清、停顿、寂静",
    "结尾揭示了什么？它如何改变你对前文人物言行的理解？",
  ],
  古诗三首: [
    "古诗诵读",
    "在黄河、江南春色和湖阴先生壁前，感受诗人笔下不同的景与情。",
    "天涯、莺啼、郭外、畦田",
    "三首诗分别写了哪些景物？请用自己的话描绘一幅画面。",
  ],
  "有的人——纪念鲁迅有感": [
    "现代诗",
    "通过鲜明对比，读出诗人对为人民服务者的敬仰。",
    "摔垮、俯下身子、刻骨铭心、永垂不朽",
    "诗歌把哪两类人放在一起对比？结果有什么不同？",
  ],
};
const fallback = [
  "语文学习",
  "先整体阅读，再抓住重点语句和表达方法，形成自己的理解。",
  "朗读、联系、想象、概括",
  "这篇课文围绕什么中心意思展开？",
];
const officialTextbookUrl =
  "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=2e3dc199-9c42-486b-bbee-7731bd0ee227&catalogType=tchMaterial&subCatalog=tchMaterial";
const guide = {
  草原: ["P2 · 老舍", "情景交融；由景到人；体会蒙汉情深。"],
  丁香结: ["P5 · 宗璞", "借物抒怀；理解“丁香结”的象征意味。"],
  古诗词三首: ["P8 · 孟浩然、苏轼、辛弃疾", "借景抒情；借助注释想象画面。"],
  花之歌: ["P10 · 纪伯伦", "第一人称想象；托物言志。"],
  "七律·长征": ["P16 · 毛泽东", "夸张与对比；体会革命乐观主义。"],
  狼牙山五壮士: ["P18 · 沈重", "点面结合；从动作和语言感受英雄气概。"],
  开国大典: ["P21", "场面描写；按时间顺序梳理典礼过程。"],
  灯光: ["P26 · 王愿坚", "首尾照应；理解“灯光”串起的理想与牺牲。"],
  竹节人: ["P36 · 范锡林", "有目的地阅读；快速筛选制作、玩耍与老师的内容。"],
  宇宙生命之谜: ["P40", "科普说明；围绕问题提取、比较和判断信息。"],
  故宫博物院: ["P44", "非连续性文本；按参观任务选择材料、规划路线。"],
  桥: ["P54 · 谈歌", "小说的环境描写、悬念和人物语言。"],
  穷人: ["P57 · 列夫·托尔斯泰", "心理描写与对话；从小事感受善良。"],
  在柏林: ["P62 · 奥莱尔", "微型小说的结尾突转；理解战争带来的伤害。"],
  夏天里的成长: ["P70 · 梁容若", "找中心句；学习围绕中心意思选材。"],
  盼: ["P72 · 铁凝", "围绕中心意思写；用动作、语言写出心理变化。"],
  古诗三首: ["P82 · 刘禹锡、杜牧、王安石", "借景抒情；比较三首作品的画面和情感。"],
  只有一个地球: ["P84", "说明方法；认识资源有限，学习倡议表达。"],
  青山不老: ["P86 · 梁衡", "人物事迹与环境描写；理解题目的深层含义。"],
  三黑和土地: ["P88 · 苏金伞", "现代诗朗读；体会农民对土地的喜悦和希望。"],
  文言文二则: ["P98", "借助注释读文言；知音与实事求是。"],
  月光曲: ["P101", "联想；用月光画面体会乐曲旋律变化。"],
  京剧趣谈: ["P103 · 徐城北", "说明文；认识马鞭、亮相等京剧舞台艺术。"],
  好的故事: ["P105 · 鲁迅", "散文诗；借梦境画面体会美好向往。"],
  少年闰土: ["P114 · 鲁迅", "外貌、语言和经历描写；人物对比。"],
  我的伯父鲁迅先生: ["P118 · 周晔", "回忆录；用小事表现人物品质。"],
  "有的人——纪念鲁迅有感": ["P123 · 臧克家", "对比与反复；有感情地朗读现代诗。"],
};
let state = {
  unit: 0,
  view: "home",
  lesson: null,
  tab: "read",
  completed: JSON.parse(localStorage.getItem("yw6done") || "[]"),
};
const $ = (s) => document.querySelector(s);
const allLessons = () =>
  units.flatMap((u, i) =>
    u[2].split("|").map((x) => ({ title: x, unit: i, theme: u[1] })),
  );
function save() {
  localStorage.setItem("yw6done", JSON.stringify(state.completed));
  renderChrome();
}
function renderChrome() {
  const all = allLessons();
  const n = state.completed.length;
  $("#weekText").textContent = `${Math.min(n, 4)} / 4`;
  $("#ring").style.setProperty("--p", n);
  $(".week-progress i").style.background =
    `conic-gradient(var(--green) ${Math.min(n, 4) * 90}deg,#e2e5d8 0deg)`;
  $("#unitList").innerHTML = units
    .map(
      (u, i) =>
        `<button class="unit ${i === state.unit ? "active" : ""}" data-unit="${i}"><b>${i + 1}</b>${u[0]}<br><span style="margin-left:39px;font-size:12px;color:#687462">${u[1]}</span></button>`,
    )
    .join("");
}
function home() {
  state.view = "home";
  state.lesson = null;
  const u = units[state.unit],
    lessons = u[2].split("|");
  $("#app").innerHTML =
    `<article class="hero"><p class="eyebrow">${u[0]} · ${u[1]}</p><h1>${u[1]}</h1><p>从一篇课文开始，经历“读一读、学词语、想一想、闯一关”四步，自己学会理解与表达。</p><p class="metadata">✦ 本单元 ${lessons.length} 篇课文　·　建议每次 20 分钟</p></article><h2 class="path-title">选择一篇课文开始</h2><div class="lesson-grid">${lessons.map((x, i) => lessonCard(x, i)).join("")}</div>`;
}
function lessonCard(x, i) {
  const d = details[x] || fallback;
  let done = state.completed.includes(x);
  return `<button class="lesson-card" data-lesson="${x}"><small>${i + 1}. ${d[0]}</small><h3>${x}${done ? "　✓" : ""}</h3><p>${d[1]}</p></button>`;
}
function learn(x) {
  state.view = "learn";
  state.lesson = x;
  state.tab = "read";
  renderLearn();
}
function renderLearn() {
  let x = state.lesson,
    d = details[x] || fallback,
    g = guide[x] || ["教材同步导学", "抓住关键词句，形成自己的理解。"],
    done = state.completed.includes(x);
  $("#app").innerHTML =
    `<button class="back" data-action="home">← 返回本单元</button><section class="lesson-head"><div><p class="eyebrow">${units[allLessons().find((a) => a.title === x).unit][0]} · ${d[0]}　${g[0]}</p><h1>${x}</h1><p>${d[1]}</p></div><button class="done ${done ? "complete" : ""}" data-done="${x}">${done ? "已完成 ✓" : "标记学完"}</button></section><section class="learn-panel"><div class="tabs">${[
      ["read", "读一读"],
      ["words", "学词语"],
      ["points", "知识点"],
      ["think", "想一想"],
      ["quiz", "闯一关"],
    ]
      .map(
        ([k, n]) =>
          `<button class="${state.tab === k ? "active" : ""}" data-tab="${k}">${n}</button>`,
      )
      .join(
        "",
      )}</div><div class="tab-content">${tabBody(d, x)}</div></section>`;
}
function tabBody(d, x) {
  if (state.tab === "read")
    return `<h2>先这样读</h2><p>① 先默读一遍，在不懂处做记号。② 再朗读，注意停顿和语气。③ 用一句自己的话说说：<b>这篇课文主要写了什么？</b></p><a class="official-link" href="${officialTextbookUrl}" target="_blank" rel="noopener noreferrer">↗ 在国家智慧教育平台阅读全文</a><p class="metadata">阅读入口将打开国家智慧教育平台的统编语文六年级上册电子教材；完成阅读后回到这里继续导学。</p>`;
  if (state.tab === "words")
    return `<h2>词语积累</h2><p>读准字音，选择其中两个词语说一句完整的话。</p><div class="words">${d[2]
      .split("、")
      .map(
        (w) =>
          `<span class="word"><b>${w}</b>试着查词典或联系上下文理解</span>`,
      )
      .join("")}</div>`;
  if (state.tab === "points") {
    const g = guide[x] || ["教材同步导学", "抓住关键词句，形成自己的理解。"];
    return `<h2>本课知识点</h2><p><b>${g[1]}</b></p><ol><li>先通读课文，标记不懂的词语和句子。</li><li>带着“课文主要写了什么”回到关键段落寻找依据。</li><li>用自己的话完成下方“想一想”，再对照教材检查。</li></ol><p class="metadata">本页为辅导学习内容；页码与课文编排依据你提供的统编教材文件。</p>`;
  }
  if (state.tab === "think")
    return `<h2>带着问题读</h2><p>${d[3]}</p><p>请在本子上写下你的答案，并至少找一句课文中的话作依据。</p><details><summary>自查方法</summary><p>答案要包含“观点 + 依据”。先说出你的想法，再用课文中的细节解释原因。</p></details>`;
  return `<h2>小小闯关</h2><p>完成后立即知道结果。</p><p><b>学习这篇课文时，最可靠的做法是？</b></p>${["只看标题就猜内容", "结合全文和关键语句，说出自己的理解", "把课文一句不漏地背下来才算读懂"].map((o, i) => `<button class="quiz-option" data-quiz="${i}">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}<p id="feedback"></p>`;
}
function today() {
  state.view = "today";
  let undone = allLessons()
    .filter((x) => !state.completed.includes(x.title))
    .slice(0, 3);
  $("#app").innerHTML =
    `<div class="empty"><p class="eyebrow">今天只做一点点</p><h1>三步完成今日自学</h1><p>每篇约 20 分钟；完成一篇后，进度会自动保存到这台设备。</p></div>${undone.map((x, i) => `<div class="task"><div><b>${i + 1}. ${x.title}</b><p class="metadata">${x.theme} · 读一读、学词语、想一想、闯一关</p></div><button data-lesson="${x.title}">开始</button></div>`).join("") || '<div class="empty"><h1>太棒了！</h1><p>本册课文已全部标记完成。</p></div>'}`;
}
function progress() {
  state.view = "progress";
  $("#app").innerHTML =
    `<div class="empty"><p class="eyebrow">学习会留下脚印</p><h1>我的进度</h1><p>已完成 <b>${state.completed.length}</b> / ${allLessons().length} 篇课文</p></div><section class="learn-panel"><div class="progress-list">${units
      .map((u, i) => {
        let ls = u[2].split("|"),
          n = ls.filter((x) => state.completed.includes(x)).length;
        return `<div class="progress-row"><b>${u[0]}</b><span class="track"><b style="width:${(n / ls.length) * 100}%"></b></span><span>${n}/${ls.length}</span></div>`;
      })
      .join("")}</div></section>`;
}
function show() {
  renderChrome();
  if (state.view === "home") home();
  else if (state.view === "learn") renderLearn();
  else if (state.view === "today") today();
  else progress();
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.unit !== undefined) {
    state.unit = +b.dataset.unit;
    state.view = "home";
    show();
  } else if (b.dataset.lesson) learn(b.dataset.lesson), renderChrome();
  else if (b.dataset.action === "home") home(), renderChrome();
  else if (b.dataset.action === "today") today(), renderChrome();
  else if (b.dataset.action === "progress") progress(), renderChrome();
  else if (b.dataset.tab) {
    state.tab = b.dataset.tab;
    renderLearn();
  } else if (b.dataset.done) {
    let x = b.dataset.done;
    state.completed.includes(x)
      ? (state.completed = state.completed.filter((a) => a !== x))
      : state.completed.push(x);
    save();
    renderLearn();
  } else if (b.dataset.quiz !== undefined) {
    document
      .querySelectorAll(".quiz-option")
      .forEach((a) => (a.disabled = true));
    b.classList.add(+b.dataset.quiz === 1 ? "correct" : "wrong");
    $("#feedback").textContent =
      +b.dataset.quiz === 1
        ? "答对了！读课文时要回到全文和关键语句。"
        : "再想想：理解课文需要回到全文寻找依据。";
  }
});
show();
