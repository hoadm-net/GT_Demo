// Tuần 10 – Chương 7 (7.2). Đồ thị Hamilton
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 10 · Đồ thị Hamilton';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 10: Đồ thị Hamilton', footer: FOOT, eyebrow: 'CHƯƠNG 7 · ĐỒ THỊ EULER VÀ ĐỒ THỊ HAMILTON', author: 'Đinh Minh Hòa' });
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
const E = str => str.split(' ').map(e => e.split('-'));

// ---- Các đồ thị của buổi học
// LG: đồ thị a..e trong ví dụ vét cạn của bài giảng trên lớp (dựng lại từ lời giải từng bước)
const LG = { pos: { a: [0, 110], b: [150, 0], c: [150, 220], d: [320, 0], e: [320, 220] }, edges: E('a-b a-c b-c b-d c-d c-e d-e') };
const HOUSE = { pos: { 0: [70, 0], 1: [0, 70], 2: [140, 70], 3: [0, 190], 4: [140, 190] }, edges: E('0-1 0-2 1-2 1-3 1-4 2-3 2-4 3-4') };
const RULES = { pos: { 0: [0, 110], 1: [130, 0], 2: [130, 220], 3: [300, 0], 4: [300, 220], 5: [430, 110] }, edges: E('0-1 0-2 1-2 1-3 2-4 3-4 3-5 4-5') };
const K5 = { pos: { 0: [110, 0], 1: [215, 76], 2: [175, 200], 3: [45, 200], 4: [5, 76] }, edges: E('0-1 0-2 0-3 0-4 1-2 1-3 1-4 2-3 2-4 3-4') };
const BOW = { pos: { 0: [0, 10], 1: [0, 190], 2: [110, 100], 3: [220, 10], 4: [220, 190] }, edges: E('0-1 0-2 1-2 2-3 2-4 3-4') };
const K4 = { pos: { 0: [20, 10], 1: [200, 10], 2: [200, 190], 3: [20, 190] }, edges: E('0-1 0-2 0-3 1-2 1-3 2-3') };
const K23 = { pos: { 0: [60, 10], 1: [180, 10], 2: [0, 190], 3: [120, 190], 4: [240, 190] }, edges: E('0-2 0-3 0-4 1-2 1-3 1-4') };
const C5 = { pos: K5.pos, edges: E('0-1 1-2 2-3 3-4 0-4') };
const K33 = { pos: { 0: [0, 10], 1: [120, 10], 2: [240, 10], 3: [0, 190], 4: [120, 190], 5: [240, 190] }, edges: E('0-3 0-4 0-5 1-3 1-4 1-5 2-3 2-4 2-5') };
const names = g => Object.keys(g.pos).sort();
const adjOf = g => { const a = Object.fromEntries(names(g).map(v => [v, []])); for (const [u, v] of g.edges) { a[u].push(v); a[v].push(u); } for (const v of names(g)) a[v].sort(); return a; };
const deg = g => { const a = adjOf(g); return Object.fromEntries(names(g).map(v => [v, a[v].length])); };
const dirac = g => names(g).every(v => deg(g)[v] >= names(g).length / 2);
const ore = g => { const a = adjOf(g), d = deg(g), V = names(g); return V.every(u => V.every(v => u >= v || a[u].includes(v) || d[u] + d[v] >= V.length)); };

// Vét cạn (quay lui) theo mã giả trên lớp. Ghi lại cây tìm kiếm và các lần thử đủ n đỉnh
function search(g, s, all = false) {
  const a = adjOf(g), n = names(g).length, x = [s], visited = new Set([s]), tries = [], cycles = [], tree = [{ label: s, depth: 0, parent: -1 }];
  let leaves = 0;
  (function find(i, node) {
    if (i === n) { const ok = a[x[0]].includes(x[n - 1]); tries.push([x.join(', '), ok]); tree[node].leaf = ok ? 'g' : 'o'; tree[node].col = leaves++; if (ok) cycles.push([...x, x[0]]); return ok; }
    let kids = 0;
    for (const v of a[x[i - 1]]) {
      if (visited.has(v)) continue;
      kids++; x[i] = v; visited.add(v); tree.push({ label: v, depth: i, parent: node });
      const found = find(i + 1, tree.length - 1);
      visited.delete(v); x.length = i;
      if (found && !all) return true;
    }
    if (!kids) { tree[node].leaf = 'o'; tree[node].col = leaves++; }
    return false;
  })(1, 0);
  for (let k = tree.length - 1; k >= 0; k--) if (tree[k].col === undefined) { const cs = tree.filter(t => t.parent === k).map(t => t.col); tree[k].col = (Math.min(...cs) + Math.max(...cs)) / 2; }
  return { tries, cycles, tree };
}
const SL = search(LG, 'a'), SH = search(HOUSE, '0');
// Đối chiếu với lời giải từng bước trong bài giảng trên lớp và với bài 26, 27 của repo
assert.deepStrictEqual(SL.tries, [['a, b, c, d, e', false], ['a, b, c, e, d', false], ['a, b, d, c, e', false], ['a, b, d, e, c', true]]);
assert.deepStrictEqual(SH.tries, [['0, 1, 2, 3, 4', false], ['0, 1, 2, 4, 3', false], ['0, 1, 3, 2, 4', false], ['0, 1, 3, 4, 2', true]]);
assert.strictEqual(SH.tree.length, 12);
const count = g => search(g, names(g)[0], true).cycles.length / 2;
assert.deepStrictEqual([K5, BOW, K4, K23, C5, K33, HOUSE, RULES, LG].map(count), [12, 0, 3, 0, 1, 6, 2, 1, 1]);
assert.strictEqual(search(RULES, '0').cycles[0].join(', '), '0, 1, 3, 5, 4, 2, 0');
assert.deepStrictEqual([C5, K33, K23, HOUSE].map(g => [dirac(g), ore(g)]), [[false, false], [true, true], [false, false], [false, true]]);
assert.deepStrictEqual(Object.values(deg(HOUSE)), [2, 4, 4, 3, 3]);

const onCycle = cyc => (u, v) => (cyc.some((x, i) => i && ((x === u && cyc[i - 1] === v) || (x === v && cyc[i - 1] === u))) ? { k: 'g' } : {});
const draw = (s, g, x, y, z, o = {}) => graph(s, g.pos, g.edges.map(([u, v]) => [u, v, o.style ? o.style(u, v) : {}]), { x, y, z, r: o.r, kinds: o.kinds, dark: o.dark });
// Vẽ cây tìm kiếm: các nút trùng nhãn được phân biệt bằng ký tự không hiển thị
function drawTree(s, tree, x, y, { dx = 95, dy = 66, z = 1, hide = false } = {}) {
  const key = (t, k) => t.label + '\u200b'.repeat(k), nodes = {}, kinds = {};
  tree.forEach((t, k) => { nodes[key(t, k)] = [t.col * dx, t.depth * dy]; if (t.leaf && !hide) kinds[key(t, k)] = t.leaf; });
  graph(s, nodes, tree.map((t, k) => (k ? [key(tree[t.parent], t.parent), key(t, k)] : null)).filter(Boolean), { x, y, z, r: 0.22, kinds });
}
const tryTable = (s, r, box, blank) => table(s, [['Lần', 'Đường đi đủ n đỉnh', 'Đỉnh cuối kề với đỉnh đầu?'], ...r.tries.map(([p, ok], i) => [String(i + 1), blank ? ' ' : p, blank ? ' ' : ok ? { t: 'Có: được chu trình Hamilton', bold: true, color: C.accent3 } : 'Không: quay lui'])], { ...box, rowH: 0.42 }, { size: 16 });

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 10', { placeholder: 'eyebrow' });
  s.addText('Đồ thị Hamilton', { placeholder: 'title' });
  s.addText('Chương 7, mục 7.2: đi qua mỗi đỉnh của đồ thị đúng một lần', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  draw(s, RULES, 8.1, 2.5, 1.1, { dark: true });
  s.addNotes('Buổi 10, 3 tiết. Tuần trước: đi qua mỗi cạnh đúng một lần (Euler), có định lý cần và đủ, có thuật toán nhanh. Hôm nay đổi "cạnh" thành "đỉnh": bài toán trở nên khó hơn rất nhiều.');
}
{
  const s = content('Nội dung buổi học', 'Khác với Euler, phần định lý hôm nay chỉ có điều kiện đủ, và phần thuật toán là vét cạn. Hamilton nằm trong phần trắc nghiệm của đề thi.');
  const items = [['7.2.1', 'Định nghĩa', 'Đường đi Hamilton, chu trình Hamilton; so sánh với Euler'], ['7.2.2', 'Định lý', 'Dirac và Ore; Houiri và Meyniel cho đồ thị có hướng'],
    ['7.2.3', 'Thuật toán', 'Bốn quy tắc dựng chu trình và thuật toán vét cạn'], ['7.2.4', 'Cài đặt', 'Quay lui bằng C#, độ phức tạp O(|V|!)']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn dùng được các định lý để kết luận đồ thị có chu trình Hamilton, và tìm được chu trình bằng quy tắc hoặc bằng quay lui.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= Định nghĩa
sec('Định nghĩa');
divider('MỤC 7.2.1', 'Định nghĩa', 'Đi qua mỗi đỉnh đúng một lần');
{
  const s = content('Đường đi Hamilton và chu trình Hamilton', 'Định nghĩa theo bài giảng trên lớp. Trò chơi icosian của Hamilton (1856): đi dọc các cạnh của khối mười hai mặt đều, qua mỗi đỉnh đúng một lần rồi về đỉnh xuất phát. Ứng dụng: lộ trình giao hàng qua mọi địa điểm; nếu cạnh có trọng số và cần chu trình ngắn nhất thì là bài toán người du lịch.');
  const w = (RIGHT - MX - 0.4) / 2;
  [['Đường đi Hamilton', 'Đường đi qua **tất cả các đỉnh** của đồ thị, mỗi đỉnh **đúng một lần**.', C.accent1], ['Chu trình Hamilton', 'Đường đi Hamilton có **đỉnh đầu trùng đỉnh cuối**.', C.accent1],
    ['Đồ thị Hamilton', 'Đồ thị **chứa chu trình Hamilton**.', C.accent3], ['Đồ thị nửa Hamilton', 'Đồ thị **chứa đường đi Hamilton**.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 8 }, { t, size: 18 }], { x: MX + (i % 2) * (w + 0.4), y: TOP + Math.floor(i / 2) * 1.75, w, h: 1.5 }, { pad: 0.28 }));
  text(s, [{ t: 'Trò chơi của Hamilton (1856): đi dọc các cạnh của khối mười hai mặt đều, qua **mỗi đỉnh đúng một lần** rồi trở về đỉnh xuất phát.', size: 18 }], { x: MX, y: 5.45, w: RIGHT - MX, h: 0.9 });
}
{
  const s = content('So sánh với Euler', 'Hai bài toán chỉ khác một chữ nhưng độ khó khác hẳn. Với Hamilton, cho đến nay chưa có điều kiện cần và đủ dễ kiểm tra, và chưa có thuật toán hiệu quả. Kiểm tra một dãy đỉnh cho trước có phải chu trình Hamilton thì dễ; tìm ra nó mới khó.');
  table(s, [['', 'Euler', 'Hamilton'], ['**Đi qua đúng một lần**', 'Mỗi **cạnh**', 'Mỗi **đỉnh**'], ['**Được lặp lại**', 'Đỉnh', 'Không lặp đỉnh; không cần đi hết các cạnh'], ['**Số cạnh của chu trình**', 'Tất cả các cạnh', 'Đúng n cạnh'],
    ['**Điều kiện cần và đủ**', { t: 'Có: dựa vào bậc của các đỉnh', fill: 'E3F4E7', color: C.text1 }, { t: 'Chưa có: chỉ có các điều kiện đủ', fill: 'FCE9DF', color: C.text1 }], ['**Thuật toán**', { t: 'Hierholzer, O(|V| + |E|)', fill: 'E3F4E7', color: C.text1 }, { t: 'Chưa có thuật toán hiệu quả: vét cạn O(|V|!)', fill: 'FCE9DF', color: C.text1 }]],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.4, 4.2, 4.53], rowH: 0.66 }, { size: 17, headCol: true });
}
{
  const s = content('Euler và Hamilton độc lập với nhau', 'Cả bốn khả năng đều xảy ra. Cạnh màu xanh lá là một chu trình Hamilton. H₂: đỉnh 2 là đỉnh khớp nên không có chu trình Hamilton. H₄ = K₂,₃: ba đỉnh dưới có bậc 2 nên cả 6 cạnh đều bắt buộc, nhưng khi đó đỉnh 0 có 3 cạnh được chọn.');
  const w = (RIGHT - MX) / 4;
  [[K5, 'H₁ = K₅', 'Euler: có', 'Hamilton: có', ['0', '1', '2', '3', '4', '0']], [BOW, 'H₂', 'Euler: có', 'Hamilton: không', null], [K4, 'H₃ = K₄', 'Euler: không', 'Hamilton: có', ['0', '1', '2', '3', '0']], [K23, 'H₄ = K₂,₃', 'Euler: không', 'Hamilton: không', null]]
    .forEach(([g, h, e, hm, cyc], i) => {
      draw(s, g, MX + i * w + 0.55, TOP + 0.35, 0.95, { r: 0.23, style: cyc ? onCycle(cyc) : undefined });
      text(s, [{ t: h, size: 18, bold: true, color: C.text1, align: 'center', head: true, after: 6 }, { t: e, size: 16, align: 'center', color: e.endsWith('có') ? C.accent3 : C.accent2, bold: true, after: 2 }, { t: hm, size: 16, align: 'center', color: hm.endsWith('có') ? C.accent3 : C.accent2, bold: true }], { x: MX + i * w, y: 4.3, w, h: 1.4 });
    });
  text(s, [{ t: 'Xét chu trình Euler và chu trình Hamilton. Cạnh màu xanh lá: một chu trình Hamilton.', size: 14, align: 'center' }], { x: MX, y: 5.85, w: RIGHT - MX, h: 0.35 });
}

// ================= Định lý
sec('Định lý');
divider('MỤC 7.2.2', 'Định lý', 'Các điều kiện đủ để đồ thị có chu trình Hamilton');
{
  const s = content('Định lý Dirac và định lý Ore', 'Hai định lý cho đơn đồ thị vô hướng, theo bài giảng trên lớp. Dirac là trường hợp riêng của Ore: nếu mọi bậc ≥ n/2 thì tổng hai bậc bất kỳ ≥ n. Nhấn mạnh: cả hai chỉ là điều kiện đủ. Không thỏa thì chưa kết luận được gì.');
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'Định lý Dirac (1952)', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Đơn đồ thị vô hướng n đỉnh (n ≥ 3) có chu trình Hamilton nếu **mọi đỉnh** có bậc lớn hơn hoặc bằng n/2.', size: 18, after: 12 }, { t: 'deg(v) ≥ n/2 với mọi đỉnh v', size: 20, bold: true, color: C.text1, align: 'center' }], { x: MX, y: TOP, w, h: 2.75 }, { pad: 0.3 });
  card(s, [{ t: 'Định lý Ore (1960)', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Đơn đồ thị vô hướng n đỉnh có chu trình Hamilton nếu tổng bậc của **mỗi cặp đỉnh không kề nhau** lớn hơn hoặc bằng n.', size: 18, after: 12 }, { t: 'deg(u) + deg(v) ≥ n với mọi (u, v) ∉ E', size: 20, bold: true, color: C.text1, align: 'center' }], { x: MX + w + 0.4, y: TOP, w, h: 2.75 }, { pad: 0.3 });
  text(s, [{ t: 'Cả hai chỉ là **điều kiện đủ**: thỏa thì chắc chắn có chu trình Hamilton; không thỏa thì **chưa kết luận được gì**.', bullet: true, after: 10 }, { t: 'Dirac là trường hợp riêng của Ore, nên Ore dùng được cho nhiều đồ thị hơn.', bullet: true }], { x: MX, y: 4.9, w: RIGHT - MX, h: 1.4 });
}
{
  const s = content('Ví dụ: Ore dùng được khi Dirac không dùng được', 'Đồ thị hình ngôi nhà, n = 5. Dirac cần mọi bậc ≥ 2,5 nhưng đỉnh 0 chỉ có bậc 2. Chỉ có hai cặp không kề nhau là (0, 3) và (0, 4), tổng bậc đều bằng 5 ≥ 5, nên Ore kết luận có chu trình Hamilton. Định lý chỉ cho biết chu trình tồn tại, không chỉ ra nó.');
  draw(s, HOUSE, MX + 0.9, TOP + 0.2, 1.35, { style: onCycle(['0', '1', '3', '4', '2', '0']) });
  cap(s, 'Màu xanh lá: chu trình 0, 1, 3, 4, 2, 0', MX, 4.45, 4.4);
  table(s, [['Đỉnh', '0', '1', '2', '3', '4'], ['Bậc', '2', '4', '4', '3', '3']], { x: 5.6, y: TOP, w: RIGHT - 5.6, colW: [1.63, 1.1, 1.1, 1.1, 1.1, 1.1], rowH: 0.48 }, { size: 18, headCol: true, align: 'center' });
  card(s, [{ t: 'Dirac', size: 20, bold: true, color: C.accent2, head: true, after: 6 }, { t: 'deg(0) = 2 < 5/2: **không kết luận được**.', size: 18 }], { x: 5.6, y: 3.1, w: RIGHT - 5.6, h: 1.2 }, { pad: 0.26 });
  card(s, [{ t: 'Ore', size: 20, bold: true, color: C.accent3, head: true, after: 6 }, { t: 'Các cặp không kề nhau: (0, 3) và (0, 4). Tổng bậc đều là 2 + 3 = 5 ≥ 5: **có chu trình Hamilton**.', size: 18 }], { x: 5.6, y: 4.5, w: RIGHT - 5.6, h: 1.6 }, { pad: 0.26 });
}
{
  const s = content('Đồ thị có hướng: Houiri và Meyniel', 'Hai định lý theo bài giảng trên lớp, tương ứng với Dirac và Ore. Bậc tổng cộng của một đỉnh là bán bậc ra cộng bán bậc vào. Hai đỉnh không kề nhau nghĩa là không có cung nào nối chúng, theo cả hai chiều. Tài liệu nước ngoài gọi định lý thứ nhất là Ghouila-Houri.');
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'Định lý Houiri (1960)', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Đơn đồ thị có hướng n đỉnh, **liên thông mạnh**, có chu trình Hamilton nếu bậc tổng cộng của **mọi đỉnh** ≥ n.', size: 17, after: 8 }, { t: 'deg⁺(v) + deg⁻(v) ≥ n', size: 18, bold: true, color: C.text1, align: 'center' }], { x: MX, y: TOP, w, h: 2.3 }, { pad: 0.28 });
  card(s, [{ t: 'Định lý Meyniel (1973)', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Đơn đồ thị có hướng n đỉnh, **liên thông mạnh**, có chu trình Hamilton nếu tổng bậc tổng cộng của **mỗi cặp đỉnh không kề nhau** ≥ 2n – 1.', size: 17 }], { x: MX + w + 0.4, y: TOP, w, h: 2.3 }, { pad: 0.28 });
  table(s, [['', 'Vô hướng', 'Có hướng, liên thông mạnh'], ['**Xét từng đỉnh**', 'Dirac: deg(v) ≥ n/2', 'Houiri: deg⁺(v) + deg⁻(v) ≥ n'], ['**Xét từng cặp đỉnh không kề nhau**', 'Ore: deg(u) + deg(v) ≥ n', 'Meyniel: tổng bậc tổng cộng của u và v ≥ 2n – 1']],
    { x: MX, y: 4.45, w: RIGHT - MX, colW: [3.9, 3.6, 4.63], rowH: 0.55 }, { size: 16, headCol: true });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: Dirac và Ore kết luận được gì? (đáp án)' : 'Bài tập: Dirac và Ore kết luận được gì?',
    answer ? 'A = C₅: không thỏa định lý nào nhưng hiển nhiên có chu trình Hamilton, minh họa "chỉ là điều kiện đủ". B = K₃,₃: n = 6, mọi bậc bằng 3 ≥ 3. C = K₂,₃: không thỏa, và thực tế không có chu trình: ba đỉnh dưới có bậc 2 nên cả 6 cạnh bắt buộc, khi đó đỉnh 0 có 3 cạnh.' : 'Cho lớp làm 6 phút: với mỗi đồ thị, kiểm tra điều kiện Dirac và Ore, rồi cho biết đồ thị có chu trình Hamilton không. Slide sau là đáp án.');
  const w = (RIGHT - MX) / 3;
  [[C5, 'Đồ thị A', 'Không thỏa Dirac, không thỏa Ore', 'Nhưng vẫn có chu trình Hamilton', C.accent2, ['0', '1', '2', '3', '4', '0']], [K33, 'Đồ thị B', 'Thỏa Dirac: mọi bậc là 3 ≥ 6/2', 'Có chu trình Hamilton', C.accent3, ['0', '3', '1', '4', '2', '5', '0']], [K23, 'Đồ thị C', 'Không thỏa Dirac, không thỏa Ore', 'Không có chu trình Hamilton', C.accent2, null]]
    .forEach(([g, h, a1, a2, col, cyc], i) => {
      draw(s, g, MX + i * w + (w - 1.9) / 2 - 0.1, TOP + 0.25, 1.0, { style: answer && cyc ? onCycle(cyc) : undefined });
      text(s, [{ t: h, size: 18, bold: true, color: C.text1, align: 'center', head: true, after: 4 }, ...(answer ? [{ t: a1, size: 15, align: 'center', after: 2 }, { t: a2, size: 16, bold: true, color: col, align: 'center' }] : [])], { x: MX + i * w, y: 4.3, w, h: 1.4 });
    });
}

// ================= Thuật toán
sec('Thuật toán');
divider('MỤC 7.2.3', 'Thuật toán tìm chu trình Hamilton', 'Bốn quy tắc khi giải tay và thuật toán vét cạn');
{
  const s = content('Bốn quy tắc tìm chu trình Hamilton', 'Bốn quy tắc theo bài giảng trên lớp. Lý do của quy tắc 1: chu trình vào đỉnh bậc 2 bằng một cạnh và ra bằng cạnh kia. Quy tắc 3: chu trình không đi qua một đỉnh hai lần. Nếu các bước bắt buộc dẫn đến vi phạm quy tắc 2 hoặc 4 thì đồ thị không có chu trình Hamilton.');
  const w = (RIGHT - MX - 0.4) / 2;
  [['Quy tắc 1', 'Chọn hết tất cả các cạnh liên thuộc với **đỉnh bậc 2**.', C.accent1], ['Quy tắc 2', 'Không cho tạo ra **chu trình ít hơn n cạnh**.', C.accent2],
    ['Quy tắc 3', 'Khi đã chọn **2 cạnh** liên thuộc với một đỉnh thì **xóa** tất cả các cạnh còn lại liên thuộc với đỉnh đó.', C.accent1], ['Quy tắc 4', 'Khi áp dụng quy tắc 3, phải duy trì **tính liên thông** và bậc của các đỉnh còn lại luôn **≥ 2**.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 8 }, { t, size: 18 }], { x: MX + (i % 2) * (w + 0.4), y: TOP + Math.floor(i / 2) * 2.05, w, h: 1.8 }, { pad: 0.28 }));
  text(s, [{ t: 'Chưa có thuật toán tổng quát hiệu quả, nhưng các quy tắc này giúp dựng chu trình bằng tay, hoặc chứng tỏ nó không tồn tại.', size: 18 }], { x: MX, y: 5.95, w: RIGHT - MX, h: 0.6 });
}
{
  const s = content('Ví dụ: dựng chu trình bằng bốn quy tắc', 'Đồ thị 6 đỉnh nên cần chọn đủ 6 cạnh. Mọi bước đều bắt buộc, nên 0, 1, 3, 5, 4, 2, 0 là chu trình Hamilton duy nhất của đồ thị này (không kể chiều đi). Hình minh họa quy tắc 3 trong bài giảng không đọc được nên ví dụ này là đồ thị tự dựng.');
  draw(s, RULES, MX + 0.15, TOP + 0.45, 1.05, { style: onCycle(['0', '1', '3', '5', '4', '2', '0']) });
  cap(s, 'Màu xanh lá: chu trình 0, 1, 3, 5, 4, 2, 0', MX, 4.3, 3.9);
  table(s, [['Bước', 'Quy tắc', 'Việc làm'], ['1', '1', 'Đỉnh 0 có bậc 2: chọn (0, 1) và (0, 2). Đỉnh 5 có bậc 2: chọn (3, 5) và (4, 5).'], ['2', '2', 'Cạnh (1, 2) tạo chu trình 3 cạnh với (0, 1), (0, 2): xóa (1, 2). Tương tự, xóa (3, 4).'], ['3', '4', 'Đồ thị còn lại vẫn liên thông và mọi đỉnh có bậc 2.'], ['4', '1', 'Các đỉnh 1, 2, 3, 4 nay có bậc 2: chọn thêm (1, 3) và (2, 4).']],
    { x: 4.9, y: TOP, w: RIGHT - 4.9, colW: [0.85, 1.05, RIGHT - 4.9 - 1.9], rowH: 0.75 }, { size: 16 });
  text(s, [{ t: 'Đã chọn đủ 6 cạnh. Chu trình Hamilton: **0, 1, 3, 5, 4, 2, 0**', size: 18, color: C.text1 }], { x: 4.9, y: 5.75, w: RIGHT - 4.9, h: 0.5 });
}
{
  const s = content('Thuật toán vét cạn (quay lui)', 'Mã giả theo bài giảng trên lớp. Mảng x lưu các đỉnh của chu trình, x[0] là đỉnh bắt đầu (đỉnh nào cũng được, vì chu trình đi qua mọi đỉnh). Giống DFS đệ quy, chỉ khác một dòng: khi quay lui thì bỏ đánh dấu, để đỉnh v được dùng lại trong đường đi khác.');
  code(s, ['// Tìm đỉnh thứ i của chu trình; x[0] là đỉnh bắt đầu', 'FindVertex(i)', '    Nếu i = n    // đã chọn đủ n đỉnh', '        Trả về (x[n – 1] kề với x[0])', '    Với mỗi đỉnh v kề x[i – 1]', '        Nếu visited[v] = false', '            x[i] = v; visited[v] = true', '            Nếu FindVertex(i + 1)', '                Trả về true',
    '            visited[v] = false    // quay lui', '    Trả về false'], { x: MX, y: TOP, w: 7.5, h: 4.2 }, { size: 15 });
  card(s, [{ t: 'Giống DFS, khác một dòng', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'DFS **giữ** dấu đã viếng thăm. Quay lui **bỏ** dấu khi lùi lại, để đỉnh được dùng trong đường đi khác.', size: 17 }], { x: 8.5, y: TOP, w: RIGHT - 8.5, h: 2.3 }, { pad: 0.26 });
  card(s, [{ t: 'Độ phức tạp', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: '**O(|V|!)** trong trường hợp xấu nhất. Với 20 đỉnh: 19! ≈ 1,2 · 10¹⁷ cách sắp xếp.', size: 17 }], { x: 8.5, y: 4.35, w: RIGHT - 8.5, h: 1.75 }, { pad: 0.26 });
}
{
  const s = content('Ví dụ: tìm chu trình Hamilton từ đỉnh a', 'Ví dụ trong bài giảng trên lớp. Ba lần đầu đi đủ 5 đỉnh nhưng đỉnh cuối (e, d, e) không kề với a nên phải quay lui. Lần thứ tư kết thúc ở c, có cạnh (c, a): được chu trình a, b, d, e, c, a.');
  draw(s, LG, MX + 0.25, TOP + 0.4, 1.2, { style: onCycle(SL.cycles[0]) });
  cap(s, 'Màu xanh lá: chu trình tìm được', MX, 4.5, 4.0);
  tryTable(s, SL, { x: 5.2, y: TOP, w: RIGHT - 5.2, colW: [0.8, 3.0, RIGHT - 5.2 - 3.8] }, false);
  text(s, [{ t: 'Xét các đỉnh kề theo thứ tự chữ cái, tương tự DFS.', bullet: true, after: 8 }, { t: 'Lần 1 đến 3: đỉnh cuối không kề với a, nên **quay lui** để thử hướng khác.', bullet: true, after: 8 }, { t: 'Chu trình Hamilton: **' + SL.cycles[0].join(', ') + '**', bullet: true }], { x: 5.2, y: 4.25, w: RIGHT - 5.2, h: 2.0 });
}
{
  const s = content('Cây tìm kiếm của ví dụ', 'Quá trình vét cạn có thể vẽ gọn thành một cây: gốc là đỉnh bắt đầu, đường từ gốc đến một nút là đường đi đang xét. Lá màu cam: đủ 5 đỉnh nhưng không về được a. Lá màu xanh lá: khép được chu trình. Bài tập trong bài giảng yêu cầu vẽ cây cho trường hợp tìm tất cả chu trình: khi đó vẽ tiếp cả nhánh a, c.');
  drawTree(s, SL.tree, MX + 0.5, TOP + 0.25, { dx: 165, dy: 112 });
  text(s, [{ t: 'Gốc là đỉnh bắt đầu a.', bullet: true, after: 10 }, { t: 'Đường từ gốc đến một nút là **đường đi đang xét**.', bullet: true, after: 10 }, { t: '{o:Lá màu cam}: đủ 5 đỉnh nhưng đỉnh cuối không kề với a.', bullet: true, after: 10 }, { t: '{g:Lá màu xanh lá}: đỉnh cuối kề với a, được chu trình Hamilton.', bullet: true, after: 10 },
    { t: 'Đọc các lá từ trái sang phải được đúng bốn lần thử trong bảng.', bullet: true }], { x: 7.0, y: TOP, w: RIGHT - 7.0, h: 4.4 });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: tìm chu trình Hamilton từ đỉnh 0 (đáp án)' : 'Bài tập: tìm chu trình Hamilton từ đỉnh 0',
    answer ? 'Cây có 12 nút. Chu trình đầu tiên tìm được: ' + SH.cycles[0].join(', ') + '. Nếu tìm tất cả, đồ thị có 2 chu trình Hamilton khác nhau (không kể chiều đi): 0, 1, 3, 4, 2, 0 và 0, 1, 4, 3, 2, 0.' : 'Cho lớp làm 10 phút: chạy thuật toán vét cạn từ đỉnh 0, xét đỉnh kề theo nhãn tăng dần, dừng khi tìm được chu trình đầu tiên. Điền bảng và vẽ cây tìm kiếm. Slide sau là đáp án.');
  draw(s, HOUSE, MX + 0.5, TOP + 0.25, 1.15, { style: answer ? onCycle(SH.cycles[0]) : undefined });
  cap(s, 'Xét đỉnh kề theo nhãn tăng dần', MX, 4.15, 3.2);
  tryTable(s, SH, { x: 4.3, y: TOP, w: 4.9, colW: [0.7, 2.0, 2.2] }, !answer);
  if (answer) { drawTree(s, SH.tree, 9.7, TOP + 0.1, { dx: 84, dy: 96 }); text(s, [{ t: 'Chu trình Hamilton: **' + SH.cycles[0].join(', ') + '**', size: 18, color: C.text1 }], { x: 4.3, y: 4.85, w: 4.9, h: 0.5 }); }
  else text(s, [{ t: 'Vẽ cây tìm kiếm ở đây', size: 14, align: 'center' }], { x: 9.6, y: 3.3, w: RIGHT - 9.6, h: 0.4 });
}

// ================= Cài đặt
sec('Cài đặt');
{
  const s = content('Cài đặt bằng C#', 'Dùng ma trận kề để kiểm tra hai đỉnh kề nhau trong O(1). Hàm trả về true ngay khi tìm được chu trình đầu tiên; kết quả nằm trong mảng x. Muốn tìm đường đi Hamilton: khi i = n trả về true luôn, và phải thử mọi đỉnh bắt đầu.');
  code(s, ['static int n; static int[,] a;          // ma trận kề', 'static int[] x; static bool[] visited;', '', 'static bool FindVertex(int i)', '{', '    if (i == n) return a[x[n - 1], x[0]] != 0;', '    for (int v = 0; v < n; v++)', '    {', '        if (visited[v] || a[x[i - 1], v] == 0) continue;', '        x[i] = v; visited[v] = true;',
    '        if (FindVertex(i + 1)) return true;', '        visited[v] = false;             // quay lui', '    }', '    return false;', '}', '', '// Gọi: x[0] = 0; visited[0] = true; FindVertex(1);'], { x: MX, y: TOP - 0.1, w: 7.9, h: 4.6 }, { size: 14 });
  text(s, [{ t: 'Kết quả', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Nếu hàm trả về true, chu trình là x[0], x[1], …, x[n – 1], x[0].', size: 16, after: 16 },
    { t: 'Đỉnh bắt đầu', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Chọn đỉnh nào cũng được, vì chu trình đi qua mọi đỉnh.', size: 16, after: 16 },
    { t: 'Đường đi Hamilton', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Khi i = n trả về true luôn, và phải thử mọi đỉnh bắt đầu.', size: 16 }], { x: 8.8, y: TOP, w: RIGHT - 8.8, h: 4.6 });
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Một đồ thị có đỉnh khớp. Nó có thể có chu trình Hamilton không?', { placeholder: 'title' });
  text(s, [{ t: answer ? 'Không' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Bỏ một đỉnh khỏi một chu trình thì phần còn lại vẫn là một đường liền, nên đồ thị vẫn liên thông. Đỉnh khớp thì ngược lại: bỏ nó đi, đồ thị tách thành nhiều phần.' : 'Gợi ý: bỏ một đỉnh khỏi một chu trình thì phần còn lại trông thế nào?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 10.4, h: 2.5 });
  s.addNotes(answer ? 'Ví dụ: đồ thị H₂ (hai tam giác chung một đỉnh) ở đầu buổi. Tương tự, đồ thị có đỉnh bậc 1 hoặc có cạnh cầu cũng không có chu trình Hamilton.' : 'Nhắc lại đỉnh khớp ở tuần 3: bỏ đỉnh đó thì số thành phần liên thông tăng.');
}
{
  const s = content('Tóm tắt buổi học', 'Demo từng bước trong repo: thư mục 27. Bài tập về nhà là bài tập cuối bài giảng trên lớp. Nhắc lớp: Hamilton nằm trong phần trắc nghiệm của đề thi.');
  text(s, ['**Chu trình Hamilton**: qua mọi đỉnh, mỗi đỉnh đúng một lần, rồi về đỉnh đầu.', 'Khác Euler: chưa có điều kiện cần và đủ, chưa có thuật toán hiệu quả.', '**Dirac**: mọi bậc ≥ n/2. **Ore**: mọi cặp không kề nhau có tổng bậc ≥ n.', 'Có hướng, liên thông mạnh: **Houiri** (≥ n) và **Meyniel** (≥ 2n – 1).',
    'Các định lý chỉ là **điều kiện đủ**.', 'Giải tay: bốn quy tắc. Lập trình: **quay lui**, O(|V|!).'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Vẽ cây minh họa quá trình tìm **tất cả** chu trình Hamilton của đồ thị a đến e, bắt đầu từ đỉnh a.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 8: luồng cực đại trong mạng.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-10.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
