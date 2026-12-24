# 如何看懂一部电影 · 学院派电影鉴赏十二讲

一个纯静态课程站点，无构建步骤、无外部依赖（字体走系统衬线栈），可直接推到 GitHub Pages。

## 目录结构

```
.
├── index.html            课程首页（含十二讲课程地图）
├── syllabus.html         教学大纲（目标 / 十二讲一览 / 作业与评分）
├── films.html            分讲片单（每讲三部必看 + 华语参照系）
├── exercises.html        练习册（十二讲参考要点 + 判分表 + 两篇范文）
├── glossary.html         术语表（六十余条中英对照）
├── reading.html          参考书目（导论 / 专题 / 理论三层）
├── lessons/
│   ├── 01-from-viewing-to-reading.html
│   ├── 02-the-shot.html
│   ├── 03-mise-en-scene.html
│   ├── 04-light-and-color.html
│   ├── 05-movement-and-time.html
│   ├── 06-editing.html
│   ├── 07-sound.html
│   ├── 08-narrative.html
│   ├── 09-genre-and-auteur.html
│   ├── 10-theory-toolkit.html
│   ├── 11-shot-by-shot.html
│   └── 12-writing-criticism.html
├── assets/
│   ├── css/style.css     全站样式（一份，无预处理器）
│   ├── js/main.js        移动端导航、阅读进度条、目录高亮、左右键翻页
│   └── img/cover.jpg     首页头图
├── .nojekyll             让 GitHub Pages 跳过 Jekyll 处理
└── README.md
```

所有页面均为手写 HTML，链接一律使用相对路径，因此在 `https://<user>.github.io/<repo>/` 这样的子路径下也能正常工作。

## 本地预览

```bash
cd film-appreciation-course
python3 -m http.server 8000
# 打开 http://localhost:8000
```

直接双击 `index.html` 也能看，但用本地服务器更接近线上环境。

## 部署到 GitHub Pages

本仓库已经配置好 `.github/workflows/pages.yml`：每次推送到 `main` 会自动构建并发布到 GitHub Pages，**不需要 gh-pages 分支，也不需要手动上传**。

首次使用需要打开一次开关（GitHub 的权限限制，必须由仓库所有者操作）：

1. 打开 `https://github.com/<你的用户名>/film-appreciation-course/settings/pages`
2. *Build and deployment → Source* 选择 **GitHub Actions**
3. 回到 *Actions* 页面，重跑一次 `Deploy course site to GitHub Pages`（或随便再推一次提交）

之后站点地址是 `https://<你的用户名>.github.io/film-appreciation-course/`。

> 工作流里的 `actions/configure-pages` 带 `enablement: true`，在有管理员权限的令牌下可以自动开启 Pages；用默认的 `GITHUB_TOKEN` 通常会因权限不足失败，因此第 1 步的手动开关不可避免。

### 本地首次推送（如果需要重建仓库）

```bash
cd film-appreciation-course
git init -b main
git add .
git commit -m "课程初版：十二讲 + 片单 + 术语表 + 书目"
git remote add origin git@github.com:<你的用户名>/film-appreciation-course.git
git push -u origin main
```

## 内容约定

- 每一讲的写法固定为：**核心问题 → 概念与术语 → 片例分析 → 练习 → 检查清单**。新增一讲时沿用这个结构，左侧目录会自动生成编号。
- 术语首次出现时给出中文 + 英文，与 `glossary.html` 保持一致。
- 片例只做短片段分析，具体时长与时间码在文中标注为“以你手上的版本为准”的地方，是刻意保留的：不同版本（修复版、删减版、不同帧率）会有差异，写死反而会错。
- 新增页面时复制任一讲义页，改 `<title>`、`<h1>`、正文与上下篇链接；相对路径用 `../`。

## 授权

课程文字采用 **CC BY-NC-SA 4.0** 授权：署名、非商业性使用、相同方式共享。用于课堂教学无需额外申请。
