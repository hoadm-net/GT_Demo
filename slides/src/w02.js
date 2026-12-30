// Tuần 2 – Chương 2. Biểu diễn đồ thị trên máy tính
const path = require('path');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 2 · Biểu diễn đồ thị trên máy tính';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 2: Biểu diễn đồ thị trên máy tính', footer: FOOT, eyebrow: 'CHƯƠNG 2 · BIỂU DIỄN ĐỒ THỊ TRÊN MÁY TÍNH', author: 'Đinh Minh Hòa' });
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

// ---- Ba đồ thị dùng suốt buổi học (trùng với bài giảng trên lớp)
const POS = { 0: [40, 170], 1: [210, 40], 2: [210, 300], 3: [430, 40], 4: [430, 300], 5: [600, 170] };
const E_UND = ['01', '02', '12', '13', '14', '24', '34', '35', '45'];
const E_DIR = ['01', '02', '13', '14', '21', '24', '34', '35', '41', '45'];
const WGT = { '01': 5, '02': 3, '12': 1, '13': 2, '14': 4, '24': 6, '34': 3, '35': 9, '45': 3 };
const TPOS = { '14': 0.3, '12': 0.5 };
const N = 6;
const draw = {
  1: (s, x, y, z, o = {}) => graph(s, POS, E_UND.map(e => [e[0], e[1]]), { x, y, z, ...o }),
  2: (s, x, y, z, o = {}) => graph(s, POS, E_DIR.map(e => [e[0], e[1]]), { x, y, z, directed: true, ...o }),
  3: (s, x, y, z, o = {}) => graph(s, POS, E_UND.map(e => [e[0], e[1], { w: WGT[e], t: TPOS[e] }]), { x, y, z, ...o }),
};
// Ma trận kề: a[u][v]
const M1 = Array.from({ length: N }, (_, u) => Array.from({ length: N }, (_, v) => (E_UND.includes('' + u + v) || E_UND.includes('' + v + u) ? 1 : 0)));
const M2 = Array.from({ length: N }, (_, u) => Array.from({ length: N }, (_, v) => (E_DIR.includes('' + u + v) ? 1 : 0)));
const M3 = Array.from({ length: N }, (_, u) => Array.from({ length: N }, (_, v) => WGT['' + u + v] ?? WGT['' + v + u] ?? 0));
// Danh sách kề
const ADJ1 = M1.map(r => r.flatMap((x, v) => (x ? [v] : [])));
const ADJ2 = M2.map(r => r.flatMap((x, v) => (x ? [v] : [])));
const ADJ3 = M3.map(r => r.flatMap((x, v) => (x ? [`(${v}, ${x})`] : [])));

const CW = 0.55, RH = 0.42;                       // ô của ma trận
// Vẽ ma trận; hot(u, v, giá trị) trả về màu nền cho ô cần nhấn; blank = để trống các ô (slide câu hỏi)
function matrix(s, M, x, y, { hot, blank = false } = {}) {
  const head = ['', ...M.map((_, v) => String(v))];
  const rows = M.map((r, u) => [String(u), ...r.map((val, v) => ({ t: blank ? ' ' : String(val), fill: hot && hot(u, v, val) || undefined, bold: !!(hot && hot(u, v, val)), color: hot && hot(u, v, val) ? C.text1 : undefined }))]);
  table(s, [head, ...rows], { x, y, w: CW * (N + 1), colW: Array(N + 1).fill(CW), rowH: RH }, { size: 16, headCol: true, align: 'center', margin: [0.04, 0.04, 0.04, 0.04] });
}
function adjTable(s, adj, x, y, w, { blank = false } = {}) {
  table(s, [['Đỉnh u', 'Danh sách kề của u'], ...adj.map((l, u) => [String(u), blank ? ' ' : (l.length ? l.join(', ') : '∅')])], { x, y, w, colW: [1.2, w - 1.2], rowH: RH }, { size: 16, headCol: true });
}
const BLUE = 'E7F1FB', ORANGE = 'FDEBDD';
const GY = 3.35, GZ = 1.0, MXX = 7.6;             // hàng dưới: đồ thị bên trái, dữ liệu bên phải

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 2', { placeholder: 'eyebrow' });
  s.addText('Biểu diễn đồ thị\ntrên máy tính', { placeholder: 'title' });
  s.addText('Chương 2: ma trận kề, danh sách kề và danh sách cạnh', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, POS, E_UND.map(e => [e[0], e[1]]), { x: 7.5, y: 2.2, z: 1.15, dark: true });
  s.addNotes('Buổi 2, 3 tiết. Nhắc lại nhanh tuần 1: đỉnh, cạnh, kề, bậc. Hôm nay trả lời câu hỏi: lưu một đồ thị vào máy tính như thế nào?');
}
{
  const s = content('Nội dung buổi học', 'Ba cách theo đúng đề cương. Với mỗi cách: định nghĩa, làm tay trên ví dụ, cài đặt bằng C#, rồi nhận xét ưu nhược điểm.');
  const items = [['2.1', 'Ma trận kề', 'Bảng n × n: ô [u, v] cho biết u có kề v không'], ['2.2', 'Danh sách kề', 'Mỗi đỉnh giữ danh sách các đỉnh kề với nó'], ['2.3', 'Danh sách cạnh', 'Liệt kê từng cạnh (u, v) của đồ thị']];
  const w = 3.8, gap = (RIGHT - MX - 3 * w) / 2;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 26, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 24, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 17, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.6 }, { pad: 0.3 }));
  text(s, [{ t: 'Sau buổi học, bạn chuyển được một hình vẽ đồ thị sang cả ba dạng, cài đặt được bằng C#, và biết khi nào nên chọn dạng nào.', size: 22, color: C.text1 }], { x: MX, y: 5.1, w: RIGHT - MX, h: 1.2 });
}
{
  const s = content('Ba đồ thị dùng suốt buổi học', 'Ba đồ thị này có cùng 6 đỉnh. G₂ là G₁ được định hướng và thêm cung (4, 1). G₃ là G₁ gắn thêm trọng số. Đây cũng là ba đồ thị trong bài tập trên lớp.');
  const z = 0.82, w = 3.85;
  [[1, 'G₁: vô hướng', '6 đỉnh, 9 cạnh'], [2, 'G₂: có hướng', '6 đỉnh, 10 cung'], [3, 'G₃: vô hướng, có trọng số', '6 đỉnh, 9 cạnh']].forEach(([k, name, d], i) => {
    const x = MX + i * 4.14;
    draw[k](s, x + 0.12, TOP + 0.4, z, { r: 0.21 });
    text(s, [{ t: name, size: 22, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: d, size: 17, align: 'center' }], { x, y: 4.75, w, h: 1.0 });
  });
  text(s, [{ t: 'Các đỉnh được đánh số từ 0 đến n – 1, để dùng luôn làm chỉ số mảng.', size: 17 }], { x: MX, y: 6.05, w: RIGHT - MX, h: 0.4 });
}

// ================= 2.1 Ma trận kề
sec('Ma trận kề');
divider('MỤC 2.1', 'Ma trận kề', 'Adjacency matrix · Một bảng n × n ghi lại mọi cặp đỉnh');
{
  const s = content('Ma trận kề của đồ thị không có trọng số', 'Đọc theo dòng: dòng u liệt kê các đỉnh kề với u. Cho lớp đọc dòng 1: kề với 0, 2, 3, 4. Các ô khác 0 được tô nền xanh.');
  text(s, [{ t: 'Đồ thị G có n đỉnh. **Ma trận kề** là ma trận vuông a[n × n] với:', after: 8 },
    { t: '**a[u, v] = 1** nếu đỉnh u kề đỉnh v;', bullet: true, after: 4 }, { t: '**a[u, v] = 0** nếu đỉnh u không kề đỉnh v.', bullet: true }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.4 });
  draw[1](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₁', MX + 0.6, 5.95, 4.45);
  matrix(s, M1, MXX, GY, { hot: (u, v, x) => x && BLUE });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: ma trận kề của G₂ (đáp án)' : 'Bài tập: ma trận kề của G₂',
    answer ? 'Ma trận không đối xứng: có cung (0, 1) nhưng không có cung (1, 0). Dòng 5 toàn 0 vì đỉnh 5 không có cung đi ra. Riêng cặp 1 và 4 có cả hai cung (1, 4) và (4, 1).' : 'Cho lớp làm 3 phút. Gợi ý: với cung (u, v), chỉ ghi 1 vào ô ở dòng u, cột v. Slide sau là đáp án.');
  text(s, [{ t: 'Với đồ thị có hướng: **a[u, v] = 1** khi có cung đi **từ u đến v**.', after: 8 }, { t: answer ? 'Ma trận kề của đồ thị có hướng nói chung **không đối xứng**.' : 'Hãy điền ma trận kề của đồ thị G₂.' }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.2 });
  draw[2](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₂', MX + 0.6, 5.95, 4.45);
  matrix(s, M2, MXX, GY, answer ? { hot: (u, v, x) => x && BLUE } : { blank: true });
}
{
  const s = content('Ma trận kề của đồ thị có trọng số', 'Quy ước của lớp: ô không có cạnh ghi 0. Khi học đường đi ngắn nhất (tuần 5) ta dùng thêm ma trận trọng số, trong đó ô không có cạnh ghi ∞, để phân biệt với cạnh có trọng số 0.');
  text(s, [{ t: 'Thay số 1 bằng trọng số của cạnh:', after: 8 },
    { t: '**a[u, v] = w** nếu có cạnh (u, v) với trọng số w;', bullet: true, after: 4 }, { t: '**a[u, v] = 0** nếu không có cạnh (u, v).', bullet: true }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.4 });
  draw[3](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₃', MX + 0.6, 5.95, 4.45);
  matrix(s, M3, MXX, GY, { hot: (u, v, x) => x && BLUE });
}
{
  const s = content('Các tính chất của ma trận kề', 'Dòng 1 của ma trận G₁ được tô cam: có 4 phần tử khác 0, nên deg(1) = 4. Hỏi lớp: bậc vào của đỉnh 4 trong G₂ bằng bao nhiêu? Đếm trên cột 4 của ma trận G₂: 3.');
  text(s, [{ t: '**Đơn đồ thị**: đường chéo chính toàn số 0.', bullet: true, after: 12 },
    { t: '**Đồ thị vô hướng**: ma trận đối xứng qua đường chéo chính, a[u, v] = a[v, u].', bullet: true, after: 12 },
    { t: '**Bậc của đỉnh u** (vô hướng): số phần tử khác 0 trên dòng u.', bullet: true, after: 12 },
    { t: '**Đồ thị có hướng**: bán bậc ra của u là số phần tử khác 0 trên dòng u, bán bậc vào là số phần tử khác 0 trên cột u.', bullet: true }], { x: MX, y: TOP, w: 6.5, h: 4.4 });
  matrix(s, M1, MXX, TOP + 0.1, { hot: (u, v, x) => (u === 1 ? ORANGE : u === v ? BLUE : null) });
  text(s, [{ t: 'Ma trận kề của G₁. Nền cam: dòng 1, có 4 phần tử khác 0 nên deg(1) = 4. Nền xanh: đường chéo chính.', size: 14 }], { x: MXX, y: 5.05, w: RIGHT - MXX, h: 0.9 });
}
{
  const s = content('Cài đặt ma trận kề bằng C#', 'File dữ liệu: dòng đầu là số đỉnh n, n dòng tiếp theo là ma trận. Đây là định dạng dùng trong các buổi thực hành.');
  code(s, ['// Cấu trúc dữ liệu: mảng hai chiều', 'int[,] adjMatrix;', '', 'string[] lines = File.ReadAllLines("Input.txt");', 'int n = int.Parse(lines[0]);', 'adjMatrix = new int[n, n];', '',
    'for (int u = 0; u < n; u++)', '{', '    string[] row = lines[u + 1].Split(\' \');', '    for (int v = 0; v < n; v++)', '        adjMatrix[u, v] = int.Parse(row[v]);', '}'], { x: MX, y: TOP, w: 7.6, h: 4.3 }, { size: 16 });
  text(s, [{ t: 'Input.txt', size: 14, bold: true, color: C.accent1 }], { x: 8.6, y: TOP, w: 3, h: 0.3 });
  code(s, ['6', ...M1.map(r => r.join(' '))], { x: 8.6, y: TOP + 0.4, w: RIGHT - 8.6, h: 2.5 }, { size: 16 });
  text(s, [{ t: 'Kiểm tra u có kề v không:', after: 4 }, { t: 'adjMatrix[u, v] != 0', bold: true, color: C.text1 }], { x: 8.6, y: 4.85, w: RIGHT - 8.6, h: 1.2 });
}
function prosCons(title, pros, cons, notes) {
  const s = content(title, notes);
  const w = (RIGHT - MX - 0.4) / 2;
  const col = (x, tag, color, items) => card(s, [{ t: tag, size: 22, bold: true, color, head: true, after: 14 }, ...items.map(t => ({ t, bullet: true, after: 12, color: C.text2 }))], { x, y: TOP, w, h: 4.5 }, { pad: 0.32 });
  col(MX, 'Ưu điểm', C.accent3, pros); col(MX + w + 0.4, 'Nhược điểm', C.accent2, cons);
}
prosCons('Nhận xét về ma trận kề',
  ['Đơn giản, dễ cài đặt.', 'Kiểm tra hai đỉnh bất kỳ có kề nhau không chỉ tốn **O(1)**.'],
  ['Luôn chiếm **O(n²)** ô nhớ, rất lãng phí khi đồ thị thưa (nhiều đỉnh nhưng ít cạnh).', 'Muốn liệt kê các đỉnh kề của u phải duyệt cả dòng u: O(n).', 'Chỉ phù hợp với đồ thị nhỏ, thường n ≤ 1000.'],
  'Đồ thị thưa: số cạnh nhỏ hơn nhiều so với n². Phần lớn đồ thị trong thực tế là đồ thị thưa.');

// ================= 2.2 Danh sách kề
sec('Danh sách kề');
divider('MỤC 2.2', 'Danh sách kề', 'Adjacency list · Mỗi đỉnh giữ danh sách các đỉnh kề với nó');
{
  const s = content('Danh sách kề', 'Mỗi cạnh vô hướng {u, v} xuất hiện hai lần: v trong danh sách của u, và u trong danh sách của v. Tổng độ dài các danh sách là 18 = 2 × 9, đúng với định lý bắt tay.');
  text(s, [{ t: 'Đồ thị G có n đỉnh. **Danh sách kề** gồm n phần tử, mỗi phần tử ứng với một đỉnh u và là danh sách các đỉnh kề với u.', after: 8 },
    { t: 'Ta ghi các đỉnh kề theo thứ tự tăng dần để dễ đối chiếu.' }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.4 });
  draw[1](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₁', MX + 0.6, 5.95, 4.45);
  adjTable(s, ADJ1, MXX, GY, RIGHT - MXX);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập: danh sách kề của G₂ (đáp án)' : 'Bài tập: danh sách kề của G₂',
    answer ? 'Đỉnh 5 không có cung đi ra nên danh sách kề rỗng, ký hiệu ∅. Tổng độ dài các danh sách là 10, bằng số cung.' : 'Cho lớp làm 3 phút. Slide sau là đáp án.');
  text(s, [{ t: 'Với đồ thị có hướng: danh sách kề của u chứa các đỉnh v sao cho có cung đi **từ u đến v**.', after: 8 }, { t: answer ? 'Mỗi cung chỉ xuất hiện **một lần**, trong danh sách của đỉnh đầu.' : 'Hãy viết danh sách kề của đồ thị G₂.' }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.2 });
  draw[2](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₂', MX + 0.6, 5.95, 4.45);
  adjTable(s, ADJ2, MXX, GY, RIGHT - MXX, { blank: !answer });
}
{
  const s = content('Danh sách kề của đồ thị có trọng số', 'Trong file dữ liệu của lớp, dòng của đỉnh u ghi liền các cặp số v w. Ví dụ dòng của đỉnh 0 là: 1 5 2 3. Khi đọc phải lấy từng cặp hai số liền nhau.');
  text(s, [{ t: 'Mỗi phần tử trong danh sách của u là một **cặp (v, w)**: đỉnh kề v và trọng số w của cạnh (u, v).', after: 8 },
    { t: 'Ví dụ: đỉnh 0 kề với đỉnh 1 qua cạnh có trọng số 5, và kề với đỉnh 2 qua cạnh có trọng số 3.' }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.4 });
  draw[3](s, MX + 0.6, GY, GZ); cap(s, 'Đồ thị G₃', MX + 0.6, 5.95, 4.45);
  adjTable(s, ADJ3, MXX, GY, RIGHT - MXX);
}
{
  const s = content('Cài đặt danh sách kề bằng C#', 'Lỗi hay gặp nhất: quên khởi tạo từng danh sách con, chương trình báo NullReferenceException khi gọi Add.');
  code(s, ['// Cấu trúc dữ liệu: mảng các danh sách', 'List<int>[] adjList = new List<int>[n];', 'for (int u = 0; u < n; u++)', '    adjList[u] = new List<int>();   // bắt buộc', '',
    '// Thêm cạnh vô hướng {u, v}', 'adjList[u].Add(v);', 'adjList[v].Add(u);', '', '// Duyệt các đỉnh kề của u', 'foreach (int v in adjList[u])', '    Console.Write(v + " ");'], { x: MX, y: TOP, w: 7.3, h: 4.1 }, { size: 15 });
  text(s, [{ t: 'Các lựa chọn khác', size: 22, bold: true, color: C.text1, head: true, after: 10 },
    { t: 'List<List<int>> adjList', bullet: true }, { t: 'Dictionary<int, List<int>> adjList, khi tên đỉnh không phải là 0 đến n – 1', bullet: true },
    { t: 'Có trọng số: mỗi phần tử là một cặp (v, w), ví dụ List<Tuple<int, int>>[]', bullet: true, after: 14 },
    { t: '**Bậc của đỉnh u** chính là adjList[u].Count.', color: C.text1 }], { x: 8.3, y: TOP, w: RIGHT - 8.3, h: 4.6 });
}
prosCons('Nhận xét về danh sách kề',
  ['Tiết kiệm bộ nhớ: chỉ cần **O(n + m)**.', 'Duyệt các đỉnh kề của u rất nhanh: chỉ tốn O(deg(u)).', 'Tính bậc của một đỉnh ngay lập tức: bằng độ dài danh sách kề của nó.'],
  ['Cài đặt phức tạp hơn ma trận kề và danh sách cạnh.', 'Kiểm tra u có kề v không phải duyệt danh sách của u: O(deg(u)).', 'Kém hiệu quả hơn ma trận kề khi đồ thị dày đặc và có trọng số.'],
  'Danh sách kề là cách biểu diễn dùng nhiều nhất trong môn học: BFS, DFS, Dijkstra đều duyệt các đỉnh kề của một đỉnh.');

// ================= 2.3 Danh sách cạnh
sec('Danh sách cạnh');
divider('MỤC 2.3', 'Danh sách cạnh', 'Edge list · Liệt kê từng cạnh của đồ thị');
{
  const s = content('Danh sách cạnh', 'Trong file dữ liệu: dòng đầu là số cạnh m, mỗi dòng sau là một cạnh. Với đồ thị có hướng, cặp (u, v) có thứ tự: u là đỉnh đầu, v là đỉnh cuối. Hỏi lớp: danh sách cạnh của G₂ có mấy phần tử? 10.');
  text(s, [{ t: 'Đồ thị G có m cạnh. **Danh sách cạnh** gồm m phần tử, mỗi phần tử là một cặp **(u, v)** ứng với một cạnh.', after: 8 },
    { t: 'Với đồ thị có trọng số, mỗi phần tử là một bộ ba **(u, v, w)**: cạnh (u, v) có trọng số w.' }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.4 });
  draw[3](s, MX, GY, 0.95); cap(s, 'Đồ thị G₃ (bỏ trọng số thì được G₁)', MX, 5.85, 4.3);
  const half = E_UND.slice(0, 5), rest = E_UND.slice(5);
  const col = (x, title, f) => {
    text(s, [{ t: title, size: 14, bold: true, color: C.accent1 }], { x, y: GY - 0.05, w: 3.4, h: 0.3 });
    code(s, ['9', ...E_UND.map(f)], { x, y: GY + 0.3, w: 3.2, h: 2.95 }, { size: 14 });
  };
  col(5.6, 'G₁: mỗi dòng là u v', e => `${e[0]} ${e[1]}`);
  col(9.2, 'G₃: mỗi dòng là u v w', e => `${e[0]} ${e[1]} ${WGT[e]}`);
}
{
  const s = content('Cài đặt danh sách cạnh bằng C#', 'Có thể dùng mảng, List hoặc LinkedList để chứa các cạnh. Lớp Edge tự định nghĩa giúp chương trình dễ đọc hơn Tuple: e.From, e.To thay cho e.Item1, e.Item2.');
  code(s, ['// Không có trọng số: mỗi cạnh là một cặp (u, v)', 'var edges = new List<Tuple<int, int>>();', 'edges.Add(Tuple.Create(0, 1));', '',
    '// Có trọng số: mỗi cạnh là một bộ ba (u, v, w)', 'var wEdges = new List<Tuple<int, int, int>>();', 'wEdges.Add(Tuple.Create(0, 1, 5));', '',
    '// Duyệt mọi cạnh', 'foreach (var e in wEdges)', '    Console.WriteLine($"{e.Item1} {e.Item2} {e.Item3}");'], { x: MX, y: TOP, w: 7.9, h: 3.8 }, { size: 14 });
  text(s, [{ t: 'Hoặc tự định nghĩa lớp cạnh', size: 14, bold: true, color: C.accent1 }], { x: 8.8, y: TOP, w: RIGHT - 8.8, h: 0.3 });
  code(s, ['class Edge', '{', '    public int From;', '    public int To;', '    public int Weight;', '}', '', 'List<Edge> edges;'], { x: 8.8, y: TOP + 0.4, w: RIGHT - 8.8, h: 2.8 }, { size: 14 });
  text(s, [{ t: 'Danh sách cạnh hợp với các thuật toán xét lần lượt từng cạnh, như Kruskal ở tuần 8.' }], { x: MX, y: 5.85, w: RIGHT - MX, h: 0.6 });
}
prosCons('Nhận xét về danh sách cạnh',
  ['Tiết kiệm bộ nhớ: chỉ cần **O(m)**, rất hợp với đồ thị thưa.', 'Hiệu quả khi cần duyệt hoặc sắp xếp **tất cả các cạnh**, ví dụ trong thuật toán Kruskal.', 'Dễ đọc từ file và dễ cài đặt.'],
  ['Kiểm tra u có kề v không phải duyệt cả danh sách: O(m).', 'Tìm các đỉnh kề của một đỉnh cũng phải duyệt cả danh sách: O(m).'],
  'Trong thực hành, dữ liệu thường được cho dưới dạng danh sách cạnh, rồi chương trình chuyển sang danh sách kề để chạy thuật toán.');

// ================= So sánh và tổng kết
sec('So sánh và tổng kết');
{
  const s = content('So sánh ba cách biểu diễn', 'n là số đỉnh, m là số cạnh, deg(u) là bậc của đỉnh u. Không có cách nào tốt nhất cho mọi việc: chọn theo thao tác mà thuật toán dùng nhiều nhất.');
  table(s, [['', 'Ma trận kề', 'Danh sách kề', 'Danh sách cạnh'], ['**Bộ nhớ**', 'O(n²)', 'O(n + m)', 'O(m)'], ['**Kiểm tra u có kề v không**', { t: 'O(1)', fill: 'E3F4E7', bold: true, color: C.text1 }, 'O(deg(u))', 'O(m)'],
    ['**Duyệt các đỉnh kề của u**', 'O(n)', { t: 'O(deg(u))', fill: 'E3F4E7', bold: true, color: C.text1 }, 'O(m)'], ['**Duyệt tất cả các cạnh**', 'O(n²)', 'O(n + m)', { t: 'O(m)', fill: 'E3F4E7', bold: true, color: C.text1 }],
    ['**Nên dùng khi**', 'Đồ thị nhỏ hoặc dày, hay hỏi "u có kề v không"', 'Đồ thị thưa, cần duyệt đỉnh kề: BFS, DFS, Dijkstra', 'Cần xét hoặc sắp xếp mọi cạnh: Kruskal']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.4, 2.91, 2.91, 2.91], rowH: 0.62 }, { size: 17, headCol: true });
  text(s, [{ t: 'Ô nền xanh lá, chữ đậm: cách nhanh nhất cho thao tác ở dòng đó.', size: 14 }], { x: MX, y: 6.25, w: RIGHT - MX, h: 0.35 });
}
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Mạng xã hội có 1 triệu người, mỗi người có khoảng 200 bạn. Nên lưu bằng cách nào?', { placeholder: 'title' });
  const col = (x, big, name, d) => text(s, [{ t: answer ? big : '?', size: 54, bold: true, color: 'FFFFFF', head: true, after: 6 }, { t: name, size: 22, bold: true, color: 'FFFFFF', after: 4 }, { t: d, size: 18, color: 'E4EEF8' }], { x, y: 3.35, w: 5.4, h: 2.6 });
  col(0.8, '10¹² ô', 'Ma trận kề', 'n² = 1 000 000 × 1 000 000 ô, hầu hết là số 0.');
  col(7.0, '2 × 10⁸ phần tử', 'Danh sách kề', 'Mỗi người giữ khoảng 200 phần tử. Ít hơn ma trận kề 5000 lần.');
  s.addNotes(answer ? 'Số cạnh m = 1 000 000 × 200 / 2 = 100 triệu. Danh sách kề có 2m = 200 triệu phần tử. Tỉ lệ 10¹² / (2 × 10⁸) = 5000. Đây là đồ thị thưa điển hình, nên chọn danh sách kề.' : 'Cho lớp ước lượng số ô nhớ của từng cách trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành tuần này: Bài 2, vận dụng các thao tác cơ bản trên đồ thị.');
  text(s, ['**Ma trận kề**: bảng n × n, kiểm tra kề trong O(1), tốn O(n²) bộ nhớ.', '**Danh sách kề**: mỗi đỉnh một danh sách đỉnh kề, tốn O(n + m) bộ nhớ, duyệt đỉnh kề nhanh.',
    '**Danh sách cạnh**: liệt kê m cạnh, hợp khi cần xét mọi cạnh.', 'Đồ thị có trọng số: ma trận ghi w, danh sách kề ghi (v, w), danh sách cạnh ghi (u, v, w).', 'Chọn cách biểu diễn theo thao tác mà thuật toán dùng nhiều nhất.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.6 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Định nghĩa lớp **Graph** gồm số đỉnh, số cạnh, ma trận kề, danh sách kề, danh sách cạnh; có phương thức đọc và in đồ thị theo cả ba dạng.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.55 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 3: tìm kiếm trên đồ thị theo chiều rộng (BFS).', size: 18 }], { x: 8.0, y: 4.65, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-02.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
