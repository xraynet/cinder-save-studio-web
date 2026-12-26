/*!
 * Cinder 存档工坊 2.0 · 网页版 中英双语（i18n）
 *
 * 默认中文（与原版 APK 一致），通过页头语言按钮或 ?lang=en / ?lang=zh 切换为英文。
 * 界面中文通过 DOM 文本节点与属性统一翻译；引擎 / 桥接层生成的中文提示通过 tr() 词典翻译。
 * 找不到译文的文本原样保留中文，绝不阻断功能。
 */
(function () {
  'use strict';

  var STORE_KEY = 'cinder-lang';
  function initialLang() {
    try {
      var q = new URLSearchParams(location.search);
      var v = (q.get('lang') || '').toLowerCase();
      if (v === 'en' || v === 'zh' || v === 'zh-cn' || v === 'cn') return v === 'en' ? 'en' : 'zh';
      var s = localStorage.getItem(STORE_KEY);
      if (s === 'en' || s === 'zh') return s;
    } catch (e) { /* 忽略 */ }
    return 'zh';
  }
  var lang = initialLang();

  /* ---------- 静态与动态文案词典（中文 -> English） ---------- */
  var D = {
    /* 品牌 / 通用 */
    '存档工坊': 'Save Studio',
    'Cinder 存档工坊': 'Cinder Save Studio',
    'Cinder 存档工坊 2.0': 'Cinder Save Studio 2.0',
    'Cinder 存档工坊 2.0 · ': 'Cinder Save Studio 2.0 · ',
    '返回': 'Back', '重置': 'Reset', '关闭': 'Close', '取消': 'Cancel',
    '本站访问': 'Visits', '本站访问计数': 'Site visit counter',
    '已解锁限制': 'Unlocked',
    '对战星数': 'VS stars', '连胜记录': 'Win streak', '对战胜场': 'VS wins',
    '车辆里程': 'Mileage', '对战场次': 'VS races', '已完成章节': 'Story chapters', '称号编号': 'Title ID', '称号': 'Title',
    '选择称号': 'Choose title', '当前称号': 'Current title', '未知称号': 'Unknown title',
    '搜索称号名称或编号': 'Search title name or ID', '搜索称号': 'Search titles', '清空搜索': 'Clear search',
    '没有匹配的称号': 'No matching titles', '手动输入编号': 'Enter ID manually',
    '还原原档': 'Restore original', '还原为原档称号': 'Restore original title',
    '完整存档文本': 'Full save text', '高级编辑': 'Advanced', '完整文本输入框模式': 'Full-text input mode',
    '手动编辑': 'Edit manually', '应用文本': 'Apply text', '未修改': 'Unchanged', '文本改动': 'Text changes',
    '直接编辑整份车库文本（UTF-8），可手动修改姓名编码等任意字段。每行须保持游戏格式。': 'Edit the entire garage text (UTF-8) directly; any field such as the name codes can be changed manually. Keep each line in the game format.',
    'Cinder 存档有校验机制，文本修改后通过游戏导入不一定可行；明文 garage 另存后替换回存档目录中的 garage 源文件，可用性以游戏实测为准，请自行测试。': 'Cinder saves have integrity checks, so text edits may not import successfully through the game. For plaintext garages, save and replace the garage source file in the save directory; usability depends on in-game testing. Test them yourself.',
    '存档文本格式异常。': 'Invalid save text.',
    '存档文本不能为空。': 'Save text cannot be empty.',
    '存档文本含空字节，未生成副本。': 'Save text contains NUL bytes; no copy was generated.',
    '极速偏向': 'Top-speed bias', '动力偏向': 'Power bias', '均衡型': 'Balanced', '操控偏向': 'Handling bias', '操控优先': 'Handling priority',
    '马力': 'HP',
    '场': 'races', '章': 'chapters', '点': 'pts',
    'km': 'km',

    /* 起始页 */
    '修复或编辑存档': 'Repair or edit a save',
    '打开存档备份或 garage 源文件': 'Open a save backup or garage source file',
    '支持 Cinder 游戏导出的存档（原始导出通常命名为 Cinder-Save-*.bin，也支持 .cindergarage / .cinderrescue / 本地 .cgp；通过游戏导出 / 导入，带存档校验），以及明文 garage 文本（.txt / .garage / 无扩展名；从存档目录提取 garage 源文件，修改后替换回源文件，不执行 Cinder 校验）。请选择对应文件。': 'Supports saves exported from the Cinder game (the original export is usually named Cinder-Save-*.bin; .cindergarage, .cinderrescue, and local .cgp are also supported — exported/imported through the game, with save validation), plus plaintext garage text (.txt / .garage / no extension; extract the garage source file from the save directory, edit it, then replace the source file — no Cinder validation). Choose the matching file.',
    '限制已解锁：调校点数与只读战绩（星数/连胜/胜场）可自由编辑。': 'Unlock mode: tune points and read-only records (stars / streak / wins) are freely editable.',
    'Cinder 存档有校验机制，解锁后的修改通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。': 'Cinder saves have integrity checks, so edits made in Unlock mode may not import successfully through the game. Test them yourself. Plaintext garages are edited and saved back over the garage source file in the save directory; usability depends on in-game testing.',
    '操作流程': 'How it works',
    '检查存档，选择车辆': 'Inspect the save and pick a car',
    '修复异常或手动调整': 'Fix issues or edit values manually',
    '备份原件，另存新副本': 'Back up the original, save a new copy',
    '游戏里导不出来怎么办？': 'Cannot export from the game?',
    '选择存档文件': 'Choose save file',
    '离线处理，不上传存档': 'Processed locally. Your save is never uploaded.',
    'GitHub 仓库': 'GitHub repository',
    '在 GitHub 上 Star 本仓库': 'Star this repository on GitHub',
    '在 GitHub 上 Star': 'Star on GitHub',
    '打开存档': 'Open save',
    '切换语言': 'Switch language',

    /* 车辆总览 */
    '切换车辆': 'Switch vehicle',
    '车辆里程异常': 'Mileage out of range',
    '车辆里程正常': 'Mileage OK',
    '手动修改': 'Edit',
    '手动修改里程': 'Edit mileage manually',
    '请手动输入 0 至 16,777,215 km 的整数。': 'Enter a whole number from 0 to 16,777,215 km.',
    '已调整，等待另存副本。': 'Adjusted — save a copy to apply.',
    '原始里程在允许范围内。': 'Original mileage is within range.',
    '车辆数据': 'Vehicle data',
    '车辆插图仅供示意': 'Car illustration for reference only',
    '限制已解锁': 'Unlock mode',
    '性能调校': 'Performance tune',
    '其他数值': 'Other values',
    '有异常值': 'Invalid values',
    '场次 · 章节 · 称号 · 战绩': 'Races · Story · Title · Records',
    '场次 · 章节 · 称号': 'Races · Story · Title',
    '这份旧存档没有独立的车辆记录，可以尝试格式修复。': 'This older save has no separate vehicle records; try a format repair.',
    '明文 garage 文本模式：不执行 Cinder 存档校验，仅按原文本修改并原样保留其他行。': 'Plaintext garage mode: Cinder save validation is not applied; only safe fields are edited and all other lines are preserved.',
    '明文 garage 文本模式：不执行 Cinder 存档校验，仅按原文本修改并原样保留其他行；这是从存档目录提取的未加密 garage 源文件，另存后替换回存档目录中的 garage 源文件即可，修改可用性以游戏实测为准。': 'Plaintext garage text mode: Cinder save validation is not applied; the text is edited as-is and all other lines are preserved. This is the unencrypted garage source file extracted from the save directory — save the edited copy and replace the garage source file in the save directory; usability depends on in-game testing.',
    '仅含单独车库，不含计时、剧情凭据、车卡选择及化身历史。': 'Garage only — no timing, story evidence, card choices, or ghost history.',
    '复制诊断摘要': 'Copy diagnostic summary',
    '使用说明': 'Help',
    '处理异常数值': 'Fix invalid values',
    '核对修复并另存': 'Review and save copy',
    '本机处理，保留原始存档': 'Processed locally. Original save kept.',
    '只读记录': 'Read-only records',
    '记录（已解锁可编辑）': 'Records (editable when unlocked)',
    '游戏救援副本': 'Game rescue copy',
    '便携存档': 'Portable save',
    '本地车库单文件': 'Local garage file',
    '所选文件': 'Selected file',

    /* 编辑页 */
    '修改里程': 'Edit mileage',
    '修改车辆里程': 'Edit mileage',
    '修改对战场次': 'Edit VS races',
    '修改已完成章节': 'Edit story chapters',
    '修改称号编号': 'Edit title ID',
    '编辑车卡姓名': 'Edit card name', '车卡姓名': 'Card name', '车卡姓名 · 5 位字符': 'Card name · 5 slots',
    '原档：': 'Original: ', '空': 'Empty',
    '输入姓名': 'Enter name', '退格': 'Backspace', '输入姓名（最多 5 个字符）': 'Enter name (up to 5 characters)',
    '直接输入英文、数字或假名，或点选下方字符；不足 5 位自动用 -1 补齐。': 'Type letters, digits, or kana directly, or pick characters below; unused slots are padded with -1.',
    '字符选择器': 'Character picker', '共 256 个字符 · 点击上方槽位选择位置': '256 characters · Tap a slot above to choose its position',
    '片假名': 'Katakana', '平假名': 'Hiragana', '字母': 'Letters', '数字': 'Digits', '符号': 'Symbols', '其他': 'Other', '全部': 'All',
    '车卡姓名 · 完整文本输入框模式': 'Card name · Full-text input mode',
    '修改动力点数': 'Edit power points',
    '修改操控点数': 'Edit handling points',
    '修改对战星数': 'Edit VS stars',
    '修改连胜记录': 'Edit win streak',
    '修改对战胜场': 'Edit VS wins',
    '原始里程': 'Original mileage', '原始数值': 'Original value',
    '超限': 'Out of range',
    '新里程': 'New mileage', '新数值': 'New value',
    '填入上限': 'Max', '请输入': 'Enter value',
    '清空': 'Clear', '删除': 'Delete',
    '确认修改': 'Apply change',
    '仅修改副本，保留原档': 'Only the copy is changed; original kept',
    '保留原值及精度': 'Keep original value and precision',
    '超出范围，请输入 ': 'Out of range. Enter ',
    '允许范围  ': 'Allowed range  ',
    '请输入范围内的整数': 'Enter an integer within range',

    /* 调校页 */
    '调校点数': 'Tune points',
    ' / 已解锁': ' / unlocked',
    '/ 已解锁': '/ unlocked',
    '上限锁定': 'Capped',
    '动力': 'Power', '操控': 'Handling',
    '减少动力': 'Decrease power', '增加动力': 'Increase power',
    '减少操控': 'Decrease handling', '增加操控': 'Increase handling',
    '动力点数': 'Power points', '操控点数': 'Handling points',
    '限制已解锁：动力与操控各自 0–24 可任意设置，不受 34 点总预算和原值约束（可 24+24，也可 0+0）。': 'Unlock mode: power and handling can each be set from 0 to 24 freely, with no 34-point budget or original-value limits (24+24 and 0+0 are both possible).',
    'Cinder 存档有校验机制：超限数值不会通过游戏标准格式校验，通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。': 'Cinder saves have integrity checks: out-of-range values will not pass the game\'s standard format check, so importing through the game may not work. Test it yourself. For plaintext garages, replace the garage source file in the save directory after editing; usability depends on in-game testing.',
    '单项最多 24 点，合计最多 34 点。': 'Up to 24 points per side, 34 points total.',
    '按现有点数分配，增加一项会等量减少另一项。': 'Distribute the existing points: raising one side lowers the other by the same amount.',
    '此车尚无可分配的调校点数。': 'This car has no tune points available.',
    '确认调校': 'Apply tune',

    /* 其他数值 / 战绩 */
    '战绩记录': 'VS records',
    '已解锁可编辑': 'Editable (unlocked)',
    '此车原档没有战绩记录。': 'This car has no VS records in the original save.',
    '限制已解锁：对战星数、连胜、胜场可编辑并随副本另存。': 'Unlock mode: VS stars, win streak, and VS wins are editable and saved with the copy.',
    '对战星数、连胜和胜场只读，修复和手动编辑均保留原值。': 'VS stars, win streak, and VS wins are read-only; repairs and manual edits preserve the original values.',
    '仅列出原档已有的记录。请选择游戏已收录的称号编号，否则可能显示未知称号。': 'Only records present in the original save are listed. Choose a title ID known to the game, or it may appear as an unknown title.',
    '返回车辆总览': 'Back to vehicle overview',
    '编辑中的数值尚未写入文件': 'Edited values have not been written to the file yet',

    /* 核对 / 完成 */
    '核对修改': 'Review changes',
    '仅恢复车库，请优先使用完整备份。': 'Recovering the garage only. Prefer a complete backup.',
    '调校后清除上次比赛的临时马力设置。': 'Clears the temporary race power setting from the last race.',
    '保留原档、对战星数、连胜和胜场。': 'The original save, VS stars, win streak, and VS wins are preserved.',
    '已解锁限制：战绩与调校可超出原版范围，另存副本未经游戏标准格式校验；Cinder 存档有校验机制，通过游戏导入不一定可行，请自行测试。': 'Unlock mode: records and tuning may exceed original ranges, and the saved copy has not passed the game\'s standard format check. Cinder saves have integrity checks, so importing through the game may not work. Test it yourself.',
    '已解锁限制：战绩与调校可超出原版范围；明文 garage 从存档目录提取 garage 源文件，修改并另存后替换回该源文件，可用性以游戏实测为准。': 'Unlock mode: records and tuning may exceed original ranges. For plaintext garages, extract the garage source file from the save directory, edit and save it, then replace that source file; usability depends on in-game testing.',
    '明文 garage 无需先备份原件，核对后可直接另存副本；另存后替换回存档目录中的 garage 源文件，原档不会被修改，可用性以游戏实测为准。': 'Plaintext garage needs no backup first — after review you can save a new copy directly, then replace the garage source file in the save directory; the original file will not be changed. Usability depends on in-game testing.',
    '原件备份已核验。': 'Original backup verified.',
    '请先保存一份原始文件备份。': 'Save a backup of the original file first.',
    '新文件未加密，请妥善保管。': 'The new file is not encrypted; keep it safe.',
    '另存可导入副本': 'Save importable copy',
    '先备份原件': 'Back up original first',
    '请选择新的空文件': 'Choose a new empty file',
    '已另存副本': 'Copy saved',
    '已保存并回读验证': 'Saved and verified by read-back',
    '已发起下载': 'Download started',
    '浏览器降级模式无法回读磁盘文件。请确认下载目录中已出现文件；若未收到，请检查下载权限或拦截设置，然后点击“再次下载副本”。': 'Fallback mode cannot read the file back from disk. Check that the file appears in your Downloads folder; if it does not, check download permissions or blocking settings, then tap "Download copy again".',
    '再次下载副本': 'Download copy again',
    '再次下载备份': 'Download backup again',
    '备份已发起下载（未回读验证）。': 'Backup download started (not verified by read-back).',
    '在 Cinder 启动器打开「资源管理 → 存档管理 → 导入存档」，选择一个空位，导入刚才另存的 .cindergarage 文件（Cinder 原始导出通常是 Cinder-Save-*.bin）。': 'In the Cinder launcher, open "Resources → Save Management → Import Save", pick an empty slot, and import the .cindergarage file you just saved (the original Cinder export is usually named Cinder-Save-*.bin).',
    '请核对车辆与进度，再继续游戏。原件和备份都已保留；Cinder 存档有校验机制，修改后导入不一定可行，请以游戏实测为准。': 'Verify the cars and progress before continuing. Both the original and the backup are kept. Cinder saves have integrity checks, so modified copies may not import successfully — verify in-game.',
    '将刚才另存的明文 garage 文件替换回游戏存档目录中的 garage 源文件（如游戏要求固定文件名，请改回原名，例如 garage1）。': 'Replace the garage source file in the game save directory with the plaintext garage file you just saved (if the game requires a fixed filename, rename it back, e.g. garage1).',
    '修改是否可用以游戏实测为准，请核对车辆与进度后再继续游戏。原档未被修改。': 'Usability depends on in-game testing; verify the cars and progress before continuing. The original file was not modified.',
    '明文 garage 无需先备份原件，核对后可直接另存副本，原档不会被改写。': 'Plaintext garage needs no backup first — after review you can save a new copy directly; the original file will not be changed.',
    '明文 garage 无需先备份原件，核对后可直接另存副本，原档不会被改写。新文件未加密，请妥善保管。': 'Plaintext garage needs no backup first — after review you can save a new copy directly; the original file will not be changed. The new file is not encrypted, so keep it safe.',
    '另存明文副本': 'Save plaintext copy',
    '请确认已核对全部变动。明文 garage 不执行 Cinder 校验，将直接另存新副本；原档不会被修改，另存后请替换回存档目录中的 garage 源文件，修改可用性以游戏实测为准。': 'Confirm that you reviewed all changes. Plaintext garages skip Cinder validation and will be saved directly as a new copy; the original file will not be modified. Replace the garage source file in the save directory with the new copy; usability depends on in-game testing.',
    '打开其他存档': 'Open another save',
    '署名与声明': 'Credits & disclaimer',
    '免责声明：本项目为非官方粉丝项目，与株式会社万代南梦宫娱乐（Bandai Namco Entertainment Inc.）及其关联公司无任何关联，未获其授权或认可。Wangan Midnight（湾岸ミッドナイト）等相关名称、商标与游戏内容版权归万代南梦宫及各自权利人所有。本项目仅供学习研究与存档维护，请支持正版。': 'Disclaimer: This is an unofficial fan project, not affiliated with, authorized by, or endorsed by Bandai Namco Entertainment Inc. or its affiliates. Wangan Midnight and related names, trademarks, and game content belong to Bandai Namco and their respective owners. This project is for study, research, and save-file maintenance only. Please support the official release.',

    /* 弹层 / 提示 */
    '暂时无法完成': 'Unable to complete',
    '取出存档': 'Exporting saves',
    '关闭当前存档？': 'Close current save?',
    '未另存的修改会丢失，原文件不会改变。': 'Unsaved changes will be lost. The original file will not change.',
    '关闭存档': 'Close save',
    '切换存档？': 'Switch save?',
    '打开其他文件会丢弃未另存的修改。': 'Opening another file discards unsaved changes.',
    '继续选择': 'Continue',
    '选择车辆': 'Choose vehicle',
    '异常': 'Invalid', '已修改': 'Modified', '无独立车辆记录': 'No separate vehicle records',
    '原件已备份并核验。': 'Original backed up and verified.',
    '已发起备份下载，请检查浏览器下载。': 'Backup download started — check your browser downloads.',
    '请先完成核对。': 'Review the changes first.',
    '请先完成核对并备份原件。': 'Review the changes and back up the original first.',
    '正在处理，请稍候。': 'Processing — please wait.',
    '选择文件超时，请重试。': 'File selection timed out. Please try again.',
    '系统文件选择器不可用，已切换为兼容方式。': 'The system file picker is unavailable; switched to the compatible method.',
    '没有可重新下载的副本。': 'There is no copy available to download again.',
    '已打开系统分享面板，请选择“保存到文件”或“下载”。': 'Share sheet opened — choose "Save to Files" or "Download".',
    '系统分享不可用，已改为浏览器下载。': 'Sharing is unavailable; using browser download instead.',
    '已再次发起下载。': 'Download started again.',
    '系统文件读取失败，已切换为兼容方式。': 'System file read failed; switched to the compatible method.',
    '无法重新读取原文件，已改用首次读入的快照并切换为浏览器下载。': 'Could not re-read the original file; using the snapshot loaded at open and switching to browser download.',
    '无法重新读取备份，已改用内存快照并切换为浏览器下载。': 'Could not re-read the backup; using the in-memory snapshot and switching to browser download.',
    '系统文件写入失败，已切换为浏览器下载。': 'System file write failed; switched to browser download.',
    '请检查该车的异常数值。': 'Check the out-of-range values for this car.',
    '已解锁限制：调校上限与只读战绩已开放。Cinder 存档有校验机制，解锁后的修改通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。': 'Unlock mode: tuning caps and read-only records are now editable. Cinder saves have integrity checks, so edits made in Unlock mode may not import successfully through the game. Test them yourself. For plaintext garages, replace the garage source file in the save directory after editing; usability depends on in-game testing.',
    '已恢复标准限制（未另存的战绩改动已放弃）。': 'Standard limits restored (unsaved record changes were discarded).',
    '在游戏启动器打开「资源管理 → 存档管理」，导出需要处理的槽位（Cinder 原始导出存档通常命名为 Cinder-Save-*.bin，例如 Cinder-Save-3.bin）。': 'In the game launcher, open "Resources → Save Management" and export the slot you want to edit (the original Cinder export is usually named Cinder-Save-*.bin, e.g. Cinder-Save-3.bin).',
    '如果普通导出失败，请在原设备使用游戏内的修复功能，或使用兼容版本的「只读救援导出」生成 .cinderrescue 文件。': 'If normal export fails, use the in-game repair feature on the original device, or use a compatible build\'s "read-only rescue export" to create a .cinderrescue file.',
    '独立工具无法访问游戏私有目录。请勿卸载游戏、清除数据或覆盖原档。': 'This standalone tool cannot access the game\'s private directory. Do not uninstall the game, clear its data, or overwrite the original save.',

    /* 桥接层 */
    '操作失败。请检查文件权限、剩余空间和原文件。未核验的文件请勿导入。': 'Operation failed. Check file permissions, free space, and the original file. Do not import unverified files.',
    '请使用系统文件选择器，另存时请选择新的空文件。': 'Use the system file picker; when saving a copy, choose a new empty file.',
    '目标不是空文件，请使用新文件名': 'The target is not empty. Use a new file name.',
    '回读校验失败，请改存到本机下载目录': 'Read-back verification failed. Save to your local Downloads folder instead.',
    '请先备份原件。': 'Back up the original first.',
    '确认另存新副本': 'Confirm saving a new copy',
    '确认另存': 'Save copy',
    '请确认已核对全部变动。新文件未加密，请保存在本机。原档和备份均会保留。': 'Confirm that you have reviewed all changes. The new file is not encrypted; keep it on this device. The original and backup are both kept.',
    '已复制诊断摘要，不含个人车辆数据。': 'Diagnostic summary copied (contains no personal vehicle data).',
    '请重新选择操作。': 'Please choose the action again.',
    '方案已变化，请重新核对。': 'The plan has changed. Please review again.',
    '需要手动修正异常数值。': 'Invalid values need manual correction.',
    '存档格式正常。': 'Save format is valid.',
    '可修复，需核对改动。': 'Repairable — review the changes.',
    'Cinder 存档（.cindergarage / .cinderrescue / .cgp）': 'Cinder save (.cindergarage / .cinderrescue / .cgp)',
    'Cinder 存档': 'Cinder save',

    /* 引擎：读取 / 文件 */
    '无法打开所选文件': 'Unable to open the selected file.',
    '读取中断或文件大于 3 MiB': 'Read interrupted or file is larger than 3 MiB.',
    '数据超过一个存档的容量限制，未截短内容': 'Data exceeds the capacity limit of one save; nothing was truncated.',
    '文件是空的。普通导出失败可能只留下一个空文件，请改用游戏内救援导出': 'The file is empty. A failed export may leave an empty file; use the in-game rescue export instead.',
    '文件超过 3 MiB': 'File is larger than 3 MiB.',
    '旧加密档需要原设备上的原游戏读取。请勿卸载或清除数据': 'This legacy encrypted save must be read by the original game on the original device. Do not uninstall the game or clear its data.',
    '旧 iOS 备份须在原 iOS 客户端通过验证后重新导出': 'Legacy iOS backups must be verified and re-exported in the original iOS client.',
    '车库为空或记录不完整': 'Garage is empty or the records are incomplete.',
    '本地车库版本、槽位或 CRC 校验异常，不能安全重建': 'Local garage version, slot, or CRC check failed; cannot rebuild safely.',
    '无法识别文件头。请选择救援副本或游戏导出的备份': 'Unrecognized file header. Choose a rescue copy or a game-exported backup.',
    '明文车库文件': 'Plaintext garage file',
    '无法识别文件头。请选择救援副本、游戏导出的备份或明文 garage 文本': 'Unrecognized file header. Choose a rescue copy, a game-exported backup, or plaintext garage text.',
    '文件头不完整，请重新复制原件': 'Incomplete file header. Copy the original file again.',
    '区段长度异常，文件可能已截断': 'Invalid section length; the file may be truncated.',
    '整包校验失败。请重新复制或选择另一份备份，不会强行重写校验值': 'Bundle checksum failed. Copy the file again or choose another backup; checksums are never overwritten.',
    '备份文件为空。请返回「修复存档」，直接选择原存档位。': 'The backup file is empty. Go back and choose the original save slot directly.',

    /* 引擎：车库 / 计时 / 附属记录 */
    '有内嵌空字节或异常长行，不能判断完整内容': 'Contains embedded NUL bytes or an abnormally long line; cannot determine the full content.',
    '文字编码损坏，不能猜测车辆或姓名': 'Text encoding is corrupted; cannot guess car names or player names.',
    '车库含空字节，可能截断。未删除可疑记录': 'Garage contains NUL bytes and may be truncated. Suspicious records were not deleted.',
    '车辆行不完整，无法推断里程或归属': 'Incomplete vehicle row; cannot infer mileage or ownership.',
    '里程为负数、非有限数或格式错误，不能推算': 'Mileage is negative, non-finite, or malformed; cannot calculate.',
    '里程溢出，不能推算': 'Mileage overflow; cannot calculate.',
    '里程超出范围且无法确定原值，未修改': 'Mileage out of range and original value unknown; left unchanged.',
    '剧情计数越界或不完整，不能猜测进度': 'Story counter out of range or incomplete; progress cannot be guessed.',
    '对战或组队奖励凭据损坏，不能跳过': 'VS/team reward evidence is corrupted and cannot be skipped.',
    '车卡姓名编码或填充顺序异常': 'Card name encoding or padding order is invalid.',
    '车辆重复、车型无法识别、颜色或登记编号不符': 'Duplicate vehicle, unknown model, or color/registration ID mismatch.',
    '称号、连胜、胜场字段或车辆归属异常': 'Title, win streak, or win count field, or vehicle ownership is invalid.',
    '动力设置或车辆登记编号不符': 'Power setting or vehicle registration ID mismatch.',
    '剧情进度、车辆归属或重复记录异常': 'Story progress, vehicle ownership, or duplicate record is invalid.',
    '对战凭据不完整或数量异常': 'VS evidence is incomplete or has an invalid count.',
    '调校范围、车型或重复记录异常': 'Tune range, car model, or duplicate record is invalid.',
    '字段无法识别、数值越界、归属不明或记录重复': 'Unknown field, out-of-range value, unclear ownership, or duplicate record.',
    '合并了内容完全一致的重复字段。': 'Identical duplicate fields were merged.',
    '已整理车库文本并检查完整行、数值和重复记录。': 'Garage text was normalized and checked for complete rows, values, and duplicate records.',
    '明文 garage 文本模式：不执行 Cinder 存档校验，仅按原文本修改并原样保留其他行；这是从存档目录提取的未加密 garage 源文件，另存后替换回存档目录中的 garage 源文件即可，修改可用性以游戏实测为准。': 'Plaintext garage text mode: Cinder save validation is not applied; the text is edited as-is and all other lines are preserved. This is the unencrypted garage source file extracted from the save directory — save the edited copy and replace the garage source file in the save directory; usability depends on in-game testing.',
    '计时成绩文件损坏。副本将不含该槽的计时总成绩、车型成绩和分段。请保留原档。': 'The timing file is corrupted. This copy will omit the slot\'s overall time, car times, and splits. Keep the original save.',
    '计时记录含损坏的文字或行。': 'Timing records contain corrupted text or lines.',
    '已整理计时成绩换行和间隔，保留成绩。': 'Timing line breaks and spacing were normalized; times are preserved.',
    '里程越界': 'Mileage out of range',
    '车库单文件': 'Garage-only file',
    '音量异常': 'Volume issue',
    '计时数据异常': 'Timing data issue',
    '需确认 · ': 'Needs confirmation · ',
    '停止处理 · ': 'Stopped · ',
    '通过格式校验': 'Format check passed',
    '需确认的变动': 'Changes needing confirmation',
    'Cinder Rescue 1.0 · 适用 Build 72 · ': 'Cinder Rescue 1.0 · for Build 72 · ',
    '已通过游戏导入格式校验。请导入空槽，核对后再继续游戏。': 'Passed the game import format check. Import into an empty slot, verify, then continue playing.',
    '已按解锁限制模式保留超限数值，未通过游戏标准格式校验。': 'Out-of-range values were kept under Unlock mode; this copy does not pass the game\'s standard format check.',
    '副本仅通过解锁限制模式的结构校验，导入前请自行确认。': 'This copy only passes the Unlock mode structural check. Verify before importing.',
    '未发现格式异常，保留现有内容。': 'No format errors found; existing content is preserved.',
    '副本已通过游戏格式校验。': 'The copy passed the game format check.',
    '车辆音量设置损坏。只在副本中隔离异常音量设置。': 'Vehicle volume settings are corrupted. Invalid volume settings will only be isolated in this copy.',
    '车辆音量归属冲突': 'Vehicle volume ownership conflict.',
    '车辆附属区段头被截断': 'Vehicle extra-section header is truncated.',
    '附属记录长度、类型或唯一性异常': 'Extra record length, type, or uniqueness is invalid.',
    '奖励确认记录': 'Reward confirmation record',
    '剧情凭据': 'Story evidence',
    '化身历史或目录': 'Ghost history or directory',
    '校验失败，无法无损恢复。未清空记录或生成替代凭据': ' check failed; cannot recover losslessly. Records were not cleared and no substitute evidence was generated.',
    '单文件不含独立计时成绩、车卡选择、剧情凭据或化身历史。优先使用完整救援副本。': 'A garage-only file has no separate timing, card choices, story evidence, or ghost history. Prefer a complete rescue copy.',
    '车库仍不符合游戏规则。请核对车名、颜色、出生标识、称号、调校范围或冲突字段。未删除车辆': 'The garage still does not follow the game rules. Check car names, colors, birth IDs, titles, tune ranges, or conflicting fields. No vehicles were deleted.',
    '车库超过容量限制。': 'Garage exceeds the capacity limit.',
    '车辆信息不完整': 'Vehicle information is incomplete.',
    '车辆信息不完整，未猜测缺失的字段。': 'Vehicle information is incomplete; missing fields were not guessed.',
    '里程格式无法确认': 'Mileage format could not be confirmed.',
    '车卡选择、解锁标记或车型目录校验失败，不能擅自重置。请换用完整备份': 'Card choices, unlock flags, or the car catalog failed validation and cannot be reset. Use a complete backup.',
    '车库缺少车辆归属，无法校验附属记录': 'Garage is missing vehicle ownership data; cannot validate extra records.',
    '整包复验失败，可能有重复附属块或归属冲突。未生成文件': 'Bundle re-verification failed (possibly duplicate extra blocks or ownership conflicts). No file was generated.',
    '需要先确认方案并通过游戏校验': 'The plan must be confirmed and pass the game check first.',
    '数值必须是范围内的整数。': 'Value must be an integer within range.',
    '数值超过允许的上限。': 'Value exceeds the allowed maximum.',
    '车库含损坏或超长的记录。': 'Garage contains corrupted or overly long records.',
    '车辆里程字段不完整，无法确定车辆归属。': 'Vehicle mileage field is incomplete; cannot determine vehicle ownership.',
    '动力、操控或总点数不符合车辆的调校限制。': 'Power, handling, or total points do not meet this vehicle\'s tune limits.',
    '存档文字损坏，无法安全识别车辆。': 'Save text is corrupted; vehicles cannot be identified safely.',
    '无法识别车辆，请检查车型与存档版本。': 'Unrecognized vehicle. Check the model and save version.',
    '星数、连胜或胜场记录冲突，已停止。': 'Conflicting stars, win streak, or wins records; stopped.',
    '同一车辆有相互冲突的记录，已停止。': 'The same vehicle has conflicting records; stopped.',
    '请重新选择车辆。': 'Please choose the vehicle again.',
    '此字段只读或原档没有对应记录。': 'This field is read-only or absent from the original save.',
    '此车没有调校记录。': 'This car has no tune records.',
    '备份已变化，请重新打开原件并备份。': 'The backup has changed. Reopen the original and back it up again.',
    '原件已变化，请重新打开。': 'The original file has changed. Please reopen it.',
    '请先填写所有超限或异常的数值。': 'Fill in all out-of-range or invalid values first.',
    '请先核对并确认修改。': 'Review and confirm the changes first.',
    '只读战绩或车辆清单发生变化，已停止。': 'Read-only records or the vehicle list changed; stopped.',
    '车辆数据不符合预览，已停止。': 'Vehicle data does not match the preview; stopped.',
    '请手动修正异常数值。': 'Please correct the invalid values manually.'
  };

  /* 动态文案（正则） */
  var R = [
    [/^车辆 (\d+) \/ (\d+)$/, 'Vehicle $1 / $2'],
    [/^车辆 (\d+)$/, 'Vehicle $1'],
    [/^共修改 (\d+) 项$/, '$1 change(s)'],
    [/^(\d+) 马力 \/ (.+)$/, '$1 HP / $2'],
    [/^(\d+) 辆车  ·  副本最高里程 ([\d,]+) 公里$/, '$1 cars · Highest mileage in copy: $2 km'],
    [/^(\d+) 辆车\n最高里程  ([\d,]+) 公里$/, '$1 cars\nHighest mileage: $2 km'],
    [/^(\d+) 辆车  ·  副本最高里程 ([\d,]+) 公里\n\n$/, '$1 cars · Highest mileage in copy: $2 km\n\n'],
    [/^最高里程  ([\d,]+) 公里$/, 'Highest mileage: $1 km'],
    [/^允许 0 至 ([\d,]+)$/, 'Allowed 0 to $1'],
    [/^(异常 · )?允许 0 至 ([\d,]+)$/, 'Invalid · allowed 0 to $2'],
    [/^允许 0 至 ([\d,]+)\s*(\S*)$/, 'Allowed 0 to $1'],
    [/^车库第 (\d+) 行 · (.*)$/, function (m, n, rest) { return 'Garage line ' + n + ' · ' + tr(rest); }],
    [/^车库整理后第 (\d+) 行 · (.*)，已停止生成$/, function (m, n, rest) { return 'Garage line ' + n + ' after cleanup · ' + tr(rest) + ' — generation stopped'; }],
    [/^第 (\d+) 行里程越界。仅将副本从 16,777,216 公里回退到游戏上限 16,777,215 公里。$/, 'Line $1 mileage out of range. In this copy only, mileage will be rolled back from 16,777,216 km to the game limit of 16,777,215 km.'],
    [/^副本将隔离 (\d+) 行异常车型成绩和 (\d+) 行异常分段，保留总成绩及其余有效明细。$/, 'This copy will isolate $1 invalid car-time rows and $2 invalid split rows; overall totals and other valid details are kept.'],
    [/^已通过游戏导入格式校验。请导入空槽，核对后再继续游戏。$/, 'Passed the game import format check. Import into an empty slot, verify, then continue playing.'],
    [/^允许范围  (0 – [\d,]+)(?: ([\u4e00-\u9fa5a-z]+))?$/, function (m, range, unit) { return 'Allowed range  ' + range + (unit ? ' ' + (D[unit] || unit) : ''); }],
    [/^(超出范围，请输入 )(0 – [\d,]+)(?: ([\u4e00-\u9fa5a-z]+))?$/, function (m, pre, range, unit) { return 'Out of range. Enter ' + range + (unit ? ' ' + (D[unit] || unit) : ''); }],
    [/^([\d,]+(?:\.[\d]+)?) (场|章|点)$/, function (m, n, unit) { return n + ' ' + (D[unit] || unit); }],
    [/^共 (\d+) 个称号$/, '$1 titles'],
    [/^匹配 (\d+) 个$/, '$1 matches'],
    [/^显示更多（剩余 (\d+) 个）$/, 'Show more ($1 left)'],
    [/^未知称号 · #(\d+)$/, 'Unknown title · #$1'],
    [/^不支持的字符：([\s\S]+)$/, function (m, rest) { return 'Unsupported character(s): ' + rest.replace(/「|」/g, '"'); }],
    [/^最多 5 个字符（当前 (\d+) 个）$/, 'At most 5 characters (currently $1)'],
    [/^共 (\d+) 行 · (\d+) 字符$/, '$1 lines · $2 chars'],
    [/^(\d+) 处改动$/, '$1 change(s)']
  ];

  function sub(text, re, rep) {
    var m = text.match(re);
    if (!m) return null;
    if (typeof rep === 'function') return rep.apply(null, m);
    return text.replace(re, rep);
  }

  /** 翻译任意引擎 / 桥接层字符串；找不到译文时原样返回。 */
  function tr(text) {
    if (lang !== 'en' || typeof text !== 'string' || text === '') return text;
    if (Object.prototype.hasOwnProperty.call(D, text)) return D[text];
    for (var i = 0; i < R.length; i++) {
      var m = text.match(R[i][0]);
      if (m) {
        var rep = R[i][1];
        if (typeof rep === 'function') return text.replace(R[i][0], rep);
        return text.replace(R[i][0], rep);
      }
    }
    // 组合文案：按行拆分（多行提示）
    if (text.indexOf('\n') >= 0) {
      var lines = text.split('\n');
      var changed = false;
      for (var k = 0; k < lines.length; k++) {
        var t = tr(lines[k]);
        if (t !== lines[k]) { lines[k] = t; changed = true; }
      }
      if (changed) return lines.join('\n');
    }
    // 组合文案：'· 标签'（如调校页档位说明）
    var md = text.match(/^·\s*([\s\S]+)$/);
    if (md) { var dtr = tr(md[1]); if (dtr !== md[1]) return '· ' + dtr; }
    // 组合文案：按 ' · ' 分段（总览小标题、记录列表）
    if (text.indexOf(' · ') >= 0) {
      var parts = text.split(' · ');
      var ch = false;
      for (var p = 0; p < parts.length; p++) {
        var tp = tr(parts[p]);
        if (tp !== parts[p]) { parts[p] = tp; ch = true; }
      }
      if (ch) return parts.join(' · ');
    }
    // 组合文案：核对页底部说明（两种模式 × 两种备份状态 × 固定尾句）
    var m2 = text.match(/^(已解锁限制：战绩与调校可超出原版范围，另存副本未经游戏标准格式校验；Cinder 存档有校验机制，通过游戏导入不一定可行，请自行测试。|已解锁限制：战绩与调校可超出原版范围；明文 garage 从存档目录提取 garage 源文件，修改并另存后替换回该源文件，可用性以游戏实测为准。|保留原档、对战星数、连胜和胜场。)(原件备份已核验。|备份已发起下载（未回读验证）。|请先保存一份原始文件备份。|明文 garage 无需先备份原件，核对后可直接另存副本；另存后替换回存档目录中的 garage 源文件，原档不会被修改，可用性以游戏实测为准。)(新文件未加密，请妥善保管。)$/);
    if (m2) return tr(m2[1]) + ' ' + tr(m2[2]) + ' ' + tr(m2[3]);
    // 组合文案：桥接层另存确认（可选的警告 + 固定说明）
    var m3 = text.match(/^([\s\S]*?)\n\n(请确认已核对全部变动。新文件未加密，请保存在本机。原档和备份均会保留。|请确认已核对全部变动。明文 garage 不执行 Cinder 校验，将直接另存新副本；原档不会被修改，另存后请替换回存档目录中的 garage 源文件，修改可用性以游戏实测为准。)$/);
    if (m3) return tr(m3[1]) + '\n\n' + tr(m3[2]);
    return text;
  }

  /** 翻译 DOM 子树中的文本节点与可读属性。 */
  function localize(root) {
    if (lang !== 'en' || !root || !root.ownerDocument) return;
    var doc = root.ownerDocument;
    var walker = doc.createTreeWalker(root, 4 /* SHOW_TEXT */, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var raw = nodes[i].nodeValue;
      if (!raw || !/[\u4e00-\u9fa5]/.test(raw)) continue;
      var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !m[2]) continue;
      var out = tr(m[2]);
      if (out !== m[2]) nodes[i].nodeValue = m[1] + out + m[3];
    }
    var attrs = ['aria-label', 'placeholder', 'title', 'alt'];
    var els = root.querySelectorAll('[aria-label],[placeholder],[title],[alt]');
    for (var j = 0; j < els.length; j++) {
      for (var k = 0; k < attrs.length; k++) {
        var v = els[j].getAttribute(attrs[k]);
        if (v && /[\u4e00-\u9fa5]/.test(v)) {
          var tv = tr(v);
          if (tv !== v) els[j].setAttribute(attrs[k], tv);
        }
      }
    }
  }

  function applyStatic() {
    try {
      document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
      document.title = lang === 'en' ? 'Cinder Save Studio 2.0' : 'Cinder 存档工坊';
      var meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', lang === 'en'
          ? 'Cinder Save Studio 2.0 Web: inspect, repair, edit, and save Project Cinder saves locally in your browser. Pure static, zero dependencies, saves are never uploaded.'
          : 'Cinder 存档工坊 2.0 网页版：在浏览器本机检查、修复、编辑并另存 Project Cinder 存档。纯静态、零依赖，存档不会上传。');
      }
    } catch (e) { /* 忽略 */ }
  }

  var api = {
    get lang() { return lang; },
    isEN: function () { return lang === 'en'; },
    t: function (zh, en) { return lang === 'en' ? en : zh; },
    tr: tr,
    localize: localize,
    onChange: null,
    setLang: function (next) {
      var l = next === 'en' ? 'en' : 'zh';
      if (l === lang) return;
      lang = l;
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* 忽略 */ }
      applyStatic();
      if (typeof api.onChange === 'function') api.onChange();
    }
  };

  window.I18N = api;
  applyStatic();
})();