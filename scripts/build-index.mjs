#!/usr/bin/env node
/**
 * 由 projects.json 生成 README.md / PROJECTS.md 的索引区块。
 *
 * 用法：node scripts/build-index.mjs [--check]
 *   --check  只校验生成结果是否与文件一致，不写入（用于 CI / 提交前检查）
 *
 * 约定：被生成的区块由 <!-- AUTO:名字:START --> ... <!-- AUTO:名字:END --> 包裹，
 * 区块外的手写内容不会被触碰。
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHECK = process.argv.includes("--check");
const REFRESH = process.argv.includes("--refresh");

async function refreshMetadata() {
  const token = process.env.GITHUB_TOKEN || "";
  const file = join(ROOT, "projects.json");
  const data = JSON.parse(readFileSync(file, "utf8"));
  const today = new Date().toISOString().slice(0, 10);
  let ok = 0;
  let failed = 0;
  for (const p of data.projects) {
    if (!p.repo) continue;
    try {
      const res = await fetch(`https://api.github.com/repos/${p.repo}`, {
        headers: { accept: "application/vnd.github+json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
      });
      if (!res.ok) throw new Error(String(res.status));
      const j = await res.json();
      p.stars = j.stargazers_count;
      p.last_push = (j.pushed_at || "").slice(0, 10);
      p.archived = Boolean(j.archived);
      p.license = j.license?.spdx_id && j.license.spdx_id !== "NOASSERTION" ? j.license.spdx_id : p.license || "";
      p.size_mb = Math.round((j.size || 0) / 1024);
      p.status = p.archived ? "archived" : "active";
      if (!p.homepage && j.homepage) p.homepage = j.homepage;
      p.checked_at = today;
      ok += 1;
    } catch (e) {
      failed += 1;
      console.warn(`! ${p.repo} 刷新失败（${e.message}），保留旧值`);
    }
    await new Promise((r) => setTimeout(r, token ? 60 : 350));
  }
  data.meta.updated = today;
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log(`✓ 元数据刷新完成：成功 ${ok}，失败 ${failed}（${today}）`);
}

if (REFRESH) await refreshMetadata();

const data = JSON.parse(readFileSync(join(ROOT, "projects.json"), "utf8"));
const { projects, domains, meta } = data;

const STAR = (n) => (n > 0 ? `⭐${n}` : "");
const FORM_LABEL = { app: "应用", library: "库/插件", dataset: "数据集", platform: "平台" };
const DOMAIN_LABEL = Object.fromEntries(domains.map((d) => [d.key, d.title]));

function block(p) {
  const head = [`#### ${p.name}${p.stars ? " " + STAR(p.stars) : ""}${p.local ? " ✅本地" : ""}`];
  if (p.repo) head.push(`- **GitHub**: https://github.com/${p.repo}`);
  if (p.homepage && p.homepage !== `https://github.com/${p.repo}`) head.push(`- **官网**: ${p.homepage}`);
  if (p.tech) head.push(`- **技术**: ${p.tech}`);
  if (p.language) head.push(`- **语言**: ${p.language}`);
  if (p.license) head.push(`- **许可证**: ${p.license}`);
  if (p.blurb || p.features?.length) {
    if (p.features?.length) {
      head.push(`- **特点**: ${p.blurb || ""}`.trimEnd(), ...p.features.map((f) => `  - ${f}`));
    } else {
      head.push(`- **特点**: ${p.blurb}`);
    }
  }
  if (p.size_mb) head.push(`- **体积**: ${p.size_mb} MB${p.local ? "" : "（仅索引，未落盘）"}`);
  if (p.local_path) head.push(`- **落盘位置**: \`${p.local_path}\``);
  if (p.run) head.push(`- **运行**: ${p.run}`);
  if (p.clone) head.push(`- **克隆**: \`${p.clone}\``);
  if (p.note) head.push(`- **备注**: ${p.note}`);
  return head.join("\n");
}

function navBlock() {
  const rows = domains.map((d) => {
    const n = projects.filter((p) => p.domain === d.key).length;
    const anchor = d.title.toLowerCase().replace(/\s+/g, "-");
    return `| ${d.icon} ${d.title} | ${n} | [查看](#${anchor}) |`;
  });
  return ["| 分类 | 条目数 | 跳转 |", "|------|--------|------|", ...rows].join("\n");
}

function topListBlock() {
  const top = [...projects.filter((p) => p.repo)].sort((a, b) => b.stars - a.stars).slice(0, 15);
  return [
    "| 排名 | 项目 | 形态 | 星标 | 一句话描述 |",
    "|-----|------|------|------|-----------|",
    ...top.map((p, i) => {
      let brief = (p.blurb || "").replace(/\|/g, "\\|").replace(/\s+/g, " ");
      if (brief.length > 42) brief = brief.slice(0, 42) + "…";
      return `| ${i + 1} | [${p.name}](#${p.name.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, "-")}) | ${FORM_LABEL[p.form] || p.form} | ${STAR(p.stars)} | ${brief} |`;
    }),
  ].join("\n");
}

function techBlock() {
  const tally = new Map();
  for (const p of projects.filter((x) => x.repo)) {
    const lang = p.language || (p.tech || "").split(/[,，+]/)[0].trim() || "未标注";
    tally.set(lang, (tally.get(lang) || 0) + 1);
  }
  const total = [...tally.values()].reduce((a, b) => a + b, 0);
  const rows = [...tally.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `| ${k} | ${v} | ${Math.round((v / total) * 100)}% |`);
  return ["| 主语言/技术 | 项目数 | 占比 |", "|------|--------|------|", ...rows].join("\n");
}

function regionBlock() {
  const tally = new Map();
  for (const p of projects) {
    const r = p.region || "未标注";
    if (!tally.has(r)) tally.set(r, []);
    tally.get(r).push(p);
  }
  const total = projects.length;
  const rows = [...tally.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([k, v]) => {
      const rep = [...v].sort((a, b) => b.stars - a.stars)[0];
      const local = v.filter((p) => p.local).length;
      return `| ${k} | ${v.length} | ${Math.round((v.length / total) * 100)}% | ${local} | ${rep ? rep.name : "-"} |`;
    });
  return [
    "| 地区 | 条目数 | 占比 | 本地落盘 | 代表项目 |",
    "|------|--------|------|----------|----------|",
    ...rows,
  ].join("\n");
}

function projectsBlock() {
  const out = [];
  for (const d of domains) {
    const items = projects.filter((p) => p.domain === d.key);
    if (!items.length) continue;
    out.push(`## ${d.icon} ${d.title}`, "");
    if (d.desc) out.push(`> ${d.desc}`, "");
    const subs = [];
    for (const p of items) if (p.sub && !subs.includes(p.sub)) subs.push(p.sub);
    for (const sub of subs) {
      out.push(`### ${sub}`, "");
      out.push(...items.filter((p) => p.sub === sub).map((p) => block(p) + "\n"));
    }
    const rest = items.filter((p) => !p.sub);
    if (rest.length) out.push(...rest.map((p) => block(p) + "\n"));
    out.push("---", "");
  }
  return out.join("\n").trimEnd();
}

function statsBlock() {
  const withRepo = projects.filter((p) => p.repo);
  const localN = projects.filter((p) => p.local).length;
  const china = projects.filter((p) => p.domain === "china").length;
  const top = [...withRepo].sort((a, b) => b.stars - a.stars).slice(0, 3);
  const rows = domains
    .filter((d) => d.key !== "online")
    .map((d) => {
      const items = projects.filter((p) => p.domain === d.key);
      const rep = [...items].sort((a, b) => b.stars - a.stars)[0];
      return `| ${d.icon} **${d.title}** | ${items.length} | ${rep ? rep.name : "-"} |`;
    });
  return [
    "| 指标 | 数值 |",
    "|------|------|",
    `| **总条目** | ${projects.length}（GitHub 仓库 ${withRepo.length} + 在线平台/馆藏 ${projects.length - withRepo.length}） |`,
    `| **本地已落盘** | ${localN} 个目录 |`,
    `| **中国本土项目** | ${china} |`,
    `| **星标最高** | ${top.map((p) => `${p.name} (⭐${p.stars})`).join("、")} |`,
    `| **最后复核** | ${meta.updated} |`,
    "",
    "### 分类统计",
    "",
    "| 类别 | 条目数 | 星标最高 |",
    "|------|--------|----------|",
    ...rows,
  ].join("\n");
}

function topBlock() {
  const top = [...projects.filter((p) => p.repo)].sort((a, b) => b.stars - a.stars).slice(0, 10);
  return [
    "| 排名 | 项目 | 形态 | 亮点 | 星标 |",
    "|-----|------|------|------|------|",
    ...top.map((p, i) => {
      let brief = (p.blurb || "").replace(/\|/g, "\\|").replace(/\s+/g, " ");
      if (brief.length > 48) brief = brief.slice(0, 48) + "…";
      return `| ${i + 1} | [${p.name}](https://github.com/${p.repo}) | ${FORM_LABEL[p.form] || p.form} | ${brief} | ${STAR(p.stars)} |`;
    }),
  ].join("\n");
}

function treeBlock() {
  const byDir = new Map();
  for (const p of projects.filter((x) => x.local && x.local_path)) {
    const parts = p.local_path.replace(/\/+$/, "").split("/");
    const dir = parts[0];
    if (!byDir.has(dir)) byDir.set(dir, []);
    byDir.get(dir).push({ name: parts.slice(1).join("/"), form: p.form });
  }
  const lines = ["```", "Historical-Archaeology-WebGIS-Collection/"];
  for (const dir of [...byDir.keys()].sort()) {
    const items = byDir.get(dir).sort((a, b) => a.name.localeCompare(b.name));
    lines.push(`├── ${dir}/`);
    items.forEach((it, i) => {
      const branch = i === items.length - 1 ? "└──" : "├──";
      lines.push(`│   ${branch} ${it.name}/`);
    });
  }
  lines.push("├── README.md", "├── PROJECTS.md", "├── projects.json", "└── scripts/build-index.mjs", "```");
  return lines.join("\n");
}

const TARGETS = [
  { file: "README.md", name: "STATS", render: statsBlock },
  { file: "README.md", name: "TOP", render: topBlock },
  { file: "README.md", name: "TREE", render: treeBlock },
  { file: "PROJECTS.md", name: "NAV", render: navBlock },
  { file: "PROJECTS.md", name: "TOPLIST", render: topListBlock },
  { file: "PROJECTS.md", name: "PROJECTS", render: projectsBlock },
  { file: "PROJECTS.md", name: "TECH", render: techBlock },
  { file: "PROJECTS.md", name: "REGION", render: regionBlock },
];

let failed = false;
const cache = new Map();
for (const t of TARGETS) {
  const path = join(ROOT, t.file);
  const src = cache.get(path) ?? readFileSync(path, "utf8");
  const begin = `<!-- AUTO:${t.name}:START -->`;
  const end = `<!-- AUTO:${t.name}:END -->`;
  const a = src.indexOf(begin);
  const b = src.indexOf(end);
  if (a < 0 || b < 0 || b < a) {
    console.error(`✗ ${t.file} 缺少 ${begin} / ${end} 标记，跳过`);
    failed = true;
    continue;
  }
  const next = `${src.slice(0, a + begin.length)}\n${t.render()}\n${src.slice(b)}`;
  cache.set(path, next);
  if (next !== src) {
    if (CHECK) console.error(`✗ ${t.file} 的 ${t.name} 区块与 projects.json 不同步`);
    else console.log(`✓ 更新 ${t.file} :: ${t.name}`);
    failed = failed || CHECK;
  } else {
    console.log(`· ${t.file} :: ${t.name} 无变化`);
  }
}
if (!CHECK) for (const [path, content] of cache) writeFileSync(path, content);
if (CHECK && failed) process.exit(1);
