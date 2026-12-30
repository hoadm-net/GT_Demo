// Tuần 1 – Chương 1. Khái niệm về đồ thị
const path = require('path');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 1 · Khái niệm về đồ thị';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 1: Khái niệm về đồ thị', footer: FOOT, eyebrow: 'CHƯƠNG 1 · KHÁI NIỆM VỀ ĐỒ THỊ', author: 'Đinh Minh Hòa' });
const { text, card, graph, ring, table } = makeTools(pres, C);
const RIGHT = W - MX;
let section;
const sec = title => { section = title; pres.addSection({ title }); };
function content(title, notes) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: section });
  s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function divider(eyebrow, title, sub) {
  const s = pres.addSlide({ masterName: 'DIVIDER', sectionTitle: section });
  s.addText(eyebrow, { placeholder: 'eyebrow' }); s.addText(title, { placeholder: 'title' }); s.addText(sub, { placeholder: 'subtitle' });
  return s;
}
const cap = (s, t, x, y, w) => text(s, [{ t, size: 14, align: 'center' }], { x, y, w, h: 0.3 });

// ================= Mở đầu
sec('Định nghĩa và phân loại');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 1', { placeholder: 'eyebrow' });
  s.addText('Khái niệm\nvề đồ thị', { placeholder: 'title' });
  s.addText('Chương 1: định nghĩa, phân loại, thuật ngữ, bậc của đỉnh và một số dạng đồ thị', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, { A: [120, 120], B: [470, 70], C: [300, 300], D: [560, 330], E: [110, 440], F: [400, 520] },
    [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'D'], ['C', 'E'], ['E', 'F'], ['D', 'F'], ['B', 'D']], { x: 7.6, y: 1.35, z: 1.12, dark: true });
  s.addNotes('Buổi 1, 3 tiết. Giới thiệu môn học, cách đánh giá, rồi vào chương 1.');
}
{
  const s = content('Nội dung buổi học', 'Năm mục theo đúng đề cương. Nói trước: tuần 2 sẽ đưa các khái niệm này vào máy tính.');
  const items = [['1.1', 'Định nghĩa đồ thị', 'G = (V, E): đỉnh và cạnh'], ['1.2', 'Phân loại đồ thị', 'Có hướng, đơn hay đa, có trọng số'], ['1.3', 'Các thuật ngữ', 'Kề, đường đi, chu trình, liên thông'],
    ['1.4', 'Bậc của đỉnh', 'Định lý bắt tay'], ['1.5', 'Một số dạng đồ thị', 'Đầy đủ, vòng, bánh xe, hai phía, bù, phẳng']];
  const w = 2.27, gap = (RIGHT - MX - 5 * w) / 4;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 26, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 20, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 14, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 3.0 }));
  text(s, [{ t: 'Sau buổi học, bạn đọc được một hình vẽ đồ thị bằng đúng thuật ngữ và tính được bậc của mọi đỉnh.', size: 20, color: C.text1 }], { x: MX, y: 5.45, w: RIGHT - MX, h: 0.9 });
}
{
  const s = content('Đồ thị ở quanh ta', 'Hỏi lớp thêm một ví dụ: các chuyến bay, mạng máy tính, sơ đồ tuyến xe buýt. Với mỗi ví dụ, hỏi: đỉnh là gì, cạnh là gì?');
  text(s, [{ t: 'Ở đâu có các đối tượng và quan hệ giữa chúng, ở đó có đồ thị.', size: 24, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 0.5 });
  table(s, [['Bài toán', 'Đỉnh', 'Cạnh'], ['Quan hệ bạn bè trên mạng xã hội', 'Người dùng', 'Hai người là bạn'], ['Liên kết giữa các trang web', 'Trang web', 'Trang u có liên kết đến trang v'],
    ['Điều kiện học trước', 'Học phần', 'u phải học trước v'], ['Đường bộ giữa các thành phố', 'Thành phố', 'Đường nối trực tiếp, kèm số km']],
    { x: MX, y: 2.65, w: RIGHT - MX, colW: [4.6, 2.7, 4.83], rowH: 0.62 }, { size: 18 });
}
const N4 = { A: [80, 80], B: [480, 80], C: [280, 230], D: [280, 400] }, E4 = [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'D']];
{
  const s = content('Đồ thị gồm đỉnh và cạnh', 'Cho sinh viên tự viết V và E từ hình trước khi xem đáp án trong khung.');
  text(s, [{ t: 'G = (V, E)', size: 26, bold: true, color: C.text1, head: true, after: 14 },
    { t: '**V** là tập **đỉnh**: hữu hạn, khác rỗng, biểu diễn các đối tượng.', bullet: true }, { t: '**E** là tập **cạnh**: mỗi cạnh nối hai đỉnh, biểu diễn một quan hệ.', bullet: true },
    { t: 'Số đỉnh n = |V|, số cạnh m = |E|.', bullet: true }], { x: MX, y: TOP, w: 6.4, h: 2.7 });
  card(s, ['V = {A, B, C, D}', 'E = {{A, B}, {A, C}, {B, C}, {C, D}}', { t: 'n = 4, m = 4', size: 14, color: C.text2 }], { x: MX, y: 4.7, w: 6.4, h: 1.75 });
  graph(s, N4, E4, { x: 7.7, y: TOP + 0.1, z: 1.3 });
}
{
  const s = content('Hai hình vẽ, một đồ thị', 'Hai hình có cùng V và E nên là cùng một đồ thị. Vị trí của đỉnh, cạnh vẽ thẳng hay cong đều không quan trọng. Ý này dùng lại khi nói về đồ thị phẳng cuối buổi.');
  graph(s, N4, E4, { x: 1.5, y: TOP, z: 1.05 }); cap(s, 'Cách vẽ 1', 1.5, 5.15, 4.1);
  graph(s, { C: [280, 90], D: [500, 90], A: [100, 360], B: [460, 360] }, E4, { x: 7.4, y: TOP, z: 1.05 }); cap(s, 'Cách vẽ 2', 7.4, 5.15, 4.2);
  text(s, [{ t: 'Đồ thị chỉ quan tâm **đỉnh nào nối với đỉnh nào**, không quan tâm cách vẽ.', size: 24, color: C.text1, align: 'center' }], { x: MX, y: 5.75, w: RIGHT - MX, h: 0.6 });
}
{
  const s = content('Cạnh có hướng hay không?', 'Ví dụ: kết bạn trên Facebook là vô hướng, theo dõi trên Instagram là có hướng. Đường hai chiều và đường một chiều.');
  const N = { A: [80, 80], B: [440, 80], C: [260, 230], D: [260, 400] };
  graph(s, N, E4, { x: 1.6, y: TOP, z: 1.0 });
  graph(s, N, [['A', 'B'], ['B', 'A'], ['A', 'C'], ['C', 'B'], ['C', 'D']], { x: 8.0, y: TOP, z: 1.0, directed: true });
  text(s, [{ t: 'Đồ thị vô hướng', size: 22, bold: true, color: C.text1, head: true, align: 'center' }, { t: 'Cạnh không có thứ tự: {u, v} = {v, u}', align: 'center' }], { x: 0.9, y: 5.25, w: 5.0, h: 1.1 });
  text(s, [{ t: 'Đồ thị có hướng', size: 22, bold: true, color: C.text1, head: true, align: 'center' }, { t: 'Cung đi từ u đến v: (u, v) ≠ (v, u)', align: 'center' }], { x: 7.3, y: 5.25, w: 5.0, h: 1.1 });
}
{
  const s = content('Có cạnh song song hoặc khuyên không?', 'Với đồ thị có hướng: hai cung (A, B) và (B, A) ngược chiều nên không phải là cung song song. Môn học chủ yếu làm việc với đơn đồ thị.');
  const T = { A: [70, 280], B: [370, 280], C: [220, 130] };
  const par = [['A', 'B', { bend: 34, k: 'o' }], ['A', 'B', { bend: -34, k: 'o' }]];
  const cols = [[[['A', 'B'], ['A', 'C'], ['B', 'C']], 'Đơn đồ thị', 'Không có cạnh song song', 'Không có khuyên'],
    [[...par, ['A', 'C'], ['B', 'C']], 'Đa đồ thị', 'Cho phép cạnh song song', 'Không có khuyên'],
    [[...par, ['A', 'C'], ['B', 'C'], ['C', 'C', { loop: true, k: 'o' }]], 'Giả đồ thị', 'Cho phép cạnh song song', 'Cho phép khuyên']];
  cols.forEach(([E, name, a, b], i) => {
    const x = MX + i * 4.14;
    graph(s, T, E, { x: x + 0.42, y: TOP - 0.1, z: 1.05 });
    text(s, [{ t: name, size: 22, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: a, size: 16, align: 'center', after: 0 }, { t: b, size: 16, align: 'center' }], { x, y: 4.35, w: 3.85, h: 1.3 });
  });
  text(s, [{ t: 'Màu cam: {o:cạnh song song} (cùng nối một cặp đỉnh) và {o:khuyên} (nối một đỉnh với chính nó).', size: 16 }], { x: MX, y: 6.0, w: RIGHT - MX, h: 0.4 });
}
{
  const s = content('Cạnh có trọng số không?', 'Trọng số là nền tảng của chương 5 (đường đi ngắn nhất) và chương 6 (cây khung nhỏ nhất).');
  graph(s, { A: [80, 90], B: [520, 90], C: [300, 250], D: [80, 410], E: [520, 410] },
    [['A', 'B', { w: 4 }], ['A', 'C', { w: 2 }], ['B', 'C', { w: 5 }], ['C', 'D', { w: 3 }], ['C', 'E', { w: 7 }], ['D', 'E', { w: 6 }]], { x: MX, y: TOP, z: 1.2 });
  text(s, [{ t: 'Mỗi cạnh e mang một số **w(e)**: độ dài, chi phí hoặc thời gian.', size: 24, color: C.text1, after: 14 },
    { t: 'Trọng số có thể âm, ví dụ khi cạnh là một khoản lãi hay lỗ.', bullet: true }, { t: 'Đồ thị không ghi trọng số gọi là đồ thị không có trọng số.', bullet: true }], { x: 6.5, y: TOP, w: RIGHT - 6.5, h: 2.7 });
  card(s, [{ t: '**Ba câu hỏi độc lập với nhau**' }, { t: 'Bản đồ đường một chiều có ghi số km là đồ thị có hướng và có trọng số.', size: 16, color: C.text2 }], { x: 6.5, y: 4.85, w: RIGHT - 6.5, h: 1.5 });
}
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Đơn đồ thị n đỉnh có tối đa bao nhiêu cạnh?', { placeholder: 'title' });
  const col = (x, f, d) => text(s, [{ t: answer ? f : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 6 }, { t: d, size: 22, color: 'FFFFFF' }], { x, y: 3.0, w: 5.4, h: 2.4 });
  col(0.8, 'n(n – 1)/2', 'Vô hướng: mỗi cặp đỉnh có tối đa 1 cạnh.');
  col(7.0, 'n(n – 1)', 'Có hướng: mỗi cặp đỉnh có tối đa 2 cung ngược chiều.');
  if (answer) text(s, [{ t: 'Với n = 5: tối đa 10 cạnh, hoặc 20 cung.', size: 18, color: 'E4EEF8' }], { x: 0.8, y: 5.75, w: 11, h: 0.4 });
  s.addNotes(answer ? 'Hỏi thêm: 6 đỉnh có thể có đúng 16 cạnh không? Không, tối đa 15.' : 'Để lớp đoán trước, slide sau là đáp án.');
}

// ================= Thuật ngữ
sec('Các thuật ngữ');
divider('MỤC 1.3', 'Các thuật ngữ trên đồ thị', 'Kề và liên thuộc · Đường đi và chu trình · Tính liên thông · Đồ thị con').addNotes('Các thuật ngữ này dùng xuyên suốt môn học.');
const G1 = { 1: [80, 90], 2: [80, 350], 3: [260, 220], 4: [480, 220], 5: [660, 90], 6: [660, 350], 7: [840, 90], 8: [840, 350] };
const E1 = (hot = []) => [['1', '2'], ['1', '3'], ['2', '3'], ['3', '4'], ['4', '5'], ['4', '6'], ['5', '6'], ['7', '8']].map(([u, v]) => hot.includes(u + v) ? [u, v, { k: 'o' }] : [u, v]);
const GX = MX, GZ = 1.12, TX = 8.2, TW = RIGHT - 8.2;    // đồ thị G1 bên trái, chữ bên phải
const g1 = (s, hot, kinds, caption) => { graph(s, G1, E1(hot), { x: GX, y: TOP + 0.1, z: GZ, kinds }); cap(s, caption, GX, 5.45, 7.2); };
{
  const s = content('Kề và liên thuộc', 'Kề là quan hệ giữa đỉnh với đỉnh. Liên thuộc là quan hệ giữa cạnh với đỉnh. Hỏi: các cạnh liên thuộc với đỉnh 4? Với đồ thị có hướng, cung (u, v): u là đỉnh đầu, v là đỉnh cuối, và v kề với u.');
  g1(s, [], { 3: 'o' }, 'Đồ thị G₁. Đỉnh 3 được tô màu cam.');
  text(s, [{ t: 'Xét cạnh e = {u, v}:', after: 10 }, { t: 'u và v **kề nhau**.', bullet: true }, { t: 'e **liên thuộc** với u và v.', bullet: true }, { t: 'u, v là hai **đầu mút** của e.', bullet: true }], { x: TX, y: TOP, w: TW, h: 2.3 });
  card(s, ['Trong G₁, các đỉnh kề với 3 là 1, 2 và 4.'], { x: TX, y: 4.3, w: TW, h: 1.25 });
}
{
  const s = content('Đường đi', 'Với đồ thị có hướng phải đi đúng chiều của cung. Hỏi: dãy 3, 1, 2, 3, 4 có phải đường đi đơn không? Không, vì lặp đỉnh 3. Lưu ý các sách dùng từ không thống nhất.');
  g1(s, ['12', '23', '34', '46'], { 1: 'o', 2: 'o', 3: 'o', 4: 'o', 6: 'o' }, 'Màu cam: đường đi đơn 1, 2, 3, 4, 6, có độ dài 4.');
  text(s, [{ t: '**Đường đi**: dãy đỉnh mà hai đỉnh liên tiếp có cạnh nối. Ví dụ 1, 2, 3, 1, 3, 4.', bullet: true, after: 12 }, { t: '**Đường đi đơn**: đường đi không lặp đỉnh.', bullet: true, after: 12 },
    { t: '**Độ dài**: số cạnh đã đi qua, không phải số đỉnh.', bullet: true }], { x: TX, y: TOP, w: TW, h: 3.6 });
}
{
  const s = content('Chu trình', 'Hỏi lớp tìm thêm một chu trình đơn khác trong G₁: 1, 2, 3, 1. G₁ chỉ có hai chu trình đơn.');
  g1(s, ['45', '46', '56'], { 4: 'o', 5: 'o', 6: 'o' }, 'Màu cam: chu trình đơn 4, 5, 6, 4, có độ dài 3.');
  text(s, [{ t: '**Chu trình**: đường đi có đỉnh đầu trùng đỉnh cuối và không lặp cạnh.', bullet: true, after: 12 }, { t: '**Chu trình đơn**: không lặp đỉnh, trừ đỉnh đầu và đỉnh cuối.', bullet: true }], { x: TX, y: TOP, w: TW, h: 2.4 });
  card(s, ['Dãy 7, 8, 7 không phải là chu trình.', { t: 'Nó đi qua cạnh {7, 8} hai lần.', size: 16, color: C.text2 }], { x: TX, y: 4.3, w: TW, h: 1.6 });
}
{
  const s = content('Tính liên thông', 'Hỏi: xóa đỉnh 4 thì còn mấy thành phần? Đáp án: 3, gồm {1, 2, 3}, {5, 6}, {7, 8}.');
  g1(s, ['34', '78'], { 7: 'g', 8: 'g', 3: 'o', 4: 'o' }, 'Màu cam: đỉnh khớp 3, 4 và cầu {3, 4}, {7, 8}. Màu xanh lá: thành phần {7, 8}.');
  text(s, [{ t: '**Liên thông**: giữa mọi cặp đỉnh đều có đường đi.', bullet: true }, { t: '**Thành phần liên thông**: nhóm đỉnh đến được nhau, không mở rộng thêm được.', bullet: true },
    { t: '**Đỉnh khớp**: xóa đỉnh thì số thành phần tăng.', bullet: true }, { t: '**Cầu**: xóa cạnh thì số thành phần tăng.', bullet: true }], { x: TX, y: TOP, w: TW, h: 3.4 });
  card(s, ['G₁ không liên thông: có 2 thành phần.'], { x: TX, y: 5.4, w: TW, h: 1.2 });
}
{
  const s = content('Liên thông trên đồ thị có hướng', 'Hỏi: cần thêm ít nhất mấy cung để G₂ liên thông mạnh? Một cung, chẳng hạn (E, A).');
  graph(s, { A: [80, 90], B: [80, 350], C: [280, 220], D: [540, 220], E: [800, 220] }, [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D'], ['D', 'E'], ['E', 'D']],
    { x: MX, y: TOP + 0.1, z: 1.12, directed: true, kinds: { D: 'g', E: 'g' } });
  cap(s, 'Đồ thị G₂. Hai màu ứng với hai thành phần liên thông mạnh: {A, B, C} và {D, E}.', MX, 5.45, 6.9);
  text(s, [{ t: '**Liên thông mạnh**: với mọi cặp u, v, có đường đi từ u đến v và từ v đến u.', bullet: true, after: 12 }, { t: '**Liên thông yếu**: bỏ hướng các cung thì được đồ thị liên thông.', bullet: true }], { x: 7.9, y: TOP, w: RIGHT - 7.9, h: 2.5 });
  card(s, ['G₂ liên thông yếu nhưng không liên thông mạnh.', { t: 'Đi được từ A đến D, nhưng không có đường về.', size: 16, color: C.text2 }], { x: 7.9, y: 4.6, w: RIGHT - 7.9, h: 1.85 });
}
{
  const s = content('Đồ thị con', 'Bỏ đỉnh 4 thì phải bỏ luôn hai cạnh liên thuộc với nó.');
  const Hn = { 1: [70, 70], 2: [350, 70], 3: [350, 310], 4: [70, 310] };
  graph(s, Hn, [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1'], ['1', '3']], { x: MX, y: TOP + 0.1, z: 1.15 }); cap(s, 'Đồ thị H', MX, 5.2, 3.35);
  graph(s, { 1: Hn[1], 2: Hn[2], 3: Hn[3] }, [['1', '2'], ['2', '3'], ['1', '3']], { x: 4.3, y: TOP + 0.1, z: 1.15 }); cap(s, 'Một đồ thị con của H', 4.3, 5.2, 3.35);
  text(s, [{ t: 'G′ = (V′, E′) là **đồ thị con** của G = (V, E) nếu:', after: 10 }, { t: 'V′ ⊆ V và E′ ⊆ E', size: 24, bold: true, color: C.text1, head: true, after: 12 },
    { t: 'Mỗi cạnh được giữ lại phải có cả hai đầu mút thuộc V′.', after: 14 },
    { t: 'Giữ lại mọi đỉnh (V′ = V) thì gọi là đồ thị con khung. Khái niệm này dùng lại ở chương 6, cây khung.', size: 16 }], { x: 8.2, y: TOP, w: RIGHT - 8.2, h: 4.4 });
}

// ================= Bậc
sec('Bậc của đỉnh');
divider('MỤC 1.4', 'Bậc của đỉnh', 'Bậc, bán bậc vào và bán bậc ra · Định lý bắt tay');
{
  const s = content('Bậc của đỉnh', 'Cho sinh viên tự điền bảng bậc. Tổng bậc là 10, gấp đôi số cạnh: dẫn sang định lý bắt tay.');
  graph(s, { 1: [80, 90], 2: [80, 350], 3: [260, 220], 4: [460, 220], 5: [660, 220], 6: [460, 60] }, [['1', '2'], ['1', '3'], ['2', '3'], ['3', '4'], ['4', '5']], { x: MX, y: TOP - 0.1, z: 1.05, kinds: { 5: 'o', 6: 'g' } });
  table(s, [['v', '1', '2', '3', '4', '5', '6'], ['**deg(v)**', '2', '2', '3', '2', '1', '0']], { x: MX, y: 5.0, w: 5.6, colW: [1.4, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7], rowH: 0.5 }, { size: 18 });
  text(s, [{ t: '**deg(v)** là số cạnh liên thuộc với đỉnh v.', size: 24, color: C.text1, after: 14 },
    { t: '{o:Đỉnh treo}: bậc 1. Trong hình là đỉnh 5, màu cam.', bullet: true }, { t: '{g:Đỉnh cô lập}: bậc 0. Trong hình là đỉnh 6, màu xanh lá.', bullet: true },
    { t: 'Mỗi khuyên tại v được tính 2 lần vào deg(v).', bullet: true }], { x: 6.9, y: TOP, w: RIGHT - 6.9, h: 4.2 });
}
{
  const s = content('Bán bậc vào và bán bậc ra', 'Che dòng deg⁻ và cho lớp tự đếm. Nhận xét tổng hai dòng bằng nhau trước khi phát biểu định lý.');
  graph(s, { A: [250, 80], B: [80, 330], C: [430, 330], D: [700, 330], E: [600, 80] }, [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'A'], ['C', 'D'], ['D', 'C'], ['E', 'A']], { x: MX, y: TOP - 0.1, z: 1.0, directed: true });
  table(s, [['v', 'A', 'B', 'C', 'D', 'E'], ['**deg⁺(v)**', '2', '1', '2', '1', '1'], ['**deg⁻(v)**', '2', '1', '3', '1', '0']], { x: MX, y: 4.75, w: 5.4, colW: [1.65, 0.75, 0.75, 0.75, 0.75, 0.75], rowH: 0.5 }, { size: 18 });
  text(s, [{ t: 'Trong đồ thị có hướng, mỗi đỉnh có hai loại bậc:', after: 10 }, { t: '**Bán bậc ra deg⁺(v)**: số cung đi ra khỏi v.', bullet: true }, { t: '**Bán bậc vào deg⁻(v)**: số cung đi vào v.', bullet: true }], { x: 6.9, y: TOP, w: RIGHT - 6.9, h: 2.4 });
  card(s, ['Đỉnh C: 2 cung đi ra, 3 cung đi vào.', { t: 'Tổng mỗi dòng của bảng đều bằng 7, đúng bằng số cung.', size: 16, color: C.text2 }], { x: 6.9, y: 4.6, w: RIGHT - 6.9, h: 1.6 });
}
{
  const s = content('Định lý bắt tay', 'Hình ảnh bắt tay: mỗi cái bắt tay có hai người tham gia. Hệ quả: tổng bậc chẵn nên số đỉnh bậc lẻ phải chẵn; sẽ dùng lại ở chương 7 (Euler).');
  const w = (RIGHT - MX - 0.4) / 2;
  const c = (x, tag, f, a, b) => card(s, [{ t: tag, size: 12, bold: true, color: C.accent1, after: 10 }, { t: f, size: 26, bold: true, color: C.text1, head: true, after: 12 }, { t: a, after: 10 }, { t: b, size: 16, color: C.text2 }], { x, y: TOP, w, h: 3.15 }, { pad: 0.3 });
  c(MX, 'ĐỒ THỊ VÔ HƯỚNG', 'Σ deg(v) = 2m', 'Tổng bậc của tất cả các đỉnh bằng 2 lần số cạnh.', 'Vì mỗi cạnh góp 1 vào bậc của mỗi đầu mút, tức góp đúng 2 vào tổng.');
  c(MX + w + 0.4, 'ĐỒ THỊ CÓ HƯỚNG', 'Σ deg⁺(v) = Σ deg⁻(v) = m', 'Tổng bán bậc ra bằng tổng bán bậc vào và bằng số cung.', 'Vì mỗi cung đi ra khỏi đúng một đỉnh và đi vào đúng một đỉnh.');
  text(s, [{ t: '**Hệ quả.** Trong mọi đồ thị vô hướng, số đỉnh bậc lẻ luôn là một số chẵn.', size: 24, color: C.text1 }], { x: MX, y: 5.45, w: RIGHT - MX, h: 0.9 });
}
const QA = [['Đồ thị vô hướng 5 đỉnh có bậc lần lượt là 2, 3, 2, 1, 2. Đồ thị có bao nhiêu cạnh?', '5 cạnh'], ['Đồ thị vô hướng có 6 đỉnh và 8 cạnh. Tổng bậc của các đỉnh là bao nhiêu?', '16'],
  ['Đồ thị vô hướng có 5 đỉnh, 6 cạnh, bậc các đỉnh là 2, 2, 1, 2 và x. Tìm x.', 'x = 5'], ['Mỗi người bắt tay mỗi người khác đúng một lần, tổng cộng 28 cái bắt tay. Có bao nhiêu người?', '8 người'],
  ['Lớp có 25 sinh viên, mỗi người bắt tay đúng 4 người khác. Có bao nhiêu cái bắt tay?', '50 cái']];
for (const answer of [false, true]) {
  const s = content(answer ? 'Áp dụng định lý bắt tay: đáp án' : 'Áp dụng định lý bắt tay',
    answer ? 'a) (2+3+2+1+2)/2 = 5. b) 2 × 8 = 16. c) 12 − 7 = 5. d) n(n − 1)/2 = 28 nên n = 8. e) 25 × 4 / 2 = 50.' : 'Bài tập tại lớp. Cho lớp làm 5 phút, slide sau là đáp án.');
  QA.forEach(([q, a], i) => {
    const y = TOP + i * 0.9;
    text(s, [{ t: 'abcde'[i] + ')', size: 22, bold: true, color: C.accent1, head: true }], { x: MX, y, w: 0.5, h: 0.5 });
    text(s, [q], { x: MX + 0.6, y: y + 0.03, w: 9.0, h: 0.8 });
    if (answer) text(s, [{ t: a, size: 22, bold: true, color: C.accent2 }], { x: 10.6, y: y + 0.02, w: RIGHT - 10.6, h: 0.5 });
  });
}

// ================= Dạng đặc biệt
sec('Một số dạng đồ thị');
divider('MỤC 1.5', 'Một số dạng đồ thị', 'Đầy đủ · Vòng · Bánh xe · Hai phía · Bù · Phẳng');
{
  const s = content('Đầy đủ, vòng, bánh xe', 'Hình: K₅, C₆, W₆. Lưu ý n của Wₙ là tổng số đỉnh, kể cả tâm (đỉnh màu cam). Cho lớp tự suy ra công thức số cạnh trước khi xem.');
  const five = ['1', '2', '3', '4', '5'], six = [...five, '6'];
  const cols = [[ring(five, 220, 190, 150), five.flatMap((a, i) => five.slice(i + 1).map(b => [a, b])), {}, 'Đầy đủ Kₙ', 'Mỗi cặp đỉnh có đúng một cạnh', 'm = n(n – 1)/2'],
    [ring(six, 220, 190, 150), six.map((a, i) => [a, six[(i + 1) % 6]]), {}, 'Vòng Cₙ, n ≥ 3', 'Một chu trình duy nhất qua mọi đỉnh', 'm = n'],
    [{ ...ring(five, 220, 190, 150), 0: [220, 190] }, [...five.map((a, i) => [a, five[(i + 1) % 5]]), ...five.map(a => ['0', a])], { 0: 'o' }, 'Bánh xe Wₙ, n ≥ 4', 'Vòng Cₙ₋₁ và một đỉnh tâm nối với cả vòng', 'm = 2(n – 1)']];
  cols.forEach(([N, E, kinds, name, d, f], i) => {
    const x = MX + i * 4.14;
    graph(s, N, E, { x: x + 0.4, y: TOP - 0.1, z: 1.0, kinds });
    text(s, [{ t: name, size: 22, bold: true, color: C.text1, head: true, align: 'center', after: 4 }, { t: d, size: 16, align: 'center', after: 8 }, { t: f, size: 22, bold: true, color: C.text1, head: true, align: 'center' }], { x, y: 4.6, w: 3.85, h: 1.8 });
  });
}
{
  const s = content('Đồ thị hai phía', 'Ví dụ: phân công ứng viên với công việc. Hỏi: C₅ có phải hai phía không? Không, vì nó là chu trình độ dài 5. Thuật toán kiểm tra bằng BFS học ở tuần 3.');
  graph(s, { 1: [140, 70], 2: [380, 70], 3: [620, 70], 4: [60, 330], 5: [280, 330], 6: [500, 330], 7: [700, 330] }, [['1', '4'], ['1', '5'], ['2', '5'], ['2', '6'], ['3', '6'], ['3', '7'], ['1', '6']],
    { x: MX, y: TOP + 0.1, z: 1.12, kinds: { 4: 'g', 5: 'g', 6: 'g', 7: 'g' } });
  cap(s, 'Phía X = {1, 2, 3} ở hàng trên, phía Y = {4, 5, 6, 7} ở hàng dưới.', MX, 5.2, 5.9);
  text(s, [{ t: 'Chia được tập đỉnh thành hai phần X và Y sao cho:', after: 10 }, { t: 'V = X ∪ Y, X ∩ Y = ∅, X và Y khác rỗng.', bullet: true }, { t: '**Mỗi cạnh nối một đỉnh của X với một đỉnh của Y.**', bullet: true }], { x: 7.1, y: TOP, w: RIGHT - 7.1, h: 2.6 });
  card(s, ['**Định lý.** Đồ thị là hai phía khi và chỉ khi không có chu trình độ dài lẻ.'], { x: 7.1, y: 4.7, w: RIGHT - 7.1, h: 1.6 });
}
{
  const s = content('Đồ thị bù', 'Hai đỉnh kề nhau trong H khi và chỉ khi chúng không kề nhau trong G. Hỏi: đỉnh 1 có bậc 3 trong G thì bậc mấy trong H? 4 − 3 = 1.');
  const five = ['1', '2', '3', '4', '5'], P = ring(five, 210, 190, 150);
  const GE = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '1'], ['1', '3']];
  const has = (a, b) => GE.some(([u, v]) => (u === a && v === b) || (u === b && v === a));
  graph(s, P, GE, { x: MX, y: TOP, z: 1.1 }); cap(s, 'G: 6 cạnh', MX, 5.05, 3.2);
  graph(s, P, five.flatMap((a, i) => five.slice(i + 1).filter(b => !has(a, b)).map(b => [a, b, { k: 'o' }])), { x: 4.2, y: TOP, z: 1.1 }); cap(s, 'H, đồ thị bù của G: 4 cạnh', 4.2, 5.05, 3.2);
  text(s, [{ t: 'H là **đồ thị bù** của G nếu:', after: 10 }, { t: 'H có cùng tập đỉnh với G;', bullet: true }, { t: 'H chứa đúng những cạnh cần thêm vào G để G thành đồ thị đầy đủ.', bullet: true, after: 14 },
    { t: 'm(G) + m(H) = n(n – 1)/2', size: 22, bold: true, color: C.text1, head: true, after: 8 }, { t: 'Ở đây 6 + 4 = 10, số cạnh của K₅.', size: 16 }], { x: 7.9, y: TOP, w: RIGHT - 7.9, h: 4.4 });
}
{
  const s = content('Đồ thị phẳng', 'Nhắc lại slide "Hai hình vẽ, một đồ thị": tính phẳng là tính chất của đồ thị, không phải của hình vẽ. Ứng dụng: thiết kế mạch in.');
  const K4 = [['1', '2'], ['1', '3'], ['1', '4'], ['2', '3'], ['2', '4'], ['3', '4']];
  graph(s, { 1: [70, 70], 2: [350, 70], 3: [350, 330], 4: [70, 330] }, K4, { x: MX, y: TOP, z: 1.1 }); cap(s, 'K₄: hai cạnh cắt nhau', MX, 5.05, 3.2);
  graph(s, { 1: [210, 60], 2: [380, 340], 4: [40, 340], 3: [210, 235] }, K4, { x: 4.2, y: TOP, z: 1.1 }); cap(s, 'K₄ vẽ lại: không cạnh nào cắt nhau', 4.2, 5.05, 3.2);
  text(s, [{ t: '**Đồ thị phẳng** là đồ thị có thể vẽ trên mặt phẳng sao cho các cạnh không cắt nhau.', size: 24, color: C.text1, after: 14 }, { t: 'Chỉ cần có một cách vẽ như vậy. Vì thế K₄ là đồ thị phẳng.', after: 14 },
    { t: 'K₅ và K₃,₃ không phẳng: vẽ cách nào cũng có cạnh cắt nhau.', size: 16 }], { x: 7.9, y: TOP, w: RIGHT - 7.9, h: 4.4 });
}

// ================= Tổng kết
sec('Tổng kết');
{
  const s = content('Tóm tắt buổi học', 'Thực hành tuần này: Bài 1, nhập xuất đồ thị và các thao tác cơ bản.');
  text(s, ['Đồ thị G = (V, E) gồm tập đỉnh và tập cạnh.', 'Phân loại theo ba câu hỏi: có hướng, có cạnh song song hoặc khuyên, có trọng số.', 'Thuật ngữ cần thuộc: kề, liên thuộc, đường đi, chu trình, liên thông, đỉnh khớp, cầu.',
    'Định lý bắt tay: tổng bậc bằng 2 lần số cạnh.', 'Các dạng thường gặp: Kₙ, Cₙ, Wₙ, hai phía, đồ thị bù, đồ thị phẳng.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.5 });
  card(s, [{ t: 'TỰ HỌC', size: 12, bold: true, color: C.accent1, after: 8 }, 'Đọc bài và chạy demo các chủ đề 01 đến 04:', '**github.com/hoadm-net/GT_Demo**'], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.1 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, 'Chương 2: biểu diễn đồ thị trên máy tính bằng ma trận kề, danh sách kề và danh sách cạnh.'], { x: 8.0, y: 4.2, w: RIGHT - 8.0, h: 2.3 });
}

const out = path.join(__dirname, '..', 'week-01.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
