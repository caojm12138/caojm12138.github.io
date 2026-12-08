# caojm12138.github.io

本仓库通过 GitHub Pages 发布个人主页，并托管 Obsidian GSync 插件使用的 Google 登录回调页。[访问个人主页](https://caojm12138.github.io/)

## 个人知识库同步

**回调页是个人 Obsidian 知识库同步的关键依赖。** 首次连接 Google 账号或需要重新授权时，GSync 要通过这个固定地址接收授权结果，才能开始或恢复同步。[线上回调页](https://caojm12138.github.io/callback.html)

在 Obsidian 的 GSync 设置中发起 Google 登录后，浏览器会打开回调页。页面通过 `obsidian://gsync-auth` 将原始 `state` 和授权码（`code`）或错误信息（`error`）传回 GSync。如果 `state` 中包含知识库名称，页面也会通过 `vault` 参数传回该名称。若浏览器没有自动打开 Obsidian，可点击页面上的“返回 Obsidian”。

## 维护与发布

- 个人主页由 [index.html](index.html) 提供。调整首页时，请保留站点根目录的 [callback.html](callback.html)，以便已配置的 Google 回调地址持续可用。
- 修改回调逻辑后，可从 GSync 设置发起一次登录，确认授权结果能返回对应的知识库。
- 改动推送到 `main` 后，GitHub Pages 会自动部署。[查看部署记录](https://github.com/caojm12138/caojm12138.github.io/actions)
