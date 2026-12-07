// Cùng các đồ thị mẫu với chủ đề 05 và 06 để tiện so sánh
const PRESETS = [
  {
    name: 'Vô hướng', directed: false, edges: '0 1\n0 2\n1 2\n1 3\n3 4',
    pos: { 0: [100, 100], 1: [300, 100], 2: [200, 320], 3: [470, 210], 4: [630, 320] },
  },
  {
    name: 'Có hướng', directed: true, edges: '0 1\n0 2\n1 2\n2 0\n2 3\n4 3',
    pos: { 0: [100, 100], 1: [320, 100], 2: [210, 320], 3: [430, 320], 4: [620, 180] },
  },
  {
    name: 'Vô hướng, có trọng số', directed: false, edges: '0 1 4\n0 2 2\n1 2 1\n1 3 5\n3 4 3',
    pos: { 0: [100, 100], 1: [300, 100], 2: [200, 320], 3: [470, 210], 4: [630, 320] },
  },
  {
    name: 'Có hướng, có trọng số', directed: true, edges: '0 1 4\n0 2 2\n1 3 5\n2 1 1\n2 3 8\n3 0 7',
    pos: { 0: [100, 360], 1: [360, 50], 2: [360, 240], 3: [620, 360] },
  },
];

const CODE = {
  build: () => ['edges = danh sách rỗng', 'for each cạnh đọc được', '  thêm cạnh đó vào cuối edges'],
  neighbors: directed => [
    'for each (x, y) in edges',
    '  if x = u: y kề với u',
    ...(directed ? [] : ['  else if y = u: x kề với u']),
  ],
  hasEdge: directed => [
    'for each (x, y) in edges',
    '  if x = u và y = v: return true',
    ...(directed ? [] : ['  if x = v và y = u: return true']),
    'return false',
  ],
  sort: () => ['sắp xếp edges tăng dần theo w'],
};

// Mỗi bước gồm: rows (các cạnh đang có trong danh sách, theo thứ tự), cur (chỉ số dòng đang xét),
// seen (số dòng đầu đã duyệt xong), hits (các cạnh tìm được), marks (các đỉnh đang hỏi), found (các đỉnh kề tìm được)
const step = (rows, line, text, extra = {}) =>
  ({ rows, line, text, cur: -1, seen: 0, hits: [], marks: [], found: [], ...extra });

const pair = e => `(${e.from}, ${e.to})`;

// ---- Dựng danh sách cạnh: mỗi bước thêm một dòng ----
function buildSteps({ edges, vertices, directed }) {
  const m = edges.length;
  return [
    step([], 0, 'Khởi tạo: danh sách cạnh rỗng.'),
    ...edges.map((e, i) => step(edges.slice(0, i + 1), 2, `Thêm ${pair(e)} vào cuối danh sách.`, { cur: i })),
    step(edges, null, `Xong. Danh sách có ${m} dòng, đúng bằng số ${directed ? 'cung' : 'cạnh'}` +
      `${directed ? '' : ', mỗi cạnh chỉ lưu 1 lần'}. Số đỉnh n = ${vertices.length} phải lưu riêng.`),
  ];
}

// ---- Liệt kê các đỉnh kề với u ----
function neighborSteps({ edges, directed }, u) {
  const hits = [], found = [];
  const snap = (line, text, cur, seen) =>
    step(edges, line, text, { cur, seen, hits: [...hits], marks: [u], found: [...found] });
  const steps = [snap(null, `Cần tìm các đỉnh kề với ${u}: phải duyệt cả danh sách, vì cạnh của ${u} có thể nằm ở bất kỳ dòng nào.`, -1, 0)];
  edges.forEach((e, i) => {
    const v = e.from === u ? e.to : !directed && e.to === u ? e.from : null;
    if (v === null) {
      steps.push(snap(0, `Dòng ${i + 1}: ${pair(e)} không ${directed ? `đi ra từ ${u}` : `chứa ${u}`}, bỏ qua.`, i, i));
      return;
    }
    hits.push(e);
    found.push(v);
    steps.push(snap(e.from === u ? 1 : 2, `Dòng ${i + 1}: ${pair(e)} cho biết ${v} kề với ${u}.`, i, i));
  });
  steps.push(snap(null, (found.length ? `Các đỉnh kề với ${u}: ${found.join(', ')}. ` : `Không có đỉnh nào kề với ${u}. `) +
    `Đã duyệt cả ${edges.length} dòng, còn với danh sách kề chỉ cần duyệt ${found.length} phần tử.`, -1, edges.length));
  return steps;
}

// ---- Kiểm tra có cạnh từ u đến v ----
function hasEdgeSteps({ edges, directed }, u, v) {
  const at = { marks: [u, v] };
  const steps = [step(edges, null, `Có cạnh từ ${u} đến ${v} không? Phải duyệt danh sách từ đầu.`, at)];
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    const forward = e.from === u && e.to === v;
    if (forward || (!directed && e.from === v && e.to === u)) {
      steps.push(step(edges, forward ? 1 : 2, `Dòng ${i + 1}: ${pair(e)} là cạnh cần tìm. Đã duyệt ${i + 1} dòng.`,
        { ...at, cur: i, seen: i, hits: [e] }));
      return steps;
    }
    steps.push(step(edges, 0, `Dòng ${i + 1}: ${pair(e)} không phải cạnh cần tìm, xét tiếp.`, { ...at, cur: i, seen: i }));
  }
  steps.push(step(edges, directed ? 2 : 3, `Đã duyệt hết ${edges.length} dòng: không có cạnh từ ${u} đến ${v}.`,
    { ...at, seen: edges.length }));
  return steps;
}

// ---- Sắp xếp theo trọng số ----
function sortSteps({ edges }) {
  const sorted = [...edges].sort((a, b) => a.weight - b.weight);
  return [
    step(edges, null, 'Danh sách cạnh theo thứ tự nhập.'),
    step(sorted, 0, 'Sau khi sắp xếp tăng dần theo trọng số. Thuật toán Kruskal (tuần 8) bắt đầu bằng đúng bước này.'),
  ];
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(s, last) {
  const cur = s.rows[s.cur];
  const building = $('op').value === 'build';
  view.render({
    vertex: v => s.marks.includes(v) || (building && cur && (v === cur.from || v === cur.to)) ? 'current'
      : s.found.includes(v) ? 'waiting' : '',
    edge: e => e === cur ? 'current' : s.hits.includes(e) || (building && s.rows.includes(e)) ? 'tree' : '',
  });
  $('status').textContent = s.text;
  $('status').className = last ? 'status done' : 'status';

  const weighted = graph.edges.some(e => e.weight !== null);
  const tr = (tag, cells, className = '') => {
    const row = el('tr', '', className);
    row.append(...cells.map((c, i) => el(i === 0 ? 'th' : tag, c)));
    return row;
  };
  $('edge-table').replaceChildren(
    tr('th', ['Dòng', 'u', 'v', ...(weighted ? ['w'] : [])]),
    ...s.rows.map((e, i) => tr('td', [i + 1, e.from, e.to, ...(weighted ? [e.weight ?? '–'] : [])],
      i === s.cur ? 'current' : s.hits.includes(e) ? 'hit' : i < s.seen ? 'seen' : '')),
  );
  renderCode($('code'), CODE[$('op').value](graph.directed), s.line);
}

function start() {
  const op = $('op').value, u = $('u').value, v = $('v').value;
  $('u-field').hidden = op !== 'neighbors' && op !== 'hasEdge';
  $('v-field').hidden = op !== 'hasEdge';
  player.load(op === 'build' ? buildSteps(graph)
    : op === 'neighbors' ? neighborSteps(graph, u)
    : op === 'hasEdge' ? hasEdgeSteps(graph, u, v)
    : sortSteps(graph));
}

$('op').onchange = $('u').onchange = $('v').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  onBuild: g => {
    graph = g;
    for (const id of ['u', 'v']) $(id).replaceChildren(...g.vertices.map(x => new Option(x, x)));
    $('u').selectedIndex = Math.min(1, g.vertices.length - 1);
    $('v').selectedIndex = g.vertices.length - 1;
    // Chỉ sắp xếp được khi mọi cạnh đều có trọng số
    const sortable = g.edges.length > 0 && g.edges.every(e => e.weight !== null);
    $('op-sort').disabled = !sortable;
    if (!sortable && $('op').value === 'sort') $('op').value = 'build';
    start();
  },
});
