// Tuần 9 – Chương 7 (7.1). Đồ thị Euler
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 9 · Đồ thị Euler';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 9: Đồ thị Euler', footer: FOOT, eyebrow: 'CHƯƠNG 7 · ĐỒ THỊ EULER VÀ ĐỒ THỊ HAMILTON', author: 'Đinh Minh Hòa' });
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
const head = (s, t, sub, x, y, w, color) => text(s, [{ t, size: 18, bold: true, color: color || C.text1, align: 'center', head: true, after: 4 }, { t: sub, size: 14, align: 'center' }], { x, y, w, h: 0.9 });
const E = str => str.split(' ').map(e => e.split('-'));

// ---- Các đồ thị của buổi học
// LG: đồ thị 7 đỉnh trong ví dụ Hierholzer của bài giảng trên lớp (dựng lại từ bảng Stack)
const LG = { pos: { 1: [40, 150], 2: [190, 40], 3: [190, 260], 6: [360, 150], 5: [400, 10], 4: [300, 360], 7: [470, 290] }, edges: E('1-2 1-3 2-3 2-5 2-6 3-4 3-6 4-7 5-6 6-7') };
const G1 = { pos: { 0: [70, 0], 1: [0, 70], 2: [140, 70], 3: [0, 190], 4: [140, 190], 5: [70, 260] }, edges: E('0-1 0-2 1-2 1-3 1-4 2-3 2-4 3-4 3-5 4-5') };
const G2 = { pos: { 0: [70, 0], 1: [0, 70], 2: [140, 70], 3: [0, 190], 4: [140, 190] }, edges: E('0-1 0-2 1-2 1-3 1-4 2-3 2-4 3-4') };
const G3 = { pos: { 0: [0, 30], 1: [150, 30], 2: [150, 180], 3: [0, 180] }, edges: E('0-1 0-2 0-3 1-2 1-3 2-3') };
const BOW = { pos: { 0: [0, 0], 1: [0, 200], 2: [150, 100], 3: [300, 0], 4: [300, 200] }, edges: E('0-1 0-2 1-2 2-3 2-4 3-4') };
const K5 = { pos: { 0: [110, 0], 1: [215, 76], 2: [175, 200], 3: [45, 200], 4: [5, 76] }, edges: E('0-1 0-2 0-3 0-4 1-2 1-3 1-4 2-3 2-4 3-4') };
const C4D = { pos: { 0: [0, 30], 1: [170, 30], 2: [170, 180], 3: [0, 180] }, edges: E('0-1 1-2 2-3 0-3 0-2') };
const ENV = { pos: { 4: [100, 0], 3: [0, 90], 2: [200, 90], 0: [0, 260], 1: [200, 260] }, edges: E('0-1 1-2 2-3 0-3 0-2 1-3 3-4 2-4') };
const names = g => Object.keys(g.pos).sort();
const deg = g => Object.fromEntries(names(g).map(v => [v, g.edges.filter(e => e.includes(v)).length]));
const odd = g => names(g).filter(v => deg(g)[v] % 2 === 1);
const oddKinds = g => Object.fromEntries(odd(g).map(v => [v, 'o']));

// Hierholzer dùng Stack, theo mã giả trên lớp: mỗi dòng là một lần xét đỉnh u ở đỉnh Stack
function hierholzer(g, s) {
  const adj = Object.fromEntries(names(g).map(v => [v, []]));
  for (const [u, v] of g.edges) { adj[u].push(v); adj[v].push(u); }
  for (const v of names(g)) adj[v].sort();
  const used = new Set(), stack = [s], out = [], rows = [];
  while (stack.length) {
    const u = stack[stack.length - 1], v = adj[u].find(x => !used.has(u + '-' + x));
    const before = stack.join(', ');
    if (v !== undefined) { used.add(u + '-' + v); used.add(v + '-' + u); stack.push(v); rows.push([before, u, v, out.length ? out.join(', ') : '∅']); }
    else { stack.pop(); out.push(u); rows.push([before, u, '-', { t: out.join(', '), bold: true, color: C.accent1 }]); }
  }
  rows.push(['∅', '', '', out.join(', ')]);
  return { rows, result: [...out].reverse() };
}
const flat = r => r.map(c => (typeof c === 'string' ? c : c.t));
const HL = hierholzer(LG, '1'), HB = hierholzer(BOW, '0'), H1 = hierholzer(G1, '0'), H2 = hierholzer(G2, '3');
// Đối chiếu với bảng trong bài giảng trên lớp và với bài 25 của repo
assert.deepStrictEqual(flat(HL.rows[3]), ['1, 2, 3, 1', '1', '-', '1']);
assert.deepStrictEqual(flat(HL.rows[7]), ['1, 2, 3, 4, 7, 6', '6', '2', '1']);
assert.deepStrictEqual(flat(HL.rows[11]), ['1, 2, 3, 4, 7, 6, 2, 5, 6, 3', '3', '-', '1, 3']);
assert.deepStrictEqual(flat(HL.rows[20]), ['1', '1', '-', '1, 3, 6, 5, 2, 6, 7, 4, 3, 2, 1']);
assert.strictEqual(HL.result.join(', '), '1, 2, 3, 4, 7, 6, 2, 5, 6, 3, 1');
assert.strictEqual(H1.result.join(', '), '0, 1, 2, 3, 1, 4, 3, 5, 4, 2, 0');
const isTrail = (g, walk) => { const seen = new Set(); for (let i = 1; i < walk.length; i++) { const k = [walk[i - 1], walk[i]].sort().join('-'); if (seen.has(k) || !g.edges.some(e => [...e].sort().join('-') === k)) return false; seen.add(k); } return seen.size === g.edges.length; };
for (const [g, h] of [[LG, HL], [BOW, HB], [G1, H1], [G2, H2]]) assert.ok(isTrail(g, h.result));
assert.deepStrictEqual(odd(G2), ['3', '4']); assert.strictEqual(odd(G1).length, 0); assert.strictEqual(odd(G3).length, 4);
assert.deepStrictEqual([odd(K5).length, odd(C4D).join(), odd(ENV).join(), odd(BOW).length, odd(LG).length], [0, '0,2', '0,1', 0, 0]);

const draw = (s, g, x, y, z, o = {}) => graph(s, g.pos, g.edges.map(([u, v]) => [u, v, o.style ? o.style(u, v) : {}]), { x, y, z, r: o.r, kinds: o.kinds, dark: o.dark });
const TW = 8.2, TX = RIGHT - TW;
function hTable(s, rows, y, blank, rowH = 0.34) {
  const body = rows.map(r => (blank ? [r[0] === '∅' ? '∅' : ' ', ' ', ' ', ' '] : r));
  table(s, [['Stack', 'u', 'v', 'eulerStack'], ...body], { x: TX, y, w: TW, colW: [3.6, 0.55, 0.55, 3.5], rowH }, { size: 14, margin: [0.03, 0.08, 0.03, 0.08] });
}

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 9', { placeholder: 'eyebrow' });
  s.addText('Đồ thị Euler', { placeholder: 'title' });
  s.addText('Chương 7, mục 7.1: đi qua mỗi cạnh của đồ thị đúng một lần', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  draw(s, LG, 8.0, 2.0, 1.05, { dark: true });
  s.addNotes('Buổi 9, 3 tiết. Chương 7 có hai bài toán trông giống nhau: đi qua mỗi cạnh đúng một lần (Euler, hôm nay) và đi qua mỗi đỉnh đúng một lần (Hamilton, tuần sau). Euler là một trong bốn dạng tự luận của đề thi.');
}
{
  const s = content('Nội dung buổi học', 'Hai câu hỏi của buổi học: khi nào đồ thị có chu trình hoặc đường đi Euler (định lý), và tìm nó như thế nào (thuật toán Hierholzer).');
  const items = [['7.1.1', 'Định nghĩa', 'Đường đi Euler, chu trình Euler, đồ thị Euler và nửa Euler'], ['7.1.2', 'Định lý', 'Điều kiện cần và đủ, cho đồ thị vô hướng và có hướng'],
    ['7.1.3', 'Thuật toán Hierholzer', 'Tìm chu trình hoặc đường đi Euler bằng Stack'], ['7.1.4', 'Cài đặt', 'Kiểm tra điều kiện và tìm chu trình bằng C#']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn nhìn bậc của các đỉnh là biết đồ thị có chu trình hay đường đi Euler không, và tìm được nó bằng bảng Stack.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= Định nghĩa
sec('Định nghĩa');
divider('MỤC 7.1.1', 'Định nghĩa', 'Bài toán bảy cây cầu và đường đi qua mỗi cạnh đúng một lần');
{
  const s = content('Bài toán bảy cây cầu Königsberg', 'Năm 1736, Euler chứng minh là không thể. Đây thường được xem là bài toán khai sinh lý thuyết đồ thị. Cho lớp thử tìm đường trong 2 phút trước khi nói kết quả. Lời giải thích nằm ở phần định lý: cả 4 đỉnh đều có bậc lẻ.');
  text(s, [{ t: 'Thành phố Königsberg có **4 vùng đất** nối với nhau bằng **7 cây cầu**.', bullet: true, after: 12 },
    { t: 'Câu đố: xuất phát từ một vùng, đi qua **mỗi cây cầu đúng một lần** rồi trở về nơi xuất phát.', bullet: true, after: 12 },
    { t: 'Mô hình đồ thị: mỗi vùng đất là một **đỉnh**, mỗi cây cầu là một **cạnh**.', bullet: true, after: 18 },
    { t: 'Câu hỏi trở thành: có chu trình nào đi qua **mọi cạnh**, mỗi cạnh đúng một lần không?', color: C.text1 }], { x: MX, y: TOP, w: 6.3, h: 4.4 });
  graph(s, { A: [40, 150], B: [220, 10], C: [220, 290], D: [400, 150] }, [['A', 'B', { bend: 26 }], ['A', 'B', { bend: -26 }], ['A', 'C', { bend: 26 }], ['A', 'C', { bend: -26 }], ['A', 'D'], ['B', 'D'], ['C', 'D']], { x: 8.0, y: TOP + 0.3, z: 1.2 });
  cap(s, 'Đa đồ thị: 4 đỉnh, 7 cạnh', 7.6, 5.3, 4.8);
}
{
  const s = content('Đường đi Euler và chu trình Euler', 'Định nghĩa theo bài giảng trên lớp. Nhấn mạnh: đường đi Euler được phép đi qua một đỉnh nhiều lần, chỉ không được lặp lại cạnh. Trò chơi vẽ hình bằng một nét, không nhấc bút và không tô lại, chính là tìm đường đi Euler.');
  const w = (RIGHT - MX - 0.4) / 2;
  [['Đường đi Euler', 'Đường đi qua **tất cả các cạnh** của đồ thị, mỗi cạnh **đúng một lần**.', C.accent1], ['Chu trình Euler', 'Đường đi Euler có **đỉnh đầu trùng đỉnh cuối**.', C.accent1],
    ['Đồ thị Euler', 'Đồ thị **chứa chu trình Euler**.', C.accent3], ['Đồ thị nửa Euler', 'Đồ thị **chứa đường đi Euler**.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 8 }, { t, size: 18 }], { x: MX + (i % 2) * (w + 0.4), y: TOP + Math.floor(i / 2) * 1.75, w, h: 1.5 }, { pad: 0.28 }));
  text(s, [{ t: 'Đường đi Euler **được phép đi qua một đỉnh nhiều lần**, chỉ không được lặp lại cạnh. Vẽ một hình bằng một nét, không nhấc bút và không tô lại nét nào, chính là tìm đường đi Euler.', size: 18 }], { x: MX, y: 5.45, w: RIGHT - MX, h: 0.9 });
}

// ================= Định lý
sec('Định lý');
divider('MỤC 7.1.2', 'Định lý Euler', 'Chỉ cần nhìn bậc của các đỉnh');
{
  const s = content('Định lý cho đồ thị vô hướng', 'Hai định lý theo bài giảng trên lớp. Ý chứng minh điều kiện cần: mỗi lần đi qua một đỉnh dùng một cạnh vào và một cạnh ra, nên các cạnh tại mỗi đỉnh ghép thành từng cặp. Áp dụng cho Königsberg: bậc 5, 3, 3, 3, cả 4 đỉnh bậc lẻ, nên không có cả chu trình lẫn đường đi Euler.');
  text(s, [{ t: 'Xét đồ thị vô hướng mà các đỉnh có bậc lớn hơn 0 **thuộc cùng một thành phần liên thông**.', color: C.text1 }], { x: MX, y: TOP - 0.05, w: RIGHT - MX, h: 0.5 });
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'Định lý 1: chu trình Euler', size: 20, bold: true, color: C.accent3, head: true, after: 8 }, { t: 'Đồ thị là **đồ thị Euler** khi và chỉ khi **mọi đỉnh có bậc chẵn**.', size: 18 }], { x: MX, y: 2.5, w, h: 1.45 }, { pad: 0.28 });
  card(s, [{ t: 'Định lý 2: đường đi Euler', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Đồ thị là **đồ thị nửa Euler** khi và chỉ khi có **đúng 2 đỉnh bậc lẻ**, các đỉnh còn lại có bậc chẵn.', size: 18 }], { x: MX + w + 0.4, y: 2.5, w, h: 1.45 }, { pad: 0.28 });
  table(s, [['Số đỉnh bậc lẻ', 'Kết luận'], ['0', { t: 'Có chu trình Euler', bold: true, color: C.accent3 }], ['2', { t: 'Có đường đi Euler, đi từ đỉnh bậc lẻ này đến đỉnh bậc lẻ kia', bold: true, color: C.accent2 }], ['4, 6, 8, …', 'Không có đường đi Euler']],
    { x: MX, y: 4.25, w: 7.4, colW: [2.0, 5.4], rowH: 0.45 }, { size: 16 });
  card(s, [{ t: 'Königsberg', size: 18, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Bậc của A, B, C, D là 5, 3, 3, 3: cả **4 đỉnh bậc lẻ**, nên không có lời giải.', size: 16 }], { x: 8.4, y: 4.25, w: RIGHT - 8.4, h: 1.8 }, { pad: 0.24 });
}
{
  const s = content('Ví dụ: ba đồ thị vô hướng', 'Đỉnh màu cam là đỉnh bậc lẻ. G₁: chu trình Euler 3, 1, 0, 2, 1, 4, 2, 3, 4, 5, 3. G₂ là G₁ bỏ đỉnh 5: đường đi Euler 3, 1, 0, 2, 1, 4, 2, 3, 4, bắt đầu và kết thúc ở hai đỉnh bậc lẻ. G₃ là K₄: 4 đỉnh bậc 3.');
  const w = (RIGHT - MX) / 3;
  [[G1, 'G₁: đồ thị Euler', 'Bậc 2, 4, 4, 4, 4, 2: không có đỉnh bậc lẻ', C.accent3, 0], [G2, 'G₂: đồ thị nửa Euler', 'Bậc 2, 4, 4, 3, 3: hai đỉnh bậc lẻ là 3 và 4', C.accent2, 0], [G3, 'G₃: không phải cả hai', 'Bậc 3, 3, 3, 3: bốn đỉnh bậc lẻ', C.text1, 0.25]]
    .forEach(([g, h, sub, col, dy], i) => { draw(s, g, MX + i * w + (w - 1.6) / 2 - 0.2, TOP + 0.15 + dy, 1.0, { kinds: oddKinds(g) }); head(s, h, sub, MX + i * w, 4.45, w, col); });
}
{
  const s = content('Định lý cho đồ thị có hướng', 'Định lý 3 và 4 theo bài giảng trên lớp. Với đồ thị có hướng phải đi đúng chiều của cung; điều kiện liên thông được xét khi bỏ hướng các cung. Ví dụ: mọi đỉnh có bán bậc vào bằng bán bậc ra (đỉnh 2 có 2 vào, 2 ra), nên có chu trình Euler.');
  card(s, [{ t: 'Định lý 3: chu trình Euler', size: 20, bold: true, color: C.accent3, head: true, after: 8 }, { t: 'Mọi đỉnh có **bán bậc vào bằng bán bậc ra**.', size: 18 }], { x: MX, y: TOP, w: 6.9, h: 1.3 }, { pad: 0.28 });
  card(s, [{ t: 'Định lý 4: đường đi Euler', size: 20, bold: true, color: C.accent2, head: true, after: 8 },
    { t: 'Có đúng một đỉnh u với deg⁺(u) = deg⁻(u) + 1: **đỉnh bắt đầu**.', size: 18, bullet: true, after: 6 }, { t: 'Có đúng một đỉnh v với deg⁻(v) = deg⁺(v) + 1: **đỉnh kết thúc**.', size: 18, bullet: true, after: 6 }, { t: 'Các đỉnh còn lại có bán bậc vào bằng bán bậc ra.', size: 18, bullet: true }], { x: MX, y: 3.4, w: 6.9, h: 2.5 }, { pad: 0.28 });
  text(s, [{ t: 'deg⁺ là bán bậc ra, deg⁻ là bán bậc vào. Các đỉnh có bậc lớn hơn 0 phải thuộc cùng một thành phần liên thông.', size: 14 }], { x: MX, y: 6.0, w: 6.9, h: 0.55 });
  graph(s, { 0: [0, 0], 1: [0, 200], 2: [160, 100], 3: [320, 0], 4: [320, 200] }, [['0', '1'], ['1', '2'], ['2', '0'], ['2', '3'], ['3', '4'], ['4', '2']], { x: 8.3, y: TOP + 0.35, z: 1.2, directed: true });
  head(s, 'Có chu trình Euler', '0, 1, 2, 3, 4, 2, 0', 7.9, 4.9, 4.8, C.accent3);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: đồ thị nào có chu trình, đường đi Euler? (đáp án)' : 'Bài tập: đồ thị nào có chu trình, đường đi Euler?',
    answer ? 'A là K₅: mọi đỉnh bậc 4. B là K₄: bốn đỉnh bậc 3. C: đỉnh 0 và 2 có bậc 3, một đường đi Euler là 0, 1, 2, 3, 0, 2. Mở rộng: Kₙ có chu trình Euler khi và chỉ khi n lẻ.' : 'Cho lớp làm 5 phút: tính bậc của từng đỉnh, đếm số đỉnh bậc lẻ. Slide sau là đáp án.');
  const w = (RIGHT - MX) / 3;
  [[K5, 'Đồ thị A', 'Có chu trình Euler', 'Mọi đỉnh có bậc 4', C.accent3, 0, 1.0], [G3, 'Đồ thị B', 'Không có cả hai', 'Bốn đỉnh bậc lẻ', C.accent2, 0.1, 1.0], [C4D, 'Đồ thị C', 'Có đường đi Euler', 'Hai đỉnh bậc lẻ: 0 và 2', C.accent1, 0.1, 1.0]]
    .forEach(([g, h, res, why, col, dy, z], i) => {
      draw(s, g, MX + i * w + (w - 1.9) / 2 - 0.15, TOP + 0.2 + dy, z, { kinds: answer ? oddKinds(g) : {} });
      text(s, [{ t: h, size: 18, bold: true, color: C.text1, align: 'center', head: true, after: 4 }, ...(answer ? [{ t: res, size: 16, bold: true, color: col, align: 'center', after: 2 }, { t: why, size: 14, align: 'center' }] : [])], { x: MX + i * w, y: 4.45, w, h: 1.3 });
    });
}

// ================= Hierholzer
sec('Thuật toán Hierholzer');
divider('MỤC 7.1.3', 'Thuật toán Hierholzer', 'Tìm một chu trình, rồi ghép thêm các chu trình còn thiếu');
{
  const s = content('Ý tưởng của thuật toán Hierholzer', 'Ba bước theo bài giảng trên lớp. Hỏi lớp câu trong bài giảng: tại sao chắc chắn tìm được một chu trình? Vì mọi bậc đều chẵn: vào được một đỉnh khác đỉnh xuất phát thì luôn còn cạnh để ra, nên chỉ có thể kẹt ở chính đỉnh xuất phát. Hình bên: ba chu trình con được ghép thành 1, 2, 5, 6, 2, 3, 4, 7, 6, 3, 1.');
  text(s, [{ t: 'Xuất phát từ một đỉnh bất kỳ có bậc lớn hơn 0, tìm một **chu trình C** (chưa cần đi qua hết các cạnh).', bullet: true, after: 12 },
    { t: 'Nếu trên C có đỉnh v còn cạnh chưa đi qua: tìm chu trình **C′ bắt đầu tại v**, rồi **ghép C′ vào C**.', bullet: true, after: 12 },
    { t: 'Lặp lại cho đến khi không đỉnh nào trên C còn cạnh chưa đi qua: C là chu trình Euler.', bullet: true, after: 18 },
    { t: '{o:C: 1, 2, 3, 1}', size: 18, after: 4 }, { t: '{g:C′ từ đỉnh 2: 2, 5, 6, 2}', size: 18, after: 4 }, { t: '{b:C′ từ đỉnh 3: 3, 4, 7, 6, 3}', size: 18, after: 10 },
    { t: 'Ghép lại: **1, 2, 5, 6, 2, 3, 4, 7, 6, 3, 1**', size: 18, color: C.text1 }], { x: MX, y: TOP, w: 6.6, h: 4.8 });
  const col = { '1-2': 'o', '2-3': 'o', '1-3': 'o', '2-5': 'g', '5-6': 'g', '2-6': 'g' };
  draw(s, LG, 7.9, TOP + 0.1, 1.2, { style: (u, v) => ({ k: col[u + '-' + v] || 'b' }) });
  cap(s, 'Ba chu trình con phủ hết 10 cạnh của đồ thị', 7.6, 5.75, 5.1);
}
{
  const s = content('Bước 1: kiểm tra điều kiện', 'Luôn kiểm tra trước khi tìm: thuật toán Hierholzer chỉ đúng khi đồ thị thỏa định lý. Kiểm tra liên thông bằng BFS hoặc DFS của tuần 3 và 4, chỉ xét các đỉnh có bậc lớn hơn 0. Trong bài thi tự luận, bước này phải viết ra: nêu bậc của từng đỉnh và kết luận.');
  code(s, ['HasEulerianCycle()', '    // Các đỉnh có bậc > 0 phải liên thông', '    // với nhau (kiểm tra bằng BFS hoặc DFS)', '    Nếu không liên thông', '        Trả về false', '    // Mọi đỉnh phải có bậc chẵn', '    Với mỗi đỉnh v', '        Nếu deg[v] lẻ', '            Trả về false', '    Trả về true'], { x: MX, y: TOP, w: 6.3, h: 3.8 }, { size: 15 });
  card(s, [{ t: 'Đường đi Euler', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Đếm số đỉnh bậc lẻ: được phép là **0 hoặc 2**.', size: 18 }], { x: 7.3, y: TOP, w: RIGHT - 7.3, h: 1.6 }, { pad: 0.28 });
  card(s, [{ t: 'Khi làm bài tự luận', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Ghi bậc của từng đỉnh.', size: 18, bullet: true, after: 6 }, { t: 'Nêu đồ thị liên thông.', size: 18, bullet: true, after: 6 }, { t: 'Kết luận có hay không, theo định lý nào.', size: 18, bullet: true }], { x: 7.3, y: 3.7, w: RIGHT - 7.3, h: 2.4 }, { pad: 0.28 });
}
{
  const s = content('Bước 2: mã giả dùng Stack', 'Mã giả theo bài giảng trên lớp (cách 2: chèn chu trình bằng Stack). Stack lưu đường đang đi. Khi đỉnh u ở đỉnh Stack hết cạnh chưa đi qua, u được chuyển sang eulerStack. Kết quả lấy lần lượt từ đỉnh eulerStack, tức là đọc ngược lại. Độ phức tạp O(|V| + |E|).');
  code(s, ['FindEulerianCycle()', '    Đẩy đỉnh xuất phát x0 vào Stack', '    eulerStack = rỗng', '    Lặp khi Stack khác rỗng', '        u = đỉnh trên cùng của Stack (không lấy ra)', '        Nếu có cạnh (u, v) chưa đi qua', '            Đánh dấu cạnh (u, v) đã đi qua', '            Đẩy v vào Stack', '        Ngược lại',
    '            Lấy u ra khỏi Stack', '            Đẩy u vào eulerStack', '    Lấy lần lượt các đỉnh từ eulerStack'], { x: MX, y: TOP, w: 7.4, h: 4.4 }, { size: 15 });
  card(s, [{ t: 'Stack', size: 20, bold: true, color: C.accent1, head: true, after: 6 }, { t: 'Đường đang đi, chưa chắc chắn.', size: 17 }], { x: 8.4, y: TOP, w: RIGHT - 8.4, h: 1.3 }, { pad: 0.26 });
  card(s, [{ t: 'eulerStack', size: 20, bold: true, color: C.accent3, head: true, after: 6 }, { t: 'Phần kết quả đã chắc chắn, ghi từ cuối về đầu.', size: 17 }], { x: 8.4, y: 3.35, w: RIGHT - 8.4, h: 1.3 }, { pad: 0.26 });
  card(s, [{ t: 'Độ phức tạp', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: '**O(|V| + |E|)**', size: 17 }], { x: 8.4, y: 4.85, w: RIGHT - 8.4, h: 1.3 }, { pad: 0.26 });
}
{
  const half = 11;
  for (const part of [0, 1]) {
    const s = content(part ? 'Ví dụ: Hierholzer từ đỉnh 1 (tiếp theo)' : 'Ví dụ: Hierholzer từ đỉnh 1',
      part ? 'Từ đây thuật toán chỉ lùi lại: mỗi dòng chuyển một đỉnh sang eulerStack. Lấy lần lượt từ đỉnh eulerStack (đọc dòng cuối từ phải sang trái) được chu trình Euler.' : 'Bảng theo mẫu trên lớp. Xét đỉnh kề theo nhãn tăng dần. Dấu - ở cột v nghĩa là u hết cạnh chưa đi qua, nên u được chuyển sang eulerStack. Dòng 4: kẹt ở đỉnh 1 sau khi đi 1, 2, 3, 1; lùi về đỉnh 3 rồi đi tiếp sang 4.');
    draw(s, LG, MX + 0.05, TOP + 0.2, 0.78, { r: 0.21 });
    cap(s, 'Mọi đỉnh có bậc chẵn: có chu trình Euler', MX - 0.1, 4.45, 3.9);
    if (part) text(s, [{ t: 'Chu trình Euler:', size: 16, after: 4 }, { t: HL.result.join(', '), size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.95, w: 3.7, h: 1.2 });
    else text(s, [{ t: 'Xét đỉnh kề theo nhãn tăng dần. Dấu - nghĩa là u hết cạnh chưa đi qua.', size: 15 }], { x: MX, y: 4.95, w: 3.7, h: 1.0 });
    hTable(s, part ? HL.rows.slice(half) : HL.rows.slice(0, half), TOP - 0.1, false, 0.36);
  }
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: Hierholzer từ đỉnh 0 (đáp án)' : 'Bài tập: Hierholzer từ đỉnh 0',
    answer ? 'Kẹt lần đầu ở đỉnh 0 sau khi đi 0, 1, 2, 0. Lùi về đỉnh 2, còn cạnh (2, 3) nên đi tiếp 2, 3, 4, 2. Chu trình Euler: ' + HB.result.join(', ') + '.' : 'Cho lớp làm 10 phút. Trước hết kiểm tra điều kiện: bậc của các đỉnh là 2, 2, 4, 2, 2, đồ thị liên thông, nên có chu trình Euler. Sau đó kẻ bảng. Slide sau là đáp án.');
  draw(s, BOW, MX + 0.2, TOP + 0.5, 1.0);
  cap(s, 'Bậc: 2, 2, 4, 2, 2. Có chu trình Euler', MX - 0.1, 4.25, 3.9);
  if (answer) text(s, [{ t: 'Chu trình Euler:', size: 16, after: 4 }, { t: HB.result.join(', '), size: 17, bold: true, color: C.text1 }], { x: MX, y: 4.85, w: 3.7, h: 0.9 });
  hTable(s, HB.rows, TOP - 0.1, !answer, 0.32);
}
{
  const s = content('Tìm đường đi Euler', 'Dùng đúng thuật toán trên, chỉ khác đỉnh xuất phát: phải là một trong hai đỉnh bậc lẻ. Nếu xuất phát từ đỉnh bậc chẵn (ví dụ đỉnh 0 của G₂), thuật toán vẫn chạy nhưng kết quả sai: có cạnh bị bỏ sót. Vì vậy không được bỏ bước kiểm tra điều kiện.');
  table(s, [['', 'Có chu trình Euler', 'Chỉ có đường đi Euler'], ['**Vô hướng**', 'Đỉnh bất kỳ có bậc lớn hơn 0', 'Một trong hai đỉnh bậc lẻ'], ['**Có hướng**', 'Đỉnh bất kỳ có cung đi ra', 'Đỉnh có bán bậc ra lớn hơn bán bậc vào']], { x: MX, y: TOP, w: 7.6, colW: [1.6, 2.9, 3.1], rowH: 0.62 }, { size: 16, headCol: true });
  text(s, [{ t: 'Chọn đỉnh xuất phát', size: 14, bold: true, color: C.accent1 }], { x: MX, y: TOP - 0.38, w: 4, h: 0.3 });
  text(s, [{ t: 'Thuật toán giữ nguyên, **chỉ khác đỉnh xuất phát**.', bullet: true, after: 10 }, { t: 'Đường đi kết thúc ở đỉnh bậc lẻ còn lại.', bullet: true, after: 10 }, { t: 'G₂ có hai đỉnh bậc lẻ là 3 và 4. Xuất phát từ 3:', bullet: true, after: 6 }, { t: H2.result.join(', '), size: 20, bold: true, color: C.text1 }], { x: MX, y: 4.1, w: 7.6, h: 2.3 });
  draw(s, G2, 9.4, TOP + 0.2, 1.25, { kinds: oddKinds(G2) });
  cap(s, 'G₂: đỉnh 3 và 4 có bậc lẻ', 8.6, 4.6, 4.1);
}

// ================= Cài đặt
sec('Cài đặt');
{
  const s = content('Cài đặt Hierholzer bằng C#', 'Cài đặt theo đúng mã giả: tập used lưu các cạnh đã đi qua, mỗi cạnh vô hướng được ghi theo cả hai chiều. Cách này dùng cho đơn đồ thị vô hướng. Với đồ thị có hướng chỉ ghi (u, next). Bài 25 trong repo có bản dùng số thứ tự cạnh, chạy được với đa đồ thị và đạt đúng O(|V| + |E|).');
  code(s, ['// Chỉ gọi sau khi đã kiểm tra điều kiện', 'static List<int> Hierholzer(List<int>[] adj, int s)', '{', '    var used = new HashSet<(int, int)>();   // cạnh đã đi qua', '    var stack = new Stack<int>();', '    var euler = new List<int>();', '    stack.Push(s);', '    while (stack.Count > 0)', '    {', '        int u = stack.Peek(), next = -1;',
    '        foreach (int v in adj[u])', '            if (!used.Contains((u, v))) { next = v; break; }', '        if (next == -1) { euler.Add(stack.Pop()); continue; }', '        used.Add((u, next)); used.Add((next, u));', '        stack.Push(next);', '    }', '    euler.Reverse();', '    return euler;', '}'],
    { x: MX, y: TOP - 0.15, w: 8.2, h: 4.95 }, { size: 14 });
  text(s, [{ t: 'used', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Cạnh vô hướng được ghi theo cả hai chiều.', size: 16, after: 16 },
    { t: 'euler.Reverse()', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Tương ứng với việc lấy lần lượt từ đỉnh eulerStack.', size: 16, after: 16 },
    { t: 'Đồ thị có hướng', size: 20, bold: true, color: C.text1, head: true, after: 6 }, { t: 'Chỉ ghi (u, next), không ghi chiều ngược lại.', size: 16 }], { x: 9.1, y: TOP, w: RIGHT - 9.1, h: 4.6 });
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Có vẽ được hình bên bằng một nét, không nhấc bút và không tô lại nét nào không?', { placeholder: 'title' });
  text(s, [{ t: answer ? 'Được' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Hình có đúng 2 đỉnh bậc lẻ là hai góc dưới, đỉnh 0 và 1 (bậc 3), nên có đường đi Euler. Phải bắt đầu ở một góc dưới và kết thúc ở góc dưới còn lại.' : 'Gợi ý: tính bậc của 5 đỉnh.', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 7.2, h: 2.5 });
  draw(s, ENV, 9.7, 3.55, 1.1, { dark: true });
  s.addNotes(answer ? 'Một lời giải: 0, 1, 2, 3, 0, 2, 4, 3, 1. Không có chu trình Euler vì còn đỉnh bậc lẻ.' : 'Cho lớp thử vẽ trên giấy 1 phút rồi mới tính bậc.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 10, đồ thị Euler. Demo từng bước trong repo: thư mục 25. Nhắc lớp: Euler là một trong bốn dạng tự luận của đề thi, bài làm gồm hai phần là kiểm tra điều kiện và bảng Stack.');
  text(s, ['**Đường đi Euler**: qua mọi cạnh, mỗi cạnh đúng một lần. **Chu trình Euler**: đường đi Euler khép kín.', 'Vô hướng: chu trình Euler khi **mọi đỉnh bậc chẵn**; đường đi Euler khi có **đúng 2 đỉnh bậc lẻ**.', 'Có hướng: so sánh **bán bậc vào** và **bán bậc ra** của từng đỉnh.',
    'Các đỉnh có bậc lớn hơn 0 phải thuộc cùng một thành phần liên thông.', '**Hierholzer**: còn cạnh thì đi tiếp, hết cạnh thì chuyển đỉnh sang eulerStack.', 'Tìm đường đi Euler: xuất phát từ một đỉnh bậc lẻ.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Kiểm tra điều kiện rồi chạy Hierholzer trên **G₁** từ đỉnh 0. Kẻ đủ bảng Stack, u, v, eulerStack.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 7 (tiếp): đồ thị Hamilton.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-09.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
