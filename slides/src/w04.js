// Tuần 4 – Chương 4. Tìm kiếm trên đồ thị theo chiều sâu (DFS)
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 4 · Tìm kiếm theo chiều sâu (DFS)';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 4: Tìm kiếm theo chiều sâu (DFS)', footer: FOOT, eyebrow: 'CHƯƠNG 4 · TÌM KIẾM THEO CHIỀU SÂU', author: 'Đinh Minh Hòa' });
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
const E = mk(8, '0-1 0-5 0-7 1-2 1-3 1-4 3-4 5-6 5-7');               // đồ thị cho cây DFS, d và f
const PE = { 0: [280, 30], 1: [140, 130], 2: [30, 250], 3: [140, 270], 4: [250, 250], 5: [400, 170], 6: [400, 290], 7: [540, 150] };
const F = mk(6, '0-1 0-2 0-3 1-2 2-0 3-2 4-3 4-5');                   // đồ thị có hướng, đủ bốn loại cung
const PF = { 0: [180, 30], 1: [40, 160], 2: [180, 290], 3: [320, 160], 4: [480, 100], 5: [480, 260] };

const adjOf = (g, directed) => { const a = Array.from({ length: g.n }, () => []); for (const [u, v] of g.edges) { a[u].push(v); if (!directed) a[v].push(u); } a.forEach(l => l.sort((x, y) => x - y)); return a; };
const fmt = l => (l.length ? l.join(', ') : '∅');
const chain = l => (l.length ? l.join('→') : '∅');
// DFS đệ quy, ghi bảng theo mẫu giải tay trên lớp
function recTrace(g, s) {
  const adj = adjOf(g), seen = Array(g.n).fill(false), st = [s], order = [s], rows = [];
  seen[s] = true;
  let arrived = true;
  while (st.length) {
    const u = st[st.length - 1], v = adj[u].find(x => !seen[x]);
    rows.push([st.join('→'), String(u), arrived ? order.join(', ') : '-', v === undefined ? '-' : String(v)]);
    if (v === undefined) { st.pop(); arrived = false; } else { seen[v] = true; order.push(v); st.push(v); arrived = true; }
  }
  rows.push(['-', '', '', '']);
  return { rows, order };
}
// DFS dùng stack, ghi bảng theo mẫu giải tay trên lớp
function stackTrace(g, s) {
  const adj = adjOf(g), seen = Array(g.n).fill(false), st = [s], order = [], rows = [['Kh/tạo', String(s), '-', '-', '-', String(s)]];
  for (let i = 1; st.length; i++) {
    const u = st.pop(), after = chain(st);
    if (seen[u]) { rows.push([String(i), u + ' (*)', after, '-', '-', after]); continue; }
    seen[u] = true; order.push(u);
    const vs = adj[u].filter(v => !seen[v]).reverse();
    st.push(...vs);
    rows.push([String(i), String(u), after, String(u), fmt(vs), chain(st)]);
  }
  rows.push(['Kết thúc', '', '', '', '', '']);
  return { rows, order };
}
// DFS toàn bộ đồ thị: pre, d, f và loại của từng cung
function full(g, directed) {
  const adj = adjOf(g, directed), n = g.n, pre = Array(n).fill(-1), d = Array(n).fill(0), f = Array(n).fill(0), kind = {};
  let time = 0;
  const visit = u => {
    d[u] = ++time;
    for (const v of adj[u]) {
      if (!d[v]) { kind[u + '-' + v] = 'tree'; pre[v] = u; visit(v); }
      else if (!f[v]) kind[u + '-' + v] = kind[u + '-' + v] || 'back';
      else kind[u + '-' + v] = d[u] < d[v] ? 'forward' : 'cross';
    }
    f[u] = ++time;
  };
  for (let s = 0; s < n; s++) if (!d[s]) visit(s);
  return { pre, d, f, kind };
}
const R1 = recTrace(A, 1), R0 = recTrace(A, 0), S1 = stackTrace(A, 1), S0 = stackTrace(A, 0), FE = full(E, false), FF = full(F, true);
// Đối chiếu với các bảng trong bài giảng trên lớp và trong bài học của repo
assert.deepStrictEqual(R1.order, [1, 0, 2, 3, 4, 5]);
assert.deepStrictEqual(R1.rows[4], ['1→0→2', '2', '-', '4']);
assert.deepStrictEqual(R1.rows[5], ['1→0→2→4', '4', '1, 0, 2, 3, 4', '-']);
assert.strictEqual(R1.rows.length, 12);
assert.deepStrictEqual(S1.rows[1], ['1', '1', '∅', '1', '5, 2, 0', '5→2→0']);
assert.deepStrictEqual(S1.rows[2], ['2', '0', '5→2', '0', '2', '5→2→2']);
assert.deepStrictEqual(S1.rows[3], ['3', '2', '5→2', '2', '4, 3', '5→2→4→3']);
assert.deepStrictEqual(S1.rows[6], ['6', '2 (*)', '5', '-', '-', '5']);
assert.deepStrictEqual(S1.order, [1, 0, 2, 3, 4, 5]);
assert.deepStrictEqual(S0.order, R0.order);
assert.deepStrictEqual(FE.pre, [-1, 0, 1, 1, 3, 0, 5, 5]);
assert.deepStrictEqual(FE.d, [1, 2, 3, 5, 6, 10, 11, 13]);
assert.deepStrictEqual(FE.f, [16, 9, 4, 8, 7, 15, 12, 14]);
assert.deepStrictEqual(FF.d, [1, 2, 3, 6, 9, 10]);
assert.deepStrictEqual(FF.f, [8, 5, 4, 7, 12, 11]);
assert.deepStrictEqual(FF.kind, { '0-1': 'tree', '1-2': 'tree', '2-0': 'back', '0-2': 'forward', '0-3': 'tree', '3-2': 'cross', '4-3': 'cross', '4-5': 'tree' });

const drawA = (s, x, y, z, o = {}, style = () => ({})) => graph(s, PA, A.edges.map(e => [e[0], e[1], style(e[0], e[1])]), { x, y, z, ...o });
const drawE = (s, x, y, z, o = {}) => graph(s, PE, E.edges.map(([u, v]) => [u, v, FE.pre[v] === u || FE.pre[u] === v ? { k: 'b' } : { k: 'o' }]), { x, y, z, kinds: { 0: 'o' }, ...o });
const TW = 9.13, TX = RIGHT - TW;
const REC_HEAD = ['Call Stack DFS(u)', 'Đỉnh u', 'Các đỉnh đã viếng thăm', 'Đỉnh v kề u, chưa viếng thăm (chọn đỉnh nhỏ nhất)'];
const STK_HEAD = ['Lần lặp', 'u', 'Stack (→ Top) sau khi lấy đỉnh u', 'Đánh dấu đã viếng thăm u', 'Các đỉnh v kề u, chưa viếng thăm', 'Stack (→ Top) sau khi thêm các đỉnh v'];
function trace(s, head, colW, rows, y, blank) {
  const body = rows.map((r, i) => (blank && i > 0 ? r.map(() => ' ') : r));
  table(s, [head, ...body], { x: TX, y, w: TW, colW, rowH: 0.33 }, { size: 14, margin: [0.03, 0.08, 0.03, 0.08] });
}
const REC_W = [2.5, 0.9, 2.5, 3.23], STK_W = [0.9, 0.8, 1.9, 1.5, 2.0, 2.03];

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 4', { placeholder: 'eyebrow' });
  s.addText('Tìm kiếm theo\nchiều sâu (DFS)', { placeholder: 'title' });
  s.addText('Chương 4: thuật toán DFS, cây DFS và các loại cung', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, PE, E.edges.map(e => [e[0], e[1]]), { x: 7.6, y: 2.2, z: 1.05, dark: true });
  s.addNotes('Buổi 4, 3 tiết. Nhắc lại tuần 3: BFS lan theo từng mức và dùng hàng đợi. Hôm nay: cùng bài toán, nhưng đi sâu trước.');
}
{
  const s = content('Nội dung buổi học', 'Bốn phần theo đề cương Chương 4. Thi cuối kỳ có câu tự luận giải tay BFS hoặc DFS bằng bảng, nên phần 4.3 là trọng tâm.');
  const items = [['4.1 – 4.2', 'Bài toán và ý tưởng', 'Đi sâu hết một hướng, hết đường thì quay lui'], ['4.3', 'Cài đặt', 'Bằng đệ quy và bằng stack; bảng giải tay cho từng cách'],
    ['4.4 – 4.5', 'Cây DFS và tính chất', 'Mảng pre, thời điểm d và f, định lý dấu ngoặc'], ['4.6', 'Các loại cung DFS', 'Cung cây, cung ngược, cung tới, cung chéo']];
  const w = 2.85, gap = (RIGHT - MX - 4 * w) / 3;
  items.forEach(([a, b, c], i) => card(s, [{ t: a, size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: b, size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: c, size: 16, color: C.text2 }],
    { x: MX + i * (w + gap), y: TOP + 0.1, w, h: 2.9 }, { pad: 0.26 }));
  text(s, [{ t: 'Sau buổi học, bạn giải tay được DFS bằng bảng theo cả hai cách cài đặt, và đọc được cây DFS cùng các loại cung của nó.', size: 22, color: C.text1 }], { x: MX, y: 5.35, w: RIGHT - MX, h: 1.1 });
}

// ================= 4.1 – 4.2
sec('Bài toán và ý tưởng');
divider('MỤC 4.1 – 4.2', 'Thuật toán DFS', 'Depth-First Search · Đi sâu hết một hướng, hết đường thì quay lui');
{
  const s = content('Cùng bài toán, khác chiến lược', 'Bài toán giống tuần 3: viếng thăm mọi đỉnh đến được từ s, mỗi đỉnh đúng một lần. Ví von: BFS như sóng nước lan ra, DFS như đi trong mê cung, cứ đi đến ngõ cụt rồi quay lại ngã rẽ gần nhất.');
  text(s, [{ t: 'Cho đồ thị G = (V, E) và một **đỉnh xuất phát s**. Hãy viếng thăm tất cả các đỉnh đến được từ s, **mỗi đỉnh đúng một lần**.', size: 22, color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.1 });
  const w = (RIGHT - MX - 0.4) / 2;
  card(s, [{ t: 'BFS (tuần trước)', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Viếng thăm **tất cả** các đỉnh kề với đỉnh hiện tại, rồi mới đi xa hơn.', after: 8 }, { t: 'Dùng **hàng đợi**: vào trước, ra trước.' }],
    { x: MX, y: 3.3, w, h: 2.8 }, { pad: 0.3 });
  card(s, [{ t: 'DFS (tuần này)', size: 22, bold: true, color: C.accent3, head: true, after: 10 }, { t: 'Đi tới **một** đỉnh kề, rồi đi tiếp từ đỉnh đó. Hết đường thì quay lui.', after: 8 }, { t: 'Dùng **ngăn xếp**: vào sau, ra trước.' }],
    { x: MX + w + 0.4, y: 3.3, w, h: 2.8 }, { pad: 0.3 });
}
{
  const s = content('Ý tưởng: đi sâu rồi quay lui', 'Diễn giải: từ 1 đi sang 0 (đỉnh kề nhỏ nhất), từ 0 sang 2, từ 2 sang 3. Đỉnh 3 hết đường nên quay lui về 2, đi sang 4. Đỉnh 4 hết đường, quay lui về 2, về 0, về 1, rồi đi sang 5. So với BFS trên cùng đồ thị: 1, 0, 2, 5, 3, 4.');
  text(s, [{ t: 'Xuất phát từ đỉnh s:', color: C.text1, bold: true, after: 8 },
    { t: 'Tìm **một đỉnh kề** với đỉnh hiện tại mà chưa viếng thăm, viếng thăm nó, rồi coi nó là điểm xuất phát mới.', bullet: true, after: 10 },
    { t: 'Nếu không còn đỉnh kề nào chưa viếng thăm, **quay lui** về đỉnh liền trước để tìm hướng đi khác.', bullet: true, after: 10 },
    { t: 'Kết thúc khi không còn đỉnh nào để quay lui.', bullet: true, after: 18 },
    { t: 'DFS từ đỉnh 1, xét đỉnh kề từ nhỏ đến lớn:', color: C.text1, bold: true, after: 6 },
    { t: 'Đi sâu: 1 → 0 → 2 → 3', bullet: true, after: 4 }, { t: 'Quay lui về 2, đi sang 4', bullet: true, after: 4 }, { t: 'Quay lui về 1, đi sang 5', bullet: true, after: 10 },
    { t: 'Thứ tự viếng thăm: **1, 0, 2, 3, 4, 5**', color: C.text1 }], { x: MX, y: TOP, w: 7.2, h: 4.8 });
  const tree = ['0-1', '0-2', '2-3', '2-4', '1-5'];
  drawA(s, 8.6, TOP + 0.4, 1.15, { kinds: { 1: 'o' } }, (u, v) => (tree.includes(u + '-' + v) ? { k: 'b' } : {}));
  cap(s, 'Màu xanh: các cạnh DFS đã đi qua', 8.4, 5.9, 4.2);
}

// ================= 4.3
sec('Cài đặt');
divider('MỤC 4.3', 'Cài đặt DFS', 'Bằng đệ quy · Bằng vòng lặp với stack');
{
  const s = content('Cài đặt DFS bằng đệ quy', 'Khi DFS(u) gọi DFS(v), lời gọi DFS(u) tạm dừng và được giữ trên ngăn xếp lời gọi (call stack). Khi DFS(v) kết thúc, DFS(u) chạy tiếp đúng chỗ đã dừng: đó chính là bước quay lui, không cần viết thêm dòng nào.');
  code(s, ['DFS(u)', '    Đánh dấu đã viếng thăm u', '    Xử lý đỉnh u', '    Xét các đỉnh v kề u', '        Nếu đỉnh v chưa được viếng thăm', '            DFS(v)'], { x: MX, y: TOP, w: 6.8, h: 2.6 }, { size: 16 });
  text(s, [{ t: 'Input: đỉnh xuất phát u. Output: thứ tự các đỉnh được viếng thăm.', size: 16 }], { x: MX, y: 4.65, w: 6.8, h: 0.4 });
  card(s, [{ t: 'Call stack lo việc quay lui', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Khi DFS(v) kết thúc, chương trình tự trở về DFS(u) và xét tiếp đỉnh kề kế tiếp của u.', size: 18 }], { x: 7.8, y: TOP, w: RIGHT - 7.8, h: 2.1 });
  card(s, [{ t: 'Đánh dấu ngay đầu hàm', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Nếu quên đánh dấu u, đồ thị có chu trình sẽ làm đệ quy chạy mãi.', size: 18 }], { x: 7.8, y: 4.2, w: RIGHT - 7.8, h: 1.9 });
}
{
  const s = content('Ví dụ: DFS đệ quy từ đỉnh 1', 'Cách đọc bảng: mỗi dòng là một lần thuật toán đứng ở đỉnh u. Cột Call Stack ghi các lời gọi chưa kết thúc, lời gọi mới nhất ở bên phải. Cột "đã viếng thăm" chỉ ghi khi u vừa được viếng thăm; khi quay lui về u thì ghi dấu -. Cột cuối ghi dấu - nghĩa là hết đỉnh kề, DFS(u) kết thúc.');
  drawA(s, MX + 0.05, TOP + 0.35, 0.78, { r: 0.22 });
  cap(s, 'Xét đỉnh kề từ nhỏ đến lớn', MX, 4.35, 2.9);
  text(s, [{ t: 'Thứ tự viếng thăm:', size: 16, after: 4 }, { t: '1, 0, 2, 3, 4, 5', size: 18, bold: true, color: C.text1 }], { x: MX, y: 4.9, w: 2.9, h: 0.9 });
  trace(s, REC_HEAD, REC_W, R1.rows, TOP - 0.1, false);
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập 1: DFS đệ quy từ đỉnh 0 (đáp án)' : 'Bài tập 1: DFS đệ quy từ đỉnh 0',
    answer ? 'Thứ tự viếng thăm: ' + R0.order.join(', ') + '. Lưu ý dòng quay lui: cột "đã viếng thăm" ghi dấu -, và call stack ngắn đi một đỉnh.' : 'Cho lớp làm 7 phút, xét đỉnh kề từ nhỏ đến lớn. Gợi ý: mỗi đỉnh xuất hiện ở cuối call stack một lần khi đi tới và thêm một lần cho mỗi lần quay lui về nó. Slide sau là đáp án.');
  drawA(s, MX + 0.05, TOP + 0.35, 0.78, { r: 0.22 });
  cap(s, 'Xét đỉnh kề từ nhỏ đến lớn', MX, 4.35, 2.9);
  if (answer) text(s, [{ t: 'Thứ tự viếng thăm:', size: 16, after: 4 }, { t: R0.order.join(', '), size: 18, bold: true, color: C.text1 }], { x: MX, y: 4.9, w: 2.9, h: 0.9 });
  trace(s, REC_HEAD, REC_W, R0.rows, TOP - 0.1, !answer);
}
{
  const s = content('Cài đặt DFS bằng stack', 'Khác với BFS ở hai chỗ. Một: đánh dấu khi lấy ra khỏi stack, không phải khi thêm vào, nên một đỉnh có thể nằm trong stack nhiều lần. Hai: stack lấy ra phần tử vào sau cùng, nên muốn viếng thăm đỉnh kề nhỏ trước thì phải thêm vào theo thứ tự từ lớn đến nhỏ.');
  code(s, ['DFS(u)', '    Thêm u vào đỉnh stack', '    Lặp lại cho đến khi stack rỗng', '        Lấy u từ đỉnh stack và xóa u khỏi stack', '        Nếu u chưa được viếng thăm', '            Đánh dấu đã viếng thăm u', '            Xử lý đỉnh u',
    '            Xét các đỉnh v kề u', '                Nếu đỉnh v chưa được viếng thăm', '                    Thêm v vào đỉnh stack'], { x: MX, y: TOP, w: 7.2, h: 3.9 }, { size: 16 });
  card(s, [{ t: 'Đánh dấu khi lấy ra', size: 20, bold: true, color: C.accent1, head: true, after: 8 }, { t: 'Một đỉnh có thể nằm trong stack **nhiều lần**. Lần lấy ra sau, nó đã được viếng thăm nên bị bỏ qua.', size: 18 }], { x: 8.2, y: TOP, w: RIGHT - 8.2, h: 2.2 });
  card(s, [{ t: 'Duyệt đỉnh kề ngược lại', size: 20, bold: true, color: C.accent2, head: true, after: 8 }, { t: 'Để kết quả giống bản đệ quy, thêm các đỉnh v theo thứ tự **từ lớn đến nhỏ**.', size: 18 }], { x: 8.2, y: 4.3, w: RIGHT - 8.2, h: 1.9 });
}
{
  const s = content('Ví dụ: DFS bằng stack từ đỉnh 1', 'Stack ghi từ đáy đến đỉnh, đỉnh stack (Top) ở bên phải. Dấu (*) ở lần lặp 6: đỉnh 2 đã được viếng thăm ở lần lặp 3, bản cũ của nó (thêm vào từ lúc xét đỉnh 1) bị bỏ qua. Thứ tự viếng thăm đọc theo cột "Đánh dấu đã viếng thăm u".');
  drawA(s, MX + 0.05, TOP + 0.35, 0.78, { r: 0.22 });
  cap(s, 'Xét đỉnh kề từ lớn đến nhỏ', MX, 4.35, 2.9);
  trace(s, STK_HEAD, STK_W, S1.rows, TOP, false);
  text(s, [{ t: '(*) Đỉnh 2 đã được viếng thăm ở lần lặp 3 nên bị bỏ qua.', size: 16, after: 6 }, { t: 'Thứ tự viếng thăm: **1, 0, 2, 3, 4, 5**, giống bản đệ quy.', color: C.text1 }], { x: TX, y: 5.5, w: TW, h: 0.9 });
}
for (const answer of [false, true]) {
  const s = content(answer ? 'Bài tập 2: DFS bằng stack từ đỉnh 0 (đáp án)' : 'Bài tập 2: DFS bằng stack từ đỉnh 0',
    answer ? 'Thứ tự viếng thăm: ' + S0.order.join(', ') + ', giống kết quả bài tập 1. Lần lặp cuối lấy ra bản cũ của đỉnh 2 và bỏ qua.' : 'Cho lớp làm 7 phút, xét đỉnh kề từ lớn đến nhỏ. Hỏi trước: kết quả có giống bài tập 1 không? Slide sau là đáp án.');
  drawA(s, MX + 0.05, TOP + 0.35, 0.78, { r: 0.22 });
  cap(s, 'Xét đỉnh kề từ lớn đến nhỏ', MX, 4.35, 2.9);
  trace(s, STK_HEAD, STK_W, S0.rows, TOP, !answer);
  if (answer) text(s, [{ t: 'Thứ tự viếng thăm: **' + S0.order.join(', ') + '**, giống bài tập 1.', color: C.text1 }], { x: TX, y: 5.5, w: TW, h: 0.5 });
}
{
  const s = content('Cài đặt bằng C#: đệ quy', 'Mảng visited phải được tạo bên ngoài và truyền vào, vì mọi lời gọi đệ quy dùng chung một mảng. Thực hành: Bài 5, tìm kiếm trên đồ thị bằng DFS.');
  code(s, ['static void DFS(List<int>[] adj, int u, bool[] visited)', '{', '    visited[u] = true;', '    Console.Write(u + " ");', '    foreach (int v in adj[u])', '        if (!visited[v])', '            DFS(adj, v, visited);', '}', '',
    '// Gọi từ đỉnh s', 'bool[] visited = new bool[adj.Length];', 'DFS(adj, s, visited);'], { x: MX, y: TOP, w: 7.6, h: 3.4 }, { size: 14 });
  text(s, [{ t: 'Ngắn và sát ý tưởng', size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: 'Sáu dòng mã giả thành sáu dòng C#.', after: 18 },
    { t: 'Cẩn thận với đồ thị rất sâu', size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: 'Đồ thị là một đường dài hàng chục nghìn đỉnh có thể làm tràn call stack. Khi đó dùng bản stack.' }], { x: 8.6, y: TOP, w: RIGHT - 8.6, h: 4.4 });
}
{
  const s = content('Cài đặt bằng C#: stack', 'Vòng for chạy ngược từ cuối danh sách kề về đầu, để đỉnh kề nhỏ nhất nằm trên đỉnh stack (danh sách kề đã sắp xếp tăng dần). Lệnh continue bỏ qua bản cũ của một đỉnh đã viếng thăm.');
  code(s, ['static void DFS(List<int>[] adj, int s)', '{', '    bool[] visited = new bool[adj.Length];', '    Stack<int> stack = new Stack<int>();', '    stack.Push(s);', '    while (stack.Count > 0)', '    {', '        int u = stack.Pop();',
    '        if (visited[u]) continue;', '        visited[u] = true;', '        Console.Write(u + " ");', '        for (int i = adj[u].Count - 1; i >= 0; i--)', '            if (!visited[adj[u][i]])', '                stack.Push(adj[u][i]);', '    }', '}'],
    { x: MX, y: TOP - 0.1, w: 7.4, h: 4.3 }, { size: 14 });
  text(s, [{ t: 'Lớp Stack<int>', size: 22, bold: true, color: C.text1, head: true, after: 10 },
    { t: '**Push(v)**: thêm v vào đỉnh stack', bullet: true, after: 6 }, { t: '**Pop()**: lấy phần tử ở đỉnh stack ra', bullet: true, after: 6 }, { t: '**Count**: số phần tử đang có', bullet: true, after: 18 },
    { t: 'Độ phức tạp', size: 22, bold: true, color: C.text1, head: true, after: 10 }, { t: 'Cả hai cách cài đặt đều là **O(V + E)** với danh sách kề.' }], { x: 8.4, y: TOP, w: RIGHT - 8.4, h: 4.6 });
}
{
  const s = content('So sánh BFS và DFS', 'Cả hai viếng thăm đúng một tập đỉnh: các đỉnh đến được từ s. Chỉ khác thứ tự. Câu hỏi cho lớp: muốn tìm đường đi ít cạnh nhất thì dùng cách nào? BFS.');
  table(s, [['', 'BFS', 'DFS'], ['**Cách đi**', 'Lan đều theo từng mức', 'Đi sâu hết một hướng rồi quay lui'], ['**Cấu trúc dữ liệu**', 'Hàng đợi (queue)', 'Ngăn xếp (stack) hoặc đệ quy'], ['**Đánh dấu đỉnh**', 'Khi thêm vào queue', 'Khi bắt đầu DFS(u), hoặc khi lấy ra khỏi stack'],
    ['**Đường đi ít cạnh nhất**', { t: 'Tìm được', fill: 'E3F4E7', bold: true, color: C.text1 }, 'Không bảo đảm'], ['**Độ phức tạp**', 'O(V + E)', 'O(V + E)'], ['**Ứng dụng tiêu biểu**', 'Đường đi ít cạnh nhất', 'Phát hiện chu trình, cạnh cầu, đỉnh khớp']],
    { x: MX, y: TOP, w: RIGHT - MX, colW: [3.4, 4.36, 4.37], rowH: 0.6 }, { size: 17, headCol: true });
}

// ================= 4.4 – 4.5
sec('Cây DFS và tính chất');
divider('MỤC 4.4 – 4.5', 'Cây DFS và tính chất', 'Mảng pre · Thời điểm bắt đầu và kết thúc · Định lý dấu ngoặc');
{
  const s = content('Mảng pre và cây DFS', 'Cây DFS có 7 cạnh cho 8 đỉnh. Hai cạnh 0–7 và 1–4 không thuộc cây. Đường đi từ 0 đến 7 trên cây DFS là 0, 5, 7 (2 cạnh), trong khi có cạnh 0–7 nối thẳng: cây DFS không cho đường đi ít cạnh nhất. Nếu đồ thị không liên thông, chạy DFS từ từng đỉnh chưa viếng thăm sẽ được rừng DFS.');
  text(s, [{ t: 'Khi DFS(u) gọi DFS(v), ghi **pre[v] = u**.', bullet: true, after: 10 },
    { t: 'Các cạnh (pre[v], v) tạo thành **cây DFS** gốc s.', bullet: true, after: 10 },
    { t: 'u là **tổ tiên** của v nếu u nằm trên đường đi từ gốc đến v trên cây.', bullet: true, after: 10 },
    { t: 'Đường đi trên cây DFS **không bảo đảm** ít cạnh nhất.', bullet: true }], { x: MX, y: TOP, w: 6.6, h: 2.6 });
  table(s, [['v', ...FE.pre.map((_, v) => String(v))], ['pre', ...FE.pre.map(String)]], { x: MX, y: 4.75, w: 6.4, colW: [1.0, ...Array(8).fill(0.675)], rowH: 0.45 }, { size: 16, headCol: true, align: 'center' });
  text(s, [{ t: 'DFS từ đỉnh 0, xét đỉnh kề từ nhỏ đến lớn: 0, 1, 2, 3, 4, 5, 6, 7.', size: 16 }], { x: MX, y: 5.9, w: 6.6, h: 0.4 });
  drawE(s, 7.9, TOP + 0.2, 1.05);
  cap(s, 'Xanh: cạnh của cây DFS. Cam: cạnh ngoài cây', 7.7, 4.85, 5.0);
}
{
  const s = content('Thời điểm bắt đầu d và kết thúc f', 'Bộ đếm time tăng 1 mỗi khi một lời gọi bắt đầu hoặc kết thúc. Với n đỉnh, các giá trị d và f là các số từ 1 đến 2n, mỗi số dùng đúng một lần. Ví dụ đỉnh 1: bắt đầu ở thời điểm 2, kết thúc ở thời điểm 9, sau khi đã xong các đỉnh 2, 3, 4.');
  code(s, ['DFS(u)', '    time = time + 1; d[u] = time', '    Đánh dấu đã viếng thăm u', '    Xét các đỉnh v kề u', '        Nếu đỉnh v chưa được viếng thăm', '            pre[v] = u; DFS(v)', '    time = time + 1; f[u] = time'], { x: MX, y: TOP, w: 6.4, h: 2.75 }, { size: 15 });
  table(s, [['u', ...FE.d.map((_, v) => String(v))], ['d', ...FE.d.map(String)], ['f', ...FE.f.map(String)]], { x: MX, y: 4.85, w: 6.4, colW: [1.0, ...Array(8).fill(0.675)], rowH: 0.45 }, { size: 16, headCol: true, align: 'center' });
  text(s, [{ t: '**d[u]**: thời điểm DFS(u) bắt đầu.', bullet: true, after: 8 }, { t: '**f[u]**: thời điểm DFS(u) kết thúc.', bullet: true }], { x: 7.5, y: TOP, w: RIGHT - 7.5, h: 1.0 });
  drawE(s, 8.2, 3.05, 0.88, { r: 0.23 });
}
{
  const s = content('Tính chất 1: các khoảng lồng nhau hoặc rời nhau', 'Còn gọi là định lý dấu ngoặc: viết "(u" khi bắt đầu u và "u)" khi kết thúc u thì luôn được một dãy ngoặc đúng. Lý do: nếu v bắt đầu khi DFS(u) chưa kết thúc thì DFS(v) nằm trên DFS(u) trong call stack, nên phải kết thúc trước. Hỏi lớp: có thể có hai khoảng [3, 8] và [5, 10] không? Không.');
  text(s, [{ t: 'Với hai đỉnh u, v bất kỳ, hai khoảng [d[u], f[u]] và [d[v], f[v]] hoặc **lồng nhau** (đỉnh có khoảng lớn hơn là tổ tiên), hoặc **rời nhau**. Chúng không bao giờ giao nhau một phần.', color: C.text1 }], { x: MX, y: TOP, w: RIGHT - MX, h: 1.1 });
  // Sơ đồ khoảng thời gian: mỗi đỉnh một thanh từ d đến f, xếp theo độ sâu trên cây
  const depth = u => (FE.pre[u] < 0 ? 0 : 1 + depth(FE.pre[u]));
  const X0 = MX + 0.2, U = 0.46, Y0 = 3.3, RH = 0.5;
  for (let u = 0; u < E.n; u++) {
    s.addText(String(u), { shape: pres.ShapeType.roundRect, rectRadius: 0.06, x: X0 + (FE.d[u] - 1) * U + 0.04, y: Y0 + depth(u) * RH, w: (FE.f[u] - FE.d[u] + 1) * U - 0.08, h: RH - 0.1,
      fill: { color: depth(u) === 0 ? 'FDEBDD' : 'E7F1FB' }, line: { color: depth(u) === 0 ? C.accent2 : C.accent1, width: 1.25 }, fontSize: 15, bold: true, color: C.text1, align: 'center', valign: 'middle', margin: 0, objectName: 'Khoảng của đỉnh ' + u });
  }
  for (let t = 1; t <= 2 * E.n; t++) s.addText(String(t), { x: X0 + (t - 1) * U, y: Y0 + 4 * RH + 0.02, w: U, h: 0.3, fontSize: 12, color: C.text2, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'Thời điểm ' + t });
  cap(s, 'Mỗi thanh là khoảng [d, f] của một đỉnh, trục ngang là thời điểm', X0, Y0 + 4 * RH + 0.4, 16 * U);
  card(s, [{ t: 'Khoảng của 4 là [6, 7], nằm trong khoảng của 1 là [2, 9]: **1 là tổ tiên của 4**.', size: 17, bullet: true, after: 8 }, { t: 'Khoảng của 3 là [5, 8], của 6 là [11, 12]: rời nhau, không đỉnh nào là tổ tiên của đỉnh kia.', size: 17, bullet: true }],
    { x: 8.5, y: 3.2, w: RIGHT - 8.5, h: 2.9 });
}
{
  const s = content('Tính chất 2: cạnh ngoài cây nối với tổ tiên', 'Chứng minh ngắn: xét cạnh {u, v}, giả sử u được viếng thăm trước. Vì v kề u, DFS(u) không thể kết thúc khi v chưa được viếng thăm, nên v là con cháu của u. Trong hình: cạnh 1–4 nối 4 với tổ tiên 1; cạnh 0–7 nối 7 với tổ tiên 0. Đồ thị vô hướng liên thông có n đỉnh, m cạnh thì có m – (n – 1) cạnh ngoài cây.');
  text(s, [{ t: 'Trong đồ thị **vô hướng**, mọi cạnh không thuộc cây DFS đều nối một đỉnh với **tổ tiên** của nó.', bullet: true, after: 12 },
    { t: 'Không có cạnh nào nối hai nhánh khác nhau của cây.', bullet: true, after: 12 },
    { t: '**Hệ quả**: đồ thị vô hướng có chu trình khi và chỉ khi có cạnh ngoài cây DFS.', bullet: true, after: 18 },
    { t: 'Trong hình bên:', color: C.text1, bold: true, after: 6 },
    { t: 'Cạnh {o:1–4}: đỉnh 1 là tổ tiên của 4. Chu trình 1, 3, 4, 1.', bullet: true, after: 6 }, { t: 'Cạnh {o:0–7}: đỉnh 0 là tổ tiên của 7. Chu trình 0, 5, 7, 0.', bullet: true }], { x: MX, y: TOP, w: 6.8, h: 4.6 });
  drawE(s, 7.9, TOP + 0.3, 1.05);
  cap(s, 'Xanh: cạnh của cây DFS. Cam: cạnh ngoài cây', 7.7, 4.95, 5.0);
}

// ================= 4.6
sec('Các loại cung DFS');
divider('MỤC 4.6', 'Các loại cung DFS', 'Cung cây · Cung ngược · Cung tới · Cung chéo');
const KIND = { tree: { k: 'b' }, back: { k: 'o' }, forward: { k: 'g' }, cross: {} };
const drawF = (s, x, y, z, o = {}) => graph(s, PF, F.edges.map(([u, v]) => [u, v, KIND[FF.kind[u + '-' + v]]]), { x, y, z, directed: true, ...o });
const of = kind => F.edges.filter(([u, v]) => FF.kind[u + '-' + v] === kind).map(([u, v]) => `(${u}, ${v})`).join(', ');
{
  const s = content('Bốn loại cung trên đồ thị có hướng', 'DFS xét các đỉnh theo nhãn tăng dần; khi hết đỉnh đến được từ 0 thì chạy tiếp từ đỉnh 4, nên có hai cây DFS. Tên tiếng Việt chưa thống nhất: cung tới còn được gọi là cung xuôi hoặc cung tiến. Tên tiếng Anh: tree, back, forward, cross edge.');
  table(s, [['Loại cung (u, v)', 'Ý nghĩa', 'Trong hình'], [{ t: 'Cung cây', bold: true, color: C.accent1 }, 'v được viếng thăm lần đầu nhờ cung này: pre[v] = u', of('tree')], [{ t: 'Cung ngược', bold: true, color: C.accent2 }, 'Đi từ u lên một tổ tiên v của nó', of('back')],
    [{ t: 'Cung tới', bold: true, color: C.accent3 }, 'Đi từ u xuống một con cháu v, nhưng không phải cung cây', of('forward')], [{ t: 'Cung chéo', bold: true, color: C.text2 }, 'Còn lại: u và v không phải tổ tiên của nhau', of('cross')]],
    { x: MX, y: TOP, w: 7.6, colW: [1.9, 3.5, 2.2], rowH: 0.7 }, { size: 16 });
  text(s, [{ t: 'Khi chạy DFS trên đồ thị **có hướng**, mỗi cung thuộc đúng một trong bốn loại này.', size: 18 }], { x: MX, y: 5.75, w: 7.6, h: 0.7 });
  drawF(s, 8.7, TOP + 0.3, 1.0);
  cap(s, 'Xanh dương: cây. Cam: ngược. Xanh lá: tới. Xám: chéo', 8.3, 4.9, 4.5);
}
{
  const s = content('Nhận biết loại cung khi DFS đang chạy', 'Ba trạng thái của đỉnh: chưa viếng thăm, đang xử lý (DFS đã bắt đầu nhưng chưa kết thúc), đã xong. Ví dụ: khi DFS(2) xét cung (2, 0), đỉnh 0 đang xử lý nên đó là cung ngược. Khi DFS(3) xét cung (3, 2), đỉnh 2 đã xong và d[3] = 6 > d[2] = 3 nên đó là cung chéo.');
  text(s, [{ t: 'Khi DFS(u) xét cung (u, v), nhìn **trạng thái của v** lúc đó:', color: C.text1 }], { x: MX, y: TOP, w: 7.4, h: 0.5 });
  table(s, [['Trạng thái của v', 'Loại cung'], ['Chưa viếng thăm', { t: 'Cung cây', bold: true, color: C.accent1 }], ['Đang xử lý: DFS(v) chưa kết thúc', { t: 'Cung ngược', bold: true, color: C.accent2 }], ['Đã xong và d[u] < d[v]', { t: 'Cung tới', bold: true, color: C.accent3 }], ['Đã xong và d[u] > d[v]', { t: 'Cung chéo', bold: true, color: C.text2 }]],
    { x: MX, y: 2.5, w: 7.4, colW: [5.0, 2.4], rowH: 0.52 }, { size: 17 });
  table(s, [['u', ...FF.d.map((_, v) => String(v))], ['d', ...FF.d.map(String)], ['f', ...FF.f.map(String)]], { x: MX, y: 5.3, w: 5.2, colW: [1.0, ...Array(6).fill(0.7)], rowH: 0.4 }, { size: 15, headCol: true, align: 'center' });
  drawF(s, 8.7, TOP + 0.3, 1.0);
  cap(s, 'Xanh dương: cây. Cam: ngược. Xanh lá: tới. Xám: chéo', 8.3, 4.9, 4.5);
}
{
  const s = content('Vì sao cần phân loại cung', 'Sai lầm thường gặp: kết luận có chu trình mỗi khi gặp một đỉnh đã viếng thăm. Với đồ thị có hướng điều đó sai, vì cung tới và cung chéo cũng dẫn đến đỉnh đã viếng thăm mà không tạo chu trình. Sắp xếp tô-pô có trong bài 14 của repo cho sinh viên muốn đọc thêm.');
  const w = (RIGHT - MX - 0.8) / 3;
  [['Phát hiện chu trình', 'Đồ thị có hướng có chu trình **khi và chỉ khi** DFS gặp cung ngược. Trong ví dụ: cung (2, 0) cho chu trình 0, 1, 2, 0.', C.accent2],
    ['Đồ thị vô hướng', 'Chỉ có **cạnh cây** và **cạnh ngược**. Đó chính là tính chất 2: cạnh ngoài cây luôn nối với tổ tiên.', C.accent1],
    ['Đừng nhầm', 'Gặp một đỉnh đã viếng thăm **chưa chắc** là có chu trình: cung tới và cung chéo không tạo ra chu trình.', C.accent3]]
    .forEach(([h, t, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 12 }, { t, size: 18 }], { x: MX + i * (w + 0.4), y: TOP + 0.1, w, h: 3.4 }, { pad: 0.3 }));
}

// ================= Tổng kết
sec('Tổng kết');
for (const answer of [false, true]) {
  const s = pres.addSlide({ masterName: 'STATEMENT', sectionTitle: section });
  s.addText(answer ? 'ĐÁP ÁN' : 'CÂU HỎI NHANH', { placeholder: 'eyebrow' });
  s.addText('Đồ thị vô hướng liên thông có 10 đỉnh và 12 cạnh. Có bao nhiêu cạnh nằm ngoài cây DFS?', { placeholder: 'title' });
  text(s, [{ t: answer ? '3 cạnh' : '?', size: 60, bold: true, color: 'FFFFFF', head: true, after: 8 },
    { t: answer ? 'Cây DFS có 10 – 1 = 9 cạnh, nên còn 12 – 9 = 3 cạnh ngoài cây. Vì có cạnh ngoài cây, đồ thị có chu trình.' : 'Gợi ý: cây DFS của đồ thị này có bao nhiêu cạnh?', size: 20, color: 'E4EEF8' }], { x: 0.8, y: 3.6, w: 9.5, h: 2.5 });
  s.addNotes(answer ? 'Kết quả không phụ thuộc đỉnh xuất phát hay thứ tự xét đỉnh kề: cây nào trên 10 đỉnh cũng có 9 cạnh.' : 'Cho lớp trả lời nhanh trước khi xem đáp án.');
}
{
  const s = content('Tóm tắt buổi học', 'Thực hành: Bài 5 (tìm kiếm trên đồ thị bằng DFS) và Bài 6 (vận dụng DFS). Demo từng bước trong repo: các thư mục 11, 12, 13 và 14.');
  text(s, ['**DFS** đi sâu hết một hướng rồi quay lui, dùng **đệ quy** hoặc **stack**.', 'Bản đệ quy đánh dấu khi bắt đầu DFS(u); bản stack đánh dấu **khi lấy ra**.', 'Bản stack thêm đỉnh kề **từ lớn đến nhỏ** để cho kết quả giống bản đệ quy.',
    '**Cây DFS** gồm các cạnh (pre[v], v); các khoảng [d, f] lồng nhau hoặc rời nhau.', 'Đồ thị vô hướng: cạnh ngoài cây nối với tổ tiên. Đồ thị có hướng: bốn loại cung.', 'Độ phức tạp: O(V + E) với danh sách kề.'].map(t => ({ t, bullet: true, after: 12 })), { x: MX, y: TOP, w: 6.9, h: 4.8 });
  card(s, [{ t: 'BÀI TẬP VỀ NHÀ', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Lập bảng DFS đệ quy và DFS bằng stack từ **đỉnh 2** cho đồ thị 6 đỉnh trong ví dụ, rồi viết mảng pre.', size: 18 }], { x: 8.0, y: TOP, w: RIGHT - 8.0, h: 2.4 });
  card(s, [{ t: 'TUẦN SAU', size: 12, bold: true, color: C.accent1, after: 8 }, { t: 'Chương 5: đường đi ngắn nhất trên đồ thị, thuật toán Dijkstra.', size: 18 }], { x: 8.0, y: 4.5, w: RIGHT - 8.0, h: 1.6 });
}

const out = path.join(__dirname, '..', 'week-04.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
