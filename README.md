# 如何看懂一部电影 · 学院派电影鉴赏十二讲

一个纯静态课程站点，无构建步骤、无外部依赖（字体走系统衬线栈），可直接推到 GitHub Pages。

## 目录结构

```
.
├── index.html            课程首页（含十二讲课程地图）
├── syllabus.html         教学大纲（目标 / 十二讲一览 / 作业与评分）
├── films.html            分讲片单（每讲三部必看 + 华语参照系）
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

```bash
cd film-appreciation-course
git init -b main
git add .
git commit -m "课程初版：十二讲 + 片单 + 术语表 + 书目"

# 在 GitHub 上新建同名空仓库后：
git remote add origin git@github.com:<你的用户名>/film-appreciation-course.git
git push -u origin main
```

推送完成后，进入仓库 **Settings → Pages**，把 *Source* 设为 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存。一两分钟后站点在 `https://<你的用户名>.github.io/film-appreciation-course/` 上线。

如果想让仓库根路径直接可用（`https://<你的用户名>.github.io/`），把仓库命名为 `<你的用户名>.github.io` 即可。

## 内容约定

- 每一讲的写法固定为：**核心问题 → 概念与术语 → 片例分析 → 练习 → 检查清单**。新增一讲时沿用这个结构，左侧目录会自动生成编号。
- 术语首次出现时给出中文 + 英文，与 `glossary.html` 保持一致。
- 片例只做短片段分析，具体时长与时间码在文中标注为“以你手上的版本为准”的地方，是刻意保留的：不同版本（修复版、删减版、不同帧率）会有差异，写死反而会错。
- 新增页面时复制任一讲义页，改 `<title>`、`<h1>`、正文与上下篇链接；相对路径用 `../`。

## 授权

课程文字采用 **CC BY-NC-SA 4.0** 授权：署名、非商业性使用、相同方式共享。用于课堂教学无需额外申请。
