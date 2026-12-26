/*!
 * Cinder 存档工坊 2.0 · 网页版桥接层（零依赖）
 *
 * 复刻安卓版 RescueActivity 的界面协议与状态机：页面（studio.js）通过
 * window.Cinder.send(json) 发送 {op, index, ...}，本层回调用
 * window.opened / receive / written / failed / notice / working / goBack。
 *
 * 文件读写全部在浏览器本机完成，不发起任何网络请求：
 *   - 支持 File System Access API 的浏览器（桌面 Chrome / Edge 等）：直接读写所选文件，
 *     另存前检查目标为空文件，写出后回读新副本逐字节比对，原档与备份变化时重新校验。
 *   - 其他浏览器：降级为 <input type="file"> 读取 + 浏览器下载写出（无法回读磁盘文件，
 *     备份与原件校验改用首次读入的字节快照）。
 */
(function () {
  'use strict';

  var Core = window.CinderCore;
  if (!Core) return;
  var CinderError = Core.CinderError;
  var Studio = Core.Studio;
  var BundleData = Core.BundleData;

  var OPEN = 'open';
  var BACKUP = 'backup';
  var EXPORT = 'export';
  var GENERIC = '操作失败。请检查文件权限、剩余空间和原文件。未核验的文件请勿导入。';
  var SAME_FILE = '请使用系统文件选择器，另存时请选择新的空文件。';
  var SAFE_MESSAGE = /^[\u4e00-\u9fa5][^\/\\\r\n]{0,150}$/;

  var state = {
    busy: false,
    pending: null,
    studio: null,
    source: null,
    originalBytes: null,
    saved: null,
    plan: null,
    diagnosis: '',
    unlock: false,
    rawApplied: false,
    pickerIssue: '',
    pickerNotice: '',
    lastOutput: null,
    lastWrite: null
  };

  /* ---------- 与页面通信 ---------- */

  function emit(name, arg) {
    var fn = window[name];
    if (typeof fn === 'function') fn(arg);
  }

  function notify(msg) { emit('notice', msg); }

  /** 对应 Java lock(boolean)：切换忙碌遮罩并记录状态。 */
  function lock(z) {
    state.busy = !!z;
    emit('working', !!z);
  }

  function describeError(th) {
    if (!th) return '';
    var name = th.name || (th.constructor && th.constructor.name) || 'Error';
    var msg = typeof th.message === 'string' ? th.message : String(th);
    msg = msg.replace(/[\r\n]+/g, ' ').slice(0, 240);
    return '[' + name + ']' + (msg ? ' ' + msg : '');
  }

  /** 对应 Java fail(Throwable)：只透传原版中文业务提示，其余折叠成通用提示；真实错误写入诊断摘要。 */
  function fail(th) {
    var msg = th && th.message;
    var keep = (th instanceof CinderError) && typeof msg === 'string' && SAFE_MESSAGE.test(msg);
    var diag = '';
    if (!keep) {
      msg = GENERIC;
      var detail = describeError(th);
      if (detail) diag = '\n失败原因：' + detail;
    }
    state.diagnosis = 'Cinder 存档工坊 2.0 · ' + msg + (state.pickerIssue ? '\n' + state.pickerIssue : '') + diag;
    if (window.I18N) msg = window.I18N.tr(msg);
    lock(false);
    emit('failed', msg);
  }

  /** 原生文件选择器失败时改走兼容方式，并记录原因供诊断摘要使用。 */
  function fallbackFromPicker(e) {
    state.pickerIssue = '系统选择器失败，已尝试兼容方式：' + describeError(e);
    state.pickerNotice = '系统文件选择器不可用，已切换为兼容方式。';
    notify(state.pickerNotice);
  }

  function noteRuntimeFallback(reason, e) {
    var line = reason + '：' + describeError(e);
    state.pickerIssue = state.pickerIssue ? state.pickerIssue + '\n' + line : line;
  }

  /** 界面语言取词：英文模式取译文，否则保留中文原样。 */
  function L(zh, en) {
    return (window.I18N && window.I18N.isEN()) ? en : zh;
  }

  /* ---------- 原版小工具 ---------- */

  function bytesEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  /** org.json getString：字符串原样返回，数字等转为字符串，null/缺失视为类型错误。 */
  function jsonString(obj, name) {
    if (!(name in obj)) throw new Error('missing:' + name);
    var v = obj[name];
    if (v === null || v === undefined) throw new Error('null:' + name);
    return typeof v === 'string' ? v : String(v);
  }

  /** org.json getInt：整数或整数字符串。 */
  function jsonInt(obj, name) {
    if (!(name in obj)) throw new Error('missing:' + name);
    var v = obj[name];
    if (typeof v === 'number' && Number.isInteger(v)) return v;
    if (typeof v === 'string' && /^[+-]?\d+$/.test(v)) {
      var n = Number(v);
      if (Number.isSafeInteger(n)) return n;
    }
    throw new Error('badInt:' + name);
  }

  /** Integer.parseInt：严格十进制整数，失败抛异常（由 fail 折叠为通用提示）。 */
  function parseIntStrict(text) {
    var s = String(text);
    if (!/^[+-]?\d+$/.test(s)) throw new Error('badInt');
    var n = Number(s);
    if (n > 2147483647 || n < -2147483648) throw new Error('badInt');
    return n;
  }

  /* ---------- 数据快照 buildData ---------- */

  function buildData(studio, backup) {
    var cars = [];
    for (var i = 0; i < studio.cars.length; i++) {
      var car = studio.cars[i];
      cars.push({
        label: car.label,
        stock: car.stock,
        full: car.full,
        tunable: car.tunable,
        bad: car.needsInput(),
        stars: car.nowStars,
        streak: car.nowStreak,
        wins: car.nowWins,
        racePower: car.hasRacePower(),
        before: {
          km: car.before[0], race: car.before[1], story: car.before[2], title: car.before[3],
          power: car.firstPower, handling: car.firstHandling,
          stars: car.stars, streak: car.streak, wins: car.wins
        },
        now: {
          km: car.now[0], race: car.now[1], story: car.now[2], title: car.now[3],
          power: car.power, handling: car.handling,
          stars: car.nowStars, streak: car.nowStreak, wins: car.nowWins
        }
      });
    }
    var name = studio.nameBefore === null ? null : { before: studio.nameBefore.slice(), now: studio.nameNow.slice() };
    var data = { cars: cars, name: name, source: studio.source, backup: !!backup, garageOnly: studio.garageOnly, unlock: !!state.unlock };
    if (state.lastWrite && state.lastWrite.fallback) data.writeFallback = true;
    return data;
  }

  /* ---------- 读取与写入 ---------- */

  /**
   * 读取一个来源的完整字节。
   * 来源为 { handle }（File System Access）或 { fallback: true, name, bytes }（快照）。
   * BundleData.read 保持与原版相同的 3 MiB 上限与提示文案。
   */
  async function readSource(src) {
    if (src.fallback) return BundleData.read(src.bytes);
    var file = await src.handle.getFile();
    var buffer = await file.arrayBuffer();
    return BundleData.read(new Uint8Array(buffer));
  }

  function hasPicker() {
    return typeof window.showOpenFilePicker === 'function' && typeof window.showSaveFilePicker === 'function';
  }

  /** 选择要打开的原档。返回来源对象；用户取消返回 null。 */
  async function chooseOpen() {
    if (hasPicker()) {
      var handles;
      try {
        handles = await window.showOpenFilePicker({
          multiple: false,
          excludeAcceptAllOption: false
        });
      } catch (e) {
        if (e && e.name === 'AbortError') return null;
        fallbackFromPicker(e);
        return pickWithInput();
      }
      if (!handles || !handles.length) return null;
      return { handle: handles[0] };
    }
    return pickWithInput();
  }

  /** 降级打开：input[type=file]，监听 cancel，辅以焦点 / 可见性兜底与超时释放 pending。 */
  function pickWithInput() {
    return new Promise(function (resolve, reject) {
      var input = document.createElement('input');
      input.type = 'file';
      input.setAttribute('aria-hidden', 'true');
      input.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      var settled = false;
      var checkTimer = 0;
      var watchdog = 0;
      function finish(value, err) {
        if (settled) return;
        settled = true;
        clearTimeout(checkTimer);
        clearTimeout(watchdog);
        window.removeEventListener('focus', onFocus);
        document.removeEventListener('visibilitychange', onVisible);
        try { input.remove(); } catch (_) { /* 已移除 */ }
        if (err) reject(err); else resolve(value);
      }
      function checkCancel() {
        if (!settled && (!input.files || !input.files.length)) finish(null);
      }
      function scheduleCancelCheck() {
        if (settled) return;
        clearTimeout(checkTimer);
        // 给部分浏览器留出焦点恢复后填充 files / 派发 change 的时间，避免误判取消。
        checkTimer = setTimeout(checkCancel, 600);
      }
      function onFocus() { scheduleCancelCheck(); }
      function onVisible() { if (!document.hidden) scheduleCancelCheck(); }
      input.addEventListener('change', function () {
        var file = input.files && input.files[0];
        if (!file) { finish(null); return; }
        file.arrayBuffer().then(function (buffer) {
          var bytes;
          try {
            bytes = BundleData.read(new Uint8Array(buffer));
          } catch (e) {
            finish(null, e);
            return;
          }
          finish({ fallback: true, name: file.name, bytes: bytes });
        }, function (err) { finish(null, err); });
      });
      input.addEventListener('cancel', function () { finish(null); });
      window.addEventListener('focus', onFocus);
      document.addEventListener('visibilitychange', onVisible);
      // 某些 WebView 既不派发 change/cancel 也不恢复焦点时，超时释放状态，避免 pending 永久锁死。
      watchdog = setTimeout(function () {
        finish(null, new CinderError('选择文件超时，请重试。'));
      }, 180000);
      try {
        document.body.appendChild(input);
        input.click();
      } catch (e) {
        finish(null, e);
      }
    });
  }

  /** 另存文件名：Cinder 格式与原版保持一致；明文等非 Cinder 存档用「原文件名-时间戳」（保留原扩展名）。 */
  function suggestName(kind) {
    if (state.studio.plaintext) {
      var src = '';
      if (state.source) {
        if (state.source.handle && typeof state.source.handle.name === 'string') src = state.source.handle.name;
        else if (typeof state.source.name === 'string') src = state.source.name;
      }
      var base = src || 'garage';
      var dot = base.lastIndexOf('.');
      var stem = dot > 0 ? base.slice(0, dot) : base;
      var ext = dot > 0 ? base.slice(dot) : '';
      return stem + '-' + Date.now() + ext;
    }
    var ext = '.cindergarage';
    if (kind !== EXPORT) {
      if (state.studio.garageOnly) ext = '.cgp';
      else if (state.studio.source === '游戏救援副本') ext = '.cinderrescue';
    }
    return (kind === BACKUP ? 'Cinder-Original-' : 'Cinder-Recovered-') + Date.now() + ext;
  }

  /** 选择另存目标。返回 null（取消）、{ rejected: true }（选中了原档或备份）或 { handle } / { fallback, name }。 */
  async function chooseTarget(kind) {
    var name = suggestName(kind);
    if (!hasPicker()) return { fallback: true, name: name };
    var handle;
    try {
      var saveOpts = { suggestedName: name, excludeAcceptAllOption: false };
      // 明文车库可能无扩展名：不限定 types，让保存对话框保留原名与无扩展名文件名
      if (!state.studio.plaintext) {
        saveOpts.types = [{ description: 'Cinder 存档', accept: { 'application/octet-stream': ['.cindergarage', '.cinderrescue', '.cgp'] } }];
      }
      handle = await window.showSaveFilePicker(saveOpts);
    } catch (e) {
      if (e && e.name === 'AbortError') return null;
      fallbackFromPicker(e);
      return { fallback: true, name: name };
    }
    if (!handle) return null;
    if (await sameAs(handle, state.source) || await sameAs(handle, state.saved)) return { rejected: true };
    return { handle: handle };
  }

  async function sameAs(handle, other) {
    if (!other || !other.handle || typeof handle.isSameEntry !== 'function') return false;
    try { return await handle.isSameEntry(other.handle); } catch (e) { return false; }
  }

  /**
   * 写出新文件。对应 NewDocument.save：
   *   目标为空或不存在才可以写入 → 写后回读逐字节比对 → 失败时提示改存到下载目录。
   * 降级模式直接触发浏览器下载（浏览器负责落盘，无法回读）。
   */
  async function writeNewFile(target, bytes) {
    if (target.fallback) {
      state.lastOutput = { name: target.name, bytes: bytes.slice() };
      download(target.name, bytes);
      return;
    }
    var handle = target.handle;
    var existing = null;
    try { existing = await handle.getFile(); }
    catch (e) { if (!e || e.name !== 'NotFoundError') throw e; }
    if (existing && existing.size > 0) throw new CinderError('目标不是空文件，请使用新文件名');
    var writable = await handle.createWritable({ keepExistingData: false });
    try {
      await writable.write(bytes);
      await writable.close();
    } catch (e) {
      try { await writable.abort(); } catch (_) { /* 已关闭或已中止 */ }
      throw e;
    }
    var back = new Uint8Array(await (await handle.getFile()).arrayBuffer());
    if (!bytesEqual(back, bytes)) throw new CinderError('回读校验失败，请改存到本机下载目录');
  }

  function isMobileShareTarget() {
    var ua = navigator.userAgent || '';
    return /iP(hone|ad|od)/.test(ua) || /Android/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function tryShareDownload(name, bytes) {
    if (!isMobileShareTarget()) return false;
    if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') return false;
    var file;
    try { file = new File([bytes], name, { type: 'application/octet-stream' }); }
    catch (e) { return false; }
    try { if (!navigator.canShare({ files: [file] })) return false; }
    catch (e) { return false; }
    navigator.share({ files: [file], title: name }).then(function () {}, function (e) {
      if (e && e.name === 'AbortError') return;
      download(name, bytes);
      notify('系统分享不可用，已改为浏览器下载。');
    });
    return true;
  }

  function download(name, bytes) {
    // 统一按二进制触发下载，避免某些手机浏览器 / WebView 将明文 garage 当文本内嵌打开。
    var blob = new Blob([bytes], { type: 'application/octet-stream' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.hidden = true;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }

  /* ---------- 确认对话框（另存新副本） ---------- */

  function confirmAction(title, message, okLabel) {
    return new Promise(function (resolve) {
      var TR = window.I18N ? window.I18N.tr : function (s) { return s; };
      title = TR(title); message = TR(message); okLabel = TR(okLabel);
      var wrap = document.createElement('div');
      wrap.className = 'bottomsheet';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.setAttribute('aria-label', title);
      var sheet = document.createElement('div');
      sheet.className = 'sheet';
      var h = document.createElement('h2');
      h.textContent = title;
      var p = document.createElement('p');
      p.className = 'fine wrap';
      p.textContent = message;
      var ok = document.createElement('button');
      ok.type = 'button';
      ok.className = 'cta';
      ok.textContent = okLabel;
      var cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'cta';
      cancel.textContent = L('取消', 'Cancel');
      cancel.style.background = '#26313e';
      cancel.style.color = '#e6edf5';
      cancel.style.marginTop = '10px';
      sheet.appendChild(h);
      sheet.appendChild(p);
      sheet.appendChild(ok);
      sheet.appendChild(cancel);
      wrap.appendChild(sheet);

      var settled = false;
      function finish(result) {
        if (settled) return;
        settled = true;
        document.removeEventListener('keydown', onKey, true);
        wrap.remove();
        resolve(result);
      }
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); finish(false); }
      }
      // 阻止事件冒泡到页面委托监听（studio.js 只认识带 data-a 的按钮）。
      wrap.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target === wrap) finish(false);
      });
      ok.addEventListener('click', function (e) { e.stopPropagation(); finish(true); });
      cancel.addEventListener('click', function (e) { e.stopPropagation(); finish(false); });
      document.addEventListener('keydown', onKey, true);

      var host = document.querySelector('main') || document.body;
      host.appendChild(wrap);
      // 弹层打开时收起旧提示条，避免 Toast 盖住“确认另存”按钮（原版瞬时提示只有 3.5 秒）。
      var stale = host.querySelectorAll('.toast');
      for (var i = 0; i < stale.length; i++) stale[i].remove();
      try { ok.focus(); } catch (_) { /* 忽略 */ }
    });
  }

  /* ---------- 业务动作 ---------- */

  /** 对应 pick(int i)：进入文件选择，期间忽略重复触发。 */
  async function pick(kind) {
    if (state.pending !== null || state.busy) {
      notify('正在处理，请稍候。');
      return;
    }
    state.pending = kind;
    state.pickerIssue = '';
    state.pickerNotice = '';
    try {
      if (kind === OPEN) {
        var source = await chooseOpen();
        if (source === null) { state.pending = null; return; }
        state.pending = null;
        lock(true);
        await runOpen(source);
      } else {
        var target = await chooseTarget(kind);
        if (target === null) { state.pending = null; return; }
        state.pending = null;
        if (target.rejected) { notify(SAME_FILE); return; }
        lock(true);
        await runSave(kind, target);
      }
    } catch (e) {
      state.pending = null;
      // 选择器阶段的错误：尚未进入写入流程，按原版失败提示收尾。
      fail(e);
    }
  }

  /** 打开流程（对应 RescueActivity.onOpen / open(Uri)）。 */
  async function runOpen(source) {
    var bytes;
    try {
      bytes = await readSource(source);
    } catch (e) {
      // File System Access 句柄读取失败（如 Android SAF 提供商拒绝/文件被移动）时，自动改用兼容文件选择。
      if (!source.fallback && !(e instanceof CinderError)) {
        noteRuntimeFallback('系统句柄读取失败，已尝试兼容方式', e);
        state.pickerNotice = '系统文件读取失败，已切换为兼容方式。';
        notify(state.pickerNotice);
        lock(false);
        state.pending = OPEN;
        var alt = null;
        try { alt = await pickWithInput(); }
        catch (e2) { state.pending = null; fail(e2); return; }
        state.pending = null;
        if (alt === null) return;
        lock(true);
        await runOpen(alt);
        return;
      }
      fail(e);
      return;
    }
    try {
      state.originalBytes = bytes.slice();
      state.rawApplied = false;
      var studio = new Studio(bytes, state.unlock);
      var data = buildData(studio, false);
      var bad = 0;
      for (var i = 0; i < studio.cars.length; i++) if (studio.cars[i].needsInput()) bad++;
      var preview;
      if (bad > 0) {
        preview = '需要手动修正异常数值。';
      } else {
        var review = studio.review();
        if (!review.ready()) {
          data.problem = review.preview(true);
        } else if (!(review.ready() && review.unchanged)) {
          data.automatic = review.preview(true);
        }
        preview = review.ready()
          ? (studio.plaintext
            ? '明文 garage 文本模式：不执行 Cinder 存档校验。'
            : (review.ready() && review.unchanged ? '存档格式正常。' : '可修复，需核对改动。'))
          : review.preview(true);
      }
      state.saved = null;
      state.source = source;
      state.plan = null;
      state.studio = studio;
      state.lastOutput = null;
      state.lastWrite = null;
      if (window.Cinder) window.Cinder.lastWrite = null;
      state.diagnosis = 'Cinder 存档工坊 2.0 · ' + preview;
      lock(false);
      emit('opened', data);
      if (state.pickerNotice) notify(state.pickerNotice);
    } catch (e) {
      fail(e);
    }
  }

  /** 取存档中的车库文本并按行拆分，用于完整文本模式核对页的逐行差异。 */
  function garageLines(bytes) {
    var bd = BundleData.parse(bytes);
    var g = bd.garage, bin = '';
    for (var i = 0; i < g.length; i++) bin += String.fromCharCode(g[i]);
    var text = (typeof TextDecoder === 'function') ? new TextDecoder('utf-8').decode(g) : bin;
    var lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/^\uFEFF/, '').split('\n');
    if (lines.length && lines[lines.length - 1] === '') lines.pop();
    return lines;
  }

  /** 行级差异：返回 [{o, n}]，o 为原行（新增为 null），n 为新行（删除为 null）。 */
  function diffLines(a, b) {
    var n = a.length, m = b.length, out = [];
    if (n * m > 250000) {
      var p = 0;
      while (p < n && p < m && a[p] === b[p]) p++;
      var sa = n - 1, sb = m - 1;
      while (sa >= p && sb >= p && a[sa] === b[sb]) { sa--; sb--; }
      var rem = a.slice(p, sa + 1), add = b.slice(p, sb + 1), k = Math.min(rem.length, add.length);
      for (var i0 = 0; i0 < k; i0++) out.push({ o: rem[i0], n: add[i0] });
      for (var j0 = k; j0 < rem.length; j0++) out.push({ o: rem[j0], n: null });
      for (var k0 = k; k0 < add.length; k0++) out.push({ o: null, n: add[k0] });
      return out;
    }
    var dp = [];
    for (var r = 0; r <= n; r++) dp.push(new Uint32Array(m + 1));
    for (var i = n - 1; i >= 0; i--) {
      for (var j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    var ops = [], x = 0, y = 0;
    while (x < n && y < m) {
      if (a[x] === b[y]) { x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) { ops.push({ o: a[x], n: null }); x++; }
      else { ops.push({ o: null, n: b[y] }); y++; }
    }
    while (x < n) ops.push({ o: a[x++], n: null });
    while (y < m) ops.push({ o: null, n: b[y++] });
    for (var z = 0; z < ops.length; z++) {
      var cur = ops[z];
      if (cur.o !== null && cur.n === null && z + 1 < ops.length && ops[z + 1].o === null && ops[z + 1].n !== null) {
        out.push({ o: cur.o, n: ops[z + 1].n });
        z++;
      } else out.push(cur);
    }
    return out;
  }

  /** 后台处理 edit / tune / raw / review（对应 process(JSONObject)）。 */
  function processOp(op, obj) {
    try {
      state.plan = null;
      if (op === 'edit') {
        var index = jsonInt(obj, 'index');
        var key = jsonString(obj, 'key');
        var reset = obj.reset === true || obj.reset === 'true';
        var value = reset ? null : jsonString(obj, 'value');
        state.studio.edit(index, key, value);
      } else if (op === 'tune') {
        var idx = jsonInt(obj, 'index');
        var power = parseIntStrict(jsonString(obj, 'power'));
        var handling = parseIntStrict(jsonString(obj, 'handling'));
        state.studio.tune(idx, power, handling);
      } else if (op === 'name') {
        if (!Array.isArray(obj.codes)) throw new CinderError('车卡姓名编码格式异常。');
        state.studio.editName(obj.codes);
      } else if (op === 'raw') {
        if (typeof obj.text !== 'string') throw new CinderError('存档文本格式异常。');
        var prevSource = state.studio.source;
        var wasPlaintext = !!state.studio.plaintext;
        var editedBytes = state.studio.rawBytes(obj.text);
        var edited = new Studio(editedBytes, state.unlock);
        edited.source = prevSource;
        edited.plaintext = wasPlaintext;
        edited.rawEdited = true;
        var rawReview = edited.review();
        if (!rawReview.ready()) throw new CinderError(rawReview.preview(true));
        state.studio = edited;
        state.plan = rawReview;
        state.rawApplied = true;
      } else {
        var review = state.studio.review();
        if (!review.ready()) throw new CinderError(review.preview(true));
        state.plan = review;
      }
      var data = buildData(state.studio, state.saved !== null);
      if (state.plan !== null) {
        data.review = state.plan.preview(true).replace('未发现格式异常，保留现有内容。', '副本已通过游戏格式校验。');
        if (state.rawApplied && state.originalBytes && state.plan.output) {
          data.rawDiff = diffLines(garageLines(state.originalBytes), garageLines(state.plan.output));
        }
      }
      lock(false);
      emit('receive', data);
    } catch (e) {
      fail(e);
    }
  }

  /** 备份 / 另存流程（对应 onWritten / write(Uri, int)）。 */
  async function runSave(kind, target) {
    try {
      var forceFallback = false;
      var sourceBytes;
      try {
        sourceBytes = await readSource(state.source);
      } catch (e) {
        if (!state.source || state.source.fallback || (e instanceof CinderError)) throw e;
        noteRuntimeFallback('重新读取原件失败，改用首次读入的快照', e);
        notify('无法重新读取原文件，已改用首次读入的快照并切换为浏览器下载。');
        forceFallback = true;
        sourceBytes = state.originalBytes ? state.originalBytes.slice() : null;
      }
      if (!state.originalBytes || !bytesEqual(sourceBytes, state.originalBytes)) {
        throw new CinderError('原件已变化，请重新打开。');
      }
      if (kind === EXPORT) {
        // 明文 garage 不是加密整包，无需先做备份即可直接另存新副本（原档不会被改写）
        if (!(state.studio && state.studio.plaintext)) {
          if (state.saved === null) throw new CinderError('请先备份原件。');
          var savedBytes;
          try {
            savedBytes = await readSource(state.saved);
          } catch (e) {
            if (state.saved.fallback || (e instanceof CinderError)) throw e;
            noteRuntimeFallback('重新读取备份失败，改用内存快照', e);
            notify('无法重新读取备份，已改用内存快照并切换为浏览器下载。');
            forceFallback = true;
            savedBytes = state.originalBytes ? state.originalBytes.slice() : null;
          }
          if (!state.originalBytes || !bytesEqual(savedBytes, state.originalBytes)) {
            throw new CinderError('备份已变化，请重新打开原件并备份。');
          }
        }
      }
      var out = kind === BACKUP
        ? state.originalBytes.slice()
        : state.studio.verified(state.plan, true);
      var usedTarget = target;
      if (forceFallback && !usedTarget.fallback) {
        usedTarget = { fallback: true, name: suggestName(kind) };
      }
      try {
        await writeNewFile(usedTarget, out);
      } catch (e) {
        if (usedTarget.fallback) throw e;
        // “目标不是空文件”属于业务规则，不自动改写为下载；其余句柄/SAF 写入错误自动降级下载。
        if ((e instanceof CinderError) && e.message === '目标不是空文件，请使用新文件名') throw e;
        noteRuntimeFallback('系统句柄写入失败，已切换为浏览器下载', e);
        notify('系统文件写入失败，已切换为浏览器下载。');
        usedTarget = { fallback: true, name: suggestName(kind) };
        await writeNewFile(usedTarget, out);
      }
      // 降级下载没有可回读的句柄：备份与“已另存”都以本次写出的字节快照为准。
      var stored = usedTarget.fallback ? { fallback: true, name: usedTarget.name, bytes: out.slice() } : usedTarget;
      if (kind === BACKUP) state.saved = stored;
      state.lastWrite = { backup: kind === BACKUP, fallback: !!usedTarget.fallback, name: usedTarget.name || '' };
      if (window.Cinder) window.Cinder.lastWrite = state.lastWrite;
      lock(false);
      emit('written', kind === BACKUP);
    } catch (e) {
      fail(e);
    }
  }

  /* ---------- 复制诊断摘要 ---------- */

  function copyDiagnosis() {
    if (state.diagnosis === '') return;
    var text = state.diagnosis;
    var done = function () { notify('已复制诊断摘要，不含个人车辆数据。'); };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(done, function () {
        if (legacyCopy(text)) done();
      });
    } else if (legacyCopy(text)) {
      done();
    }
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ---------- 入口：window.Cinder.send ---------- */

  function send(raw) {
    if (typeof raw !== 'string' || raw.length > 600000) return;
    if (state.busy || state.pending !== null) {
      if (raw.length <= 512) notify('正在处理，请稍候。');
      return;
    }

    // 完整文本模式携带整份车库文本，单独放宽长度限制；其余操作仍保持 512 字节上限（超长静默忽略）。
    var longMsg = raw.length > 512;
    var obj, op;
    try {
      obj = JSON.parse(raw);
      if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('bad');
      op = jsonString(obj, 'op');
    } catch (e) {
      if (!longMsg) notify('请重新选择操作。');
      return;
    }
    if (longMsg && op !== 'raw') return;

    if (op === 'open') {
      pick(OPEN);
      return;
    }
    if (op === 'copy') {
      copyDiagnosis();
      return;
    }
    if (op === 'unlock') {
      // 解锁限制开关：不涉及文件读写，页面本地也会同步切换展示
      state.unlock = obj.on === true;
      state.plan = null;
      if (state.studio !== null && typeof state.studio.setUnlock === 'function') state.studio.setUnlock(state.unlock);
      return;
    }
    if (op === 'redownload') {
      if (!state.lastOutput) { notify('没有可重新下载的副本。'); return; }
      if (tryShareDownload(state.lastOutput.name, state.lastOutput.bytes)) {
        notify('已打开系统分享面板，请选择“保存到文件”或“下载”。');
      } else {
        download(state.lastOutput.name, state.lastOutput.bytes);
        notify('已再次发起下载。');
      }
      return;
    }
    if (state.studio === null) return;
    if (op === 'rawedit') {
      try {
        emit('rawopened', { text: state.studio.draftText() });
      } catch (e) {
        fail(e);
      }
      return;
    }

    if (op === 'backup') {
      if (state.plan === null || !state.plan.ready()) { notify('请先完成核对。'); return; }
      pick(BACKUP);
      return;
    }
    if (op === 'save') {
      if (!((state.saved !== null || (state.studio && state.studio.plaintext)) && state.plan !== null && state.plan.ready())) {
        notify('请先完成核对并备份原件。');
        return;
      }
      var repair = state.plan;
      var plainSave = !!(state.studio && state.studio.plaintext);
      var confirmMsg = plainSave
        ? '请确认已核对全部变动。明文 garage 不执行 Cinder 校验，将直接另存新副本；原档不会被修改，另存后请替换回存档目录中的 garage 源文件，修改可用性以游戏实测为准。'
        : '请确认已核对全部变动。新文件未加密，请保存在本机。原档和备份均会保留。';
      var message = (repair.needsConsent() ? repair.warnings() + '\n\n' : '') + confirmMsg;
      confirmAction('确认另存新副本', message, '确认另存').then(function (ok) {
        if (!ok) return;
        if (state.plan !== repair || (!plainSave && state.saved === null)) {
          notify('方案已变化，请重新核对。');
          return;
        }
        pick(EXPORT);
      });
      return;
    }
    if (op === 'edit' || op === 'tune' || op === 'review' || op === 'raw' || op === 'name') {
      lock(true);
      setTimeout(function () { processOp(op, obj); }, 0);
      return;
    }
  }

  window.Cinder = { send: send, lastWrite: null };
  // 脚本加载完成即可交互，不再等待 window.load（计数图片慢或被拦截时不会吞掉首次点击）。
})();