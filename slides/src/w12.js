// Tuần 12 – Ôn tập và giải đáp thắc mắc
const path = require('path');
const assert = require('assert');
const { createDeck, makeTools, save, W, MX, TOP } = require('./lib.js');

const FOOT = 'Thuật toán đồ thị · Tuần 12 · Ôn tập cuối kỳ';
const { pres, C } = createDeck({ title: 'Thuật toán đồ thị – Tuần 12: Ôn tập cuối kỳ', footer: FOOT, eyebrow: 'ÔN TẬP CUỐI KỲ', author: 'Đinh Minh Hòa' });
const { text, card, graph, table, code } = makeTools(pres, C);
const RIGHT = W - MX, FULL = RIGHT - MX;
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
const INF = Infinity, TIGHT = [0.02, 0.07, 0.02, 0.07];

// ---- Đồ thị ôn tập A..I của lớp: 9 đỉnh, 17 cạnh (đọc từ hình trong tài liệu ôn tập)
const V = 'ABCDEFGHI'.split('');
const POS = { A: [0, 110], B: [130, 0], C: [340, 0], D: [560, 0], E: [560, 110], F: [340, 220], G: [130, 220], H: [130, 110], I: [340, 110] };
const EDGES = 'A-B-2 A-G-5 A-H-4 B-C-6 B-H-3 B-I-15 C-D-7 C-E-10 C-I-4 D-E-2 E-F-8 E-I-7 F-G-5 F-I-2 G-H-6 G-I-3 H-I-9'.split(' ').map(e => { const [u, v, w] = e.split('-'); return [u, v, +w]; });
const ADJ = Object.fromEntries(V.map(v => [v, []]));
for (const [u, v, w] of EDGES) { ADJ[u].push([v, w]); ADJ[v].push([u, w]); }
for (const v of V) ADJ[v].sort((x, y) => (x[0] < y[0] ? -1 : 1));
const same = (e, u, v) => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u);
const draw = (s, x, y, z, o = {}) => graph(s, POS, EDGES.map(([u, v, w]) => [u, v, { w, ...(o.style ? o.style(u, v) : {}) }]), { x, y, z, r: o.r, kinds: o.kinds, lab: o.lab, dark: o.dark });
const E0 = s => (s.length ? s : '∅');

// ---- Các bảng giải tay theo mẫu của lớp
function bfs(s) {
  const seen = [s], q = [s], rows = [['Kh/tạo', s, s, '-', s, s]];
  for (let k = 1; q.length; k++) {
    const u = q.shift(), start = E0(q.join(', ')), fresh = ADJ[u].map(a => a[0]).filter(v => !seen.includes(v));
    seen.push(...fresh); q.push(...fresh);
    rows.push([String(k), u, start, E0(fresh.join(', ')), seen.join(', '), E0(q.join(', '))]);
  }
  rows.push(['Kết thúc', '', '', '', '', '']);
  return { rows, order: seen };
}
function dfsStack(s) {
  const seen = [], st = [s], rows = [['Kh/tạo', s, '-', '-', '-', s]];
  for (let k = 1; st.length; k++) {
    const u = st.pop(), after = E0(st.join('→'));
    if (seen.includes(u)) { rows.push([String(k), u + ' (*)', after, '-', '-', after]); continue; }
    seen.push(u);
    const push = ADJ[u].map(a => a[0]).filter(v => !seen.includes(v)).reverse();
    st.push(...push);
    rows.push([String(k), u, after, u, E0(push.join(', ')), E0(st.join('→'))]);
  }
  rows.push(['Kết thúc', '', '', '', '', '']);
  return { rows, order: seen };
}
function dijkstra(s) {
  const dist = Object.fromEntries(V.map(v => [v, INF])), pre = Object.fromEntries(V.map(v => [v, '-1'])), done = new Set();
  dist[s] = 0;
  const cell = v => `(${dist[v] === INF ? '∞' : dist[v]},${pre[v]})`;
  const next = () => V.filter(v => !done.has(v) && dist[v] < INF).reduce((m, v) => (m === null || dist[v] < dist[m] ? v : m), null);
  const line = (a, b) => { const m = next(); return [a, b, ...V.map(v => (done.has(v) ? '' : v === m ? { t: cell(v) + '*', bold: true, color: C.accent1 } : cell(v)))]; };
  const rows = [line('Kh/tạo', '/')];
  for (let k = 1, u; (u = next()) !== null; k++) {
    done.add(u);
    for (const [v, w] of ADJ[u]) if (!done.has(v) && dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pre[v] = u; }
    rows.push(line(String(k), u));
  }
  rows.push(['Kết quả', '', ...V.map(v => ({ t: cell(v), bold: true, color: C.text1 }))]);
  return { rows, dist, pre };
}
const join = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1]);
function kruskal() {
  const sorted = [...EDGES].sort((x, y) => x[2] - y[2]), T = [], rows = [], label = Object.fromEntries(V.map(v => [v, v]));
  const pathIn = (u, v, seen = new Set([u])) => { if (u === v) return []; for (let i = 0; i < T.length; i++) for (const [a, b] of [[T[i][0], T[i][1]], [T[i][1], T[i][0]]]) if (a === u && !seen.has(b)) { seen.add(b); const rest = pathIn(b, v, seen); if (rest) return [i + 1, ...rest]; } return null; };
  for (const [u, v, w] of sorted) {
    const name = `(${u}, ${v}, ${w})`;
    if (T.length === V.length - 1) { rows.push([name, '']); continue; }
    if (label[u] === label[v]) { rows.push([name, 'Không chọn vì tạo thành chu trình với các cạnh ' + join(pathIn(u, v).sort((x, y) => x - y).map(i => `(${i})`))]); continue; }
    const old = label[v]; for (const x of V) if (label[x] === old) label[x] = label[u];
    T.push([u, v, w]);
    rows.push([name, { t: `Chọn (${T.length})` + (T.length === V.length - 1 ? `. Đã chọn đủ ${V.length - 1} cạnh nên dừng thuật toán` : ''), bold: true, color: C.accent1 }]);
  }
  return { rows, T, total: T.reduce((a, e) => a + e[2], 0) };
}
function prim(s) {
  const inT = [s], T = [], fmt = e => `(${e[0]},${e[1]},${e[2]})`, rows = [['Khởi tạo', '-', '-', s, '∅']];
  let cand = ADJ[s].map(([v, w]) => [s, v, w]);
  for (let k = 1; inT.length < V.length; k++) {
    const best = cand.reduce((m, e) => (e[2] < m[2] ? e : m)), shown = cand.map(fmt).join('; ');
    T.push(best); inT.push(best[1]);
    rows.push([String(k), shown, { t: fmt(best), bold: true, color: C.accent1 }, inT.join(', '), T.map(fmt).join('; ')]);
    cand = cand.filter(e => e[1] !== best[1]).concat(ADJ[best[1]].filter(([v]) => !inT.includes(v)).map(([v, w]) => [best[1], v, w]));
  }
  return { rows, T, total: T.reduce((a, e) => a + e[2], 0) };
}
function hierholzer(s) {
  const used = new Set(), stack = [s], out = [], rows = [];
  while (stack.length) {
    const u = stack[stack.length - 1], hit = ADJ[u].find(([x]) => !used.has(u + x)), before = stack.join(', ');
    if (hit) { used.add(u + hit[0]); used.add(hit[0] + u); stack.push(hit[0]); rows.push([before, u, hit[0], E0(out.join(', '))]); }
    else { stack.pop(); out.push(u); rows.push([before, u, '-', { t: out.join(', '), bold: true, color: C.accent1 }]); }
  }
  rows.push(['∅', '', '', out.join(', ')]);
  return { rows, result: [...out].reverse() };
}
const flat = r => r.map(c => (typeof c === 'string' ? c : c.t));
const B = bfs('C'), DS = dfsStack('C'), DJ = dijkstra('A'), KR = kruskal(), PR = prim('A'), HZ = hierholzer('A');
const DEG = Object.fromEntries(V.map(v => [v, ADJ[v].length])), ODD = V.filter(v => DEG[v] % 2);
// Đối chiếu với lời giải trong review/README.md của repo (đã kiểm tra bằng các demo)
assert.strictEqual(EDGES.length, 17);
assert.deepStrictEqual(B.rows[3], ['3', 'D', 'E, I, A, H', '∅', 'C, B, D, E, I, A, H', 'E, I, A, H']);
assert.strictEqual(B.order.join(', '), 'C, B, D, E, I, A, H, F, G');
assert.deepStrictEqual(DS.rows[3], ['3', 'A', 'I→E→D→I→H', 'A', 'H, G', 'I→E→D→I→H→H→G']);
assert.deepStrictEqual(DS.rows[12], ['12', 'I (*)', 'I→E→D→I→H→H', '-', '-', 'I→E→D→I→H→H']);
assert.deepStrictEqual(DS.rows[18], ['18', 'I (*)', '∅', '-', '-', '∅']);
assert.strictEqual(DS.order.join(', '), 'C, B, A, G, F, E, D, I, H');
assert.deepStrictEqual(flat(DJ.rows[3]), ['3', 'H', '', '', '(8,B)', '(∞,-1)', '(∞,-1)', '(∞,-1)', '(5,A)*', '', '(13,H)']);
assert.deepStrictEqual(flat(DJ.rows[5]), ['5', 'C', '', '', '', '(15,C)', '(18,C)', '(10,G)', '', '', '(8,G)*']);
assert.deepStrictEqual(flat(DJ.rows[10]), ['Kết quả', '', '(0,-1)', '(2,A)', '(8,B)', '(15,C)', '(15,I)', '(10,G)', '(5,A)', '(4,A)', '(8,G)']);
assert.deepStrictEqual(flat(KR.rows[9]), ['(B, C, 6)', 'Không chọn vì tạo thành chu trình với các cạnh (1), (5), (6) và (7)']);
assert.deepStrictEqual(flat(KR.rows[11]), ['(C, D, 7)', 'Chọn (8). Đã chọn đủ 8 cạnh nên dừng thuật toán']);
assert.deepStrictEqual([KR.total, PR.total], [28, 28]);
assert.deepStrictEqual(flat(PR.rows[3]), ['3', '(A,G,5); (B,C,6); (B,I,15); (H,G,6); (H,I,9)', '(A,G,5)', 'A, B, H, G', '(A,B,2); (B,H,3); (A,G,5)']);
assert.deepStrictEqual(Object.values(DEG), [3, 4, 4, 2, 4, 3, 4, 4, 6]); assert.deepStrictEqual(ODD, ['A', 'F']);
assert.strictEqual(HZ.result.join(' → '), 'A → B → C → D → E → C → I → B → H → A → G → F → E → I → G → H → I → F');
assert.strictEqual(HZ.rows.length, 36);
assert.deepStrictEqual(flat(HZ.rows[14]), ['A, B, C, D, E, C, I, B, H, A, G, F, E, I, F', 'F', '-', 'F']);

// ================= Mở đầu
sec('Mở đầu');
{
  const s = pres.addSlide({ masterName: 'COVER', sectionTitle: section });
  s.addText('THUẬT TOÁN ĐỒ THỊ · TUẦN 12', { placeholder: 'eyebrow' });
  s.addText('Ôn tập cuối kỳ', { placeholder: 'title' });
  s.addText('Cấu trúc đề thi, bài ôn tập đồ thị A đến I và câu hỏi trắc nghiệm', { placeholder: 'subtitle' });
  s.addText('Đinh Minh Hòa', { placeholder: 'author' });
  graph(s, POS, EDGES.map(([u, v]) => [u, v]), { x: 7.6, y: 2.75, z: 1.0, dark: true });
  s.addNotes('Buổi 12, 3 tiết. Buổi này làm lại trọn bộ bài ôn tập của lớp trên đồ thị A đến I, theo đúng mẫu bảng đã dùng trong bài giảng. Dành 20 phút cuối cho giải đáp thắc mắc.');
}
{
  const s = content('Cấu trúc đề thi', 'Theo thông báo nội dung ôn thi của lớp. Nhấn mạnh: không được dùng tài liệu, nên phải thuộc mẫu bảng của từng thuật toán. Cây khung và Hamilton chỉ có thể ra trong phần trắc nghiệm.');
  const w = (FULL - 0.4) / 2;
  card(s, [{ t: 'Phần A. Trắc nghiệm (30%)', size: 22, bold: true, color: C.accent1, head: true, after: 10 }, { t: 'Tất cả các nội dung đã học, **trừ**:', size: 18, after: 8 }, { t: 'Luồng cực đại trong mạng', size: 18, bullet: true, after: 4 }, { t: 'Thuật toán Bellman–Ford', size: 18, bullet: true, after: 4 }, { t: 'Thuật toán Floyd–Warshall', size: 18, bullet: true }], { x: MX, y: TOP, w, h: 3.2 }, { pad: 0.3 });
  card(s, [{ t: 'Phần B. Tự luận (70%)', size: 22, bold: true, color: C.accent3, head: true, after: 10 }, { t: '1. Các phương pháp biểu diễn đồ thị trên máy tính', size: 18, after: 6 }, { t: '2. Thuật toán tìm kiếm trên đồ thị: BFS, DFS', size: 18, after: 6 }, { t: '3. Thuật toán tìm đường đi ngắn nhất: Dijkstra', size: 18, after: 6 }, { t: '4. Thuật toán tìm chu trình, đường đi Euler', size: 18 }], { x: MX + w + 0.4, y: TOP, w, h: 3.2 }, { pad: 0.3 });
  text(s, [{ t: 'Thời gian **90 phút**, làm bài trên giấy. Sinh viên **không được sử dụng tài liệu**.', size: 22, color: C.text1 }], { x: MX, y: 5.4, w: FULL, h: 0.9 });
}
{
  const s = content('Nội dung 11 tuần và đề thi', 'Bảng này để sinh viên biết ưu tiên ôn phần nào. Bốn dòng tô xanh là bốn dạng tự luận, chiếm 70% điểm.');
  const TL = t => ({ t, fill: 'E3F4E7', bold: true, color: C.text1 }), NO = t => ({ t, fill: 'FCE9DF', color: C.text1 });
  table(s, [['Tuần', 'Nội dung', 'Trong đề thi'], ['1', 'Khái niệm về đồ thị', 'Trắc nghiệm'], ['2', 'Biểu diễn đồ thị trên máy tính', TL('Tự luận câu 1, trắc nghiệm')], ['3 – 4', 'BFS và DFS', TL('Tự luận câu 2, trắc nghiệm')], ['5', 'Thuật toán Dijkstra', TL('Tự luận câu 3, trắc nghiệm')],
    ['6', 'Bellman–Ford và Floyd–Warshall', NO('Không thi')], ['7 – 8', 'Cây, cây khung, Kruskal và Prim', 'Trắc nghiệm'], ['9', 'Đồ thị Euler', TL('Tự luận câu 4, trắc nghiệm')], ['10', 'Đồ thị Hamilton', 'Trắc nghiệm'], ['11', 'Luồng cực đại trong mạng', NO('Không thi')]],
    { x: MX, y: TOP - 0.1, w: FULL, colW: [1.3, 6.2, FULL - 7.5], rowH: 0.45 }, { size: 17 });
}

// ================= Tự luận
sec('Phần B. Tự luận');
divider('PHẦN B · TỰ LUẬN', 'Bài ôn tập: đồ thị A đến I', 'Làm lại trọn bộ theo đúng mẫu bảng của lớp');
{
  const s = content('Đồ thị ôn tập', 'Đồ thị trong tài liệu ôn tập của lớp: vô hướng, có trọng số, 9 đỉnh, 17 cạnh. Mọi câu sau đều dùng đồ thị này. Quy ước: các đỉnh và các cạnh được xét theo thứ tự alphabet. Trọng số 17 cạnh được đọc từ hình trong tài liệu, cần đối chiếu với bản gốc.');
  draw(s, MX + 0.5, TOP + 0.5, 1.75, { r: 0.28 });
  text(s, [{ t: 'Đồ thị vô hướng, có trọng số', bullet: true, after: 10 }, { t: '**n = 9** đỉnh, **m = 17** cạnh', bullet: true, after: 10 }, { t: 'Các đỉnh và các cạnh được xét theo **thứ tự alphabet**: A, B, C, …, I', bullet: true }], { x: 8.4, y: TOP + 0.3, w: RIGHT - 8.4, h: 3.4 });
}
{
  const s = content('Câu 1.1: ma trận kề', 'Đồ thị vô hướng nên ma trận đối xứng qua đường chéo chính. Theo quy ước của lớp, ô không có cạnh ghi 0, ô có cạnh ghi trọng số. Cách tự kiểm tra: đếm số ô khác 0, phải bằng 2m = 34.');
  const M = V.map(u => V.map(v => { const e = ADJ[u].find(a => a[0] === v); return e ? { t: String(e[1]), bold: true, color: C.text1, fill: 'E7F1FB' } : '0'; }));
  table(s, [['', ...V], ...V.map((u, i) => [u, ...M[i]])], { x: MX, y: TOP - 0.1, w: 5.6, colW: Array(10).fill(0.56), rowH: 0.44 }, { size: 16, headCol: true, align: 'center' });
  assert.strictEqual(M.flat().filter(c => c !== '0').length, 34);
  draw(s, 7.3, TOP + 0.1, 1.2, { r: 0.24 });
  text(s, [{ t: 'Ô có cạnh ghi **trọng số**, ô không có cạnh ghi **0**.', bullet: true, after: 8 }, { t: 'Đồ thị vô hướng: ma trận **đối xứng** qua đường chéo chính.', bullet: true, after: 8 }, { t: 'Tự kiểm tra: có 2m = **34** ô khác 0.', bullet: true }], { x: 6.9, y: 4.5, w: RIGHT - 6.9, h: 1.9 });
}
{
  const s = content('Câu 1.2 và 1.3: danh sách kề, danh sách cạnh', 'Danh sách kề: mỗi phần tử ghi (v, w). Tự kiểm tra: tổng số phần tử là 2m = 34. Danh sách cạnh: dòng đầu là số cạnh, mỗi cạnh vô hướng chỉ ghi một lần.');
  table(s, [['Đỉnh u', 'Danh sách kề của u, mỗi phần tử là (v, w)'], ...V.map(u => [u, ADJ[u].map(([v, w]) => `(${v}, ${w})`).join(', ')])], { x: MX, y: TOP - 0.1, w: 7.0, colW: [1.2, 5.8], rowH: 0.44 }, { size: 16, headCol: true });
  const L = ['17', ...EDGES.map(e => e.join(' '))];
  code(s, L.slice(0, 9), { x: 8.1, y: TOP - 0.1, w: 1.9, h: 2.5 }, { size: 14 });
  code(s, L.slice(9), { x: 10.2, y: TOP - 0.1, w: 1.9, h: 2.5 }, { size: 14 });
  text(s, [{ t: 'Danh sách cạnh: dòng đầu là **số cạnh**, mỗi dòng sau là một cạnh u v w.', bullet: true, after: 8 }, { t: 'Mỗi cạnh vô hướng chỉ ghi **một lần**.', bullet: true, after: 8 }, { t: 'Danh sách kề có tổng cộng 2m = 34 phần tử.', bullet: true }], { x: 8.1, y: 4.4, w: RIGHT - 8.1, h: 2.0 });
}
{
  const s = content('Câu 2.1: BFS từ đỉnh C', 'Mẫu bảng sáu cột của lớp. Lỗi hay gặp: quên rằng đỉnh được đánh dấu đã viếng thăm ngay khi đưa vào Queue, nên ghi một đỉnh vào Queue hai lần. Thứ tự duyệt: C, B, D, E, I, A, H, F, G.');
  table(s, [['Lần lặp', 'Xét đỉnh u', 'Queue đầu vòng lặp', 'Các đỉnh v kề u và chưa viếng thăm', 'Các đỉnh đã viếng thăm', 'Queue cuối vòng lặp'], ...B.rows.map(r => r.map(c => c || ' '))],
    { x: MX, y: TOP - 0.2, w: FULL, colW: [1.1, 1.2, 2.2, 2.5, 3.2, FULL - 10.2], rowH: 0.33 }, { size: 14, margin: TIGHT });
  text(s, [{ t: 'Thứ tự các đỉnh được duyệt: **' + B.order.join(', ') + '**', size: 18, color: C.text1 }], { x: MX, y: 6.15, w: FULL, h: 0.45 });
}
for (const part of [0, 1]) {
  const s = content(part ? 'Câu 2.2: DFS dùng Stack từ đỉnh C (tiếp theo)' : 'Câu 2.2: DFS dùng Stack từ đỉnh C',
    part ? 'Từ lần lặp 10, mọi đỉnh lấy ra đều đã được viếng thăm, đánh dấu (*) và bỏ qua. Thứ tự duyệt: C, B, A, G, F, E, D, I, H, trùng với DFS đệ quy.' : 'Thêm các đỉnh kề vào Stack theo thứ tự đảo ngược (I, E, D, B) để đỉnh nhỏ nhất theo alphabet nằm trên cùng và được lấy ra trước. Một đỉnh có thể nằm trong Stack nhiều lần; chỉ đánh dấu khi lấy ra.');
  const rows = part ? DS.rows.slice(10) : DS.rows.slice(0, 10);
  table(s, [['Lần lặp', 'u', 'Stack (→ Top) sau khi lấy đỉnh u', 'Đánh dấu đã viếng thăm u', 'Các đỉnh v kề u và chưa viếng thăm', 'Stack (→ Top) sau khi thêm các đỉnh v'], ...rows.map(r => r.map(c => c || ' '))],
    { x: MX, y: TOP - 0.2, w: FULL, colW: [1.0, 0.9, 3.4, 1.5, 2.0, FULL - 8.8], rowH: 0.35 }, { size: 14, margin: TIGHT });
  text(s, part ? [{ t: 'Dấu (*): đỉnh đã được viếng thăm từ trước nên bị bỏ qua. Thứ tự duyệt: **' + DS.order.join(', ') + '**', size: 17, color: C.text1 }]
    : [{ t: 'Thêm các đỉnh v vào Stack theo **thứ tự đảo ngược**, để đỉnh nhỏ nhất theo alphabet được lấy ra trước.', size: 17, color: C.text1 }], { x: MX, y: 6.05, w: FULL, h: 0.5 });
}
{
  const s = content('Câu 3: Dijkstra từ đỉnh A', 'Mỗi ô ghi (dist,pre). Dấu * là đỉnh chưa chọn có dist nhỏ nhất, sẽ là đỉnh min ở bước kế tiếp. Đỉnh đã chọn thì để trống. Bước 4: C và I cùng có dist 8; bước 7: D và E cùng có dist 15. Khi bằng nhau, chọn đỉnh đứng trước theo alphabet.');
  table(s, [['Bước', 'Đỉnh min', ...V.map(v => v + '\n(dist,pre)')], ...DJ.rows.map(r => r.map(c => c || ' '))], { x: MX, y: TOP - 0.2, w: FULL, colW: [1.05, 1.0, ...Array(9).fill((FULL - 2.05) / 9)], rowH: 0.34 }, { size: 14, align: 'center', margin: TIGHT });
  text(s, [{ t: 'Dấu *: đỉnh có dist nhỏ nhất, được chọn làm đỉnh min ở bước kế tiếp. Khi bằng nhau (bước 4 và 7), chọn đỉnh đứng trước theo alphabet.', size: 16 }], { x: MX, y: 6.1, w: FULL, h: 0.55 });
}
{
  const s = content('Câu 3: kết quả và cây đường đi ngắn nhất', 'Đường đi được lần ngược theo pre: ví dụ E có pre là I, I có pre là G, G có pre là A, nên đường đi là A, G, I, E. Cây đường đi ngắn nhất gồm 8 cạnh (pre[v], v).');
  const paths = V.slice(1).map(v => { const p = [v]; while (DJ.pre[p[0]] !== '-1') p.unshift(DJ.pre[p[0]]); return [v, String(DJ.dist[v]), p.join(' → ')]; });
  table(s, [['Đến đỉnh', 'Độ dài', 'Đường đi ngắn nhất từ A'], ...paths], { x: MX, y: TOP - 0.1, w: 5.6, colW: [1.3, 1.1, 3.2], rowH: 0.44 }, { size: 16 });
  draw(s, 6.9, TOP + 0.3, 1.3, { r: 0.25, kinds: { A: 'o' }, style: (u, v) => (DJ.pre[v] === u || DJ.pre[u] === v ? { k: 'b' } : {}) });
  cap(s, 'Cạnh đậm: cây đường đi ngắn nhất từ A, gồm các cạnh (pre[v], v)', 6.7, 4.75, 6.0);
}
{
  const s = content('Câu 4.1: Kruskal (chỉ có thể ra trong trắc nghiệm)', 'Cần chọn n – 1 = 8 cạnh. Các cạnh cùng trọng số xếp theo alphabet. Cây khung nhỏ nhất có tổng trọng số 28. Phần này không nằm trong bốn dạng tự luận nhưng có thể được hỏi trong trắc nghiệm.');
  table(s, [['Bước 1: danh sách cạnh xếp tăng dần', 'Bước 2: lần lượt chọn cạnh không tạo thành chu trình'], ...KR.rows.map(r => r.map(c => c || ' '))], { x: MX, y: TOP - 0.25, w: 8.3, colW: [2.6, 5.7], rowH: 0.262 }, { size: 14, margin: [0.01, 0.07, 0.01, 0.07] });
  draw(s, 9.3, TOP + 0.3, 0.85, { r: 0.2, lab: 0.85, style: (u, v) => (KR.T.some(e => same(e, u, v)) ? { k: 'b' } : {}) });
  cap(s, 'Cạnh đậm: cây khung nhỏ nhất', 9.1, 4.1, 3.7);
  text(s, [{ t: 'Tổng trọng số:', size: 16, after: 4 }, { t: KR.T.map(e => e[2]).join(' + ') + ' = ' + KR.total, size: 17, bold: true, color: C.text1 }], { x: 9.2, y: 4.6, w: RIGHT - 9.2, h: 1.0 });
}
{
  const s = content('Câu 4.2: Prim từ đỉnh A (chỉ có thể ra trong trắc nghiệm)', 'Mỗi cạnh ghi (u,v,w) với u thuộc cây và v ngoài cây. Tổng trọng số 28, bằng kết quả của Kruskal, nhưng cây khác một cạnh: Prim chọn (I, E, 7) còn Kruskal chọn (C, D, 7). Đồ thị có nhiều cây khung nhỏ nhất vì có các cạnh trùng trọng số.');
  table(s, [['Lần lặp', 'Các cạnh được xét', 'Cạnh được chọn', 'Các đỉnh v ∈ T', 'T'], ...PR.rows], { x: MX, y: TOP - 0.2, w: FULL, colW: [0.95, 4.0, 1.25, 2.3, FULL - 8.5], rowH: 0.3 }, { size: 14, margin: TIGHT });
  text(s, [{ t: 'Tổng trọng số: ' + PR.T.map(e => e[2]).join(' + ') + ' = **' + PR.total + '**, bằng kết quả của Kruskal.', size: 17, color: C.text1 }], { x: MX, y: 6.15, w: FULL, h: 0.45 });
}
{
  const s = content('Câu 5.1: G có chu trình, đường đi Euler không', 'Cách trình bày trong bài tự luận: ghi bậc của từng đỉnh, nêu đồ thị liên thông, đếm số đỉnh bậc lẻ rồi kết luận theo định lý. Ở đây có đúng 2 đỉnh bậc lẻ là A và F, nên không có chu trình Euler nhưng có đường đi Euler, bắt đầu ở A hoặc F.');
  table(s, [['Đỉnh', ...V], ['Bậc', ...V.map(v => (DEG[v] % 2 ? { t: String(DEG[v]), bold: true, fill: 'FCE9DF', color: C.text1 } : String(DEG[v])))]], { x: MX, y: TOP - 0.1, w: 6.4, colW: [1.0, ...Array(9).fill(0.6)], rowH: 0.48 }, { size: 17, headCol: true, align: 'center' });
  text(s, [{ t: 'G **liên thông**.', bullet: true, after: 10 }, { t: 'Có **đúng 2 đỉnh bậc lẻ** là A và F; các đỉnh còn lại có bậc chẵn.', bullet: true, after: 10 }, { t: 'G **không có chu trình Euler**, vì có đỉnh bậc lẻ.', bullet: true, after: 10 },
    { t: 'G **có đường đi Euler** (định lý Euler 2): G là đồ thị nửa Euler.', bullet: true, after: 10 }, { t: 'Đường đi bắt đầu tại A hoặc F và kết thúc tại đỉnh còn lại.', bullet: true }], { x: MX, y: 3.1, w: 6.4, h: 3.3 });
  draw(s, 7.6, TOP + 0.5, 1.15, { r: 0.24, kinds: { A: 'o', F: 'o' } });
  cap(s, 'Màu cam: hai đỉnh bậc lẻ', 7.4, 4.7, 5.3);
}
for (const part of [0, 1]) {
  const s = content(part ? 'Câu 5.2: Hierholzer từ đỉnh A (tiếp theo)' : 'Câu 5.2: Hierholzer từ đỉnh A',
    part ? 'Lấy lần lượt từng phần tử từ đỉnh eulerStack (đọc dòng cuối từ phải sang trái) được đường đi Euler qua đủ 17 cạnh: ' + HZ.result.join(', ') + '.' : 'Bắt đầu từ đỉnh bậc lẻ A. Mỗi dòng xét đỉnh u trên cùng của Stack; chọn v nhỏ nhất theo alphabet mà cạnh (u, v) chưa đi qua. Dấu - nghĩa là u hết cạnh, chuyển u sang eulerStack. Lần kẹt đầu tiên là ở F, đỉnh bậc lẻ còn lại.');
  const rows = part ? HZ.rows.slice(18) : HZ.rows.slice(0, 18);
  table(s, [['Stack', 'u', 'v', 'eulerStack'], ...rows.map(r => r.map(c => c || ' '))], { x: MX, y: TOP - 0.3, w: FULL, colW: [5.5, 0.55, 0.55, FULL - 6.6], rowH: 0.258 }, { size: 14, margin: [0.01, 0.07, 0.01, 0.07] });
}
{
  const s = content('Câu 5.2: đường đi Euler tìm được', 'Kiểm tra lại kết quả: dãy có m + 1 = 18 đỉnh, bắt đầu ở A, kết thúc ở F, và mỗi cạnh của đồ thị xuất hiện đúng một lần.');
  text(s, [{ t: 'Lấy lần lượt từng phần tử từ đỉnh eulerStack, được đường đi Euler qua đủ 17 cạnh:', color: C.text1, after: 14 }, { t: HZ.result.join(' → '), size: 24, bold: true, color: C.accent1, after: 18 },
    { t: 'Dãy có m + 1 = **18** đỉnh.', bullet: true, after: 8 }, { t: 'Bắt đầu ở **A**, kết thúc ở **F**: đúng hai đỉnh bậc lẻ.', bullet: true, after: 8 }, { t: 'Mỗi cạnh của đồ thị xuất hiện đúng một lần.', bullet: true }], { x: MX, y: TOP, w: 6.6, h: 4.6 });
  assert.strictEqual(HZ.result.length, 18);
  draw(s, 7.7, TOP + 0.5, 1.15, { r: 0.24, kinds: { A: 'o', F: 'o' } });
}

// ================= Trắc nghiệm
sec('Phần A. Trắc nghiệm');
divider('PHẦN A · TRẮC NGHIỆM', 'Câu hỏi trắc nghiệm mẫu', 'Sáu câu lấy từ bộ 44 câu ôn tập trong repo');
const QUIZ = [
  ['Một đồ thị vô hướng có 10 đỉnh, 3 thành phần liên thông và không có chu trình. Đồ thị có bao nhiêu cạnh?', ['7', '9', '10', '13'], 0, 'Mỗi thành phần là một cây. Rừng n đỉnh, k cây có n – k = 7 cạnh.'],
  ['Cách biểu diễn nào kiểm tra hai đỉnh có kề nhau hay không trong O(1)?', ['Ma trận kề', 'Danh sách kề', 'Danh sách cạnh', 'Cả ba cách'], 0, 'Chỉ cần đọc ô a[u,v]. Hai cách còn lại phải duyệt danh sách.'],
  ['Để kiểm tra cạnh e có phải là cạnh cầu hay không, ta', ['đếm số cạnh kề với e', 'xóa e rồi kiểm tra số thành phần liên thông có tăng không', 'kiểm tra hai đầu của e có bậc 1 không', 'kiểm tra e có trọng số nhỏ nhất không'], 1, 'Theo định nghĩa cạnh cầu.'],
  ['Trong bảng giải Dijkstra, ô (8,B) ở cột C có nghĩa là', ['đường đi ngắn nhất tạm thời từ nguồn đến C dài 8 và đỉnh đứng ngay trước C là B', 'cạnh (B, C) có trọng số 8', 'từ C đến B dài 8', 'C là đỉnh thứ 8 được chọn'], 0, 'Mỗi ô ghi (dist,pre).'],
  ['Trong thuật toán Prim, cạnh (u, v) được chọn ở mỗi lần lặp phải thỏa', ['u và v đều thuộc cây', 'u và v đều không thuộc cây', 'u thuộc cây, v không thuộc cây và trọng số nhỏ nhất', 'có trọng số nhỏ nhất trong toàn bộ đồ thị'], 2, 'Nhờ vậy không bao giờ tạo thành chu trình.'],
  ['Đồ thị có hướng liên thông có chu trình Euler khi và chỉ khi mọi đỉnh có', ['bán bậc vào bằng bán bậc ra', 'bán bậc vào là số chẵn', 'tổng bậc là số chẵn', 'bán bậc ra lớn hơn bán bậc vào'], 0, 'Định lý Euler 3.']];
for (let p = 0; p < QUIZ.length; p += 2) for (const answer of [false, true]) {
  const s = content(`Trắc nghiệm: câu ${p + 1} và ${p + 2}` + (answer ? ' (đáp án)' : ''), answer ? QUIZ.slice(p, p + 2).map((q, i) => `Câu ${p + i + 1}: ${'ABCD'[q[2]]}. ${q[3]}`).join(' ') : 'Cho lớp 2 phút cho mỗi câu, giơ tay chọn phương án rồi mới chuyển sang slide đáp án.');
  const w = (FULL - 0.4) / 2;
  QUIZ.slice(p, p + 2).forEach(([q, opts, ok, why], i) => {
    const x = MX + i * (w + 0.4);
    text(s, [{ t: `**Câu ${p + i + 1}.** ${q}`, size: 19, color: C.text1 }], { x, y: TOP - 0.05, w, h: 1.3 });
    opts.forEach((o, k) => { const hit = answer && k === ok;
      s.addShape(pres.ShapeType.roundRect, { x, y: 3.2 + k * 0.72, w, h: 0.62, rectRadius: 0.06, fill: { color: hit ? 'E3F4E7' : C.background2 }, line: { color: hit ? C.accent3 : C.background2, width: hit ? 1.5 : 0 }, objectName: `Phương án ${'ABCD'[k]} câu ${p + i + 1}` });
      text(s, [{ t: `**${'ABCD'[k]}.** ${o}`, size: 15, color: C.text1 }], { x: x + 0.15, y: 3.2 + k * 0.72 + 0.09, w: w - 0.3, h: 0.5 }); });
    if (answer) text(s, [{ t: `{g:Đáp án ${'ABCD'[ok]}.} ${why}`, size: 15 }], { x, y: 6.1, w, h: 0.55 });
  });
}

// ================= Tổng kết
sec('Tổng kết');
{
  const s = content('Các lỗi thường gặp khi giải tay', 'Đây là các lỗi hay gặp khi chữa bài trên lớp, không phải thang điểm của đề thi. Nhắc sinh viên luôn ghi rõ quy ước thứ tự xét đỉnh (alphabet) ở đầu bài.');
  const w = (FULL - 0.8) / 3;
  [['Biểu diễn đồ thị', ['Quên rằng ma trận của đồ thị vô hướng phải đối xứng.', 'Ghi ∞ thay vì 0 cho ô không có cạnh.', 'Ghi một cạnh vô hướng hai lần trong danh sách cạnh.'], C.accent1],
    ['BFS và DFS', ['BFS: đưa một đỉnh vào Queue hai lần.', 'DFS dùng Stack: thêm đỉnh kề theo thứ tự xuôi nên kết quả sai thứ tự alphabet.', 'Thiếu dòng Kh/tạo hoặc dòng Kết thúc.'], C.accent3],
    ['Dijkstra và Euler', ['Dijkstra: quên cộng dist[u] khi cập nhật, hoặc thiếu dấu *.', 'Euler: không kiểm tra bậc trước khi tìm.', 'Đường đi Euler: xuất phát từ đỉnh bậc chẵn.'], C.accent2]]
    .forEach(([h, items, col], i) => card(s, [{ t: h, size: 20, bold: true, color: col, head: true, after: 10 }, ...items.map(t => ({ t, size: 16, bullet: true, after: 8 }))], { x: MX + i * (w + 0.4), y: TOP, w, h: 3.6 }, { pad: 0.28 }));
  text(s, [{ t: 'Trước khi nộp bài: đối chiếu dòng cuối của mỗi bảng với hình vẽ, và ghi rõ kết quả (thứ tự duyệt, đường đi, độ dài).', size: 18, color: C.text1 }], { x: MX, y: 5.75, w: FULL, h: 0.8 });
}
{
  const s = content('Tài liệu tự ôn', 'Bộ câu hỏi và đề thi thử nằm trong thư mục review của repo. Các câu trắc nghiệm do giảng viên tự soạn theo nội dung ôn thi, không phải câu hỏi của đề chính thức. 20 phút cuối buổi: giải đáp thắc mắc.');
  const w = (FULL - 0.8) / 3;
  [['Bộ câu hỏi ôn tập', '44 câu trắc nghiệm có đáp án và giải thích, cùng lời giải đầy đủ của bài ôn tập đồ thị A đến I.', 'review/README.md', C.accent1],
    ['Đề thi thử', '90 phút, không dùng tài liệu: 12 câu trắc nghiệm và 4 câu tự luận, có đáp án.', 'review/mock-exam.md', C.accent3],
    ['Demo từng bước', 'Nhập đồ thị A đến I vào các demo BFS, DFS, Dijkstra, Euler để đối chiếu từng dòng của bảng.', 'github.com/hoadm-net/GT_Demo', C.accent2]]
    .forEach(([h, t, link, col], i) => card(s, [{ t: h, size: 22, bold: true, color: col, head: true, after: 10 }, { t, size: 17, after: 12 }, { t: link, size: 14, bold: true, color: C.text1 }], { x: MX + i * (w + 0.4), y: TOP, w, h: 3.0 }, { pad: 0.28 }));
  text(s, [{ t: 'Cách ôn: tự làm từng câu trên giấy, đúng mẫu bảng, rồi mới mở lời giải. Chúc các bạn thi tốt.', size: 22, color: C.text1 }], { x: MX, y: 5.3, w: FULL, h: 1.0 });
}

const out = path.join(__dirname, '..', 'week-12.pptx');
save(pres, out).then(() => console.log('Đã ghi', out));
