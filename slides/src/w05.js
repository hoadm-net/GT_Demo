// Tuần 5 – Chương 5 (5.1 – 5.5). Đường đi ngắn nhất và thuật toán Dijkstra
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 5 · Đường đi ngắn nhất và thuật toán Dijkstra';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 5: Đường đi ngắn nhất và thuật toán Dijkstra', footer: FOOT, eyebrow: 'CHƯƠNG 5 · ĐƯỜNG ĐI NGẮN NHẤT TRÊN ĐỒ THỊ', author: 'Đinh Minh Hòa' });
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

// ---- Các đồ thị của buổi học. Cạnh: [u, v, trọng số, vị trí nhãn]
// G: đồ thị vô hướng 7 đỉnh a..g, dựng lại từ bảng minh họa Dijkstra trong bài giảng trên lớp
const G = { names: 'abcdefg'.split(''), directed: false,
  pos: { a: [40, 170], c: [220, 0], b: [220, 100], e: [220, 240], f: [220, 340], d: [400, 170], g: [560, 170] },
  edges: [['a', 'b', 3, 0.45], ['a', 'c', 18, 0.6], ['a', 'd', 6], ['a', 'e', 9, 0.45], ['a', 'f', 14, 0.6], ['b', 'c', 12], ['b', 'd', 2, 0.55], ['d', 'c', 7, 0.6], ['d', 'e', 3, 0.45], ['d', 'f', 8, 0.6], ['e', 'f', 4], ['c', 'g', 4], ['f', 'g', 2]] };
// H: đồ thị có hướng 6 đỉnh của bài 16 trong repo
const H = { names: '012345'.split(''), directed: true,
  pos: { 0: [40, 150], 1: [200, 40], 2: [200, 260], 3: [380, 40], 4: [380, 260], 5: [540, 150] },
  edges: [['0', '1', 4], ['0', '2', 2], ['1', '3', 5], ['2', '1', 1], ['2', '3', 8, 0.35], ['2', '4', 7], ['3', '4', 2], ['3', '5', 6], ['4', '5', 3]] };
// N: đồ thị có cạnh âm
const N = { names: '0123'.split(''), directed: true,
  pos: { 0: [40, 130], 1: [220, 30], 2: [220, 230], 3: [400, 230] },
  edges: [['0', '1', 5], ['0', '2', 2], ['1', '2', -4], ['2', '3', 1]] };

const INF = Infinity;
// Chạy Dijkstra và ghi bảng theo mẫu giải tay trên lớp: mỗi ô là (dist,pre), dấu * là đỉnh min của bước kế tiếp
function dijkstra(g, s) {
  const V = g.names, adj = Object.fromEntries(V.map(v => [v, []]));
  for (const [u, v, w] of g.edges) { adj[u].push([v, w]); if (!g.directed) adj[v].push([u, w]); }
  const dist = Object.fromEntries(V.map(v => [v, INF])), pre = Object.fromEntries(V.map(v => [v, '-1'])), done = new Set(), order = [];
  dist[s] = 0;
  const cell = v => `(${dist[v] === INF ? '∞' : dist[v]},${pre[v]})`;
  const next = () => V.filter(v => !done.has(v) && dist[v] < INF).reduce((m, v) => (m === null || dist[v] < dist[m] ? v : m), null);
  const line = (a, b) => { const m = next(); return [a, b, ...V.map(v => (done.has(v) ? '' : cell(v) + (v === m ? '*' : '')))]; };
  const rows = [line('Kh/tạo', '/')];
  for (let k = 1, u; (u = next()) !== null; k++) {
    done.add(u); order.push(u);
    for (const [v, w] of adj[u]) if (!done.has(v) && dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pre[v] = u; }
    rows.push(line(String(k), u));
  }
  rows.push(['Kết quả', '', ...V.map(cell)]);
  return { rows, dist, pre, order };
}
const RG = dijkstra(G, 'a'), RH = dijkstra(H, '0'), RN = dijkstra(N, '0');
// Đối chiếu với bảng trong bài giảng trên lớp (đồ thị a..g) và trong bài 16, 17 của repo
assert.deepStrictEqual(RG.rows[1], ['1', 'a', '', '(3,a)*', '(18,a)', '(6,a)', '(9,a)', '(14,a)', '(∞,-1)']);
assert.deepStrictEqual(RG.rows[2], ['2', 'b', '', '', '(15,b)', '(5,b)*', '(9,a)', '(14,a)', '(∞,-1)']);
assert.deepStrictEqual(RG.rows[3], ['3', 'd', '', '', '(12,d)', '', '(8,d)*', '(13,d)', '(∞,-1)']);
assert.deepStrictEqual(RG.rows[4], ['4', 'e', '', '', '(12,d)*', '', '', '(12,e)', '(∞,-1)']);
assert.deepStrictEqual(RG.rows[5], ['5', 'c', '', '', '', '', '', '(12,e)*', '(16,c)']);
assert.deepStrictEqual(RG.rows[6], ['6', 'f', '', '', '', '', '', '', '(14,f)*']);
assert.deepStrictEqual(RG.rows[8], ['Kết quả', '', '(0,-1)', '(3,a)', '(12,d)', '(5,b)', '(8,d)', '(12,e)', '(14,f)']);
assert.deepStrictEqual(RH.rows[2], ['2', '2', '', '(3,2)*', '', '(10,2)', '(9,2)', '(∞,-1)']);
assert.deepStrictEqual(RH.rows[4], ['4', '3', '', '', '', '', '(9,2)*', '(14,3)']);
assert.deepStrictEqual(RH.rows[7], ['Kết quả', '', '(0,-1)', '(3,2)', '(2,0)', '(8,1)', '(9,2)', '(12,4)']);
assert.deepStrictEqual(RN.rows[5], ['Kết quả', '', '(0,-1)', '(5,0)', '(2,0)', '(3,2)']);

// Vẽ đồ thị; style(u, v) trả về kiểu của cạnh
const draw = (s, g, x, y, z, o = {}, style = () => ({})) =>
  graph(s, g.pos, g.edges.map(([u, v, w, t]) => [u, v, { w, t, ...style(u, v) }]), { x, y, z, directed: g.directed, ...o });
const onPath = p => (u, v) => (p.some((x, i) => (x === u && p[i + 1] === v) || (x === v && p[i + 1] === u)) ? { k: 'o' } : {});
const tree = r => (u, v) => (r.pre[v] === u || r.pre[u] === v ? { k: 'b' } : {});
const TW = 7.85, TX = RIGHT - TW, STAR = 'E7F1FB';
function trace(s, g, r, y, blank, o = {}) {
  const n = g.names.length, x = o.x ?? TX, w = o.w ?? TW, cw = (w - 1.75) / n;
  const head = ['Bước', 'Đỉnh min', ...g.names.map(v => v + '\n(dist,pre)')];
  const body = r.rows.map((row, i) => row.map((c, j) => (blank && i > 0 ? ' ' : c.endsWith('*') ? { t: c, fill: STAR, bold: true, color: C.text1 } : c)));
  table(s, [head, ...body], { x, y, w, colW: [0.85, 0.9, ...Array(n).fill(cw)], rowH: 0.38 }, { size: 14, align: 'center', margin: [0.03, 0.04, 0.03, 0.04] });
}

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 5', { placeholder: 'eyebrow' });
  s.addText('Thuật toán\nDijkstra', { placeholder: 'title' });
  s.addText('Chương 5, mục 5.1 đến 5.5: đường đi ngắn nhất trên đồ thị có trọng số', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, H.pos, H.edges.map(([u, v]) => [u, v]), { x: 8.2, y: 2.5, z: 1.05, dark: true, directed: true });
  s.addNotes('Buổi 5, 3 tiết. Nhắc lại tuần 3: BFS tìm đường đi ít cạnh nhất, nhưng không dùng được khi các cạnh có trọng số khác nhau. Dijkstra là một trong bốn dạng tự luận của đề thi cuối kỳ.');
}
{
  const s = content('Nội dung buổi học', 'Chương 5 học trong hai tuần. Tuần này: mục 5.1 đến 5.5. Tuần sau: Bellman–Ford và Floyd–Warshall.');
  const items = [['5.1 – 5.2', 'Đồ thị có trọng số và bài toán', 'Độ dài đường đi, đường đi ngắn nhất, các dạng bài toán'], ['5.3', 'Thuật toán Dijkstra', 'Ý tưởng tham lam, phép cập nhật dist, bảng giải tay'],
    ['5.4', 'Cài đặt', 'Hai cách chọn đỉnh có dist nhỏ nhất; code C#'], ['5.5', 'Vấn đề của Dijkstra', 'Vì sao cạnh có trọng số âm làm thuật toán sai']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn giải tay được Dijkstra bằng bảng (dist,pre), truy vết được đường đi, và biết khi nào không được dùng Dijkstra.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= 5.1 – 5.2
sec('Đồ thị có trọng số và bài toán');
divider('MỤC 5.1 – 5.2', 'Đồ thị có trọng số và bài toán', 'Độ dài đường đi · Đường đi ngắn nhất · Các dạng bài toán');
{
  const s = content('Độ dài của đường đi', 'Trọng số có thể là độ dài, thời gian, chi phí. Hỏi lớp: tính độ dài của đường đi a, b, c, g. Đáp: 3 + 12 + 4 = 19. Đồ thị này dùng suốt buổi học.');
  text(s, [{ t: '**Đồ thị có trọng số**: mỗi cạnh (u, v) được gán một số w(u, v).', bullet: true, after: 12 },
    { t: '**Độ dài đường đi** P, ký hiệu W(P): tổng trọng số của các cạnh trên đường đi đó.', bullet: true, after: 12 },
    { t: '**Đường đi ngắn nhất** từ s đến t: đường đi có độ dài nhỏ nhất trong tất cả các đường đi từ s đến t.', bullet: true, after: 18 },
    { t: 'Trong hình bên:', color: C.text1, bold: true, after: 6 },
    { t: 'P(a, g) = {a, d, f, g} có W(P) = 6 + 8 + 2 = {o:16}.', bullet: true, after: 6 },
    { t: 'Đó chưa phải đường đi ngắn nhất từ a đến g.', bullet: true }], { x: MX, y: TOP, w: 6.4, h: 4.6 });
  draw(s, G, 7.6, TOP + 0.2, 1.2, { kinds: { a: 'o', d: 'o', f: 'o', g: 'o' } }, onPath(['a', 'd', 'f', 'g']));
  cap(s, 'Màu cam: đường đi a, d, f, g có độ dài 16', 7.6, 5.75, 5.0);
}
{
  const s = content('Ít cạnh nhất chưa chắc là ngắn nhất', 'BFS sẽ chọn cạnh a–f vì chỉ có 1 cạnh, nhưng độ dài là 14. Đường a, b, d, e, f có 4 cạnh mà chỉ dài 12. Từ tuần này, "ngắn nhất" nghĩa là tổng trọng số nhỏ nhất. Hai khái niệm trùng nhau khi mọi cạnh có cùng trọng số.');
  text(s, [{ t: 'Đi từ a đến f:', color: C.text1, bold: true, after: 10 }], { x: MX, y: TOP, w: 6.4, h: 0.5 });
  table(s, [['Đường đi', 'Số cạnh', 'Độ dài'], ['a, f', '1', '14'], ['a, d, f', '2', '6 + 8 = 14'], ['a, b, d, f', '3', '3 + 2 + 8 = 13'], [{ t: 'a, b, d, e, f', bold: true, color: C.text1, fill: 'FDEBDD' }, { t: '4', bold: true, color: C.text1, fill: 'FDEBDD' }, { t: '3 + 2 + 3 + 4 = 12', bold: true, color: C.text1, fill: 'FDEBDD' }]],
    { x: MX, y: 2.4, w: 6.4, colW: [2.4, 1.3, 2.7], rowH: 0.5 }, { size: 17 });
  text(s, [{ t: 'BFS đếm số cạnh nên chọn đường **a, f**. Đường đi ngắn nhất lại là đường có nhiều cạnh nhất trong bảng.', after: 10 }, { t: 'Cần một thuật toán khác: **Dijkstra**.', color: C.text1 }], { x: MX, y: 5.15, w: 6.4, h: 1.4 });
  draw(s, G, 7.6, TOP + 0.2, 1.2, { kinds: { a: 'o', b: 'o', d: 'o', e: 'o', f: 'o' } }, onPath(['a', 'b', 'd', 'e', 'f']));
  cap(s, 'Màu cam: đường đi ngắn nhất từ a đến f, độ dài 12', 7.6, 5.75, 5.0);
}
{
  const s = content('Phát biểu bài toán', 'Môn học tập trung vào dạng một nguồn (Dijkstra, Bellman–Ford) và mọi cặp đỉnh (Floyd–Warshall). Bài toán một cặp đỉnh s, t được giải bằng thuật toán một nguồn từ s, có thể dừng sớm khi t đã được chọn.');
  text(s, [{ t: 'Cho đồ thị có trọng số G = (V, E) và **đỉnh nguồn s**. Tìm đường đi ngắn nhất từ s đến các đỉnh còn lại.', size: 22, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.1 });
  table(s, [['Dạng bài toán', 'Cần tìm', 'Thuật toán', 'Học ở'], ['**Một nguồn**, trọng số không âm', 'Từ s đến mọi đỉnh', 'Dijkstra', { t: 'Tuần này', bold: true, color: C.accent1 }], ['**Một nguồn**, có thể có trọng số âm', 'Từ s đến mọi đỉnh', 'Bellman–Ford', 'Tuần 6'], ['**Mọi cặp đỉnh**', 'Từ mọi u đến mọi v', 'Floyd–Warshall', 'Tuần 6']],
    { x: MX, y: 3.2, w: RIGHT - MX, colW: [4.6, 3.0, 2.73, 1.8], rowH: 0.6 }, { size: 17 });
  text(s, [{ t: 'Chỉ cần đường đi đến một đỉnh t? Vẫn chạy thuật toán một nguồn từ s, rồi truy vết đường đi đến t.', size: 18 }], { x: MX, y: 5.85, w: RIGHT - MX, h: 0.6 });
}

// ================= 5.3
sec('Thuật toán Dijkstra');
divider('MỤC 5.3', 'Thuật toán Dijkstra', 'Tìm đường đi ngắn nhất từ một đỉnh nguồn · Trọng số không âm');
{
  const s = content('Ý tưởng của thuật toán Dijkstra', 'Tham lam: mỗi bước chọn phương án tốt nhất tại thời điểm đó và không xét lại. Mảng dist lưu độ dài đường đi ngắn nhất tạm thời từ s. Khi một đỉnh được chọn thì dist của nó là kết quả cuối cùng; điều này chỉ đúng khi không có trọng số âm.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['1. Khởi tạo', 'dist[s] = 0 và dist[u] = ∞ với mọi đỉnh u khác s. Mọi đỉnh đều chưa xét, pre = -1.', C.accent1],
    ['2. Chọn đỉnh min', 'Trong các đỉnh **chưa xét**, chọn đỉnh u có **dist nhỏ nhất**. dist[u] lúc này đã tối ưu, không đổi nữa.', C.accent2],
    ['3. Cập nhật', 'Với mỗi đỉnh v kề u và chưa xét: nếu đi qua u ngắn hơn thì **cập nhật dist[v]** và ghi pre[v] = u.', C.accent3]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.0 }, { pad: 0.3 }));
  text(s, [{ t: 'Lặp lại bước 2 và 3 cho đến khi đã chọn hết các đỉnh. Dijkstra là một thuật toán **tham lam** (greedy).', size: 20, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 0.9 });
}
{
  const s = content('Phép cập nhật dist', 'Còn gọi là phép nới lỏng (relaxation). Trong hình: đường hiện tại từ s đến v dài 10. Đỉnh u vừa được chọn có dist[u] = 5, cạnh (u, v) có trọng số 3. Đi qua u chỉ dài 5 + 3 = 8 < 10, nên cập nhật dist[v] = 8 và pre[v] = u.');
  code(s, ['Nếu dist[v] > dist[u] + w(u, v)', '    dist[v] = dist[u] + w(u, v)', '    pre[v] = u'], { x: MX, y: TOP, w: 6.4, h: 1.5 }, { size: 17 });
  text(s, [{ t: 'Ví dụ:', color: C.text1, bold: true, after: 8 },
    { t: 'Đỉnh u vừa được chọn có dist[u] = 5.', bullet: true, after: 6 }, { t: 'v kề u với w(u, v) = 3, và đang có dist[v] = 10.', bullet: true, after: 6 },
    { t: 'Đi qua u: 5 + 3 = {o:8} < 10.', bullet: true, after: 6 }, { t: 'Cập nhật **dist[v] = 8**, **pre[v] = u**.', bullet: true }], { x: MX, y: 3.65, w: 6.4, h: 2.8 });
  graph(s, { s: [40, 200], u: [260, 40], v: [480, 200] }, [['s', 'u', { w: 5, k: 'o' }], ['u', 'v', { w: 3, k: 'o' }], ['s', 'v', { w: 10 }]], { x: 7.7, y: TOP + 0.6, z: 1.25, directed: true, kinds: { u: 'o' } });
  cap(s, 'Đường cũ đến v dài 10. Đường mới qua u dài 5 + 3 = 8', 7.5, 4.95, 5.1);
}
{
  const s = content('Mã giả của thuật toán Dijkstra', 'INF là một số rất lớn thay cho ∞. Nếu chỉ cần đường đi đến một đỉnh t thì dừng khi t được chọn, không phải khi dist[t] vừa có giá trị hữu hạn. Vòng lặp cũng dừng khi các đỉnh chưa xét đều có dist = INF: chúng không đến được từ s.');
  code(s, ['Dijkstra(s)', '    dist[v] = INF, pre[v] = -1  (với mọi đỉnh v)', '    dist[s] = 0', '    Lặp cho đến khi không có đỉnh nào được chọn', '        Chọn u = đỉnh chưa xét có dist nhỏ nhất', '        Đánh dấu đã xét đỉnh u', '        Xét các đỉnh v kề u mà chưa đánh dấu',
    '            Nếu dist[v] > dist[u] + w(u, v)', '                dist[v] = dist[u] + w(u, v)', '                pre[v] = u'], { x: MX, y: TOP, w: 7.6, h: 3.9 }, { size: 15 });
  text(s, [{ t: 'Input: đồ thị G, đỉnh nguồn s. Output: dist và pre của mọi đỉnh.', size: 16 }], { x: MX, y: 5.95, w: 7.6, h: 0.4 });
  card(s, [{ t: 'Đã chọn là xong', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Khi u được chọn, dist[u] đã tối ưu. Các bước sau không xử lý u nữa.', size: 18 }], { x: 8.6, y: TOP, w: RIGHT - 8.6, h: 2.0 });
  card(s, [{ t: 'Dừng sớm', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Chỉ cần đường đi đến t thì dừng khi **t được chọn**.', size: 18 }], { x: 8.6, y: 4.1, w: RIGHT - 8.6, h: 1.9 });
}
{
  const s = content('Ví dụ: Dijkstra từ đỉnh a', 'Mẫu bảng dùng khi làm bài thi. Mỗi ô ghi (dist,pre). Dòng k ghi kết quả sau khi chọn đỉnh min ở bước k và cập nhật các đỉnh kề. Dấu * là đỉnh chưa chọn có dist nhỏ nhất: đó là đỉnh min của bước kế tiếp. Đỉnh đã chọn thì để trống. Ở bước 4, c và f cùng có dist = 12: chọn đỉnh đứng trước theo thứ tự chữ cái.');
  draw(s, G, MX + 0.05, TOP + 0.3, 0.95, { r: 0.22 });
  cap(s, 'Đỉnh nguồn: a', MX, 4.75, 4.0);
  trace(s, G, RG, TOP - 0.1, false);
  text(s, [{ t: 'Mỗi ô là (dist,pre). Dấu * : đỉnh chưa chọn có dist nhỏ nhất, là đỉnh min của bước kế tiếp. Ô trống: đỉnh đã được chọn.', size: 16 }], { x: TX, y: 5.85, w: TW, h: 0.7 });
}
{
  const s = content('Đọc kết quả: đường đi và cây đường đi ngắn nhất', 'Truy vết ngược theo pre từ đỉnh đích về nguồn, giống BFS. Các cạnh (pre[v], v) tạo thành cây đường đi ngắn nhất gốc a: 6 cạnh cho 7 đỉnh. Nội dung ôn thi có yêu cầu vẽ cây này.');
  text(s, [{ t: 'Dòng **Kết quả** cho biết dist và pre của mọi đỉnh.', bullet: true, after: 12 },
    { t: 'Đường đi đến g: truy ngược theo pre.', bullet: true, after: 6 }, { t: 'g ← f ← e ← d ← b ← a', size: 20, bold: true, color: C.text1, after: 6 },
    { t: 'Đường đi ngắn nhất từ a đến g là **{a, b, d, e, f, g}**, độ dài **14**.', bullet: true, after: 12 },
    { t: 'Các cạnh (pre[v], v) tạo thành **cây đường đi ngắn nhất** gốc a.', bullet: true }], { x: MX, y: TOP, w: 6.4, h: 3.3 });
  table(s, [['v', ...G.names], ['dist', ...G.names.map(v => String(RG.dist[v]))], ['pre', ...G.names.map(v => RG.pre[v])]], { x: MX, y: 5.05, w: 6.4, colW: [1.01, ...Array(7).fill(0.77)], rowH: 0.42 }, { size: 16, headCol: true, align: 'center' });
  draw(s, G, 7.6, TOP + 0.2, 1.2, { kinds: { a: 'o' } }, tree(RG));
  cap(s, 'Màu xanh: cây đường đi ngắn nhất gốc a', 7.6, 5.75, 5.0);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: Dijkstra từ đỉnh 0 (đáp án)' : 'Bài tập: Dijkstra từ đỉnh 0',
    answer ? 'Đường đi đến 5: 5 ← 4 ← 2 ← 0, tức 0, 2, 4, 5, độ dài 12. Lưu ý dist[1] giảm từ 4 xuống 3 ở bước 2, và dist[5] giảm từ 14 xuống 12 ở bước 5.' : 'Cho lớp làm 10 phút. Đồ thị có hướng: chỉ cập nhật theo chiều mũi tên. Sau khi xong bảng, yêu cầu viết đường đi ngắn nhất từ 0 đến 5. Slide sau là đáp án.');
  draw(s, H, MX + 0.05, TOP + 0.4, 0.95, { r: 0.22 });
  cap(s, 'Đỉnh nguồn: 0', MX, 4.35, 3.9);
  if (answer) text(s, [{ t: 'Đường đi đến 5:', size: 16, after: 4 }, { t: '0, 2, 4, 5 (độ dài 12)', size: 18, bold: true, color: C.text1 }], { x: MX, y: 4.9, w: 3.9, h: 0.9 });
  trace(s, H, RH, TOP - 0.1, !answer);
}

// ================= 5.4
sec('Cài đặt');
divider('MỤC 5.4', 'Cài đặt thuật toán Dijkstra', 'Hai cách chọn đỉnh có dist nhỏ nhất · Code C#');
{
  const s = content('Chọn đỉnh chưa xét có dist nhỏ nhất', 'Cách 1 đủ dùng cho các bài thực hành. Cách 2 nhanh hơn với đồ thị thưa. PriorityQueue không cho giảm độ ưu tiên, nên mỗi khi dist[v] giảm ta thêm một bản mới (v, dist[v]); khi lấy ra phải kiểm tra đỉnh đó đã xét chưa. Tình huống này giống DFS bằng stack ở tuần 4.');
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'Cách 1: duyệt mảng', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Dùng một vòng lặp duyệt mọi đỉnh chưa xét để tìm đỉnh có dist nhỏ nhất.', size: 18, after: 10 },
    { t: 'Độ phức tạp: **O(V² + E)**', size: 18, after: 6 }, { t: 'Đơn giản, hợp với đồ thị nhỏ hoặc dày.', size: 18 }], { x: MX, y: TOP, w, h: 3.2 }, { pad: 0.3 });
  card(s, [{ t: 'Cách 2: hàng đợi ưu tiên', size: 22, bold: true, color: C.accent3, head: true, after: 10 }, { t: 'Dùng PriorityQueue<TElement, TPriority> (.NET 6 trở lên) để lấy nhanh đỉnh có dist nhỏ nhất.', size: 18, after: 10 },
    { t: 'Độ phức tạp: **O((V + E) log V)**', size: 18, after: 6 }, { t: 'Hợp với đồ thị thưa, nhiều đỉnh.', size: 18 }], { x: MX + w + 0.4, y: TOP, w, h: 3.2 }, { pad: 0.3 });
  text(s, [{ t: 'Với cách 2, một đỉnh có thể nằm trong hàng đợi **nhiều lần**. Mỗi khi lấy một đỉnh ra, kiểm tra xem nó đã được xét chưa.', size: 18 }], { x: MX, y: 5.4, w: RIGHT - MX, h: 0.9 });
}
{
  const s = content('Cài đặt bằng C#: duyệt mảng', 'Đồ thị lưu bằng danh sách kề có trọng số: adj[u] chứa các cặp (v, w). INF = int.MaxValue / 2 để phép cộng dist[u] + w không bị tràn số. Thực hành tuần này: Bài 7, tìm đường đi ngắn nhất bằng Dijkstra.');
  code(s, ['static void Dijkstra(List<(int V, int W)>[] adj, int s,', '                     int[] dist, int[] pre)', '{', '    int n = adj.Length;', '    bool[] done = new bool[n];', '    Array.Fill(dist, INF); Array.Fill(pre, -1);', '    dist[s] = 0;', '    for (int k = 0; k < n; k++)', '    {',
    '        int u = -1;', '        for (int v = 0; v < n; v++)', '            if (!done[v] && (u == -1 || dist[v] < dist[u])) u = v;', '        if (dist[u] == INF) break;', '        done[u] = true;', '        foreach (var (v, w) in adj[u])', '            if (!done[v] && dist[u] + w < dist[v])',
    '            { dist[v] = dist[u] + w; pre[v] = u; }', '    }', '}'], { x: MX, y: TOP - 0.15, w: 8.2, h: 4.95 }, { size: 14 });
  text(s, [{ t: 'INF', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'const int INF = int.MaxValue / 2;', size: 15, after: 4 }, { t: 'Chia 2 để dist[u] + w không tràn số.', size: 16, after: 16 },
    { t: 'done[u]', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'true khi u đã được chọn.', size: 16, after: 16 },
    { t: 'Dừng sớm', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'dist[u] == INF: các đỉnh còn lại không đến được từ s.', size: 16 }], { x: 9.1, y: TOP, w: RIGHT - 9.1, h: 4.6 });
}

// ================= 5.5
sec('Vấn đề của Dijkstra');
divider('MỤC 5.5', 'Vấn đề của thuật toán Dijkstra', 'Cạnh có trọng số âm · Chu trình âm');
{
  const s = content('Dijkstra sai khi có cạnh trọng số âm', 'Ở bước 2, Dijkstra chọn đỉnh 2 với dist = 2 và coi như đã tối ưu. Đến bước 4 mới xét cạnh (1, 2): 5 + (-4) = 1 < 2, nhưng đỉnh 2 đã được chọn nên bị bỏ qua. Sai lầm lan sang đỉnh 3. Nguy hiểm: thuật toán vẫn dừng bình thường, không báo lỗi.');
  draw(s, N, MX + 0.2, TOP + 0.3, 0.95, { r: 0.23 }, (u, v) => (u === '1' && v === '2' ? { k: 'o' } : {}));
  cap(s, 'Cung (1, 2) có trọng số -4', MX, 4.05, 3.4);
  trace(s, N, RN, TOP - 0.1, false, { x: 4.6, w: RIGHT - 4.6 });
  table(s, [['v', '0', '1', '2', '3'], ['dist của Dijkstra', '0', '5', { t: '2', bold: true, color: C.accent2 }, { t: '3', bold: true, color: C.accent2 }], ['Khoảng cách đúng', '0', '5', { t: '1', bold: true, color: C.accent3 }, { t: '2', bold: true, color: C.accent3 }]],
    { x: 4.6, y: 4.95, w: RIGHT - 4.6, colW: [3.33, 1.2, 1.2, 1.2, 1.2], rowH: 0.42 }, { size: 16, headCol: true, align: 'center' });
  text(s, [{ t: 'Đường 0, 1, 2 dài 5 + (-4) = 1, ngắn hơn cạnh (0, 2). Nhưng đỉnh 2 đã được chọn từ bước 2.', size: 16 }], { x: MX, y: 4.7, w: 3.7, h: 1.4 });
}
{
  const s = content('Điều kiện để dùng Dijkstra', 'Dijkstra giả định: khi một đỉnh được chọn thì đường đi ngắn nhất đến nó đã tối ưu. Cạnh âm phá vỡ giả định này. Cộng một hằng số vào mọi cạnh không sửa được, vì đường nhiều cạnh bị cộng nhiều hơn. Với chu trình âm, mỗi lần đi thêm một vòng thì độ dài lại giảm, nên không tồn tại đường đi ngắn nhất.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Không có trọng số âm', 'Dijkstra chỉ đúng khi **mọi trọng số không âm**. Có cạnh âm, kết quả có thể sai mà thuật toán không báo lỗi.', C.accent2],
    ['Chu trình âm', 'Chu trình có tổng trọng số âm: đi thêm một vòng thì độ dài giảm thêm, nên **không tồn tại** đường đi ngắn nhất.', C.accent1],
    ['Giải pháp', 'Đồ thị có cạnh âm: dùng **Bellman–Ford**. Thuật toán này chậm hơn nhưng phát hiện được chu trình âm. Học ở tuần 6.', C.accent3]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.4 }, { pad: 0.3 }));
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Đang chạy Dijkstra, đỉnh đích t vừa có dist[t] = 14. Dừng thuật toán được chưa?', { placeholder: 'title' });
  text(s, [{ t: answer ? 'Chưa' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'dist[t] còn có thể giảm. Chỉ dừng khi t được chọn làm đỉnh min. Trong bài tập, dist[5] = 14 ở bước 4 rồi giảm còn 12 ở bước 5.' : 'Gợi ý: xem lại cột của đỉnh 5 trong bài tập.', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 9.8, h: 2.5 });
  s.addNotes(answer ? 'Giá trị dist chỉ là tạm thời cho đến khi đỉnh được chọn.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 7, tìm đường đi ngắn nhất bằng Dijkstra. Demo từng bước trong repo: các thư mục 15, 16 và 17.');
  text(s, ['**Độ dài đường đi** là tổng trọng số các cạnh; ngắn nhất không có nghĩa là ít cạnh nhất.', '**Dijkstra**: mỗi bước chọn đỉnh chưa xét có dist nhỏ nhất, rồi cập nhật các đỉnh kề.', 'Cập nhật: nếu dist[v] > dist[u] + w(u, v) thì gán lại dist[v] và pre[v] = u.',
    'Giải tay bằng bảng **(dist,pre)**; truy vết đường đi ngược theo pre.', 'Độ phức tạp: O(V² + E), hoặc O((V + E) log V) với hàng đợi ưu tiên.', 'Chỉ dùng khi **không có trọng số âm**.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Lập bảng Dijkstra từ **đỉnh g** cho đồ thị a đến g trong ví dụ, rồi vẽ cây đường đi ngắn nhất gốc g.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 5 (tiếp): thuật toán Bellman–Ford và Floyd–Warshall.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-05.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
