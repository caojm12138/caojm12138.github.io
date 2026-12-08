# caojm12138.github.io

本仓库通过 GitHub Pages 发布个人学术主页，并托管 Obsidian GSync 插件使用的 Google 登录回调页。[访问个人主页](https://caojm12138.github.io/)

## 个人主页

主页采用纯静态 HTML / CSS / JavaScript 实现，零外部字体或构建依赖，面向科学计算、波动方程数值模拟与物理信息神经网络（PINNs）等方向展示个人简介、研究方向与代表开源仓库。

- [index.html](index.html)：页面结构与默认英文内容（含顶部导航、Hero 主视觉与二维声波波场图版、关于、研究方向、开源代码与页脚）。
- [assets/style.css](assets/style.css)：温润留白学术排版样式，内置浅色纸面与深色墨夜双主题及桌面/移动端响应式布局。
- [assets/main.js](assets/main.js)：中英文切换（默认英文，通过顶栏 `EN / 中` 切换并本地持久化）、浅/深主题切换、滚动显现与二维声波波场 Canvas 绘制逻辑；如需修改中英文文案，可直接编辑其中的 `COPY` 字典（同时同步更新 [index.html](index.html) 中的默认英文静态文本）。
- [assets/favicon.svg](assets/favicon.svg)：同心波前极简矢量站点图标。

## 个人知识库同步

**回调页是个人 Obsidian 知识库同步的关键依赖。** 首次连接 Google 账号或需要重新授权时，GSync 要通过这个固定地址接收授权结果，才能开始或恢复同步。[线上回调页](https://caojm12138.github.io/callback.html)

在 Obsidian 的 GSync 设置中发起 Google 登录后，浏览器会打开回调页。页面通过 `obsidian://gsync-auth` 将原始 `state` 和授权码（`code`）或错误信息（`error`）传回 GSync。如果 `state` 中包含知识库名称，页面也会通过 `vault` 参数传回该名称。若浏览器没有自动打开 Obsidian，可点击页面上的“返回 Obsidian”。

## 维护与发布

- 个人主页由 [index.html](index.html) 与 `assets/` 目录提供。调整首页或引入新工具时，请始终保留站点根目录的 [callback.html](callback.html)，以便已配置的 Google 回调地址持续可用。
- 本地预览可在仓库根目录运行 `python -m http.server 8765 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8765/`。
- 修改回调逻辑后，可从 GSync 设置发起一次登录，确认授权结果能返回对应的知识库。
- 改动推送到 `main` 后，GitHub Pages 会自动部署。[查看部署记录](https://github.com/caojm12138/caojm12138.github.io/actions)
