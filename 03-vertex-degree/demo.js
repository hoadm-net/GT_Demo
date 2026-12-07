const CODE_UNDIRECTED = [
  'TinhBac(G)',
  '  for each đỉnh v: deg[v] = 0',
  '  for each cạnh {u, v}',
  '    deg[u] = deg[u] + 1; deg[v] = deg[v] + 1',
  '  return deg',
];
const CODE_DIRECTED = [
  'TinhBac(G)',
  '  for each đỉnh v: out[v] = 0; in[v] = 0',
  '  for each cung (u, v)',
  '    out[u] = out[u] + 1; in[v] = in[v] + 1',
  '  return out, in',
];

const PRESETS = [
  {
    name: 'Vô hướng, có đỉnh treo và đỉnh cô lập',
    directed: false,
    edges: '1 2\n1 3\n2 3\n3 4\n4 5\n6',
    pos: { 1: [100, 100], 2: [100, 320], 3: [270, 210], 4: [430, 210], 5: [590, 110], 6: [590, 320] },
  },
  {
    name: 'Vô hướng, mọi đỉnh đều có bậc lẻ',
    directed: false,
    edges: 'A B\nA C\nA D\nB C\nB D\nC D',
    pos: { A: [360, 60], B: [160, 360], C: [560, 360], D: [360, 250] },
  },
  {
    name: 'Có hướng',
    directed: true,
    edges: 'A B\nA C\nB C\nC A\nC D\nD C\nE A',
    pos: { A: [240, 90], B: [240, 330], C: [430, 210], D: [620, 210], E: [80, 90] },
  },
];

const sum = map => [...map.values()].reduce((a, b) => a + b, 0);

// ---- Thuật toán tính bậc: mỗi bước đếm một cạnh ----
// Vô hướng: bậc của v là out[v] + in[v], nên dùng chung một cách đếm cho cả hai loại đồ thị.
function degreeSteps(graph) {
  const out = new Map(graph.vertices.map(v => [v, 0]));
  const inn = new Map(graph.vertices.map(v => [v, 0]));
  const steps = [];
  const snap = (line, text, counted, edge = null) =>
    steps.push({ line, text, counted, edge, out: new Map(out), in: new Map(inn) });

  snap(1, 'Khởi tạo: chưa đếm cạnh nào nên mọi bậc đều bằng 0.', 0);
  graph.edges.forEach((e, i) => {
    out.set(e.from, out.get(e.from) + 1);
    inn.set(e.to, inn.get(e.to) + 1);
    snap(3, graph.directed
      ? `Cung (${e.from}, ${e.to}): bậc ra của ${e.from} và bậc vào của ${e.to} cùng tăng 1.`
      : `Cạnh {${e.from}, ${e.to}}: bậc của ${e.from} và của ${e.to} cùng tăng 1, nên tổng bậc tăng 2.`,
      i + 1, e);
  });

  const m = graph.edges.length;
  if (graph.directed) {
    snap(4, `Đếm xong. Tổng bậc ra = tổng bậc vào = số cung = ${m}.`, m);
  } else {
    const odd = graph.vertices.filter(v => (out.get(v) + inn.get(v)) % 2 === 1);
    snap(4, `Đếm xong. Tổng bậc = 2 × ${m} = ${2 * m}. ` + (odd.length
      ? `Có ${odd.length} đỉnh bậc lẻ (${odd.join(', ')}), là một số chẵn.`
      : 'Không có đỉnh bậc lẻ nào (0 cũng là số chẵn).'), m);
  }
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const { directed } = graph;
  const deg = v => step.out.get(v) + step.in.get(v);
  const isEnd = v => step.edge !== null && (v === step.edge.from || v === step.edge.to);

  view.render({
    vertex: v => isEnd(v) ? 'current' : last && !directed && deg(v) % 2 === 1 ? 'waiting' : '',
    edge: e => e === step.edge ? 'current' : e.id < step.counted ? 'tree' : '',
    note: v => directed ? `${step.out.get(v)}/${step.in.get(v)}` : deg(v),
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';

  renderVertexTable($('table'), graph.vertices, directed
    ? [['bậc ra', v => step.out.get(v)], ['bậc vào', v => step.in.get(v)]]
    : [['bậc', deg]],
    v => isEnd(v) ? 'current' : '');

  const rows = directed
    ? [['Số cung đã đếm', step.counted], ['Tổng bậc ra', sum(step.out)], ['Tổng bậc vào', sum(step.in)]]
    : [['Số cạnh đã đếm', step.counted], ['2 × số cạnh đã đếm', 2 * step.counted], ['Tổng bậc', sum(step.out) + sum(step.in)]];
  $('sums').replaceChildren(...rows.map(([title, value]) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), el('td', value));
    return tr;
  }));
  renderCode($('code'), directed ? CODE_DIRECTED : CODE_UNDIRECTED, step.line);
}

setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('legend-odd').hidden = g.directed;
    $('note-hint').textContent = g.directed
      ? 'Con số ghi bên mỗi đỉnh là bậc ra/bậc vào.'
      : 'Con số ghi bên mỗi đỉnh là bậc của đỉnh đó.';
    player.load(degreeSteps(g));
  },
});
