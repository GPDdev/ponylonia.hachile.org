# The Ponylonia Project 展示站

<div align="center"><img alt="HTML, CSS and JavaScript" src="https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JavaScript-static-263a3b"><img alt="GitHub Pages" src="https://img.shields.io/badge/hosting-GitHub%20Pages-172c35"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-ae7b35"></div>

[访问网站](https://ponylonia.hachile.org/) | [Ponylonia 项目仓库](https://github.com/GPDdev/Ponylonia)

## 目录

- [项目介绍](#项目介绍)
- [本地预览](#本地预览)
- [维护内容](#维护内容)
- [检查与发布](#检查与发布)
- [参与贡献](#参与贡献)
- [许可证](#许可证)

## 项目介绍

Project Ponylonia 探索一个涵盖学业、生活和网络社交的个人“穿越系统”，从 QQ Bot 出发，设想未来能协调设备、网站、社交媒体、邮箱与项目的小马伙伴。

本仓库是它的静态展示网站，呈现当前 Bot、未来愿景、作为个人展示部分的 The Hachile Project，以及两部灵感作品的链接。这里不包含 Bot 后端，也不提供智能体 API。

页面采用暖白纸面、深蓝星空和原创双翼星图，适配桌面及手机。所有内容和导航无需 JavaScript；JavaScript 只用于复制 QQ 号码，复制失败时会提示手动复制。

- Ponylonia Bot QQ：**2717887212**
- The Ponylonia Project 交流群：**291927355**

> [!NOTE]
> 页面中的设备协调、API 对接和 AI 眼镜是未来愿景，不表示这些能力已经实现。

## 本地预览

无需安装前端依赖或运行构建。安装 Python 3 后：

```sh
git clone https://github.com/GPDdev/ponylonia.hachile.org.git
cd ponylonia.hachile.org
python -m http.server 8000 --bind 127.0.0.1
```

浏览器访问 [localhost:8000](http://localhost:8000/)。也可使用其他静态 HTTP 服务。

Clipboard API 在 HTTPS 或 localhost 安全上下文中启用；不支持时隐藏复制按钮，号码仍可选中复制。这个功能不需要 QQ 登录或任何密钥。

## 维护内容

| 文件 | 用途 |
| --- | --- |
| `index.html` | 文案、章节、QQ 号码、站点入口和页面元信息 |
| `style.css` | 颜色、字体、桌面/手机布局、焦点样式和减少动态效果设置 |
| `app.js` | QQ 号码复制及成功/失败反馈 |
| `assets/ponylonia-sky.svg` | 本站原创星空双翼插图 |
| `assets/favicon.svg` | 本站原创图标 |
| `CNAME` | GitHub Pages 自定义域名 |
| `HANDOFF.md` | 最近一次复杂修改的交接与验收状态 |

修改号码时，同步更新可见文字、按钮的 `data-copy` 和 `aria-label`。保持现有章节 ID，避免破坏页内链接。

更新项目介绍时，保留 Project Ponylonia 包含 The Hachile Project 的关系，并区分当前能力和未来设想。站群目录及灵感作品均使用普通链接，无第三方嵌入、追踪或远程字体依赖。

## 检查与发布

提交前运行基本检查：

```sh
node --check app.js
git diff --check
```

再通过浏览器检查：

- 桌面、平板和手机没有横向溢出，插图和号码正常显示。
- 导航能到达相应章节，四个主要站点及其他外链保持正确。
- 两个复制按钮复制正确号码；拒绝剪贴板权限时显示可操作的提示。
- 使用 Tab 能看到焦点，并通过“跳到正文”进入主内容。
- 禁用 JavaScript 后，内容与链接仍然完整；减少动态效果设置下关闭平滑滚动和过渡。

GitHub Pages 使用 `main` 分支根目录，`CNAME` 为 `ponylonia.hachile.org`。推送后在仓库 Actions 查看 Pages 构建，并核对正式域名上的页面。此静态站无需构建脚本或环境变量。

按 Hachile 站群约定，网站更新还需将同一版本的更新日志同步到 [Home](https://github.com/GPDdev/home.hachile.org) 和 [Site](https://github.com/GPDdev/site.hachile.org)，不重复增加版本。

## 参与贡献

欢迎通过 Issue 或 Pull Request 提交问题与改进。修改视觉时保留既有内容和站点链接，并附桌面、手机预览及实际执行的检查。不要将计划中的功能写成已实现功能。

## 许可证

本站源代码与原创 SVG 采用 [MIT License](LICENSE)。MIT 许可不授予第三方作品、名称或商标的权利；两部灵感作品仅作为外部链接保留。
