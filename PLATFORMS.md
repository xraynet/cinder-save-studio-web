# 多平台实现与支持 / Multi-platform Implementation & Support

[中文](#中文) | [English](#english)

---

## 中文

本页说明 Cinder 存档工坊 2.0 网页版在 PC、Android 与 iOS 上的实现方式、支持范围和验证情况。页面只有一套静态 Web 代码，没有 Android APK 封装、iOS App 封装或后端服务。

**支持输入**：Cinder 导出的存档（游戏原始导出通常命名为 `Cinder-Save-*.bin`，如 `Cinder-Save-3.bin`；也支持 `.cindergarage` / `.cinderrescue` / 本地 `.cgp`；通过游戏「资源管理 → 存档管理」导出/导入，带存档校验，修改后的副本不一定可用，以游戏实测为准），以及 RE3DX+、NX3DX+、Super3DX+ 的明文 garage（`garage` / `garage1` / `.txt` / `.garage`，含无扩展名文件；从游戏存档目录提取未加密的 garage 源文件，修改并另存后替换回该源文件，明文走宽松文本模式、不执行 Cinder 校验，修改是否可用以游戏实测为准）。

### 总体架构

- **托管**：GitHub Pages 上的纯静态站点（HTTPS），入口为 [`index.html`](index.html)，按顺序加载 `cinder.js`、`i18n.js`、`bridge.js`、`titles.js`、`namechars.js`、`studio.js`。
- **本地处理**：存档读取、解析、格式校验、自动修复、编辑、重建与写出都在浏览器内存中完成，存档不会上传。CSP 设置了 `connect-src 'none'`，从机制上禁止页面发起网络请求。
- **唯一外部资源**：起始页的访问计数图片（`count.getloli.com`，`img-src` 单独放行）以及用户手动点击的 GitHub 仓库 / Star 外链。
- **零依赖**：不使用框架、构建工具、WASM 或远程脚本，核心逻辑只用标准 JavaScript 与 Web API。

### 各平台实现

| 平台 | 文件读取 | 文件写出 | 校验方式 | 说明 |
| --- | --- | --- | --- | --- |
| **PC（Windows / macOS / Linux）** | 桌面 Chrome / Edge：调用 File System Access API（`showOpenFilePicker`）；Firefox / Safari：降级为 `input[type=file]` | 桌面 Chrome / Edge：`showSaveFilePicker` 选定位置后写入；Firefox / Safari：Blob + `<a download>` 浏览器下载 | Chromium 原生路径：写入后从磁盘回读并逐字节比对；降级路径：使用内存字节快照 | 桌面 Chromium 体验最接近原版安卓 App；`file://` 打开时因安全上下文限制也走降级路径 |
| **Android** | Chrome Android 132+ / WebView Android 132+（以及 Samsung Internet 29+、Opera Android 87+ 等支持 File System Access API 的浏览器）调用 `showOpenFilePicker` 读取；旧版 Chrome、Firefox、旧 WebView 等使用系统文件选择器（`input[type=file]`）。两者都能读取 Cinder 存档（原始导出 `Cinder-Save-*.bin`，以及 `.cindergarage` / `.cinderrescue` / `.cgp`）或明文 garage 文本（`.txt` / `.garage` / 无扩展名 `garage`） | Chrome 132+：`showSaveFilePicker` 选定目标并回读校验，句柄读写失败时自动降级为下载；旧版/其他浏览器：Blob + `a.download` 下载到“下载”目录。Cinder 存档由用户在游戏「导入存档」中导入，明文 garage 则由用户替换回游戏存档目录中的 garage 源文件（明文输入备份与另存均为明文，按「原文件名-时间戳」命名、保留原扩展名，不转 `.cindergarage`；Cinder 格式仍为 `Cinder-Original` / `Cinder-Recovered`） | Cinder 格式在重构输出前完成游戏格式校验与整包校验；明文 garage 走宽松文本模式，不做 Cinder 校验；原生路径写后回读逐字节比对，降级路径使用内存字节快照 | 纯网页运行，可“添加到主屏幕”；运行时句柄读取/写入失败会自动改用兼容方式并从内存快照完成备份/另存 |
| **iOS** | 所有浏览器均为 WebKit 内核，不支持 File System Access API，通过“文件”App 选择器读取存档 | Blob 下载到“文件”App 的下载项；Cinder 存档再在游戏的「导入存档」中选择该文件，明文 garage 则替换回游戏存档目录中的 garage 源文件 | 同 Android：内存校验 + 字节快照 | 推荐 Safari iOS 15.4+；iOS 的下载与文件归位属于系统交互，首次使用建议确认一次 |

### 通用处理链路

1. **获取文件**：Cinder 存档在游戏启动器「资源管理 → 存档管理」导出，游戏原始导出通常命名为 `Cinder-Save-*.bin`（如 `Cinder-Save-3.bin`），也兼容 `.cindergarage` / 救援副本 `.cinderrescue` / 本地 `.cgp`；明文 garage（基于 RE3DX+ 的分支版本如 Super3DX+、NX3DX+ 等，如 `garage` / `garage1` / `.txt` / `.garage`）则从游戏存档目录直接提取未加密的 garage 源文件（不是通过游戏导出）。明文按宽松文本模式处理：不走 Cinder 校验、保留未知行、输出仍为明文；修改并另存后替换回存档目录中的 garage 源文件，是否可用以游戏实测为准，具体兼容性请自行测试。
2. **读取**：浏览器将文件读入 `ArrayBuffer`。
3. **编辑**：`cinder.js` 负责解析、校验、修复、里程 / 战绩 / 称号 / 车卡姓名 / 调校编辑与整包重建；明文 garage 由独立的宽松文本模型处理，支持里程 / 战绩 / 称号 / 姓名 / 马力操控调校（解析 `tune` / `sttune`），只修改可安全理解的字段并保留其他行；全程在本地内存完成。
4. **核对**：`bridge.js` 状态机生成差异预览，用户确认修改项。
5. **写出**：
   - 桌面 Chromium：在用户选定的空文件中写入，随后回读并逐字节校验；Cinder 存档需先备份原件，明文 garage 本身未加密，无需备份，核对后可直接另存新明文副本，原档不被修改；
   - 其他平台 / 浏览器：先在内存中调用 `Studio.verified()` 完成格式与回读一致性校验，再触发 Blob 下载；浏览器沙箱不允许页面读回已下载文件，因此后续备份校验使用内存中的字节快照。
6. **导入 / 替换**：Cinder 存档回到游戏「存档管理」导入新副本，游戏自身的校验机制仍然生效，修改后的副本不一定可用；明文 garage 将另存文件替换回游戏存档目录中的 garage 源文件（必要时改回原名，例如 `garage1`），再启动游戏核对，是否可用以游戏实测为准。

### 文件 API 的分流逻辑

`bridge.js` 中的 `hasPicker()` 同时检测 `showOpenFilePicker` 与 `showSaveFilePicker`：

- 两者都可用（桌面 Chromium，或 Chrome Android 132+ / WebView Android 132+ 等新版 Android Chromium 的安全上下文）→ 走 File System Access API 原生路径，支持指定文件名、拒绝覆盖非空文件、写后回读逐字节比对；
- 否则（旧版 Android、iOS、Firefox、Safari、`file://`）→ 自动降级为 `input[type=file]` + Blob 下载，不需要用户手动切换模式。
- 原生选择器存在但调用失败（如内置 WebView 拒绝权限）→ 自动再降级一次到 `input[type=file]` / Blob 下载，并提示已切换兼容方式；真实错误写入诊断摘要。
- 原生句柄读取或写入阶段失败（如 Android 文件提供商拒绝权限、源文件被移动、备份不可重读、目标写入失败或回读异常）→ 自动降级：打开阶段改用 `input[type=file]` 重新选择；保存阶段改用首次读入的内存快照完成校验，并把备份/副本转为 Blob 下载。仅“目标不是空文件”等业务规则错误保持原提示，不自动改写为下载。
- 降级模式：备份/完成页明确标注“已发起下载、未回读验证”，并提供再次下载按钮；iOS 与 Android 再次下载优先使用系统分享面板（可存到“文件”或下载目录）。选择器取消、焦点恢复、超过 3 MiB 或 3 分钟超时都会释放 `pending`，不会锁死后续操作。

### 兼容性边界

- **核心逻辑**：只使用标准 JavaScript、`TextEncoder` / `TextDecoder`、`ArrayBuffer`、`Blob`、`URL.createObjectURL`、`navigator.clipboard`（带旧式复制兜底）等通用能力，不依赖任何桌面专属 API，因此功能层面无需为各平台编写兼容分支。
- **CSS 视觉降级**（不影响存档编辑功能）：
  - `100svh` 需要 Safari 15.4+ / Chrome 108+；
  - 较旧 Safari 若不支持 `backdrop-filter` 或 `mask-image`，仅表现为背景模糊或装饰网格渐隐减弱；
  - 系统字体差异可能带来轻微换行差异。
- **真机交互**：iOS Safari 的下载文件会进入“文件”App，Cinder 存档需在游戏导入界面选取，明文 garage 需替换回游戏存档目录中的 garage 源文件；Android 浏览器下载进入“下载”目录，之后同样按 Cinder 导入或明文替换源文件处理。这属于平台文件管理流程，不是代码适配问题。

### 支持与验证状态

| 浏览器 / 环境 | 支持方式 | 当前验证状态 |
| --- | --- | --- |
| 桌面 Chrome（Windows） | 原生 File System Access API | 完整端到端回归 121/121 通过（含手机视口 390×844、桌面 1280×900、降级模式与 `file://`） |
| 桌面 Microsoft Edge（Windows） | 原生 File System Access API | 完整端到端回归 121/121 通过 |
| 桌面 Firefox / Safari | 自动降级为文件选择 + 下载 | 降级路径已由测试模拟验证；尚未在对应内核真机/真浏览器上实测 |
| Android Chrome 132+ / WebView 132+ | 原生 File System Access API，运行时失败自动降级 | 原生及运行时降级逻辑已通过桌面 Chrome 模拟验证；尚未在 Android 真机上实测 |
| 旧版 Android Chrome / 其他 Android 浏览器 | 系统文件选择器 + 浏览器下载 | 逻辑与降级路径已验证；尚未在 Android 真机上实测 |
| iOS Safari（iOS 15.4+） | “文件”App 选择器 + 浏览器下载 | 逻辑与降级路径已验证；尚未在 iPhone / iPad 真机上实测 |

> 结论：一套静态 Web 代码即可覆盖 PC、Android 与 iOS；功能层面理论无需平台专属适配。已实际验证的是 Windows 桌面 Chrome 与 Edge 两条完整路径；Firefox、Safari、Android / iOS 真机属于建议补充确认的体验验证项（重点是移动端下载与导入流程）。

### 测试覆盖范围

- 桌面与手机视口布局（390×844、1280×900）
- File System Access API 模式与 `input[type=file]` + 下载降级模式
- FSA 句柄读取 / 写入运行时失败自动降级（重新选择 / 快照 + 下载）
- Android Web Share 再次下载（模拟 UA 与分享接口）
- `file://` 直接打开
- 存档解析、修复、调校、称号、车卡姓名、完整文本编辑、核对差异、备份与另存回读
- 解锁限制模式（`?unlock` 与连点车图）
- 中英文界面切换

---

## English

This page explains how Cinder Save Studio 2.0 Web is implemented and supported on PC, Android, and iOS. There is a single static web codebase — no Android APK wrapper, no iOS app wrapper, and no backend.

**Supported inputs**: Cinder-exported saves (the game's original export is usually named `Cinder-Save-*.bin`, e.g. `Cinder-Save-3.bin`; `.cindergarage` / `.cinderrescue` / local `.cgp` are also supported; exported/imported through the game under "Resources → Save Management", with save validation, so modified copies may not work — verify in-game), plus plaintext garages from RE3DX+, NX3DX+, and Super3DX+ (`garage` / `garage1` / `.txt` / `.garage`, including extensionless files; extract the unencrypted garage source file from the game save directory, edit and save a copy, then replace that source file — plaintext uses lenient text mode without Cinder validation, and usability depends on in-game testing).

### Architecture

- **Hosting**: a pure static site on GitHub Pages (HTTPS). [`index.html`](index.html) loads `cinder.js`, `i18n.js`, `bridge.js`, `titles.js`, `namechars.js`, and `studio.js` in order.
- **Local processing**: reading, parsing, format validation, auto repair, editing, rebuilding, and writing all happen in browser memory; saves are never uploaded. CSP sets `connect-src 'none'`, blocking page-initiated network requests.
- **Only external resources**: the visit-counter image on the start page (`count.getloli.com`, allowed only in `img-src`) and the GitHub repository / Star links the user clicks manually.
- **Zero dependencies**: no framework, build tool, WASM, or remote scripts; the core logic uses only standard JavaScript and Web APIs.

### Per-platform implementation

| Platform | Reading files | Writing files | Verification | Notes |
| --- | --- | --- | --- | --- |
| **PC (Windows / macOS / Linux)** | Desktop Chrome / Edge: File System Access API (`showOpenFilePicker`); Firefox / Safari: falls back to `input[type=file]` | Desktop Chrome / Edge: `showSaveFilePicker` writes to the chosen target; Firefox / Safari: Blob + `<a download>` browser download | Chromium native path: read back from disk and compare byte-for-byte; fallback path: in-memory byte snapshot | Desktop Chromium is the closest to the original Android app; opening via `file://` also uses the fallback because it is not a secure context |
| **Android** | Chrome Android 132+ / WebView Android 132+ (plus Samsung Internet 29+, Opera Android 87+, and other browsers with File System Access API) call `showOpenFilePicker`; older Chrome, Firefox, and older WebViews use the system file picker (`input[type=file]`). Both can open Cinder saves (original export `Cinder-Save-*.bin`, plus `.cindergarage` / `.cinderrescue` / `.cgp`) or plaintext garage text (`.txt` / `.garage` / extensionless `garage`) | Chrome 132+: `showSaveFilePicker` writes to the chosen target and verifies by read-back, automatically falling back to download if handle I/O fails; older/other browsers: Blob + `a.download` to the Downloads folder. The user then imports Cinder saves via the game's "Import Save" or replaces the garage source file in the game save directory with a plaintext garage (plaintext output remains plaintext and uses "original filename-timestamp" naming, preserving the extension and not converting to `.cindergarage`; Cinder format keeps `Cinder-Original` / `Cinder-Recovered` naming) | Cinder format is format-validated in memory before saving; plaintext garages use lenient text mode without Cinder validation; the native path compares read-back byte-for-byte, while the fallback path uses the in-memory byte snapshot | Runs purely as a web page and can be added to the home screen; runtime handle read/write failures automatically switch to the compatible method and finish backup/save from the in-memory snapshot |
| **iOS** | All browsers use WebKit and lack the File System Access API; the Files app picker is used to read the save | Blob downloads to the Files app / Downloads; Cinder saves are then selected in the game's "Import Save", while plaintext garages replace the garage source file in the game save directory | Same as Android: in-memory validation + byte snapshot | Safari iOS 15.4+ recommended; download and file placement follow iOS system behavior — confirm once on first use |

### Common workflow

1. **Obtain the file**: for Cinder saves, go to "Resources → Save Management" in the game launcher and export; the game's original export is usually named `Cinder-Save-*.bin` (e.g. `Cinder-Save-3.bin`), while `.cindergarage` / rescue copies `.cinderrescue` / local `.cgp` are also supported. For plaintext garages (RE3DX+-based forks such as Super3DX+ and NX3DX+, e.g. `garage` / `garage1` / `.txt` / `.garage`), extract the unencrypted garage source file directly from the game save directory (not via game export). Plaintext uses lenient text mode: no Cinder validation, unknown lines preserved, output stays plaintext; after editing and saving, replace the garage source file in the save directory — usability depends on in-game testing, and compatibility with other forks is for you to test.
2. **Read**: the browser loads the file into an `ArrayBuffer`.
3. **Edit**: `cinder.js` handles parsing, validation, repair, mileage / race records / title / card name / tuning edits, and bundle rebuilding; plaintext garages are handled by a separate lenient text model that supports power/handling tuning (`tune` / `sttune`), edits only safely understood fields, and preserves all other lines — all in local memory.
4. **Review**: the `bridge.js` state machine produces a diff preview for the user to confirm.
5. **Write**:
   - Desktop Chromium: writes to the empty file chosen by the user, then reads it back and compares byte-for-byte; Cinder saves require backing up the original first, while plaintext garages are not encrypted and skip backup, saving directly to a new plaintext copy without modifying the original;
   - Other platforms / browsers: first calls `Studio.verified()` in memory to validate format and read-back consistency, then triggers a Blob download. Browser sandboxes do not allow pages to read downloaded files back, so later backup checks use the in-memory byte snapshot.
6. **Import / replace**: for Cinder saves, return to the game's "Save Management" and import the new copy; the game's own integrity checks still apply, so modified copies may not work. For plaintext garages, replace the garage source file in the game save directory with the file you just saved (rename it back if necessary, e.g. `garage1`), then launch the game and verify; usability depends on in-game testing.

### File API routing

`hasPicker()` in `bridge.js` checks both `showOpenFilePicker` and `showSaveFilePicker`:

- Both available (desktop Chromium, or Chrome Android 132+ / WebView Android 132+ and other modern Android Chromium in a secure context) → native File System Access API path, with custom file name, refusal to overwrite non-empty files, and byte-for-byte read-back verification;
- Otherwise (older Android, iOS, Firefox, Safari, `file://`) → automatic fallback to `input[type=file]` + Blob download, with no manual mode switch.
- If a native picker exists but the call fails (e.g. an in-app WebView rejects permissions) → automatically falls back once more to `input[type=file]` / Blob download and says so; the real error is preserved in the diagnostic summary.
- If a native handle read or write fails later (e.g. an Android document provider denies access, the source file moves, the backup cannot be re-read, or the target write/read-back fails) → automatic fallback: the open step re-picks via `input[type=file]`; the save step uses the in-memory snapshot loaded at open for verification and switches the backup/copy to a Blob download. Business-rule errors such as "target is not an empty file" keep their original message and do not switch to download.
- Fallback mode: backup/done pages clearly state "download started, not verified by read-back" and offer download-again buttons; on iOS and Android the retry prefers the system share sheet (Save to Files or Downloads). Picker cancel, focus recovery, files over 3 MiB, and a 3-minute timeout all release `pending` so later actions never lock up.

### Compatibility boundaries

- **Core logic**: uses only standard JavaScript, `TextEncoder` / `TextDecoder`, `ArrayBuffer`, `Blob`, `URL.createObjectURL`, `navigator.clipboard` (with a legacy copy fallback), and similar universal APIs. It does not rely on desktop-only APIs, so no platform-specific branches are needed for functionality.
- **CSS visual degradation** (does not affect save editing):
  - `100svh` requires Safari 15.4+ / Chrome 108+;
  - Older Safari without `backdrop-filter` or `mask-image` only loses background blur or the decorative grid fade;
  - System font differences may cause minor line-wrapping differences.
- **Real-device interaction**: downloaded files on iOS Safari go to the Files app; Cinder saves must be selected in the game's import screen, and plaintext garages must be moved back as the garage source file in the game save directory. Android browser downloads go to the Downloads folder, followed by the same Cinder import or plaintext source-file replacement. This is platform file management, not a code compatibility issue.

### Support and verification status

| Browser / environment | Path used | Current status |
| --- | --- | --- |
| Desktop Chrome (Windows) | Native File System Access API | Full E2E regression 121/121 passed (includes 390×844 mobile viewport, 1280×900 desktop, fallback mode, and `file://`) |
| Desktop Microsoft Edge (Windows) | Native File System Access API | Full E2E regression 121/121 passed |
| Desktop Firefox / Safari | Automatic fallback: file picker + download | Fallback path verified by simulated tests; not yet run on the real engines |
| Android Chrome 132+ / WebView 132+ | Native File System Access API, automatic runtime fallback | Native and runtime-fallback logic verified with desktop Chrome simulation; not yet tested on a physical Android device |
| Older Android Chrome / other Android browsers | System file picker + browser download | Logic and fallback path verified; not yet tested on a physical Android device |
| iOS Safari (iOS 15.4+) | Files app picker + browser download | Logic and fallback path verified; not yet tested on a physical iPhone / iPad |

> Summary: one static web codebase covers PC, Android, and iOS; functionally, no platform-specific adaptation is theoretically required. Windows desktop Chrome and Edge have been fully verified. Firefox, Safari, and physical Android / iOS devices are recommended experience checks, mainly for mobile download and the subsequent Cinder import / plaintext garage replacement workflows.

### Test coverage

- Desktop and mobile viewport layouts (390×844, 1280×900)
- File System Access API mode and `input[type=file]` + download fallback mode
- Automatic fallback when FSA handle reads / writes fail at runtime (re-pick / snapshot + download)
- Android Web Share retry (simulated UA and share API)
- Opening directly via `file://`
- Save parsing, repair, tuning, titles, card names, full-text editing, diff review, backup, and save-copy read-back
- Unlock mode (`?unlock` and tapping the car 10 times)
- Chinese / English UI switching