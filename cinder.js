/*!
 * Cinder 存档工坊 2.0 · 网页版核心引擎（纯 JavaScript，零依赖）
 *
 * 本文件是 Cinder-Save-Studio-2.0 安卓版原生层（Java + librescue.so）的逐条移植：
 *   - BundleData：.cindergarage / .cinderrescue 整包与 .cgp 本地车库单文件的解析与编码
 *   - Validators：librescue.so 中 save_unpack / save_garage_valid / save_records_valid /
 *                 cc_valid / save_extra_valid 的等价实现（游戏导入格式校验）
 *   - Repair：存档检查、自动修复与核对文案（对应 Repair.java 及 Repair.garage/times 的字节码还原）
 *   - Studio：车辆读取、字段修改、调校、评审与另存前的只读保护
 * 所有文本均为原版中文文案；所有数值边界与原版一致。
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.CinderCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 0. 基础：异常类型、字节与字符串工具
  // ---------------------------------------------------------------------------

  /** 对应 java.io.IOException（带中文提示语） */
  class CinderError extends Error {
    constructor(message) { super(message); this.name = 'CinderError'; }
  }

  const TE = new TextEncoder();
  const B0 = 0n;
  const I64_MAX = 9223372036854775807n;
  const I64_MIN = -9223372036854775808n;

  function u8(str) { return TE.encode(str); }

  /** 严格 UTF-8 解码（对应 StandardCharsets.UTF_8.newDecoder()） */
  function utf8Strict(bytes, message) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch (e) { throw new CinderError(message); }
  }

  function rd32(b, i) {
    return ((b[i] & 255) | ((b[i + 1] & 255) << 8) | ((b[i + 2] & 255) << 16) | ((b[i + 3] & 255) << 24)) >>> 0;
  }
  function rd32s(b, i) { return rd32(b, i) | 0; }
  function put32(b, i, v) {
    b[i] = v & 255; b[i + 1] = (v >>> 8) & 255; b[i + 2] = (v >>> 16) & 255; b[i + 3] = (v >>> 24) & 255;
  }
  function rd64u(b, i) {
    let v = 0n;
    for (let k = 7; k >= 0; k--) v = (v << 8n) | BigInt(b[i + k] & 255);
    return v;
  }
  function reverseBytes(v) {
    v = v >>> 0;
    return (((v & 255) << 24) | (((v >>> 8) & 255) << 16) | (((v >>> 16) & 255) << 8) | ((v >>> 24) & 255)) >>> 0;
  }

  const CRC_TABLE = (function () {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? ((c >>> 1) ^ 0xEDB88320) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(b, start, end) {
    let c = 0xFFFFFFFF;
    for (let i = start; i < end; i++) c = CRC_TABLE[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function fnv1a(b, start, end) {
    let h = 0x811C9DC5 >>> 0;
    for (let i = start; i < end; i++) h = Math.imul(h ^ (b[i] & 255), 0x01000193) >>> 0;
    return h >>> 0;
  }
  function bytesEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function asciiPrefix(bytes) {
    const n = Math.min(bytes.length, 16);
    let s = '';
    for (let i = 0; i < n; i++) { const c = bytes[i]; s += c < 128 ? String.fromCharCode(c) : '\uFFFD'; }
    return s;
  }
  function binStr(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return s;
  }

  /** Java String.trim()：去掉两端 <= U+0020 的字符 */
  function jtrim(s) {
    let a = 0, b = s.length;
    while (a < b && s.charCodeAt(a) <= 32) a++;
    while (b > a && s.charCodeAt(b - 1) <= 32) b--;
    return s.slice(a, b);
  }
  /** Java s.split(sep, limit)，sep 为单字符字面量，limit > 0 */
  function jsplit(s, sep, limit) {
    const out = [];
    let i = 0;
    for (;;) {
      if (out.length === limit - 1) { out.push(s.slice(i)); break; }
      const j = s.indexOf(sep, i);
      if (j < 0) { out.push(s.slice(i)); break; }
      out.push(s.slice(i, j));
      i = j + sep.length;
    }
    return out;
  }
  /** Java s.split("[ \t]+", limit)（用于 Repair 统计里程） */
  function jsplitWs(s, limit) {
    const out = [];
    let i = 0;
    const re = /[ \t]+/g;
    while (out.length < limit - 1) {
      re.lastIndex = i;
      const m = re.exec(s);
      if (!m) break;
      if (m.index === 0) { i = m[0].length; continue; }
      out.push(s.slice(i, m.index));
      i = m.index + m[0].length;
    }
    out.push(s.slice(i));
    return out;
  }

  // ---------------------------------------------------------------------------
  // 1. 数据表（来自 Models.java 与 librescue.so 的 CARDB / ROWS）
  // ---------------------------------------------------------------------------

  // 车型目录：7 组 48 辆，顺序、名称、颜色槽位数均取自 librescue.so 的 CARDB
  const CAR_GROUPS = [
    [["GEMBALLA Avalanche", 5], ["GEMBALLA 3.8RS", 5], ["GEMBALLA RSR", 5]],
    [["Mazda ROADSTER [NCEC]", 6], ["Mazda RX－8 Type S [SE3P]", 6], ["Mazda RX－7 Type R BATHURST R [FD3S]", 6], ["Mazda Savanna RX－7 GT－X [FC3S]", 5], ["Mazda Eunos Cosmo TYPE－S [JCESE]", 6], ["Mazda Mazdaspeed Atenza [GG3P]", 6]],
    [["MITSUBISHI LANCER EVOLUTION И GSR [CZ4A]", 5], ["MITSUBISHI LANCER EVOLUTION З MR GSR [CT9A]", 4], ["MITSUBISHI LANCER EVOLUTION 8 MR GSR [CT9A]", 4], ["MITSUBISHI LANCER EVOLUTION Е GSR [CP9A]", 5], ["MITSUBISHI LANCER EVOLUTION Д GSR [CP9A]", 5], ["MITSUBISHI LANCER EVOLUTION В GSR [CE9A]", 5], ["MITSUBISHI GTO TWINTURBO [Z16A]", 5]],
    [["NISSAN GT－R [R35]", 6], ["NISSAN FAIRLADY Z 370Z [Z34]", 6], ["NISSAN FAIRLADY Z Version S [Z33]", 6], ["NISSAN FAIRLADY Z 300ZX [Z32]", 6], ["NISSAN FAIRLADY Z 300ZX [Z31]", 4], ["NISSAN FAIRLADY Z [S30]", 6], ["NISSAN SILVIA spec－R [S15]", 6], ["NISSAN 180SX [RPS13]", 6], ["NISSAN SKYLINE GT－R [KPGC10]", 4], ["NISSAN SKYLINE GT－R [BNR32]", 6], ["NISSAN SKYLINE GT－R V－spec [BCNR33]", 6], ["NISSAN SKYLINE GT－R V－specБ [BNR34]", 5]],
    [["SUBARU IMPREZA WRX STI [GRB]", 6], ["SUBARU IMPREZA WRX STI [GDB－F]", 6], ["SUBARU IMPREZA WRX STi [GDB－C]", 5], ["SUBARU IMPREZA WRX STi Version Е [GC8]", 5], ["SUBARU LEGACY B4 2.0GT spec.B [BL5]", 5], ["SUBARU ALCYONE SVX [CXD]", 6]],
    [["TOYOTA SUPRA RZ [JZA80]", 6], ["TOYOTA SUPRA [JZA70] 2.5GT TWINTURBO R", 5], ["TOYOTA MR2 GT－S [SW20]", 5], ["TOYOTA CHASER Tourer V [JZX100]", 5], ["TOYOTA CELSIOR [UCF10]", 5], ["TOYOTA ARISTO V300 [JZS161]", 6]],
    [["TOYOTA COROLLA", 6], ["TOYOTA HIACE", 6], ["SUBARU R2", 6], ["TOYOTA ARISTO V300 [JZS161]（個タク仕様）", 1], ["TOYOTA CELSIOR [UCF10]（個タク仕様）", 1], ["Mazda Mazdaspeed Atenza [GG3P]（教習車仕様）", 1], ["TOYOTA HIACE HIGH LIFT", 6], ["NISSAN GT－R SpecV [R35]", 5]]
  ];

  // 车名 -> 原厂马力（Models.java，48 辆）
  const HP_TABLE = new Map([
    ["GEMBALLA Avalanche", 300], ["GEMBALLA 3.8RS", 300], ["GEMBALLA RSR", 300], ["Mazda ROADSTER [NCEC]", 170], ["Mazda RX－8 Type S [SE3P]", 250], ["Mazda RX－7 Type R BATHURST R [FD3S]", 280], ["Mazda Savanna RX－7 GT－X [FC3S]", 205], ["Mazda Eunos Cosmo TYPE－S [JCESE]", 280], ["Mazda Mazdaspeed Atenza [GG3P]", 272], ["MITSUBISHI LANCER EVOLUTION И GSR [CZ4A]", 280], ["MITSUBISHI LANCER EVOLUTION З MR GSR [CT9A]", 280], ["MITSUBISHI LANCER EVOLUTION 8 MR GSR [CT9A]", 280], ["MITSUBISHI LANCER EVOLUTION Е GSR [CP9A]", 280], ["MITSUBISHI LANCER EVOLUTION Д GSR [CP9A]", 280], ["MITSUBISHI LANCER EVOLUTION В GSR [CE9A]", 270], ["MITSUBISHI GTO TWINTURBO [Z16A]", 280], ["NISSAN GT－R [R35]", 350], ["NISSAN FAIRLADY Z 370Z [Z34]", 333], ["NISSAN FAIRLADY Z Version S [Z33]", 280], ["NISSAN FAIRLADY Z 300ZX [Z32]", 280], ["NISSAN FAIRLADY Z 300ZX [Z31]", 230], ["NISSAN FAIRLADY Z [S30]", 130], ["NISSAN SILVIA spec－R [S15]", 250], ["NISSAN 180SX [RPS13]", 205], ["NISSAN SKYLINE GT－R [KPGC10]", 160], ["NISSAN SKYLINE GT－R [BNR32]", 280], ["NISSAN SKYLINE GT－R V－spec [BCNR33]", 280], ["NISSAN SKYLINE GT－R V－specБ [BNR34]", 280], ["SUBARU IMPREZA WRX STI [GRB]", 308], ["SUBARU IMPREZA WRX STI [GDB－F]", 280], ["SUBARU IMPREZA WRX STi [GDB－C]", 280], ["SUBARU IMPREZA WRX STi Version Е [GC8]", 280], ["SUBARU LEGACY B4 2.0GT spec.B [BL5]", 280], ["SUBARU ALCYONE SVX [CXD]", 240], ["TOYOTA SUPRA RZ [JZA80]", 280], ["TOYOTA SUPRA [JZA70] 2.5GT TWINTURBO R", 280], ["TOYOTA MR2 GT－S [SW20]", 245], ["TOYOTA CHASER Tourer V [JZX100]", 280], ["TOYOTA CELSIOR [UCF10]", 260], ["TOYOTA ARISTO V300 [JZS161]", 280], ["TOYOTA COROLLA", 120], ["TOYOTA HIACE", 120], ["SUBARU R2", 64], ["TOYOTA ARISTO V300 [JZS161]（個タク仕様）", 280], ["TOYOTA CELSIOR [UCF10]（個タク仕様）", 260], ["Mazda Mazdaspeed Atenza [GG3P]（教習車仕様）", 272], ["TOYOTA HIACE HIGH LIFT", 120], ["NISSAN GT－R SpecV [R35]", 350]
  ]);

  const CAR_LOOKUP = new Map(); // UTF-8 名称字节串(binary string) -> {g, idx, slots}
  const CAR_NAME_BYTES = [];    // 供 cc_valid 使用
  CAR_GROUPS.forEach(function (group, g) {
    const arr = [];
    group.forEach(function (car, idx) {
      const nb = u8(car[0]);
      arr.push(nb);
      CAR_LOOKUP.set(binStr(nb), { g: g, idx: idx, slots: car[1] });
    });
    CAR_NAME_BYTES.push(arr);
  });

  const Models = {
    hp: function (name) {
      const v = HP_TABLE.get(name);
      return v === undefined ? -1 : v;
    }
  };

  // 行规则：名称、参数个数、前三个上限（超出部分上限恒为 3）
  const ROWS = [
    ['own', 3, [7n, I64_MAX, 16777215999n]],
    ['racepower', 2, [24n, I64_MAX, 3n]],
    ['ccolor', 1, [255n, 3n, 3n]],
    ['cstory', 2, [5009n, 1048575n, 3n]],
    ['cclass', 1, [46n, 3n, 3n]],
    ['cghostprogress', 2, [999999n, 1n, 3n]],
    ['cdrive', 2, [6n, 6n, 3n]],
    ['cstar', 2, [999999n, 999999n, 3n]],
    ['ctitle', 3, [32766n, 32766n, 2147483647n]],
    ['tune', 2, [1n, 24n, 3n]],
    ['sttune', 3, [24n, 24n, 19n]],
    ['dress', 2, [63n, 3n, 3n]],
    ['dressp', 1, [999n, 3n, 3n]],
    ['wear', 3, [1n, 4n, 3n]],
    ['wheel', 1, [255n, 3n, 3n]],
    ['neon', 1, [12n, 3n, 3n]],
    ['vinyl', 1, [99n, 3n, 3n]],
    ['cten', 12, [9n, 3n, 3n]]
  ];

  // 幽灵目录允许的两个 SHA-256（librescue.so .rodata 0x14c0 / 0x14e0）
  const GHOST_SHA = [
    'ed2e3cc93e7a6e9e1d77a1c0fcd2fa50084a48ec5409a8b135113e5d8d429da1',
    '137e891159738a2307e20e636a1a54ab4edd9dcb34e21149de8a6c78254fd9b3'
  ].map(function (hex) {
    const out = new Uint8Array(32);
    for (let i = 0; i < 32; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  });

  // ---------------------------------------------------------------------------
  // 2. 校验器：librescue.so 的逐条移植
  // ---------------------------------------------------------------------------

  // 当前行解析游标
  function mkCursor(line) { return { L: line, i: 0 }; }

  // save_match：字面量 + 恰好一个空格
  function lmatch(c, lit) {
    const L = c.L, i = c.i, n = L.length, m = lit.length;
    if (i + m >= n) return false;
    for (let k = 0; k < m; k++) if (L[i + k] !== lit.charCodeAt(k)) return false;
    if (L[i + m] !== 0x20) return false;
    c.i = i + m + 1;
    return true;
  }

  // save_number：strtoll 语义，范围 [lo, hi]，后随 NUL / 空格 / Tab，再跳过空格与 Tab
  function lnum(c, lo, hi, out) {
    const L = c.L, n = L.length;
    let i = c.i;
    if (i >= n) return false;
    const first = L[i];
    if (first !== 0x2D && (first < 0x30 || first > 0x39)) return false;
    let neg = false;
    if (first === 0x2D) { neg = true; i++; }
    const ds = i;
    let v = B0;
    let overflow = false;
    while (i < n && L[i] >= 0x30 && L[i] <= 0x39) {
      if (!overflow) {
        v = v * 10n + BigInt(L[i] - 0x30);
        if (v > 9223372036854775808n) overflow = true;
      }
      i++;
    }
    if (i === ds) return false;          // 没有数字：endptr == s
    if (overflow) return false;          // ERANGE
    const val = neg ? -v : v;
    if (val > I64_MAX || val < I64_MIN) return false; // ERANGE
    if (val < lo || val > hi) return false;
    const nc = i < n ? L[i] : 0;
    if (!(nc === 0 || nc === 0x20 || nc === 0x09)) return false;
    while (i < n && (L[i] === 0x20 || L[i] === 0x09)) i++;
    c.i = i;
    if (out) out.v = val;
    return true;
  }

  // save_result：32 位小写十六进制（不全为 0）+ n 个 1..20 位非零十进制数（单空格分隔）
  function lresult(c, count) {
    const L = c.L, n = L.length;
    let i = c.i;
    if (i + 32 >= n) return false;
    for (let k = 0; k < 32; k++) {
      const ch = L[i + k];
      if (!((ch >= 0x30 && ch <= 0x39) || (ch >= 0x61 && ch <= 0x66))) return false;
    }
    if (L[i + 32] !== 0x20) return false;
    let allZero = true;
    for (let k = 0; k < 32; k++) if (L[i + k] !== 0x30) { allZero = false; break; }
    if (allZero) return false;
    let p = i + 33;
    for (let r = 1; r <= count; r++) {
      let d = 0;
      while (p + d < n && L[p + d] >= 0x30 && L[p + d] <= 0x39) d++;
      if (d < 1 || d > 20) return false;
      let v = B0;
      for (let k = 0; k < d; k++) {
        v = v * 10n + BigInt(L[p + k] - 0x30);
        if (v > 0xFFFFFFFFFFFFFFFFn) return false; // ERANGE
      }
      if (v === B0) return false;
      p += d;
      if (r < count) {
        if (p >= n || L[p] !== 0x20) return false;
        p++;
      }
    }
    if (p !== n) return false;
    c.i = p;
    return true;
  }

  // save_line：从 pos 读一行（1..254 字节、无 NUL、末尾 \n、去行尾 \r、行内禁 \r）
  function nextLine(buf, pos) {
    const nl = buf.indexOf(0x0A, pos);
    if (nl < 0) return null;
    const len = nl - pos;
    if (len < 1 || len > 254) return null;
    for (let k = 0; k < len; k++) if (buf[pos + k] === 0) return null;
    let line = buf.subarray(pos, pos + len);
    let l = len;
    if (line[l - 1] === 0x0D) {
      l--;
      if (l === 0) return null;
      line = line.subarray(0, l);
    }
    for (let k = 0; k < l; k++) if (line[k] === 0x0D) return null;
    return { line: line, next: nl + 1 };
  }

  // ---- save_garage_valid ------------------------------------------------------
  function saveGarageValid(buf, ctx) {
    const n = buf.length;
    if (ctx) for (let i = 0; i < 84; i++) ctx[i] = B0;
    if (n === 0) return false;
    const seen = new Uint32Array(84);
    let pos = 0;
    let nameSeen = false, gearboxSeen = false, optionSeen = false, storySeen = false;
    let vsCount = 0, ownCount = 0;
    const o = { v: B0 };
    while (pos < n) {
      const r = nextLine(buf, pos);
      if (!r) return false;
      pos = r.next;
      const L = r.line;
      const c = mkCursor(L);
      if (lmatch(c, 'name')) {
        if (nameSeen) return false;
        nameSeen = true;
        let prevNeg = false;
        for (let k = 0; k < 5; k++) {
          if (!lnum(c, -1n, 255n, o)) return false;
          if (o.v !== -1n && prevNeg) return false;
          prevNeg = (o.v === -1n);
        }
        if (c.i !== L.length) return false;
        continue;
      }
      if (lmatch(c, 'gearbox')) {
        if (gearboxSeen) return false;
        if (!lnum(c, B0, 1n, o) || c.i !== L.length) return false;
        gearboxSeen = true;
        continue;
      }
      if (lmatch(c, 'option')) {
        if (optionSeen) return false;
        if (!lnum(c, B0, 4n, o)) return false;
        if (!lnum(c, 1n, 10n, o)) return false;
        if (!lnum(c, B0, 1n, o)) return false;
        if (c.i !== L.length) {
          if (!lnum(c, B0, 1n, o)) return false;
          if (c.i !== L.length) return false;
        }
        optionSeen = true;
        continue;
      }
      if (lmatch(c, 'teamstar')) {
        if (!lresult(c, 1)) return false;
        continue;
      }
      if (lmatch(c, 'vsresult')) {
        if (vsCount > 63) return false;
        if (!lresult(c, 2)) return false;
        vsCount++;
        continue;
      }
      let storyMatched = false;
      if (lmatch(c, 'story_div')) storyMatched = true;
      else if (lmatch(c, 'story_bits')) storyMatched = true;
      else if (lmatch(c, 'story')) storyMatched = true;
      if (storyMatched) {
        let max = 99n;
        const head = binStr(L.subarray(0, Math.min(L.length, 12)));
        if (head.startsWith('story_div')) max = 5009n;
        else if (head.startsWith('story_bits')) max = 1048575n;
        if (!lnum(c, B0, max, o) || c.i !== L.length) return false;
        storySeen = true;
        continue;
      }
      if (lmatch(c, 'ten')) {
        for (let k = 0; k < 12; k++) {
          const max = (k === 0) ? 9n : 3n;
          if (!lnum(c, B0, max, o)) return false;
        }
        if (c.i !== L.length) return false;
        storySeen = true;
        continue;
      }
      // 车辆行
      let rowIdx = -1;
      for (let k = 0; k < ROWS.length; k++) {
        if (lmatch(c, ROWS[k][0])) { rowIdx = k; break; }
      }
      if (rowIdx < 0) return false;
      const row = ROWS[rowIdx];
      const argc = row[1];
      const nums = [B0, B0, B0, B0, B0, B0, B0, B0, B0, B0, B0, B0];
      for (let k = 0; k < argc; k++) {
        const lim = k <= 2 ? row[2][k] : 3n;
        if (!lnum(c, B0, lim, o)) return false;
        nums[k] = o.v;
      }
      const car = CAR_LOOKUP.get(binStr(L.subarray(c.i)));
      if (!car) return false;
      const gi = car.g * 12 + car.idx;
      const bitIdx = rowIdx + (argc === 12 ? Number(nums[0]) : 0);
      const mask = (1 << bitIdx) >>> 0;
      const old = seen[gi];
      if (old & mask) return false;
      const rowName = row[0];
      if (rowName === 'own') {
        if (nums[0] >= BigInt(car.slots)) return false;
        ownCount++;
        if (ctx) ctx[gi] = nums[1];
      } else if (rowName === 'racepower') {
        if (nums[0] < 10n) return false;
        if (nums[1] === B0) return false;
        if (!ctx || nums[1] !== ctx[gi]) return false;
      } else if (rowName === 'tune') {
        if (nums[1] < 10n) return false;
      } else if (rowName === 'sttune') {
        if (nums[0] + nums[1] > 34n) return false;
      } else {
        if (!(old & 1)) {
          if (rowName.charCodeAt(0) === 0x63 /* 'c' */) return false;
        }
      }
      seen[gi] = (old | mask) >>> 0;
    }
    return nameSeen && (ownCount > 0 || storySeen);
  }

  // ---- C 语言 strtof 的等价实现（用于计时分段 float32 解析）--------------------
  // 返回 null 表示没有可转换内容（endptr == nptr）；否则 { val: float32, end, erange }
  function strtof32(L, start) {
    const n = L.length;
    let i = start;
    const isSpace = function (ch) { return ch === 0x20 || (ch >= 0x09 && ch <= 0x0d); };
    while (i < n && isSpace(L[i])) i++;
    let neg = false;
    let signPos = i;
    if (i < n && (L[i] === 0x2B || L[i] === 0x2D)) { neg = (L[i] === 0x2D); i++; }
    const bodyStart = i;
    const lower = function (k) { return (L[k] >= 0x41 && L[k] <= 0x5A) ? L[k] + 32 : L[k]; };
    // inf / infinity / nan
    const startsWithWord = function (w) {
      if (i + w.length > n) return false;
      for (let k = 0; k < w.length; k++) if (lower(i + k) !== w.charCodeAt(k)) return false;
      return true;
    };
    if (startsWithWord('inf')) {
      i += 3;
      if (startsWithWord('inity')) i += 5;
      return { val: neg ? -Infinity : Infinity, end: i, erange: false };
    }
    if (startsWithWord('nan')) {
      i += 3;
      if (i < n && L[i] === 0x28) { // '('
        let k = i + 1;
        while (k < n && ((L[k] >= 0x30 && L[k] <= 0x39) || (L[k] >= 0x41 && L[k] <= 0x5A) || (L[k] >= 0x61 && L[k] <= 0x7A) || L[k] === 0x5F)) k++;
        if (k < n && L[k] === 0x29) i = k + 1;
      }
      return { val: NaN, end: i, erange: false };
    }
    // 十六进制浮点
    if (i + 1 < n && L[i] === 0x30 && (L[i + 1] === 0x78 || L[i + 1] === 0x58)) {
      let k = i + 2;
      let mant = B0, digits = 0, fracDigits = 0, seenDot = false;
      const hexVal = function (ch) {
        if (ch >= 0x30 && ch <= 0x39) return ch - 0x30;
        if (ch >= 0x61 && ch <= 0x66) return ch - 0x61 + 10;
        if (ch >= 0x41 && ch <= 0x46) return ch - 0x41 + 10;
        return -1;
      };
      while (k < n) {
        const ch = L[k];
        if (ch === 0x2E && !seenDot) { seenDot = true; k++; continue; }
        const d = hexVal(ch);
        if (d < 0) break;
        mant = mant * 16n + BigInt(d);
        digits++;
        if (seenDot) fracDigits++;
        k++;
      }
      if (digits > 0) {
        let exp2 = -4 * fracDigits;
        if (k < n && (L[k] === 0x70 || L[k] === 0x50)) {
          let e = k + 1, eneg = false;
          if (e < n && (L[e] === 0x2B || L[e] === 0x2D)) { eneg = (L[e] === 0x2D); e++; }
          let ed = 0, ev = 0;
          while (e < n && L[e] >= 0x30 && L[e] <= 0x39) {
            if (ev < 100000) { ev = ev * 10 + (L[e] - 0x30); }
            ed++; e++;
          }
          if (ed > 0) { exp2 += eneg ? -ev : ev; k = e; }
        }
        const r = roundToFloat32(neg, mant, exp2);
        if (r.zero) return { val: r.val, end: k, erange: true };
        return { val: r.val, end: k, erange: false };
      }
      // "0x" 后没有十六进制数字：退化为解析 "0"
      i = bodyStart;
    }
    // 十进制
    let k = i;
    let digitsBig = B0, intDigits = 0, fracLen = 0, seenDot = false, any = false;
    while (k < n) {
      const ch = L[k];
      if (ch === 0x2E && !seenDot) { seenDot = true; k++; continue; }
      if (ch >= 0x30 && ch <= 0x39) {
        any = true;
        digitsBig = digitsBig * 10n + BigInt(ch - 0x30);
        if (seenDot) fracLen++; else intDigits++;
        k++;
      } else break;
    }
    if (!any) return null; // 无有效数字：不消耗（endptr == nptr）
    let exp10 = -fracLen;
    if (k < n && (L[k] === 0x65 || L[k] === 0x45)) {
      let e = k + 1, eneg = false;
      if (e < n && (L[e] === 0x2B || L[e] === 0x2D)) { eneg = (L[e] === 0x2D); e++; }
      let ed = 0, ev = 0;
      while (e < n && L[e] >= 0x30 && L[e] <= 0x39) {
        if (ev < 1000000) ev = ev * 10 + (L[e] - 0x30);
        ed++; e++;
      }
      if (ed > 0) { exp10 += eneg ? -ev : ev; k = e; }
    }
    // 去掉尾部多余的 0，控制 BigInt 规模
    if (digitsBig === B0) return { val: neg ? -0 : 0, end: k, erange: false };
    while (digitsBig % 10n === B0) { digitsBig /= 10n; exp10++; }
    // 数量级过大/过小直接判定
    if (exp10 > 60) return { val: neg ? -Infinity : Infinity, end: k, erange: true };
    if (exp10 < -90) return { val: neg ? -0 : 0, end: k, erange: true };
    let num = digitsBig, den = 1n;
    if (exp10 >= 0) num = num * (10n ** BigInt(exp10));
    else den = 10n ** BigInt(-exp10);
    // 构造 float32：先求二进制指数 e = floor(log2(num/den))
    let e = num.toString(2).length - den.toString(2).length;
    // 修正 e
    let cmp = cmpShift(num, den, e);
    while (cmp < 0) { e--; cmp = cmpShift(num, den, e); }
    cmp = cmpShift(num, den, e + 1);
    while (cmp >= 0) { e++; cmp = cmpShift(num, den, e + 1); }
    const fr = finishFloat32(neg, num, den, e, k);
    return { val: fr.val, end: k, erange: false };
  }

  // 比较 num/den 与 2^e：返回 -1 / 0 / 1
  function cmpShift(num, den, e) {
    let lhs = num, rhs = den;
    if (e >= 0) rhs = rhs << BigInt(e); else lhs = lhs << BigInt(-e);
    return lhs < rhs ? -1 : (lhs > rhs ? 1 : 0);
  }

  // 由 e 与尾数舍入得到 float32；返回 {val, zero}
  function finishFloat32(neg, num, den, e, end) {
    let q, rem, d;
    if (e >= -126) {
      // 24 位有效数字
      const shift = 23 - e;
      let lhs = num, rhs = den;
      if (shift >= 0) lhs = lhs << BigInt(shift); else rhs = rhs << BigInt(-shift);
      q = lhs / rhs; rem = lhs % rhs; d = rhs;
    } else {
      // 次正规数：固定按 2^-149 取整
      const lhs = num << 149n;
      q = lhs / den; rem = lhs % den; d = den;
    }
    // round to nearest, ties to even
    const twice = rem * 2n;
    if (twice > d || (twice === d && (q & 1n) === 1n)) q += 1n;
    if (e >= -126) {
      if (q === (1n << 24n)) { q >>= 1n; e++; }
      if (e > 127) return { val: neg ? -Infinity : Infinity, zero: false };
      const bits = ((neg ? 1 : 0) << 31) | ((e + 127) << 23) | Number(q & 0x7FFFFFn);
      return { val: f32FromBits(bits), zero: false };
    }
    // 次正规 / 下溢
    if (q >= (1n << 23n)) {
      // 进位到最小正规数
      const bits = ((neg ? 1 : 0) << 31) | (1 << 23);
      return { val: f32FromBits(bits), zero: false };
    }
    if (q === B0) return { val: neg ? -0 : 0, zero: true };
    // 次正规结果（bionic strtof 不置 ERANGE）
    const bits = ((neg ? 1 : 0) << 31) | Number(q);
    return { val: f32FromBits(bits), zero: false, subnormal: true };
  }
  const F32_SCRATCH = new ArrayBuffer(4);
  const F32_U32 = new Uint32Array(F32_SCRATCH);
  const F32_F32 = new Float32Array(F32_SCRATCH);
  function f32FromBits(bits) {
    F32_U32[0] = bits >>> 0;
    return F32_F32[0];
  }

  function roundToFloat32(neg, mant, exp2) {
    // mant * 2^exp2
    if (mant === B0) return { val: neg ? -0 : 0, zero: true };
    let e = mant.toString(2).length - 1 + exp2; // floor(log2)
    // 尾数对齐到 24 位
    let q, rem, d;
    if (e >= -126) {
      const shift = 23 - (e - exp2);
      if (shift >= 0) { q = mant << BigInt(shift); rem = B0; d = 1n; }
      else { const s = -shift; d = 1n << BigInt(s); q = mant / d; rem = mant % d; }
    } else {
      const shift = 149 + exp2;
      if (shift >= 0) { q = mant << BigInt(shift); rem = B0; d = 1n; }
      else { const s = -shift; d = 1n << BigInt(s); q = mant / d; rem = mant % d; }
    }
    const twice = rem * 2n;
    if (twice > d || (twice === d && (q & 1n) === 1n)) q += 1n;
    if (e >= -126) {
      if (q === (1n << 24n)) { q >>= 1n; e++; }
      if (e > 127) return { val: neg ? -Infinity : Infinity, zero: false };
      const bits = ((neg ? 1 : 0) << 31) | ((e + 127) << 23) | Number(q & 0x7FFFFFn);
      return { val: f32FromBits(bits), zero: false };
    }
    if (q >= (1n << 23n)) return { val: f32FromBits(((neg ? 1 : 0) << 31) | (1 << 23)), zero: false };
    if (q === B0) return { val: neg ? -0 : 0, zero: true };
    return { val: f32FromBits(((neg ? 1 : 0) << 31) | Number(q)), zero: false };
  }

  // ---- save_records_valid (times) ---------------------------------------------
  function saveRecordsValid(buf) {
    const n = buf.length;
    if (n === 0) return true;
    const lap = new Int32Array(12);
    let digits = 0, carCount = 0, splitMask = 0, pos = 0;
    let phase1 = true; // ebx == 0
    const o = { v: B0 };
    while (true) {
      if (pos >= n) return true;
      const r = nextLine(buf, pos);
      if (!r) return false;
      pos = r.next;
      const L = r.line;
      const c = mkCursor(L);
      if (phase1 && L[0] >= 0x30 && L[0] <= 0x39) {
        while (true) {
          if (digits > 11) return false;
          if (!lnum(c, B0, 2147483647n, o)) return false;
          lap[digits] = Number(o.v);
          digits++;
          if (c.i >= L.length) break;
        }
        continue;
      }
      if (digits === 0) return false;
      phase1 = false;
      if (lmatch(c, 'car')) {
        if (carCount > 511) return false;
        if (!lnum(c, B0, 11n, o)) return false;
        if (!lnum(c, B0, 54n, o)) return false;
        if (!lnum(c, 1n, 2147483647n, o)) return false;
        if (c.i !== L.length) return false;
        carCount++;
      } else if (lmatch(c, 'split')) {
        const t = {}, v = {}, cnt = {};
        if (!lnum(c, B0, 11n, t)) return false;
        if (!lnum(c, 1n, 2147483647n, v)) return false;
        if (!lnum(c, 2n, 8n, cnt)) return false;
        if (v.v !== BigInt(lap[Number(t.v)])) return false;
        const bit = (1 << Number(t.v)) >>> 0;
        if (splitMask & bit) return false;
        splitMask = (splitMask | bit) >>> 0;
        const k = Number(cnt.v);
        let prevF = 0;
        let p = c.i;
        for (let i = 0; i < k; i++) {
          const f = strtof32(L, p);
          if (!f) return false;
          if (f.erange) return false;
          if (!(Math.abs(f.val) !== Infinity)) return false; // 拒绝 ±Inf（NaN 走同一比较）
          if (f.val !== f.val) return false;                  // NaN
          if (!(prevF < f.val)) return false;                 // 必须严格递增
          const end = f.end;
          const al = end < L.length ? L[end] : 0;
          if ((al & 0xDF) !== 0) return false;                // 只允许 NUL 或空格
          prevF = f.val;
          p = end;
          while (p < L.length && L[p] === 0x20) p++;
        }
        if (p !== L.length) return false;
        const prod = Math.fround(prevF * 1000);
        if (!(prod < 2147483648)) return false;
        const iv = Math.trunc(prod);
        if (BigInt(iv) !== v.v) return false;
      } else {
        return false;
      }
    }
  }

  // ---- cc_valid (choices, 0x3b0) ---------------------------------------------
  function ccValid(buf) {
    if (buf.length !== 0x3B0) return false;
    if (rd32(buf, 0) !== 0x32534357) return false; // "WCS2"
    if (rd32(buf, 4) !== 2) return false;
    const want = rd32(buf, 8);
    let h = 0x811C9DC5 >>> 0;
    for (let g = 0; g < 7; g++) {
      const cnt = CAR_NAME_BYTES[g].length;
      h = (h ^ cnt) >>> 0;
      h = Math.imul(h, 0x01000193) >>> 0;
      for (let i = 0; i < cnt; i++) {
        const nb = CAR_NAME_BYTES[g][i];
        for (let k = 0; k < nb.length; k++) h = Math.imul(h ^ nb[k], 0x01000193) >>> 0;
        h = (h ^ 0xFF) >>> 0;
        h = Math.imul(h, 0x01000193) >>> 0;
      }
    }
    if (want !== h) return false;
    if (rd32(buf, 0xC) !== 0x3B0) return false;
    if (rd32(buf, 0x3AC) !== fnv1a(buf, 0, 0x3AC)) return false;
    for (let g = 0; g < 7; g++) {
      for (let i = 0; i < 12; i++) {
        const base = 0x10 + g * 0x84 + i * 0xB;
        const a = buf[base], b = buf[base + 1], c = buf[base + 2];
        if (a > 2 || b > 3 || c > 0xF) return false;
        let v = B0;
        for (let k = 7; k >= 0; k--) v = (v << 8n) | BigInt(buf[base + 3 + k]);
        if (v >> 63n) return false; // 负数
        if (v === B0 && (a | b | c) !== 0) return false;
      }
    }
    return true;
  }

  // ---- save_extra_valid --------------------------------------------------------
  const GHOST_HDR_MAGIC = 'CGAHST2\0';

  function saveExtraValid(extra, ctx) {
    const len = extra.length;
    if (len === 0) return true;
    const used = new Uint8Array(84);
    let o = 0;
    const oc = { v: B0 };
    while (true) {
      const rem = len - o;
      if (rem === 0) return true;
      if (rem < 8) return false;
      const recLen = rd32(extra, o + 4);
      if (recLen === 0) return false;
      if (rem - 8 < recLen) return false;
      const type = extra[o];
      if (type === 0 || type > 4) return false;
      const g = extra[o + 1];
      if (g > 6) return false;
      const idx = extra[o + 2];
      if (CAR_GROUPS[g].length <= idx) return false;
      const ts = ctx[g * 12 + idx];
      if (!(ts > B0)) return false;
      const sub = extra[o + 3];
      if (sub === 0 || sub > 4) return false;
      const ui = g * 12 + idx;
      if (used[ui] & (1 << type)) return false;
      used[ui] |= (1 << type);
      const p = o + 8;
      const plen = recLen;
      if (type === 3) {
        if (plen > 0x1F) return false;
        const r = nextLine(extra.subarray(p, p + plen), 0);
        if (!r || r.next !== plen) return false;
        const L = r.line;
        const c = mkCursor(L);
        if (lmatch(c, 'bgm1')) {
          if (plen !== 7) return false;
          if (!lnum(c, B0, 3n, oc)) return false;
        } else if (lmatch(c, 'bgm2')) {
          if (!lnum(c, B0, 10n, oc)) return false;
          if (!lnum(c, B0, 10n, oc)) return false;
        } else {
          return false;
        }
        if (c.i !== L.length) return false;
      } else if (type === 4) {
        if (plen < 4) return false;
        const crcStored = crc32(extra, p, p + plen - 4);
        if (((plen & ~8) >>> 0) !== 0xC5D4) return false;
        const kind = rd32(extra, p + 8);
        const kindOk = (plen === 0xC5DC) ? (kind === 3 || kind === 4) : (kind === 2);
        if (!kindOk) return false;
        if (binStr(extra.subarray(p, p + 8)) !== GHOST_HDR_MAGIC) return false;
        if (rd32(extra, p + 0xC) !== 0x9E0) return false;
        if (rd32(extra, p + 0x10) !== sub) return false;
        if (rd32(extra, p + 0x14) !== g) return false;
        if (rd32(extra, p + 0x18) !== idx) return false;
        if (rd32(extra, p + 0x1C) !== 0) return false;
        if (rd64u(extra, p + 0x20) !== ts) return false;
        const sha = extra.subarray(p + 0x28, p + 0x48);
        if (!bytesEqual(sha, GHOST_SHA[0]) && !bytesEqual(sha, GHOST_SHA[1])) return false;
        const v48 = rd32(extra, p + 0x48);
        if (kind > 3) { if (v48 > 999999) return false; } else { if (v48 !== 0) return false; }
        if (rd32(extra, p + 0x4C) !== 0) return false;
        if (rd32(extra, p + plen - 4) !== crcStored) return false;
        for (let k = 0; k < 2528; k++) {
          const base = p + 0x50 + k * 0x14;
          const s = rd32(extra, base), t = rd32(extra, base + 4), sum = rd32(extra, base + 8);
          // 原版指令序列（62xx: 65c0-65ed，x86_64 librescue.so）：
          //   rdi = (u64)sum + (u64)t; 要求 rdi == (u64)s   —— 即 s == sum + t（不发生 32 位回绕）
          //   (q == 0) 与 (s != 0) 必须同真同假，即 q 为 0 当且仅当 s 为 0
          if (s !== sum + t) return false;
          const qZero = rd64u(extra, base + 0xC) === B0;
          if (qZero !== (s === 0)) return false;
        }
        if (plen === 0xC5DC) {
          if (rd32(extra, p + plen - 8) > rd32(extra, p + plen - 0xC)) return false;
        }
      } else {
        // type 1 / 2：单条 20 字节记录 "SE01"
        if (plen !== 0x14) return false;
        if (binStr(extra.subarray(p, p + 4)) !== 'SE01') return false;
        if (rd32(extra, p + 4) > 0x1391) return false;
        const a = rd32(extra, p + 8);
        if (a > 1) return false;
        const b = rd32(extra, p + 0xC);
        if (b > 0xF) return false;
        if (rd32(extra, p + 0x10) !== fnv1a(extra, p, p + 0x10)) return false;
        if (type === 2) {
          if (a !== 0) return false;
          if (b > 7) return false;
        }
      }
      o = p + plen;
    }
  }

  // ---- save_unpack (valid(0)：便携整包) ---------------------------------------
  const SNAPSHOT_MAGIC = 'CINDER-RESCUE-1\n';
  const PORTABLE_MAGIC = 'CINDER-GARAGE-2\n';

  function saveUnpack(b) {
    if (!b) return false;
    const len = b.length;
    if (len < 32 || len > 0x300000) return false;
    if (binStr(b.subarray(0, 16)) !== PORTABLE_MAGIC) return false;
    const garageLen = rd32(b, 16), timesLen = rd32(b, 20), choicesLen = rd32(b, 24);
    if (timesLen > 0x40000) return false;
    if (garageLen < 1 || garageLen > 0x40000) return false;
    if (choicesLen !== 0 && choicesLen !== 0x3B0) return false;
    if (garageLen + timesLen + choicesLen + 32 > len) return false;
    const stored = rd32(b, len - 4);
    if (stored !== fnv1a(b, 0, len - 4)) return false;
    const garage = b.subarray(28, 28 + garageLen);
    const times = b.subarray(28 + garageLen, 28 + garageLen + timesLen);
    const choices = b.subarray(28 + garageLen + timesLen, 28 + garageLen + timesLen + choicesLen);
    const extra = b.subarray(28 + garageLen + timesLen + choicesLen, len - 4);
    const ctx = new Array(84).fill(B0);
    if (!saveGarageValid(garage, ctx)) return false;
    if (!saveRecordsValid(times)) return false;
    if (!saveExtraValid(extra, ctx)) return false;
    if (choicesLen !== 0 && !ccValid(choices)) return false;
    return true;
  }

  /** 对应 Repair.valid(kind, a, b) */
  function valid(kind, a, b) {
    if (!a) return false;
    try {
      switch (kind) {
        case 0: return saveUnpack(a);
        case 1: return a.length <= 0x40000 && saveGarageValid(a, new Array(84).fill(B0));
        case 2: return a.length <= 0x40000 && saveRecordsValid(a);
        case 3: return a.length === 0x3B0 && ccValid(a);
        case 4: {
          if (!b) return false;
          if (b.length > 0x40000) return false;
          const ctx = new Array(84).fill(B0);
          if (!saveGarageValid(b, ctx)) return false;
          return a.length <= 0x40000 && saveExtraValid(a, ctx);
        }
      }
    } catch (e) {
      if (e instanceof RangeError || e instanceof TypeError) return false;
      throw e;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // 3. BundleData：整包与 CGP 单文件的读写
  // ---------------------------------------------------------------------------
  const LIMIT = 3145728;
  const BLOCK = 262144;

  function bundleRead(bytes) {
    if (!bytes) throw new CinderError('无法打开所选文件');
    if (bytes.length > LIMIT) throw new CinderError('读取中断或文件大于 3 MiB');
    return bytes;
  }

  function bundleCheck(b, crc) {
    if (crc) return crc32(b, 0, b.length - 4);
    return fnv1a(b, 0, b.length - 4);
  }

  function bundleEncode(d, snapshot) {
    const length = d.garage.length + 32 + d.times.length + d.choices.length + d.extra.length;
    if (length > LIMIT || d.garage.length < 1 || d.garage.length > BLOCK || d.times.length > BLOCK || d.choices.length > BLOCK) {
      throw new CinderError('数据超过一个存档的容量限制，未截短内容');
    }
    const out = new Uint8Array(length);
    out.set(u8(snapshot ? SNAPSHOT_MAGIC : PORTABLE_MAGIC), 0);
    put32(out, 16, d.garage.length);
    put32(out, 20, d.times.length);
    put32(out, 24, d.choices.length);
    out.set(d.garage, 28);
    out.set(d.times, 28 + d.garage.length);
    out.set(d.choices, 28 + d.garage.length + d.times.length);
    out.set(d.extra, 28 + d.garage.length + d.times.length + d.choices.length);
    put32(out, length - 4, bundleCheck(out, snapshot));
    return out;
  }

  const PLAIN_CONSENT = '明文 garage 文本模式：不执行 Cinder 存档校验，仅按原文本修改并原样保留其他行；这是从存档目录提取的未加密 garage 源文件，另存后替换回存档目录中的 garage 源文件即可，修改可用性以游戏实测为准。';
  const PLAIN_GARAGE_CMDS = /^(?:gearbox|option|name|teamstar|vsresult|story_div|story_bits|story|ten|own|tune|sttune|racepower|ccolor|cstory|cclass|cghostprogress|cdrive|cstar|ctitle|cten|dress|dressp|wear|wheel|neon|vinyl|cname|cused|ckey|cbonus|ccheck|cdress|cplays)(?:[ \t]|$)/;

  /** 识别明文的 garage 文本（如 RE3DX+ 分支导出的纯文本车库），包成仅含车库的合成结构。 */
  function plainGarageParse(b) {
    if (b.length > LIMIT) return null;
    let text;
    try { text = utf8Strict(b, '文字编码损坏，不能猜测车辆或姓名'); } catch (e) { return null; }
    if (text.indexOf('\u0000') >= 0) return null;
    if (/[\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text)) return null;
    text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const lines = text.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line === '') continue;
      return PLAIN_GARAGE_CMDS.test(line) ? b.slice() : null;
    }
    return null;
  }

  function bundleParse(b) {
    const d = { garage: null, times: new Uint8Array(0), choices: new Uint8Array(0), extra: new Uint8Array(0), garageOnly: false, plaintext: false, source: '' };
    const len = b.length;
    if (len === 0) throw new CinderError('文件是空的。普通导出失败可能只留下一个空文件，请改用游戏内救援导出');
    if (len > LIMIT) throw new CinderError('文件超过 3 MiB');
    const head = asciiPrefix(b);
    if (head.startsWith('CGV')) throw new CinderError('旧加密档需要原设备上的原游戏读取。请勿卸载或清除数据');
    if (head.startsWith('CINDER-GARAGE-1')) throw new CinderError('旧 iOS 备份须在原 iOS 客户端通过验证后重新导出');
    if (head.startsWith('CGP')) {
      if (len >= 9 && len <= 262161 && b[3] === 2 && b[4] >= 1 && b[4] <= 4) {
        const i = len - 4;
        if (reverseBytes(rd32(b, i)) === bundleCheck(b, true)) {
          if (len <= 17) throw new CinderError('车库为空或记录不完整');
          d.garage = b.slice(13, i);
          d.garageOnly = true;
          d.source = '本地车库单文件';
          return d;
        }
      }
      throw new CinderError('本地车库版本、槽位或 CRC 校验异常，不能安全重建');
    }
    const first16 = b.subarray(0, Math.min(len, 16));
    const isSnap = (function () { const s = u8(SNAPSHOT_MAGIC); return first16.length === 16 && bytesEqual(first16, s); })();
    const isPort = (function () { const s = u8(PORTABLE_MAGIC); return first16.length === 16 && bytesEqual(first16, s); })();
    if (!isSnap && !isPort) {
      const plain = plainGarageParse(b);
      if (plain !== null) {
        d.garage = plain;
        d.garageOnly = true;
        d.plaintext = true;
        d.source = '明文车库文件';
        return d;
      }
      throw new CinderError('无法识别文件头。请选择救援副本、游戏导出的备份或明文 garage 文本');
    }
    if (len < 32) throw new CinderError('文件头不完整，请重新复制原件');
    const gLen = rd32s(b, 16), tLen = rd32s(b, 20), cLen = rd32s(b, 24);
    if (gLen < 1 || tLen < 0 || cLen < 0 || gLen > BLOCK || tLen > BLOCK || cLen > BLOCK || gLen + 32 + tLen + cLen > len) {
      throw new CinderError('区段长度异常，文件可能已截断');
    }
    const end = len - 4;
    if (rd32s(b, end) !== (bundleCheck(b, isSnap) | 0)) {
      throw new CinderError('整包校验失败。请重新复制或选择另一份备份，不会强行重写校验值');
    }
    const g1 = gLen + 28;
    d.garage = b.slice(28, g1);
    const g2 = tLen + g1;
    d.times = b.slice(g1, g2);
    const g3 = cLen + g2;
    d.choices = b.slice(g2, g3);
    d.extra = b.slice(g3, end);
    d.source = isSnap ? '游戏救援副本' : '便携存档';
    return d;
  }

  const BundleData = {
    LIMIT: LIMIT,
    BLOCK: BLOCK,
    read: bundleRead,
    parse: bundleParse,
    encode: bundleEncode,
    check: bundleCheck,
    get: rd32,
    put: put32
  };

  // ---------------------------------------------------------------------------
  // 4. Repair：检查、自动修复、核对文案
  // ---------------------------------------------------------------------------
  const OWN_RE = /^own ([0-9]+) ([0-9]+) ([^ ]+) (.+)$/;
  const SINGLE = new Set(['gearbox', 'option', 'name', 'own', 'tune', 'sttune', 'racepower', 'ccolor', 'cstory', 'cclass',
    'cghostprogress', 'cdrive', 'cstar', 'ctitle', 'cten', 'dress', 'dressp', 'wear', 'wheel', 'neon', 'vinyl']);

  function fmtThousands(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function normalizeText(s) {
    if (s.startsWith('\uFEFF')) s = s.slice(1);
    return s.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  }
  function cleanLine(s) {
    if (s.length > 1024 || /[\x00-\x08\x0b-\x1f]/.test(s)) throw new CinderError('有内嵌空字节或异常长行，不能判断完整内容');
    return jtrim(s.replace(/[ \t]+/g, ' '));
  }
  function badRow(i, msg) { return new CinderError('车库第 ' + i + ' 行 · ' + msg); }
  function decodeGarage(bytes) { return utf8Strict(bytes, '文字编码损坏，不能猜测车辆或姓名'); }

  // Repair.garage(byte[]) —— 由 Dalvik 字节码逐条还原
  function repairGarage(raw, self) {
    const text = normalizeText(decodeGarage(raw));
    if (text.indexOf('\u0000') >= 0) throw new CinderError('车库含空字节，可能截断。未删除可疑记录');
    const lines = text.split('\n');
    let out = '';                 // StringBuilder
    const seenSingle = new Set(); // HashSet
    const notes = self.notes, consent = self.consent;
    for (let i = 0; i < lines.length; i++) {
      const ln = i + 1;           // v8
      const s = cleanLine(lines[i]);
      if (s === '') continue;
      const head = jsplit(s, ' ', 2)[0];
      let rebuilt = null;         // v9（非 own 分支 = 原清理后字符串）
      if (head === 'own') {
        const m = OWN_RE.exec(s);
        if (!m) throw badRow(ln, '车辆行不完整，无法推断里程或归属');
        let g3 = m[3];
        if (/^[0-9]+\.0+$/.test(g3)) g3 = g3.substring(0, g3.indexOf('.'));
        if (!/^[0-9]{1,19}$/.test(g3)) throw badRow(ln, '里程为负数、非有限数或格式错误，不能推算');
        const odo = BigInt(g3);
        if (odo > 9223372036854775807n) throw badRow(ln, '里程溢出，不能推算');
        let odoStr;
        if (odo === 16777216000n) {
          consent.add('第 ' + ln + ' 行里程越界。仅将副本从 16,777,216 公里回退到游戏上限 16,777,215 公里。');
          odoStr = '16777215000';
        } else if (odo > 16777215999n) {
          throw badRow(ln, '里程超出范围且无法确定原值，未修改');
        } else {
          odoStr = g3;
        }
        rebuilt = 'own ' + m[1] + ' ' + m[2] + ' ' + odoStr + ' ' + m[4];
      } else if (head === 'cstory' || head === 'story_div') {
        const parts = jsplit(s, ' ', 4);
        if (parts.length < 2 || !/^[0-9]{1,10}$/.test(parts[1])) throw badRow(ln, '剧情计数越界或不完整，不能猜测进度');
        const v = BigInt(parts[1]);
        if (v > 5009n) throw badRow(ln, '剧情计数越界或不完整，不能猜测进度');
      } else if (head === 'teamstar' || head === 'vsresult') {
        const pat = head + ' [0-9a-f]{32} [0-9]{1,20}' + (head === 'vsresult' ? ' [0-9]{1,20}' : '');
        if (!new RegExp('^' + pat + '$').test(s)) throw badRow(ln, '对战或组队奖励凭据损坏，不能跳过');
      }
      if (rebuilt === null) rebuilt = s;
      if (SINGLE.has(head)) {
        if (seenSingle.has(rebuilt)) {
          notes.add('合并了内容完全一致的重复字段。');
          continue;
        }
        seenSingle.add(rebuilt);
      }
      out += rebuilt + '\n';
    }
    const bytes = u8(out);
    if (!valid(1, bytes, null)) {
      const arr = out.split('\n');
      const idx = locateInvalidRow(arr);
      if (idx >= 0) {
        const rowS = arr[idx];
        const head = jsplit(rowS, ' ', 2)[0];
        const msg = garageRowMessage(head);
        throw new CinderError('车库整理后第 ' + (idx + 1) + ' 行 · ' + msg + '，已停止生成');
      }
    }
    if (!bytesEqual(bytes, raw)) notes.add('已整理车库文本并检查完整行、数值和重复记录。');
    return bytes;
  }

  function garageRowMessage(head) {
    switch (head) {
      case 'name': return '车卡姓名编码或填充顺序异常';
      case 'own': return '车辆重复、车型无法识别、颜色或登记编号不符';
      case 'ctitle': return '称号、连胜、胜场字段或车辆归属异常';
      case 'racepower': return '动力设置或车辆登记编号不符';
      case 'cstory': return '剧情进度、车辆归属或重复记录异常';
      case 'teamstar':
      case 'vsresult': return '对战凭据不完整或数量异常';
      case 'tune':
      case 'sttune': return '调校范围、车型或重复记录异常';
      default: return '字段无法识别、数值越界、归属不明或记录重复';
    }
  }

  function locateInvalidRow(arr) {
    let i = 0, z = false, z2 = false;
    for (;;) {
      if (i >= arr.length) { i = -1; break; }
      const s = arr[i];
      if (s.startsWith('name ')) z = true;
      if (s.startsWith('own ') || s.startsWith('story') || s.startsWith('ten ')) z2 = true;
      if (z && z2) break;
      i++;
    }
    if (i < 0) return -1;
    let length = arr.length - 1;
    let i2 = i;
    while (i2 < length) {
      const i3 = Math.floor((i2 + length) / 2);
      const i4 = i3 + 1;
      const prefix = arr.slice(0, i4).join('\n') + '\n';
      if (valid(1, u8(prefix), null)) i2 = i4; else length = i3;
    }
    if (i2 !== i || i <= 0) return i2;
    return -1;
  }

  // Repair.times(byte[]) —— 由 Dalvik 字节码逐条还原
  function repairTimes(raw, self) {
    const notes = self.notes, consent = self.consent;
    const FINAL = '计时成绩文件损坏。副本将不含该槽的计时总成绩、车型成绩和分段。请保留原档。';
    try {
      const text = normalizeText(utf8Strict(raw, '计时记录含损坏的文字或行。'));
      const lines = text.split('\n');
      const sbAll = [];   // 所有非空清理行
      const sbOther = []; // 首行之外的非纯数字行
      const list = [];    // 首行 + 纯数字行
      for (let i = 0; i < lines.length; i++) {
        const s = cleanLine(lines[i]);
        if (s === '') continue;
        sbAll.push(s);
        if (list.length === 0 || /^[0-9][0-9 ]*$/.test(s)) list.push(s);
        else sbOther.push(s);
      }
      const all = u8(sbAll.map(function (x) { return x + '\n'; }).join(''));
      if (valid(2, all, null)) {
        notes.add('已整理计时成绩换行和间隔，保留成绩。');
        return all;
      }
      if (list.length > 524) {
        consent.add(FINAL);
        return new Uint8Array(0);
      }
      const base = u8(sbOther.map(function (x) { return x + '\n'; }).join(''));
      if (!valid(2, base, null)) {
        consent.add(FINAL);
        return new Uint8Array(0);
      }
      const kept = sbOther.slice();
      let badCar = 0, badSplit = 0;
      for (let k = 0; k < list.length; k++) {
        const s = list[k];
        const isCar = (s === 'car' || s.startsWith('car '));
        const isSplit = (s === 'split' || s.startsWith('split '));
        if (!isCar && !isSplit) throw new CinderError(''); // 对应 throw new IOException()
        const cand = u8(kept.concat([s]).map(function (x) { return x + '\n'; }).join(''));
        if (valid(2, cand, null)) kept.push(s);
        else if (isCar) badCar++; else badSplit++;
      }
      const out = u8(kept.map(function (x) { return x + '\n'; }).join(''));
      if (badCar + badSplit > 0 && valid(2, out, null)) {
        consent.add('副本将隔离 ' + badCar + ' 行异常车型成绩和 ' + badSplit + ' 行异常分段，保留总成绩及其余有效明细。');
        return out;
      }
      consent.add(FINAL);
      return new Uint8Array(0);
    } catch (e) {
      if (!(e instanceof CinderError)) throw e;
      notes.add('计时记录含损坏的文字或行。');
      consent.add(FINAL);
      return new Uint8Array(0);
    }
  }

  // ---- 解锁限制模式（unlock）：放宽游戏的严格格式校验，但仍保留结构与归属校验 ----

  // 只从 own 行提取车辆登记编号（ctx[gi] = born），不要求整个车库满足原版规则
  function garageCtxLenient(garage) {
    let text;
    try { text = decodeGarage(garage); } catch (e) { if (e instanceof CinderError) return null; throw e; }
    const ctx = new Array(84).fill(B0);
    let ok = false;
    for (const rawLine of text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')) {
      const line = jtrim(rawLine);
      if (!line.startsWith('own ')) continue;
      const m = OWN_RE.exec(line.replace(/[ \t]+/g, ' '));
      if (!m) return null;
      const car = CAR_LOOKUP.get(binStr(u8(m[4])));
      if (!car) return null;
      ctx[car.g * 12 + car.idx] = BigInt(m[2]);
      ok = true;
    }
    return ok ? ctx : null;
  }

  // save_unpack 的放宽版：整包/校验和/计时/车卡/附属记录（归属用 lenient ctx）仍严格校验，车库不再走 saveGarageValid
  function saveUnpackLenient(b) {
    if (!b) return false;
    const len = b.length;
    if (len < 32 || len > 0x300000) return false;
    if (binStr(b.subarray(0, 16)) !== PORTABLE_MAGIC) return false;
    const garageLen = rd32(b, 16), timesLen = rd32(b, 20), choicesLen = rd32(b, 24);
    if (timesLen > 0x40000) return false;
    if (garageLen < 1 || garageLen > 0x40000) return false;
    if (choicesLen !== 0 && choicesLen !== 0x3B0) return false;
    if (garageLen + timesLen + choicesLen + 32 > len) return false;
    const stored = rd32(b, len - 4);
    if (stored !== fnv1a(b, 0, len - 4)) return false;
    const garage = b.subarray(28, 28 + garageLen);
    const times = b.subarray(28 + garageLen, 28 + garageLen + timesLen);
    const choices = b.subarray(28 + garageLen + timesLen, 28 + garageLen + timesLen + choicesLen);
    const extra = b.subarray(28 + garageLen + timesLen + choicesLen, len - 4);
    const ctx = garageCtxLenient(garage);
    if (ctx === null) return false;
    if (!saveRecordsValid(times)) return false;
    if (!saveExtraValid(extra, ctx)) return false;
    if (choicesLen !== 0 && !ccValid(choices)) return false;
    return true;
  }

  class Repair {
    constructor() {
      this.cars = 0;
      this.failure = null;
      this.max = 0;
      this.output = null;
      this.unchanged = false;
      this.unlock = false;
      this.relaxed = false;
      this.notes = new Set();
      this.consent = new Set();
      this.source = '所选文件';
    }
    static examine(bytes, unlock) {
      const repair = new Repair();
      repair.unlock = !!unlock;
      try {
        repair.inspect(bundleParse(bytes));
      } catch (e) {
        if (e instanceof CinderError) repair.failure = e.message;
        else throw e;
      }
      return repair;
    }
    ready() { return this.output !== null && this.failure === null; }
    needsConsent() { return this.consent.size > 0; }
    warnings() { return Array.from(this.consent).join('\n\n'); }

    summary() {
      const head = 'Cinder Rescue 1.0 · 适用 Build 72 · ' + this.source + '\n';
      if (this.failure !== null) return head + '停止处理 · ' + this.failure;
      const tags = [];
      for (const next of this.consent) {
        let tag;
        if (next.indexOf('里程') >= 0) tag = '里程越界';
        else if (next.startsWith('单文件')) tag = '车库单文件';
        else tag = next.indexOf('音量') >= 0 ? '音量异常' : '计时数据异常';
        if (tags.indexOf(tag) < 0) tags.push(tag);
      }
      const tagStr = tags.map(function (t) { return t + ' '; }).join('');
      const notesStr = Array.from(this.notes).join('\n');
      return head + (this.needsConsent() ? '需确认 · ' + tagStr : '通过格式校验') + '\n' + notesStr;
    }

    description() {
      let s = this.source;
      if (this.cars > 0) {
        s += '  ·  ' + this.cars + ' 辆车\n最高里程  ' + fmtThousands(Math.trunc(this.max / 1000)) + ' 公里';
      }
      for (const n of this.notes) s += '\n\n' + n;
      if (this.needsConsent()) s += '\n\n需确认的变动\n' + this.warnings();
      if (this.failure !== null) s += '\n\n' + this.failure;
      return s;
    }

    preview(zh) {
      if (zh) {
        if (!this.ready()) {
          return this.failure.startsWith('文件是空的') ? '备份文件为空。请返回「修复存档」，直接选择原存档位。' : this.failure;
        }
        let sb = '';
        if (this.cars > 0) {
          sb += this.cars + ' 辆车  ·  副本最高里程 ' + fmtThousands(Math.trunc(this.max / 1000)) + ' 公里\n\n';
        }
        for (const next of this.notes) {
          if (!next.startsWith('已通过游戏')) sb += next + '\n';
        }
        if (this.needsConsent()) sb += this.warnings();
        return jtrim(sb);
      }
      if (!this.ready()) {
        if (this.failure.indexOf('iOS') >= 0) return 'Open this encrypted backup on iOS first.';
        if (this.failure.indexOf('凭据') >= 0 || this.failure.indexOf('奖励') >= 0 || this.failure.indexOf('化身') >= 0) return 'A protected progress record is invalid. Use an intact backup.';
        return this.failure.indexOf('里程') >= 0 ? 'The mileage cannot be recovered safely.' : 'Save validation failed. Keep the original and try another backup.';
      }
      let sb = '';
      if (this.cars > 0) sb += this.cars + ' cars · Highest mileage in copy: ' + Math.trunc(this.max / 1000) + ' km\n';
      if (!this.needsConsent()) {
        sb += this.unchanged ? 'No format errors found.' : 'Formatting or identical duplicate fields will be repaired.';
      }
      for (const next of this.consent) {
        if (next.indexOf('里程') >= 0) sb += 'Mileage will drop from 16,777,216 to 16,777,215 km in this copy.';
        else if (next.indexOf('音量') >= 0) sb += 'Invalid volume settings will be omitted.';
        else if (next.startsWith('单文件')) sb += 'Garage only. No separate times, card choices, story evidence or ghost history.';
        else if (next.indexOf('异常分段') >= 0) sb += 'Invalid timing and split rows will be omitted. Totals will be kept.';
        else sb += 'All personal bests, car times and splits will be omitted.';
        sb += '\n';
      }
      return jtrim(sb);
    }

    verifiedOutput(z) {
      const wholeOk = this.unlock ? saveUnpackLenient(this.output) : valid(0, this.output, null);
      if (!this.ready() || ((this.needsConsent() && !z) || !wholeOk)) {
        throw new CinderError('需要先确认方案并通过游戏校验');
      }
      return this.output.slice();
    }

    inspect(bd) {
      this.source = bd.source;
      if (bd.plaintext) {
        this.consent.add(PLAIN_CONSENT);
      } else if (bd.garageOnly) {
        this.consent.add('单文件不含独立计时成绩、车卡选择、剧情凭据或化身历史。优先使用完整救援副本。');
      }
      if (!valid(1, bd.garage, null)) {
        // 先按原版流程尝试整理车库；解锁限制模式下，若整理后仍超出原版规则（例如 24/24、0/0 调校），
        // 则保留数值并跳过游戏标准车库校验（结构与附属记录归属仍在下方校验）。
        const notesBefore = new Set(this.notes), consentBefore = new Set(this.consent);
        let fixed = null, fixErr = null;
        try { fixed = repairGarage(bd.garage, this); }
        catch (e) { if (!(e instanceof CinderError)) throw e; fixErr = e; }
        if (fixed !== null && valid(1, fixed, null)) {
          bd.garage = fixed;
        } else if (this.unlock) {
          this.notes.clear(); for (const v of notesBefore) this.notes.add(v);
          this.consent.clear(); for (const v of consentBefore) this.consent.add(v);
          decodeGarage(bd.garage);
          if (bd.garage.length < 1 || bd.garage.length > BLOCK) throw new CinderError('车库超过容量限制。');
          this.relaxed = true;
        } else if (fixErr !== null) {
          throw fixErr;
        } else {
          throw new CinderError('车库仍不符合游戏规则。请核对车名、颜色、出生标识、称号、调校范围或冲突字段。未删除车辆');
        }
      }
      for (const str of decodeGarage(bd.garage).split('\n')) {
        if (str.startsWith('own ')) {
          const split = jsplitWs(str, 5);
          if (split.length !== 5) throw new CinderError('车辆信息不完整');
          if (!/^[+-]?[0-9]+$/.test(split[3])) throw new CinderError('里程格式无法确认');
          const v = BigInt(split[3]);
          if (v > I64_MAX || v < I64_MIN) throw new CinderError('里程格式无法确认');
          const n = Number(v);
          if (n > this.max) this.max = n;
          this.cars++;
        }
      }
      if (bd.times.length > 0 && !valid(2, bd.times, null)) bd.times = repairTimes(bd.times, this);
      if (bd.choices.length > 0 && !valid(3, bd.choices, null)) {
        throw new CinderError('车卡选择、解锁标记或车型目录校验失败，不能擅自重置。请换用完整备份');
      }
      if (bd.extra.length > 0) {
        if (this.unlock) {
          const ctx = garageCtxLenient(bd.garage);
          if (ctx === null) throw new CinderError('车库缺少车辆归属，无法校验附属记录');
          if (!saveExtraValid(bd.extra, ctx)) bd.extra = this.extras(bd.extra, bd.garage, ctx);
        } else if (!valid(4, bd.extra, bd.garage)) {
          bd.extra = this.extras(bd.extra, bd.garage);
        }
      }
      const enc = bundleEncode(bd, false);
      const wholeOk = this.unlock ? saveUnpackLenient(enc) : valid(0, enc, null);
      if (!wholeOk) throw new CinderError('整包复验失败，可能有重复附属块或归属冲突。未生成文件');
      if (this.relaxed) this.notes.add('已按解锁限制模式保留超限数值，未通过游戏标准格式校验。');
      this.unchanged = this.notes.size === 0 && this.consent.size === 0;
      if (this.unchanged) this.notes.add('未发现格式异常，保留现有内容。');
      this.notes.add(this.relaxed ? '副本仅通过解锁限制模式的结构校验，导入前请自行确认。' : '已通过游戏导入格式校验。请导入空槽，核对后再继续游戏。');
      this.output = enc;
    }

    extras(extra, garage, ctx) {
      const ok = ctx
        ? function (seg) { return saveExtraValid(seg, ctx); }
        : function (seg) { return valid(4, seg, garage); };
      const out = [];
      const seen = new Set();
      let i = 0;
      while (i < extra.length) {
        if (extra.length - i < 8) throw new CinderError('车辆附属区段头被截断');
        const len = rd32(extra, i + 4);
        const type = extra[i] & 255;
        if (len < 0 || len > (extra.length - i) - 8 || type < 1 || type > 4 || seen.has(rd32(extra, i) & 0xFFFFFF)) {
          throw new CinderError('附属记录长度、类型或唯一性异常');
        }
        seen.add(rd32(extra, i) & 0xFFFFFF);
        const body = i + 8;
        const next = len + body;
        if (type === 3 && !ok(extra.subarray(i, next))) {
          const copy = new Uint8Array(15);
          copy.set(extra.subarray(i, body), 0);
          put32(copy, 4, 7);
          copy.set(u8('bgm1 0\n'), 8);
          if (!ok(copy)) throw new CinderError('车辆音量归属冲突');
          this.consent.add('车辆音量设置损坏。只在副本中隔离异常音量设置。');
        } else {
          if (type !== 3 && !ok(extra.subarray(i, next))) {
            throw new CinderError((type !== 4 ? (type === 2 ? '奖励确认记录' : '剧情凭据') : '化身历史或目录') + '校验失败，无法无损恢复。未清空记录或生成替代凭据');
          }
          for (let k = i; k < next; k++) out.push(extra[k]);
        }
        i = next;
      }
      return Uint8Array.from(out);
    }
  }

  // ---------------------------------------------------------------------------
  // 5. Studio：车辆读取、编辑、调校、评审
  // ---------------------------------------------------------------------------
  const STUDIO_FIELDS = ['km', 'race', 'story', 'title'];
  const STUDIO_MAX = 24;
  const STUDIO_TOTAL = 34;
  const STUDIO_KM = 16777215;
  const STUDIO_CAPS = [STUDIO_KM, 999999, 5009, 32766];

  function bdMovePointLeft3(str) {
    // 输入匹配 /^[0-9]+(?:\.[0-9]+)?$/（.0+ 情况），等价 new BigDecimal(str).movePointLeft(3).toPlainString()
    const dot = str.indexOf('.');
    const intPart = dot < 0 ? str : str.slice(0, dot);
    const frac = dot < 0 ? '' : str.slice(dot + 1);
    let digits = (intPart + frac).replace(/^0+/, '');
    const scale = frac.length + 3;
    if (digits === '') return '0.' + '0'.repeat(scale);
    if (digits.length <= scale) return '0.' + '0'.repeat(scale - digits.length) + digits;
    return digits.slice(0, digits.length - scale) + '.' + digits.slice(digits.length - scale);
  }

  function studioParse(str, max) {
    if (str === null || str === undefined || !/^[0-9]{1,9}$/.test(str)) throw new CinderError('数值必须是范围内的整数。');
    const n = parseInt(str, 10);
    if (n > max) throw new CinderError('数值超过允许的上限。');
    return n;
  }

  // 解锁限制下“对战胜场”上限为 2147483647（10 位），其余规则与 studioParse 相同
  function studioParseWide(str, max) {
    if (str === null || str === undefined || !/^[0-9]{1,10}$/.test(str)) throw new CinderError('数值必须是范围内的整数。');
    const n = parseInt(str, 10);
    if (n > max) throw new CinderError('数值超过允许的上限。');
    return n;
  }

  function kmWithin(str) {
    // str 匹配 /^[0-9]+(\.[0-9]{1,3})?$/；比较是否 <= 16777215.999
    const dot = str.indexOf('.');
    let ip = dot < 0 ? str : str.slice(0, dot);
    let fp = dot < 0 ? '' : str.slice(dot + 1);
    while (fp.length < 3) fp += '0';
    const v = BigInt(ip) * 1000n + BigInt(fp || '0');
    return v <= 16777215999n;
  }

  class Row {
    constructor(original) {
      this.original = original;
      this.tokens = null;
      this.label = null;
      if (original.length > 1024 || /[\x00-\x08\x0b-\x1f]/.test(original)) throw new CinderError('车库含损坏或超长的记录。');
      let s = jtrim(original).replace(/[ \t]+/g, ' ');
      const head = jsplit(s, ' ', 2)[0];
      let limit;
      if (head === 'own' || head === 'ctitle' || head === 'sttune') limit = 5;
      else if (head === 'cstar' || head === 'cstory' || head === 'tune' || head === 'racepower') limit = 4;
      else return;
      const tokens = jsplit(s, ' ', limit);
      if (tokens.length !== limit) throw new CinderError('车辆信息不完整，未猜测缺失的字段。');
      this.tokens = tokens;
      this.label = tokens[limit - 1];
    }
    get(i) { return this.tokens[i]; }
  }

  class Car {
    constructor(label) {
      this.label = label;
      this.stock = Models.hp(label);
      this.born = null;
      this.firstHandling = 0;
      this.firstPower = 0;
      this.full = false;
      this.handling = 0;
      this.power = 0;
      this.stars = null;
      this.streak = null;
      this.wins = null;
      // 解锁限制模式下的可编辑副本（原版中星数/连胜/胜场只读）
      this.nowStars = null;
      this.nowStreak = null;
      this.nowWins = null;
      this.unlock = false;
      this.tunable = false;
      this.before = [null, null, null, null];
      this.now = [null, null, null, null];
      this.rows = new Map();
    }
    read() {
      const row = this.rows.get('own');
      const cstar = this.rows.get('cstar');
      const ctitle = this.rows.get('ctitle');
      this.born = row.get(2);
      const odo = row.get(3);
      if (/^[0-9]+(?:\.0+)?$/.test(odo)) {
        this.before[0] = bdMovePointLeft3(odo);
      } else if (/^[+-]?(?:[0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+)?|nan|inf(?:inity)?)$/i.test(odo)) {
        this.before[0] = odo + ' m';
      } else {
        throw new CinderError('车辆里程字段不完整，无法确定车辆归属。');
      }
      if (cstar) {
        this.stars = cstar.get(1);
        this.before[1] = cstar.get(2);
      }
      if (this.rows.has('cstory')) this.before[2] = this.rows.get('cstory').get(1);
      if (ctitle) {
        this.before[3] = ctitle.get(1);
        this.streak = ctitle.get(2);
        this.wins = ctitle.get(3);
      }
      for (let i = 0; i < 4; i++) this.now[i] = this.before[i];
      this.nowStars = this.stars;
      this.nowStreak = this.streak;
      this.nowWins = this.wins;
      const tune = this.rows.get('tune');
      const sttune = this.rows.get('sttune');
      this.full = tune !== undefined && studioParse(tune.get(1), 1) === 1;
      this.tunable = this.full || sttune !== undefined;
      if (this.full) {
        this.power = studioParse(tune.get(2), STUDIO_MAX);
        this.handling = 34 - this.power;
      } else if (sttune !== undefined) {
        this.power = studioParse(sttune.get(1), STUDIO_MAX);
        this.handling = studioParse(sttune.get(2), STUDIO_MAX);
      }
      this.firstPower = this.power;
      this.firstHandling = this.handling;
      this.guardTune(this.power, this.handling);
    }
    guardTune(p, h) {
      const sum = p + h;
      if (this.unlock) {
        // 解锁限制：动力、操控各自 0–24 可任意设置（可 24+24 或 0+0），不再受 34 点总预算与原值约束
        if (!Number.isInteger(p) || !Number.isInteger(h) || p < 0 || h < 0 || p > STUDIO_MAX || h > STUDIO_MAX) {
          throw new CinderError('动力、操控或总点数不符合车辆的调校限制。');
        }
        return;
      }
      if (p < 0 || h < 0 || p > STUDIO_MAX || h > STUDIO_MAX || sum > STUDIO_TOTAL ||
          sum !== this.firstPower + this.firstHandling || (this.full && sum !== STUDIO_TOTAL)) {
        throw new CinderError('动力、操控或总点数不符合车辆的调校限制。');
      }
    }
    valid(i) {
      const str = this.now[i];
      if (str === null) return true;
      if (i !== 0 || !/^[0-9]+(?:\.[0-9]{1,3})?$/.test(str)) {
        try { studioParse(str, STUDIO_CAPS[i]); return true; } catch (e) { if (e instanceof CinderError) return false; throw e; }
      }
      return kmWithin(str);
    }
    dirty(i) { return this.before[i] !== this.now[i]; }
    tuneDirty() { return !(this.firstPower === this.power && this.firstHandling === this.handling); }
    protectedDirty() {
      return this.unlock && (this.nowStars !== this.stars || this.nowStreak !== this.streak || this.nowWins !== this.wins);
    }
    // 解锁限制下：完整调校车的目标点数无法由 `tune 1 p`（操控恒为 34-p，动力 10–24）表达
    tuneNeedsSplit() {
      return this.full && this.unlock && (this.power < 10 || this.power > 24 || 34 - this.power !== this.handling);
    }
    hasRacePower() { return this.rows.has('racepower'); }
    needsInput() {
      for (let i = 0; i < 4; i++) if (!this.valid(i)) return true;
      return false;
    }
    patch(row) {
      const strArr = row.tokens.slice();
      const cmd = strArr[0];
      switch (cmd) {
        case 'own':
          if (this.dirty(0)) { strArr[3] = String(studioParse(this.now[0], STUDIO_KM) * 1000); break; }
          return row.original;
        case 'cstar': {
          const starsDirty = this.unlock && this.nowStars !== this.stars;
          if (!this.dirty(1) && !starsDirty) return row.original;
          if (starsDirty) strArr[1] = String(studioParse(this.nowStars, 999999));
          if (this.dirty(1)) strArr[2] = String(studioParse(this.now[1], STUDIO_CAPS[1]));
          break;
        }
        case 'cstory':
          if (!this.dirty(2)) return row.original;
          strArr[1] = String(studioParse(this.now[2], STUDIO_CAPS[2]));
          break;
        case 'ctitle': {
          const titleDirty = this.dirty(3);
          const streakDirty = this.unlock && this.nowStreak !== this.streak;
          const winsDirty = this.unlock && this.nowWins !== this.wins;
          if (!titleDirty && !streakDirty && !winsDirty) return row.original;
          if (titleDirty) strArr[1] = String(studioParse(this.now[3], STUDIO_CAPS[3]));
          if (streakDirty) strArr[2] = String(studioParse(this.nowStreak, 32766));
          if (winsDirty) strArr[3] = String(studioParseWide(this.nowWins, 2147483647));
          break;
        }
        case 'tune':
          if (!this.full || !this.tuneDirty()) return row.original;
          // 解锁限制下，完整调校车（tune 1 p，操控恒为 34-p）若设成无法用 tune 行表达的组合
          // （如 24/24、0/0、动力 <10 等）：原档已有 sttune 行时删除 tune 行并改写 sttune，
          // 否则把 tune 行改写为 sttune p h 0 label
          if (this.tuneNeedsSplit()) {
            if (this.rows.has('sttune')) return null;
            return 'sttune ' + this.power + ' ' + this.handling + ' 0 ' + this.label;
          }
          strArr[2] = String(this.power);
          break;
        case 'sttune':
          if ((this.full && !this.tuneNeedsSplit()) || !this.tuneDirty()) return row.original;
          strArr[1] = String(this.power);
          strArr[2] = String(this.handling);
          break;
        case 'racepower':
          if (this.tuneDirty() && row.get(2) === this.born && studioParse(row.get(1), STUDIO_MAX) >= 10) return null;
          return row.original;
        default:
          return row.original;
      }
      return strArr.join(' ');
    }
  }

  // 车卡姓名：5 个字符编码（0–255），未用槽位以 -1 补齐，-1 之后不能再出现字符
  const NAME_SLOTS = 5;
  function nameCodesValid(codes) {
    if (!Array.isArray(codes) || codes.length !== NAME_SLOTS) return false;
    let pad = false;
    for (const c of codes) {
      if (!Number.isInteger(c) || c < -1 || c > 255) return false;
      if (pad && c !== -1) return false;
      if (c === -1) pad = true;
    }
    return true;
  }
  function parseNameLine(str) {
    const tokens = jtrim(str).replace(/[ \t]+/g, ' ').split(' ');
    if (tokens.length !== NAME_SLOTS + 1 || tokens[0] !== 'name') return null;
    const codes = [];
    for (let i = 1; i <= NAME_SLOTS; i++) {
      if (!/^-?\d+$/.test(tokens[i])) return null;
      codes.push(Number(tokens[i]));
    }
    return nameCodesValid(codes) ? codes : null;
  }

  class PlainCar {
    constructor(label) {
      this.label = label;
      this.stock = 0;
      this.full = false;
      this.tunable = false;
      this.born = null;
      this.firstPower = 0;
      this.firstHandling = 0;
      this.power = 0;
      this.handling = 0;
      this.stars = null; this.streak = null; this.wins = null;
      this.nowStars = null; this.nowStreak = null; this.nowWins = null;
      this.unlock = false;
      this.before = [null, null, null, null];
      this.now = [null, null, null, null];
      this.ownIdx = null; this.ownParts = null;
      this.hasStar = false; this.starIdx = null; this.starParts = null;
      this.storyIdx = null; this.storyParts = null;
      this.titleIdx = null; this.titleParts = null;
      this.tuneIdx = null; this.tuneParts = null;
      this.stuneIdx = null; this.stuneParts = null;
    }
    needsInput() { return false; }
    hasRacePower() { return false; }
    dirty(i) { return this.before[i] !== this.now[i]; }
    tuneDirty() { return this.firstPower !== this.power || this.firstHandling !== this.handling; }
    guardTune(p, h) {
      const sum = p + h;
      if (this.unlock) {
        if (!Number.isInteger(p) || !Number.isInteger(h) || p < 0 || h < 0 || p > STUDIO_MAX || h > STUDIO_MAX) {
          throw new CinderError('动力、操控或总点数不符合车辆的调校限制。');
        }
        return;
      }
      if (p < 0 || h < 0 || p > STUDIO_MAX || h > STUDIO_MAX || sum > STUDIO_TOTAL ||
          sum !== this.firstPower + this.firstHandling || (this.full && sum !== STUDIO_TOTAL)) {
        throw new CinderError('动力、操控或总点数不符合车辆的调校限制。');
      }
    }
    protectedDirty() { return this.unlock && (this.nowStars !== this.stars || this.nowStreak !== this.streak || this.nowWins !== this.wins); }
  }

  class PlainPlan {
    constructor(output, studio, unchanged) {
      this.output = output;
      this.unchanged = unchanged;
      this.studio = studio;
      this.failure = null;
      this.consent = new Set();
      this.notes = new Set();
      if (!unchanged) this.consent.add(PLAIN_CONSENT);
    }
    ready() { return true; }
    needsConsent() { return this.consent.size > 0; }
    warnings() { return Array.from(this.consent).join('\n\n'); }
    summary() { return '明文 garage 文本模式 · 不执行 Cinder 校验'; }
    description() {
      return this.studio.cars.length + ' 辆车（明文 garage）';
    }
    preview(zh) {
      const head = this.studio.cars.length + ' 辆车';
      if (zh) {
        return head + '\n\n' + (this.unchanged
          ? '明文 garage 文本模式：不执行 Cinder 存档校验，原样保留全部文本。'
          : '明文 garage 文本模式：不执行 Cinder 存档校验，将写出修改后的明文 garage 文本（保留其他行）。\n\n' + PLAIN_CONSENT);
      }
      return head + '\n\n' + (this.unchanged
        ? 'Plaintext garage mode: Cinder save validation is not applied; all text is kept unchanged.'
        : 'Plaintext garage mode: Cinder save validation is not applied; the edited plaintext garage will be written with other lines preserved.\n\n' +
          'Plaintext garage editing does not run Cinder save validation; keep a backup and test game import yourself.');
    }
    verifiedOutput(z) {
      if (!z) throw new CinderError('请先核对并确认修改。');
      return this.output.slice();
    }
  }

  /**
   * 明文 garage 的宽松文本模型：不校验车型、附属记录或校验和，只按原文本修改已知字段，
   * 其他行（包括分支特有命令和未知字段）原样保留，导出仍是明文 garage。
   */
  class PlainStudio {
    constructor(bytes, unlock, bd) {
      this.original = bytes.slice();
      this.unlock = !!unlock;
      this.source = '明文车库文件';
      this.garageOnly = true;
      this.plaintext = true;
      this.rawEdited = false;
      this.cars = [];
      this.owners = new Map();
      this.nameIdx = -1;
      this.nameBefore = null;
      this.nameNow = null;
      const raw = utf8Strict(bytes, '文字编码损坏，无法安全识别车辆。');
      this.bom = raw.charAt(0) === '\uFEFF';
      let text = this.bom ? raw.slice(1) : raw;
      this.crlf = text.indexOf('\r\n') >= 0;
      text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      this.lines = text.split('\n');

      const ownRe = /^own\s+(\S+)\s+(\S+)\s+(\S+)\s+(.+?)\s*$/;
      const carAtLine = new Array(this.lines.length);
      for (let i = 0; i < this.lines.length; i++) {
        const line = this.lines[i].trim();
        if (line === '') continue;
        const nc = parseNameLine(line);
        if (nc !== null && this.nameBefore === null) {
          this.nameIdx = i;
          this.nameBefore = nc.slice();
          this.nameNow = nc.slice();
        }
        const m = ownRe.exec(line);
        if (!m) continue;
        const car = new PlainCar(m[4]);
        car.stock = Math.max(0, Models.hp(car.label));
        car.ownIdx = i;
        car.ownParts = [m[1], m[2], m[3]];
        const odo = m[3];
        if (/^[0-9]+(?:\.0+)?$/.test(odo)) car.before[0] = bdMovePointLeft3(odo);
        else if (/^[+-]?(?:[0-9]+(?:\.[0-9]+)?(?:e[+-]?\d+)?|nan|inf(?:inity)?)$/i.test(odo)) car.before[0] = odo + ' m';
        else car.before[0] = odo + ' m';
        car.unlock = this.unlock;
        this.cars.push(car);
        this.owners.set(car.label, car);
        carAtLine[i] = car;
      }

      const starRe = /^cstar\s+(\S+)\s+(\S+)\s+(.+?)\s*$/;
      const storyRe = /^cstory\s+(\S+)\s+(\S+)\s+(.+?)\s*$/;
      const titleRe = /^ctitle\s+(\S+)\s+(\S+)\s+(\S+)\s+(.+?)\s*$/;
      const tuneRe = /^tune\s+(\d+)\s+(\d+)\s+(.+?)\s*$/;
      const stuneRe = /^sttune\s+(\d+)\s+(\d+)\s+(\d+)\s+(.+?)\s*$/;
      for (let i = 0; i < this.lines.length; i++) {
        if (carAtLine[i]) continue;
        const line = this.lines[i].trim();
        let m;
        if ((m = starRe.exec(line))) {
          const car = this.owners.get(m[3]);
          if (car && !car.hasStar) {
            car.hasStar = true;
            car.stars = m[1];
            car.before[1] = m[2];
            car.starIdx = i;
            car.starParts = [m[1], m[2], m[3]];
          }
        } else if ((m = storyRe.exec(line))) {
          const car = this.owners.get(m[3]);
          if (car && car.storyIdx === null) {
            car.before[2] = m[1];
            car.storyIdx = i;
            car.storyParts = [m[1], m[2], m[3]];
          }
        } else if ((m = titleRe.exec(line))) {
          const car = this.owners.get(m[4]);
          if (car && car.titleIdx === null) {
            car.before[3] = m[1];
            car.streak = m[2];
            car.wins = m[3];
            car.titleIdx = i;
            car.titleParts = [m[1], m[2], m[3], m[4]];
          }
        } else if ((m = stuneRe.exec(line))) {
          const car = this.owners.get(m[4]);
          if (car && car.stuneIdx === null) {
            car.stuneIdx = i;
            car.stuneParts = [m[1], m[2], m[3], m[4]];
          }
        } else if ((m = tuneRe.exec(line))) {
          const car = this.owners.get(m[3]);
          if (car && car.tuneIdx === null) {
            car.tuneIdx = i;
            car.tuneParts = [m[1], m[2], m[3]];
          }
        }
      }
      for (const car of this.cars) {
        car.now = car.before.slice();
        car.nowStars = car.stars;
        car.nowStreak = car.streak;
        car.nowWins = car.wins;
        car.full = car.tuneParts !== null && car.tuneParts[0] === '1';
        car.tunable = car.full || car.stuneIdx !== null;
        if (car.full) {
          car.power = Number(car.tuneParts[1]);
          car.handling = 34 - car.power;
        } else if (car.stuneIdx !== null) {
          car.power = Number(car.stuneParts[0]);
          car.handling = Number(car.stuneParts[1]);
        }
        if (!Number.isInteger(car.power) || !Number.isInteger(car.handling)) {
          car.power = 0;
          car.handling = 0;
        }
        car.firstPower = car.power;
        car.firstHandling = car.handling;
      }
    }

    encodeText(text) {
      let t = String(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      if (t.charAt(0) === '\uFEFF') t = t.slice(1);
      if (this.crlf) t = t.replace(/\n/g, '\r\n');
      if (this.bom) t = '\uFEFF' + t;
      return u8(t);
    }

    nameDirty() {
      if (this.nameBefore === null) return false;
      for (let i = 0; i < 5; i++) if (this.nameBefore[i] !== this.nameNow[i]) return true;
      return false;
    }

    dirtyIndex() {
      return this.cars.map((car) => {
        for (let k = 0; k < 4; k++) if (car.dirty(k)) return true;
        return car.tuneDirty() || car.protectedDirty();
      });
    }

    draftText() {
      const out = this.lines.slice();
      if (this.nameDirty()) out[this.nameIdx] = 'name ' + this.nameNow.join(' ');
      for (const car of this.cars) {
        if (car.ownIdx !== null && car.dirty(0)) {
          const km = studioParse(car.now[0], STUDIO_KM);
          out[car.ownIdx] = 'own ' + car.ownParts[0] + ' ' + car.ownParts[1] + ' ' + String(km * 1000) + ' ' + car.label;
        }
        if (car.starIdx !== null) {
          const raceDirty = car.dirty(1);
          const starsDirty = this.unlock && car.nowStars !== car.stars;
          if (raceDirty || starsDirty) {
            let stars = car.stars;
            let race = car.before[1];
            if (starsDirty) stars = String(studioParse(car.nowStars, STUDIO_CAPS[1]));
            if (raceDirty) race = String(studioParse(car.now[1], STUDIO_CAPS[1]));
            out[car.starIdx] = 'cstar ' + stars + ' ' + race + ' ' + car.label;
          }
        }
        if (car.storyIdx !== null && car.dirty(2)) {
          out[car.storyIdx] = 'cstory ' + String(studioParse(car.now[2], STUDIO_CAPS[2])) + ' ' + car.storyParts[1] + ' ' + car.label;
        }
        if (car.titleIdx !== null) {
          const titleDirty = car.dirty(3);
          const streakDirty = this.unlock && car.nowStreak !== car.streak;
          const winsDirty = this.unlock && car.nowWins !== car.wins;
          if (titleDirty || streakDirty || winsDirty) {
            let title = car.before[3];
            let streak = car.streak;
            let wins = car.wins;
            if (titleDirty) title = String(studioParse(car.now[3], STUDIO_CAPS[3]));
            if (streakDirty) streak = String(studioParse(car.nowStreak, STUDIO_CAPS[3]));
            if (winsDirty) wins = String(studioParseWide(car.nowWins, 2147483647));
            out[car.titleIdx] = 'ctitle ' + title + ' ' + streak + ' ' + wins + ' ' + car.label;
          }
        }
        if (car.tuneDirty()) {
          if (car.full) {
            const needsSplit = this.unlock && (car.power < 10 || car.power > STUDIO_MAX || (STUDIO_TOTAL - car.power) !== car.handling);
            if (needsSplit) {
              if (car.stuneIdx !== null) {
                out[car.tuneIdx] = null;
                out[car.stuneIdx] = 'sttune ' + car.power + ' ' + car.handling + ' ' + car.stuneParts[2] + ' ' + car.label;
              } else {
                out[car.tuneIdx] = 'sttune ' + car.power + ' ' + car.handling + ' 0 ' + car.label;
              }
            } else if (car.tuneIdx !== null) {
              out[car.tuneIdx] = 'tune 1 ' + car.power + ' ' + car.label;
            }
          } else if (car.stuneIdx !== null) {
            out[car.stuneIdx] = 'sttune ' + car.power + ' ' + car.handling + ' ' + car.stuneParts[2] + ' ' + car.label;
          }
        }
      }
      return out.filter((line) => line !== null).join('\n');
    }

    rawBytes(text) {
      if (typeof text !== 'string') throw new CinderError('完整存档文本必须为字符串。');
      let norm = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      if (norm.charAt(0) === '\uFEFF') norm = norm.slice(1);
      if (norm.indexOf('\u0000') >= 0) throw new CinderError('完整存档文本不能包含 NUL 字节。');
      const bytes = this.encodeText(norm);
      if (bytes.length < 1) throw new CinderError('存档文本不能为空。');
      if (bytes.length > LIMIT) throw new CinderError('数据超过一个存档的容量限制，未截短内容');
      return bytes;
    }

    review() {
      let dirty = !!this.rawEdited || this.nameDirty();
      for (const car of this.cars) {
        if (!this.rawEdited && car.tuneDirty()) car.guardTune(car.power, car.handling);
        if (dirty) continue;
        for (let k = 0; k < 4; k++) if (car.dirty(k)) { dirty = true; break; }
        if (!dirty && (car.tuneDirty() || car.protectedDirty())) dirty = true;
      }
      if (!dirty) return new PlainPlan(this.original.slice(), this, true);
      const out = this.rawEdited ? this.original.slice() : this.encodeText(this.draftText());
      return new PlainPlan(out, this, false);
    }

    verified(plan, confirmed) {
      if (!confirmed || !plan) throw new CinderError('请先核对并确认修改。');
      const out = plan.output.slice();
      new PlainStudio(out, this.unlock);
      return out;
    }

    edit(i, key, value) {
      const car = this.cars[i];
      if (!car) throw new CinderError('请重新选择车辆。');
      const idx = STUDIO_FIELDS.indexOf(key);
      if (idx >= 0) {
        if (car.before[idx] === null) throw new CinderError('此字段只读或原档没有对应记录。');
        car.now[idx] = value == null ? car.before[idx] : String(studioParse(value, STUDIO_CAPS[idx]));
        return;
      }
      if (key === 'stars' || key === 'streak' || key === 'wins') {
        if (!this.unlock) throw new CinderError('此字段只读或原档没有对应记录。');
        const orig = key === 'stars' ? car.stars : key === 'streak' ? car.streak : car.wins;
        if (orig === null || orig === undefined) throw new CinderError('此字段只读或原档没有对应记录。');
        let next;
        if (value == null) next = orig;
        else if (key === 'stars') next = String(studioParse(value, 999999));
        else if (key === 'streak') next = String(studioParse(value, 32766));
        else next = String(studioParseWide(value, 2147483647));
        if (key === 'stars') car.nowStars = next;
        else if (key === 'streak') car.nowStreak = next;
        else car.nowWins = next;
        return;
      }
      throw new CinderError('此字段只读或原档没有对应记录。');
    }

    tune(i, p, h) {
      const car = this.cars[i];
      if (!car) throw new CinderError('请重新选择车辆。');
      if (!car.tunable) throw new CinderError('此车没有调校记录。');
      car.guardTune(p, h);
      car.power = p;
      car.handling = h;
    }

    editName(i, value) {
      const v = studioParse(value, 2147483647);
      if (this.nameBefore === null) throw new CinderError('原存档没有角色名记录。');
      this.nameNow[i] = v;
    }

    setUnlock(on) {
      this.unlock = !!on;
      for (const car of this.cars) {
        car.unlock = this.unlock;
        if (!this.unlock) {
          if (car.stars !== null) car.nowStars = car.stars;
          if (car.streak !== null) car.nowStreak = car.streak;
          if (car.wins !== null) car.nowWins = car.wins;
        }
      }
    }
  }

  class Studio {
    constructor(bytes, unlock) {
      this.original = bytes.slice();
      this.unlock = !!unlock;
      const rawBd = bundleParse(this.original);
      if (rawBd.plaintext) return new PlainStudio(bytes, unlock, rawBd);
      const bd = bundleParse(this.original);
      this.source = bd.source;
      this.garageOnly = bd.garageOnly;
      this.plaintext = !!bd.plaintext;
      this.rawEdited = false;
      this.cars = [];
      this.lines = [];
      this.owners = new Map();
      this.protectedFields = new Map();
      this.nameRow = null;
      this.nameBefore = null;
      this.nameNow = null;
      let text = utf8Strict(bd.garage, '存档文字损坏，无法安全识别车辆。');
      text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      if (text.startsWith('\uFEFF')) text = text.slice(1);
      this.endLine = text.endsWith('\n');
      for (const str of text.split('\n')) {
        const row = new Row(str);
        this.lines.push(row);
        if (this.nameBefore === null) {
          const nc = parseNameLine(str);
          if (nc !== null) {
            this.nameRow = row;
            this.nameBefore = nc;
            this.nameNow = nc.slice();
          }
        }
        if (row.label !== null) {
          const cmd = row.get(0);
          if (cmd === 'own') {
            if (Models.hp(row.label) < 0) throw new CinderError('无法识别车辆，请检查车型与存档版本。');
            if (!this.owners.has(row.label)) this.owners.set(row.label, new Car(row.label));
          }
          if (cmd === 'cstar' || cmd === 'ctitle') {
            const key = cmd + ' ' + row.label;
            const val = cmd === 'cstar' ? row.get(1) : (row.get(2) + ' ' + row.get(3));
            const prev = this.protectedFields.get(key);
            if (prev !== undefined && prev !== val) throw new CinderError('星数、连胜或胜场记录冲突，已停止。');
            this.protectedFields.set(key, val);
          }
        }
      }
      for (const row of this.lines) {
        const car = row.label === null ? undefined : this.owners.get(row.label);
        if (car !== undefined) {
          const cmd = row.get(0);
          const prev = car.rows.get(cmd);
          if (prev !== undefined && !arraysEqual(prev.tokens, row.tokens)) throw new CinderError('同一车辆有相互冲突的记录，已停止。');
          car.rows.set(cmd, row);
        }
      }
      for (const car of this.owners.values()) {
        car.unlock = this.unlock;
        car.read();
        this.cars.push(car);
      }
    }
    setUnlock(on) {
      this.unlock = !!on;
      for (const car of this.cars) {
        car.unlock = this.unlock;
        if (!this.unlock) {
          // 关闭解锁后战绩恢复只读：丢弃未另存的战绩改动，避免被静默忽略
          car.nowStars = car.stars;
          car.nowStreak = car.streak;
          car.nowWins = car.wins;
        }
      }
    }
    nameDirty() { return this.nameBefore !== null && !arraysEqual(this.nameBefore, this.nameNow); }
    editName(codes) {
      if (this.nameBefore === null) throw new CinderError('此存档没有可编辑的车卡姓名记录。');
      if (!Array.isArray(codes) || codes.length !== NAME_SLOTS) throw new CinderError('车卡姓名必须为 5 个字符编码。');
      const next = [];
      for (let i = 0; i < NAME_SLOTS; i++) {
        const n = Number(codes[i]);
        if (!Number.isInteger(n)) throw new CinderError('车卡姓名编码格式异常。');
        next.push(n);
      }
      if (!nameCodesValid(next)) throw new CinderError('车卡姓名编码超出 0–255，或 -1 补齐顺序不正确。');
      this.nameNow = next;
    }
    patchRow(row) {
      if (row === this.nameRow) {
        return this.nameDirty() ? 'name ' + this.nameNow.join(' ') : row.original;
      }
      const owner = row.label === null ? undefined : this.owners.get(row.label);
      return owner === undefined ? row.original : owner.patch(row);
    }
    /** 当前车库完整文本（包含尚未另存的结构化编辑）。 */
    draftText() {
      const parts = [];
      for (const row of this.lines) {
        const patched = this.patchRow(row);
        if (patched !== null) parts.push(patched);
      }
      return parts.join('\n');
    }
    /** 用完整文本重建车库（保留其余区段与文件类型，并重算整包校验）。 */
    rawBytes(text) {
      if (typeof text !== 'string') throw new CinderError('存档文本格式异常。');
      let norm = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      if (norm.startsWith('\uFEFF')) norm = norm.slice(1);
      if (norm.indexOf('\u0000') >= 0) throw new CinderError('存档文本含空字节，未生成副本。');
      const garage = u8(norm);
      if (garage.length < 1) throw new CinderError('存档文本不能为空。');
      if (garage.length > BLOCK) throw new CinderError('车库超过容量限制。');
      const bd = bundleParse(this.original);
      bd.garage = garage;
      if (this.garageOnly && !this.plaintext) {
        const orig = this.original;
        const copy = new Uint8Array(13 + garage.length + 4);
        copy.set(orig.subarray(0, Math.min(13, orig.length)), 0);
        copy.set(garage, 13);
        put32(copy, copy.length - 4, reverseBytes(crc32(copy, 0, copy.length - 4)));
        return copy;
      }
      return bundleEncode(bd, true);
    }
    car(i) {
      if (i < 0 || i >= this.cars.length) throw new CinderError('请重新选择车辆。');
      return this.cars[i];
    }
    edit(i, key, value) {
      const car = this.car(i);
      const idx = STUDIO_FIELDS.indexOf(key);
      if (idx >= 0) {
        if (car.before[idx] === null) throw new CinderError('此字段只读或原档没有对应记录。');
        car.now[idx] = (value === null || value === undefined) ? car.before[idx] : String(studioParse(value, STUDIO_CAPS[idx]));
        return;
      }
      // 解锁限制：只读战绩（对战星数 / 连胜 / 胜场）变为可编辑
      if (key === 'stars' || key === 'streak' || key === 'wins') {
        if (!this.unlock) throw new CinderError('此字段只读或原档没有对应记录。');
        const orig = key === 'stars' ? car.stars : key === 'streak' ? car.streak : car.wins;
        if (orig === null || orig === undefined) throw new CinderError('此字段只读或原档没有对应记录。');
        let next;
        if (value === null || value === undefined) {
          next = orig;
        } else if (key === 'stars') {
          next = String(studioParse(value, 999999));
        } else if (key === 'streak') {
          next = String(studioParse(value, 32766));
        } else {
          next = String(studioParseWide(value, 2147483647));
        }
        if (key === 'stars') car.nowStars = next;
        else if (key === 'streak') car.nowStreak = next;
        else car.nowWins = next;
        return;
      }
      throw new CinderError('此字段只读或原档没有对应记录。');
    }
    tune(i, p, h) {
      const car = this.car(i);
      if (!car.tunable) throw new CinderError('此车没有调校记录。');
      car.guardTune(p, h);
      car.power = p;
      car.handling = h;
    }
    checkCopy(bytes, savedCopy) {
      if (!bytesEqual(bytes, this.original)) {
        throw new CinderError(savedCopy ? '备份已变化，请重新打开原件并备份。' : '原件已变化，请重新打开。');
      }
    }
    review() {
      let dirtyAny = false;
      for (const car of this.cars) {
        car.guardTune(car.power, car.handling);
        if (car.needsInput()) throw new CinderError('请先填写所有超限或异常的数值。');
        for (let i = 0; i < 4; i++) if (car.dirty(i)) dirtyAny = true;
        if (car.tuneDirty() || car.protectedDirty()) dirtyAny = true;
      }
      if (this.nameDirty()) dirtyAny = true;
      if (!dirtyAny) {
        const repair = Repair.examine(this.original, this.unlock);
        if (this.plaintext) {
          repair.source = '明文车库文件';
          if (repair.ready()) repair.consent.add(PLAIN_CONSENT);
        }
        return repair;
      }
      const bd = bundleParse(this.original);
      const parts = [];
      for (const row of this.lines) {
        const patched = this.patchRow(row);
        if (patched !== null) parts.push(patched);
      }
      bd.garage = u8(parts.join('\n') + (this.endLine ? '\n' : ''));
      if (this.garageOnly && !this.plaintext) {
        if (bd.garage.length > 262144) throw new CinderError('车库超过容量限制。');
        const copy = new Uint8Array(bd.garage.length + 17);
        const n = Math.min(copy.length, this.original.length);
        copy.set(this.original.subarray(0, n), 0);
        copy.set(bd.garage, 13);
        const crc = crc32(copy, 0, copy.length - 4);
        put32(copy, copy.length - 4, reverseBytes(crc));
        return Repair.examine(copy, this.unlock);
      }
      if (this.plaintext) {
        const repair = Repair.examine(bundleEncode(bd, true), this.unlock);
        repair.source = '明文车库文件';
        if (repair.ready()) repair.consent.add(PLAIN_CONSENT);
        return repair;
      }
      return Repair.examine(bundleEncode(bd, true), this.unlock);
    }
    verified(repair, confirmed) {
      if (!confirmed || repair === null || repair === undefined) throw new CinderError('请先核对并确认修改。');
      const verifiedOutput = repair.verifiedOutput(true);
      if (this.rawEdited) {
        // 完整文本模式：内容由用户手动输入，已通过当前模式的整包校验；重新解析确认输出可读，
        // 不再按结构化编辑的字段预览逐项比对（文本改动已在核对页逐行列出）。
        new Studio(verifiedOutput, this.unlock);
        return verifiedOutput;
      }
      const studio = new Studio(verifiedOutput, this.unlock);
      if (this.nameBefore !== null && (studio.nameBefore === null || !arraysEqual(this.nameNow, studio.nameBefore))) {
        throw new CinderError('车卡姓名不符合预览，已停止。');
      }
      const keysSame = setKeysEqual(this.owners, studio.owners);
      if (this.unlock) {
        if (!keysSame) throw new CinderError('只读战绩或车辆清单发生变化，已停止。');
      } else if (!mapsEqual(this.protectedFields, studio.protectedFields) || !keysSame) {
        throw new CinderError('只读战绩或车辆清单发生变化，已停止。');
      }
      for (const car of this.cars) {
        const other = studio.owners.get(car.label);
        if (other === undefined || car.born !== other.born || car.power !== other.power || car.handling !== other.handling ||
            (!this.unlock && car.full !== other.full) || !carMatches(car.now, other.before)) {
          throw new CinderError('车辆数据不符合预览，已停止。');
        }
        if (this.unlock && (car.nowStars !== other.stars || car.nowStreak !== other.streak || car.nowWins !== other.wins)) {
          throw new CinderError('车辆数据不符合预览，已停止。');
        }
      }
      return verifiedOutput;
    }
  }

  /**
   * 核验重读副本里的车辆数值是否与预览一致。
   * 场次 / 章节 / 称号按原版逐字比较；里程单独按十进制数值比较：
   * 原版 write 时把里程写成整数米（如 "2500000"），重读时再除以 1000 并保留 3 位小数（"2500.000"），
   * 若沿用原版的 Arrays.equals，now 的 "2500" 永远不等于重读得到的 before "2500.000"，
   * 导致安卓原版手动改里程后一律在最终核验阶段报「车辆数据不符合预览，已停止。」。
   * 网页版在这里改为按数值比较里程（不影响其他任何核验），使手动改里程的副本可以正常另存。
   */
  function carMatches(now, before) {
    if (!now || !before || now.length !== before.length) return false;
    for (let i = 0; i < now.length; i++) {
      if (i === 0) {
        if (!kmValueEqual(now[0], before[0])) return false;
      } else if (now[i] !== before[i]) {
        return false;
      }
    }
    return true;
  }

  const KM_DEC = /^[0-9]+(?:\.[0-9]+)?$/;
  function kmValueEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    if (!KM_DEC.test(a) || !KM_DEC.test(b)) return false;
    return canonicalDecimal(a) === canonicalDecimal(b);
  }
  function canonicalDecimal(s) {
    const dot = s.indexOf('.');
    let int = dot < 0 ? s : s.slice(0, dot);
    let frac = dot < 0 ? '' : s.slice(dot + 1);
    int = int.replace(/^0+(?=\d)/, '');
    frac = frac.replace(/0+$/, '');
    return frac === '' ? int : int + '.' + frac;
  }

  function arraysEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function mapsEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const kv of a) {
      if (!b.has(kv[0]) || b.get(kv[0]) !== kv[1]) return false;
    }
    return true;
  }
  function setKeysEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const k of a.keys()) if (!b.has(k)) return false;
    return true;
  }

  return {
    CinderError: CinderError,
    BundleData: BundleData,
    Models: Models,
    Validators: {
      valid: valid,
      saveUnpack: saveUnpack,
      saveGarageValid: function (b) { return saveGarageValid(b, new Array(84).fill(B0)); },
      saveRecordsValid: saveRecordsValid,
      ccValid: ccValid,
      saveExtraValid: function (extra, garage) {
        const ctx = new Array(84).fill(B0);
        if (!saveGarageValid(garage, ctx)) return false;
        return saveExtraValid(extra, ctx);
      }
    },
    Repair: Repair,
    Studio: Studio,
    util: {
      u8: u8,
      fmtThousands: fmtThousands,
      normalizeText: normalizeText,
      cleanLine: cleanLine,
      jsplit: jsplit,
      strtof32: strtof32
    }
  };
});