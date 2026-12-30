// Tuần 11 – Chương 8. Luồng cực đại trong mạng
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 11 · Luồng cực đại trong mạng';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 11: Luồng cực đại trong mạng', footer: FOOT, eyebrow: 'CHƯƠNG 8 · LUỒNG CỰC ĐẠI TRONG MẠNG', author: 'Đinh Minh Hòa' });
const { text, card, graph, table, code } = makeTools(pres, C);
const RIGHT = W - MX;
let section;
const sec = title => { section = title; pres.addSection({ title }); };
function content(title, notes) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: section });
  s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function divider(eyebrow, title, sub, notes) {
  const s = pres.addSlide({ masterName: 'DIVIDER', sectionTitle: section });
  s.addText(eyebrow, { placeholder: 'eyebrow' }); s.addText(title, { placeholder: 'title' }); s.addText(sub, { placeholder: 'subtitle' });
  if (notes) s.addNotes(notes);
  return s;
}
const cap = (s, t, x, y, w) => text(s, [{ t, size: 14, align: 'center' }], { x, y, w, h: 0.3 });

// ---- Các mạng của buổi học
// N: mạng 6 đỉnh của bài 28 – 30 trong repo. D: mạng 4 đỉnh "bị kẹt". X: mạng bài tập
const N = { V: ['s', 'a', 'b', 'c', 'd', 't'], pos: { s: [0, 110], a: [170, 0], b: [170, 220], c: [380, 0], d: [380, 220], t: [550, 110] },
  arcs: [['s', 'a', 10], ['s', 'b', 8], ['a', 'b', 3], ['a', 'c', 6], ['b', 'd', 7], ['d', 'c', 4], ['c', 't', 9], ['d', 't', 5]] };
const DPOS = { s: [0, 110], a: [170, 0], b: [170, 220], t: [340, 110] };
const D = { V: ['s', 'a', 'b', 't'], pos: DPOS, arcs: [['s', 'a', 1], ['s', 'b', 1], ['a', 'b', 1], ['a', 't', 1], ['b', 't', 1]] };
const X = { V: ['s', 'a', 'b', 't'], pos: DPOS, arcs: [['s', 'a', 3], ['s', 'b', 2], ['a', 'b', 1], ['a', 't', 2], ['b', 't', 3]] };
const key = (u, v) => u + '>' + v;
const capOf = g => Object.fromEntries(g.arcs.map(([u, v, c]) => [key(u, v), c]));
const flowOf = (g, vals) => Object.fromEntries(g.arcs.map(([u, v], i) => [key(u, v), vals[i]]));
const value = (g, f) => g.arcs.filter(a => a[0] === 's').reduce((x, [u, v]) => x + f[key(u, v)], 0);
const inOut = (g, f, x) => [g.arcs.filter(a => a[1] === x), g.arcs.filter(a => a[0] === x)].map(l => l.map(([u, v]) => f[key(u, v)]));
const isFlow = (g, f) => g.arcs.every(([u, v, c]) => f[key(u, v)] >= 0 && f[key(u, v)] <= c) && g.V.slice(1, -1).every(x => { const [i, o] = inOut(g, f, x).map(l => l.reduce((p, q) => p + q, 0)); return i === o; });
const cutCap = (g, S) => g.arcs.filter(([u, v]) => S.includes(u) && !S.includes(v));
const allCuts = g => { const mid = g.V.slice(1, -1), out = []; for (let m = 0; m < 1 << mid.length; m++) out.push(['s', ...mid.filter((_, i) => m >> i & 1)]); return out; };
const sum = l => l.reduce((x, y) => x + y, 0);

// Ford–Fulkerson, tìm đường bằng BFS và gán nhãn (±u, ε) như bài 30; dừng một vòng ngay khi t có nhãn
function fordFulkerson(g) {
  const c = capOf(g), f = flowOf(g, g.arcs.map(() => 0)), rounds = [], flows = [];
  for (;;) {
    const label = { s: ['', Infinity] }, queue = ['s'];
    while (queue.length && !label.t) {
      const u = queue.shift();
      for (const v of g.V) {
        if (label[v]) continue;
        if (c[key(u, v)] !== undefined && f[key(u, v)] < c[key(u, v)]) label[v] = ['+' + u, Math.min(label[u][1], c[key(u, v)] - f[key(u, v)])];
        else if (c[key(v, u)] !== undefined && f[key(v, u)] > 0) label[v] = ['–' + u, Math.min(label[u][1], f[key(v, u)])];
        else continue;
        queue.push(v);
        if (v === 't') break;
      }
    }
    const cells = g.V.slice(1).map(v => (label[v] ? `(${label[v][0]}, ${label[v][1]})` : ''));
    if (!label.t) { rounds.push({ cells, path: 'không có', delta: '', total: value(g, f), S: g.V.filter(v => label[v]) }); break; }
    const delta = label.t[1], walk = ['t'];
    for (let v = 't'; v !== 's';) { const [how] = label[v], u = how.slice(1); if (how[0] === '+') f[key(u, v)] += delta; else f[key(v, u)] -= delta; walk.unshift((how[0] === '+' ? ' → ' : ' ⇠ ')); walk.unshift(u); v = u; }
    rounds.push({ cells, path: walk.join(''), delta, total: value(g, f) });
    flows.push({ ...f });
  }
  return { rounds, flows, f, max: value(g, f), S: rounds[rounds.length - 1].S };
}
const F11 = flowOf(N, [8, 3, 2, 6, 5, 1, 7, 4]);
const FN = fordFulkerson(N), FX = fordFulkerson(X), FD = fordFulkerson(D);
// Đối chiếu với các bảng của bài 28, 29, 30 trong repo
assert.ok(isFlow(N, F11)); assert.strictEqual(value(N, F11), 11);
assert.deepStrictEqual(FN.rounds.map(r => r.cells.join(' ')), ['(+s, 10) (+s, 8) (+a, 6) (+b, 7) (+c, 6)', '(+s, 4) (+s, 8) (+d, 4) (+b, 7) (+d, 5)', '(+s, 4) (+s, 3) (+d, 2) (+b, 2) (+c, 2)', '(+s, 4) (+s, 1)   ']);
assert.deepStrictEqual(FN.rounds.map(r => r.path), ['s → a → c → t', 's → b → d → t', 's → b → d → c → t', 'không có']);
assert.deepStrictEqual(N.arcs.map(([u, v]) => FN.f[key(u, v)]), [6, 7, 0, 6, 7, 2, 8, 5]);
assert.deepStrictEqual([FN.max, FN.S.join(), FX.max, FX.S.join(), FD.max], [13, 's,a,b', 5, 's', 2]);
for (const [g, r] of [[N, FN], [X, FX], [D, FD]]) { assert.ok(isFlow(g, r.f)); assert.strictEqual(Math.min(...allCuts(g).map(S => sum(cutCap(g, S).map(a => a[2])))), r.max); }
assert.strictEqual(allCuts(N).length, 16);
const CUTS = [['s'], ['s', 'a'], ['s', 'b'], ['s', 'a', 'b'], ['s', 'a', 'b', 'c'], ['s', 'a', 'b', 'c', 'd']];
assert.deepStrictEqual(CUTS.map(S => sum(cutCap(N, S).map(a => a[2]))), [18, 17, 17, 13, 16, 14]);

// Vẽ mạng: nhãn cung là khả năng thông qua, hoặc "luồng/khả năng" khi có f; cung bão hòa màu cam
function net(s, g, x, y, z, o = {}) {
  const S = o.S || [], cross = (u, v) => S.includes(u) && !S.includes(v);
  graph(s, g.pos, g.arcs.map(([u, v, c]) => {
    const fl = o.f ? o.f[key(u, v)] : undefined;
    const k = o.hot ? o.hot(u, v) : S.length ? (cross(u, v) ? 'o' : undefined) : (fl !== undefined && fl === c ? 'o' : fl > 0 ? 'b' : undefined);
    return [u, v, { w: o.plain ? undefined : fl !== undefined ? fl + '/' + c : c, ...(k ? { k } : {}), ...(o.t && o.t[key(u, v)] ? { t: o.t[key(u, v)] } : {}) }];
  }), { x, y, z, directed: true, r: o.r, dark: o.dark, kinds: { ...Object.fromEntries(S.map(v => [v, 'g'])), ...(o.kinds || {}) } });
}
const setName = S => '{' + S.join(', ') + '}';

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 11', { placeholder: 'eyebrow' });
  s.addText('Luồng cực đại\ntrong mạng', { placeholder: 'title' });
  s.addText('Chương 8: mạng, lát cắt, luồng và thuật toán Ford–Fulkerson', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  net(s, N, 7.7, 2.6, 1.0, { dark: true, plain: true });
  s.addNotes('Buổi 11, 3 tiết, là chương cuối. Cả chương 8 gói trong một buổi nên chỉ dùng một mạng ví dụ xuyên suốt. Theo thông báo ôn thi, chương này không nằm trong đề thi cuối kỳ.');
}
{
  const s = content('Nội dung buổi học', 'Thứ tự theo đề cương: mạng, lát cắt, luồng, bài toán luồng cực đại, rồi thuật toán. Mạng ví dụ 6 đỉnh được dùng cho mọi phần.');
  const items = [['8.1 – 8.2', 'Mạng và lát cắt', 'Đỉnh phát, đỉnh thu, khả năng thông qua; lát cắt nhỏ nhất'], ['8.3 – 8.4', 'Luồng và bài toán luồng cực đại', 'Hai điều kiện của luồng; luồng cực đại bằng lát cắt nhỏ nhất'],
    ['8.5', 'Thuật toán Ford–Fulkerson', 'Đường tăng luồng, cách gán nhãn, chọn đường bằng BFS'], ['8.6', 'Cài đặt', 'Mạng thặng dư bằng ma trận, viết bằng C#']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 21, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 3.1 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn tìm được luồng cực đại và lát cắt nhỏ nhất của một mạng nhỏ bằng cách gán nhãn.', size: 22, color: C.text1 }], { x: MX, y: 5.5, w: RIGHT - MX, h: 1.0 });
}

// ================= Mạng và lát cắt
sec('Mạng và lát cắt');
divider('MỤC 8.1 – 8.2', 'Mạng và lát cắt', 'Mỗi cung chỉ cho qua một lượng có hạn');
{
  const s = content('Mạng', 'Hình dung hệ thống ống nước nối nhà máy với khu dân cư: mỗi ống chỉ chịu được một lưu lượng nhất định. Nước có thể thay bằng xe trên đường, dữ liệu trên đường truyền, hàng hóa trên các tuyến vận chuyển. Mạng này dùng suốt buổi học.');
  text(s, [{ t: '**Mạng** là đồ thị có hướng G = (V, E), trong đó:', color: C.text1, after: 10 },
    { t: 'Có một **đỉnh phát s**, không có cung đi vào.', bullet: true, after: 10 }, { t: 'Có một **đỉnh thu t**, không có cung đi ra.', bullet: true, after: 10 },
    { t: 'Mỗi cung (u, v) có **khả năng thông qua** c(u, v) ≥ 0: lượng tối đa đi được qua cung đó.', bullet: true, after: 18 },
    { t: 'Ví dụ: ống nước, đường giao thông, đường truyền dữ liệu.', size: 18 }], { x: MX, y: TOP, w: 5.6, h: 4.2 });
  net(s, N, 7.0, TOP + 0.55, 1.35, { kinds: { s: 'g', t: 'o' } });
  cap(s, 'Số trên mỗi cung là khả năng thông qua', 6.8, 5.35, 5.6);
}
{
  const S = ['s', 'a', 'b'];
  const s = content('Lát cắt', 'Chỉ tính các cung đi từ S sang T, không tính chiều ngược lại. Ý nghĩa: cắt bỏ mọi cung từ S sang T thì không còn đường nào từ s đến t. Lát cắt nhỏ nhất là "chỗ hẹp nhất" của mạng. Trong hình: S = {s, a, b}, hai cung (a, c) và (b, d) đi từ S sang T, tổng 6 + 7 = 13.');
  text(s, [{ t: '**Lát cắt (S, T)**: chia các đỉnh thành hai phần S và T sao cho **s ∈ S** và **t ∈ T**.', bullet: true, after: 12 },
    { t: '**Khả năng thông qua của lát cắt** c(S, T): tổng khả năng thông qua của các cung đi **từ S sang T**.', bullet: true, after: 12 },
    { t: 'Các cung đi từ T về S **không** được tính.', bullet: true, after: 12 }, { t: '**Lát cắt nhỏ nhất**: lát cắt có khả năng thông qua nhỏ nhất.', bullet: true, after: 18 },
    { t: 'Trong hình: S = {s, a, b}, c(S, T) = 6 + 7 = **13**', size: 20, color: C.text1 }], { x: MX, y: TOP, w: 5.7, h: 4.6 });
  net(s, N, 7.0, TOP + 0.55, 1.35, { S });
  cap(s, 'Đỉnh màu xanh lá thuộc S. Cung màu cam đi từ S sang T', 6.6, 5.35, 6.0);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: khả năng thông qua của lát cắt (đáp án)' : 'Bài tập: khả năng thông qua của lát cắt',
    answer ? 'Với S = {s, b}: cung (a, b) đi từ T về S nên không tính. Với S = {s, a, b, c}: cung (d, c) đi từ T về S nên không tính. Mạng có 2⁴ = 16 lát cắt; nhỏ nhất là S = {s, a, b} với khả năng thông qua 13.' : 'Cho lớp làm 6 phút. Nhắc: chỉ tính cung đi từ S sang T. Hỏi thêm: mạng này có bao nhiêu lát cắt? (2⁴ = 16, vì mỗi đỉnh a, b, c, d thuộc S hoặc T.) Slide sau là đáp án.');
  net(s, N, MX + 0.15, TOP + 0.5, 0.95, { r: 0.23 });
  cap(s, 'Mạng có 2⁴ = 16 lát cắt', MX, 4.35, 4.0);
  table(s, [['S', 'Các cung từ S sang T', 'c(S, T)'], ...CUTS.map(S => { const cs = cutCap(N, S), min = S.length === 3; const cell = t => (min && answer ? { t, bold: true, fill: 'E3F4E7', color: C.text1 } : t);
    return [cell(setName(S)), cell(answer ? cs.map(([u, v]) => `(${u}, ${v})`).join(', ') : ' '), cell(answer ? cs.map(a => a[2]).join(' + ') + ' = ' + sum(cs.map(a => a[2])) : ' ')]; })],
    { x: 5.3, y: TOP, w: RIGHT - 5.3, colW: [2.2, 2.9, RIGHT - 5.3 - 5.1], rowH: 0.5 }, { size: 16 });
  if (answer) text(s, [{ t: 'Lát cắt nhỏ nhất: S = {s, a, b}, khả năng thông qua **13**.', size: 18, color: C.text1 }], { x: 5.3, y: 5.55, w: RIGHT - 5.3, h: 0.5 });
}

// ================= Luồng
sec('Luồng và bài toán luồng cực đại');
divider('MỤC 8.3 – 8.4', 'Luồng và bài toán luồng cực đại', 'Chuyển được nhiều nhất bao nhiêu từ s đến t');
{
  const s = content('Luồng trên mạng', 'Số trên mỗi cung là luồng / khả năng thông qua. Cung màu cam đã bão hòa, cung màu xanh còn thêm được. Lượng đi ra khỏi s luôn bằng lượng đi vào t: ở đây 8 + 3 = 7 + 4 = 11.');
  text(s, [{ t: '**Luồng** f gán cho mỗi cung (u, v) một số f(u, v), thỏa hai điều kiện:', color: C.text1, after: 10 },
    { t: '**Giới hạn khả năng thông qua**: 0 ≤ f(u, v) ≤ c(u, v).', bullet: true, after: 10 }, { t: '**Cân bằng luồng**: tại mọi đỉnh khác s và t, tổng luồng **đi vào** bằng tổng luồng **đi ra**.', bullet: true, after: 16 },
    { t: '**Giá trị của luồng** |f|: tổng luồng đi ra khỏi s.', after: 10 }, { t: 'Cung có f(u, v) = c(u, v) gọi là cung {o:bão hòa}.', after: 16 }, { t: 'Trong hình: |f| = 8 + 3 = **11**', size: 20, color: C.text1 }], { x: MX, y: TOP, w: 5.7, h: 4.7 });
  net(s, N, 7.0, TOP + 0.55, 1.35, { f: F11 });
  cap(s, 'Số trên mỗi cung: luồng / khả năng thông qua', 6.8, 5.35, 5.6);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: kiểm tra điều kiện cân bằng luồng (đáp án)' : 'Bài tập: kiểm tra điều kiện cân bằng luồng',
    answer ? 'Cả bốn đỉnh trung gian đều cân bằng, và trên mỗi cung luồng không vượt quá khả năng thông qua, nên f là một luồng. Giá trị 11; tổng luồng vào t cũng là 7 + 4 = 11.' : 'Cho lớp làm 5 phút: với mỗi đỉnh a, b, c, d, tính tổng luồng vào và tổng luồng ra. Slide sau là đáp án.');
  net(s, N, MX + 0.1, TOP + 0.5, 1.05, { f: F11, r: 0.24 });
  cap(s, 'Luồng / khả năng thông qua', MX, 4.6, 4.4);
  const fmt = l => (l.length > 1 ? l.join(' + ') + ' = ' + sum(l) : String(l[0]));
  table(s, [['Đỉnh', 'Tổng luồng vào', 'Tổng luồng ra'], ...['a', 'b', 'c', 'd'].map(v => { const [i, o] = inOut(N, F11, v); return [v, answer ? fmt(i) : ' ', answer ? fmt(o) : ' ']; })],
    { x: 6.0, y: TOP, w: RIGHT - 6.0, colW: [1.2, (RIGHT - 7.2) / 2, (RIGHT - 7.2) / 2], rowH: 0.52 }, { size: 17, headCol: true });
  if (answer) text(s, [{ t: 'Mọi đỉnh trung gian đều cân bằng, nên f là một luồng.', bullet: true, after: 8 }, { t: 'Giá trị: |f| = 8 + 3 = **11**. Tổng luồng vào t cũng là 7 + 4 = 11.', bullet: true }], { x: 6.0, y: 4.75, w: RIGHT - 6.0, h: 1.4 });
}
{
  const s = content('Luồng cực đại bằng lát cắt nhỏ nhất', 'Mọi lát cắt đều là chặn trên của mọi luồng: lượng đi từ s đến t phải đi qua các cung từ S sang T. Định lý Ford–Fulkerson (1956): dấu bằng xảy ra. Trong hình: luồng giá trị 13 làm bão hòa đúng hai cung của lát cắt nhỏ nhất, nên không thể tăng thêm.');
  text(s, [{ t: '**Bài toán luồng cực đại**: cho một mạng, tìm luồng có giá trị lớn nhất.', color: C.text1, after: 14 },
    { t: 'Với mọi luồng f và mọi lát cắt (S, T): **|f| ≤ c(S, T)**.', bullet: true, after: 10 }, { t: '**Định lý**: giá trị của luồng cực đại **bằng** khả năng thông qua của lát cắt nhỏ nhất.', bullet: true, after: 10 },
    { t: 'Tìm được luồng f và lát cắt (S, T) có |f| = c(S, T) thì f là cực đại.', bullet: true, after: 16 }, { t: 'Trong hình: |f| = 6 + 7 = **13** = c(S, T)', size: 20, color: C.text1 }], { x: MX, y: TOP, w: 5.7, h: 4.7 });
  net(s, N, 7.0, TOP + 0.55, 1.35, { f: FN.f, S: FN.S });
  cap(s, 'Luồng cực đại. Hai cung màu cam của lát cắt đều bão hòa', 6.6, 5.35, 6.0);
}

// ================= Ford–Fulkerson
sec('Thuật toán Ford–Fulkerson');
divider('MỤC 8.5 – 8.6', 'Thuật toán Ford–Fulkerson', 'Tăng luồng dần theo các đường tăng luồng');
{
  const s = content('Vì sao không thể chỉ thêm dần luồng', 'Mọi cung có khả năng thông qua 1. Hình trái: sau khi gửi 1 đơn vị theo s → a → b → t, mọi đường từ s đến t đều có cung bão hòa, nên không thêm được nữa dù luồng cực đại là 2. Nguyên nhân: lựa chọn đầu tiên không tốt và không có cách sửa lại. Ford–Fulkerson cho phép rút bớt luồng đã gửi.');
  const stuck = flowOf(D, [1, 0, 1, 0, 1]);
  net(s, D, MX + 0.7, TOP + 0.45, 1.15, { f: stuck });
  text(s, [{ t: 'Bị kẹt: |f| = 1', size: 18, bold: true, color: C.accent2, align: 'center', head: true, after: 4 }, { t: 'Mọi đường từ s đến t đều có cung bão hòa', size: 14, align: 'center' }], { x: MX, y: 4.75, w: 4.9, h: 0.9 });
  net(s, D, 7.3 + 0.7, TOP + 0.45, 1.15, { f: FD.f });
  text(s, [{ t: 'Luồng cực đại: |f| = 2', size: 18, bold: true, color: C.accent3, align: 'center', head: true, after: 4 }, { t: 'Không dùng cung (a, b)', size: 14, align: 'center' }], { x: 7.3, y: 4.75, w: 4.9, h: 0.9 });
  text(s, [{ t: 'Cần một cách **rút bớt** luồng đã gửi trên cung (a, b) để chuyển sang hướng khác.', size: 18, align: 'center', color: C.text1 }], { x: MX, y: 5.85, w: RIGHT - MX, h: 0.5 });
}
{
  const s = content('Đường tăng luồng', 'Đường tăng luồng là đường đi từ s đến t mà mỗi bước là cung xuôi chưa bão hòa hoặc cung ngược đang có luồng. Trong hình: s → b là cung xuôi, b ⇠ a đi ngược cung (a, b) nghĩa là rút 1 đơn vị khỏi nó, a → t là cung xuôi. Kết quả: luồng tăng từ 1 lên 2.');
  const w = 5.9;
  card(s, [{ t: 'Cung xuôi', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Đi theo cung (u, v) **chưa bão hòa**. Thêm được tối đa c(u, v) – f(u, v).', size: 18 }], { x: MX, y: TOP, w, h: 1.55 }, { pad: 0.28 });
  card(s, [{ t: 'Cung ngược', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Đi ngược cung (v, u) **đang có luồng**. Rút bớt được tối đa f(v, u).', size: 18 }], { x: MX, y: 3.6, w, h: 1.55 }, { pad: 0.28 });
  text(s, [{ t: '**Thuật toán**: bắt đầu từ luồng bằng 0. Còn đường tăng luồng thì tăng luồng theo đường đó. Khi không còn, luồng đã cực đại.', size: 18, color: C.text1 }], { x: MX, y: 5.35, w, h: 1.1 });
  const stuck = flowOf(D, [1, 0, 1, 0, 1]), on = { 's>b': 'g', 'a>b': 'o', 'a>t': 'g' };
  net(s, D, 7.9, TOP + 0.45, 1.2, { f: stuck, hot: (u, v) => on[key(u, v)] });
  text(s, [{ t: 'Đường tăng luồng: s → b ⇠ a → t', size: 18, bold: true, color: C.text1, align: 'center', head: true, after: 4 }, { t: 'Màu cam: đi ngược cung (a, b), rút 1 đơn vị khỏi nó', size: 14, align: 'center' }], { x: 7.2, y: 4.85, w: 5.5, h: 0.9 });
}
{
  const s = content('Tìm đường tăng luồng bằng cách gán nhãn', 'Cách giải tay. Nhãn của v gồm: đến từ đỉnh nào (dấu + là cung xuôi, dấu – là cung ngược) và ε(v), lượng lớn nhất đưa thêm được từ s đến v. Khi dừng, các đỉnh có nhãn tạo thành tập S của lát cắt nhỏ nhất.');
  table(s, [['Cách đến v từ u', 'Điều kiện', 'Nhãn của v'], ['Cung xuôi (u, v)', 'f(u, v) < c(u, v)', '(+u, min(ε(u), c(u, v) – f(u, v)))'], ['Cung ngược (v, u)', 'f(v, u) > 0', '(–u, min(ε(u), f(v, u)))']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.3, 3.3, 5.53], rowH: 0.52 }, { size: 17 });
  const w = (RIGHT - MX - 1.2) / 4;
  [['Bước 1', 'Xóa nhãn cũ. Gán nhãn (–, ∞) cho s.', C.accent1], ['Bước 2', 'Từ đỉnh đã có nhãn, gán nhãn cho các đỉnh kề chưa có nhãn, đến khi t có nhãn.', C.accent1], ['Bước 3', 't **không có nhãn**: dừng, f là luồng cực đại.', C.accent3], ['Bước 4', 't có nhãn: δ = ε(t). Lần ngược từ t về s: dấu + thì **tăng** δ, dấu – thì **giảm** δ.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 20, bold: true, color: col, head: true, after: 8 }, { t, size: 16 }], { x: MX + i * (w + 0.4), y: 3.75, w, h: 2.4 }, { pad: 0.24 }));
}
{
  const s = content('Ví dụ: các vòng gán nhãn', 'Tìm đường bằng BFS, xét đỉnh kề theo thứ tự s, a, b, c, d, t, dừng ngay khi t có nhãn. Vòng 2: (a, c) đã bão hòa nên c nhận nhãn từ d. Vòng 3: (d, t) đã bão hòa nên phải vòng qua c. Vòng 4: chỉ s, a, b có nhãn, nên dừng.');
  table(s, [['Vòng', 'a', 'b', 'c', 'd', 't', 'Đường tăng luồng', 'δ', '|f|'], ...FN.rounds.map((r, i) => [String(i + 1), ...r.cells.map(c => c || ' '), r.path, String(r.delta), { t: String(r.total), bold: true, color: C.text1 }])],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [0.8, 1.3, 1.3, 1.3, 1.3, 1.3, 3.2, 0.7, 0.93], rowH: 0.52 }, { size: 16 });
  net(s, N, MX + 0.2, 4.95, 0.72, { r: 0.2 });
  text(s, [{ t: '**Vòng 2**: (a, c) đã bão hòa, nên c nhận nhãn từ d.', bullet: true, after: 8 }, { t: '**Vòng 3**: (d, t) đã bão hòa, nên phải vòng qua c.', bullet: true, after: 8 }, { t: '**Vòng 4**: t không có nhãn. Luồng cực đại là **13**.', bullet: true }], { x: 5.2, y: 4.85, w: RIGHT - 5.2, h: 1.7 });
}
{
  const s = content('Ví dụ: luồng sau mỗi vòng và lát cắt nhỏ nhất', 'Ở vòng cuối, các đỉnh có nhãn là s, a, b: đó chính là tập S của lát cắt nhỏ nhất. Hai cung (a, c) và (b, d) đi từ S sang T đều bão hòa, và 6 + 7 = 13 đúng bằng giá trị luồng. Thuật toán cho cả luồng cực đại lẫn lát cắt nhỏ nhất.');
  table(s, [['Cung', ...N.arcs.map(([u, v]) => `(${u}, ${v})`)], ['Khả năng thông qua', ...N.arcs.map(a => String(a[2]))], ...FN.flows.map((f, i) => ['Sau vòng ' + (i + 1), ...N.arcs.map(([u, v, c]) => (f[key(u, v)] === c ? { t: String(c), bold: true, fill: 'FCE9DF', color: C.text1 } : String(f[key(u, v)])))])],
    { x: MX, y: TOP, w: 7.0, colW: [2.2, ...Array(8).fill(0.6)], rowH: 0.5 }, { size: 15, headCol: true, align: 'center', margin: [0.03, 0.04, 0.03, 0.04] });
  text(s, [{ t: 'Ô nền cam: cung bão hòa.', size: 14 }], { x: MX, y: 4.45, w: 7.0, h: 0.3 });
  text(s, [{ t: 'Vòng 4 chỉ gán được nhãn cho s, a, b: **S = {s, a, b}**.', bullet: true, after: 8 }, { t: 'c(S, T) = 6 + 7 = 13 = |f|: luồng đã cực đại.', bullet: true }], { x: MX, y: 4.9, w: 7.0, h: 1.3 });
  net(s, N, 8.2, TOP + 0.6, 1.0, { f: FN.f, S: FN.S, r: 0.24 });
  cap(s, 'Luồng cực đại 13 và lát cắt nhỏ nhất', 8.0, 4.75, 4.7);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: tìm luồng cực đại (đáp án)' : 'Bài tập: tìm luồng cực đại',
    answer ? 'Luồng cực đại 5. Vòng 4 không gán được nhãn nào ngoài s, nên S = {s}: lát cắt nhỏ nhất gồm hai cung (s, a) và (s, b), 3 + 2 = 5.' : 'Cho lớp làm 10 phút: gán nhãn theo BFS, xét đỉnh kề theo thứ tự a, b, t. Sau khi tìm được luồng cực đại, yêu cầu chỉ ra lát cắt nhỏ nhất. Slide sau là đáp án.');
  net(s, X, MX + 0.5, TOP + 0.45, 1.1, answer ? { f: FX.f, S: FX.S } : {});
  cap(s, answer ? 'Luồng cực đại và lát cắt nhỏ nhất S = {s}' : 'Số trên mỗi cung là khả năng thông qua', MX, 4.65, 4.3);
  table(s, [['Vòng', 'a', 'b', 't', 'Đường tăng luồng', 'δ', '|f|'], ...FX.rounds.map((r, i) => [String(i + 1), ...(answer ? [...r.cells.map(c => c || ' '), r.path, String(r.delta), { t: String(r.total), bold: true, color: C.text1 }] : Array(6).fill(' '))])],
    { x: 5.5, y: TOP, w: RIGHT - 5.5, colW: [0.85, 1.0, 1.0, 1.0, RIGHT - 5.5 - 5.1, 0.55, 0.7], rowH: 0.52 }, { size: 16 });
  if (answer) text(s, [{ t: 'Luồng cực đại: **5**.', bullet: true, after: 8 }, { t: 'Vòng 4: không gán được nhãn cho đỉnh nào, nên S = {s}, c(S, T) = 3 + 2 = 5.', bullet: true }], { x: 5.5, y: 4.95, w: RIGHT - 5.5, h: 1.4 });
}
{
  const s = content('Nên chọn đường nào: thuật toán Edmonds–Karp', 'Ford–Fulkerson không quy định cách tìm đường. Chọn đường không tốt có thể rất chậm: trong hình, nếu luân phiên chọn s → a → b → t và s → b ⇠ a → t thì mỗi lần chỉ tăng được 1, phải lặp 2000 lần. Dùng BFS (đường ít cung nhất) chỉ cần 2 lần. Cận O(V · E) vòng của Edmonds–Karp chỉ nêu, không chứng minh.');
  const BIG = { V: D.V, pos: DPOS, arcs: [['s', 'a', 1000], ['s', 'b', 1000], ['a', 'b', 1], ['a', 't', 1000], ['b', 't', 1000]] };
  net(s, BIG, MX + 0.5, TOP + 0.45, 1.15);
  cap(s, 'Chọn đường không tốt: 2000 vòng lặp', MX, 4.7, 4.5);
  text(s, [{ t: 'Luân phiên chọn s → a → b → t và s → b ⇠ a → t: mỗi vòng chỉ tăng được **1**.', bullet: true, after: 10 }, { t: 'Dùng **BFS**: chọn s → a → t rồi s → b → t, xong sau **2** vòng.', bullet: true, after: 10 },
    { t: '**Edmonds–Karp** là Ford–Fulkerson tìm đường bằng BFS: luôn chọn đường tăng luồng có ít cung nhất.', bullet: true }], { x: 5.6, y: TOP, w: RIGHT - 5.6, h: 2.6 });
  table(s, [['Cách tìm đường', 'Số vòng tối đa', 'Tổng thời gian'], ['Bất kỳ (khả năng thông qua nguyên)', 'Giá trị luồng cực đại', 'O(E · |f|)'], ['BFS (Edmonds–Karp)', 'O(V · E)', 'O(V · E²)']], { x: 5.6, y: 4.5, w: RIGHT - 5.6, colW: [3.3, 2.1, RIGHT - 5.6 - 5.4], rowH: 0.52 }, { size: 15 });
}

// ================= Cài đặt
sec('Cài đặt');
{
  const s = content('Cài đặt (1): tìm đường tăng luồng bằng BFS', 'Ma trận r là mạng thặng dư: r[u, v] là lượng còn đưa thêm được từ u sang v, gồm cả phần còn trống của cung xuôi và phần rút lại được của cung ngược. Nhờ vậy BFS không cần phân biệt cung xuôi với cung ngược. Mảng pre thay cho phần "đến từ đâu" của nhãn.');
  code(s, ['// Tìm đường từ s đến t trong mạng thặng dư r', 'static int[] FindPath(int[,] r, int s, int t)', '{', '    int n = r.GetLength(0);', '    int[] pre = new int[n];', '    Array.Fill(pre, -1);', '    pre[s] = s;', '    var q = new Queue<int>();', '    q.Enqueue(s);', '    while (q.Count > 0 && pre[t] == -1)', '    {', '        int u = q.Dequeue();',
    '        for (int v = 0; v < n; v++)', '            if (pre[v] == -1 && r[u, v] > 0)', '            {', '                pre[v] = u;', '                q.Enqueue(v);', '            }', '    }', '    return pre;    // pre[t] == -1: không có đường', '}'], { x: MX, y: TOP - 0.2, w: 7.3, h: 5.15 }, { size: 14 });
  text(s, [{ t: 'Mạng thặng dư r', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'r[u, v] là lượng còn đưa thêm được từ u sang v. Ban đầu r = c.', size: 16, after: 16 },
    { t: 'Cung ngược', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Gửi δ qua (u, v) thì r[v, u] tăng δ: đó là lượng có thể rút lại.', size: 16, after: 16 },
    { t: 'Mảng pre', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Thay cho phần "đến từ đâu" của nhãn.', size: 16 }], { x: 8.2, y: TOP, w: RIGHT - 8.2, h: 4.6 });
}
{
  const s = content('Cài đặt (2): tăng luồng đến khi hết đường', 'Hàm trả về giá trị luồng cực đại. Luồng trên cung (u, v) của mạng gốc là c[u, v] – r[u, v]. Sau khi hàm dừng, chạy FindPath thêm một lần: các đỉnh có pre khác -1 tạo thành tập S của lát cắt nhỏ nhất. Bài 30 trong repo có bản đầy đủ lưu riêng ma trận luồng f.');
  code(s, ['static int MaxFlow(int[,] c, int s, int t)', '{', '    int[,] r = (int[,])c.Clone();    // mạng thặng dư', '    int total = 0;', '    while (true)', '    {', '        int[] pre = FindPath(r, s, t);', '        if (pre[t] == -1) return total;', '        int d = int.MaxValue;         // δ của đường', '        for (int v = t; v != s; v = pre[v])', '            d = Math.Min(d, r[pre[v], v]);',
    '        for (int v = t; v != s; v = pre[v])', '        {', '            r[pre[v], v] -= d;', '            r[v, pre[v]] += d;', '        }', '        total += d;', '    }', '}'], { x: MX, y: TOP - 0.15, w: 7.3, h: 4.75 }, { size: 14 });
  text(s, [{ t: 'Kết quả', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Giá trị luồng cực đại. Luồng trên cung (u, v) là c[u, v] – r[u, v].', size: 16, after: 16 },
    { t: 'Lát cắt nhỏ nhất', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Gọi FindPath lần cuối: các đỉnh có pre khác -1 tạo thành S.', size: 16, after: 16 },
    { t: 'Độ phức tạp', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Với ma trận: mỗi vòng O(V²), tổng O(V³ · E).', size: 16 }], { x: 8.2, y: TOP, w: RIGHT - 8.2, h: 4.6 });
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Trong mạng ví dụ, tăng khả năng thông qua của cung (s, a) từ 10 lên 100. Luồng cực đại thay đổi thế nào?', { placeholder: 'title' });
  text(s, [{ t: answer ? 'Không đổi: vẫn là 13' : '?', size: 54, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Cung (s, a) không nằm trên lát cắt nhỏ nhất S = {s, a, b}. Chỗ hẹp nhất vẫn là hai cung (a, c) và (b, d), tổng 6 + 7 = 13. Muốn tăng luồng phải mở rộng cung nằm trên lát cắt nhỏ nhất.' : 'Gợi ý: chỗ hẹp nhất của mạng nằm ở đâu?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.9, w: 10.4, h: 2.4 });
  s.addNotes(answer ? 'Hỏi tiếp: còn nếu tăng (a, c) từ 6 lên 10? Luồng chỉ tăng lên 14, vì chỗ hẹp nhất chuyển sang lát cắt {s, a, b, c, d} có khả năng thông qua 9 + 5 = 14.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Demo từng bước trong repo: các thư mục 28, 29, 30. Đáp án bài tập về nhà: luồng cực đại 14, lát cắt nhỏ nhất S = {s, a, b, c, d}. Tuần sau ôn tập: mang theo bài ôn tập đồ thị A đến I.');
  text(s, ['**Mạng**: đồ thị có hướng với đỉnh phát s, đỉnh thu t, mỗi cung có khả năng thông qua.', '**Lát cắt (S, T)**: s ∈ S, t ∈ T; chỉ tính các cung từ S sang T.', '**Luồng**: không vượt khả năng thông qua, và cân bằng tại mọi đỉnh trung gian.', '**Luồng cực đại = lát cắt nhỏ nhất**.',
    '**Ford–Fulkerson**: còn đường tăng luồng (cung xuôi chưa bão hòa, cung ngược có luồng) thì tăng tiếp.', 'Tìm đường bằng BFS (Edmonds–Karp): O(V · E²).'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Trong mạng ví dụ, đổi c(a, c) từ 6 thành **10**. Tìm luồng cực đại và lát cắt nhỏ nhất mới bằng cách gán nhãn.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Ôn tập và giải đáp thắc mắc.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}
// Đáp án bài tập về nhà nêu trong ghi chú
{ const N2 = { ...N, arcs: N.arcs.map(a => (a[0] === 'a' && a[1] === 'c' ? ['a', 'c', 10] : a)) }, r = fordFulkerson(N2); assert.deepStrictEqual([r.max, r.S.join()], [14, 's,a,b,c,d']); }

const out = path.join(__dirname, '..', 'week-11.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
