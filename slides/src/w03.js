// Tuần 3 – Chương 3. Tìm kiếm trên đồ thị theo chiều rộng (BFS)
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 3 · Tìm kiếm theo chiều rộng (BFS)';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 3: Tìm kiếm theo chiều rộng (BFS)', footer: FOOT, eyebrow: 'CHƯƠNG 3 · TÌM KIẾM THEO CHIỀU RỘNG', author: 'Đinh Minh Hòa' });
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
const mk = (n, list) => ({ n, edges: list.split(' ').map(e => e.split('-').map(Number)) });
const A = mk(6, '0-1 0-2 1-2 1-5 2-3 2-4');                           // đồ thị ví dụ trong bài giảng trên lớp
const PA = { 0: [40, 150], 1: [200, 40], 5: [380, 40], 2: [200, 240], 3: [380, 180], 4: [380, 310] };
const B = mk(8, '0-1 0-2 1-3 1-4 2-4 2-5 3-6 4-6 5-7 6-7');           // đồ thị bài tập
const PB = { 0: [40, 150], 1: [190, 50], 2: [190, 250], 3: [340, 20], 4: [340, 150], 5: [340, 280], 6: [490, 80], 7: [490, 230] };
const CC = mk(8, '0-1 0-2 1-2 1-3 4-5 4-6');                          // 3 thành phần liên thông
const PC = { 0: [40, 40], 1: [170, 40], 2: [105, 160], 3: [290, 40], 4: [420, 40], 5: [370, 160], 6: [470, 160], 7: [580, 100] };
const D = mk(6, '0-2 0-3 2-3 0-4 1-4 4-5 1-5');                       // cạnh cầu (0, 4), đỉnh khớp 0 và 4
const PD = { 2: [40, 30], 3: [40, 190], 0: [160, 110], 4: [320, 110], 1: [440, 30], 5: [440, 190] };

const adjOf = g => { const a = Array.from({ length: g.n }, () => []); for (const [u, v] of g.edges) { a[u].push(v); a[v].push(u); } a.forEach(l => l.sort((x, y) => x - y)); return a; };
const fmt = l => (l.length ? l.join(', ') : '∅');
// Chạy BFS và ghi bảng theo mẫu giải tay trên lớp
function bfs(g, s) {
  const adj = adjOf(g), seen = Array(g.n).fill(false), pre = Array(g.n).fill(-1), dist = Array(g.n).fill(-1);
  const q = [s], order = [s], rows = [['Kh/tạo', String(s), String(s), '-', String(s), String(s)]], visit = [];
  seen[s] = true; dist[s] = 0;
  for (let i = 1; q.length; i++) {
    const u = q.shift(), start = fmt(q), found = adj[u].filter(v => !seen[v]);
    visit.push(u);
    for (const v of found) { seen[v] = true; pre[v] = u; dist[v] = dist[u] + 1; q.push(v); order.push(v); }
    rows.push([String(i), String(u), start, fmt(found), order.join(', '), fmt(q)]);
  }
  rows.push(['Kết thúc', '', '', '', '', '']);
  return { rows, visit, pre, dist };
}
const RA = bfs(A, 1), RB = bfs(B, 0);
// Đối chiếu với bảng trong bài giảng trên lớp
assert.deepStrictEqual(RA.rows[3], ['3', '2', '5', '3, 4', '1, 0, 2, 5, 3, 4', '5, 3, 4']);
assert.deepStrictEqual(RA.rows[2], ['2', '0', '2, 5', '∅', '1, 0, 2, 5', '2, 5']);
assert.deepStrictEqual(RA.visit, [1, 0, 2, 5, 3, 4]);
assert.deepStrictEqual(RB.pre, [-1, 0, 0, 1, 1, 2, 3, 5]);
assert.deepStrictEqual(RB.dist, [0, 1, 1, 2, 2, 2, 3, 3]);

const HEAD = ['Lần lặp', 'Xét đỉnh u', 'Queue đầu vòng lặp', 'Các đỉnh v kề u, chưa viếng thăm', 'Các đỉnh đã viếng thăm', 'Queue cuối vòng lặp'];
const COLW = [0.95, 0.75, 1.6, 2.0, 2.3, 1.53];
const TX = RIGHT - COLW.reduce((a, b) => a + b);
function trace(s, rows, y, blank) {
  const body = rows.map((r, i) => (blank && i > 0 ? r.map(() => ' ') : r));
  table(s, [HEAD, ...body], { x: TX, y, w: RIGHT - TX, colW: COLW, rowH: 0.36 }, { size: 14, margin: [0.04, 0.08, 0.04, 0.08] });
}
const drawA = (s, x, y, z, o = {}) => graph(s, PA, A.edges.map(e => [e[0], e[1]]), { x, y, z, ...o });
const drawB = (s, x, y, z, o = {}, style = () => ({})) => graph(s, PB, B.edges.map(e => [e[0], e[1], style(e[0], e[1])]), { x, y, z, ...o });

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 3', { placeholder: 'eyebrow' });
  s.addText('Tìm kiếm theo\nchiều rộng (BFS)', { placeholder: 'title' });
  s.addText('Chương 3: thuật toán BFS, cây BFS và ứng dụng', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, PB, B.edges.map(e => [e[0], e[1]]), { x: 7.9, y: 2.3, z: 1.1, dark: true });
  s.addNotes('Buổi 3, 3 tiết. Nhắc lại tuần 2: danh sách kề là cách biểu diễn sẽ dùng cho BFS. Hôm nay: đi qua mọi đỉnh của đồ thị một cách có hệ thống.');
}
{
  const s = content('Nội dung buổi học', 'Bốn phần theo đề cương Chương 3. Phần khái niệm là nhắc lại tuần 1 và bổ sung cạnh cầu, đỉnh khớp.');
  const items = [['3.1 – 3.2', 'Khái niệm và bài toán', 'Liên thông, cạnh cầu, đỉnh khớp; bài toán tìm kiếm trên đồ thị'], ['3.3 – 3.4', 'Thuật toán BFS', 'Ý tưởng, mã giả, bảng giải tay và cài đặt C#'],
    ['3.5', 'Cây BFS', 'Mảng pre, mức của đỉnh, đường đi ít cạnh nhất'], ['3.6', 'Ứng dụng', 'Tìm đường đi, thành phần liên thông, cạnh cầu và đỉnh khớp']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn giải tay được BFS bằng bảng, cài đặt được bằng C#, và dùng BFS để tìm đường đi và đếm thành phần liên thông.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= 3.1 – 3.2
sec('Khái niệm và bài toán');
divider('MỤC 3.1 – 3.2', 'Khái niệm và bài toán', 'Đường đi, liên thông, cạnh cầu, đỉnh khớp · Bài toán tìm kiếm trên đồ thị');
{
  const s = content('Đường đi và chu trình', 'Nhắc lại tuần 1. Hỏi lớp: 0, 1, 4, 2, 0 có phải là chu trình không? Có. Còn 0, 1, 3, 6, 4, 1, 0? Không, vì đỉnh 1 được đi qua hai lần.');
  text(s, [{ t: '**Đường đi** từ u đến v: dãy đỉnh bắt đầu ở u, kết thúc ở v, hai đỉnh liên tiếp luôn kề nhau.', bullet: true, after: 12 },
    { t: '**Đường đi đơn đỉnh**: mỗi đỉnh chỉ đi qua tối đa một lần. Ký hiệu P(u, v).', bullet: true, after: 12 },
    { t: '**Chu trình**: đường đi đơn đỉnh có đỉnh đầu và đỉnh cuối trùng nhau.', bullet: true, after: 18 },
    { t: 'Trong hình bên:', color: C.text1, bold: true, after: 6 },
    { t: '0, 2, 5, 7 là đường đi đơn đỉnh từ 0 đến 7.', bullet: true, after: 6 }, { t: '0, 1, 4, 2, 0 là một chu trình.', bullet: true, after: 6 },
    { t: '0, 1, 3, 6, 4, 1 không đơn đỉnh: đỉnh 1 xuất hiện hai lần.', bullet: true }], { x: MX, y: TOP, w: 7.0, h: 4.6 });
  drawB(s, 8.4, TOP + 0.5, 1.0, { kinds: { 0: 'o', 2: 'o', 5: 'o', 7: 'o' } }, (u, v) => (['0-2', '2-5', '5-7'].includes(u + '-' + v) ? { k: 'o' } : {}));
  cap(s, 'Màu cam: đường đi 0, 2, 5, 7', 8.2, 5.05, 4.4);
}
{
  const s = content('Liên thông và thành phần liên thông', 'Đồ thị trong hình có 3 thành phần liên thông: {0, 1, 2, 3}, {4, 5, 6} và {7}. Đỉnh cô lập cũng là một thành phần. Với đồ thị có hướng: liên thông mạnh khi luôn có đường đi theo cả hai chiều giữa mọi cặp đỉnh.');
  text(s, [{ t: '**Đồ thị liên thông**: đồ thị vô hướng luôn có đường đi giữa mọi cặp đỉnh.', bullet: true, after: 10 },
    { t: '**Thành phần liên thông**: một tập đỉnh liên thông với nhau và không thể thêm đỉnh nào khác mà vẫn liên thông.', bullet: true, after: 10 },
    { t: 'Với đồ thị có hướng, ta có khái niệm tương ứng là **liên thông mạnh** và **thành phần liên thông mạnh**.', bullet: true }], { x: MX, y: TOP, w: RIGHT - MX, h: 2.0 });
  graph(s, PC, CC.edges.map(e => [e[0], e[1]]), { x: 1.5, y: 4.25, z: 1.0, kinds: { 4: 'g', 5: 'g', 6: 'g', 7: 'o' } });
  card(s, [{ t: 'Đồ thị này **không liên thông**. Nó có {b:3 thành phần liên thông}:', size: 18, after: 8 }, { t: '{0, 1, 2, 3}', size: 18, bullet: true, after: 4 }, { t: '{4, 5, 6}', size: 18, bullet: true, after: 4 }, { t: '{7}', size: 18, bullet: true }],
    { x: 7.6, y: 4.05, w: RIGHT - 7.6, h: 2.2 });
}
{
  const s = content('Cạnh cầu và đỉnh khớp', 'Cạnh (0, 4) là cạnh cầu: xóa nó thì đồ thị tách thành {0, 2, 3} và {1, 4, 5}. Đỉnh 0 và đỉnh 4 là đỉnh khớp. Hỏi lớp: đỉnh 1 có phải đỉnh khớp không? Không, xóa đỉnh 1 thì 4 và 5 vẫn nối với nhau.');
  text(s, [{ t: '**Cạnh cầu**: cạnh mà khi xóa đi thì số thành phần liên thông của đồ thị **tăng lên**.', bullet: true, after: 12 },
    { t: '**Đỉnh khớp**: đỉnh mà khi xóa nó cùng các cạnh liên thuộc với nó thì số thành phần liên thông **tăng lên**.', bullet: true, after: 18 },
    { t: 'Trong hình bên:', color: C.text1, bold: true, after: 6 },
    { t: 'Cạnh {o:(0, 4)} là cạnh cầu.', bullet: true, after: 6 }, { t: 'Đỉnh {o:0} và đỉnh {o:4} là đỉnh khớp.', bullet: true, after: 6 }, { t: 'Các cạnh và các đỉnh còn lại thì không.', bullet: true }], { x: MX, y: TOP, w: 6.6, h: 4.4 });
  graph(s, PD, D.edges.map(e => [e[0], e[1], e.join('-') === '0-4' ? { k: 'o' } : {}]), { x: 8.2, y: TOP + 0.9, z: 1.2, kinds: { 0: 'o', 4: 'o' } });
}
{
  const s = content('Bài toán tìm kiếm trên đồ thị', 'Tìm kiếm (duyệt) đồ thị là nền của hầu hết thuật toán trong môn học. Hai cách chỉ khác nhau ở thứ tự chọn đỉnh tiếp theo: BFS dùng hàng đợi, DFS dùng ngăn xếp hoặc đệ quy.');
  text(s, [{ t: 'Cho đồ thị G = (V, E) và một **đỉnh xuất phát s**. Hãy viếng thăm tất cả các đỉnh đến được từ s, **mỗi đỉnh đúng một lần**.', size: 22, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.1 });
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'Theo chiều rộng (BFS)', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Viếng thăm **tất cả** các đỉnh kề với đỉnh hiện tại, rồi mới đi xa hơn. Lan ra theo từng mức.', after: 10 }, { t: 'Tuần này', size: 16, bold: true, color: C.accent1 }],
    { x: MX, y: 3.3, w, h: 2.7 }, { pad: 0.3 });
  card(s, [{ t: 'Theo chiều sâu (DFS)', size: 22, bold: true, color: C.accent3, head: true, after: 10 }, { t: 'Đi tới **một** đỉnh kề, rồi đi tiếp từ đỉnh đó. Hết đường thì quay lui.', after: 10 }, { t: 'Tuần sau', size: 16, bold: true, color: C.accent3 }],
    { x: MX + w + 0.4, y: 3.3, w, h: 2.7 }, { pad: 0.3 });
}

// ================= 3.3 – 3.4
sec('Thuật toán BFS');
divider('MỤC 3.3 – 3.4', 'Thuật toán BFS', 'Breadth-First Search · Lan ra theo từng mức, dùng hàng đợi');
{
  const s = content('Ý tưởng: lan ra theo từng mức', 'Ví von: ném một viên sỏi xuống nước, sóng lan ra từng vòng. Mức k gồm các đỉnh cách đỉnh xuất phát đúng k cạnh. Các đỉnh cùng mức phải được xử lý xong trước khi sang mức tiếp theo.');
  text(s, [{ t: 'Xuất phát từ đỉnh s:', color: C.text1, bold: true, after: 8 },
    { t: 'Viếng thăm **tất cả các đỉnh kề** với s mà chưa viếng thăm: đó là các đỉnh mức 1.', bullet: true, after: 10 },
    { t: 'Lần lượt từ mỗi đỉnh mức 1, lan sang các đỉnh kề chưa viếng thăm: đó là các đỉnh mức 2.', bullet: true, after: 10 },
    { t: 'Kết thúc khi các đỉnh ở mức đang xét không còn đỉnh kề nào chưa viếng thăm.', bullet: true, after: 18 },
    { t: 'BFS từ đỉnh 1, xét đỉnh kề từ nhỏ đến lớn:', color: C.text1, bold: true, after: 6 },
    { t: '{o:Mức 0}: 1', bullet: true, after: 4 }, { t: '{g:Mức 1}: 0, 2, 5', bullet: true, after: 4 }, { t: '**Mức 2**: 3, 4', bullet: true, after: 10 },
    { t: 'Thứ tự viếng thăm: **1, 0, 2, 5, 3, 4**', color: C.text1 }], { x: MX, y: TOP, w: 7.2, h: 4.8 });
  drawA(s, 8.6, TOP + 0.4, 1.15, { kinds: { 1: 'o', 0: 'g', 2: 'g', 5: 'g' } });
}
{
  const s = content('Mã giả của BFS', 'Hàng đợi (queue): vào trước, ra trước. Đỉnh được phát hiện trước thì được xét trước, nhờ vậy các đỉnh gần s luôn đi trước các đỉnh xa hơn. Nhấn mạnh: đánh dấu v ngay khi thêm vào queue.');
  code(s, ['BFS(u)', '    Thêm u vào cuối queue', '    Đánh dấu đã viếng thăm u', '    Lặp lại cho đến khi queue rỗng', '        Lấy một đỉnh u từ đầu queue', '        Xử lý đỉnh u (nếu có)', '        Xét các đỉnh v kề u',
    '            Nếu đỉnh v chưa được viếng thăm', '                Đánh dấu đã viếng thăm v', '                Thêm v vào cuối queue'], { x: MX, y: TOP, w: 7.0, h: 3.9 }, { size: 16 });
  text(s, [{ t: 'Input: đỉnh xuất phát u. Output: thứ tự các đỉnh được viếng thăm.', size: 16 }], { x: MX, y: 5.95, w: 7.0, h: 0.4 });
  card(s, [{ t: 'Hàng đợi (queue)', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Vào trước, ra trước: thêm ở cuối, lấy ở đầu.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 1.75 });
  card(s, [{ t: 'Đánh dấu sớm', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Đánh dấu v **ngay khi thêm vào queue**. Nếu đợi đến lúc lấy ra, một đỉnh có thể vào queue nhiều lần.', size: 18 }], { x: 8.0, y: 3.85, w: RIGHT - 8.0, h: 2.3 });
}
{
  const s = content('Ví dụ: BFS từ đỉnh 1', 'Cách đọc bảng: mỗi lần lặp lấy đỉnh u ở đầu queue. Cột "Queue đầu vòng lặp" là queue ngay sau khi lấy u ra, ghi từ đầu đến cuối. Các đỉnh v mới được đánh dấu rồi thêm vào cuối queue theo thứ tự từ nhỏ đến lớn. Ký hiệu ∅: không có đỉnh nào. Đây là mẫu bảng dùng khi làm bài thi.');
  drawA(s, MX + 0.05, TOP + 0.35, 0.78, { r: 0.22 });
  cap(s, 'Xét đỉnh kề từ nhỏ đến lớn', MX, 4.35, 2.9);
  trace(s, RA.rows, TOP, false);
  text(s, [{ t: 'Thứ tự viếng thăm khi BFS từ đỉnh 1: **1, 0, 2, 5, 3, 4**', color: C.text1 }], { x: TX, y: 5.75, w: RIGHT - TX, h: 0.45 });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: BFS từ đỉnh 0 (đáp án)' : 'Bài tập: BFS từ đỉnh 0',
    answer ? 'Thứ tự viếng thăm: 0, 1, 2, 3, 4, 5, 6, 7. Lưu ý lần lặp 5: đỉnh 4 kề với 1, 2, 6 nhưng cả ba đã được đánh dấu, nên không thêm gì vào queue.' : 'Cho lớp làm 7 phút, xét đỉnh kề từ nhỏ đến lớn. Gợi ý: bảng có 8 lần lặp, mỗi đỉnh được lấy ra khỏi queue đúng một lần. Slide sau là đáp án.');
  drawB(s, MX + 0.05, TOP + 0.5, 0.66, { r: 0.2 });
  cap(s, 'Xét đỉnh kề từ nhỏ đến lớn', MX, 4.0, 2.9);
  if (answer) text(s, [{ t: 'Thứ tự viếng thăm:', size: 16, after: 4 }, { t: '0, 1, 2, 3, 4, 5, 6, 7', size: 18, bold: true, color: C.text1 }], { x: MX, y: 4.6, w: 2.9, h: 0.9 });
  trace(s, RB.rows, TOP - 0.1, !answer);
}
{
  const s = content('Ba điều cần nhớ về BFS', 'V là số đỉnh, E là số cạnh. Với danh sách kề: mỗi đỉnh vào queue tối đa một lần, mỗi danh sách kề được duyệt một lần, nên tổng cộng O(V + E).');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Thứ tự xét đỉnh kề', 'Thứ tự viếng thăm phụ thuộc vào thứ tự xét các đỉnh kề. Trong môn học, ta xét **từ nhỏ đến lớn** trừ khi đề bài nói khác.', C.accent1],
    ['Chỉ đến được từ s', 'Một lần BFS chỉ viếng thăm các đỉnh **đến được từ s**. Với đồ thị vô hướng, đó là thành phần liên thông chứa s.', C.accent3],
    ['Độ phức tạp', '**O(V + E)** khi dùng danh sách kề. Với ma trận kề là O(V²), vì tìm đỉnh kề của một đỉnh phải duyệt cả một dòng.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.6 }, { pad: 0.3 }));
}
{
  const s = content('Cài đặt BFS bằng C#', 'Đồ thị lưu bằng danh sách kề, các đỉnh đánh số từ 0 đến n – 1. "Xử lý đỉnh u" ở đây là in u ra màn hình. Buổi thực hành tuần này: Bài 3, tìm kiếm trên đồ thị bằng BFS.');
  code(s, ['static void BFS(List<int>[] adj, int s)', '{', '    bool[] visited = new bool[adj.Length];', '    Queue<int> queue = new Queue<int>();', '    visited[s] = true;', '    queue.Enqueue(s);', '    while (queue.Count > 0)', '    {',
    '        int u = queue.Dequeue();', '        Console.Write(u + " ");', '        foreach (int v in adj[u])', '            if (!visited[v])', '            {', '                visited[v] = true;', '                queue.Enqueue(v);', '            }', '    }', '}'],
    { x: MX, y: TOP - 0.1, w: 7.2, h: 4.75 }, { size: 14 });
  text(s, [{ t: 'Lớp Queue<int>', size: 22, bold: true, color: C.text1, head: true, after: 10 },
    { t: '**Enqueue(v)**: thêm v vào cuối', bullet: true, after: 6 }, { t: '**Dequeue()**: lấy phần tử ở đầu ra', bullet: true, after: 6 }, { t: '**Count**: số phần tử đang có', bullet: true, after: 18 },
    { t: 'Mảng visited', size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: 'visited[v] = true nghĩa là v đã được đánh dấu. Lúc đầu mọi phần tử là false.' }], { x: 8.2, y: TOP, w: RIGHT - 8.2, h: 4.6 });
}

// ================= 3.5
sec('Cây BFS');
divider('MỤC 3.5', 'Cây BFS', 'Ghi lại đỉnh trước của mỗi đỉnh · Đường đi ít cạnh nhất');
{
  const s = content('Mảng pre và cây BFS', 'Cây BFS có 7 cạnh cho 8 đỉnh: mỗi đỉnh trừ gốc có đúng một đỉnh trước. Ba cạnh 2–4, 4–6, 6–7 không thuộc cây. Quy ước của lớp: pre = -1 khi không có đỉnh trước.');
  text(s, [{ t: 'Khi từ u phát hiện đỉnh mới v, ghi thêm **pre[v] = u**: u là đỉnh trước của v.', bullet: true, after: 10 },
    { t: 'Các cạnh (pre[v], v) tạo thành **cây BFS** gốc s.', bullet: true, after: 10 },
    { t: '**Mức** của v: dist[v] = dist[pre[v]] + 1, với dist[s] = 0.', bullet: true }], { x: MX, y: TOP, w: 6.6, h: 2.2 });
  table(s, [['v', ...RB.pre.map((_, v) => String(v))], ['pre', ...RB.pre.map(String)], ['dist', ...RB.dist.map(String)]], { x: MX, y: 4.35, w: 6.4, colW: [1.0, ...Array(8).fill(0.675)], rowH: 0.45 }, { size: 16, headCol: true, align: 'center' });
  text(s, [{ t: 'BFS từ đỉnh 0. Các mức: {0}, {1, 2}, {3, 4, 5}, {6, 7}.', size: 16 }], { x: MX, y: 5.95, w: 6.6, h: 0.4 });
  drawB(s, 8.0, TOP + 0.3, 1.05, { kinds: { 0: 'o' } }, (u, v) => (RB.pre[v] === u ? { k: 'b' } : {}));
  cap(s, 'Màu xanh: các cạnh của cây BFS gốc 0', 7.9, 4.9, 4.6);
}
{
  const s = content('Cây BFS cho đường đi ít cạnh nhất', 'Vì BFS lan theo từng mức, đỉnh ở mức k được phát hiện qua đúng k cạnh và không thể đến được bằng ít cạnh hơn. Ví dụ cạnh có trọng số: A–B trọng số 10, A–C và C–B trọng số 1; BFS chọn A, B nhưng A, C, B mới là đường ngắn nhất.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Ít cạnh nhất', 'Đường đi từ s đến v trên cây BFS là một đường đi **ít cạnh nhất** từ s đến v, và dist[v] là số cạnh của nó.', C.accent1],
    ['Không duy nhất', 'Có thể có nhiều đường đi ít cạnh nhất và nhiều cây BFS, tùy thứ tự xét đỉnh kề. Nhưng **dist thì duy nhất**.', C.accent3],
    ['Không có trọng số', 'BFS đếm số cạnh, không cộng trọng số. Đồ thị có trọng số cần thuật toán **Dijkstra** ở tuần 5.', C.accent2]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.4 }, { pad: 0.3 }));
}

// ================= 3.6
sec('Ứng dụng');
divider('MỤC 3.6', 'Ứng dụng của BFS', 'Tìm đường đi · Thành phần liên thông · Cạnh cầu và đỉnh khớp');
{
  const s = content('Bài toán tìm đường đi', 'Mảng pre chỉ cho biết đỉnh đứng ngay trước, nên phải đi ngược từ t về s rồi đảo lại. Ví dụ: pre[7] = 5, pre[5] = 2, pre[2] = 0, pre[0] = -1 thì dừng. Đường đi: 0, 2, 5, 7.');
  text(s, [{ t: 'Có đường đi từ s đến t không? Nếu có, hãy chỉ ra một đường đi.', size: 22, color: C.text1, after: 14 },
    { t: 'Chạy BFS từ s. Nếu t được viếng thăm thì **có đường đi**.', bullet: true, after: 8 },
    { t: 'Trong lúc duyệt, lưu **pre[v] = u**.', bullet: true, after: 8 },
    { t: 'Sau khi duyệt, **truy ngược** từ t về s theo pre.', bullet: true }], { x: MX, y: TOP, w: 7.0, h: 2.5 });
  code(s, ['List<int> path = new List<int>();', 'for (int v = t; v != -1; v = pre[v])', '    path.Add(v);', 'path.Reverse();   // đang đi từ t về s'], { x: MX, y: 4.55, w: 7.0, h: 1.6 }, { size: 15 });
  drawB(s, 8.2, TOP + 0.2, 1.0, { kinds: { 0: 'o', 2: 'o', 5: 'o', 7: 'o' } }, (u, v) => (['0-2', '2-5', '5-7'].includes(u + '-' + v) ? { k: 'o' } : {}));
  text(s, [{ t: 's = 0, t = 7: 7 ← 5 ← 2 ← 0', size: 16, align: 'center', after: 4 }, { t: 'Đường đi: **0, 2, 5, 7** (3 cạnh)', size: 18, align: 'center', color: C.text1 }], { x: 8.0, y: 4.75, w: 4.6, h: 0.9 });
}
{
  const s = content('Bài toán thành phần liên thông', 'BFS được gọi 3 lần, từ các đỉnh 0, 4 và 7, nên đồ thị có 3 thành phần liên thông. Tổng thời gian vẫn là O(V + E) vì mỗi đỉnh chỉ vào queue một lần trong toàn bộ quá trình. Cách này chỉ đúng cho đồ thị vô hướng.');
  text(s, [{ t: 'Đồ thị có liên thông không? Nếu không, có bao nhiêu thành phần liên thông?', size: 22, color: C.text1, after: 14 },
    { t: 'Duyệt từ một đỉnh bất kỳ. Viếng thăm được **hết** các đỉnh thì đồ thị liên thông.', bullet: true, after: 8 },
    { t: 'Nếu chưa hết, duyệt tiếp từ một đỉnh **chưa viếng thăm**, cho đến khi mọi đỉnh đều được viếng thăm.', bullet: true, after: 8 },
    { t: '**Số lần gọi BFS** chính là số thành phần liên thông.', bullet: true }], { x: MX, y: TOP, w: RIGHT - MX, h: 2.5 });
  code(s, ['count = 0', 'Với mỗi đỉnh s từ 0 đến n – 1', '    Nếu s chưa được viếng thăm', '        count = count + 1', '        BFS(s)'], { x: MX, y: 4.45, w: 5.2, h: 1.9 }, { size: 15 });
  graph(s, PC, CC.edges.map(e => [e[0], e[1]]), { x: 6.9, y: 4.6, z: 0.88, kinds: { 4: 'g', 5: 'g', 6: 'g', 7: 'o' }, r: 0.23 });
  cap(s, 'BFS(0), BFS(4), BFS(7): 3 thành phần liên thông', 6.6, 6.05, 5.6);
}
{
  const s = content('Kiểm tra cạnh cầu, đỉnh khớp', 'Trước khi xóa (0, 4): 1 thành phần liên thông. Sau khi xóa: 2 thành phần, {0, 2, 3} và {1, 4, 5}. Số thành phần tăng nên (0, 4) là cạnh cầu. Với đỉnh khớp: xóa đỉnh cùng các cạnh liên thuộc với nó rồi đếm lại.');
  text(s, [{ t: 'Đếm số thành phần liên thông **trước khi xóa** cạnh hoặc đỉnh cần kiểm tra.', bullet: true, after: 8 },
    { t: 'Xóa cạnh hoặc đỉnh đó, rồi **đếm lại**.', bullet: true, after: 8 },
    { t: 'Nếu số thành phần liên thông **tăng lên** thì đó là cạnh cầu hoặc đỉnh khớp.', bullet: true }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.6 });
  graph(s, PD, D.edges.map(e => [e[0], e[1], e.join('-') === '0-4' ? { k: 'o' } : {}]), { x: 1.4, y: 3.85, z: 0.95 });
  cap(s, 'Trước khi xóa cạnh (0, 4): 1 thành phần', 1.0, 5.75, 4.6);
  graph(s, PD, D.edges.filter(e => e.join('-') !== '0-4').map(e => [e[0], e[1]]), { x: 7.9, y: 3.85, z: 0.95, kinds: { 1: 'g', 4: 'g', 5: 'g' } });
  cap(s, 'Sau khi xóa: 2 thành phần, nên (0, 4) là cạnh cầu', 7.3, 5.75, 5.0);
  text(s, [{ t: '→', size: 40, bold: true, color: C.accent2, align: 'center' }], { x: 5.9, y: 4.3, w: 1.2, h: 0.8 });
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('BFS từ đỉnh s viếng thăm được 12 đỉnh. Cây BFS có bao nhiêu cạnh?', { placeholder: 'title' });
  text(s, [{ t: answer ? '11 cạnh' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Mỗi đỉnh trừ s có đúng một đỉnh trước, tức là đúng một cạnh của cây nối nó với pre của nó. 12 – 1 = 11.' : 'Gợi ý: mỗi đỉnh được viếng thăm có mấy đỉnh trước?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.4, w: 9.5, h: 2.6 });
  s.addNotes(answer ? 'Tổng quát: cây có k đỉnh thì có k – 1 cạnh. Tính chất này sẽ gặp lại ở chương cây khung (tuần 7).' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành tuần này: Bài 3, tìm kiếm trên đồ thị bằng thuật toán BFS. Sinh viên có thể xem demo từng bước trong repo: thư mục 08-breadth-first-search.');
  text(s, ['**BFS** viếng thăm các đỉnh theo từng mức, dùng **hàng đợi**.', 'Đánh dấu đỉnh **ngay khi thêm vào queue**.', 'Giải tay bằng bảng: mỗi lần lặp lấy một đỉnh ở đầu queue.',
    '**Cây BFS** gồm các cạnh (pre[v], v); đường đi trên cây là đường đi ít cạnh nhất.', 'Ứng dụng: tìm đường đi, đếm thành phần liên thông, kiểm tra cạnh cầu và đỉnh khớp.', 'Độ phức tạp: O(V + E) với danh sách kề.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.7 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Lập bảng BFS từ **đỉnh 7** cho đồ thị 8 đỉnh trong bài tập trên lớp, rồi viết mảng pre và đường đi từ 7 đến 0.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 4: tìm kiếm trên đồ thị theo chiều sâu (DFS).', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-03.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
