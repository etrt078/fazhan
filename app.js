const DEFAULT_KEYWORDS = [
  "旅行vlog",
  "极简健身",
  "城市夜景",
  "亲子手工",
  "厨房魔法",
  "AI创作",
  "户外露营",
  "音乐翻唱",
  "国风舞蹈",
  "学习效率",
  "摄影后期",
  "桌面布置",
  "美食探店",
  "治愈ASMR",
  "科幻解说"
];

const state = {
  keywords: [],
  currentKeyword: "",
  contentSeed: 0
};

const elements = {
  title: document.getElementById("videoTitle"),
  tags: document.getElementById("videoTags"),
  stats: document.getElementById("videoStats"),
  desc: document.getElementById("videoDesc"),
  channelName: document.getElementById("channelName"),
  channelDesc: document.getElementById("channelDesc"),
  channelAvatar: document.getElementById("channelAvatar"),
  commentList: document.getElementById("commentList"),
  relatedList: document.getElementById("relatedList"),
  linkWheel: document.getElementById("linkWheel"),
  taskList: document.getElementById("taskList"),
  footerKeyword: document.getElementById("footerKeyword"),
  keywordCount: document.getElementById("keywordCount"),
  keywordTextarea: document.getElementById("keywordTextarea"),
  keywordFile: document.getElementById("keywordFile"),
  applyKeywords: document.getElementById("applyKeywords"),
  refreshButton: document.getElementById("refreshButton"),
  searchInput: document.getElementById("searchInput"),
  searchButton: document.getElementById("searchButton")
};

const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];

const splitKeywords = (value) =>
  value
    .split(/\n|,|，/)
    .map((item) => item.trim())
    .filter(Boolean);

const pickKeyword = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const paramKeyword = urlParams.get("kw");
  if (paramKeyword) {
    return decodeURIComponent(paramKeyword);
  }
  return randomFrom(state.keywords);
};

const seedFromKeyword = (keyword) =>
  keyword.split("").reduce((total, char) => total + char.charCodeAt(0), 0);

const buildContent = (keyword) => {
  const toneOptions = ["沉浸式", "高能", "干货", "清爽", "治愈", "爆笑", "精致"]; 
  const formatOptions = ["全程", "图文", "流程", "合集", "直播", "微电影", "纪录"]; 
  const audienceOptions = ["新手", "进阶", "收藏", "上班族", "学生", "亲子", "达人"]; 
  const stats = {
    views: `${(state.contentSeed % 95) + 5}万次观看`,
    likes: `${(state.contentSeed % 90) + 10}%好评`,
    updated: `更新于${(state.contentSeed % 7) + 1}天前`
  };

  const tagList = [
    `#${keyword}`,
    `#${randomFrom(toneOptions)}${keyword}`,
    `#${randomFrom(formatOptions)}教程`,
    `#${randomFrom(audienceOptions)}必看`
  ];

  const title = `${randomFrom(toneOptions)}${keyword}：${randomFrom(formatOptions)}攻略与灵感合集`;

  const descLines = [
    `本期围绕「${keyword}」打造完整链轮内容：主视频 + 相关内页 + 互动模块。`,
    `你将看到${randomFrom(audienceOptions)}在${keyword}场景下的真实操作与经验分享。`,
    `通过章节导航与推荐视频，快速深入${keyword}相关知识。`,
    `每次刷新都会自动生成新的关键词与内容，保持页面活跃度。`
  ];

  const channelName = `${keyword}研究所`;
  const channelDesc = `分享${keyword}趋势、玩法与可复用模板，每日更新。`;

  return {
    title,
    tags: tagList.join(" "),
    stats: `${stats.views} · ${stats.likes} · ${stats.updated}`,
    desc: descLines.join("<br />"),
    channelName,
    channelDesc,
    avatar: keyword.slice(0, 1).toUpperCase()
  };
};

const buildComments = (keyword) => {
  const templates = [
    `终于找到完整的「${keyword}」链轮结构，收藏了！`,
    `这个${keyword}专题太实用了，建议加个进度条。`,
    `${keyword}的数据太清晰了，学习效率翻倍。`,
    `看完感觉可以直接上线${keyword}项目。`,
    `能否再出一期关于${keyword}的进阶教程？`
  ];
  return templates.map((text, index) => ({
    user: `用户${index + 1}`,
    text
  }));
};

const buildRelatedVideos = (keyword) => {
  const variants = ["爆款拆解", "场景合集", "清单", "模板分享", "常见误区", "必备工具"]; 
  return Array.from({ length: 6 }, (_, index) => {
    const title = `${keyword}${randomFrom(variants)} · 第${index + 1}集`;
    const duration = `${8 + index}分${(state.contentSeed + index) % 60}秒`;
    return { title, duration };
  });
};

const buildLinkWheel = (keyword) => {
  const shuffled = state.keywords.filter((item) => item !== keyword).sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 6).map((item, index) => ({
    label: `${item}专题内页 ${index + 1}`,
    href: `?kw=${encodeURIComponent(item)}`
  }));
};

const buildTasks = (keyword) => {
  const steps = [
    "生成主视频标题与摘要",
    "输出三条相关推荐与卖点",
    "准备链轮内页跳转文案",
    "补充互动话题与评论引导",
    "产出封面图提示词"
  ];
  return steps.map((step, index) => ({
    label: `${index + 1}. ${keyword}${step}`
  }));
};

const renderList = (target, items, renderItem) => {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = renderItem(item);
    target.appendChild(li);
  });
};

const updateUI = (keyword) => {
  state.currentKeyword = keyword;
  state.contentSeed = seedFromKeyword(keyword);
  const content = buildContent(keyword);

  elements.title.textContent = content.title;
  elements.tags.textContent = content.tags;
  elements.stats.textContent = content.stats;
  elements.desc.innerHTML = content.desc;
  elements.channelName.textContent = content.channelName;
  elements.channelDesc.textContent = content.channelDesc;
  elements.channelAvatar.textContent = content.avatar;
  elements.footerKeyword.textContent = `当前关键词：${keyword}`;

  const comments = buildComments(keyword);
  renderList(elements.commentList, comments, (item) => `
    <strong>${item.user}</strong>
    <p>${item.text}</p>
  `);

  const related = buildRelatedVideos(keyword);
  renderList(elements.relatedList, related, (item) => `
    <div class="related-title">${item.title}</div>
    <div class="hint">${item.duration}</div>
  `);

  const linkWheel = buildLinkWheel(keyword);
  renderList(elements.linkWheel, linkWheel, (item) => `
    <a href="${item.href}">${item.label}</a>
  `);

  const tasks = buildTasks(keyword);
  renderList(elements.taskList, tasks, (item) => `
    <div>${item.label}</div>
  `);
};

const setKeywords = (keywords) => {
  state.keywords = keywords.length ? keywords : [...DEFAULT_KEYWORDS];
  localStorage.setItem("keywords", JSON.stringify(state.keywords));
  elements.keywordCount.textContent = state.keywords.length;
};

const loadKeywords = async () => {
  const stored = localStorage.getItem("keywords");
  if (stored) {
    setKeywords(JSON.parse(stored));
    return;
  }
  try {
    const response = await fetch("keywords.json");
    if (response.ok) {
      const data = await response.json();
      setKeywords(data.keywords || DEFAULT_KEYWORDS);
      return;
    }
  } catch (error) {
    console.warn("关键词加载失败，使用默认列表", error);
  }
  setKeywords(DEFAULT_KEYWORDS);
};

const applyKeywordsFromTextarea = () => {
  const keywords = splitKeywords(elements.keywordTextarea.value);
  if (keywords.length) {
    setKeywords(keywords);
    updateUI(pickKeyword());
  }
};

const handleFileImport = async (file) => {
  if (!file) {
    return;
  }
  const text = await file.text();
  let keywords = [];
  if (file.name.endsWith(".json")) {
    const data = JSON.parse(text);
    keywords = Array.isArray(data) ? data : data.keywords || [];
  } else {
    keywords = splitKeywords(text);
  }
  if (keywords.length) {
    elements.keywordTextarea.value = keywords.join("\n");
    setKeywords(keywords);
    updateUI(pickKeyword());
  }
};

const handleSearch = () => {
  const term = elements.searchInput.value.trim();
  if (term) {
    updateUI(term);
  }
};

const attachEvents = () => {
  elements.applyKeywords.addEventListener("click", applyKeywordsFromTextarea);
  elements.keywordFile.addEventListener("change", (event) =>
    handleFileImport(event.target.files[0])
  );
  elements.refreshButton.addEventListener("click", () => updateUI(randomFrom(state.keywords)));
  elements.searchButton.addEventListener("click", handleSearch);
  elements.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  });
};

const init = async () => {
  await loadKeywords();
  elements.keywordTextarea.value = state.keywords.join("\n");
  updateUI(pickKeyword());
  attachEvents();
};

init();
