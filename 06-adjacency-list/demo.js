// Cùng các đồ thị mẫu với chủ đề 05 để tiện so sánh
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
  build: directed => [
    'for each đỉnh u: adj[u] = danh sách rỗng',
    directed ? 'for each cung (u, v)' : 'for each cạnh {u, v}',
    '  thêm v vào cuối adj[u]',
    ...(directed ? [] : ['  thêm u vào cuối adj[v]']),
  ],
  neighbors: () => ['for each v in adj[u]', '  xử lý v'],
  hasEdge: () => ['for each x in adj[u]', '  if x = v: return true', 'return false'],
};

// Mỗi bước gồm: lists (Map đỉnh -> [{ to, edge }]), row (đỉnh có danh sách đang xét),
// cur (chỉ số phần tử đang xét, -1 nếu không có), seen (số phần tử đầu danh sách đã duyệt xong),
// done (số cạnh đã ghi xong, chỉ dùng khi dựng)

// ---- Dựng danh sách kề: mỗi bước thêm một phần tử ----
function buildSteps(graph) {
  const { vertices, edges, directed } = graph;
  const lists = new Map(vertices.map(v => [v, []]));
  const steps = [];
  const snap = (line, text, done, row = null) => steps.push({
    line, text, done, row, seen: 0,
    cur: row === null ? -1 : lists.get(row).length - 1,
    lists: new Map([...lists].map(([v, list]) => [v, [...list]])),
  });

  snap(0, `Khởi tạo: mỗi đỉnh có một danh sách rỗng, tất cả ${vertices.length} danh sách.`, 0);
  edges.forEach((e, k) => {
    const label = directed ? `Cung (${e.from}, ${e.to})` : `Cạnh {${e.from}, ${e.to}}`;
    lists.get(e.from).push({ to: e.to, edge: e });
    snap(2, `${label}: thêm ${e.to} vào cuối adj[${e.from}].`, k, e.from);
    if (!directed) {
      lists.get(e.to).push({ to: e.from, edge: e });
      snap(3, `Đồ thị vô hướng nên thêm cả ${e.from} vào cuối adj[${e.to}].`, k, e.to);
    }
  });

  const m = edges.length;
  snap(null, directed
    ? `Xong. Mỗi cung xuất hiện đúng 1 lần, nên các danh sách có tổng cộng ${m} phần tử.`
    : `Xong. Mỗi cạnh xuất hiện 2 lần, nên các danh sách có tổng cộng 2 × ${m} = ${2 * m} phần tử.`, m);
  return steps;
}

// ---- Liệt kê các đỉnh kề với u ----
function neighborSteps(lists, u, n) {
  const list = lists.get(u);
  const steps = [{ line: null, text: `Cần liệt kê các đỉnh kề với ${u}: chỉ cần duyệt adj[${u}].`, cur: -1, seen: 0 }];
  list.forEach((x, i) => steps.push({ line: 1, text: `Phần tử thứ ${i + 1}: ${x.to} kề với ${u}.`, cur: i, seen: i }));
  steps.push({
    line: null, cur: -1, seen: list.length,
    text: (list.length ? `Các đỉnh kề với ${u}: ${list.map(x => x.to).join(', ')}. ` : `Không có đỉnh nào kề với ${u}. `) +
      `Đã duyệt ${list.length} phần tử, còn với ma trận kề phải duyệt cả ${n} ô của dòng ${u}.`,
  });
  return steps.map(s => ({ ...s, lists, row: u, done: 0 }));
}

// ---- Kiểm tra có cạnh từ u đến v ----
function hasEdgeSteps(lists, u, v) {
  const list = lists.get(u);
  const steps = [{ line: null, text: `Có cạnh từ ${u} đến ${v} không? Phải tìm ${v} trong adj[${u}].`, cur: -1, seen: 0 }];
  for (let i = 0; i < list.length; i++) {
    const x = list[i].to;
    if (x === v) {
      steps.push({
        line: 1, cur: i, seen: i,
        text: `Phần tử thứ ${i + 1} là ${x}, trùng với ${v}: có cạnh. Đã duyệt ${i + 1} phần tử, còn với ma trận kề chỉ cần đọc 1 ô.`,
      });
      return steps.map(s => ({ ...s, lists, row: u, done: 0 }));
    }
    steps.push({ line: 1, cur: i, seen: i, text: `Phần tử thứ ${i + 1} là ${x}, khác ${v}: xét tiếp.` });
  }
  steps.push({
    line: 2, cur: -1, seen: list.length,
    text: `Đã duyệt hết ${list.length} phần tử của adj[${u}] mà không gặp ${v}: không có cạnh. Với ma trận kề chỉ cần đọc 1 ô.`,
  });
  return steps.map(s => ({ ...s, lists, row: u, done: 0 }));
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const building = $('op').value === 'build';
  const list = step.row === null ? [] : step.lists.get(step.row);
  const cur = list[step.cur];
  const seen = list.slice(0, step.seen);

  view.render({
    vertex: v => v === step.row || v === cur?.to ? 'current' : seen.some(x => x.to === v) ? 'waiting' : '',
    edge: e => e === cur?.edge ? 'current' : building && e.id < step.done ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';

  $('lists').replaceChildren(...graph.vertices.map(v => {
    const row = el('div', '', v === step.row ? 'adj-row active' : 'adj-row');
    const chips = el('div', '', 'chips');
    renderChips(chips, step.lists.get(v).map(x => x.edge.weight === null ? x.to : `(${x.to}, ${x.edge.weight})`));
    if (v === step.row) {
      chips.querySelectorAll('.chip').forEach((chip, i) => {
        if (i === step.cur) chip.classList.add('current');
        else if (i < step.seen) chip.classList.add('waiting');
      });
    }
    row.append(el('span', `adj[${v}]`, 'head'), chips);
    return row;
  }));
  renderCode($('code'), CODE[$('op').value](graph.directed), step.line);
}

function start() {
  const op = $('op').value;
  $('u-field').hidden = op === 'build';
  $('v-field').hidden = op !== 'hasEdge';
  const build = buildSteps(graph);
  const { lists } = build.at(-1);
  const u = $('u').value, v = $('v').value;
  player.load(op === 'build' ? build
    : op === 'neighbors' ? neighborSteps(lists, u, graph.vertices.length)
    : hasEdgeSteps(lists, u, v));
}

function renderMemory() {
  const n = graph.vertices.length, m = graph.edges.length;
  const rows = [
    ['Cách biểu diễn', 'Công thức', 'Đồ thị này'],
    ['Danh sách kề', graph.directed ? 'n danh sách + m phần tử' : 'n danh sách + 2m phần tử',
      `${n} + ${graph.directed ? m : 2 * m} = ${n + (graph.directed ? m : 2 * m)}`],
    ['Ma trận kề', 'n² ô', `${n}² = ${n * n}`],
  ];
  $('memory').replaceChildren(...rows.map((cells, i) => {
    const tr = document.createElement('tr');
    tr.append(...cells.map((c, j) => el(i === 0 || j === 0 ? 'th' : 'td', c)));
    return tr;
  }));
}

$('op').onchange = $('u').onchange = $('v').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  onBuild: g => {
    graph = g;
    for (const id of ['u', 'v']) $(id).replaceChildren(...g.vertices.map(x => new Option(x, x)));
    // Mặc định hỏi về đỉnh thứ hai và đỉnh cuối cùng
    $('u').selectedIndex = Math.min(1, g.vertices.length - 1);
    $('v').selectedIndex = g.vertices.length - 1;
    $('weight-hint').hidden = g.edges.every(e => e.weight === null);
    renderMemory();
    start();
  },
});
