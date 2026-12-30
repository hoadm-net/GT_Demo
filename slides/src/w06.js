// Tuần 6 – Chương 5 (5.6 – 5.10). Thuật toán Bellman–Ford và Floyd–Warshall
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 6 · Bellman–Ford và Floyd–Warshall';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 6: Bellman–Ford và Floyd–Warshall', footer: FOOT, eyebrow: 'CHƯƠNG 5 · ĐƯỜNG ĐI NGẮN NHẤT TRÊN ĐỒ THỊ', author: 'Đinh Minh Hòa' });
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
const HOT = 'E7F1FB', WARM = 'FDEBDD';
const INF = Infinity, num = x => (x === INF ? '∞' : String(x));

// ---- Các đồ thị của buổi học. Cạnh: [u, v, trọng số, vị trí nhãn]
// B1: đồ thị có hướng của bài 18 trong repo, có cạnh âm, không có chu trình âm
const B1 = { names: '01234'.split(''), directed: true, pos: { 0: [40, 140], 1: [200, 40], 4: [420, 40], 3: [420, 240], 2: [200, 240] },
  edges: [['0', '1', 6], ['0', '2', 7], ['1', '3', 5, 0.3], ['1', '4', -4], ['2', '3', -3], ['3', '1', -2, 0.3], ['4', '3', 7]] };
// B2: đồ thị trong bài giảng trên lớp, có chu trình âm b, e, d, c, b
const B2 = { names: 'abcdef'.split(''), directed: true, pos: { a: [40, 140], b: [200, 140], e: [360, 40], d: [520, 140], c: [360, 240], f: [680, 140] },
  edges: [['a', 'b', 5], ['b', 'e', 2], ['c', 'b', 4], ['d', 'c', 1], ['d', 'f', 3], ['e', 'd', -8]] };
// FW: đồ thị vô hướng trong bài giảng trên lớp
const FW = { names: 'abcde'.split(''), directed: false, pos: { a: [200, 20], b: [370, 140], c: [300, 320], d: [100, 320], e: [30, 140] },
  edges: [['a', 'b', 5], ['a', 'd', 9, 0.6], ['a', 'e', 1], ['b', 'c', 2], ['c', 'd', 7], ['d', 'e', 2]] };
const draw = (s, g, x, y, z, o = {}, style = () => ({})) =>
  graph(s, g.pos, g.edges.map(([u, v, w, t]) => [u, v, { w, t, ...style(u, v) }]), { x, y, z, directed: g.directed, ...o });

// Bellman–Ford: mỗi lượt xét mọi cạnh theo đúng thứ tự trong danh sách
function bellman(g, s, rounds) {
  const V = g.names, dist = Object.fromEntries(V.map(v => [v, INF])), pre = Object.fromEntries(V.map(v => [v, '-1']));
  dist[s] = 0;
  const cell = v => `(${num(dist[v])},${pre[v]})`;
  const rows = [['0', ...V.map(cell)]], steps = [];
  for (let k = 1; k <= rounds; k++) {
    const changed = new Set(), log = [];
    for (const [u, v, w] of g.edges) {
      const ok = dist[u] !== INF && dist[u] + w < dist[v];
      log.push([`(${u}, ${v})`, `${num(dist[u])} + ${w < 0 ? `(${w})` : w} < ${num(dist[v])}` + (ok ? '' : ' sai'), ok ? `dist[${v}] = ${dist[u] + w}, pre[${v}] = ${u}` : 'Không đổi']);
      if (ok) { dist[v] = dist[u] + w; pre[v] = u; changed.add(v); }
    }
    steps.push(log);
    rows.push([String(k), ...V.map(v => (changed.has(v) ? { t: cell(v), fill: HOT, bold: true } : cell(v)))]);
  }
  const still = g.edges.filter(([u, v, w]) => dist[u] !== INF && dist[u] + w < dist[v]);
  return { rows, steps, dist, pre, still };
}
const flat = r => r.map(c => (typeof c === 'string' ? c : c.t));
const R1 = bellman(B1, '0', 3), R2 = bellman(B2, 'a', 5);
// Đối chiếu với bài 18 của repo và với kết quả sau 5 lần lặp trong bài giảng trên lớp
assert.deepStrictEqual(flat(R1.rows[1]), ['1', '(0,-1)', '(2,3)', '(7,0)', '(4,2)', '(2,1)']);
assert.deepStrictEqual(flat(R1.rows[2]), ['2', '(0,-1)', '(2,3)', '(7,0)', '(4,2)', '(-2,1)']);
assert.deepStrictEqual(flat(R1.rows[3]), ['3', '(0,-1)', '(2,3)', '(7,0)', '(4,2)', '(-2,1)']);
assert.strictEqual(R1.still.length, 0);
assert.deepStrictEqual(flat(R2.rows[1]), ['1', '(0,-1)', '(5,a)', '(∞,-1)', '(-1,e)', '(7,b)', '(∞,-1)']);
assert.deepStrictEqual(flat(R2.rows[5]), ['5', '(0,-1)', '(4,c)', '(-1,d)', '(-2,e)', '(6,b)', '(1,d)']);   // bài giảng ghi dist[f] = -1, nhưng -2 + 3 = 1
assert.deepStrictEqual(R2.still.map(e => e[0] + e[1]), ['cb']);

// Floyd–Warshall: ma trận dist và pre sau từng đỉnh trung gian
function floyd(g) {
  const V = g.names, n = V.length, d = V.map((_, i) => V.map((_, j) => (i === j ? 0 : INF))), p = V.map((u, i) => V.map(() => u));
  for (const [u, v, w] of g.edges) { d[V.indexOf(u)][V.indexOf(v)] = w; if (!g.directed) d[V.indexOf(v)][V.indexOf(u)] = w; }
  const snap = changed => ({ d: d.map(r => r.slice()), p: p.map(r => r.slice()), changed });
  const stages = [snap(new Set())];
  for (let k = 0; k < n; k++) {
    const changed = new Set();
    for (let u = 0; u < n; u++) for (let v = 0; v < n; v++)
      if (u !== v && u !== k && v !== k && d[u][k] + d[k][v] < d[u][v]) { d[u][v] = d[u][k] + d[k][v]; p[u][v] = p[k][v]; changed.add(u + ',' + v); }
    stages.push(snap(changed));
  }
  return stages;
}
const ST = floyd(FW);
assert.deepStrictEqual(ST[1].d, [[0, 5, INF, 9, 1], [5, 0, 2, 14, 6], [INF, 2, 0, 7, INF], [9, 14, 7, 0, 2], [1, 6, INF, 2, 0]]);
assert.deepStrictEqual(ST[2].d, [[0, 5, 7, 9, 1], [5, 0, 2, 14, 6], [7, 2, 0, 7, 8], [9, 14, 7, 0, 2], [1, 6, 8, 2, 0]]);
assert.deepStrictEqual(ST[3].d, [[0, 5, 7, 9, 1], [5, 0, 2, 9, 6], [7, 2, 0, 7, 8], [9, 9, 7, 0, 2], [1, 6, 8, 2, 0]]);
assert.deepStrictEqual(ST[5].d, [[0, 5, 7, 3, 1], [5, 0, 2, 8, 6], [7, 2, 0, 7, 8], [3, 8, 7, 0, 2], [1, 6, 8, 2, 0]]);
assert.deepStrictEqual(ST[1].p[1], ['b', 'b', 'b', 'a', 'a']);
assert.deepStrictEqual(ST[5].p[2], ['b', 'c', 'c', 'c', 'a']);
// Vẽ ma trận dist hoặc pre của một giai đoạn; ô vừa đổi được tô nền
function matrix(s, stage, key, name, x, y, cw = 0.5, size = 15) {
  const V = FW.names, M = stage[key];
  const rows = M.map((r, i) => [V[i], ...r.map((val, j) => (stage.changed.has(i + ',' + j) ? { t: key === 'd' ? num(val) : val, fill: HOT, bold: true, color: C.text1 } : key === 'd' ? num(val) : val))]);
  table(s, [[name, ...V], ...rows], { x, y, w: cw * 6, colW: Array(6).fill(cw), rowH: 0.38 }, { size, headCol: true, align: 'center', margin: [0.03, 0.03, 0.03, 0.03] });
}

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 6', { placeholder: 'eyebrow' });
  s.addText('Bellman–Ford và\nFloyd–Warshall', { placeholder: 'title' });
  s.addText('Chương 5, mục 5.6 đến 5.10: trọng số âm và đường đi giữa mọi cặp đỉnh', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, B1.pos, B1.edges.map(([u, v]) => [u, v]), { x: 8.6, y: 2.4, z: 1.1, dark: true, directed: true });
  s.addNotes('Buổi 6, 3 tiết. Nhắc lại tuần 5: Dijkstra chỉ đúng khi không có trọng số âm. Theo thông báo ôn thi, Bellman–Ford và Floyd–Warshall không có trong đề thi cuối kỳ, nhưng có trong đề cương và trong bài thực hành.');
}
{
  const s = content('Nội dung buổi học', 'Hai thuật toán, mỗi thuật toán một nửa buổi. Bellman–Ford giải bài toán một nguồn khi có cạnh âm. Floyd–Warshall giải bài toán mọi cặp đỉnh.');
  const items = [['5.6', 'Thuật toán Bellman–Ford', 'Xét mọi cạnh, lặp n – 1 lần; phát hiện chu trình âm'], ['5.7', 'Cài đặt Bellman–Ford', 'Dùng danh sách cạnh; so sánh với Dijkstra'],
    ['5.8 – 5.9', 'Thuật toán Floyd–Warshall', 'Đường đi ngắn nhất giữa mọi cặp đỉnh qua đỉnh trung gian'], ['5.10', 'Cài đặt Floyd–Warshall', 'Ba vòng lặp lồng nhau trên ma trận dist và pre']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn chạy tay được hai thuật toán trên đồ thị nhỏ, cài đặt được bằng C#, và chọn đúng thuật toán cho từng bài toán đường đi ngắn nhất.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= 5.6
sec('Thuật toán Bellman–Ford');
divider('MỤC 5.6', 'Thuật toán Bellman–Ford', 'Một đỉnh nguồn · Cho phép trọng số âm · Phát hiện chu trình âm');
{
  const s = content('Ý tưởng của thuật toán Bellman–Ford', 'Vì sao n – 1 lần: đường đi ngắn nhất không lặp đỉnh nên có tối đa n – 1 cạnh. Sau lần lặp thứ k, mọi đường đi ngắn nhất có tối đa k cạnh đều đã được tìm thấy. Khác Dijkstra: không chọn đỉnh nào để chốt, mọi dist đều có thể giảm ở lần lặp sau.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Tối đa n – 1 cạnh', 'Nếu không có chu trình âm, đường đi ngắn nhất đi qua mỗi đỉnh **tối đa một lần**. Đồ thị n đỉnh thì đường đi đó có tối đa n – 1 cạnh.', C.accent1],
    ['Lặp n – 1 lần', 'Mỗi lần lặp **xét tất cả các cạnh** (u, v) và cập nhật: nếu dist[v] > dist[u] + w(u, v) thì gán lại dist[v] và pre[v] = u.', C.accent3],
    ['Kiểm tra chu trình âm', 'Xét các cạnh **thêm một lần nữa**. Nếu dist của đỉnh nào vẫn giảm được thì đường đi đến đỉnh đó đi qua chu trình âm.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.3 }, { pad: 0.3 }));
  text(s, [{ t: 'Bellman–Ford chậm hơn Dijkstra, nhưng xử lý được **cạnh có trọng số âm**.', size: 20, color: C.text1 }], { x: MX, y: 5.6, w: RIGHT - MX, h: 0.7 });
}
{
  const s = content('Mã giả của thuật toán Bellman–Ford', 'Thứ tự xét các cạnh cố định qua các lần lặp. Thứ tự khác nhau có thể cho các giá trị trung gian khác nhau, nhưng kết quả sau n – 1 lần lặp là như nhau. Có thể dừng sớm nếu một lần lặp không thay đổi gì.');
  code(s, ['BellmanFord(s)', '    dist[v] = INF, pre[v] = -1  (với mọi đỉnh v)', '    dist[s] = 0', '    Lặp n – 1 lần', '        Xét các cạnh (u, v)', '            Nếu dist[v] > dist[u] + w(u, v)', '                dist[v] = dist[u] + w(u, v)', '                pre[v] = u',
    '    // Kiểm tra chu trình âm', '    Xét các cạnh (u, v)', '        Nếu dist[v] > dist[u] + w(u, v)', '            Báo có chu trình âm'], { x: MX, y: TOP, w: 7.8, h: 4.2 }, { size: 15 });
  card(s, [{ t: 'Độ phức tạp', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: '**O(V · E)**: n – 1 lần lặp, mỗi lần xét hết E cạnh.', size: 18 }], { x: 8.8, y: TOP, w: RIGHT - 8.8, h: 1.9 });
  card(s, [{ t: 'Dừng sớm', size: 20, bold: true, color: C.accent3, head: true, after: 8 }, { t: 'Nếu một lần lặp không cập nhật được gì thì các lần sau cũng vậy: dừng luôn.', size: 18 }], { x: 8.8, y: 4.0, w: RIGHT - 8.8, h: 2.05 });
}
{
  const s = content('Ví dụ: lần lặp 1 từ đỉnh 0', 'Các cạnh được xét theo đúng thứ tự trong bảng. Chú ý cạnh (1, 4): dist[4] = 2 được tính từ dist[1] = 6. Ngay sau đó dist[1] giảm còn 2 nhờ cạnh (3, 1), nên dist[4] chưa đúng; lần lặp 2 sẽ sửa lại.');
  draw(s, B1, MX + 0.05, TOP + 0.3, 1.0, { r: 0.23, kinds: { 0: 'o' } });
  cap(s, 'Đỉnh nguồn: 0', MX, 4.25, 3.6);
  table(s, [['Cạnh', 'Kiểm tra', 'Kết quả'], ...R1.steps[0]], { x: 4.9, y: TOP - 0.05, w: RIGHT - 4.9, colW: [1.2, 2.5, 3.83], rowH: 0.45 }, { size: 16 });
  text(s, [{ t: 'Sau lần lặp 1: dist = 0, 2, 7, 4, 2. Giá trị dist[4] = 2 được tính từ dist[1] = 6 cũ, nên còn phải sửa.', size: 16 }], { x: 4.9, y: 5.75, w: RIGHT - 4.9, h: 0.7 });
}
{
  const s = content('Ví dụ: bảng tổng hợp các lần lặp', 'Mỗi ô ghi (dist,pre) khi hết lần lặp. Ô nền xanh là giá trị vừa giảm. Lần lặp 3 không thay đổi gì nên dừng sớm, không cần lần lặp 4. Dijkstra sẽ sai trên đồ thị này vì có cạnh âm.');
  draw(s, B1, MX + 0.05, TOP + 0.3, 1.0, { r: 0.23, kinds: { 0: 'o' } }, (u, v) => (R1.pre[v] === u ? { k: 'b' } : {}));
  cap(s, 'Màu xanh: cây đường đi ngắn nhất gốc 0', MX, 4.25, 3.6);
  table(s, [['Lần lặp', ...B1.names.map(v => v + '\n(dist,pre)')], ...R1.rows], { x: 4.9, y: TOP - 0.05, w: RIGHT - 4.9, colW: [1.23, ...Array(5).fill(1.26)], rowH: 0.45 }, { size: 16, align: 'center' });
  text(s, [{ t: 'Lần lặp 3 không đổi gì: **dừng sớm**.', bullet: true, after: 8 }, { t: 'Đường đi đến 4: 4 ← 1 ← 3 ← 2 ← 0, tức **0, 2, 3, 1, 4**, độ dài 7 – 3 – 2 – 4 = **-2**.', bullet: true }], { x: 4.9, y: 4.75, w: RIGHT - 4.9, h: 1.6 });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: Bellman–Ford từ đỉnh a (đáp án)' : 'Bài tập: Bellman–Ford từ đỉnh a',
    answer ? 'Đây là ví dụ trong bài giảng trên lớp. Sau 5 lần lặp các giá trị vẫn chưa ổn định: lần nào cũng có đỉnh giảm. Dấu hiệu này sẽ được giải thích ở slide sau.' : 'Cho lớp làm 12 phút. Đồ thị có 6 đỉnh nên cần 5 lần lặp. Xét các cạnh theo thứ tự: (a, b), (b, e), (c, b), (d, c), (d, f), (e, d). Slide sau là đáp án.');
  draw(s, B2, MX + 0.6, TOP + 0.05, 0.92, { r: 0.23, kinds: { a: 'o' } });
  text(s, [{ t: 'Thứ tự xét cạnh: (a, b), (b, e), (c, b), (d, c), (d, f), (e, d)', size: 16 }], { x: 6.4, y: TOP + 0.2, w: RIGHT - 6.4, h: 1.2 });
  const rows = R2.rows.map((r, i) => (!answer && i > 0 ? r.map((c, j) => (j === 0 ? c : ' ')) : r));
  table(s, [['Lần lặp', ...B2.names.map(v => v + ' (dist,pre)')], ...rows], { x: MX, y: 3.85, w: RIGHT - MX, colW: [1.33, ...Array(6).fill(1.8)], rowH: 0.36 }, { size: 15, align: 'center', margin: [0.03, 0.04, 0.03, 0.04] });
}
{
  const s = content('Phát hiện chu trình âm', 'Chu trình b, e, d, c, b có tổng trọng số 2 – 8 + 1 + 4 = -1. Mỗi lần đi thêm một vòng, độ dài giảm thêm 1, nên không tồn tại đường đi ngắn nhất đến b, c, d, e, f. Bài giảng trên lớp ghi dist = -∞ cho các đỉnh này. Để tìm chu trình: từ đỉnh còn giảm, truy vết theo pre đủ n lần để chắc chắn đứng trong chu trình, rồi đi tiếp đến khi gặp lại chính nó.');
  text(s, [{ t: 'Sau n – 1 = 5 lần lặp, xét các cạnh thêm một lần:', color: C.text1, after: 10 },
    { t: 'Cạnh (c, b): dist[c] + 4 = -1 + 4 = {o:3} < dist[b] = 4.', bullet: true, after: 8 },
    { t: 'dist[b] **vẫn giảm được**, nên đồ thị có chu trình âm.', bullet: true, after: 16 },
    { t: 'Chu trình âm: **b, e, d, c, b**', color: C.text1, after: 6 }, { t: 'Tổng trọng số: 2 + (-8) + 1 + 4 = **-1**', after: 16 },
    { t: 'Đi thêm một vòng thì độ dài giảm thêm 1: không tồn tại đường đi ngắn nhất đến các đỉnh b, c, d, e, f.' }], { x: MX, y: TOP, w: 6.3, h: 4.6 });
  const cyc = ['be', 'ed', 'dc', 'cb'];
  draw(s, B2, 7.2, TOP + 0.6, 1.05, { kinds: { b: 'o', e: 'o', d: 'o', c: 'o' } }, (u, v) => (cyc.includes(u + v) ? { k: 'o' } : {}));
  cap(s, 'Màu cam: chu trình âm b, e, d, c, b', 7.2, 4.75, 5.4);
}

// ================= 5.7
sec('Cài đặt Bellman–Ford');
{
  const s = content('Cài đặt Bellman–Ford bằng C#', 'Đồ thị lưu bằng danh sách cạnh, vì thuật toán chỉ cần duyệt mọi cạnh. Điều kiện dist[u] != INF là bắt buộc: nếu thiếu, cạnh âm đi ra từ một đỉnh chưa đến được sẽ cho INF + w < INF. Hàm trả về false khi có chu trình âm đến được từ s.');
  code(s, ['static bool BellmanFord(int n, List<(int U, int V, int W)> edges,', '                        int s, int[] dist, int[] pre)', '{', '    Array.Fill(dist, INF); Array.Fill(pre, -1);', '    dist[s] = 0;', '    for (int k = 1; k <= n - 1; k++)', '        foreach (var (u, v, w) in edges)',
    '            if (dist[u] != INF && dist[u] + w < dist[v])', '            { dist[v] = dist[u] + w; pre[v] = u; }', '    // Kiểm tra chu trình âm', '    foreach (var (u, v, w) in edges)', '        if (dist[u] != INF && dist[u] + w < dist[v]) return false;', '    return true;', '}'],
    { x: MX, y: TOP, w: 8.3, h: 3.75 }, { size: 14 });
  text(s, [{ t: 'Danh sách cạnh', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Thuật toán chỉ cần duyệt mọi cạnh, nên danh sách cạnh là cách biểu diễn hợp nhất.', size: 16, after: 16 },
    { t: 'dist[u] != INF', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Bỏ qua cạnh đi ra từ đỉnh chưa đến được. Nếu thiếu, INF + w (w âm) nhỏ hơn INF và cho kết quả sai.', size: 16 }], { x: 9.2, y: TOP, w: RIGHT - 9.2, h: 4.4 });
}
{
  const s = content('So sánh Dijkstra và Bellman–Ford', 'Quy tắc chọn: không có cạnh âm thì dùng Dijkstra vì nhanh hơn; có cạnh âm thì bắt buộc dùng Bellman–Ford. Với đồ thị vô hướng, một cạnh âm đã tạo thành chu trình âm (đi qua lại trên cạnh đó), nên cả hai đều không dùng được.');
  table(s, [['', 'Dijkstra', 'Bellman–Ford'], ['**Bài toán**', 'Một đỉnh nguồn', 'Một đỉnh nguồn'], ['**Cách làm**', 'Mỗi bước chọn đỉnh chưa xét có dist nhỏ nhất', 'Mỗi lần lặp xét tất cả các cạnh'], ['**Trọng số âm**', 'Không dùng được', { t: 'Dùng được', fill: 'E3F4E7', bold: true, color: C.text1 }],
    ['**Chu trình âm**', 'Không phát hiện', { t: 'Phát hiện được', fill: 'E3F4E7', bold: true, color: C.text1 }], ['**Độ phức tạp**', { t: 'O(V² + E) hoặc O((V + E) log V)', fill: 'E3F4E7', bold: true, color: C.text1 }, 'O(V · E)'], ['**Cách biểu diễn hợp**', 'Danh sách kề', 'Danh sách cạnh']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.2, 4.46, 4.47], rowH: 0.6 }, { size: 17, headCol: true });
}

// ================= 5.8 – 5.10
sec('Thuật toán Floyd–Warshall');
divider('MỤC 5.8 – 5.10', 'Thuật toán Floyd–Warshall', 'Đường đi ngắn nhất giữa mọi cặp đỉnh · Quy hoạch động');
{
  const s = content('Bài toán và ý tưởng', 'Quy hoạch động: lời giải lớn được dựng từ các lời giải nhỏ đã lưu. Sau khi xét xong đỉnh trung gian k, dist[u, v] là độ dài đường đi ngắn nhất từ u đến v mà các đỉnh ở giữa chỉ nằm trong những đỉnh đã xét. Cho phép cạnh âm, nhưng không được có chu trình âm.');
  text(s, [{ t: 'Tìm đường đi ngắn nhất giữa **tất cả các cặp đỉnh** của đồ thị có trọng số.', size: 22, color: C.text1, after: 16 },
    { t: 'Dùng ma trận **dist** kích thước n × n: dist[u, v] là độ dài đường đi ngắn nhất đã biết từ u đến v.', bullet: true, after: 10 },
    { t: 'Lần lượt chọn từng đỉnh k làm **đỉnh trung gian**.', bullet: true, after: 10 },
    { t: 'Với mỗi cặp (u, v): nếu đi vòng qua k ngắn hơn thì cập nhật.', bullet: true }], { x: MX, y: TOP, w: 6.7, h: 3.3 });
  code(s, ['Nếu dist[u, v] > dist[u, k] + dist[k, v]', '    dist[u, v] = dist[u, k] + dist[k, v]'], { x: MX, y: 5.1, w: 6.7, h: 1.1 }, { size: 16 });
  graph(s, { u: [40, 200], k: [260, 40], v: [480, 200] }, [['u', 'k', { k: 'o' }], ['k', 'v', { k: 'o' }], ['u', 'v']], { x: 7.8, y: TOP + 0.7, z: 1.25, directed: true, kinds: { k: 'o' } });
  text(s, [{ t: 'dist[u, k]', size: 15, bold: true, color: C.accent2, align: 'right' }], { x: 7.3, y: 3.2, w: 1.6, h: 0.3 });
  text(s, [{ t: 'dist[k, v]', size: 15, bold: true, color: C.accent2 }], { x: 11.25, y: 3.2, w: 1.5, h: 0.3 });
  text(s, [{ t: 'dist[u, v]', size: 15, bold: true, color: C.text1, align: 'center' }], { x: 9.3, y: 4.4, w: 1.5, h: 0.3 });
  cap(s, 'Đi thẳng từ u đến v, hay đi vòng qua đỉnh trung gian k?', 7.5, 5.05, 5.1);
}
{
  const s = content('Mã giả của thuật toán Floyd–Warshall', 'Ma trận pre: pre[u, v] là đỉnh đứng ngay trước v trên đường đi ngắn nhất từ u đến v. Ban đầu pre[u, v] = u. Khi đường đi từ u đến v được thay bằng đường đi qua k, đỉnh đứng trước v là đỉnh đứng trước v trên đường từ k đến v, tức pre[k, v].');
  code(s, ['FloydWarshall()', '    dist[u, v] = w(u, v)   nếu có cạnh (u, v)', '    dist[u, v] = INF       nếu không có cạnh (u, v)', '    dist[u, u] = 0', '    pre[u, v] = u', '    Với mỗi đỉnh k', '        Xét các cặp đỉnh (u, v), với u, v, k khác nhau',
    '            Nếu dist[u, v] > dist[u, k] + dist[k, v]', '                dist[u, v] = dist[u, k] + dist[k, v]', '                pre[u, v] = pre[k, v]'], { x: MX, y: TOP, w: 7.6, h: 3.9 }, { size: 15 });
  card(s, [{ t: 'Độ phức tạp', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: '**O(V³)**: ba vòng lặp lồng nhau theo k, u, v.', size: 18 }], { x: 8.6, y: TOP, w: RIGHT - 8.6, h: 1.8 });
  card(s, [{ t: 'Ma trận pre', size: 20, bold: true, color: C.accent3, head: true, after: 8 }, { t: 'pre[u, v] là đỉnh đứng ngay trước v trên đường đi ngắn nhất từ u đến v.', size: 18 }], { x: 8.6, y: 3.9, w: RIGHT - 8.6, h: 2.1 });
}
{
  const s = content('Ví dụ: khởi tạo', 'Đồ thị vô hướng nên ma trận dist đối xứng. Ô ∞ nghĩa là chưa có đường đi trực tiếp. Dòng u của ma trận pre lúc đầu toàn u.');
  draw(s, FW, MX + 0.3, TOP + 0.3, 0.95, { r: 0.23 });
  cap(s, 'Đồ thị vô hướng, 5 đỉnh, 6 cạnh', MX, 4.75, 3.4);
  matrix(s, ST[0], 'd', 'dist', 4.9, TOP + 0.3, 0.58, 16);
  matrix(s, ST[0], 'p', 'pre', 9.0, TOP + 0.3, 0.58, 16);
  text(s, [{ t: 'dist[u, v] = trọng số cạnh (u, v), hoặc ∞ nếu không có cạnh. pre[u, v] = u.', size: 16 }], { x: 4.9, y: 4.95, w: RIGHT - 4.9, h: 0.6 });
}
{
  const s = content('Ví dụ: đỉnh trung gian k = a', 'Chỉ xét các cặp u, v khác a. Bốn ô thay đổi, đối xứng từng đôi vì đồ thị vô hướng. Các cặp còn lại không đổi vì đi vòng qua a dài hơn hoặc vì có ∞ trong tổng.');
  table(s, [['u', 'v', 'dist[u, v]', 'dist[u, a] + dist[a, v]', 'Cập nhật'], ['b', 'd', '∞', '5 + 9 = 14', 'dist[b, d] = 14, pre[b, d] = a'], ['b', 'e', '∞', '5 + 1 = 6', 'dist[b, e] = 6, pre[b, e] = a'], ['d', 'b', '∞', '9 + 5 = 14', 'dist[d, b] = 14, pre[d, b] = a'], ['e', 'b', '∞', '1 + 5 = 6', 'dist[e, b] = 6, pre[e, b] = a'], ['d', 'e', '2', '9 + 1 = 10', 'Không đổi']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [0.9, 0.9, 1.8, 3.3, 5.23], rowH: 0.42 }, { size: 16 });
  matrix(s, ST[1], 'd', 'dist', 2.2, 4.55, 0.58, 15);
  matrix(s, ST[1], 'p', 'pre', 7.6, 4.55, 0.58, 15);
}
{
  const s = content('Ví dụ: các đỉnh trung gian b, c, d, e', 'Ma trận dist sau từng đỉnh trung gian, ô nền xanh là ô vừa giảm. k = b: a và c nối được với nhau qua b (7), c và e qua b (8). k = c: b đến d còn 9. k = d: không đổi gì. k = e: a đến d chỉ còn 3 (qua e), b đến d còn 8.');
  const cw = 0.45, gw = cw * 6, gap = (RIGHT - MX - 4 * gw) / 3;
  ['b', 'c', 'd', 'e'].forEach((k, i) => {
    const x = MX + i * (gw + gap);
    text(s, [{ t: 'Sau k = ' + k, size: 18, bold: true, color: C.accent1 }], { x, y: TOP, w: gw, h: 0.4 });
    matrix(s, ST[i + 2], 'd', 'dist', x, TOP + 0.5, cw, 14);
  });
  text(s, [{ t: 'Ô nền xanh là ô vừa giảm. Ví dụ với k = e: dist[a, d] = dist[a, e] + dist[e, d] = 1 + 2 = **3**, nhỏ hơn 9.', after: 8 }, { t: 'Với k = d, không có ô nào thay đổi.' }], { x: MX, y: 4.9, w: RIGHT - MX, h: 1.4 });
}
{
  const s = content('Kết quả và truy vết đường đi', 'Truy vết: bắt đầu từ u = t, gán u = pre[s, u] cho đến khi gặp s, rồi đảo ngược. Ví dụ từ c đến e: pre[c, e] = a, pre[c, a] = b, pre[c, b] = c thì dừng. Đường đi: c, b, a, e, độ dài 2 + 5 + 1 = 8, đúng bằng dist[c, e].');
  matrix(s, { ...ST[5], changed: new Set() }, 'd', 'dist', MX, TOP + 0.1, 0.58, 16);
  matrix(s, { ...ST[5], changed: new Set() }, 'p', 'pre', MX + 3.9, TOP + 0.1, 0.58, 16);
  text(s, [{ t: 'Ma trận dist và pre sau khi xét hết 5 đỉnh trung gian.', size: 16 }], { x: MX, y: 4.5, w: 7.4, h: 0.4 });
  card(s, [{ t: 'Đường đi từ c đến e', size: 20, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Bắt đầu từ u = e, gán u = pre[c, u] cho đến khi gặp c:', size: 17, after: 8 },
    { t: 'pre[c, e] = a', size: 17, bullet: true, after: 4 }, { t: 'pre[c, a] = b', size: 17, bullet: true, after: 4 }, { t: 'pre[c, b] = c: dừng', size: 17, bullet: true, after: 10 },
    { t: 'Đường đi: **c, b, a, e**, độ dài dist[c, e] = **8**.', size: 17 }], { x: 8.7, y: TOP, w: RIGHT - 8.7, h: 4.2 });
}
{
  const s = content('Cài đặt Floyd–Warshall bằng C#', 'Ma trận dist được khởi tạo sẵn từ ma trận trọng số: 0 trên đường chéo, INF khi không có cạnh. Hai điều kiện khác INF tránh cộng với INF. Sau khi chạy, nếu có dist[u, u] < 0 thì đồ thị có chu trình âm. Thực hành: Bài 8.');
  code(s, ['static void FloydWarshall(int[,] dist, int[,] pre)', '{', '    int n = dist.GetLength(0);', '    for (int u = 0; u < n; u++)', '        for (int v = 0; v < n; v++)', '            pre[u, v] = u;', '    for (int k = 0; k < n; k++)', '        for (int u = 0; u < n; u++)', '            for (int v = 0; v < n; v++)',
    '                if (dist[u, k] != INF && dist[k, v] != INF', '                    && dist[u, k] + dist[k, v] < dist[u, v])', '                {', '                    dist[u, v] = dist[u, k] + dist[k, v];', '                    pre[u, v] = pre[k, v];', '                }', '}'],
    { x: MX, y: TOP - 0.1, w: 7.9, h: 4.3 }, { size: 14 });
  text(s, [{ t: 'Thứ tự vòng lặp', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Vòng **k phải ở ngoài cùng**. Đổi thứ tự ba vòng lặp sẽ cho kết quả sai.', size: 16, after: 16 },
    { t: 'Chu trình âm', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Sau khi chạy, nếu có dist[u, u] < 0 thì đồ thị có chu trình âm đi qua u.', size: 16 }], { x: 8.8, y: TOP, w: RIGHT - 8.8, h: 4.4 });
}

// ================= Tổng kết
sec('Tổng kết');
{
  const s = content('Chọn thuật toán đường đi ngắn nhất nào', 'Câu hỏi để chọn: cần từ một nguồn hay mọi cặp? Có cạnh âm không? Mọi cạnh có cùng trọng số không? Với đồ thị thưa và không có cạnh âm, chạy Dijkstra từ từng đỉnh có thể nhanh hơn Floyd–Warshall.');
  table(s, [['Thuật toán', 'Bài toán', 'Trọng số âm', 'Độ phức tạp'], ['**BFS**', 'Một nguồn, mọi cạnh cùng trọng số', 'Không', 'O(V + E)'], ['**Dijkstra**', 'Một nguồn', 'Không', 'O(V² + E) hoặc O((V + E) log V)'], ['**Bellman–Ford**', 'Một nguồn', 'Được, phát hiện chu trình âm', 'O(V · E)'], ['**Floyd–Warshall**', 'Mọi cặp đỉnh', 'Được, nếu không có chu trình âm', 'O(V³)']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [2.5, 3.9, 3.0, 2.73], rowH: 0.7 }, { size: 17 });
}
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Đồ thị có 6 đỉnh. Bellman–Ford lặp tối đa bao nhiêu lần trước khi kiểm tra chu trình âm?', { placeholder: 'title' });
  text(s, [{ t: answer ? '5 lần' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'n – 1 = 5. Đường đi ngắn nhất không lặp đỉnh nên có tối đa 5 cạnh. Nếu lần thứ 6 vẫn còn cập nhật được thì có chu trình âm.' : 'Gợi ý: đường đi ngắn nhất có tối đa bao nhiêu cạnh?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 9.8, h: 2.5 });
  s.addNotes(answer ? 'Liên hệ với bài tập: đồ thị a đến f có 6 đỉnh, lặp 5 lần, lần kiểm tra thứ 6 phát hiện chu trình âm.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 8, tìm đường đi ngắn nhất bằng Bellman–Ford và Floyd–Warshall. Demo từng bước trong repo: các thư mục 18 và 19.');
  text(s, ['**Bellman–Ford**: lặp n – 1 lần, mỗi lần xét tất cả các cạnh.', 'Lần xét thêm vẫn còn giảm được thì có **chu trình âm**.', 'Bellman–Ford dùng được với cạnh âm; độ phức tạp O(V · E).',
    '**Floyd–Warshall**: lần lượt chọn đỉnh trung gian k, cập nhật mọi cặp (u, v).', 'Truy vết bằng ma trận pre: u = pre[s, u] cho đến khi gặp s.', 'Floyd–Warshall giải bài toán mọi cặp đỉnh; độ phức tạp O(V³).'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Từ ma trận pre của ví dụ Floyd–Warshall, truy vết đường đi ngắn nhất từ **b đến d** và từ **d đến b**.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 6: cây khung và cây khung nhỏ nhất.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-06.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
