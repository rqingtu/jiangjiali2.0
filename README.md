# lois · 蒋佳丽个人网站

五屏全屏滚动作品集。内容由数据驱动，无构建步骤，本地 HTTP 预览即可。

## 本地预览

```bash
cd "/Users/rongqingtu/Desktop/蒋佳丽个人网站"
python3 -m http.server 8080
```

浏览器打开 http://localhost:8080（项目屏需联网加载 OGL）

## 改内容 / 改样式

| 目的 | 文件 |
|------|------|
| 文案、经历、联系、弹窗 | `js/data/site-data.js` |
| 项目详情与画廊数据 | `js/data/projects-data.js` |
| 全局样式、时间轴、联系区 | `styles.css` |
| 背景 mesh、首屏、画廊 | `css/mesh-bg.css` · `css/lois-hero.css` · `css/circular-gallery.css` |

## 目录结构

```
├── index.html                 # 入口壳（meta / 样式表 / #app / importmap）
├── styles.css                 # 主样式（变量、五屏、组件）
├── css/
│   ├── layout.css             # 顶栏/底栏、内容区
│   ├── mesh-bg.css            # 颗粒渐变背景 + 点击色块
│   ├── lois-hero.css          # 首屏
│   └── circular-gallery.css   # 项目环形画廊
└── js/
    ├── app.js                 # ★ 启动入口
    ├── data/                  # 数据层
    │   ├── site-data.js
    │   └── projects-data.js
    ├── render/                # 视图层（HTML 模板）
    │   ├── index.js           # renderSite
    │   ├── escape.js
    │   ├── chrome.js          # 顶栏/底栏/屏壳
    │   ├── panels.js          # 五屏内容
    │   └── modals.js
    ├── features/              # 交互层
    │   ├── init-site.js       # 导航、reveal、经历、生活照、弹窗
    │   ├── mesh-bg.js         # 点击变色 + 音效
    │   └── projects-gallery.js
    └── lib/
        └── circular-gallery.js  # OGL 画廊引擎
```

## 启动流程

```
app.js
  → renderSite(SITE_DATA)     # 注入 #app
  → initSite()                # DOM 交互
  → initMeshBg()              # 背景点击
  → initProjectsGallery()     # WebGL 画廊
```

## 五屏

| # | id | 大标题 |
|---|-----|--------|
| 1 | lois | lois™ |
| 2 | about | Hi, I'm Jiang Jiali |
| 3 | experience | Work History |
| 4 | projects | Selected Work |
| 5 | contact | Let's Build the Next Hit |

## 部署

推送至 GitHub 后：Settings → Pages → `main` 分支、根目录 `/`。
