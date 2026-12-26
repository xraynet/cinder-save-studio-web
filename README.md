# Cinder 存档工坊 2.0 · 网页版

[中文](README.md) | [English](README.en.md)

[![在线使用](https://img.shields.io/badge/GitHub%20Pages-在线使用-ffb17c?logo=github)](https://xraynet.github.io/cinder-save-studio-web/)
[![解锁限制模式](https://img.shields.io/badge/%3Funlock-解锁限制模式-ff805f)](https://xraynet.github.io/cinder-save-studio-web/?unlock)
[![GitHub stars](https://img.shields.io/github/stars/xraynet/cinder-save-studio-web?style=social)](https://github.com/xraynet/cinder-save-studio-web/stargazers)
[![访问计数](https://count.getloli.com/get/@xraynet-cinder-save-studio?theme=rule34)](https://xraynet.github.io/cinder-save-studio-web/)

- **在线使用（中文）**：<https://xraynet.github.io/cinder-save-studio-web/>
- **英文界面**：<https://xraynet.github.io/cinder-save-studio-web/?lang=en>
- **解锁限制模式**：<https://xraynet.github.io/cinder-save-studio-web/?unlock>
- **仓库**：<https://github.com/xraynet/cinder-save-studio-web>
- **原版 APK 备份**：[Cinder-Save-Studio-2.0.apk](apk/Cinder-Save-Studio-2.0.apk)（安卓原版应用备份，版权归原作者所有）
- **名字字符与称号对照表备份**：[Project Cinder 1.01 名字字符与称号对照表.xlsx](<reference/Project Cinder 1.01 名字字符与称号对照表.xlsx>)
- **多平台实现与支持（PC / Android / iOS）**：[PLATFORMS.md](PLATFORMS.md)

[Project Cinder](https://niceapi.net/) 存档的检查、修复、编辑与另存工具。

**支持范围**：本编辑器支持 **Cinder 导出的存档**（Cinder 游戏原始导出通常命名为 `Cinder-Save-*.bin`，例如 `Cinder-Save-3.bin`；也支持 `.cindergarage` / `.cinderrescue` / 本地 `.cgp` 车库；通过游戏「资源管理 → 存档管理」导出和导入，带存档校验，修改后的副本不一定可用，以游戏实测为准），以及 **RE3DX+、NX3DX+、Super3DX+ 的明文 garage**（`garage` / `garage1` / `.txt` / `.garage`，也支持无扩展名文件；流程是从游戏存档目录提取未加密的 garage 源文件 → 用本编辑器修改并另存 → 替换回存档目录中的 garage 源文件；明文按宽松文本模式处理，不执行 Cinder 校验、保留未知行并继续输出明文，修改是否可用以游戏实测为准）。

本 Web 版存档编辑器基于安卓原版 APK **Cinder-Save-Studio-2.0** 制作：界面、文案与全部校验/修复逻辑与原版一致，**零依赖、无构建步骤、无后端**，直接托管在 GitHub Pages 即可使用。原版 APK 备份见 [`apk/Cinder-Save-Studio-2.0.apk`](apk/Cinder-Save-Studio-2.0.apk)。

所有解析、修改和写出都在你的浏览器本机完成，存档不会被上传到任何地方。页面不发起任何网络请求（CSP 已禁止 `connect-src`），唯一的例外是起始页的访问计数图片（`count.getloli.com`，`img-src` 仅额外放行该域名）以及你手动点击的 GitHub 仓库 / Star 外链。

## 目录

- [Web 版与原版 APK](#web-版与原版-apk)
- [署名与致谢](#署名与致谢)
- [推荐 RE3DX+ 分支](#推荐-re3dx-分支)
- [免责声明（万代南梦宫）](#免责声明万代南梦宫)
- [在线使用](#在线使用)
- [部署到 GitHub Pages](#部署到-github-pages)
- [目录结构](#目录结构)
- [使用流程](#使用流程)
- [解锁限制模式（`unlock`）](#解锁限制模式unlock)
- [完整存档文本输入框模式](#完整存档文本输入框模式)
- [明文 garage 文本（RE3DX+ / Super3DX+ / NX3DX+）](#明文-garage-文本re3dx--super3dx--nx3dx)
- [浏览器支持与两种文件模式](#浏览器支持与两种文件模式)
- [与原版一致的行为说明](#与原版一致的行为说明)
- [本地预览](#本地预览)
- [声明](#声明)

## Web 版与原版 APK

本 Web 版存档编辑器基于原版安卓 APK **Cinder-Save-Studio-2.0** 制作（原版 APK 备份：[`apk/Cinder-Save-Studio-2.0.apk`](apk/Cinder-Save-Studio-2.0.apk)），核心解析、校验、修复与编辑逻辑与原版保持一致。

相比原版 APK，Web 版新增：

- **纯静态网页运行**：免安装、零依赖、无构建步骤、无后端，所有解析与写入都在浏览器本地完成，可直接托管在 GitHub Pages，桌面与手机浏览器均可使用。
- **中英双语界面**：页头语言切换按钮，也支持 `?lang=en` / `?lang=zh` 直接指定语言。
- **解锁限制模式**：访问时加 `?unlock`，或在起始页 / 车辆总览页快速连点车图 10 次；解锁后动力与操控各可在 0–24 自由设置，只读战绩也可编辑（Cinder 存档有校验机制，修改后通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准）。
- **称号选择器与筛选**：内置 5,200 条称号数据（编号 0–5199，来自《Project Cinder 1.01 名字字符与称号对照表》），支持按中文显示名 / 日文原名 / 编号搜索、筛选、显示更多、还原与手动输入。
- **车卡姓名编辑（256 字符表）**：车辆总览 → 高级编辑 → **车卡姓名**。数据来自对照表「名字字符」（0–255），5 个槽位不足自动补 `-1`；支持直接输入英文 / 数字 / 全角字符 / 假名（自动转换编码，支持半角规范化与浊点合成，如 `カ゛` → ガ、`ｶﾞ` → ガ、`R` → Ｒ），也可按片假名 / 平假名 / 字母 / 数字 / 符号 / 其他分类点选 256 个字符，点槽位可替换指定位置，并实时预览 `name` 编码；不支持的字符或超过 5 个字符会提示并禁止确认，核对页会列出姓名与 `name` 编码差异。
- **完整存档文本手动编辑模式**：可直接编辑整份车库文本，应用前逐行核对差异（行级 diff）。
- **支持修改明文 garage 源文件**：支持 **RE3DX+、NX3DX+、Super3DX+ 的明文 garage**（`.txt` / `.garage` / 无扩展名 `garage` / `garage1`，UTF-8 车库文本）。使用流程与 Cinder 存档不同：从游戏存档目录提取未加密的 `garage` / `garage1` 源文件（不是通过游戏「导出存档」），用本编辑器修改并另存新文件，再把输出文件替换回存档目录中的 garage 源文件（如游戏要求固定文件名，请改回原名，例如 `garage1`）。明文车库采用**宽松文本模式**：不执行 Cinder 存档校验（不校验车型表、附属记录与校验和），按原文本修改已知字段、原样保留其他行，支持里程 / 战绩 / 称号 / 姓名 / 马力操控调校（解析 `tune` / `sttune`），**备份与另存仍输出明文并按「原文件名-时间戳」命名**（不转 `.cindergarage` 整包；Cinder 格式仍保持原有 `Cinder-Original` / `Cinder-Recovered` 命名不变），修改是否可用以游戏实测为准。
- **页头与起始页附加功能**：GitHub 仓库图标与 Star 按钮、访问计数器、署名与声明弹层。

## 署名与致谢

| 项目 | 作者 | 说明 |
| --- | --- | --- |
| 原项目 [**RE3DX+**](https://github.com/Allannn-sudo)（已下架） | [**高桥凉介のFC**](https://space.bilibili.com/1195339737)/[**Allannn-sudo**](https://github.com/Allannn-sudo) | WMMT3DX+ 移植项目，已下架 |
| 现分支 [**Project Cinder**](https://niceapi.net/)（WMMT3DX+ 的 Recomp Mobile Port Project） | [**ARX**](https://github.com/ARX233) | RE3DX+ 的后续继任维护分支之一；包含 Cinder 游戏及存档编辑器 |
| [**Cinder 存档工坊 2.0 · 网页版**](https://xraynet.github.io/cinder-save-studio-web/)（Save Editor Web） | [**Sonic**](https://space.bilibili.com/3645643)/[**xraynet**](https://github.com/xraynet) | 本仓库的 Web 版存档编辑器实现 |

- [**Project Cinder**](https://niceapi.net/) 是由 [**ARX**](https://github.com/ARX233) 制作的 WMMT3DX+ 的 Recomp Mobile Port Project；原项目 [**RE3DX+**](https://github.com/Allannn-sudo) 已下架，[**Cinder**](https://niceapi.net/) 是 [**RE3DX+**](https://github.com/Allannn-sudo) 的后续继任维护分支之一。
- 原 [**RE3DX+**](https://github.com/Allannn-sudo) 项目作者为 [**高桥凉介のFC**](https://space.bilibili.com/1195339737)/[**Allannn-sudo**](https://github.com/Allannn-sudo)。
- [**Cinder**](https://niceapi.net/) 游戏及存档编辑器由 [**ARX**](https://github.com/ARX233) 制作；本仓库的 [**Save Editor Web**](https://github.com/xraynet/cinder-save-studio-web) 版由 [**Sonic**](https://space.bilibili.com/3645643)/[**xraynet**](https://github.com/xraynet) 实现。

## 推荐 RE3DX+ 分支

本项目存档格式与校验基于 RE3DX+ / Project Cinder 实现；编辑器支持 **Cinder 导出的存档**（游戏导出 / 导入，带校验，修改后不一定可用），以及 **RE3DX+、NX3DX+、Super3DX+ 的明文 garage**（从存档目录提取 garage 源文件，修改并另存后替换回源文件，不走 Cinder 校验，详见「明文 garage 文本」）；其他基于 RE3DX+ 的分支版本具体兼容性请自行测试。

- 推荐一个 RE3DX+ 开源分支：**[Super3DXPlus](https://github.com/smolderyguest/Super3DXPlus)**，作者 **[smolderyguest](https://github.com/smolderyguest)**，仓库地址：<https://github.com/smolderyguest/Super3DXPlus>。
- 推荐分支：**[NX3DX+](https://nova-net.work/)**，作者 **a_lexis**、**[Nxy](https://github.com/Tira-tw)**。

## 免责声明（万代南梦宫）

本项目为非官方粉丝项目，与株式会社万代南梦宫娱乐（Bandai Namco Entertainment Inc.）及其关联公司**无任何关联，未获其授权或认可**。Wangan Midnight（湾岸ミッドナイト）、WMMT 等相关名称、商标、游戏内容及角色版权归万代南梦宫及各自权利人所有。本项目不包含游戏本体、ROM 或商业素材，仅供学习研究与存档维护使用，请勿用于商业用途，并请支持正版游戏。若相关权利人认为内容不当，请联系删除。

## 在线使用

直接打开 <https://xraynet.github.io/cinder-save-studio-web/> 即可使用；需要解锁限制模式时访问 <https://xraynet.github.io/cinder-save-studio-web/?unlock>，或在起始页 / 车辆总览页快速连点车图 10 次打开开关（详见下方「解锁限制模式」）。

页面支持中文 / English 两种界面：点页头语言按钮（英文界面显示「中」，中文界面显示「EN」）即可切换并记住选择，也可以在地址后加 `?lang=en` 或 `?lang=zh` 直接指定。

页面右上角有 GitHub 仓库图标与 Star 按钮，起始页底部有本站访问计数器（`count.getloli.com` 的 `rule34` 主题，与 README 顶部的计数器共用同一个计数 ID `xraynet-cinder-save-studio`）；起始页底部还有「署名与声明」按钮，可随时查看项目署名与免责声明。

## 部署到 GitHub Pages

1. 新建一个仓库（公开或私有均可，Pages 可用性取决于你的账号套餐），把本目录下的全部文件推送到 `main` 分支：

   ```
   index.html
   studio.css
   studio.js
   i18n.js
   bridge.js
   cinder.js
   titles.js
   namechars.js
   skyline.svg
   favicon.svg
   .nojekyll
   .github/workflows/pages.yml
   apk/Cinder-Save-Studio-2.0.apk
   README.md / README.en.md / PLATFORMS.md（可选）
   ```

   > 用 `git push` 上传最省事。若在网页端拖拽上传，请确认隐藏文件 `.nojekyll` 和 `.github/workflows/pages.yml` 也一并提交（网页端可能忽略点开头的文件，缺了它们页面仍能部署，只是不会自动工作流部署）。

2. 打开仓库 **Settings → Pages**，把 **Build and deployment → Source** 选为 **GitHub Actions**。
3. 推送到 `main` 后，`.github/workflows/pages.yml` 会自动上传整站并部署；也可以在 **Actions** 页手动运行 *Deploy to GitHub Pages*。
4. 部署完成后访问 `https://<你的用户名>.github.io/<仓库名>/`。

> 不想用 Actions？把 Source 改成 **Deploy from a branch** 并选择 `main` 分支根目录也可以，`.nojekyll` 会阻止 Jekyll 处理这些文件。

## 目录结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面骨架、CSP（仅额外放行 `count.getloli.com` 计数图片）、按顺序加载六个脚本 |
| `studio.css` | 原 APK 的样式表 + 网页版追加的 GitHub / Star / 语言切换 / 计数器 / 署名弹层 / 称号选择器 / 车卡姓名编辑器 / 完整文本编辑与核对差异样式 |
| `studio.js` | 原 APK 的前端界面脚本（在上面增加了「解锁限制」开关：`?unlock` 路由参数 / 连点车图 10 次、解锁后的调校控件与战绩编辑入口，以及页头 GitHub 仓库 / Star 链接、语言切换按钮、起始页访问计数器、署名与声明弹层、称号选择器与筛选、车卡姓名编辑器、完整存档文本输入框模式） |
| `titles.js` | 称号数据库（5,200 条，编号 0–5199 全覆盖；数据来自《Project Cinder 1.01 名字字符与称号对照表》「称号对照」，含简体中文模式显示名与日文原文），纯本地静态数据，供称号选择器筛选 |
| `namechars.js` | 名字字符表（256 个字符，编号 0–255；数据来自《Project Cinder 1.01 名字字符与称号对照表》「名字字符」，含类别与半角别名），供车卡姓名编辑器转换与字符选择器使用 |
| `i18n.js` | 网页版中英双语词典与 DOM 翻译：页头语言切换、`?lang=en/zh`、界面文案与引擎提示的英文译文 |
| `bridge.js` | 复刻安卓版 `RescueActivity` 的界面协议与状态机，并把文件读写接到浏览器；含姓名编辑、完整文本应用与核对页逐行差异 |
| `cinder.js` | 存档引擎：整包/单文件/明文 garage 解析编码、Cinder 游戏格式校验与自动修复、明文宽松文本模型、编辑调校与车卡姓名、完整文本重建与核对另存 |
| `apk/Cinder-Save-Studio-2.0.apk` | 安卓原版 Cinder-Save-Studio-2.0 的 APK 备份（版权归原作者所有） |
| `reference/Project Cinder 1.01 名字字符与称号对照表.xlsx` | 《Project Cinder 1.01 名字字符与称号对照表》原始表格备份（`titles.js` / `namechars.js` 的数据来源） |
| `skyline.svg` / `favicon.svg` | 车辆插图素材 / 站点图标 |
| `.nojekyll` | 关闭 Jekyll 处理 |
| `.github/workflows/pages.yml` | GitHub Pages 自动部署工作流 |
| `README.md` / `README.en.md` | 中文 / 英文说明文档 |
| `PLATFORMS.md` | PC / Android / iOS 多平台实现、文件 API 分流、兼容边界与验证状态（中英双语） |

## 使用流程

1. **Cinder 存档**：在游戏启动器打开「资源管理 → 存档管理」，导出需要处理的槽位。Cinder 游戏原始导出的存档通常命名为 **`Cinder-Save-*.bin`**（例如 `Cinder-Save-3.bin`，本编辑器可直接打开）；普通导出失败时，用原设备的修复功能或「只读救援导出」得到 `.cinderrescue`。**明文 garage**：直接从游戏存档目录提取已有的 `garage` / `garage1` 源文件（不是通过游戏导出，也不是 `.cindergarage` 整包）；选择器不再按扩展名过滤，无扩展名文件也会显示，选择其他无关文件时会在打开后提示无法识别。
2. 打开本页面，点右上角文件夹或底部 **选择存档文件** 选择该文件。页面会显示车辆清单、里程状态、可修复项或异常项。明文 garage 走宽松文本模式，只包含车库文本，没有计时成绩、车卡选择、剧情凭据或化身历史；不执行 Cinder 存档校验，另存仍输出明文并按「原文件名-时间戳」命名（不转 `.cindergarage` 整包）。
3. 可以：
   - **手动修改** 车辆里程、对战场次、已完成章节；**称号**点开后是选择器，可按中文显示名 / 日文原名 / 编号筛选并从 5,200 个已收录称号中点选（选中项高亮、可还原原档），也可切到「手动输入编号」填写任意 0–32,766 的编号；
   - **性能调校** 在 34 点总预算、单项 24 点上限内重新分配动力与操控；
   - **车卡姓名**（车辆总览页「高级编辑」）点开后可直接输入姓名（自动按 256 字符表转换为 `name` 编码，支持英文 / 数字 / 全角 / 假名与浊点合成）或点选字符选择器，5 个槽位不足自动补 `-1`，可点选槽位替换、退格、清空与还原原档，实时查看 `name` 编码；
   - **完整存档文本**（车辆总览页「高级编辑」）打开单行输入框模式，可直接编辑整份车库文本（UTF-8），手动修改任意字段（包括直接改 `name` 编码），见下文；
   - 车辆里程异常时点 **处理异常数值** 逐项填写合法值。
4. 点 **核对修复并另存** 查看将要写入的变动；Cinder 存档先点 **先备份原件** 保存一份原始文件，再点 **另存可导入副本**，在确认框点 **确认另存**，选择一个新的空文件名。明文 garage 不是加密整包，核对页会直接提供 **另存明文副本**，无需先做备份即可另存（原档不会被修改）。
5. 桌面浏览器回读校验通过（或降级模式确认已触发下载）后即完成。**Cinder 存档**：把新副本用游戏的「导入存档」导入空位（Cinder 存档有校验机制，修改后导入不一定可行，以游戏实测为准）。**明文 garage**：把刚才另存的文件替换回游戏存档目录中的 garage 源文件（必要时改回原名，例如 `garage1`），再启动游戏核对车辆与进度；修改是否可用以游戏实测为准。

> **文件名说明**：Cinder 游戏原始导出的存档通常命名为 `Cinder-Save-*.bin`（如 `Cinder-Save-3.bin`）；本编辑器另存时，原件备份命名为 `Cinder-Original-<时间戳>.cindergarage`，可导入副本命名为 `Cinder-Recovered-<时间戳>.cindergarage`（救援副本保留 `.cinderrescue` 扩展名），导入游戏时选择后者。

## 解锁限制模式（`unlock`）

> **重要说明**：**Cinder 存档**自带校验机制，解锁功能对 Cinder 存档所做的修改（尤其是超出原版范围的调校数值、`tune`/`sttune` 行改写、只读战绩改动等）**通过游戏导入不一定可行**，能否被游戏接受请**自行测试**。**明文 garage**（RE3DX+ / NX3DX+ / Super3DX+）不是 Cinder 存档导出/导入流程，而是从存档目录提取 garage 源文件，修改并另存后**替换回 garage 源文件**，不经过 Cinder 整包校验，修改是否可用以游戏实测为准。因修改导致的导入失败、回档或其他后果需自行承担，本文档与工具不再另行说明或保证。

默认与原版一致（严格限制）。有三种方式打开/关闭「解锁限制」开关：

- 地址后加 `?unlock`（`?unlock=1` 也可以；`?unlock=0` 显式关闭）；
- 在起始页或车辆总览页 **1.5 秒内快速连点车图 10 次**（每次间隔不超过 0.9 秒）切换开/关：未解锁时每点一次车图都会显示「🔒（x/10）」进度（停顿超过 1.5 秒进度清零），满 10 次后页面弹出「已解锁限制 / 已恢复标准限制」提示；
- 再连点 10 次即可关闭。

解锁后开放的内容：

| 项目 | 原版（默认） | 解锁限制后 |
| --- | --- | --- |
| 动力 / 操控点数 | 每项 0–24 且合计不超过 34，必须等于原车总点数（完整调校车恒为 `动力 + 操控 = 34`、动力 ≥ 10） | 动力、操控各自 0–24 任意设置：可 **24+24（改满）**，也可 **0+0（改空）**；调校页滑条直接 0–24，不再联动 |
| 对战星数 | 只读 | 可编辑（0–999,999），入口在「其他数值 → 战绩记录」 |
| 连胜记录 | 只读 | 可编辑（0–32,766） |
| 对战胜场 | 只读 | 可编辑（0–2,147,483,647） |
| 里程 / 场次 / 章节 / 称号 | 可编辑，上限不变 | 上限不变（仍为 16,777,215 / 999,999 / 5,009 / 32,766） |
| 完整存档文本 | 可编辑，文本须通过游戏标准格式校验 | 可写入超出原版格式的文本，按解锁结构校验（仍受整包/附属记录归属校验约束） |

实现细节与注意点：

- **完整调校车（`tune 1 动力` 行）写成 `tune` 行放不下的组合时**（例如 24+24、0+0、动力 10 以下）：原档已有 `sttune` 行的（真实存档里每辆车基本都有），会删除 `tune` 行并改写 `sttune 动力 操控 原第三参数`；原档没有 `sttune` 行的，把 `tune` 行改写为 `sttune 动力 操控 0 车名`。仍是 `tune` 能表达的组合（如 24+10）则沿用原版写 `tune 1 24`。
- **校验差异**：解锁后仍校验整包结构、FNV 校验、计时成绩、车卡选择、附属记录（化身历史 / 剧情凭据 / 奖励确认 / 车辆音量）归属与回读一致性；但车位超出原版范围的数值（`sttune` 合计超过 34、`tune` 动力低于 10 等）**不再通过 `librescue.so` 的游戏标准格式校验**，核对页会明确写出「已按解锁限制模式保留超限数值，未通过游戏标准格式校验…导入前请自行确认」。只改战绩且在上表范围内时，副本仍然完整通过游戏标准校验。
- **24/24 实测说明**：**Cinder 存档改为 24/24 后通过游戏「导入存档」时校验不通过**；Super3DX+ 与 NX3DX+ 的明文 garage 样本实测可以改 24/24（写为 `sttune 24 24 0` 并移除原 `tune` 行），导出后替换回 garage 源文件，是否可用以游戏实测为准。
- 解锁状态下关闭开关：未另存的战绩改动会被放弃（恢复只读）；若动力/操控当前超出原版限制，点「核对修复并另存」会被原版规则拦下并提示「动力、操控或总点数不符合车辆的调校限制。」，进入调校页重置或重新分配即可。
- 开关状态不写入存档文件，也不会跨刷新保存（由 `?unlock` 或连点车图重新打开）。

## 完整存档文本输入框模式

- 入口：车辆总览页「高级编辑 → 完整存档文本 → 手动编辑」（标准模式与解锁模式都可用）。
- 输入框载入整份车库文本（UTF-8，每行一条记录，例如真实存档中的 `name 135 146 145 -1 -1`、`own …`、`ctitle …`），顶部显示行数、字符数与「已修改 / 未修改」状态；未修改或空文本时「应用文本」禁用，右上角「重置」可还原为进入时的文本。
- 点 **应用文本** 后进入核对页，逐行列出相对原始存档的「文本改动」（红色 `-` 原行、绿色 `+` 新行），随后按流程写出并回读验证：Cinder 存档走「先备份原件 → 另存可导入副本」，明文 garage 则无需备份、直接 **另存明文副本**；其余区段（计时、车卡选择、附属记录）保持原样并重算整包校验。明文 garage 下同样可用完整文本编辑，核对后**原样输出明文文本**，不执行 Cinder 校验。
- 标准模式下文本仍须通过游戏标准格式校验；解锁模式下允许写入超出原版格式的文本（例如超上限的连胜/胜场），核对页会显示解锁结构校验提示。
- **Cinder 存档**有校验机制，手动修改文本后通过游戏导入不一定可行；**明文 garage** 手动修改后另存并替换回存档目录中的 garage 源文件，可用性以游戏实测为准。修改前请保留原档与备份。

## 明文 garage 文本（RE3DX+ / Super3DX+ / NX3DX+）

> **使用方式（替换源文件）**：明文 garage 与 Cinder 存档的流程不同——从游戏存档目录提取未加密的 `garage` / `garage1` 源文件（不需要通过游戏「导出存档」），用本编辑器修改并另存明文副本，再把输出文件**替换回存档目录中的 garage 源文件**（必要时删除或重命名原文件，把副本改回原名，例如 `garage1`）。不走游戏内「导入存档」，也不执行 Cinder 整包校验；修改是否可用以游戏实测为准。

- 支持的输入：`.txt`、`.garage`，或无扩展名的 `garage` / `garage1` 等纯文本文件（UTF-8）；会按首条已知命令（`gearbox`、`option`、`name`、`own`、`tune`、`sttune`、`cstar`、`cstory`、`ctitle`、`cname`、`cused`、`ckey`、`cbonus`、`ccheck`、`cdress`、`cplays` 等）自动识别。
- **宽松文本模式（不走 Cinder 校验）**：不校验车型表（如 Super3DX+ 的故事对手车型 `Devil Z` 等可直接读取）、不校验重复/附属记录、不校验 FNV/整包校验和；只解析并修改可安全理解的 `name`、`own`、`cstar`、`cstory`、`ctitle` 行，其他行（包括 `cname` / `cused` / `ckey` / `cbonus` / `ccheck` / `cdress` / `cplays`、故事对手 `tune 0 24 …` / `sttune …` 等）逐行原样保留。
- 可编辑内容：里程、对战场次、已完成章节、称号、车卡姓名、性能调校（马力 / 操控）、完整存档文本；解锁限制模式下还可修改只读战绩（对战星数、连胜、胜场，写回 `cstar` / `ctitle`）。性能调校解析该车的 `tune 1 p`（操控 = 34 − 动力）或 `sttune p h`：标准模式保持 34 点总预算与单项 0–24，解锁模式动力/操控可各自 0–24（可 24+24 或 0+0）。标准组合改写 `tune 1 p` 行；解锁下 `tune 1 p` 无法表达的组合（如 24+24、0+0、动力 < 10）改为写 `sttune p h 0` 并移除原 `tune` 行（原档已有 `sttune` 行时原地改写）。没有 `tune` / `sttune` 记录的车辆不显示调校入口，可改用完整文本手改。
- **无需先备份，直接另存**：明文 garage 本身就是未加密的纯文本，核对页直接提供 **另存明文副本**，不再要求先执行「备份原件」；另存只写新文件，不会修改原档。若仍需保留原件副本，可自行复制原文件。
- **导出仍是明文**：备份与另存均保持原文本格式，文件名采用 **「原文件名-时间戳」**（保留原扩展名；如 `garage1-1798347000000`、`garage.txt` → `garage-1798347000000.txt`；Cinder 格式仍保持 `Cinder-Original-<时间戳>` / `Cinder-Recovered-<时间戳>` 不变）。导出保留原始 BOM 与换行风格、保留其他行，不转换为 `.cindergarage` 便携整包，也不声称通过 Cinder 游戏格式校验。
- 已用 Super3DX+ 的 `garage1` 样本验证：可正常打开并显示 2 辆 owned 车辆（`Devil Z`、`NISSAN SKYLINE GT－R [BNR32]`，均为 `tune 1 17` 即 17/17），支持性能调校、修改里程/场次/章节/称号/姓名后导出明文，行数与未知行保持不变；也已用 NX3DX+ 的 `garage1` 样本验证：1 辆 owned 车辆（`NISSAN SKYLINE GT－R [BNR32]`，983.401 km，`tune 1 17`，`ctitle 1025 5 0`），里程/场次/章节/称号/姓名/调校可改，`style`、`gta6story`、`tutseen`、`cmaxi`、`cten`、`cmade`、`cid`、`crace`、`dresspt`、`dressx` 及全部故事对手 `tune` / `sttune` 行原样保留，导出仍为明文；其他分支或自定义 garage 格式请自行测试。
- 明文 garage 只包含车库文本，不含计时成绩、车卡选择、剧情凭据或化身历史；不经过 Cinder 存档导出/导入流程，也没有 Cinder 整包校验。**修改并另存后替换回存档目录中的 garage 源文件，是否可用以游戏实测为准**；请自行备份原 garage 源文件并实测。其中 Super3DX+ 与 NX3DX+ 样本实测可改 24/24，而 Cinder 存档改 24/24 导入时游戏校验不通过。
- **编辑测试范围**：目前仅测试过部分字段与样本，更多修改请自行了解 garage 文本格式，通过「完整存档文本」手动编辑并自行测试。

## 浏览器支持与两种文件模式

> 完整的 PC / Android / iOS 实现方案、支持矩阵与测试状态见 [**PLATFORMS.md**](PLATFORMS.md)。

- **桌面 Chrome / Edge 与 Android Chrome 132+ / WebView 132+ 等支持 File System Access API 的浏览器**：直接读写你选择的文件，行为最接近安卓版——另存前检查目标必须是空文件，写出后回读新副本逐字节比对，备份和另存前会重新读取原件与备份确认未被改动。
- **其他浏览器（Safari、Firefox、旧版 Android 浏览器等）**：自动降级为系统文件选择框读取 + 浏览器下载写出。此时无法回读磁盘上的原件和备份，校验改用首次读入的字节快照；下载文件名形如 `Cinder-Original-<时间戳>.cindergarage` / `Cinder-Recovered-<时间戳>.cindergarage`（明文 garage 则为 `<原文件名>-<时间戳>`，保留原扩展名），请自行确认每次下载到的是新文件。
- **降级与兜底**：如果浏览器暴露了 File System Access API 但选择器调用失败（如内置 WebView 拒绝权限），或句柄读取 / 写入阶段失败（如 Android 文件提供商拒绝访问、源文件被移动、目标写入异常），会自动改用 `input[type=file]` 重新选择或转为浏览器下载，并在提示中说明；降级模式的备份/完成页会明确标注“已发起下载、未回读验证”，并提供 **再次下载备份 / 再次下载副本** 按钮（iOS 与 Android 上优先调用系统分享面板，可存到“文件”或下载目录）。读取超过 3 MiB、取消选择或选择器超时都会释放状态，无需刷新页面；真实原生错误名与消息会保留在「复制诊断摘要」中。

页面也可以直接双击 `index.html` 以 `file://` 打开使用（同样零依赖、零网络请求），但 `file://` 下不支持文件系统 API，会走下载降级模式。

## 与原版一致的行为说明

- 界面文案、错误提示、修复规则、数值边界（里程 0–16,777,215 km、场次上限 999,999、章节上限 5,009、称号上限 32,766、调校 24/24/34 等）、只读保护（对战星数、连胜、胜场、车辆清单）均逐条对照原版 APK 的 Java 代码与 `librescue.so` 的校验函数移植并经离线语料交叉验证。
- 英文界面是网页版新增的翻译（`i18n.js`），不改变任何存档格式、校验规则或默认中文文案；找不到译文的文本会保留中文原文。
- Cinder 格式存档修复结果与原版一样输出便携格式整包；仅含单独车库的 `.cgp` 会提示优先使用完整备份；明文 garage 文本模式则按原文本宽松修改并继续输出明文，不走 Cinder 校验。
- 已知原版怪癖中，**唯一有意修正的一处**：原版安卓 APK 在最终核验时用字符串比较里程（写入时是整数米 `2500000`，重读时按 `BigDecimal` 变成 `2500.000`，两者永不相等），导致手动改里程后一律报「车辆数据不符合预览，已停止。」；网页版改为按十进制数值比较里程，改里程后可以正常另存，其余核验项（车型清单、只读战绩、调校、场次/章节/称号）与原版逐条一致。若你更想要原版行为，把 `cinder.js` 中 `carMatches` 的里程分支改回 `arraysEqual(car.now, other.before)` 即可。

## 本地预览

在仓库目录执行任意静态服务器即可，例如：

```bash
python -m http.server 8000
# 或
npx serve .
```

然后访问 `http://localhost:8000/`（`localhost` 属于安全上下文，File System Access API 可正常使用）。

## 声明

本项目仅为存档修复与学习研究用途，为非官方粉丝项目，与株式会社万代南梦宫娱乐及原游戏发行方无关；Project Cinder、RE3DX+ 及相关游戏内容的权利归各自权利人所有（详见上方「署名与致谢」与「免责声明」）。另存出的新文件未加密，请妥善保管，并始终保留原始存档与备份。

**Cinder 存档**存在校验机制：通过游戏导出/导入的 Cinder 存档（包括「解锁限制」模式下的修改）导入后不一定可用，具体请自行测试。**明文 garage** 不属于 Cinder 导出/导入流程：从存档目录提取 garage 源文件，修改并另存后替换回 garage 源文件，修改是否可用以游戏实测为准。工具与文档不再另行说明或承担由此产生的后果。