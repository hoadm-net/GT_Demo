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

const show = x => (x === Infinity ? '∞' : String(x).replace('-', '−'));

// weighted: ghi trọng số thay cho 1; blank: giá trị của ô không có cạnh (0 hoặc Infinity)
function pseudocode(directed, weighted, blank) {
  const a = blank === Infinity ? 'w' : 'a';
  const value = weighted ? 'trọng số của cạnh' : '1';
  return [
    blank === Infinity
      ? 'for each i, j: w[i][j] = 0 nếu i = j, ngược lại ∞'
      : 'for each i, j: a[i][j] = 0',
    directed ? 'for each cung (u, v)' : 'for each cạnh {u, v}',
    `  ${a}[u][v] = ${value}`,
    ...(directed ? [] : [`  ${a}[v][u] = ${value}`]),
  ];
}

// ---- Dựng ma trận: mỗi bước ghi một ô ----
function matrixSteps(graph, weighted, blank) {
  const { vertices, edges, directed } = graph;
  const index = new Map(vertices.map((v, i) => [v, i]));
  const name = blank === Infinity ? 'w' : 'a';
  const matrix = vertices.map((_, i) => vertices.map((_, j) => (i === j ? 0 : blank)));
  const steps = [];
  const snap = (line, text, done, edge = null, cell = null) =>
    steps.push({ line, text, done, edge, cell, matrix: matrix.map(r => [...r]) });

  snap(0, blank === Infinity
    ? 'Khởi tạo: đường chéo bằng 0, mọi ô khác bằng ∞ vì chưa có cạnh nào.'
    : 'Khởi tạo: mọi ô bằng 0 vì chưa có cạnh nào.', 0);

  edges.forEach((e, k) => {
    const u = index.get(e.from), v = index.get(e.to);
    const value = weighted ? e.weight : 1;
    const label = directed ? `Cung (${e.from}, ${e.to})` : `Cạnh {${e.from}, ${e.to}}`;
    matrix[u][v] = value;
    snap(2, `${label}: ghi ${name}[${e.from}][${e.to}] = ${show(value)}.`, k, e, [u, v]);
    if (!directed) {
      matrix[v][u] = value;
      snap(3, `Đồ thị vô hướng nên ghi thêm ô đối xứng ${name}[${e.to}][${e.from}] = ${show(value)}.`, k, e, [v, u]);
    }
  });

  const n = vertices.length, m = edges.length;
  const used = directed ? m : 2 * m;
  snap(null, `Xong. Ma trận có ${n} × ${n} = ${n * n} ô, trong đó ${used} ô ứng với ${m} ${directed ? 'cung' : 'cạnh'}. ` +
    (directed ? 'Ma trận của đồ thị có hướng có thể không đối xứng.' : 'Ma trận đối xứng qua đường chéo chính.'), m);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

const isWeighted = () => $('kind').value !== 'adjacency';
const blankValue = () => ($('kind').value === 'weight' ? Infinity : 0);
// Cạnh đi từ u đến v (hoặc nối u và v nếu vô hướng)
const findEdge = (u, v) => graph.edges.find(e =>
  (e.from === u && e.to === v) || (!graph.directed && e.from === v && e.to === u));

// cellClass(i, j): class thêm vào ô; scanRow: dòng đang được quét
function renderMatrix(matrix, cellClass, scanRow = -1) {
  const blank = blankValue();
  const head = document.createElement('thead');
  const body = document.createElement('tbody');
  const top = document.createElement('tr');
  top.append(el('th', 'u \\ v'), ...graph.vertices.map(v => el('th', v)));
  head.append(top);
  matrix.forEach((values, i) => {
    const tr = document.createElement('tr');
    tr.append(el('th', graph.vertices[i], i === scanRow ? 'scan' : ''), ...values.map((x, j) => {
      const base = i === j || x === blank ? 'blank' : 'filled';
      return el('td', show(x), `${base} ${i === scanRow ? 'scan' : ''} ${cellClass(i, j)}`);
    }));
    body.append(tr);
  });
  $('matrix').replaceChildren(head, body);
}

function render(step, last) {
  view.render({
    vertex: v => step.edge && (v === step.edge.from || v === step.edge.to) ? 'current' : '',
    edge: e => e === step.edge ? 'current' : e.id < step.done ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderMatrix(step.matrix, (i, j) => step.cell && step.cell[0] === i && step.cell[1] === j ? 'current' : '');
  renderCode($('code'), pseudocode(graph.directed, isWeighted(), blankValue()), step.line);
}

// Tra cứu trên ma trận đã dựng xong. j = null: tra cứu cả dòng i.
function lookup(i, j) {
  player.pause();
  player.go(player.steps.length - 1);
  const { matrix } = player.steps.at(-1);
  const { vertices, directed } = graph;
  const name = blankValue() === Infinity ? 'w' : 'a';
  const u = vertices[i];
  $('status').className = 'status';

  if (j === null) {
    const near = vertices.filter(v => findEdge(u, v));
    $('status').textContent = `Tìm các đỉnh kề với ${u}: phải duyệt cả ${vertices.length} ô của dòng ${u}, tốn O(n). ` +
      (near.length ? `Kết quả: ${near.join(', ')}.` : 'Kết quả: không có đỉnh nào.');
    view.render({
      vertex: v => v === u ? 'current' : near.includes(v) ? 'waiting' : '',
      edge: e => near.some(v => findEdge(u, v) === e) ? 'current' : '',
    });
    renderMatrix(matrix, () => '', i);
    return;
  }

  const v = vertices[j];
  const edge = findEdge(u, v);
  const cell = `${name}[${u}][${v}] = ${show(matrix[i][j])}`;
  $('status').textContent = i === j
    ? `${cell}: ô trên đường chéo chính, bằng 0 ${blankValue() === Infinity ? 'theo quy ước' : 'vì đồ thị không có khuyên'}.`
    : `${cell}: ${edge ? 'có' : 'không có'} ${directed ? `cung từ ${u} đến ${v}` : `cạnh nối ${u} và ${v}`}. Chỉ cần đọc 1 ô, tốn O(1).`;
  view.render({
    vertex: x => x === u || x === v ? 'current' : '',
    edge: e => e === edge ? 'current' : '',
  });
  renderMatrix(matrix, (r, c) => r === i && c === j ? 'current' : '');
}

$('matrix').onclick = ev => {
  const cell = ev.target.closest('tbody th, tbody td');
  if (!cell) return;
  lookup(cell.parentElement.sectionRowIndex, cell.cellIndex === 0 ? null : cell.cellIndex - 1);
};

function start() {
  $('matrix-title').textContent = $('kind').value === 'weight' ? 'Ma trận trọng số w' : isWeighted() ? 'Ma trận kề a (có trọng số)' : 'Ma trận kề a';
  player.load(matrixSteps(graph, isWeighted(), blankValue()));
}

$('kind').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  onBuild: g => {
    graph = g;
    // Chỉ dựng ma trận trọng số khi mọi cạnh đều có trọng số
    const ok = g.edges.length > 0 && g.edges.every(e => e.weight !== null);
    $('kind').value = ok ? 'weighted' : 'adjacency';
    $('kind').disabled = !ok;
    $('kind-hint').hidden = ok;
    start();
  },
});
