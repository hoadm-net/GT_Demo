// Tuần 7 – Chương 6 (6.1, 6.2.1). Cây và cây khung
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 7 · Cây và cây khung';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 7: Cây và cây khung', footer: FOOT, eyebrow: 'CHƯƠNG 6 · CÂY KHUNG VÀ CÂY KHUNG NHỎ NHẤT', author: 'Đinh Minh Hòa' });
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

// ---- Các đồ thị của buổi học
const E = list => list.split(' ').map(e => e.split('-'));
// T1: một cây 7 đỉnh
const PT = { 0: [200, 20], 1: [90, 120], 2: [310, 120], 3: [30, 240], 4: [150, 240], 5: [250, 240], 6: [370, 240] };
const TREE = E('0-1 0-2 1-3 1-4 2-5 2-6');
// B: đồ thị 8 đỉnh đã dùng ở tuần 3
const B = { names: '01234567'.split(''), pos: { 0: [40, 150], 1: [190, 50], 2: [190, 250], 3: [340, 20], 4: [340, 150], 5: [340, 280], 6: [490, 80], 7: [490, 230] }, edges: E('0-1 0-2 1-3 1-4 2-4 2-5 3-6 4-6 5-7 6-7') };
// L: đồ thị có trọng số trong bài giảng trên lớp (dùng cho Kruskal và Prim ở tuần 8)
const L = { names: 'abcdefg'.split(''), pos: { a: [40, 170], b: [190, 40], c: [450, 40], d: [580, 170], e: [450, 300], f: [190, 300], g: [330, 170] },
  edges: [['f', 'g', 2], ['b', 'g', 3], ['d', 'e', 4], ['a', 'b', 5], ['a', 'f', 8], ['b', 'f', 10], ['e', 'g', 12], ['d', 'g', 14], ['b', 'c', 16], ['e', 'f', 18], ['c', 'd', 26], ['c', 'g', 30]] };

const adjOf = g => { const a = Object.fromEntries(g.names.map(v => [v, []])); for (const [u, v] of g.edges) { a[u].push(v); a[v].push(u); } for (const v of g.names) a[v].sort(); return a; };
function dfsTree(g, s) { const adj = adjOf(g), seen = new Set(), T = []; const go = u => { seen.add(u); for (const v of adj[u]) if (!seen.has(v)) { T.push([u, v]); go(v); } }; go(s); return T; }
function bfsTree(g, s) { const adj = adjOf(g), seen = new Set([s]), T = [], q = [s]; while (q.length) { const u = q.shift(); for (const v of adj[u]) if (!seen.has(v)) { seen.add(v); T.push([u, v]); q.push(v); } } return T; }
function kruskal(g) { const comp = Object.fromEntries(g.names.map(v => [v, v])), T = []; for (const [u, v, w] of [...g.edges].sort((x, y) => x[2] - y[2])) if (comp[u] !== comp[v]) { const old = comp[v]; for (const x of g.names) if (comp[x] === old) comp[x] = comp[u]; T.push([u, v, w]); } return T; }
const has = (T, u, v) => T.some(e => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u));
const weight = (g, T) => T.reduce((sum, [u, v]) => sum + g.edges.find(e => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u))[2], 0);
const show = T => T.map(([u, v]) => `(${u}, ${v})`).join(', ');
const BD = dfsTree(B, '0'), BB = bfsTree(B, '0'), LD = dfsTree(L, 'a'), LB = bfsTree(L, 'a'), LK = kruskal(L);
assert.strictEqual(show(BD), '(0, 1), (1, 3), (3, 6), (6, 4), (4, 2), (2, 5), (5, 7)');
assert.strictEqual(show(BB), '(0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (3, 6), (5, 7)');
assert.strictEqual(LD.length, 6); assert.strictEqual(LB.length, 6);
assert.strictEqual(weight(L, LK), 42);                               // bài giảng trên lớp: cây khung nhỏ nhất có tổng trọng số 42
assert.strictEqual(show(LK), '(f, g), (b, g), (d, e), (a, b), (e, g), (b, c)');
const drawG = (s, g, T, x, y, z, o = {}, k = 'b') => graph(s, g.pos, g.edges.map(([u, v, w]) => [u, v, { ...(o.weights ? { w } : {}), ...(T && has(T, u, v) ? { k } : {}) }]), { x, y, z, r: o.r, kinds: o.kinds });
const drawT = (s, edges, x, y, z, o = {}) => graph(s, PT, edges.map(e => [e[0], e[1], e[2] || {}]), { x, y, z, ...o });

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 7', { placeholder: 'eyebrow' });
  s.addText('Cây và\ncây khung', { placeholder: 'title' });
  s.addText('Chương 6, mục 6.1: cây, cây khung và cách tìm cây khung', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, PT, TREE.map(e => [e[0], e[1]]), { x: 8.4, y: 2.3, z: 1.3, dark: true });
  s.addNotes('Buổi 7, 3 tiết. Nhắc lại tuần 3 và 4: cây BFS và cây DFS. Hôm nay nhìn chúng dưới một tên chung: cây khung của đồ thị.');
}
{
  const s = content('Nội dung buổi học', 'Tuần này học khái niệm và cách tìm một cây khung bất kỳ. Tuần sau học hai thuật toán tìm cây khung nhỏ nhất: Kruskal và Prim.');
  const items = [['6.1.1', 'Cây và rừng', 'Định nghĩa và sáu cách phát biểu tương đương của cây'], ['6.1.1', 'Cây khung', 'Cây chứa mọi đỉnh của đồ thị, chỉ dùng cạnh của đồ thị'],
    ['6.1.2 – 6.1.3', 'Tìm cây khung', 'Dùng DFS hoặc BFS; cài đặt bằng C#'], ['6.2.1', 'Cây khung nhỏ nhất', 'Định nghĩa và bài toán, chuẩn bị cho tuần 8']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn nhận biết được cây, tìm được cây khung của một đồ thị bằng DFS hoặc BFS, và hiểu bài toán cây khung nhỏ nhất.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= Cây và rừng
sec('Cây và rừng');
divider('MỤC 6.1.1', 'Cây và rừng', 'Đồ thị vô hướng, liên thông và không có chu trình');
{
  const s = content('Cây', 'Hai điều kiện phải có đồng thời. G₂ liên thông nhưng có chu trình 1, 3, 4, 1. G₃ không có chu trình nhưng không liên thông. Hỏi lớp: G₁ có bao nhiêu đỉnh, bao nhiêu cạnh? 7 đỉnh, 6 cạnh.');
  text(s, [{ t: '**Cây** (tree) là một đồ thị vô hướng, **liên thông** và **không có chu trình**.', size: 22, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 0.6 });
  const z = 0.9, w = 3.85;
  [[TREE, 'G₁ là cây', 'Liên thông, không có chu trình', {}], [[...TREE.slice(0, 2), ['1', '3', { k: 'o' }], ['1', '4', { k: 'o' }], ...TREE.slice(4), ['3', '4', { k: 'o' }]], 'G₂ không phải là cây', 'Có chu trình 1, 3, 4, 1', {}],
    [TREE.filter(e => e.join('-') !== '0-2'), 'G₃ không phải là cây', 'Không liên thông', { kinds: { 2: 'g', 5: 'g', 6: 'g' } }]].forEach(([edges, name, why, o], i) => {
    const x = MX + i * 4.14;
    drawT(s, edges, x + 0.55, 2.85, z, o);
    text(s, [{ t: name, size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: why, size: 16, align: 'center' }], { x, y: 5.0, w, h: 1.0 });
  });
}
{
  const s = content('Rừng', 'Mỗi cây trong rừng có số cạnh ít hơn số đỉnh 1. Rừng có n đỉnh và k cây thì có n – k cạnh. Trong hình: 9 đỉnh, 3 cây, 6 cạnh. Một cây cũng là một rừng chỉ gồm một cây. Đỉnh cô lập cũng là một cây.');
  text(s, [{ t: '**Rừng** (forest) là một đồ thị mà mỗi thành phần liên thông của nó là một cây.', bullet: true, after: 12 },
    { t: 'Nói cách khác: rừng là đồ thị vô hướng **không có chu trình**.', bullet: true, after: 12 },
    { t: 'Rừng có n đỉnh và k cây thì có **n – k cạnh**.', bullet: true, after: 18 },
    { t: 'Trong hình bên: 9 đỉnh, 3 cây, nên có 9 – 3 = 6 cạnh.', color: C.text1 }], { x: MX, y: TOP, w: 6.2, h: 3.6 });
  graph(s, { 0: [80, 30], 1: [30, 140], 2: [130, 140], 3: [130, 250], 4: [270, 60], 5: [270, 200], 6: [420, 30], 7: [380, 150], 8: [470, 150] },
    E('0-1 0-2 2-3 4-5 6-7 6-8').map(e => [e[0], e[1]]), { x: 7.6, y: TOP + 0.4, z: 1.25, kinds: { 4: 'g', 5: 'g', 6: 'o', 7: 'o', 8: 'o' } });
  cap(s, 'Một rừng gồm 3 cây', 7.6, 5.3, 4.9);
}
{
  const s = content('Định lý: sáu cách nhận biết một cây', 'Cho đồ thị vô hướng G có n đỉnh, sáu mệnh đề này tương đương. Hay dùng nhất khi lập trình là mệnh đề 2 và 3: chỉ cần đếm cạnh rồi kiểm tra một trong hai điều kiện. Mệnh đề 4: mọi cạnh của cây đều là cạnh cầu.');
  text(s, [{ t: 'Cho đồ thị vô hướng G có n đỉnh. Các mệnh đề sau là **tương đương**:', color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 0.5 });
  const items = ['G là một cây.', 'G không có chu trình và có **n – 1 cạnh**.', 'G liên thông và có **n – 1 cạnh**.', 'G liên thông, và bỏ đi một cạnh bất kỳ thì G mất tính liên thông.', 'Hai đỉnh bất kỳ của G được nối với nhau bởi **đúng một đường đi**.', 'G không có chu trình, nhưng thêm một cạnh bất kỳ thì được **đúng một chu trình**.'];
  const w = (RIGHT - MX - 0.8) / 3, h = 1.75;
  items.forEach((t, i) => card(s, [{ t: '(' + (i + 1) + ')', size: 20, bold: true, color: C.accent1, head: true, after: 6 }, { t, size: 17 }], { x: MX + (i % 3) * (w + 0.4), y: 2.5 + Math.floor(i / 3) * (h + 0.3), w, h }, { pad: 0.24 }));
}
{
  const s = content('Minh họa định lý', 'Bên trái: bỏ cạnh (0, 2) thì cây tách thành hai phần, vì mỗi cạnh của cây là một cạnh cầu. Bên phải: thêm cạnh (4, 5) thì xuất hiện đúng một chu trình 4, 1, 0, 2, 5, 4, vì trước đó giữa 4 và 5 có đúng một đường đi.');
  const z = 1.0;
  drawT(s, TREE.filter(e => e.join('-') !== '0-2'), MX + 1.0, TOP + 0.2, z, { kinds: { 2: 'g', 5: 'g', 6: 'g' } });
  text(s, [{ t: 'Bỏ một cạnh: mất liên thông', size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 6 }, { t: 'Bỏ cạnh (0, 2): cây tách thành hai thành phần liên thông. Mỗi cạnh của cây là một cạnh cầu.', size: 17, align: 'center' }], { x: MX, y: 4.5, w: 5.6, h: 1.6 });
  const cyc = ['1-4', '0-1', '0-2', '2-5'];
  drawT(s, [...TREE.map(e => [e[0], e[1], cyc.includes(e.join('-')) ? { k: 'o' } : {}]), ['4', '5', { k: 'o' }]], 7.2 + 1.0, TOP + 0.2, z);
  text(s, [{ t: 'Thêm một cạnh: đúng một chu trình', size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 6 }, { t: 'Thêm cạnh (4, 5): xuất hiện chu trình 4, 1, 0, 2, 5, 4, và chỉ một chu trình đó.', size: 17, align: 'center' }], { x: 7.1, y: 4.5, w: 5.6, h: 1.6 });
}
{
  const P5 = { 0: [100, 20], 1: [190, 90], 2: [155, 190], 3: [45, 190], 4: [10, 90] };
  const quiz = [['A', E('0-1 1-2 2-3 3-4'), 'Là cây', '5 đỉnh, 4 cạnh, liên thông'], ['B', E('0-1 0-2 0-3 0-4 2-3'), 'Không', 'Có chu trình 0, 2, 3, 0'], ['C', E('0-1 1-2 3-4'), 'Không', 'Không liên thông'], ['D', E('0-1 0-2 0-3 0-4'), 'Là cây', '5 đỉnh, 4 cạnh, liên thông']];
  for (const answer of [false, true]) {
    const s = content(answer ? 'Bài tập: đồ thị nào là cây? (đáp án)' : 'Bài tập: đồ thị nào là cây?',
      answer ? 'A và D là cây. B có 5 cạnh trên 5 đỉnh nên chắc chắn có chu trình. C chỉ có 3 cạnh trên 5 đỉnh nên không thể liên thông. Mẹo: đếm cạnh trước, cây 5 đỉnh phải có đúng 4 cạnh.' : 'Cho lớp làm 3 phút. Gợi ý: đếm số cạnh trước, rồi kiểm tra liên thông hoặc chu trình. Slide sau là đáp án.');
    const w = (RIGHT - MX) / 4;
    quiz.forEach(([name, edges, verdict, why], i) => {
      const x = MX + i * w;
      graph(s, P5, edges.map(e => [e[0], e[1]]), { x: x + 0.55, y: TOP + 0.5, z: 1.0, r: 0.23 });
      text(s, [{ t: 'Đồ thị ' + name, size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 6 },
        ...(answer ? [{ t: verdict, size: 20, bold: true, color: verdict === 'Là cây' ? C.accent3 : C.accent2, align: 'center', after: 4 }, { t: why, size: 16, align: 'center' }] : [])], { x, y: 4.3, w: w - 0.1, h: 1.7 });
    });
  }
}

// ================= Cây khung
sec('Cây khung');
divider('MỤC 6.1.1', 'Cây khung', 'Spanning tree · Cây chứa mọi đỉnh của đồ thị');
{
  const s = content('Cây khung của đồ thị', 'T₁ là cây BFS gốc 0 và T₂ là cây DFS gốc 0 của tuần 3 và tuần 4. Cả hai đều chứa đủ 8 đỉnh, có 7 cạnh, và chỉ dùng cạnh của G. Một đồ thị thường có nhiều cây khung.');
  text(s, [{ t: '**Cây khung** của đồ thị vô hướng, liên thông G = (V, E) là một cây T = (V, E′) với E′ ⊆ E: cây chứa **tất cả các đỉnh** của G, và mỗi cạnh của cây là một cạnh của G.', color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.0 });
  const z = 0.82, w = 3.85;
  [[null, 'Đồ thị G', '8 đỉnh, 10 cạnh'], [BB, 'Cây khung T₁', '7 cạnh, tìm bằng BFS từ đỉnh 0'], [BD, 'Cây khung T₂', '7 cạnh, tìm bằng DFS từ đỉnh 0']].forEach(([T, name, d], i) => {
    const x = MX + i * 4.14;
    drawG(s, B, T, x + 0.35, 3.2, z, { r: 0.21 });
    text(s, [{ t: name, size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: d, size: 16, align: 'center' }], { x, y: 5.3, w, h: 0.9 });
  });
}
{
  const s = content('Tính chất của cây khung', 'Đồ thị G ở slide trước: n = 8, m = 10, nên mọi cây khung có 7 cạnh và phải bỏ đi 10 – 7 = 3 cạnh. Nếu đồ thị không liên thông thì không có cây khung; khi đó mỗi thành phần liên thông có một cây khung riêng, hợp lại thành rừng khung.');
  const w = (RIGHT - MX - 0.4) / 2, h = 1.95;
  [['Luôn có n – 1 cạnh', 'Mọi cây khung của đồ thị n đỉnh đều có đúng **n – 1 cạnh**. Từ đồ thị m cạnh phải bỏ đi m – (n – 1) cạnh.', C.accent1],
    ['Không duy nhất', 'Một đồ thị thường có **nhiều** cây khung. Đồ thị là cây thì chỉ có một cây khung: chính nó.', C.accent3],
    ['Cần liên thông', 'Đồ thị có cây khung **khi và chỉ khi** nó liên thông.', C.accent2],
    ['Rừng khung', 'Đồ thị không liên thông có k thành phần: mỗi thành phần có một cây khung, tổng cộng **n – k cạnh**.', C.text1]]
    .forEach(([hd, t, col], i) => card(s, [{ t: hd, size: 21, bold: true, color: col, head: true, after: 8 }, { t, size: 18 }], { x: MX + (i % 2) * (w + 0.4), y: TOP + 0.05 + Math.floor(i / 2) * (h + 0.3), w, h }, { pad: 0.26 }));
}

// ================= Tìm cây khung
sec('Tìm cây khung');
divider('MỤC 6.1.2 – 6.1.3', 'Tìm cây khung', 'Bằng DFS hoặc BFS · Cài đặt bằng C#');
{
  const s = content('Tìm cây khung bằng DFS', 'Chỉ thêm một dòng so với DFS của tuần 4: mỗi khi từ u đi sang một đỉnh v chưa viếng thăm, thêm cạnh (u, v) vào T. Kết quả chính là cây DFS. Trong hình: các cạnh được thêm theo thứ tự ' + show(BD) + '.');
  code(s, ['SpanningTree()', '    visited[v] = false (với mọi đỉnh v)', '    T = rỗng', '    u = một đỉnh bất kỳ', '    DFS(u)', '', 'DFS(u)', '    visited[u] = true', '    Xét các đỉnh v kề u', '        Nếu visited[v] = false', '            Thêm cạnh (u, v) vào T', '            DFS(v)'], { x: MX, y: TOP, w: 6.3, h: 4.3 }, { size: 15 });
  drawG(s, B, BD, 7.9, TOP + 0.2, 1.05, { kinds: { 0: 'o' } });
  cap(s, 'DFS từ đỉnh 0, xét đỉnh kề từ nhỏ đến lớn', 7.6, 4.75, 5.0);
  text(s, [{ t: 'T = {' + show(BD) + '}', size: 16, align: 'center' }], { x: 7.3, y: 5.2, w: 5.4, h: 0.9 });
}
{
  const s = content('Tìm cây khung bằng BFS', 'Tương tự với BFS của tuần 3: khi phát hiện đỉnh v mới từ u, thêm cạnh (u, v) vào T. Kết quả là cây BFS. Hai cách cho hai cây khung khác nhau, cả hai đều đúng. Độ phức tạp vẫn là O(V + E).');
  code(s, ['SpanningTree()', '    visited[v] = false (với mọi đỉnh v)', '    T = rỗng, q = rỗng', '    u = một đỉnh bất kỳ', '    Thêm u vào q; visited[u] = true', '    Lặp cho đến khi q rỗng', '        Lấy u từ đầu q', '        Xét các đỉnh v kề u', '            Nếu visited[v] = false',
    '                Thêm cạnh (u, v) vào T', '                Thêm v vào q', '                visited[v] = true'], { x: MX, y: TOP, w: 6.3, h: 4.3 }, { size: 15 });
  drawG(s, B, BB, 7.9, TOP + 0.2, 1.05, { kinds: { 0: 'o' } });
  cap(s, 'BFS từ đỉnh 0, xét đỉnh kề từ nhỏ đến lớn', 7.6, 4.75, 5.0);
  text(s, [{ t: 'T = {' + show(BB) + '}', size: 16, align: 'center' }], { x: 7.3, y: 5.2, w: 5.4, h: 0.9 });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: tìm cây khung từ đỉnh a (đáp án)' : 'Bài tập: tìm cây khung từ đỉnh a',
    answer ? 'DFS: ' + show(LD) + '. BFS: ' + show(LB) + '. Cả hai cây đều có 6 cạnh cho 7 đỉnh. Đồ thị này sẽ được dùng lại ở tuần 8, khi có thêm trọng số.' : 'Cho lớp làm 8 phút. Xét đỉnh kề theo thứ tự chữ cái. Yêu cầu: liệt kê các cạnh của cây khung theo thứ tự được thêm vào. Slide sau là đáp án.');
  text(s, [{ t: 'Tìm cây khung của đồ thị G bằng **DFS** và bằng **BFS**, xuất phát từ đỉnh a. Xét các đỉnh kề theo thứ tự chữ cái.', color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 0.9 });
  const z = 0.74, w = 3.85;
  [[null, 'Đồ thị G', '7 đỉnh, 12 cạnh'], [answer ? LD : null, 'Cây khung tìm bằng DFS', answer ? show(LD) : ''], [answer ? LB : null, 'Cây khung tìm bằng BFS', answer ? show(LB) : '']].forEach(([T, name, d], i) => {
    const x = MX + i * 4.14;
    if (i === 0 || answer) drawG(s, L, T, x + 0.35, 3.0, z, { r: 0.21, kinds: { a: 'o' } });
    text(s, [{ t: name, size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: d || ' ', size: 15, align: 'center' }], { x, y: 5.05, w, h: 1.3 });
  });
}
{
  const s = content('Cài đặt bằng C#: tìm cây khung bằng DFS', 'Danh sách tree chứa các cạnh của cây khung. Sau khi chạy, nếu tree.Count khác n – 1 thì đồ thị không liên thông và không có cây khung. Bản BFS làm tương tự: thêm tree.Add((u, v)) vào chỗ phát hiện đỉnh mới.');
  code(s, ['static void DFS(List<int>[] adj, int u, bool[] visited,', '                List<(int U, int V)> tree)', '{', '    visited[u] = true;', '    foreach (int v in adj[u])', '        if (!visited[v])', '        {', '            tree.Add((u, v));', '            DFS(adj, v, visited, tree);', '        }', '}', '',
    '// Gọi từ đỉnh 0', 'var tree = new List<(int U, int V)>();', 'DFS(adj, 0, new bool[adj.Length], tree);'], { x: MX, y: TOP - 0.05, w: 7.7, h: 4.1 }, { size: 14 });
  text(s, [{ t: 'Chỉ thêm một dòng', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'So với DFS của tuần 4, chỉ thêm tree.Add((u, v)).', size: 16, after: 16 },
    { t: 'Kiểm tra liên thông', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Nếu tree.Count khác n – 1 thì đồ thị không liên thông, không có cây khung.', size: 16, after: 16 },
    { t: 'Độ phức tạp', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'O(V + E), như DFS và BFS.', size: 16 }], { x: 8.6, y: TOP, w: RIGHT - 8.6, h: 4.6 });
}

// ================= Cây khung nhỏ nhất
sec('Cây khung nhỏ nhất');
divider('MỤC 6.2.1', 'Cây khung nhỏ nhất', 'Minimum spanning tree · Tổng trọng số các cạnh nhỏ nhất');
{
  const wd = weight(L, LD);
  const s = content('Cây khung nhỏ nhất', 'Cùng một đồ thị, cây khung tìm bằng DFS có tổng trọng số ' + wd + ', còn cây khung nhỏ nhất chỉ có 42. DFS và BFS không quan tâm đến trọng số nên không bảo đảm nhỏ nhất. Thử hết mọi cây khung là không khả thi: đồ thị đầy đủ n đỉnh có n^(n–2) cây khung.');
  text(s, [{ t: '**Cây khung nhỏ nhất** của đồ thị vô hướng, liên thông, có trọng số là cây khung mà **tổng trọng số** của các cạnh là nhỏ nhất.', color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.0 });
  const z = 1.05;
  drawG(s, L, LD, MX + 0.6, 2.85, z, { weights: true, r: 0.23 }, 'o');
  text(s, [{ t: 'Cây khung tìm bằng DFS', size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: 'Tổng trọng số: ' + LD.map(([u, v]) => weight(L, [[u, v]])).join(' + ') + ' = **' + wd + '**', size: 16, align: 'center' }], { x: MX, y: 5.6, w: 5.6, h: 0.9 });
  drawG(s, L, LK, 7.1 + 0.6, 2.85, z, { weights: true, r: 0.23 }, 'b');
  text(s, [{ t: 'Cây khung nhỏ nhất', size: 20, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: 'Tổng trọng số: ' + LK.map(e => e[2]).join(' + ') + ' = **42**', size: 16, align: 'center' }], { x: 7.1, y: 5.6, w: 5.6, h: 0.9 });
}
{
  const s = content('Bài toán cây khung nhỏ nhất', 'Ví dụ thực tế: nối n địa điểm bằng cáp sao cho mọi địa điểm liên lạc được với nhau và tổng chiều dài cáp nhỏ nhất. Lời giải luôn là một cây: nếu còn chu trình thì bỏ được một cạnh mà vẫn liên thông. Cả Kruskal và Prim đều là thuật toán tham lam.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Bài toán', 'Cho đồ thị vô hướng, liên thông, có trọng số. Tìm một cây khung có **tổng trọng số nhỏ nhất**.', C.accent1],
    ['Ứng dụng', 'Nối các địa điểm bằng đường dây, đường ống hoặc đường giao thông với **tổng chi phí nhỏ nhất** mà vẫn liên thông.', C.accent3],
    ['Tuần sau', 'Hai thuật toán tham lam: **Kruskal** chọn cạnh nhỏ nhất trong cả đồ thị, **Prim** mở rộng dần cây từ một đỉnh.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.2 }, { pad: 0.3 }));
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Đồ thị liên thông có 20 đỉnh và 35 cạnh. Phải bỏ đi bao nhiêu cạnh để được một cây khung?', { placeholder: 'title' });
  text(s, [{ t: answer ? '16 cạnh' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Cây khung có 20 – 1 = 19 cạnh, nên phải bỏ đi 35 – 19 = 16 cạnh.' : 'Gợi ý: cây khung của đồ thị 20 đỉnh có bao nhiêu cạnh?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 9.8, h: 2.5 });
  s.addNotes(answer ? 'Tổng quát: bỏ m – (n – 1) cạnh. Số này không phụ thuộc vào cây khung nào được chọn.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 9, tìm cây khung và cây khung nhỏ nhất. Demo trong repo: các thư mục 20 và 21.');
  text(s, ['**Cây**: đồ thị vô hướng, liên thông, không có chu trình; n đỉnh thì có n – 1 cạnh.', '**Rừng**: mỗi thành phần liên thông là một cây.', '**Cây khung**: cây chứa mọi đỉnh của đồ thị và chỉ dùng cạnh của đồ thị.',
    'Tìm cây khung bằng **DFS** hoặc **BFS**: thêm cạnh (u, v) mỗi khi phát hiện đỉnh mới v.', 'Đồ thị có cây khung khi và chỉ khi nó liên thông.', '**Cây khung nhỏ nhất**: cây khung có tổng trọng số nhỏ nhất.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Tìm cây khung của đồ thị a đến g bằng DFS và BFS, xuất phát từ **đỉnh g**. Tính tổng trọng số của mỗi cây.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 6 (tiếp): thuật toán Kruskal và thuật toán Prim.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-07.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
