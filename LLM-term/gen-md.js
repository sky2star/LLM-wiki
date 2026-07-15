// 由 data.js 自动生成 terms.md（按分类编号，格式：n. 名词, 解释）
const fs = require("fs");
const path = require("path");

// 简易加载：把 data.js / refs.js 中挂到 window 的对象取出来
const window = {};
const dataCode = fs.readFileSync(path.join(__dirname, "data.js"), "utf8");
new Function("window", dataCode)(window);
const refsCode = fs.readFileSync(path.join(__dirname, "refs.js"), "utf8");
new Function("window", refsCode)(window);

const CATS = window.CATEGORIES;
const TERMS = window.TERMS;
const REFS = window.REFS || {};

const withRefs = TERMS.filter((t) => REFS[t.term] && REFS[t.term].length).length;

let out = "";
out += "# LLM Wiki · 大模型时代名词全解（2022–2026）\n\n";
out += "> 覆盖大语言模型浪潮以来（2022–2026）出现或流行的核心 AI 名词。\n\n";
out += `> 共 **${TERMS.length}** 个名词，分为 **${CATS.length}** 个类别，其中 **${withRefs}** 个附有参考来源。\n\n`;

// 阅读说明
out += "## 阅读说明\n\n";
out += "- **年份**：每个词条括号中的年份表示该名词「进入学界或大众主流视野」的大致时间，而**非**严格的论文首发年份（例如 Transformer 在 2017 年提出，但在 2022 年后随大模型普及才广为人知）。\n";
out += "- **📖 参考来源**：词条末尾 📖 后的链接指向该名词的原始出处或权威参考——优先为原论文（arXiv）、其次为官方博客/发布页，通用概念则给出权威综述、官方文档或百科。**点击即可跳转查证**。\n";
out += "- **无链接的词条**：少数属于没有单一权威出处的基础概念或工程性术语（如「参数量」「系统提示」「知识截止」等），为避免牵强附会，我们**不强行附加来源**，留待读者自行按需查阅。\n\n";
out += "---\n\n";

// 目录
out += "## 目录\n\n";
CATS.forEach((c, i) => {
  const n = TERMS.filter((t) => t.cat === c.key).length;
  out += `${i + 1}. [${c.icon} ${c.name}](#${i + 1}-${c.name})（${n}）\n`;
});
out += "\n---\n\n";

CATS.forEach((c, i) => {
  const items = TERMS.filter((t) => t.cat === c.key);
  if (!items.length) return;
  out += `## ${i + 1}. ${c.icon} ${c.name}\n\n`;
  items.forEach((t, j) => {
    out += `${j + 1}. **${t.term}**（${t.en}，${t.year}）：${t.desc}`;
    const refs = REFS[t.term];
    if (refs && refs.length) {
      const links = refs.map((r) => `[${r.t}](${r.u})`).join(" · ");
      out += ` 📖 ${links}`;
    }
    out += "\n";
  });
  out += "\n";
});

// 结尾声明
out += "---\n\n";
out += "## ⚠️ 免责声明与反馈\n\n";
out += "本文档由 **AI 辅助整理生成**，内容与参考链接虽经人工校对，但仍**可能存在幻觉、事实性错误、出处不准确或链接失效**等问题，尤其在年份、归属与最新模型信息上。\n\n";
out += "文中每个名词后附带的 📖 链接是我们为该名词标注的**参考出处**，供大家进一步查证；未附链接者则表示暂无公认的单一权威来源。\n\n";
out += "**恳请各位同学在查阅、核对相关论文或资料后，若发现任何错误或有补充建议，欢迎不吝反馈与指正，我们会持续修订完善。** 🙏\n";

fs.writeFileSync(path.join(__dirname, "terms.md"), out, "utf8");
console.log("terms.md 已生成，共", TERMS.length, "条。");
