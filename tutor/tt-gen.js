/* 족집게 과외: 같은 유형 계산문제 생성기 (기출 수준: 1~2단계 계산, 깔끔한 숫자, 숫자 보기 오름차순)
   부호 규약: 빛 진행 방향 +, 렌즈 앞 물체 거리 −, L′ = L + F (버전스, D) */
(function(root){
'use strict';
var MI = '−';
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function pick(r, a){ return a[Math.floor(r() * a.length)]; }
function rd(x, n){ var p = Math.pow(10, n); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
function fD(x){ x = rd(x, 2); if (Math.abs(x) < 0.005) return '0.00 D'; return (x > 0 ? '+' : MI) + Math.abs(x).toFixed(2) + ' D'; }
function fN(x, n){ x = rd(x, n); return (x < 0 ? MI : '') + Math.abs(x).toFixed(n); }
function fL(x){ var a = rd(Math.abs(x), 1); return Math.abs(a - Math.round(a)) < 1e-9 ? String(Math.round(a)) : a.toFixed(1); }
function near(a, b){ return Math.abs(a - b) < 1e-6; }
function isClean(x, q){ return Math.abs(x / q - Math.round(x / q)) < 1e-6; }
var FW = '정답 풀이와 비교해 보세요. 이 값은 공식에 바르게 대입하면 나오지 않아요.';
function numOpts(r, ans, mist, fmt, step){
  var at = fmt(ans.v), seen = {}; seen[at] = 1; var lo = [], hi = [];
  function add(m, f){ if (!isFinite(m.v) || isNaN(m.v)) return; var t = fmt(m.v); if (seen[t] || t.indexOf('NaN') >= 0) return; seen[t] = 1; var o = {v: m.v, t: t, w: m.w || FW, f: f}; (m.v < ans.v ? lo : hi).push(o); }
  mist.forEach(function(m){ if (m.ok && !m.ok()) return; if (ans.pos && m.v <= 0) return; add(m, 0); });
  for (var j = 1; j <= 8; j++){ [ans.v - j * step, ans.v + j * step].forEach(function(v){ if (ans.pos && v <= 0) return; add({v: v}, 1); }); }
  var ks = [0, 1, 2, 3, 4].filter(function(k){ return lo.length >= k && hi.length >= 4 - k; });
  if (!ks.length) return null;
  var k = pick(r, ks), ch = lo.slice(0, k).concat(hi.slice(0, 4 - k));
  return [{v: ans.v, t: at, w: ans.w, c: 1}].concat(ch).sort(function(a, b){ return a.v - b.v; });
}
function comboOpts(r, ans, mist, dirs, fmt, step){
  var vals = [ans.v], ws = [null];
  function vok(v){ return isFinite(v) && v > 0 && vals.every(function(x){ return fmt(x, dirs[0]) !== fmt(v, dirs[0]); }); }
  mist.forEach(function(m){ if (vals.length < 3 && vok(m.v)) { vals.push(m.v); ws.push(m.w); } });
  for (var j = 1; vals.length < 3 && j < 9; j++){ [ans.v + j * step, ans.v - j * step].forEach(function(v){ if (vals.length < 3 && vok(v)) { vals.push(v); ws.push(FW); } }); }
  if (vals.length < 3) return null;
  var od = dirs[0] === ans.dir ? dirs[1] : dirs[0];
  var bi = 1 + Math.floor(r() * 2), ci = 3 - bi;
  var opts = [{v: ans.v, d: ans.dir, c: 1, w: ans.w}, {v: ans.v, d: od, w: '크기는 맞지만 방향(위치) 규칙을 거꾸로 적용했어요. ' + (ans.dw || '')},
    {v: vals[bi], d: ans.dir, w: ws[bi]}, {v: vals[bi], d: od, w: ws[bi] + ' 방향도 반대예요.'}, {v: vals[ci], d: pick(r, dirs), w: ws[ci]}];
  if (opts[4].d === od) opts[4].w = ws[ci] + ' 방향도 반대예요.';
  opts.forEach(function(o){ o.t = fmt(o.v, o.d); });
  var ts = {}; for (var i = 0; i < 5; i++){ if (ts[opts[i].t]) return null; ts[opts[i].t] = 1; }
  opts.sort(function(a, b){ return a.v - b.v || dirs.indexOf(a.d) - dirs.indexOf(b.d); });
  return opts;
}
var G = {};
function def(key, lv, f){ G[key] = {lv: lv, f: f}; }
def('light', [1], function(r){
  if (r() < 0.5){
    var H = pick(r, [1, 1.5, 2, 3, 4, 5]), a = pick(r, [5, 10, 15, 20]), b = pick(r, [10, 15, 20, 25, 30]);
    var h = H * 100 * b / (a * 100);
    if (!isClean(h, 0.1)) return null;
    return {q: '높이 ' + H + ' m인 물체가 바늘구멍 사진기 앞 ' + a + ' m에 있다. 구멍에서 스크린까지 ' + b + ' cm일 때 상의 크기는?', e: '닮은 삼각형: 상 크기 = 물체 크기 × (스크린 거리 ÷ 물체 거리) = ' + H * 100 + ' cm × ' + b + '/' + a * 100 + ' = ' + fL(h) + ' cm (도립).',
      num: {ans: {v: h, w: '상 = ' + H * 100 + ' × ' + b + ' ÷ ' + a * 100 + ' = ' + fL(h) + ' cm.', pos: 1}, mist: [{v: H * b / a, w: 'm와 cm 단위를 섞었어요.'}, {v: H * a * 100 / b, w: '비를 거꾸로 썼어요.'}, {v: H * 100, w: '바늘구멍 상은 축소돼요.'}], fmt: function(v){ return fL(v) + ' cm'; }, step: h >= 4 ? 1 : 0.5}, chk: {k: 'pin', H: H, a: a, b: b, v: h}};
  }
  var E1 = pick(r, [100, 200, 300, 400, 600, 800, 900]), d1 = pick(r, [1, 2]), m = pick(r, [2, 3, 4]), d2 = d1 * m;
  var E2 = E1 / (m * m); if (!isClean(E2, 1)) return null;
  return {q: '점광원에서 ' + d1 + ' m 떨어진 면(빛에 수직)의 조도가 ' + E1 + ' lx이다. 같은 광원에서 ' + d2 + ' m 떨어진 면의 조도는?', e: '조도 ∝ 1/거리². 거리 ' + m + '배 → 조도 1/' + m * m + ' → ' + E1 + ' ÷ ' + m * m + ' = ' + E2 + ' lx.',
    num: {ans: {v: E2, w: '역제곱 법칙: ' + E1 + ' × (' + d1 + '/' + d2 + ')² = ' + E2 + ' lx.', pos: 1}, mist: [{v: E1 / m, w: '제곱을 빼먹었어요(1/거리).'}, {v: E1 * m * m, w: '거리가 멀어지면 어두워져요.'}, {v: E1 / (2 * m), w: '제곱 대신 2배를 했어요.'}], fmt: function(v){ return fL(v) + ' lx'; }, step: Math.max(5, E2 / 2)}, chk: {k: 'inv2', E1: E1, d1: d1, d2: d2, v: E2}};
});
def('verg', [1], function(r){
  var t = r();
  if (t < 0.4){
    var x = pick(r, [10, 20, 25, 40, 50, 80, 100, 125, 200, 250]), L = -100 / x;
    return {q: '공기 중 점광원에서 ' + x + ' cm 떨어진 위치에서 광선속의 버전스는?', e: '퍼져 나가는 빛: L = −1/거리(m) = −100/' + x + ' = ' + fD(L) + '.',
      num: {ans: {v: L, w: 'L = −100 ÷ ' + x + ' = ' + fD(L) + ' (발산 → −).'}, mist: [{v: -L, w: '부호 실수: 점광원에서 퍼지는 빛은 −예요.'}, {v: -x / 100, w: '역수를 하지 않았어요.'}, {v: -10 / x, w: 'cm → m 환산 실수(10으로 나눔).'}, {v: -1000 / x, w: 'mm로 착각했어요.'}], fmt: fD, step: 0.25}, chk: {k: 'verg', x: x, v: L}};
  }
  if (t < 0.7){
    var cv = r() < 0.5, f = pick(r, [10, 12.5, 20, 25, 40, 50, 80, 100]), F = (cv ? 100 : -100) / f;
    return {q: '초점거리가 ' + f + ' cm인 ' + (cv ? '볼록' : '오목') + '렌즈(공기 중)의 굴절력은?', e: 'F = 1/f(m). ' + (cv ? '볼록 → +' : '오목 → −') + ': ' + fD(F) + '.',
      num: {ans: {v: F, w: 'F = ' + (cv ? '' : '−') + '100 ÷ ' + f + ' = ' + fD(F) + '.'}, mist: [{v: -F, w: '부호: 볼록 +, 오목 −.'}, {v: F / 10, w: 'cm → m 환산 실수.'}, {v: (cv ? 1 : -1) * f / 100, w: '역수를 하지 않았어요.'}, {v: F * 2, w: '곡률반경 공식(2/r)과 혼동했어요.'}], fmt: fD, step: 0.25}, chk: {k: 'pow', f: cv ? f : -f, v: F}};
  }
  var F2 = pick(r, [2, 2.5, 4, 5, 8, 10, -2, -2.5, -4, -5, -8, -10]), f2 = 100 / F2;
  return {q: '굴절력 ' + fD(F2) + '인 얇은 렌즈(공기 중)의 (뒤)초점거리는?', e: 'f′ = 1/F = 100/' + fN(F2, 2) + ' = ' + fN(f2, 1) + ' cm (' + (F2 > 0 ? '렌즈 뒤 실초점' : '렌즈 앞 허초점') + ').',
    num: {ans: {v: f2, w: 'f′ = 100 ÷ (' + fN(F2, 2) + ') = ' + fN(f2, 1) + ' cm.'}, mist: [{v: -f2, w: '부호: + 렌즈는 +(뒤), − 렌즈는 −(앞).'}, {v: f2 * 2, w: '곡률반경(2f)과 혼동했어요.'}, {v: f2 / 10, w: 'm → cm 환산 실수.'}, {v: f2 / 2, w: '반으로 나눌 이유가 없어요.'}], fmt: function(v){ return (v > 0 ? '+' : MI) + fL(v) + ' cm'; }, step: Math.abs(f2) >= 20 ? 5 : 2.5}, chk: {k: 'focal', F: F2, v: f2}};
});
def('trans', [2], function(r){
  var pairs = [[5, 10], [4, 5], [2, 25], [-2, 25], [-4, 25], [-5, 10], [10, 5], [-10, 10], [2.5, 20], [-2.5, 20], [8, 2.5], [-8, 12.5], [4, 12.5], [-4, 12.5], [5, 5], [-5, 20]];
  var p = pick(r, pairs), L1 = p[0], d = p[1] / 100, L2 = L1 / (1 - d * L1);
  if (!isFinite(L2) || Math.abs(1 - d * L1) < 0.1 || !isClean(L2, 0.25)) return null;
  return {q: '어떤 면에서 버전스가 ' + fD(L1) + '인 광선속이 공기 중으로 ' + p[1] + ' cm 진행했다. 그 위치에서의 버전스는?', e: '광선속의 꼭짓점까지 거리 1/L₁ = ' + fN(100 / L1, 1) + ' cm → ' + p[1] + ' cm 진행 후 ' + fN(100 / L1 - p[1], 1) + ' cm → L₂ = 100 ÷ ' + fN(100 / L1 - p[1], 1) + ' = ' + fD(L2) + '. (식: L₂ = L₁/(1 − dL₁))',
    num: {ans: {v: L2, w: 'L₂ = ' + fN(L1, 2) + ' ÷ (1 − ' + d + ' × ' + fN(L1, 2) + ') = ' + fD(L2) + '.'}, mist: [{v: L1, w: '버전스는 진행하면서 변해요.'}, {v: L1 / (1 + d * L1), w: '분모 부호를 반대로 썼어요(1 + dL₁).'}, {v: L1 * (1 - d * L1), w: '나누지 않고 곱했어요.'}, {v: -L2, w: '수렴·발산 부호가 바뀌지 않아요(꼭짓점을 지나지 않는 한).'}], fmt: fD, step: 0.25}, chk: {k: 'trans', L1: L1, d: d, v: L2}};
});
def('mirror', [1, 2], function(r, lv){
  if (lv === 1){
    var cc = r() < 0.5, R = pick(r, [10, 20, 25, 40, 50, 80, 100]), F = (cc ? 200 : -200) / R;
    return {q: '곡률반경이 ' + R + ' cm인 ' + (cc ? '오목' : '볼록') + '거울(공기 중)의 굴절력은?', e: '거울: f = r/2, F = 2/r(m). ' + (cc ? '오목 +' : '볼록 −') + ' → ' + fD(F) + '.',
      num: {ans: {v: F, w: 'F = 2 ÷ ' + R / 100 + ' m = ' + fD(F) + '.'}, mist: [{v: F / 2, w: 'f = r/2를 빼먹었어요(1/r).'}, {v: -F, w: '오목 +, 볼록 −.'}, {v: F * 2, w: 'f = r/2를 거꾸로 적용했어요(4/r).'}, {v: F / 20, w: 'cm → m 환산 실수.'}], fmt: fD, step: 0.5}, chk: {k: 'mpow', R: cc ? R : -R, v: F}};
  }
  var cc2 = r() < 0.65, R2 = pick(r, [20, 30, 40, 50, 60, 80, 100]), x = pick(r, [10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150]);
  var F2 = (cc2 ? 200 : -200) / R2, L = -100 / x, Lp = L + F2;
  if (Math.abs(Lp) < 0.5) return null; var v = 100 / Lp; if (!isClean(v, 0.5)) return null;
  var real = Lp > 0, dist = Math.abs(v), dirs = ['거울 앞', '거울 뒤'];
  return {q: '곡률반경 ' + R2 + ' cm인 ' + (cc2 ? '오목' : '볼록') + '거울 앞 ' + x + ' cm에 물체가 있다. 상의 위치는?', e: 'F = ' + fD(F2) + ', L = −100/' + x + ' = ' + fD(L) + ' → L′ = L + F = ' + fD(Lp) + ' → 상 거리 ' + fL(dist) + ' cm. 반사 후 L′ > 0 이면 거울 앞 실상, L′ < 0 이면 거울 뒤 허상. (같은 식: 1/u + 1/v = 1/f, f = r/2)',
    combo: {ans: {v: dist, dir: real ? dirs[0] : dirs[1], w: 'L′ = ' + fD(Lp) + ' → ' + (real ? '거울 앞 실상' : '거울 뒤 허상') + ' ' + fL(dist) + ' cm.', dw: '반사 후 L′의 부호로 앞(실상)/뒤(허상)를 정해요.'},
      mist: [{v: Math.abs(100 / (L + F2 / 2)), w: 'f = r/2를 빼먹고 r을 초점거리로 썼어요.'}, {v: Math.abs(100 / (-L + F2)), w: '물체 버전스 부호를 +로 썼어요.'}, {v: R2, w: '곡률중심 위치와 혼동했어요.'}, {v: R2 / 2, w: '초점 위치와 혼동했어요.'}],
      dirs: dirs, fmt: function(v, d){ return d + ' ' + fL(v) + ' cm'; }, step: 5}, chk: {k: 'mirror', R: cc2 ? R2 : -R2, x: x, v: dist, dir: real ? 'front' : 'back'}};
});
def('plane', [1], function(r){
  var t = r();
  if (t < 0.34){
    var a = pick(r, [5, 10, 12, 15, 20, 25, 30, 35]);
    return {q: '입사광은 그대로 두고 평면거울만 ' + a + '° 회전시키면 반사광은 몇 도 회전하는가?', e: '법선이 ' + a + '° 돌면 입사각·반사각이 각각 ' + a + '° 변해 반사광은 2배인 ' + 2 * a + '° 회전.',
      num: {ans: {v: 2 * a, w: '반사광 회전 = 2 × ' + a + '° = ' + 2 * a + '°.', pos: 1}, mist: [{v: a, w: '거울 회전각 = 반사광 회전각이 아니에요(2배).'}, {v: a / 2, w: '반으로 줄지 않아요.'}, {v: 90 - a, w: '여각과 혼동했어요.'}, {v: 4 * a, w: '4배가 아니라 2배예요.'}], fmt: function(v){ return fL(v) + '°'; }, step: 5}, chk: {k: 'rot', a: a, v: 2 * a}};
  }
  if (t < 0.67){
    var th = pick(r, [15, 18, 20, 30, 36, 45, 60, 90]), n = 360 / th - 1;
    return {q: '두 평면거울을 ' + th + '°로 맞대고 그 사이에 물체를 두었다. 보이는 상의 개수는?', e: '360/θ = ' + 360 / th + '(짝수) → 상의 개수 = 360/θ − 1 = ' + n + '개.',
      num: {ans: {v: n, w: '360 ÷ ' + th + ' − 1 = ' + n + '개.', pos: 1}, mist: [{v: n + 1, w: '1을 빼지 않았어요(물체 자신 제외).'}, {v: n - 1, w: '2를 뺐어요.'}, {v: 180 / th, w: '180으로 나눴어요.'}, {v: 2 * (n + 1), w: '2배 할 이유가 없어요.'}], fmt: function(v){ return fL(v) + '개'; }, step: 1}, chk: {k: 'nimg', th: th, v: n}};
  }
  var H = pick(r, [150, 160, 164, 170, 176, 180, 184]), eye = H - pick(r, [8, 10, 12]);
  return {q: '키 ' + H + ' cm(눈높이 ' + eye + ' cm)인 사람이 평면거울로 전신을 보려면 거울의 최소 길이는?', e: '정수리~발끝 빛이 눈으로 오는 반사점은 각각 중간 높이 → 거울 길이 = 키/2 = ' + fL(H / 2) + ' cm (거리와 무관).',
    num: {ans: {v: H / 2, w: '최소 길이 = ' + H + ' ÷ 2 = ' + fL(H / 2) + ' cm.', pos: 1}, mist: [{v: H, w: '키 전체가 필요하지 않아요.'}, {v: eye / 2, w: '눈높이의 절반은 거울 아래끝 높이예요.'}, {v: H / 4, w: '4로 나눌 이유가 없어요.'}, {v: (H + eye) / 2, w: '거울 윗끝 높이와 혼동했어요.'}], fmt: function(v){ return fL(v) + ' cm'; }, step: 2}, chk: {k: 'mlen', H: H, v: H / 2}};
});
var SQ = {'1': 1, '√2': Math.SQRT2, '√3': Math.sqrt(3), '2': 2};
var SIN = {30: 0.5, 45: Math.SQRT2 / 2, 60: Math.sqrt(3) / 2, 90: 1};
var SINT = '(단, sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, sin 90° = 1)';
function fracOpts(r, ans, all, why, val){
  var o = [{t: ans, c: 1, w: why[ans] || '', v: val[ans]}], rest = all.filter(function(x){ return x !== ans; });
  while (o.length < 5 && rest.length){ var k = rest.splice(Math.floor(r() * rest.length), 1)[0]; o.push({t: k, w: why[k], v: val[k]}); }
  return o.sort(function(a, b){ return a.v - b.v; });
}
def('snell', [1, 2], function(r, lv){
  if (lv === 1){
    var n = pick(r, [1.2, 1.25, 1.5, 1.6, 2, 2.4, 2.5]);
    if (r() < 0.5){
      var v = 3 / n;
      return {q: '진공에서 3.0×10⁸ m/s인 빛이 굴절률 ' + n + '인 매질에서 진행할 때 속도는?', e: 'n = c/v → v = c/n = 3.0×10⁸ ÷ ' + n + ' = ' + rd(v, 2) + '×10⁸ m/s.',
        num: {ans: {v: v, w: 'v = 3.0 ÷ ' + n + ' = ' + rd(v, 2) + ' (×10⁸ m/s).', pos: 1}, mist: [{v: 3 * n, w: '곱했어요. 매질 속에서는 느려져요.'}, {v: 3, w: '매질 속 속도는 c보다 작아요.'}, {v: 3 / (n * n), w: 'n²으로 나눴어요.'}, {v: 3 - n, w: '빼는 식이 아니에요.'}], fmt: function(x){ return rd(x, 2) + '×10⁸ m/s'; }, step: 0.25}, chk: {k: 'speed', n: n, v: v}};
    }
    var lam = pick(r, [480, 500, 540, 600, 640, 720]), l2 = lam / n; if (!isClean(l2, 1)) return null;
    return {q: '공기 중 파장 ' + lam + ' nm인 빛이 굴절률 ' + n + '인 매질로 들어갔을 때 매질 속 파장은?', e: '진동수는 그대로, 속도·파장이 1/n → λ′ = ' + lam + ' ÷ ' + n + ' = ' + l2 + ' nm.',
      num: {ans: {v: l2, w: 'λ′ = λ/n = ' + l2 + ' nm.', pos: 1}, mist: [{v: lam * n, w: '곱했어요. 파장은 짧아져요.'}, {v: lam, w: '파장은 변해요(진동수가 불변).'}, {v: lam / (n * n), w: 'n²으로 나눴어요.'}, {v: lam - 100 * n, w: '빼는 식이 아니에요.'}], fmt: function(x){ return fL(x) + ' nm'; }, step: 20}, chk: {k: 'wave', n: n, lam: lam, v: l2}};
  }
  var c = pick(r, [['√3', 60, 30], ['√2', 45, 30]]);
  if (r() < 0.5){
    return {q: '공기에서 굴절률 ' + c[0] + '인 매질로 빛이 입사각 ' + c[1] + '°로 들어갈 때 굴절각은? ' + SINT, e: 'sin θ₂ = sin ' + c[1] + '° ÷ ' + c[0] + ' = ' + rd(SIN[c[1]] / SQ[c[0]], 3) + ' → θ₂ = ' + c[2] + '°. 밀한 매질로 들어가 법선 쪽으로 꺾여요.',
      opts: fracOpts(r, c[2] + '°', ['15°', '30°', '45°', '60°', '75°', '90°'], (function(){ var w = {}; w[c[2] + '°'] = 'n₁ sin θ₁ = n₂ sin θ₂ → sin θ₂ = ' + rd(SIN[c[1]] / SQ[c[0]], 3) + ' → ' + c[2] + '°.'; ['15°', '30°', '45°', '60°', '75°', '90°'].forEach(function(k){ if (!w[k]) w[k] = (parseInt(k, 10) === c[1] ? '굴절하지 않은 것으로 봤어요.' : parseInt(k, 10) === 90 - c[2] ? '면과 이루는 각을 답했어요(각은 법선 기준).' : parseInt(k, 10) > c[1] ? '소→밀이면 법선 쪽(작은 각)으로 꺾여요.' : 'sin 값을 잘못 대응시켰어요.'); }); return w; })(), {'15°': 15, '30°': 30, '45°': 45, '60°': 60, '75°': 75, '90°': 90}), chk: {k: 'snell', n: SQ[c[0]], a1: c[1], v: c[2]}};
  }
  var mm = {'1': '굴절하지 않으면 n = 1이에요.', '1/√2': '식을 거꾸로(sin θ₂/sin θ₁) 썼어요.', '√3/2': 'sin 값을 그대로 답했어요.', '2/√3': '식을 거꾸로 썼어요.', '√2': 'sin 값을 잘못 넣었어요.', '√3': 'sin 값을 잘못 넣었어요.', '2': '각도를 그대로 나눴어요.'};
  mm[c[0]] = 'n = sin θ₁/sin θ₂ = ' + rd(SIN[c[1]], 3) + ' ÷ ' + rd(SIN[c[2]], 3) + ' = ' + c[0] + '.';
  return {q: '공기에서 어떤 매질로 빛이 입사각 ' + c[1] + '°로 들어갔더니 굴절각이 ' + c[2] + '°였다. 이 매질의 굴절률은? ' + SINT, e: 'n = sin ' + c[1] + '° ÷ sin ' + c[2] + '° = ' + c[0] + '.',
    opts: fracOpts(r, c[0], ['1/√2', '√3/2', '1', '2/√3', '√2', '√3', '2'], mm, {'1': 1, '√2': 1.414, '√3': 1.732, '2': 2, '1/√2': 0.707, '√3/2': 0.866, '2/√3': 1.155}), chk: {k: 'nfrom', a1: c[1], a2: c[2], v: SQ[c[0]]}};
});
def('crit', [1, 2], function(r, lv){
  var L = lv === 1 ? [['2', '1', 30], ['√2', '1', 45], ['2/√3', '1', 60]] : [['2', '√2', 45], ['2', '√3', 60], ['2√2', '2', 45], ['√3', '√3/2', 30], ['2√3', '3', 60]];
  var VAL = {'1': 1, '√2': Math.SQRT2, '√3': Math.sqrt(3), '2': 2, '2/√3': 2 / Math.sqrt(3), '√3/2': Math.sqrt(3) / 2, '2√2': 2 * Math.SQRT2, '2√3': 2 * Math.sqrt(3), '3': 3};
  var c = pick(r, L), n1 = VAL[c[0]], n2 = VAL[c[1]], th = c[2];
  var q = c[1] === '1' ? '굴절률 ' + c[0] + '인 매질에서 공기로 빛이 나갈 때 임계각은? ' + SINT : '굴절률 ' + c[0] + '인 매질에서 굴절률 ' + c[1] + '인 매질로 빛이 나갈 때 임계각은? ' + SINT;
  var w = {}; w[th + '°'] = 'sin θc = n₂/n₁ = ' + c[1] + '/' + c[0] + ' = ' + rd(n2 / n1, 3) + ' → ' + th + '°.';
  ['0°', '30°', '45°', '60°', '90°'].forEach(function(k){ if (!w[k]) w[k] = k === '90°' ? '90°는 임계 상황의 굴절각이에요.' : k === '0°' ? '0°는 수직 입사예요.' : parseInt(k, 10) === 90 - th ? '여각을 답했어요.' : 'sin 값을 잘못 대응시켰어요.'; });
  return {q: q, e: 'sin θc = n₂/n₁ = ' + c[1] + '/' + c[0] + ' = ' + rd(n2 / n1, 3) + ' → θc = ' + th + '°. 이보다 큰 입사각이면 전반사.',
    opts: fracOpts(r, th + '°', ['0°', '30°', '45°', '60°', '90°'], w, {'0°': 0, '30°': 30, '45°': 45, '60°': 60, '90°': 90}), chk: {k: 'crit', n1: n1, n2: n2, v: th}};
});
def('depth', [1, 2, 3], function(r, lv){
  if (lv === 1){
    var m = pick(r, [['물(n = 4/3)', 4 / 3], ['유리(n = 1.5)', 1.5]]), d = m[1] === 1.5 ? pick(r, [3, 6, 9, 12, 15, 30, 45]) : pick(r, [4, 8, 12, 20, 40, 60, 80, 120]);
    var ap = d / m[1];
    return {q: m[0] + ' 속 깊이 ' + d + ' cm에 있는 물체를 바로 위에서 보았을 때 겉보기 깊이는?', e: '겉보기 깊이 = 실제 깊이 ÷ n = ' + d + ' ÷ ' + (m[1] === 1.5 ? '1.5' : '4/3') + ' = ' + fL(ap) + ' cm.',
      num: {ans: {v: ap, w: d + ' ÷ n = ' + fL(ap) + ' cm (떠 보여요).', pos: 1}, mist: [{v: d * m[1], w: '곱했어요. 더 깊어 보이지 않아요.'}, {v: d, w: '굴절 때문에 얕아 보여요.'}, {v: d - ap, w: '떠 보이는 양(이동량)을 답했어요.'}, {v: d / 2, w: 'n을 2로 착각했어요.'}], fmt: function(v){ return fL(v) + ' cm'; }, step: d >= 20 ? 5 : 1}, chk: {k: 'depth', d: d, n: m[1], v: ap}};
  }
  if (lv === 2){
    var n = pick(r, [1.5, 1.6]), t = n === 1.5 ? pick(r, [3, 6, 9, 12, 15]) : pick(r, [4, 8, 12, 16]), s = t * (1 - 1 / n);
    return {q: '두께 ' + t + ' cm, 굴절률 ' + n + '인 평행 유리판을 글자 위에 올려놓고 수직으로 보았다. 글자가 떠 보이는 양은?', e: '이동량 = t(1 − 1/n) = ' + t + ' × (1 − 1/' + n + ') = ' + fL(s) + ' cm.',
      num: {ans: {v: s, w: t + ' × (1 − 1/' + n + ') = ' + fL(s) + ' cm.', pos: 1}, mist: [{v: t / n, w: '겉보기 두께(t/n)를 답했어요.'}, {v: t, w: '두께 전체가 뜨지 않아요.'}, {v: t * (n - 1), w: 't(n − 1)로 계산했어요.'}, {v: t / 2, w: '근거 없는 반값.'}], fmt: function(v){ return fL(v) + ' cm'; }, step: 1}, chk: {k: 'plate', t: t, n: n, v: s}};
  }
  var R = pick(r, [5, 10, 15, 20]), x = pick(r, [20, 30, 40, 60, 80, 100]);
  var F = 0.5 * 100 / R, L = -100 / x, Lp = L + F; if (Lp <= 0.3) return null;
  var v = 150 / Lp; if (!isClean(v, 0.5) || v > 300) return null;
  return {q: '공기 중에서 굴절률 1.5, 곡률반경 +' + R + ' cm인 볼록 끝면을 가진 긴 유리막대 앞 ' + x + ' cm에 물체가 있다. 유리 속 상의 위치는?', e: 'F = (n₂ − n₁)/r = 0.5/' + R / 100 + ' = ' + fD(F) + ', L = ' + fD(L) + ' → L′ = ' + fD(Lp) + ' → v = n₂/L′ = 1.5 ÷ ' + fN(Lp, 2) + ' m = ' + fL(v) + ' cm (면 뒤, 실상).',
    num: {ans: {v: v, w: 'L′ = ' + fD(Lp) + ', v = n₂/L′ = ' + fL(v) + ' cm.', pos: 1}, mist: [{v: 100 / Lp, w: '유리 속에서는 v = n₂/L′ 인데 n₂를 빼먹었어요.'}, {v: 150 / (F - L), w: '물체 버전스 부호를 +로 썼어요.'}, {v: 150 / F, w: '물체가 무한원일 때(초점) 값이에요.'}, {v: x, w: '물체 거리를 그대로 썼어요.'}], fmt: function(v){ return '면 뒤 ' + fL(v) + ' cm'; }, step: 10}, chk: {k: 'surf', n: 1.5, R: R, x: x, v: v}};
});
def('prism', [1, 2], function(r, lv){
  if (lv === 1 && r() < 0.5){
    var n = pick(r, [1.5, 1.6, 1.7, 1.8]), A = pick(r, [2, 4, 5, 6, 8, 10]), dlt = (n - 1) * A;
    return {q: '굴절률 ' + n + ', 꼭지각 ' + A + '°인 얇은 프리즘의 편위각은?', e: '얇은 프리즘: δ = (n − 1)A = ' + rd(n - 1, 1) + ' × ' + A + '° = ' + rd(dlt, 1) + '°.',
      num: {ans: {v: dlt, w: 'δ = (' + n + ' − 1) × ' + A + ' = ' + rd(dlt, 1) + '°.', pos: 1}, mist: [{v: n * A, w: '(n − 1)이 아니라 n을 곱했어요.'}, {v: A / n, w: '나눴어요.'}, {v: A, w: '꼭지각과 편위각은 달라요.'}, {v: (n + 1) * A, w: '(n + 1)이 아니에요.'}], fmt: function(v){ return rd(v, 1) + '°'; }, step: 0.4}, chk: {k: 'thinp', n: n, A: A, v: dlt}};
  }
  var dist = lv === 1 ? 100 : pick(r, [50, 200, 250, 400]), P = pick(r, [1, 2, 3, 4, 5, 6, 8, 10]), y = P * dist / 100;
  return {q: '프리즘에서 ' + (dist >= 100 ? dist / 100 + ' m' : dist + ' cm') + ' 떨어진 스크린에서 광선이 ' + fL(y) + ' cm 편위되었다. 이 프리즘의 굴절력은?', e: '1Δ = 1 m에서 1 cm 편위. P = 편위(cm) ÷ 거리(m) = ' + fL(y) + ' ÷ ' + dist / 100 + ' = ' + P + 'Δ.',
    num: {ans: {v: P, w: 'P = ' + fL(y) + ' cm ÷ ' + dist / 100 + ' m = ' + P + 'Δ.', pos: 1}, mist: [{v: y * dist / 100, w: '나누지 않고 곱했어요.'}, {v: y, w: '거리 환산을 빼먹었어요.'}, {v: y / dist, w: '거리를 cm 그대로 썼어요.'}, {v: P * 0.57, w: '도(°)로 바꾼 값(1Δ ≈ 0.57°)이에요.'}], fmt: function(v){ return fL(v) + 'Δ'; }, step: 1}, chk: {k: 'pdiop', y: y, dist: dist, v: P}};
});
def('abbe', [1, 2], function(r, lv){
  if (lv === 1){
    if (r() < 0.5){
      var F = pick(r, [3, 4, 5, 6, 8, 10, 12]), V = pick(r, [30, 32, 36, 40, 42, 50, 58, 60]), lca = F / V;
      return {q: fD(F) + ' 렌즈 재료의 아베수가 ' + V + '일 때 종색수차는?', e: '종색수차 = F/V = ' + F + ' ÷ ' + V + ' = ' + fN(lca, 2) + ' D.',
        num: {ans: {v: lca, w: 'F/V = ' + fN(lca, 2) + ' D.', pos: 1}, mist: [{v: F * V / 100, w: '곱했어요.'}, {v: V / F / 100, w: '거꾸로 나눴어요.'}, {v: F / V / 2, w: '근거 없는 반값.'}, {v: (F + 1) / V, w: '굴절력 대입 실수.'}], fmt: function(v){ return fN(v, 2) + ' D'; }, step: 0.02}, chk: {k: 'lca', F: F, V: V, v: lca}};
    }
    var P = pick(r, [4, 5, 6, 8, 10, 12]), V2 = pick(r, [30, 32, 40, 48, 50, 60]), t = P / V2;
    return {q: '안경렌즈 주변부에서 ' + P + 'Δ의 프리즘 효과가 생긴다. 재료의 아베수가 ' + V2 + '일 때 횡색수차는?', e: '횡색수차 = P/V = ' + P + ' ÷ ' + V2 + ' = ' + fN(t, 2) + 'Δ.',
      num: {ans: {v: t, w: 'P/V = ' + fN(t, 2) + 'Δ.', pos: 1}, mist: [{v: P * V2 / 100, w: '곱했어요.'}, {v: V2 / P / 100, w: '거꾸로.'}, {v: t * 2, w: '2배 할 이유가 없어요.'}, {v: t / 2, w: '반으로 나눌 이유가 없어요.'}], fmt: function(v){ return fN(v, 2) + 'Δ'; }, step: 0.02}, chk: {k: 'tca', P: P, V: V2, v: t}};
  }
  var c = pick(r, [[1.5, 0.01], [1.6, 0.015], [1.5, 0.0125], [1.6, 0.02], [1.52, 0.0088], [1.6, 0.0125], [1.7, 0.02]]);
  var nd = c[0], dn = c[1], nF = rd(nd + dn * 0.7, 4), nC = rd(nF - dn, 4), Vv = (nd - 1) / (nF - nC);
  return {q: '어떤 렌즈 재료의 굴절률이 nd = ' + nd.toFixed(2) + ', nF = ' + nF.toFixed(4) + ', nC = ' + nC.toFixed(4) + '이다. 아베수는 약?', e: 'V = (nd − 1)/(nF − nC) = ' + rd(nd - 1, 2) + ' ÷ ' + rd(nF - nC, 4) + ' ≈ ' + rd(Vv, 0) + '.',
    num: {ans: {v: Vv, w: 'V = ' + rd(nd - 1, 2) + ' ÷ ' + rd(nF - nC, 4) + ' ≈ ' + rd(Vv, 0) + '.', pos: 1}, mist: [{v: nd / (nF - nC), w: '(nd − 1)이 아니라 nd를 썼어요.'}, {v: Vv / 2, w: '근거 없는 반값.'}, {v: (nd + 1) / (nF - nC), w: '(nd + 1)이 아니에요.'}, {v: (nF - 1) / (nF - nC) + 10, w: 'nd 대신 nF를 쓰고 계산도 틀렸어요.'}], fmt: function(v){ return '약 ' + rd(v, 0); }, step: 5}, chk: {k: 'abbe', nd: nd, nF: nF, nC: nC, v: Vv}};
});
def('lens', [1, 2], function(r, lv){
  if (lv === 1 && r() < 0.6){
    var F = pick(r, [2, 2.5, 3, 4, 5, 8, 10, -2, -2.5, -4, -5, -10]), x = pick(r, [10, 12.5, 20, 25, 40, 50, 100]);
    var L = -100 / x, Lp = L + F; if (Math.abs(Lp) < 0.5) return null; var v = 100 / Lp; if (!isClean(v, 0.5) || Math.abs(v) > 200) return null;
    var real = Lp > 0, dirs = ['렌즈 앞', '렌즈 뒤'];
    return {q: '공기 중 ' + fD(F) + ' 얇은 렌즈 앞 ' + x + ' cm에 물체가 있다. 상의 위치는?', e: 'L = −100/' + x + ' = ' + fD(L) + ', L′ = L + F = ' + fD(Lp) + ' → v = 100/L′ = ' + fN(v, 1) + ' cm. v > 0: 렌즈 뒤 실상, v < 0: 렌즈 앞 허상. (실물체 + 규약 1/u + 1/v = 1/f 로 풀어도 같아요)',
      combo: {ans: {v: Math.abs(v), dir: real ? dirs[1] : dirs[0], w: 'L′ = ' + fD(Lp) + ' → ' + (real ? '렌즈 뒤 실상' : '렌즈 앞 허상') + ' ' + fL(Math.abs(v)) + ' cm.', dw: 'L′ 부호: + 이면 렌즈 뒤(실상), − 이면 렌즈 앞(허상).'},
        mist: [{v: Math.abs(100 / (-L + F)), w: '물체 버전스 부호를 +로 썼어요.'}, {v: Math.abs(100 / F), w: '상이 초점에 생긴다고 봤어요(물체가 무한원일 때만).'}, {v: x, w: '물체 거리를 그대로 썼어요.'}, {v: Math.abs(100 / (L - F)), w: 'F의 부호를 반대로 넣었어요.'}],
        dirs: dirs, fmt: function(v, d){ return d + ' ' + fL(v) + ' cm'; }, step: 5}, chk: {k: 'lens', F: F, x: x, v: Math.abs(v), dir: real ? 'back' : 'front'}};
  }
  if (lv === 1){
    var x2 = pick(r, [10, 20, 25, 50, 100]), v2 = pick(r, [10, 20, 25, 50, 100]), F2 = 100 / v2 + 100 / x2;
    return {q: '공기 중에서 렌즈 앞 ' + x2 + ' cm에 있는 물체의 상이 렌즈 뒤 ' + v2 + ' cm에 맺혔다. 렌즈의 굴절력은?', e: 'L = −100/' + x2 + ' = ' + fD(-100 / x2) + ', L′ = +100/' + v2 + ' = ' + fD(100 / v2) + ' → F = L′ − L = ' + fD(F2) + '.',
      num: {ans: {v: F2, w: 'F = L′ − L = ' + fD(F2) + '.'}, mist: [{v: 100 / v2 - 100 / x2, w: '물체 버전스 부호를 +로 썼어요.'}, {v: -F2, w: '실상을 만드는 렌즈는 +예요.'}, {v: 100 / (x2 + v2), w: '거리를 더한 뒤 역수를 했어요.'}, {v: F2 / 2, w: '근거 없는 반값.'}], fmt: fD, step: 1}, chk: {k: 'lensF', x: x2, v2: v2, v: F2}};
  }
  var m = pick(r, [2, 3, 4, 0.5]), x3 = pick(r, [10, 15, 20, 30, 40, 60]), v3 = m * x3;
  if (!isClean(v3, 1)) return null; var F3 = 100 / x3 + 100 / v3, mt = m === 0.5 ? '1/2배인' : m + '배인';
  if (r() < 0.5){
    return {q: '공기 중 볼록렌즈 앞 ' + x3 + ' cm에 물체가 있다. 상이 물체의 ' + mt + ' 도립 실상일 때 상의 위치는?', e: '배율 크기 |m| = v/u → v = ' + m + ' × ' + x3 + ' = ' + fL(v3) + ' cm, 렌즈 뒤.',
      num: {ans: {v: v3, w: 'v = |m| × u = ' + fL(v3) + ' cm (렌즈 뒤).', pos: 1}, mist: [{v: x3 / m, w: '배율을 거꾸로 적용했어요.'}, {v: x3 * (m + 1), w: '(m + 1)배는 근거 없는 식.'}, {v: x3, w: '같은 크기일 때(2F)만 같아요.'}, {v: 100 / F3, w: '초점거리를 답했어요.'}], fmt: function(v){ return '렌즈 뒤 ' + fL(v) + ' cm'; }, step: 5}, chk: {k: 'magpos', m: m, x: x3, v: v3}};
  }
  return {q: '공기 중 볼록렌즈 앞 ' + x3 + ' cm에 있는 물체의 상이 ' + mt + ' 도립 실상으로 맺혔다. 렌즈의 굴절력은?', e: 'v = ' + m + ' × ' + x3 + ' = ' + fL(v3) + ' cm → F = 1/u + 1/v(실물체 + 규약) = 100/' + x3 + ' + 100/' + fL(v3) + ' = ' + fD(F3) + '.',
    num: {ans: {v: F3, w: 'v = ' + fL(v3) + ' cm → F = ' + fD(F3) + '.'}, mist: [{v: Math.abs(100 / v3 - 100 / x3), w: '물체 버전스 부호 실수.'}, {v: 100 / x3, w: '물체 거리만으로 계산했어요.'}, {v: 100 / v3, w: '상 거리만으로 계산했어요.'}, {v: 100 / (x3 + v3), w: '거리를 더한 뒤 역수를 했어요.'}], fmt: fD, step: 0.5}, chk: {k: 'magF', m: m, x: x3, v: F3}};
});
def('mag', [1, 2], function(r, lv){
  if (lv === 1){
    if (r() < 0.5){
      var F = pick(r, [8, 10, 12, 16, 20, 24, 28, 32, 40]), M = F / 4;
      return {q: fD(F) + ' 확대경의 배율(명시거리 25 cm 기준, M = F/4)은?', e: 'M = F/4 = ' + F + '/4 = ' + fL(M) + '배.',
        num: {ans: {v: M, w: 'M = ' + F + ' ÷ 4 = ' + fL(M) + '배.', pos: 1}, mist: [{v: F / 4 + 1, w: '명시거리에 상을 둘 때(M = F/4 + 1) 식과 혼동.'}, {v: F, w: '굴절력 자체예요.'}, {v: F / 2, w: '2로 나눴어요.'}, {v: F / 8, w: '8로 나눴어요.'}], fmt: function(v){ return fL(v) + '배'; }, step: 0.5}, chk: {k: 'loupe', F: F, v: M}};
    }
    var M2 = pick(r, [2, 2.5, 3, 4, 5, 6, 8, 10]), F2 = 4 * M2;
    return {q: '배율 ' + fL(M2) + '배인 확대경(M = F/4)의 굴절력은?', e: 'F = 4M = ' + fD(F2) + '.',
      num: {ans: {v: F2, w: 'F = 4 × ' + fL(M2) + ' = ' + fD(F2) + '.'}, mist: [{v: M2 / 4, w: '거꾸로 나눴어요.'}, {v: M2, w: '배율 숫자를 그대로 썼어요.'}, {v: 4 * (M2 - 1), w: 'M = F/4 + 1 식을 썼어요.'}, {v: 2 * M2, w: '2를 곱했어요.'}], fmt: fD, step: 1}, chk: {k: 'loupeF', M: M2, v: F2}};
  }
  var F3 = pick(r, [2, 4, 5, 10, -5, -10, -4]), x = pick(r, [10, 15, 20, 25, 50, 100]), h = pick(r, [2, 3, 4, 6, 8]);
  var L = -100 / x, Lp = L + F3; if (Math.abs(Lp) < 0.5) return null; var m = L / Lp, hh = Math.abs(m * h); if (!isClean(hh, 0.5)) return null;
  var d = m < 0 ? '도립' : '정립';
  return {q: '공기 중 ' + fD(F3) + ' 렌즈 앞 ' + x + ' cm에 높이 ' + h + ' cm인 물체가 있다. 상의 크기와 방향은?', e: 'L = ' + fD(L) + ', L′ = ' + fD(Lp) + ', m = L/L′ = ' + rd(m, 2) + ' → 상 높이 ' + fL(hh) + ' cm, ' + d + '.',
    combo: {ans: {v: hh, dir: d, w: 'm = L/L′ = ' + rd(m, 2) + ' → ' + fL(hh) + ' cm, ' + d + '.', dw: 'm < 0 이면 도립, m > 0 이면 정립.'}, mist: [{v: Math.abs(h / m), w: '배율을 거꾸로(L′/L) 썼어요.'}, {v: h, w: '배율 1이 아니에요.'}, {v: Math.abs(h * (-L + F3) / L), w: '물체 버전스 부호 실수.'}], dirs: ['도립', '정립'], fmt: function(v, dd){ return fL(v) + ' cm, ' + dd; }, step: 1}, chk: {k: 'imgsize', F: F3, x: x, h: h, v: hh, dir: m < 0 ? 'inv' : 'up'}};
});
def('lm', [1, 2, 3], function(r, lv){
  if (lv === 1){
    var n = pick(r, [1.5, 1.6, 1.7, 1.8]), R = pick(r, [5, 10, 12, 15, 20, 25, 30]), F = (n - 1) * 100 / R;
    if (!isClean(F, 0.25)) return null;
    if (r() < 0.5) return {q: '굴절률 ' + n + '인 유리의 볼록면(곡률반경 ' + R + ' cm)이 공기와 접할 때 이 면의 굴절력은?', e: 'F = (n − 1)/r = ' + rd(n - 1, 1) + ' ÷ ' + R / 100 + ' m = ' + fD(F) + '.',
      num: {ans: {v: F, w: 'F = (' + n + ' − 1) ÷ ' + R / 100 + ' = ' + fD(F) + '.'}, mist: [{v: n * 100 / R, w: '(n − 1)이 아니라 n을 썼어요.'}, {v: (n - 1) * R / 100, w: '곱했어요.'}, {v: 100 / R, w: '(n − 1)을 빼먹었어요.'}, {v: -F, w: '볼록면(공기→유리)은 +예요.'}], fmt: fD, step: 1}, chk: {k: 'surfF', n: n, R: R, v: F}};
    return {q: '굴절률 ' + n + '인 유리막대 한쪽 끝을 공기 중에서 굴절력 ' + fD(F) + '인 볼록면으로 만들려면 곡률반경은?', e: 'r = (n − 1)/F = ' + rd(n - 1, 1) + ' ÷ ' + fN(F, 2) + ' = ' + R / 100 + ' m = ' + R + ' cm.',
      num: {ans: {v: R, w: 'r = (n − 1)/F = ' + R + ' cm.', pos: 1}, mist: [{v: n * 100 / F, w: '(n − 1)이 아니라 n을 썼어요.'}, {v: 100 / F, w: '(n − 1)을 빼먹었어요.'}, {v: 2 * R, w: '2배 할 이유가 없어요.'}, {v: R / 2, w: '반으로 나눌 이유가 없어요.'}], fmt: function(v){ return fL(v) + ' cm'; }, step: 5}, chk: {k: 'surfR', n: n, F: F, v: R}};
  }
  if (lv === 2){
    var n2 = pick(r, [1.5, 1.6]), r1 = pick(r, [10, 20, 25, 40, 50, -20, -25]), r2 = pick(r, [-10, -20, -25, -50, 20, 25, 50, 100]);
    if (r1 === r2) return null; var F2 = (n2 - 1) * (100 / r1 - 100 / r2); if (!isClean(F2, 0.25) || Math.abs(F2) < 0.5) return null;
    var sr = function(x){ return (x > 0 ? '+' : MI) + Math.abs(x); };
    return {q: '굴절률 ' + n2 + ', 앞면 곡률반경 ' + sr(r1) + ' cm, 뒷면 곡률반경 ' + sr(r2) + ' cm인 얇은 렌즈(공기 중)의 굴절력은?', e: 'F = (n − 1)(1/r₁ − 1/r₂) = ' + rd(n2 - 1, 1) + ' × (' + fN(100 / r1, 2) + ' − (' + fN(100 / r2, 2) + ')) = ' + fD(F2) + '. (곡률중심이 빛 진행 방향 쪽이면 r > 0)',
      num: {ans: {v: F2, w: 'F = ' + fD(F2) + '.'}, mist: [{v: (n2 - 1) * (100 / r1 + 100 / r2), w: '1/r₂ 부호를 반대로 썼어요.'}, {v: n2 * (100 / r1 - 100 / r2), w: '(n − 1) 대신 n.'}, {v: -F2, w: '부호를 반대로.'}, {v: (n2 - 1) * 100 / r1, w: '뒷면을 빼먹었어요.'}], fmt: fD, step: 0.5}, chk: {k: 'lm', n: n2, r1: r1, r2: r2, v: F2}};
  }
  var Fa = pick(r, [3, 4, 6, 9, 12, -3, -6, -9]), Fw = Fa / 3;
  return {q: '굴절률 1.5인 유리로 만든 얇은 렌즈가 공기 중에서 ' + fD(Fa) + '이다. 물(n = 4/3) 속에서의 굴절력은?', e: '면 굴절력은 (n렌즈 − n주위)에 비례 → F물 = F공기 × (1.5 − 4/3)/(1.5 − 1) = F공기 × 1/3 = ' + fD(Fw) + '.',
    num: {ans: {v: Fw, w: 'F × (1/6)/(1/2) = F/3 = ' + fD(Fw) + '.'}, mist: [{v: Fa, w: '주위 매질이 바뀌면 굴절력이 변해요.'}, {v: Fa * 3 / 4, w: '물의 굴절률로만 나눴어요.'}, {v: Fa * 4 / 3, w: '곱했어요.'}, {v: Fa / 2, w: '비를 잘못 계산했어요.'}], fmt: fD, step: 0.5}, chk: {k: 'water', F: Fa, v: Fw}};
});
def('comb', [1, 2], function(r, lv){
  if (lv === 1){
    var F1 = pick(r, [1, 1.5, 2, 2.5, 3, 4, 5, -1, -1.5, -2, -3]), F2 = pick(r, [-0.5, -1, -1.25, -2, -2.5, 0.75, 1.5, 2, 3]);
    if (near(F1 + F2, 0)) return null;
    if (r() < 0.5) return {q: fD(F1) + ' 렌즈와 ' + fD(F2) + ' 렌즈를 밀착시켰을 때 합성 굴절력은?', e: '밀착(얇은 렌즈): F = F₁ + F₂ = ' + fD(F1 + F2) + '.',
      num: {ans: {v: F1 + F2, w: 'F₁ + F₂ = ' + fD(F1 + F2) + '.'}, mist: [{v: F1 - F2, w: '빼면 안 돼요.'}, {v: F1 * F2, w: '곱하면 안 돼요.'}, {v: -(F1 + F2), w: '부호 실수.'}, {v: (F1 + F2) / 2, w: '평균이 아니에요.'}], fmt: fD, step: 0.25}, chk: {k: 'contact', F1: F1, F2: F2, v: F1 + F2}};
    var T = F1 + F2;
    return {q: '두 얇은 렌즈를 밀착해 합성굴절력이 ' + fD(T) + '인 렌즈계를 만들려고 한다. 첫 번째 렌즈가 ' + fD(F1) + '일 때 두 번째 렌즈는?', e: 'F₂ = F − F₁ = ' + fD(T) + ' − (' + fD(F1) + ') = ' + fD(F2) + '.',
      num: {ans: {v: F2, w: 'F₂ = ' + fD(F2) + '.'}, mist: [{v: T + F1, w: '더했어요.'}, {v: -F2, w: '부호 실수.'}, {v: T, w: '합성값을 그대로 썼어요.'}, {v: F1, w: '첫 렌즈 값을 그대로 썼어요.'}], fmt: fD, step: 0.25}, chk: {k: 'contact2', T: T, F1: F1, v: F2}};
  }
  var c = pick(r, [[5, 5, 10], [10, -5, 4], [4, 6, 5], [8, -8, 2.5], [2, 3, 20], [10, 10, 5], [5, -10, 5], [4, 4, 12.5], [10, -10, 5], [5, 2, 10], [-5, 10, 5], [8, 4, 12.5]]);
  var d = c[2] / 100, Fe = c[0] + c[1] - d * c[0] * c[1];
  return {q: '공기 중에서 ' + fD(c[0]) + '와 ' + fD(c[1]) + ' 얇은 렌즈가 ' + c[2] + ' cm 떨어져 있다. 합성(등가)굴절력은?', e: 'F = F₁ + F₂ − dF₁F₂ = ' + fN(c[0], 2) + ' + (' + fN(c[1], 2) + ') − ' + d + ' × ' + fN(c[0], 2) + ' × (' + fN(c[1], 2) + ') = ' + fD(Fe) + '.',
    num: {ans: {v: Fe, w: 'F = ' + fD(Fe) + '.'}, mist: [{v: c[0] + c[1], w: '거리 항(−dF₁F₂)을 빼먹었어요(밀착일 때만).'}, {v: c[0] + c[1] + d * c[0] * c[1], w: 'dF₁F₂를 더했어요.'}, {v: c[0] + c[1] - c[2] * c[0] * c[1] / 1000, w: 'd를 cm→m 환산 실수.'}, {v: c[1] + c[0] / (1 - d * c[0]), w: '후면정점굴절력을 계산했어요.'}], fmt: fD, step: 0.5}, chk: {k: 'sep', F1: c[0], F2: c[1], d: d, v: Fe}};
});
def('thick', [3], function(r){
  var c = pick(r, [[1.5, 6, 8, -2], [1.5, 9, 6, 0], [1.5, 15, 10, 5], [1.5, 7.5, 10, -4], [1.5, 6, 5, -3], [1.6, 8, 10, -2], [1.6, 12, 10, 0], [1.5, 12, 5, -2], [1.5, 3, 10, -6], [1.5, 15, 6, -1]]);
  var n = c[0], t = c[1] / 1000, F1 = c[2], F2 = c[3], tn = t / n;
  var Fv = F2 + F1 / (1 - tn * F1), Fe = F1 + F2 - tn * F1 * F2;
  if (r() < 0.6){
    return {q: '굴절률 ' + n + ', 중심두께 ' + c[1] + ' mm, 앞면 ' + fD(F1) + ', 뒷면 ' + fD(F2) + '인 렌즈의 후면정점굴절력은?', e: '앞면 굴절 후 버전스를 환산두께 t/n = ' + rd(tn * 1000, 2) + ' mm 만큼 전달: ' + fN(F1, 2) + ' ÷ (1 − ' + rd(tn, 4) + ' × ' + F1 + ') = ' + fD(F1 / (1 - tn * F1)) + ' → Fv′ = 이 값 + F₂ = ' + fD(Fv) + '.',
      num: {ans: {v: Fv, w: 'Fv′ = F₂ + F₁/(1 − (t/n)F₁) = ' + fD(Fv) + '.'}, mist: [{v: F1 + F2, w: '두께를 무시한 근사(공칭 굴절력).'}, {v: Fe, w: '등가굴절력을 계산했어요.'}, {v: F1 + F2 / (1 - tn * F2), w: '전면정점굴절력을 계산했어요.'}, {v: F2 + F1 / (1 - t * F1), w: '두께를 n으로 나누지 않았어요(환산두께 t/n).'}], fmt: fD, step: 0.25}, chk: {k: 'bvp', n: n, t: t, F1: F1, F2: F2, v: Fv}};
  }
  return {q: '굴절률 ' + n + ', 중심두께 ' + c[1] + ' mm, 앞면 ' + fD(F1) + ', 뒷면 ' + fD(F2) + '인 렌즈의 등가굴절력은?', e: 'Fe = F₁ + F₂ − (t/n)F₁F₂ = ' + fN(F1, 2) + ' + (' + fN(F2, 2) + ') − ' + rd(tn, 4) + ' × ' + F1 + ' × (' + F2 + ') = ' + fD(Fe) + '.',
    num: {ans: {v: Fe, w: 'Fe = ' + fD(Fe) + '.'}, mist: [{v: F1 + F2, w: '두께 항을 빼먹었어요.'}, {v: Fv, w: '후면정점굴절력을 계산했어요.'}, {v: F1 + F2 - t * F1 * F2, w: '두께를 n으로 나누지 않았어요.'}, {v: F1 + F2 + tn * F1 * F2, w: '두께 항 부호 실수.'}], fmt: fD, step: 0.25}, chk: {k: 'equiv', n: n, t: t, F1: F1, F2: F2, v: Fe}};
});
def('prentice', [1, 2], function(r, lv){
  if (lv === 1){
    var F = pick(r, [2, 3, 4, 5, 6, 8, 10, -2, -3, -4, -5, -6, -8, -10]), c = pick(r, [2, 3, 4, 5, 6, 10]), P = Math.abs(F) * c / 10;
    if (!isClean(P, 0.1)) return null;
    var vert = r() < 0.5, dirs, base, q, ocDir;
    var opp = {BU: 'BD', BD: 'BU', BI: 'BO', BO: 'BI'};
    if (vert){
      var up = r() < 0.5; // 보는 점이 광학중심보다 위(up) → 광학중심은 보는 점 아래
      ocDir = up ? 'BD' : 'BU'; base = F > 0 ? ocDir : opp[ocDir]; dirs = ['BU', 'BD'];
      q = fD(F) + ' 구면렌즈의 광학중심에서 ' + (up ? '위로' : '아래로') + ' ' + c + ' mm 떨어진 점을 통해 볼 때 프리즘 효과는?';
    } else {
      var nas = r() < 0.5; // 광학중심이 동공보다 코 쪽(nas)
      ocDir = nas ? 'BI' : 'BO'; base = F > 0 ? ocDir : opp[ocDir]; dirs = ['BI', 'BO'];
      q = fD(F) + ' 구면렌즈의 광학중심이 동공 중심보다 ' + (nas ? '코 쪽' : '귀 쪽') + '으로 ' + c + ' mm 떨어져 있다. 동공 위치에서의 프리즘 효과는?';
    }
    return {q: q, e: '프렌티스: P = c(cm) × F = ' + c / 10 + ' × ' + Math.abs(F) + ' = ' + fL(P) + 'Δ. 기저 방향: (+) 렌즈는 광학중심 쪽, (−) 렌즈는 광학중심 반대쪽 → ' + base + '.',
      combo: {ans: {v: P, dir: base, w: 'P = ' + c / 10 + ' cm × ' + Math.abs(F) + ' D = ' + fL(P) + 'Δ ' + base + '.', dw: '(+) 렌즈는 기저가 광학중심 쪽, (−) 렌즈는 반대쪽.'}, mist: [{v: Math.abs(F) * c, w: 'mm를 cm로 바꾸지 않았어요.'}, {v: Math.abs(F) / c * 10, w: '곱하지 않고 나눴어요.'}, {v: Math.abs(F) * c / 100, w: '단위 환산을 두 번 했어요.'}], dirs: dirs, fmt: function(v, d){ return fL(v) + 'Δ ' + d; }, step: 1}, chk: {k: 'prentice', F: F, c: c, oc: ocDir, v: P, dir: base}};
  }
  if (r() < 0.6){
    var F2 = pick(r, [-2, -3, -4, -5, -6, -8, 2, 3, 4, 5, 6]), PD = pick(r, [58, 60, 62, 64, 66, 68]), dd = pick(r, [2, 4, 6, 8, 10]) * (r() < 0.5 ? 1 : -1), OCD = PD + dd;
    var each = Math.abs(dd) / 2, Ptot = 2 * each / 10 * Math.abs(F2);
    if (!isClean(Ptot, 0.1)) return null;
    var wide = OCD > PD, base2 = (F2 > 0) === wide ? 'BO' : 'BI';
    return {q: fD(F2) + ' 안경(양안 같은 도수)을 PD ' + PD + ' mm인 사람에게 광학중심 간 거리 ' + OCD + ' mm로 조제했다. 양안 합계 수평 프리즘 효과는?', e: '한 눈 편심 = |' + OCD + ' − ' + PD + '|/2 = ' + each + ' mm → 한 눈 ' + fL(each / 10 * Math.abs(F2)) + 'Δ, 양안 합 ' + fL(Ptot) + 'Δ. 광학중심이 ' + (wide ? '동공보다 바깥' : '동공보다 안쪽') + ' → ' + (F2 > 0 ? '(+) 렌즈 기저는 광학중심 쪽' : '(−) 렌즈 기저는 광학중심 반대쪽') + ' = ' + base2 + '.',
      combo: {ans: {v: Ptot, dir: base2, w: '합계 ' + fL(Ptot) + 'Δ ' + base2 + '.', dw: '(+)는 광학중심 쪽, (−)는 반대쪽이 기저.'}, mist: [{v: Ptot / 2, w: '한 눈 값만 답했어요.'}, {v: Ptot * 2, w: '편심량을 반으로 나누지 않았어요.'}, {v: Math.abs(dd) * Math.abs(F2), w: 'mm를 cm로 바꾸지 않았어요.'}], dirs: ['BI', 'BO'], fmt: function(v, d){ return fL(v) + 'Δ ' + d; }, step: 1}, chk: {k: 'pdmis', F: F2, PD: PD, OCD: OCD, v: Ptot, dir: base2}};
  }
  var add = pick(r, [1, 1.5, 2, 2.5, 3]), y = pick(r, [5, 6, 8, 10]), J = add * y / 10;
  if (!isClean(J, 0.1)) return null;
  return {q: '가입도 ' + fD(add) + '인 둥근형 이중초점 렌즈에서 근용부 광학중심이 분절선(근용부 윗선) 아래 ' + y + ' mm에 있다. 분절선에서 생기는 상의 도약량은?', e: '상의 도약 = 가입도 × (분절선~근용부 광학중심 거리, cm) = ' + add + ' × ' + y / 10 + ' = ' + fL(J) + 'Δ. 원용 굴절력과 무관.',
    num: {ans: {v: J, w: '상의 도약 = ' + add + ' × ' + y / 10 + ' = ' + fL(J) + 'Δ.', pos: 1}, mist: [{v: add * y, w: 'mm를 cm로 바꾸지 않았어요.'}, {v: add, w: '가입도 숫자를 그대로 썼어요.'}, {v: y / 10, w: '가입도를 곱하지 않았어요.'}, {v: J / 2, w: '근거 없는 반값.'}], fmt: function(v){ return fL(v) + 'Δ'; }, step: 0.5}, chk: {k: 'jump', add: add, y: y, v: J}};
});
def('vertex', [2], function(r){
  if (r() < 0.65){
    var c = pick(r, [[-10, 12], [10, 12], [-6, 14], [5, 12], [-8, 12.5], [8, 12.5], [-5, 10], [4, 12.5], [-4, 12.5], [-12, 12], [12, 12], [-20, 10], [10, 10]]), F = c[0], d = c[1] / 1000, Fc = F / (1 - d * F);
    return {q: '정점간거리 ' + c[1] + ' mm에서 ' + fD(F) + ' 안경으로 완전교정되는 눈의 각막 정점 굴절력(콘택트렌즈 위치)은?', e: '원점 기준: 안경 초점거리 ' + fN(1000 / F, 1) + ' mm에서 정점간거리 ' + c[1] + ' mm를 빼면 각막 기준 ' + fN(1000 / F - c[1], 1) + ' mm → Fc = 1000 ÷ 그 값 = ' + fD(Fc) + '. (식: Fc = F/(1 − dF))',
      num: {ans: {v: Fc, w: 'Fc = F/(1 − dF) = ' + fD(Fc) + '.'}, mist: [{v: F, w: '정점간거리를 무시했어요.'}, {v: F / (1 + d * F), w: '분모 부호를 반대로(1 + dF) 썼어요.'}, {v: F / (1 - d * 10 * F), w: 'mm → m 환산 실수.'}, {v: 2 * F - Fc, w: '보정 방향을 반대로 했어요.'}], fmt: fD, step: 0.25}, chk: {k: 'vertex', F: F, d: d, v: Fc}};
  }
  var F2 = pick(r, [8, 10, 6, 5, -8, -10, -6]), s = pick(r, [5, 10]), F2n = F2 / (1 + s / 1000 * F2);
  return {q: fD(F2) + ' 안경을 눈에서 ' + s + ' mm 더 멀어지게 내려 썼다. 같은 교정 효과를 내려면 필요한 렌즈 굴절력은?', e: '렌즈~원점 거리(부호 포함) f = 1000/F = ' + fN(1000 / F2, 1) + ' mm. 렌즈가 눈에서 ' + s + ' mm 멀어지면 f′ = f + ' + s + ' = ' + fN(1000 / F2 + s, 1) + ' mm → F′ = 1000/f′ = ' + fD(F2n) + '. (식: F′ = F/(1 + sF))',
    num: {ans: {v: F2n, w: 'F′ = ' + fD(F2n) + '.'}, mist: [{v: F2, w: '거리가 바뀌면 효과 굴절력도 바뀌어요.'}, {v: F2 / (1 - s / 1000 * F2), w: '이동 방향을 반대로 계산했어요.'}, {v: F2 / (1 + s / 100 * F2), w: 'mm → m 환산 실수.'}, {v: 2 * F2 - F2n, w: '보정 방향을 반대로 했어요.'}], fmt: fD, step: 0.25}, chk: {k: 'move', F: F2, s: s / 1000, v: F2n}};
});
function rx(S, C, ax){ var s = Math.abs(S) < 0.005 ? '0.00' : (S > 0 ? '+' : MI) + Math.abs(S).toFixed(2); return s + ' ' + (C < 0 ? MI : '+') + Math.abs(C).toFixed(2) + ' ×' + ax; }
def('cyl', [1, 2], function(r, lv){
  var S = pick(r, [-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]), C = pick(r, [-0.5, -0.75, -1, -1.5, -2, 1, 1.5, 2]), ax = pick(r, [180, 90, 45, 135, 30, 60, 120, 150, 10, 170]);
  if (lv === 1){
    if (r() < 0.5){
      var se = S + C / 2;
      return {q: rx(S, C, ax) + ' 의 구면대응(등가)굴절력은?', e: 'SE = S + C/2 = ' + fN(S, 2) + ' + (' + fN(C, 2) + ')/2 = ' + fD(se) + '. 최소착란원의 굴절력.',
        num: {ans: {v: se, w: 'S + C/2 = ' + fD(se) + '.'}, mist: [{v: S + C, w: '원주 전체를 더했어요.'}, {v: S, w: '원주를 무시했어요.'}, {v: S - C / 2, w: '부호를 반대로 더했어요.'}, {v: (S + C) / 2, w: '구면까지 반으로 나눴어요.'}], fmt: fD, step: 0.25}, chk: {k: 'se', S: S, C: C, v: se}};
    }
    var nS = S + C, nC = -C, nax = ax > 90 ? ax - 90 : ax + 90, ans = rx(nS, nC, nax);
    var cand = [[rx(nS, nC, ax), '축을 90° 돌리지 않았어요.'], [rx(S, nC, nax), '구면에 원주를 더하지 않았어요.'], [rx(S - C, nC, nax), '구면에서 원주를 뺐어요.'], [rx(-nS, nC, nax), '구면 부호까지 바꿨어요.'], [rx(nS, C, nax), '원주 부호를 바꾸지 않았어요.']];
    var o = [{t: ans, c: 1, w: '전환: S + C = ' + fN(nS, 2) + ', 원주 부호 반대 ' + fN(nC, 2) + ', 축 ±90° → ' + nax + '.'}], seen = {}; seen[ans] = 1;
    cand.forEach(function(x){ if (o.length < 5 && !seen[x[0]]){ seen[x[0]] = 1; o.push({t: x[0], w: x[1]}); } });
    if (o.length < 5) return null;
    return {q: rx(S, C, ax) + ' 를 반대 부호의 원주 형식으로 전환하면?', e: '전환 3단계: ① 새 구면 = S + C ② 원주 부호 반대 ③ 축 ±90°.', opts: o, shuffle: 1, chk: {k: 'transp', S: S, C: C, ax: ax, ans: ans}};
  }
  if (r() < 0.5){
    var th = pick(r, [30, 45, 60]), s2 = th === 30 ? 0.25 : th === 45 ? 0.5 : 0.75, Fm = S + C * s2, ax2 = pick(r, [180, 90]);
    var mer = ax2 === 180 ? th : 90 + th;
    return {q: rx(S, C, ax2) + ' 렌즈에서 ' + mer + '° 경선의 굴절력은? (단, sin²30° = 1/4, sin²45° = 1/2, sin²60° = 3/4)', e: '축과 이루는 각 θ = ' + th + '° → F = S + C·sin²θ = ' + fN(S, 2) + ' + (' + fN(C, 2) + ') × ' + s2 + ' = ' + fD(Fm) + '.',
      num: {ans: {v: Fm, w: 'S + C sin²' + th + '° = ' + fD(Fm) + '.'}, mist: [{v: S + C * (1 - s2), w: 'cos²(축 기준 각을 잘못 잡음)을 썼어요.'}, {v: S + C, w: '축과 직각 경선 값이에요.'}, {v: S, w: '축 경선 값이에요.'}, {v: S + C * Math.sin(th * Math.PI / 180), w: 'sin을 제곱하지 않았어요.'}], fmt: fD, step: 0.25}, chk: {k: 'merid', S: S, C: C, ax: ax2, mer: mer, v: Fm}};
  }
  var Fa = pick(r, [2, 3, 4, 5, 6, 8, -2, -4]), Fb = Fa + pick(r, [1, 2, -1, -2]), seq = (Fa + Fb) / 2;
  if (near(seq, 0) || near(Fb, 0)) return null; var pos = 100 / seq; if (!isClean(pos, 0.5)) return null;
  var side = pos > 0 ? '렌즈 뒤 ' : '렌즈 앞 ';
  return {q: '두 주경선 굴절력이 ' + fD(Fa) + ', ' + fD(Fb) + '인 얇은 토릭렌즈(공기 중)에 평행광선속이 입사할 때 최소착란원의 위치는?', e: '최소착란원 ≈ 두 주경선 굴절력의 평균 = ' + fD(seq) + ' → 100/' + fN(seq, 2) + ' = ' + fN(pos, 1) + ' cm (' + side.trim() + ').',
    num: {ans: {v: Math.abs(pos), w: '평균 굴절력 ' + fD(seq) + ' → ' + fL(Math.abs(pos)) + ' cm.', pos: 1}, mist: [{v: Math.abs(100 / Fa), w: '한 초선 위치예요.'}, {v: Math.abs(100 / Fb), w: '다른 초선 위치예요.'}, {v: Math.abs((100 / Fa + 100 / Fb) / 2), w: '거리(cm)의 평균이 아니라 디옵터의 평균이에요.'}, {v: Math.abs(100 / (Fa + Fb)), w: '평균을 내지 않고 더했어요.'}], fmt: function(v){ return side + fL(v) + ' cm'; }, step: 2.5}, chk: {k: 'clc', Fa: Fa, Fb: Fb, v: Math.abs(pos)}};
});
def('sopt_acc', [1, 2], function(r, lv){
  if (lv === 1){
    var t = r();
    if (t < 0.34){
      var R = pick(r, [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 8, 10]), fp = 100 / R;
      return {q: fD(-R) + ' 근시안(교정하지 않음)의 원점은? (눈 기준)', e: '근시 원점 = 눈앞 1/|굴절이상| m = 100/' + R + ' = ' + fL(fp) + ' cm.',
        num: {ans: {v: fp, w: '100 ÷ ' + R + ' = ' + fL(fp) + ' cm.', pos: 1}, mist: [{v: R * 10, w: '역수를 하지 않았어요.'}, {v: 100 / (R + 2.5), w: '근점과 혼동했어요.'}, {v: 200 / R, w: '2배 할 이유가 없어요.'}, {v: 50 / R, w: '반으로 나눌 이유가 없어요.'}], fmt: function(v){ return '눈앞 ' + fL(v) + ' cm'; }, step: 5}, chk: {k: 'farpt', R: R, v: fp}};
    }
    if (t < 0.67){
      var age = pick(r, [20, 25, 30, 35, 40, 45, 50]), w = pick(r, ['평균', '최소', '최대']);
      var A = w === '평균' ? 18.5 - 0.3 * age : w === '최소' ? 15 - 0.25 * age : 25 - 0.4 * age;
      return {q: 'Hofstetter 공식으로 ' + age + '세의 ' + w + ' 조절력은?', e: '최소 15 − 0.25×나이, 평균 18.5 − 0.3×나이, 최대 25 − 0.4×나이 → ' + w + ' = ' + rd(A, 2).toFixed(2) + ' D.',
        num: {ans: {v: A, w: w + ' 공식 → ' + rd(A, 2).toFixed(2) + ' D.', pos: 1}, mist: [{v: 15 - 0.25 * age, w: '최소 공식이에요.', ok: function(){ return w !== '최소'; }}, {v: 18.5 - 0.3 * age, w: '평균 공식이에요.', ok: function(){ return w !== '평균'; }}, {v: 25 - 0.4 * age, w: '최대 공식이에요.', ok: function(){ return w !== '최대'; }}, {v: 18.5 - 0.25 * age, w: '공식 계수를 섞었어요.'}], fmt: function(v){ return rd(v, 2).toFixed(2) + ' D'; }, step: 0.5}, chk: {k: 'hof', age: age, w: w, v: A}};
    }
    var A2 = pick(r, [1, 2, 2.5, 3, 4, 5, 8, 10]), np = 100 / A2;
    return {q: '원용 완전교정 상태에서 조절력이 ' + A2.toFixed(2) + ' D인 눈의 근점은? (안경면 기준)', e: '완전교정 → 정시처럼 원점 무한원 → 근점 = 1/조절력 = ' + fL(np) + ' cm.',
      num: {ans: {v: np, w: '100 ÷ ' + A2 + ' = ' + fL(np) + ' cm.', pos: 1}, mist: [{v: A2 * 10, w: '역수를 하지 않았어요.'}, {v: 200 / A2, w: '2배 할 이유가 없어요.'}, {v: 50 / A2, w: '조절력의 절반만 쓰는 것은 작업거리 처방 기준이에요.'}, {v: 100 / (A2 + 1), w: '근거 없는 보정.'}], fmt: function(v){ return '앞 ' + fL(v) + ' cm'; }, step: 5}, chk: {k: 'nearpt', A: A2, v: np}};
  }
  if (r() < 0.5){
    var Am = pick(r, [1, 1.5, 2, 2.5, 3, 4]), wd = pick(r, [25, 40, 50]), dem = 100 / wd, add = dem - Am / 2;
    if (add < 0.25 || !isClean(add, 0.25)) return null;
    return {q: '최대조절력 ' + Am.toFixed(2) + ' D인 정시 노안이 작업거리 ' + wd + ' cm에서 필요한 가입도는? (단, 유용조절력은 최대조절력의 1/2)', e: '요구 조절 ' + fN(dem, 2) + ' D − 유용조절 ' + fN(Am / 2, 2) + ' D = 가입도 ' + fD(add) + '.',
      num: {ans: {v: add, w: fN(dem, 2) + ' − ' + fN(Am / 2, 2) + ' = ' + fD(add) + '.', pos: 1}, mist: [{v: dem - Am, w: '조절력 전부를 쓴다고 봤어요.'}, {v: dem, w: '조절력을 빼지 않았어요.'}, {v: dem + Am / 2, w: '더했어요.'}, {v: Am / 2, w: '유용조절력 자체예요.'}], fmt: fD, step: 0.25}, chk: {k: 'add', A: Am, wd: wd, v: add}};
  }
  var add2 = pick(r, [1, 1.5, 2, 2.5]), Am2 = pick(r, [0.5, 1, 1.5, 2]), far = 100 / add2, nr = 100 / (add2 + Am2);
  function T(a, b){ return '앞 ' + fL(a) + ' cm ~ 앞 ' + fL(b) + ' cm'; }
  var o = [{t: T(nr, far), c: 1, w: '근점 1/(가입도 + 조절력) = ' + fL(nr) + ' cm ~ 원점 1/가입도 = ' + fL(far) + ' cm.'}], cs = [[T(100 / (add2 + Am2 / 2), far), '조절력의 절반만 썼어요.'], [T(nr, 200 / add2), '원점을 1/(가입도/2)로 잘못 계산했어요.'], [T(100 / (add2 + Am2 / 2), 200 / add2), '근점·원점 모두 계산 실수.'], [T(100 / (add2 + 2 * Am2), 200 / add2), '조절력을 2배 하고 원점도 틀렸어요.'], [T(100 / Am2 > far ? 100 / (add2 + 1.5 * Am2) : 100 / Am2, 200 / add2), '근점 계산 실수.']];
  var seen = {}; seen[o[0].t] = 1; cs.forEach(function(x){ var m = x[0].match(/앞 ([\d.]+) cm ~ 앞 ([\d.]+) cm/); if (m && +m[1] >= +m[2]) return; if (o.length < 5 && !seen[x[0]]){ seen[x[0]] = 1; o.push({t: x[0], w: x[1]}); } });
  if (o.length < 5) return null;
  return {q: '원용 완전교정 상태에서 가입도 ' + fD(add2) + ' 근용부로 볼 때 명시역은? (단, 최대조절력 ' + Am2.toFixed(2) + ' D)', e: '원점 = 1/가입도 = ' + fL(far) + ' cm, 근점 = 1/(가입도 + 조절력) = ' + fL(nr) + ' cm.', opts: o, shuffle: 1, chk: {k: 'range', add: add2, A: Am2, near: nr, far: far}};
});
def('sopt_pm', [1, 2], function(r, lv){
  if (lv === 1){
    var t = pick(r, [[3, 4, 5], [6, 8, 10], [1.5, 2, 2.5], [5, 12, 13], [4, 3, 5], [8, 6, 10]]), H = t[0], V = t[1], P = t[2];
    return {q: '수평 ' + H + 'Δ BI와 수직 ' + V + 'Δ BU 프리즘을 합성한 프리즘의 크기는?', e: '직각 합성: √(' + H + '² + ' + V + '²) = ' + P + 'Δ.',
      num: {ans: {v: P, w: '√(H² + V²) = ' + P + 'Δ.', pos: 1}, mist: [{v: H + V, w: '그냥 더했어요.'}, {v: Math.abs(V - H), w: '뺐어요.'}, {v: (H + V) / 2, w: '평균을 냈어요.'}, {v: H * V, w: '곱했어요.'}], fmt: function(v){ return fL(v) + 'Δ'; }, step: 1}, chk: {k: 'pres', H: H, V: V, v: P}};
  }
  var S = pick(r, [-4, -3, -2, -1, 1, 2, 3]), C = pick(r, [-0.5, -1, -1.5, -2, -2.5]), ax = pick(r, [180, 90]), mer = pick(r, [90, 180]);
  var Fm = ax === mer ? S : S + C;
  return {q: rx(S, C, ax) + ' 렌즈의 ' + mer + '° 경선 굴절력은?', e: '광학십자: 축 경선 = 구면 ' + fD(S) + ', 축과 직각 경선 = S + C = ' + fD(S + C) + '. ' + mer + '° 경선 → ' + fD(Fm) + '.',
    num: {ans: {v: Fm, w: mer + '° 경선 = ' + fD(Fm) + '.'}, mist: [{v: ax === mer ? S + C : S, w: '축 경선과 직각 경선을 바꿨어요.'}, {v: S + C / 2, w: '구면대응값이에요.'}, {v: C, w: '원주만 답했어요.'}, {v: S - C, w: '원주를 뺐어요.'}], fmt: fD, step: 0.25}, chk: {k: 'merid', S: S, C: C, ax: ax, mer: mer, v: Fm}};
});
def('refr', [1, 2], function(r, lv){
  if (lv === 1){
    if (r() < 0.5){
      var h = pick(r, [1, 2, 3, 4, 5, 6]), h2 = h + 6, ax = h * 30;
      var w = {}; w[ax + '°'] = h + ' × 30 = ' + ax + '° (작은 시 숫자 × 30°).';
      var all = ['30°', '60°', '90°', '120°', '150°', '180°'];
      all.forEach(function(k){ if (!w[k]) w[k] = parseInt(k, 10) === (ax + 90 > 180 ? ax - 90 : ax + 90) ? '선명한 선과 직각 방향으로 잡았어요.' : parseInt(k, 10) === 180 - ax ? '좌우를 뒤집어 읽었어요.' : '시 숫자 × 30° 규칙을 잘못 적용했어요.'; });
      var val = {}; all.forEach(function(k){ val[k] = parseInt(k, 10); });
      return {q: '운무 후 방사선 시표에서 ' + h + '시–' + h2 + '시 방향 선이 가장 선명하게 보였다. 교정할 (−)원주렌즈의 축은?', e: '‘30° 법칙’: 선명한 선의 작은 시 숫자 × 30° = ' + h + ' × 30 = ' + ax + '°.', opts: fracOpts(r, ax + '°', all, w, val), chk: {k: 'clock', h: h, v: ax}};
    }
    var N = pick(r, [-2, -1, 0, 0.5, 1, 1.5, 2, 3, 4]), wd = pick(r, [50, 100, 66.7]), wdt = wd === 66.7 ? 67 : wd, Rx = N - 100 / wd;
    return {q: '작업거리 ' + wdt + ' cm에서 검영법으로 ' + fD(N) + '에서 중화되었다. 실제 굴절이상은?', e: '작업거리 보정: ' + fD(N) + ' − (1/' + wdt / 100 + ' m = ' + fN(100 / wd, 2) + ' D) = ' + fD(Rx) + '.',
      num: {ans: {v: Rx, w: fD(N) + ' − ' + fN(100 / wd, 2) + ' = ' + fD(Rx) + '.'}, mist: [{v: N + 100 / wd, w: '보정값을 더했어요.'}, {v: N, w: '작업거리 보정을 빼먹었어요.'}, {v: N - 50 / wd, w: '보정값을 반만 뺐어요.'}, {v: N - 200 / wd, w: '보정값을 두 번 뺐어요.'}], fmt: fD, step: 0.25}, chk: {k: 'retino', N: N, wd: wd, v: Rx}};
  }
  if (r() < 0.5){
    var dC = pick(r, [-0.5, -1, 0.5, 1]), dS = -dC / 2;
    return {q: '잭슨 크로스실린더 검사로 원주 굴절력을 ' + fD(dC) + ' 바꾸었다. 구면대응을 유지하려면 구면 굴절력을 어떻게 바꾸는가?', e: '구면대응 = S + C/2 유지 → ΔS = −ΔC/2 = ' + fD(dS) + '.',
      num: {ans: {v: dS, w: 'ΔS = −(' + fN(dC, 2) + ')/2 = ' + fD(dS) + '.'}, mist: [{v: dC / 2, w: '부호를 반대로 했어요.'}, {v: -dC, w: '원주 변화 전체를 반대로 넣었어요(반만).'}, {v: dC, w: '같은 방향으로 바꿨어요.'}, {v: 0, w: '그대로 두면 구면대응이 바뀌어요.'}], fmt: fD, step: 0.25}, chk: {k: 'jcc', dC: dC, v: dS}};
  }
  var add = pick(r, [1, 1.25, 1.5, 1.75, 2]), NRA = pick(r, [1.5, 2, 2.5, 1.75, 2.25]), PRA = -pick(r, [0.5, 1, 1.25, 1.5, 0.75]), fin = add + (NRA + PRA) / 2;
  if (!isClean(fin, 0.25)) return null;
  return {q: '임시 가입도 ' + fD(add) + '에서 NRA = ' + fD(NRA) + ', PRA = ' + fD(PRA) + '였다. NRA와 PRA가 같도록 조정한 가입도는?', e: '가입도 + (NRA + PRA)/2 = ' + fN(add, 2) + ' + (' + fN(NRA, 2) + ' + (' + fN(PRA, 2) + '))/2 = ' + fD(fin) + '.',
    num: {ans: {v: fin, w: fD(fin) + '.'}, mist: [{v: add + NRA + PRA, w: '2로 나누지 않았어요.'}, {v: add - (NRA + PRA) / 2, w: '부호 실수.'}, {v: add, w: '균형 조정을 하지 않았어요.'}, {v: add + (NRA - PRA) / 2, w: 'PRA 부호를 반대로.'}], fmt: fD, step: 0.25}, chk: {k: 'nrapra', add: add, NRA: NRA, PRA: PRA, v: fin}};
});
def('fab', [1, 2], function(r, lv){
  if (lv === 1){
    if (r() < 0.5){
      var A = pick(r, [48, 50, 52, 54, 56]), DBL = pick(r, [16, 17, 18, 19, 20]), PD = pick(r, [58, 60, 62, 64, 66]), dec = (A + DBL - PD) / 2;
      if (dec <= 0) return null;
      return {q: '박싱 시스템에서 안경테 A = ' + A + ' mm, DBL = ' + DBL + ' mm이고 PD가 ' + PD + ' mm이다. 한 렌즈당 광학중심 이동량은?', e: '테 PD = A + DBL = ' + (A + DBL) + ' mm. 편심 = (' + (A + DBL) + ' − ' + PD + ')/2 = ' + fL(dec) + ' mm, 동공이 더 안쪽이므로 안쪽(코 쪽)으로.',
        combo: {ans: {v: dec, dir: '안쪽으로', w: '(' + (A + DBL) + ' − ' + PD + ') ÷ 2 = ' + fL(dec) + ' mm 안쪽.', dw: '테 PD > PD면 광학중심을 안쪽으로 옮겨요.'}, mist: [{v: dec * 2, w: '2로 나누지 않았어요(양안 합).'}, {v: Math.abs(A - PD) / 2, w: 'DBL을 빼먹었어요.'}, {v: dec / 2, w: '두 번 나눴어요.'}], dirs: ['안쪽으로', '바깥쪽으로'], fmt: function(v, d){ return d + ' ' + fL(v) + ' mm'; }, step: 1}, chk: {k: 'decent', A: A, DBL: DBL, PD: PD, v: dec, dir: 'in'}};
    }
    var tilt = pick(r, [4, 6, 8, 10, 12, 14, 16]), drop = tilt * 0.5;
    return {q: '경사각이 ' + tilt + '°인 안경테에서 광학중심을 동공 중심보다 얼마나 내려야 하는가? (단, 1°당 0.5 mm)', e: tilt + '° × 0.5 mm = ' + fL(drop) + ' mm 아래.',
      num: {ans: {v: drop, w: tilt + ' × 0.5 = ' + fL(drop) + ' mm.', pos: 1}, mist: [{v: tilt, w: '0.5를 곱하지 않았어요.'}, {v: tilt * 2, w: '2를 곱했어요.'}, {v: tilt / 4, w: '0.25를 곱했어요.'}], fmt: function(v){ return fL(v) + ' mm'; }, step: 1}, chk: {k: 'panto', tilt: tilt, v: drop}};
  }
  if (r() < 0.5){
    var ED = pick(r, [50, 52, 54, 56, 58, 60]), dec2 = pick(r, [1, 2, 3, 4, 5]), MBS = ED + 2 * dec2 + 2;
    return {q: '유효지름(ED) ' + ED + ' mm, 편심량 ' + dec2 + ' mm일 때 필요한 최소 렌즈 지름은? (단, 가공 여유 2 mm)', e: 'MBS = ED + 2 × 편심 + 여유 = ' + ED + ' + ' + 2 * dec2 + ' + 2 = ' + MBS + ' mm.',
      num: {ans: {v: MBS, w: ED + ' + 2×' + dec2 + ' + 2 = ' + MBS + ' mm.', pos: 1}, mist: [{v: ED + dec2 + 2, w: '편심을 2배 하지 않았어요.'}, {v: ED + 2 * dec2, w: '가공 여유를 빼먹었어요.'}, {v: ED + 2, w: '편심을 빼먹었어요.'}, {v: ED + 4 * dec2 + 2, w: '편심을 4배 했어요.'}], fmt: function(v){ return fL(v) + ' mm'; }, step: 1}, chk: {k: 'mbs', ED: ED, dec: dec2, v: MBS}};
  }
  var n = pick(r, [1.6, 1.67, 1.74]), Fr = pick(r, [2, 3, 4, 5, 6, 8]), Ft = Fr * (n - 1) / 0.53;
  return {q: '렌즈 클록(굴절률 1.53 기준)으로 굴절률 ' + n + ' 렌즈 앞면을 쟀더니 +' + Fr.toFixed(2) + ' D였다. 실제 면 굴절력은 약?', e: '실제 = 읽은 값 × (n − 1)/(1.53 − 1) = ' + Fr + ' × ' + rd(n - 1, 2) + '/0.53 = ' + fD(Ft) + '.',
    num: {ans: {v: Ft, w: Fr + ' × ' + rd(n - 1, 2) + ' ÷ 0.53 = ' + fD(Ft) + '.'}, mist: [{v: Fr, w: '굴절률 보정을 하지 않았어요.'}, {v: Fr * 0.53 / (n - 1), w: '보정 비를 거꾸로 썼어요.'}, {v: Fr * n / 1.53, w: '(n − 1) 대신 n의 비를 썼어요.'}, {v: Fr + (n - 1.53), w: '굴절률 차이를 더했어요.'}], fmt: fD, step: 0.25}, chk: {k: 'lclock', n: n, Fr: Fr, v: Ft}};
});
function wrap180(x){ while (x > 180) x -= 180; while (x <= 0) x += 180; return x; }
def('cl', [1, 2], function(r, lv){
  if (lv === 1){
    var ax = pick(r, [180, 90, 170, 10, 20, 160, 45, 135]), rot = pick(r, [5, 10, 15, 20]), left = r() < 0.5, o = wrap180(ax + (left ? rot : -rot));
    return {q: '토릭 소프트렌즈의 축 표시가 검사자가 볼 때 ' + (left ? '왼쪽' : '오른쪽') + '으로 ' + rot + '° 돌아가 안정되었다. 굴절검사 축이 ' + ax + '°일 때 주문할 렌즈 축은? (LARS)', e: 'LARS: Left Add, Right Subtract(검사자 기준) → ' + ax + ' ' + (left ? '+' : '−') + ' ' + rot + ' = ' + o + '°.',
      num: {ans: {v: o, w: (left ? '왼쪽 → 더함' : '오른쪽 → 뺌') + ': ' + o + '°.', pos: 1}, mist: [{v: wrap180(ax + (left ? -rot : rot)), w: 'LARS를 거꾸로 적용했어요.'}, {v: ax, w: '회전 보정을 빼먹었어요.'}, {v: wrap180(ax + (left ? 2 * rot : -2 * rot)), w: '회전량을 2배 했어요.'}], fmt: function(v){ return fL(v) + '°'; }, step: 5}, chk: {k: 'lars', ax: ax, rot: rot, left: left, v: o}};
  }
  if (r() < 0.5){
    var K = pick(r, [7.5, 7.6, 7.7, 7.8, 7.9, 8.0]), dmm = pick(r, [-0.15, -0.1, -0.05, 0.05, 0.1, 0.15]), BC = rd(K + dmm, 2), TL = rd((K - BC) / 0.05 * 0.25, 2);
    return {q: '각막곡률 K = ' + K.toFixed(2) + ' mm인 눈에 베이스커브 ' + BC.toFixed(2) + ' mm RGP 렌즈를 끼웠다. 눈물렌즈의 굴절력은 약? (단, 0.05 mm ≈ 0.25 D)', e: 'BC가 K보다 ' + (BC < K ? '가파름(작음) → (+) 눈물렌즈' : '평평함(큼) → (−) 눈물렌즈') + ': |' + K.toFixed(2) + ' − ' + BC.toFixed(2) + '| ÷ 0.05 × 0.25 = ' + fD(TL) + '.',
      num: {ans: {v: TL, w: '(' + K.toFixed(2) + ' − ' + BC.toFixed(2) + ') ÷ 0.05 × 0.25 = ' + fD(TL) + '.'}, mist: [{v: -TL, w: '부호를 반대로: 가파르면 +, 평평하면 − 눈물렌즈.'}, {v: TL * 2, w: '0.05 mm당 0.50 D로 착각했어요.'}, {v: TL / 2, w: '0.05 mm당 0.125 D로 착각했어요.'}, {v: -TL * 2, w: '부호와 환산 모두 틀렸어요.'}], fmt: fD, step: 0.25}, chk: {k: 'tear', K: K, BC: BC, v: TL}};
  }
  var c = pick(r, [-6, -8, -10, 6, 8, -5, -7, 5, -4.5]), d = 0.012, Fc = c / (1 - d * c);
  return {q: '정점간거리 12 mm에서 안경 처방 ' + fD(c) + '인 사람의 각막면 굴절력(콘택트렌즈 도수 환산값)은?', e: 'Fc = F/(1 − dF) = ' + fN(c, 2) + ' ÷ (1 − 0.012 × ' + fN(c, 2) + ') = ' + fD(Fc) + '. 마이너스는 약해지고 플러스는 강해져요.',
    num: {ans: {v: Fc, w: 'Fc = ' + fD(Fc) + '.'}, mist: [{v: c, w: '정점간거리 보정을 빼먹었어요.'}, {v: c / (1 + d * c), w: '보정 방향을 반대로.'}, {v: c * (1 + d * c), w: '근사식을 거꾸로 적용했어요.'}, {v: 2 * c - Fc, w: '보정 방향이 반대예요.'}], fmt: fD, step: 0.25}, chk: {k: 'vertex', F: c, d: d, v: Fc}};
});
def('inst', [1], function(r){
  if (r() < 0.6){
    var R = pick(r, [7.0, 7.2, 7.4, 7.5, 7.6, 7.7, 7.8, 8.0, 8.2, 8.4]), K = 337.5 / R;
    return {q: '각막곡률계로 각막 곡률반경이 ' + R.toFixed(2) + ' mm로 측정되었다. 각막 굴절력은 약? (단, 환산 굴절률 1.3375)', e: 'K = (1.3375 − 1)/r = 337.5 ÷ ' + R.toFixed(2) + ' = ' + fD(K) + '.',
      num: {ans: {v: K, w: '337.5 ÷ ' + R.toFixed(2) + ' = ' + fD(K) + '.'}, mist: [{v: 376 / R, w: '실제 각막 굴절률 1.376을 썼어요(환산값은 1.3375).'}, {v: 332 / R, w: '방수 굴절률(1.336) 근처 값을 썼어요.'}, {v: 337.5 / (R + 0.1), w: '곡률반경을 잘못 읽었어요.'}], fmt: fD, step: 0.5}, chk: {k: 'kerat', R: R, v: K}};
  }
  var Kd = pick(r, [40, 42, 42.5, 43, 44, 45, 46, 48]), Rr = 337.5 / Kd;
  return {q: '각막 굴절력이 ' + Kd.toFixed(2) + ' D로 측정되었다. 각막 곡률반경은 약? (단, 환산 굴절률 1.3375)', e: 'r = 337.5 ÷ K = 337.5 ÷ ' + Kd + ' = ' + rd(Rr, 2).toFixed(2) + ' mm.',
    num: {ans: {v: Rr, w: '337.5 ÷ ' + Kd + ' = ' + rd(Rr, 2).toFixed(2) + ' mm.', pos: 1}, mist: [{v: 376 / Kd, w: '실제 각막 굴절률 1.376을 썼어요(환산값은 1.3375).'}, {v: 332 / Kd, w: '근거 없는 상수(1.332).'}], fmt: function(v){ return rd(v, 2).toFixed(2) + ' mm'; }, step: 0.2}, chk: {k: 'keratR', K: Kd, v: Rr}};
});
def('bv', [2], function(r){
  if (r() < 0.5){
    var ph = pick(r, [6, 8, 9, 10, 12, 14, 15]), res = pick(r, [3, 4, 6, 8, 9, 10]), P = (2 * ph - res) / 3;
    if (P <= 0 || !isClean(P, 0.5)) return null;
    return {q: '근거리 외사위 ' + ph + 'Δ, 양성 융합여력(BO 흐림점) ' + res + 'Δ일 때 Sheard 기준으로 필요한 프리즘은?', e: 'P = (2/3)×사위 − (1/3)×보상 융합여력 = (2 × ' + ph + ' − ' + res + ')/3 = ' + fL(P) + 'Δ, 외사위 → BI.',
      combo: {ans: {v: P, dir: 'BI', w: fL(P) + 'Δ BI.', dw: '외사위는 BI, 내사위는 BO로 보정.'}, mist: [{v: ph - res, w: '단순 차이를 냈어요.'}, {v: (ph - res) / 2, w: '1/2로 나눴어요(Sheard 식 아님).'}, {v: 2 / 3 * ph, w: '융합여력 항을 빼먹었어요.'}], dirs: ['BI', 'BO'], fmt: function(v, d){ return fL(v) + 'Δ ' + d; }, step: 1}, chk: {k: 'sheard', ph: ph, res: res, v: P, dir: 'BI'}};
  }
  var PD = pick(r, [5.8, 6, 6.2, 6.4]), Hf = pick(r, [0, 0, -2, 2, -1]), Hn = pick(r, [-8, -6, -4, -2, 0, 2, 4]), AC = PD + (Hn - Hf) / 2.5;
  if (AC <= 0.5) return null;
  function ph2(x){ return x === 0 ? '정위' : (x > 0 ? '내사위 ' + x + 'Δ' : '외사위 ' + (-x) + 'Δ'); }
  return {q: 'PD ' + PD + ' cm, 원거리 ' + ph2(Hf) + ', 40 cm 근거리 ' + ph2(Hn) + '일 때 계산법 AC/A 비는? (내사위 +, 외사위 −)', e: 'AC/A = PD(cm) + (근거리 편위 − 원거리 편위)/근거리 조절자극(2.5 D) = ' + PD + ' + (' + Hn + ' − (' + Hf + '))/2.5 = ' + rd(AC, 1).toFixed(1) + '.',
    num: {ans: {v: AC, w: '= ' + rd(AC, 1).toFixed(1) + '.', pos: 1}, mist: [{v: PD - (Hn - Hf) / 2.5, w: '편위 부호(내 +, 외 −)를 반대로 썼어요.'}, {v: PD + (Hn - Hf), w: '조절자극(2.5 D)으로 나누지 않았어요.'}, {v: (Hn - Hf) / 2.5, w: 'PD 항을 빼먹었어요.'}, {v: PD + (Hn - Hf) * 2.5, w: '나누지 않고 곱했어요.'}], fmt: function(v){ return rd(v, 1).toFixed(1); }, step: 0.4}, chk: {k: 'aca', PD: PD, Hf: Hf, Hn: Hn, v: AC}};
});
def('phy', [1, 2], function(r, lv){
  if (lv === 1){
    var t = r();
    if (t < 0.34){
      var th = pick(r, [0, 30, 45, 60, 90]), fr = {0: '1', 30: '3/4', 45: '1/2', 60: '1/4', 90: '0'};
      var a = fr[th] === '1' ? 'I = I₀' : fr[th] === '0' ? 'I = 0' : 'I = (' + fr[th] + ')I₀';
      var all = ['I = 0', 'I = (1/8)I₀', 'I = (1/4)I₀', 'I = (1/2)I₀', 'I = (3/4)I₀', 'I = I₀'], w = {}, val = {};
      all.forEach(function(k, i){ val[k] = i; w[k] = k === 'I = (1/2)I₀' ? '편광되지 않은 빛이 첫 편광판을 지날 때의 값과 혼동했어요.' : 'cos θ를 제곱하지 않았거나 각을 잘못 대입했어요.'; });
      w[a] = '말뤼스: cos²' + th + '° = ' + fr[th] + '.';
      return {q: '편광판 두 장의 투과축이 ' + th + '°를 이룬다. 첫 번째 편광판을 지난 빛의 세기가 I₀일 때 두 번째를 지난 빛의 세기는?', e: '말뤼스 법칙 I = I₀cos²θ = I₀ × ' + fr[th] + '.', opts: fracOpts(r, a, all, w, val), chk: {k: 'malus', th: th, ans: a}};
    }
    if (t < 0.67){
      var lam = pick(r, [500, 520, 550, 560, 600]), nc = pick(r, [1.25, 1.3, 1.38, 1.4]), d = lam / (4 * nc);
      return {q: '굴절률 ' + nc + '인 단층 반사방지막으로 파장 ' + lam + ' nm의 반사를 최소로 하려면 막 두께는 약?', e: '1/4 파장 조건: d = λ/(4n) = ' + lam + ' ÷ (4 × ' + nc + ') = ' + rd(d, 1).toFixed(1) + ' nm.',
        num: {ans: {v: d, w: 'λ/(4n) = ' + rd(d, 1).toFixed(1) + ' nm.', pos: 1}, mist: [{v: lam / 4, w: '막 굴절률로 나누지 않았어요.'}, {v: lam / (2 * nc), w: '1/2 파장으로 계산했어요.'}, {v: lam * nc / 4, w: '곱했어요.'}, {v: lam / (4 * 1.5), w: '렌즈 굴절률(1.5)로 나눴어요.'}], fmt: function(v){ return rd(v, 1).toFixed(1) + ' nm'; }, step: 10}, chk: {k: 'ar', lam: lam, nc: nc, v: d}};
    }
    var c = pick(r, [['√3', 60], ['1', 45], ['1/√3', 30]]);
    var w2 = {}; w2[c[1] + '°'] = 'tan θB = ' + c[0] + ' → ' + c[1] + '°.';
    ['0°', '30°', '45°', '60°', '90°'].forEach(function(k){ if (!w2[k]) w2[k] = k === '90°' ? '90°는 반사광-굴절광 사이 각이에요.' : k === '0°' ? '수직 입사 반사광은 편광되지 않아요.' : parseInt(k, 10) === 90 - c[1] ? '여각(굴절각)을 답했어요.' : 'tan 값을 잘못 대응시켰어요.'; });
    return {q: '굴절률 ' + c[0] + '인 매질 표면(공기 중)에서 반사광이 완전 편광되는 입사각(브루스터각)은? (단, tan 30° = 1/√3, tan 45° = 1, tan 60° = √3)', e: 'tan θB = n → θB = ' + c[1] + '°. 이때 반사광과 굴절광은 90°.',
      opts: fracOpts(r, c[1] + '°', ['0°', '30°', '45°', '60°', '90°'], w2, {'0°': 0, '30°': 30, '45°': 45, '60°': 60, '90°': 90}), chk: {k: 'brew', n: c[0], v: c[1]}};
  }
  var lam2 = pick(r, [400, 500, 600, 450]), dd = pick(r, [0.2, 0.25, 0.5, 1]), L = pick(r, [0.5, 1, 2]), y = lam2 * L / dd / 1000;
  if (!isClean(y, 0.1)) return null;
  return {q: '이중슬릿 간섭에서 슬릿 간격 ' + dd + ' mm, 스크린 거리 ' + L + ' m, 파장 ' + lam2 + ' nm일 때 밝은 무늬 간격은?', e: 'Δy = λL/d = ' + lam2 + '×10⁻⁹ m × ' + L + ' m ÷ ' + dd + '×10⁻³ m = ' + fL(y) + ' mm.',
    num: {ans: {v: y, w: 'Δy = λL/d = ' + fL(y) + ' mm.', pos: 1}, mist: [{v: y * 10, w: '단위 환산 실수.'}, {v: y / 10, w: '단위 환산 실수.'}, {v: y / 2, w: '어두운 무늬~밝은 무늬 간격(절반)이에요.'}, {v: y * 2, w: '두 칸 간격이에요.'}], fmt: function(v){ return fL(v) + ' mm'; }, step: 0.5}, chk: {k: 'fringe', lam: lam2, d: dd, L: L, v: y}};
});
def('mat', [1, 2], function(r, lv){
  if (lv === 1){
    if (r() < 0.5){
      var n = pick(r, [1.5, 2, 3]), R = Math.pow((n - 1) / (n + 1), 2) * 100;
      return {q: '굴절률 ' + n + '인 렌즈 한 면(공기 중)에서 수직 입사 반사율은 약?', e: 'R = ((n − 1)/(n + 1))² = (' + rd(n - 1, 1) + '/' + rd(n + 1, 1) + ')² ≈ ' + rd(R, 1) + '%.',
        num: {ans: {v: R, w: '(' + rd(n - 1, 1) + '/' + rd(n + 1, 1) + ')² ≈ ' + rd(R, 1) + '%.', pos: 1}, mist: [{v: (n - 1) / (n + 1) * 100, w: '제곱을 빼먹었어요.'}, {v: R * 2, w: '두 면 합이에요.'}, {v: Math.pow((n - 1) / n, 2) * 100, w: '분모를 n으로 썼어요.'}, {v: R / 2, w: '근거 없는 반값.'}], fmt: function(v){ return '약 ' + rd(v, 1) + '%'; }, step: 2}, chk: {k: 'refl', n: n, v: R}};
    }
    var D = pick(r, [10, 15, 25, 50, 75, 80, 85, 90]);
    return {q: '선글라스 렌즈의 농도가 ' + D + '%일 때 가시광선 투과율은 약?', e: '투과율 ≈ 100 − 농도 = ' + (100 - D) + '%.',
      num: {ans: {v: 100 - D, w: '100 − ' + D + ' = ' + (100 - D) + '%.', pos: 1}, mist: [{v: D, w: '농도와 투과율을 혼동했어요.'}, {v: D / 2, w: '근거 없는 반값.'}, {v: (100 - D) / 2, w: '근거 없는 반값.'}, {v: 100 - D / 2, w: '근거 없는 계산.'}], fmt: function(v){ return '약 ' + fL(v) + '%'; }, step: 5}, chk: {k: 'tint', D: D, v: 100 - D}};
  }
  var n2 = pick(r, [1.5, 1.6, 1.67, 1.74]), R1 = Math.pow((n2 - 1) / (n2 + 1), 2), T = Math.pow(1 - R1, 2) * 100;
  return {q: '코팅하지 않은 굴절률 ' + n2 + ' 렌즈(흡수 무시)의 두 면을 모두 지난 빛의 투과율은 약?', e: '한 면 반사율 R = ((n − 1)/(n + 1))² ≈ ' + rd(R1 * 100, 1) + '% → 투과율 ≈ (1 − R)² ≈ ' + rd(T, 1) + '%.',
    num: {ans: {v: T, w: '(1 − ' + rd(R1, 3) + ')² ≈ ' + rd(T, 1) + '%.', pos: 1}, mist: [{v: (1 - R1) * 100, w: '한 면만 계산했어요.'}, {v: 100 - R1 * 50, w: '반사를 반만 뺐어요.'}, {v: 100 - 3 * R1 * 100, w: '반사를 세 번 뺐어요.'}], fmt: function(v){ return '약 ' + rd(v, 1) + '%'; }, step: 1}, chk: {k: 'trans2', n: n2, v: T}};
});
// 직접 입력용 정보: 정답 수치(정밀값)·표시 소수 자리·단위 앞뒤 글자·방향 선택지·흔한 실수
var NUMRX = /[+\u2212\-]?\d+(?:\.\d+)?/;
function splitNum(t){ var m = String(t).match(NUMRX); if (!m) return null; var pre = t.slice(0, m.index), suf = t.slice(m.index + m[0].length);
  if (/\d|√|\//.test(pre + suf)) return null; return {pre: pre, n: m[0], suf: suf, v: parseFloat(m[0].replace('\u2212', '-'))}; }
function mkInp(o, at){
  if (o.num){ var sp = splitNum(at); if (!sp) return null;
    return {v: o.num.ans.v, disp: sp.v, pre: sp.pre, suf: sp.suf, approx: /약/.test(sp.pre),
      mist: o.num.mist.filter(function(m){ return isFinite(m.v); }).map(function(m){ return {v: m.v, w: m.w}; })}; }
  if (o.combo){ var c = o.combo, tp = c.fmt(c.ans.v, '\u00a7'), sp2 = splitNum(c.fmt(c.ans.v, c.ans.dir)); if (!sp2) return null;
    var parts = tp.split(NUMRX); if (parts.length !== 2) return null;
    return {v: c.ans.v, disp: sp2.v, pre: parts[0], suf: parts[1], dirs: c.dirs.slice(), dir: c.ans.dir, dw: c.ans.dw || '',
      mist: c.mist.filter(function(m){ return isFinite(m.v); }).map(function(m){ return {v: m.v, w: m.w}; })}; }
  if (o.opts){ var sp3 = splitNum(at); if (!sp3 || !/^\s*°?\s*$/.test(sp3.suf) || sp3.pre) return null; return {v: sp3.v, disp: sp3.v, pre: '', suf: sp3.suf, mist: []}; }
  return null;
}
var GLV = {}; Object.keys(G).forEach(function(k){ GLV[k] = G[k].lv; });
function make(key, seed, want){
  var g = G[key]; if (!g) return null;
  var r = rng(seed), lv = g.lv[0];
  if (want){ lv = g.lv.indexOf(want) >= 0 ? want : g.lv.reduce(function(b, x){ return Math.abs(x - want) < Math.abs(b - want) ? x : b; }, g.lv[0]); }
  else lv = pick(r, g.lv);
  for (var tries = 0; tries < 300; tries++){
    var o = g.f(r, lv); if (!o) continue;
    var opts = o.num ? numOpts(r, o.num.ans, o.num.mist, o.num.fmt, o.num.step) : o.combo ? comboOpts(r, o.combo.ans, o.combo.mist, o.combo.dirs, o.combo.fmt, o.combo.step) : o.opts;
    if (!opts || opts.length !== 5) continue;
    if (o.shuffle){ opts = opts.slice(); for (var i = 4; i > 0; i--){ var j = Math.floor(r() * (i + 1)); var t = opts[i]; opts[i] = opts[j]; opts[j] = t; } }
    var texts = opts.map(function(x){ return x.t; }), uniq = {}, bad = false;
    texts.forEach(function(t){ if (uniq[t] || /NaN|Infinity|undefined/.test(t)) bad = true; uniq[t] = 1; });
    if (bad || /NaN|Infinity|undefined/.test(o.q + o.e)) continue;
    var a = -1; opts.forEach(function(x, i){ if (x.c) a = i; }); if (a < 0) continue;
    return {q: o.q, o: texts, w: opts.map(function(x){ return x.w || FW; }), a: a, e: o.e, d: lv, chk: o.chk, kind: '계산', inp: mkInp(o, texts[a])};
  }
  return null;
}
root.TTGEN = {make: make, levels: GLV, splitNum: splitNum};
if (typeof module !== 'undefined') module.exports = root.TTGEN;
})(typeof window !== 'undefined' ? window : globalThis);
