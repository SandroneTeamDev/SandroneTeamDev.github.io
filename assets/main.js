const ORG = "SandroneTeamDev";

const FEATURED = [
  "RouterX-Zero",
  "PotatoKing",
  "ImagePlafrom",
  "Skyward-MediaTek",
  "BakaBuildPlafrom",
  "SandroneRomsInitLibrary"
];

const FALLBACK = {
  "RouterX-Zero": { name: "RouterX-Zero", description: "用 Rust 编写的本地 AI 网关，支持桌面与 Android，原生集成 Gemini 协议。", language: "Rust", stargazers_count: 0, html_url: `https://github.com/${ORG}/RouterX-Zero` },
  "PotatoKing": { name: "PotatoKing", description: "本地优先、持续运行的个人 Super-agent，事件流时间线与双层编排架构。", language: "Rust", stargazers_count: 0, html_url: `https://github.com/${ORG}/PotatoKing` },
  "ImagePlafrom": { name: "ImagePlafrom", description: "通用 Android 固件处理工具，支持 GSI、DSU 与多种镜像格式。", language: "Rust", stargazers_count: 0, html_url: `https://github.com/${ORG}/ImagePlafrom` },
  "Skyward-MediaTek": { name: "Skyward-MediaTek", description: "用 Rust 从头编写的 Android Recovery。", language: "Rust", stargazers_count: 0, html_url: `https://github.com/${ORG}/Skyward-MediaTek` },
  "BakaBuildPlafrom": { name: "BakaBuildPlafrom", description: "单仓库多分支编译基础设施，支持多设备内核 / TWRP / LineageOS 并行编译。", language: "Makefile", stargazers_count: 0, html_url: `https://github.com/${ORG}/BakaBuildPlafrom` },
  "SandroneRomsInitLibrary": { name: "SandroneRomsInitLibrary", description: "面向设备适配的 Init 三件套收集与整理库。", language: "Android Init", stargazers_count: 0, html_url: `https://github.com/${ORG}/SandroneRomsInitLibrary` }
};

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  renderProjects();
});

async function fetchRepos() {
  try {
    const res = await fetch(`https://api.github.com/orgs/${ORG}/repos?per_page=100`);
    if (!res.ok) throw new Error("GitHub API error");
    return await res.json();
  } catch (err) {
    console.warn("GitHub API fallback used:", err);
    return null;
  }
}

function cardHTML(r) {
  const name = r.name || "Unknown Project";
  const desc = (r.description || "暂无描述").slice(0, 120);
  const lang = r.language || "Code";
  const stars = r.stargazers_count ?? 0;
  const url = r.html_url || `https://github.com/${ORG}`;
  return `
    <article class="project-card">
      <h3><a href="${url}" target="_blank" rel="noopener">${name}</a></h3>
      <p class="desc">${desc}</p>
      <div class="meta">
        <span class="lang">${lang}</span>
        <span>★ ${stars}</span>
      </div>
    </article>
  `;
}

async function renderProjects() {
  const grid = document.getElementById("project-grid");
  const all = document.getElementById("all-projects");

  if (!grid && !all) return;

  const repos = await fetchRepos();

  if (grid) {
    if (repos && Array.isArray(repos)) {
      const map = new Map(repos.map((r) => [r.name, r]));
      const list = FEATURED.map((name) => map.get(name)).filter(Boolean);
      grid.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : FEATURED.map((name) => cardHTML(FALLBACK[name])).join("");
    } else {
      grid.innerHTML = FEATURED.map((name) => cardHTML(FALLBACK[name])).join("");
    }
  }

  if (all) {
    if (repos && Array.isArray(repos)) {
      const sorted = [...repos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
      all.innerHTML = sorted.length
        ? sorted.map(cardHTML).join("")
        : Object.values(FALLBACK).map(cardHTML).join("");
    } else {
      all.innerHTML = Object.values(FALLBACK).map(cardHTML).join("");
    }
  }
}
