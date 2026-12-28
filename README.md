# 搭块成器官网 · GitHub Pages 静态站点

搭块成器是一款安卓手机端积木图形化编程 IDE。本仓库托管官网静态页面、APK 下载说明、更新日志和 Issues 反馈入口。

## 站点地址

- 仓库：https://github.com/SSS520886/dakuai-chengqi-website
- GitHub Pages：https://SSS520886.github.io/dakuai-chengqi-website/
- Issues：https://github.com/SSS520886/dakuai-chengqi-website/issues

## 当前版本事实

- 版本：V0.2.10（versionCode 40）
- 包名：`com.dakuai.chengqi`
- Android API 24 及以上，目标 SDK 34
- APK 大小：1,418,502 字节
- APK SHA-256：`6c4a6054e1af7b76164df5850115829f76dd3cc10d818422880a322ed9ef2283`
- 签名证书 SHA-256：`41e7ffd4d22abd8a31b217901291174ff73850ad4bd3d5c00666c8a202fcc9c3`
- 纯 Java 8 + 原生 Android View；APK 不含 `lib/` 原生库目录
- 当前规则基线：100 个积木、14 种界面元件、九种变量/列表类型

## 功能与边界

当前版本聚焦积木编辑、界面设计、预览检查和工程导出准备。本地独立应用打包、扩展接口、更多元件类型和作品归档展示属于后续规划，不写成已完成功能。

现阶段闭源发布：只提供 APK，不开放源码压缩包、在线源码仓库或二次下载渠道。作品卡片只展示已经归档并通过导入、预览或导出校验的内容。

## 反馈方式

GitHub Pages 只能托管静态文件，不能运行 Node、数据库或自建后端表单。本站不保存留言；Bug、功能建议、作品反馈和安装问题通过公开仓库 Issues 收集。

## SEO 说明

页面已加入标题、描述、robots、Open Graph、canonical、结构化数据、sitemap 和 404 页面。公开 GitHub Pages 仓库允许搜索引擎抓取，但收录时间由搜索引擎决定；上线后可在站长平台提交 sitemap 加速收录。

## 本地预览

```bash
cd dakuai-chengqi-website
python3 -m http.server 8000
```

浏览器打开 `http://localhost:8000/index.html`。

## 后续更新

1. 替换新版 APK，并更新下载页版本号、versionCode、文件大小、SHA-256 和证书摘要。
2. 替换 `assets/data/changelog.json`。
3. 新增截图或已归档作品时，放入 `assets/img/` 并在对应页面引用。
4. 发布前通过本地 HTTP 服务检查导航、下载链接、Issues 入口和日志加载。
