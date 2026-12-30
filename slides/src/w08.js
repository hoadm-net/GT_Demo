// Tuần 8 – Chương 6 (6.2.2 – 6.2.5). Thuật toán Kruskal và thuật toán Prim
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 8 · Thuật toán Kruskal và Prim';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 8: Thuật toán Kruskal và Prim', footer: FOOT, eyebrow: 'CHƯƠNG 6 · CÂY KHUNG VÀ CÂY KHUNG NHỎ NHẤT', author: 'Đinh Minh Hòa' });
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
const HOT = 'E7F1FB';

// ---- Các đồ thị của buổi học. Danh sách cạnh của L đã xếp theo đúng thứ tự trong bài giảng trên lớp
const L = { names: 'abcdefg'.split(''), pos: { a: [40, 170], b: [190, 40], c: [450, 40], d: [580, 170], e: [450, 300], f: [190, 300], g: [330, 170] },
  edges: [['f', 'g', 2], ['b', 'g', 3], ['d', 'e', 4], ['a', 'b', 5], ['a', 'f', 8], ['b', 'f', 10], ['e', 'g', 12], ['d', 'g', 14], ['b', 'c', 16], ['e', 'f', 18], ['c', 'd', 26], ['c', 'g', 30]] };
// X: đồ thị bài tập, lấy từ bài 21 – 23 của repo
const X = { names: '012345'.split(''), pos: { 0: [40, 40], 1: [240, 40], 2: [440, 40], 4: [140, 230], 5: [340, 230], 3: [540, 230] },
  edges: [['0', '1', 4], ['0', '4', 3], ['1', '2', 6], ['1', '4', 1], ['2', '3', 2], ['2', '5', 5], ['3', '5', 7], ['4', '5', 8]] };
const same = (e, u, v) => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u);
const join = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1]);

// Kruskal: ghi quyết định cho từng cạnh theo mẫu trên lớp, kèm mảng nhãn sau mỗi lần chọn
function kruskal(g) {
  const n = g.names.length, sorted = [...g.edges].sort((x, y) => x[2] - y[2]), T = [], rows = [];
  const label = Object.fromEntries(g.names.map(v => [v, v])), labels = [['Ban đầu', ...g.names.map(v => label[v])]];
  const pathIn = (u, v, seen = new Set([u])) => {          // các cạnh đã chọn trên đường đi từ u đến v
    if (u === v) return [];
    for (let i = 0; i < T.length; i++) for (const [a, b] of [[T[i][0], T[i][1]], [T[i][1], T[i][0]]])
      if (a === u && !seen.has(b)) { seen.add(b); const rest = pathIn(b, v, seen); if (rest) return [i + 1, ...rest]; }
    return null;
  };
  for (const [u, v, w] of sorted) {
    const name = `(${u}, ${v}, ${w})`;
    if (T.length === n - 1) { rows.push([name, '']); continue; }
    if (label[u] === label[v]) { rows.push([name, 'Không chọn vì tạo thành chu trình với các cạnh ' + join(pathIn(u, v).sort((x, y) => x - y).map(i => `(${i})`))]); continue; }
    const old = label[v], changed = g.names.filter(x => label[x] === old);
    for (const x of changed) label[x] = label[u];
    T.push([u, v, w]);
    labels.push([`(${u}, ${v})`, ...g.names.map(x => (changed.includes(x) ? { t: label[x], fill: HOT, bold: true, color: C.text1 } : label[x]))]);
    rows.push([name, { t: `Chọn (${T.length})` + (T.length === n - 1 ? `. Đã chọn đủ ${n - 1} cạnh nên dừng thuật toán` : ''), bold: true, color: C.accent1 }]);
  }
  return { rows, T, labels, total: T.reduce((a, e) => a + e[2], 0) };
}
// Prim: bảng theo mẫu trên lớp
function prim(g, s) {
  const adj = Object.fromEntries(g.names.map(v => [v, []]));
  for (const [u, v, w] of g.edges) { adj[u].push([v, w]); adj[v].push([u, w]); }
  for (const v of g.names) adj[v].sort((x, y) => (x[0] < y[0] ? -1 : 1));
  const inT = [s], T = [], fmt = e => `(${e[0]},${e[1]},${e[2]})`;
  let cand = adj[s].map(([v, w]) => [s, v, w]);
  const rows = [['Khởi tạo', '-', '-', s, '∅']];
  for (let k = 1; inT.length < g.names.length; k++) {
    const best = cand.reduce((m, e) => (e[2] < m[2] ? e : m));
    const shown = cand.map(fmt).join('; ');
    T.push(best); inT.push(best[1]);
    rows.push([String(k), shown, { t: fmt(best), bold: true, color: C.accent1 }, inT.join(', '), T.map(fmt).join('; ')]);
    cand = cand.filter(e => e[1] !== best[1]).concat(adj[best[1]].filter(([v]) => !inT.includes(v)).map(([v, w]) => [best[1], v, w]));
  }
  return { rows, T, total: T.reduce((a, e) => a + e[2], 0) };
}
const flat = r => r.map(c => (typeof c === 'string' ? c : c.t));
const KL = kruskal(L), KX = kruskal(X), PL = prim(L, 'd'), PX = prim(X, '0');
// Đối chiếu với bài giảng trên lớp (đồ thị a..g) và với bài 22, 23 của repo
assert.deepStrictEqual(flat(KL.rows[4]), ['(a, f, 8)', 'Không chọn vì tạo thành chu trình với các cạnh (1), (2) và (4)']);
assert.deepStrictEqual(flat(KL.rows[5]), ['(b, f, 10)', 'Không chọn vì tạo thành chu trình với các cạnh (1) và (2)']);
assert.deepStrictEqual(flat(KL.rows[7]), ['(d, g, 14)', 'Không chọn vì tạo thành chu trình với các cạnh (3) và (5)']);
assert.deepStrictEqual(flat(KL.rows[8]), ['(b, c, 16)', 'Chọn (6). Đã chọn đủ 6 cạnh nên dừng thuật toán']);
assert.strictEqual(KL.total, 42); assert.strictEqual(PL.total, 42);
assert.deepStrictEqual(flat(PL.rows[1]), ['1', '(d,c,26); (d,e,4); (d,g,14)', '(d,e,4)', 'd, e', '(d,e,4)']);
assert.deepStrictEqual(flat(PL.rows[3]), ['3', '(d,c,26); (e,f,18); (g,b,3); (g,c,30); (g,f,2)', '(g,f,2)', 'd, e, g, f', '(d,e,4); (e,g,12); (g,f,2)']);
assert.deepStrictEqual(flat(PL.rows[5]), ['5', '(d,c,26); (g,c,30); (f,a,8); (b,a,5); (b,c,16)', '(b,a,5)', 'd, e, g, f, b, a', '(d,e,4); (e,g,12); (g,f,2); (g,b,3); (b,a,5)']);
assert.deepStrictEqual(flat(PL.rows[6]).slice(0, 3), ['6', '(d,c,26); (g,c,30); (b,c,16)', '(b,c,16)']);
assert.deepStrictEqual(flat(KX.rows[3]), ['(0, 1, 4)', 'Không chọn vì tạo thành chu trình với các cạnh (1) và (3)']);
assert.strictEqual(KX.total, 17); assert.strictEqual(PX.total, 17);
assert.deepStrictEqual(flat(PX.rows[2]), ['2', '(0,1,4); (4,1,1); (4,5,8)', '(4,1,1)', '0, 4, 1', '(0,4,3); (4,1,1)']);
assert.deepStrictEqual(flat(PX.rows[5]).slice(0, 3), ['5', '(4,5,8); (2,5,5); (3,5,7)', '(2,5,5)']);

const draw = (s, g, T, x, y, z, o = {}, k = 'b') => graph(s, g.pos, g.edges.map(([u, v, w]) => [u, v, { w, ...(T && T.some(e => same(e, u, v)) ? { k } : {}), ...(o.style ? o.style(u, v) : {}) }]), { x, y, z, r: o.r, kinds: o.kinds, lab: o.lab });
const TW = 8.3, TX = RIGHT - TW;
const small = (s, g, T, o = {}) => draw(s, g, T, MX + 0.05, TOP + 0.3, g === L ? 0.78 : 0.86, { r: 0.2, lab: 0.85, ...o });
function kTable(s, r, blank) {
  const body = r.rows.map(row => (blank ? [row[0], ' '] : row));
  table(s, [['Bước 1: danh sách cạnh xếp tăng dần theo trọng số', 'Bước 2: lần lượt chọn cạnh không tạo thành chu trình'], ...body], { x: TX, y: TOP - 0.1, w: TW, colW: [2.7, TW - 2.7], rowH: 0.33 }, { size: 14, margin: [0.03, 0.08, 0.03, 0.08] });
}
function pTable(s, r, blank) {
  const body = r.rows.map((row, i) => (blank && i > 0 ? row.map((c, j) => (j === 0 ? c : ' ')) : row));
  table(s, [['Lần lặp', 'Các cạnh được xét', 'Cạnh được chọn', 'Các đỉnh v ∈ T', 'T'], ...body], { x: TX, y: TOP - 0.1, w: TW, colW: [0.9, 2.65, 1.15, 1.35, 2.25], rowH: 0.36 }, { size: 14, margin: [0.03, 0.06, 0.03, 0.06] });
}

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 8', { placeholder: 'eyebrow' });
  s.addText('Thuật toán\nKruskal và Prim', { placeholder: 'title' });
  s.addText('Chương 6, mục 6.2: hai thuật toán tìm cây khung nhỏ nhất', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, L.pos, L.edges.map(([u, v]) => [u, v]), { x: 7.9, y: 2.3, z: 1.0, dark: true });
  s.addNotes('Buổi 8, 3 tiết. Nhắc lại tuần 7: cây khung có n – 1 cạnh; DFS và BFS tìm được cây khung nhưng không quan tâm đến trọng số. Hôm nay: tìm cây khung có tổng trọng số nhỏ nhất.');
}
{
  const s = content('Nội dung buổi học', 'Hai thuật toán cùng giải một bài toán và cùng là tham lam. Kruskal nhìn cả đồ thị và chọn theo cạnh. Prim mở rộng dần một cây từ một đỉnh.');
  const items = [['6.2.2', 'Thuật toán Kruskal', 'Chọn cạnh nhỏ nhất trong cả đồ thị, miễn là không tạo chu trình'], ['6.2.3', 'Cài đặt Kruskal', 'Kiểm tra chu trình bằng cách gán nhãn các đỉnh'],
    ['6.2.4', 'Thuật toán Prim', 'Từ một đỉnh, mỗi lần nối thêm đỉnh gần cây nhất'], ['6.2.5', 'Cài đặt Prim', 'Chọn cạnh nhỏ nhất đi từ cây ra ngoài; so sánh với Kruskal']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn giải tay được cả hai thuật toán bằng bảng, cài đặt được bằng C#, và biết hai thuật toán khác nhau ở đâu.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}
{
  const s = content('Nhắc lại: bài toán cây khung nhỏ nhất', 'Đồ thị này dùng cho cả hai ví dụ hôm nay. 7 đỉnh nên cây khung có 6 cạnh. Hỏi lớp: thử đoán vài cạnh chắc chắn nằm trong cây khung nhỏ nhất. Cạnh nhỏ nhất (f, g, 2) luôn nằm trong đó.');
  text(s, [{ t: 'Cho đồ thị vô hướng, liên thông, có trọng số.', bullet: true, after: 12 },
    { t: 'Tìm một **cây khung** có **tổng trọng số nhỏ nhất**.', bullet: true, after: 12 },
    { t: 'Đồ thị n đỉnh: cây khung có đúng **n – 1 cạnh**.', bullet: true, after: 18 },
    { t: 'Đồ thị bên có 7 đỉnh và 12 cạnh. Cần chọn ra **6 cạnh** nối được cả 7 đỉnh, với tổng trọng số nhỏ nhất.', color: C.text1 }], { x: MX, y: TOP, w: 6.0, h: 4.0 });
  draw(s, L, null, 7.3, TOP + 0.3, 1.25);
  cap(s, 'Đồ thị G: 7 đỉnh, 12 cạnh', 7.3, 5.4, 5.3);
}

// ================= Kruskal
sec('Thuật toán Kruskal');
divider('MỤC 6.2.2 – 6.2.3', 'Thuật toán Kruskal', 'Lần lượt chọn cạnh nhỏ nhất trong toàn bộ đồ thị');
{
  const s = content('Ý tưởng của thuật toán Kruskal', 'Tham lam: luôn lấy cạnh rẻ nhất còn lại, miễn là nó không tạo chu trình với các cạnh đã chọn. Trong lúc chạy, các cạnh đã chọn tạo thành một rừng; mỗi cạnh được chọn nối hai cây của rừng thành một. Khi đủ n – 1 cạnh thì rừng trở thành một cây khung.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['1. Sắp xếp', 'Sắp xếp tất cả các cạnh theo thứ tự **tăng dần** của trọng số.', C.accent1],
    ['2. Chọn cạnh', 'Lần lượt xét từng cạnh trong danh sách. **Chọn** cạnh đó nếu nó **không tạo thành chu trình** với các cạnh đã chọn.', C.accent3],
    ['3. Dừng', 'Dừng khi đã chọn đủ **n – 1 cạnh**. Các cạnh được chọn tạo thành cây khung nhỏ nhất.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.0 }, { pad: 0.3 }));
  text(s, [{ t: 'Kruskal là một thuật toán **tham lam** (greedy): mỗi bước lấy cạnh nhỏ nhất còn dùng được.', size: 20, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 0.9 });
}
{
  const s = content('Ví dụ: thuật toán Kruskal', 'Mẫu bảng trên lớp. Số trong ngoặc sau chữ "Chọn" là thứ tự cạnh được chọn. Cạnh (a, f, 8) bị loại vì a và f đã nối với nhau qua các cạnh (4) a–b, (2) b–g, (1) g–f. Ba cạnh cuối không cần xét vì đã đủ 6 cạnh.');
  small(s, L, KL.T);
  cap(s, 'Màu xanh: các cạnh được chọn', MX, 4.1, 3.6);
  text(s, [{ t: 'Tổng trọng số:', size: 16, after: 4 }, { t: KL.T.map(e => e[2]).join(' + ') + ' = ' + KL.total, size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.6, w: 3.6, h: 0.9 });
  kTable(s, KL, false);
}
{
  const s = content('Vì sao cạnh (a, f, 8) không được chọn', 'Kiểm tra bằng mắt khi giải tay: cạnh (u, v) tạo chu trình khi các cạnh đã chọn đã nối được u với v. Ở đây a và f đã nối với nhau qua b và g, nên thêm (a, f) sẽ tạo chu trình a, b, g, f, a. Khi cài đặt, máy tính cần một cách khác để biết hai đỉnh đã liên thông chưa.');
  text(s, [{ t: 'Khi xét cạnh (a, f, 8), đã chọn bốn cạnh:', color: C.text1, after: 8 },
    { t: '(1) (f, g, 2)', bullet: true, after: 4 }, { t: '(2) (b, g, 3)', bullet: true, after: 4 }, { t: '(3) (d, e, 4)', bullet: true, after: 4 }, { t: '(4) (a, b, 5)', bullet: true, after: 14 },
    { t: 'Đỉnh a và f **đã liên thông** qua các cạnh (4), (2), (1).', after: 8 }, { t: 'Thêm cạnh (a, f) sẽ tạo chu trình {o:a, b, g, f, a}.', after: 14 },
    { t: 'Quy tắc: cạnh (u, v) tạo chu trình **khi và chỉ khi** u và v đã liên thông qua các cạnh đã chọn.', color: C.text1 }], { x: MX, y: TOP, w: 6.2, h: 4.7 });
  const cyc = [['a', 'b'], ['b', 'g'], ['f', 'g']];
  draw(s, L, KL.T.slice(0, 4), 7.3, TOP + 0.3, 1.25, { style: (u, v) => (cyc.some(e => same(e, u, v)) || same(['a', 'f'], u, v) ? { k: 'o' } : {}) });
  cap(s, 'Màu cam: chu trình nếu thêm cạnh (a, f). Màu xanh: cạnh (d, e) đã chọn', 7.0, 5.4, 5.7);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: thuật toán Kruskal (đáp án)' : 'Bài tập: thuật toán Kruskal',
    answer ? 'Cây khung nhỏ nhất gồm 5 cạnh, tổng trọng số 17. Cạnh (0, 1, 4) bị loại vì tạo chu trình 0, 1, 4, 0 với các cạnh (1) và (3). Hai cạnh cuối không cần xét.' : 'Cho lớp làm 8 phút. Đồ thị có 6 đỉnh nên cần chọn 5 cạnh. Danh sách cạnh đã xếp sẵn ở cột trái. Slide sau là đáp án.');
  small(s, X, answer ? KX.T : null);
  cap(s, answer ? 'Màu xanh: cây khung nhỏ nhất' : 'Đồ thị 6 đỉnh, 8 cạnh', MX, 3.85, 3.6);
  if (answer) text(s, [{ t: 'Tổng trọng số:', size: 16, after: 4 }, { t: KX.T.map(e => e[2]).join(' + ') + ' = ' + KX.total, size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.35, w: 3.6, h: 0.9 });
  kTable(s, KX, !answer);
}
{
  const s = content('Mã giả và cách kiểm tra chu trình', 'Ba cách trong bài giảng: ma trận connected, mảng nhãn, và Disjoint Set Union. Cách 2 dễ cài đặt nhất và đủ cho bài thực hành. Disjoint Set Union nhanh hơn nhiều với đồ thị lớn; bài 22 trong repo có cài đặt đầy đủ.');
  code(s, ['Kruskal()', '    Sắp xếp các cạnh tăng dần theo trọng số', '    T = rỗng', '    Với mỗi cạnh (u, v) trong danh sách', '        Nếu (u, v) không tạo chu trình với T', '            Thêm cạnh (u, v) vào T', '            Nếu T đủ n – 1 cạnh thì dừng'], { x: MX, y: TOP, w: 6.4, h: 2.85 }, { size: 15 });
  text(s, [{ t: 'Độ phức tạp: **O(E log E)**, chủ yếu là bước sắp xếp các cạnh.', size: 18 }], { x: MX, y: 4.95, w: 6.4, h: 0.8 });
  card(s, [{ t: 'Kiểm tra chu trình bằng nhãn', size: 20, bold: true, color: C.accent1, head: true, after: 10 },
    { t: 'Mỗi đỉnh có một **nhãn**. Các đỉnh cùng một thành phần liên thông có nhãn giống nhau.', size: 17, bullet: true, after: 8 },
    { t: 'Lúc đầu mỗi đỉnh một nhãn riêng.', size: 17, bullet: true, after: 8 },
    { t: 'Cạnh (u, v) tạo chu trình khi **nhãn của u bằng nhãn của v**.', size: 17, bullet: true, after: 8 },
    { t: 'Khi chọn cạnh (u, v): đổi mọi đỉnh có nhãn của v thành nhãn của u.', size: 17, bullet: true }], { x: 7.4, y: TOP, w: RIGHT - 7.4, h: 4.4 });
}
{
  const s = content('Ví dụ: mảng nhãn khi chạy Kruskal', 'Ô nền xanh là các đỉnh vừa đổi nhãn. Khi chọn (b, g): g và f đang cùng nhãn f, nên cả hai đổi thành b. Khi xét (a, f, 8): nhãn của a và f đều là a, nên cạnh này tạo chu trình. Cuối cùng mọi đỉnh cùng một nhãn: đồ thị đã liên thông qua các cạnh được chọn.');
  small(s, L, KL.T);
  cap(s, 'Màu xanh: các cạnh được chọn', MX, 4.1, 3.6);
  table(s, [['Sau khi chọn', ...L.names], ...KL.labels], { x: TX, y: TOP, w: TW, colW: [2.0, ...Array(7).fill((TW - 2.0) / 7)], rowH: 0.42 }, { size: 16, headCol: true, align: 'center' });
  text(s, [{ t: 'Trước khi xét (a, f, 8): nhãn của a và f đều là **a**, nên cạnh này tạo chu trình và bị bỏ qua.', size: 16 }], { x: TX, y: 5.45, w: TW, h: 0.8 });
}
{
  const s = content('Cài đặt Kruskal bằng C#', 'Dùng danh sách cạnh. OrderBy cần using System.Linq và không làm thay đổi danh sách gốc. Mỗi lần chọn cạnh phải duyệt mảng nhãn mất O(V), tổng cộng O(V²) cho n – 1 lần chọn; với đồ thị lớn nên dùng Disjoint Set Union.');
  code(s, ['static List<(int U, int V, int W)> Kruskal(int n,', '    List<(int U, int V, int W)> edges)', '{', '    var tree = new List<(int U, int V, int W)>();', '    int[] label = new int[n];', '    for (int v = 0; v < n; v++) label[v] = v;', '    foreach (var e in edges.OrderBy(e => e.W))', '    {',
    '        // Cùng nhãn: cạnh này tạo chu trình', '        if (label[e.U] == label[e.V]) continue;', '        int old = label[e.V];', '        for (int v = 0; v < n; v++)', '            if (label[v] == old) label[v] = label[e.U];', '        tree.Add(e);', '        if (tree.Count == n - 1) break;', '    }', '    return tree;', '}'],
    { x: MX, y: TOP - 0.15, w: 8.0, h: 4.8 }, { size: 14 });
  text(s, [{ t: 'Sắp xếp', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'edges.OrderBy(e => e.W) cần using System.Linq.', size: 16, after: 16 },
    { t: 'Kiểm tra liên thông', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Nếu kết quả có ít hơn n – 1 cạnh thì đồ thị không liên thông.', size: 16, after: 16 },
    { t: 'Nhanh hơn', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Thay mảng nhãn bằng Disjoint Set Union (xem bài 22 trong repo).', size: 16 }], { x: 8.9, y: TOP, w: RIGHT - 8.9, h: 4.6 });
}

// ================= Prim
sec('Thuật toán Prim');
divider('MỤC 6.2.4 – 6.2.5', 'Thuật toán Prim', 'Mở rộng dần cây từ một đỉnh, mỗi lần thêm cạnh nhỏ nhất đi ra ngoài');
{
  const s = content('Ý tưởng của thuật toán Prim', 'Khác Kruskal: các cạnh đã chọn luôn tạo thành một cây liên thông, lớn dần từ đỉnh bắt đầu. Vì v nằm ngoài cây nên cạnh (u, v) không bao giờ tạo chu trình: không cần kiểm tra chu trình. Đỉnh bắt đầu chọn tùy ý, tổng trọng số của kết quả vẫn như nhau.');
  text(s, [{ t: 'Bắt đầu từ **một đỉnh bất kỳ**. Lần lượt chọn n – 1 đỉnh còn lại, ứng với n – 1 cạnh.', size: 22, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 0.9 });
  text(s, [{ t: 'Cạnh (u, v) được chọn khi thỏa cả ba điều kiện:', color: C.text1 }], { x: MX, y: 2.85, w: RIGHT - MX, h: 0.45 });
  const w = (RIGHT - MX - 0.8) / 3;
  [['(1)', '**u thuộc cây**: u là đỉnh đã được chọn.', C.accent1], ['(2)', '**v không thuộc cây**: v là đỉnh chưa được chọn.', C.accent3], ['(3)', 'Trọng số của (u, v) là **nhỏ nhất** trong các cạnh thỏa (1) và (2).', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 10 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: 3.45, w, h: 1.9 }, { pad: 0.3 }));
  text(s, [{ t: 'Prim cũng là thuật toán **tham lam**. Vì v nằm ngoài cây, cạnh được chọn không bao giờ tạo chu trình.', size: 18 }], { x: MX, y: 5.7, w: RIGHT - MX, h: 0.7 });
}
{
  const s = content('Ví dụ: thuật toán Prim từ đỉnh d', 'Mẫu bảng trên lớp. "Các cạnh được xét" là mọi cạnh nối một đỉnh trong cây với một đỉnh ngoài cây, ghi (u,v,w) với u trong cây. Sau mỗi lần lặp: bỏ các cạnh dẫn đến đỉnh vừa vào cây, rồi thêm các cạnh từ đỉnh đó đi ra ngoài. Kết quả giống Kruskal: tổng trọng số 42.');
  small(s, L, PL.T, { kinds: { d: 'o' } });
  cap(s, 'Bắt đầu từ đỉnh d', MX, 4.1, 3.6);
  text(s, [{ t: 'Tổng trọng số:', size: 16, after: 4 }, { t: PL.T.map(e => e[2]).join(' + ') + ' = ' + PL.total, size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.6, w: 3.6, h: 0.9 });
  pTable(s, PL, false);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: thuật toán Prim từ đỉnh 0 (đáp án)' : 'Bài tập: thuật toán Prim từ đỉnh 0',
    answer ? 'Kết quả là cùng một cây với bài tập Kruskal, tổng trọng số 17, nhưng thứ tự chọn cạnh khác: trọng số được chọn lần lượt là 3, 1, 6, 2, 5, không tăng dần. Ở lần lặp 2, cạnh (0,1,4) vẫn được xét nhưng thua (4,1,1).' : 'Cho lớp làm 10 phút. Đồ thị giống bài tập Kruskal. Hỏi trước: kết quả có giống bài tập Kruskal không? Slide sau là đáp án.');
  small(s, X, answer ? PX.T : null, { kinds: { 0: 'o' } });
  cap(s, 'Bắt đầu từ đỉnh 0', MX, 3.85, 3.6);
  if (answer) text(s, [{ t: 'Tổng trọng số:', size: 16, after: 4 }, { t: PX.T.map(e => e[2]).join(' + ') + ' = ' + PX.total, size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.35, w: 3.6, h: 0.9 });
  pTable(s, PX, !answer);
}
{
  const s = content('Mã giả của thuật toán Prim', 'Mã giả theo bài giảng trên lớp: mỗi lần lặp duyệt mọi cạnh đi từ cây ra ngoài để tìm cạnh nhỏ nhất. Cách cài đặt hiệu quả hơn lưu cho mỗi đỉnh ngoài cây cạnh nhỏ nhất nối nó với cây (mảng key), giống cách Dijkstra lưu dist.');
  code(s, ['Prim()', '    T = rỗng', '    Đưa một đỉnh bất kỳ vào cây', '    Lặp n – 1 lần', '        min = INF', '        Với mỗi đỉnh u thuộc cây', '            Với mỗi đỉnh v kề u và v không thuộc cây', '                Nếu w(u, v) < min', '                    min = w(u, v); ghi nhớ cạnh (u, v)',
    '        Thêm cạnh (u, v) đã ghi nhớ vào T', '        Đưa v vào cây'], { x: MX, y: TOP, w: 7.6, h: 4.2 }, { size: 15 });
  card(s, [{ t: 'Độ phức tạp', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Ma trận kề: **O(V²)**', size: 18, bullet: true, after: 6 }, { t: 'Heap nhị phân và danh sách kề: **O(E log V)**', size: 18, bullet: true }], { x: 8.6, y: TOP, w: RIGHT - 8.6, h: 2.3 });
  card(s, [{ t: 'Không cần kiểm tra chu trình', size: 20, bold: true, color: C.accent3, head: true, after: 8 }, { t: 'v luôn nằm ngoài cây nên cạnh (u, v) không thể tạo chu trình.', size: 18 }], { x: 8.6, y: 4.4, w: RIGHT - 8.6, h: 1.8 });
}
{
  const s = content('Cài đặt Prim bằng C#', 'key[v] là trọng số nhỏ nhất của một cạnh nối v với cây, pre[v] là đầu kia của cạnh đó. Code gần như giống hệt Dijkstra ở tuần 5; chỗ khác duy nhất là điều kiện cập nhật: Prim so sánh w với key[v], còn Dijkstra so sánh dist[u] + w với dist[v]. Hàm giả sử đồ thị liên thông.');
  code(s, ['static List<(int U, int V, int W)> Prim(', '    List<(int V, int W)>[] adj, int s)', '{', '    int n = adj.Length; int[] key = new int[n], pre = new int[n];', '    bool[] inTree = new bool[n];', '    Array.Fill(key, INF); Array.Fill(pre, -1); key[s] = 0;', '    var tree = new List<(int U, int V, int W)>();', '    for (int k = 0; k < n; k++)', '    {',
    '        int u = -1;', '        for (int v = 0; v < n; v++)', '            if (!inTree[v] && (u == -1 || key[v] < key[u])) u = v;', '        inTree[u] = true;', '        if (pre[u] != -1) tree.Add((pre[u], u, key[u]));', '        foreach (var (v, w) in adj[u])', '            if (!inTree[v] && w < key[v]) { key[v] = w; pre[v] = u; }', '    }', '    return tree;', '}'],
    { x: MX, y: TOP - 0.15, w: 8.3, h: 4.95 }, { size: 14 });
  text(s, [{ t: 'key[v]', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Trọng số nhỏ nhất của một cạnh nối v với cây.', size: 16, after: 16 },
    { t: 'Khác Dijkstra một dòng', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Prim: w < key[v]', size: 16, after: 4 }, { t: 'Dijkstra: dist[u] + w < dist[v]', size: 16 }], { x: 9.2, y: TOP, w: RIGHT - 9.2, h: 4.6 });
}

// ================= Tổng kết
sec('Tổng kết');
{
  const s = content('So sánh Kruskal và Prim', 'Cả hai cho cây khung có cùng tổng trọng số. Nếu các trọng số đôi một khác nhau thì cây khung nhỏ nhất là duy nhất, nên hai thuật toán cho cùng một cây. Kruskal hợp với đồ thị thưa và danh sách cạnh; Prim hợp với đồ thị dày.');
  table(s, [['', 'Kruskal', 'Prim'], ['**Cách chọn**', 'Cạnh nhỏ nhất trong cả đồ thị, không tạo chu trình', 'Cạnh nhỏ nhất đi từ cây ra ngoài'], ['**Trong lúc chạy**', 'Các cạnh đã chọn tạo thành một rừng', 'Các cạnh đã chọn luôn là một cây'], ['**Cần kiểm tra chu trình**', 'Có', 'Không'],
    ['**Cách biểu diễn hợp**', 'Danh sách cạnh', 'Danh sách kề hoặc ma trận kề'], ['**Độ phức tạp**', 'O(E log E)', 'O(V²), hoặc O(E log V) với heap'], ['**Kết quả**', { t: 'Cùng tổng trọng số nhỏ nhất', fill: 'E3F4E7', bold: true, color: C.text1 }, { t: 'Cùng tổng trọng số nhỏ nhất', fill: 'E3F4E7', bold: true, color: C.text1 }]],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.4, 4.36, 4.37], rowH: 0.6 }, { size: 17, headCol: true });
}
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Chạy Kruskal và Prim trên cùng một đồ thị. Hai kết quả có luôn là cùng một cây không?', { placeholder: 'title' });
  text(s, [{ t: answer ? 'Không nhất thiết' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Nếu có các cạnh trùng trọng số, đồ thị có thể có nhiều cây khung nhỏ nhất. Nhưng tổng trọng số của hai kết quả luôn bằng nhau. Khi mọi trọng số khác nhau thì chỉ có một cây khung nhỏ nhất.' : 'Gợi ý: nghĩ đến đồ thị có nhiều cạnh cùng trọng số.', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 10.4, h: 2.5 });
  s.addNotes(answer ? 'Ví dụ: tam giác có ba cạnh cùng trọng số 1 có ba cây khung nhỏ nhất, đều có tổng 2.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 9, tìm cây khung nhỏ nhất bằng Kruskal và Prim. Demo từng bước trong repo: các thư mục 22 và 23.');
  text(s, ['**Kruskal**: xếp cạnh tăng dần, lần lượt chọn cạnh không tạo chu trình, đủ n – 1 cạnh thì dừng.', 'Cạnh (u, v) tạo chu trình khi u và v đã liên thông: kiểm tra bằng **nhãn**.', '**Prim**: bắt đầu từ một đỉnh, mỗi lần chọn cạnh nhỏ nhất nối cây với một đỉnh ngoài cây.',
    'Prim không cần kiểm tra chu trình.', 'Hai thuật toán đều tham lam và cho cùng tổng trọng số nhỏ nhất.', 'Độ phức tạp: Kruskal O(E log E); Prim O(V²) hoặc O(E log V).'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chạy Prim trên đồ thị a đến g, bắt đầu từ **đỉnh a**. So sánh cây tìm được với kết quả của Kruskal.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 7: đồ thị Euler.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-08.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
