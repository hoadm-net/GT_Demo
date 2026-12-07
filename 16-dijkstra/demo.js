const CODE = [
  'Dijkstra(G, s)',
  '  for each v: dist[v] = ∞; parent[v] = null',
  '  dist[s] = 0; chưa chốt đỉnh nào',
  '  while còn đỉnh chưa chốt',
  '    u = đỉnh chưa chốt có dist nhỏ nhất',
  '    if dist[u] = ∞: dừng',
  '    chốt u',
  '    for each đỉnh v kề với u, v chưa chốt',
  '      if dist[u] + w(u, v) < dist[v]',
  '        dist[v] = dist[u] + w(u, v)',
  '        parent[v] = u',
];

const PRESETS = [
  {
    name: 'Có hướng, đồ thị của chủ đề 15', directed: true,
    edges: '0 1 4\n0 2 2\n1 3 5\n2 1 1\n2 3 8\n2 4 7\n3 4 2\n3 5 6\n4 5 3',
    pos: { 0: [70, 210], 1: [230, 80], 2: [230, 340], 3: [450, 80], 4: [450, 340], 5: [650, 210] },
  },
  {
    name: 'Vô hướng', directed: false,
    edges: 'A B 7\nA C 3\nB C 1\nB D 2\nB E 6\nC D 8\nD E 3\nD F 9\nE F 4',
    pos: { A: [70, 210], B: [230, 80], C: [230, 340], D: [450, 340], E: [450, 80], F: [650, 210] },
  },
  {
    name: 'Có hướng, có đỉnh không đến được', directed: true,
    edges: '0 1 3\n0 2 1\n1 3 2\n2 1 1\n4 3 1\n4 5 2',
    pos: { 0: [80, 210], 1: [250, 90], 2: [250, 330], 3: [430, 90], 4: [610, 90], 5: [610, 330] },
  },
];

const show = x => (x === Infinity ? '∞' : x);

// ---- Thuật toán Dijkstra: chốt một đỉnh hoặc nới lỏng một cạnh là một bước ----
function dijkstraSteps(graph, s) {
  const adj = graph.adjacency();
  const label = new Map(graph.vertices.map(v => [v, { dist: Infinity, parent: null }]));
  const via = new Map();      // v -> cạnh nối parent[v] với v
  const done = new Set();
  const rounds = [];          // các vòng đã xong: { labels, closed, pick }
  const steps = [];
  let changed = new Set();    // các đỉnh có dist giảm trong vòng hiện tại
  const dist = v => label.get(v).dist;
  const snap = (line, text, u = null, v = null, edge = null) => steps.push({
    line, text, u, v, edge, labels: new Map(label), done: new Set(done), via: new Map(via),
    rounds: [...rounds], changed: new Set(changed),
  });

  snap(1, 'Khởi tạo: dist của mọi đỉnh bằng ∞.');
  label.set(s, { dist: 0, parent: null });
  snap(2, `Đỉnh nguồn ${s} có dist = 0.`, null, s);

  while (done.size < graph.vertices.length) {
    const open = graph.vertices.filter(v => !done.has(v));
    const u = open.reduce((a, b) => (dist(b) < dist(a) ? b : a));   // bằng nhau thì chọn nhãn nhỏ hơn
    if (dist(u) === Infinity) {
      snap([4, 5], `Các đỉnh còn lại (${open.join(', ')}) đều có dist = ∞: không đến được từ ${s}. Dừng thuật toán.`);
      break;
    }
    const reached = open.filter(v => dist(v) < Infinity).map(v => `${v}: ${dist(v)}`);
    rounds.push({ labels: new Map(label), closed: new Set(done), pick: u });
    done.add(u);
    changed = new Set();
    snap([4, 6], `Các đỉnh chưa chốt đã có dist: ${reached.join(', ')}. Chọn ${u} có dist nhỏ nhất và chốt dist[${u}] = ${dist(u)}.`, u);

    for (const { to: v, edge } of adj.get(u)) {
      if (done.has(v)) continue;
      const next = dist(u) + edge.weight;
      const sum = `${dist(u)} + ${edge.weight} = ${next}`;
      if (next < dist(v)) {
        const old = dist(v);
        label.set(v, { dist: next, parent: u });
        via.set(v, edge);
        changed.add(v);
        snap([8, 9, 10], `Nới lỏng (${u}, ${v}): ${sum} < ${show(old)}, nên dist[${v}] = ${next}, parent[${v}] = ${u}.`, u, v, edge);
      } else {
        snap(8, `Nới lỏng (${u}, ${v}): ${sum} không nhỏ hơn dist[${v}] = ${dist(v)}, giữ nguyên.`, u, v, edge);
      }
    }
  }
  snap(null, 'Dijkstra kết thúc.');
  return steps;
}

function pathTo(labels, t) {
  const path = [];
  if (labels.get(t).dist === Infinity) return path;
  for (let v = t; v !== null; v = labels.get(v).parent) path.unshift(v);
  return path;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function renderRounds(step, last) {
  const cell = (v, labels, closed, pick, changed) => {
    if (closed.has(v)) return el('td', '–', 'closed');
    const { dist, parent } = labels.get(v);
    const text = show(dist) + (parent === null ? '' : ` (${parent})`) + (v === pick ? ' *' : '');
    return el('td', text, v === pick ? 'picked' : v === changed.v ? 'current' : changed.set.has(v) ? 'changed' : '');
  };
  const row = (title, cells) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), ...cells);
    return tr;
  };
  const none = { v: null, set: new Set() };
  const rows = step.rounds.map((r, i) => row(i + 1, graph.vertices.map(v => cell(v, r.labels, r.closed, r.pick, none))));
  // Dòng đang cập nhật: nhãn sẽ dùng để chọn đỉnh ở vòng kế tiếp
  if (!last && step.done.size < graph.vertices.length) {
    rows.push(row(step.rounds.length + 1, graph.vertices.map(v =>
      cell(v, step.labels, step.done, null, { v: step.v, set: step.changed }))));
  }
  $('rounds').replaceChildren(row('Vòng', graph.vertices.map(v => el('th', v))), ...rows);
}

function render(step, last) {
  const t = $('target').value;
  const path = last ? pathTo(step.labels, t) : [];
  const pathEdges = new Set(path.slice(1).map(v => step.via.get(v)));
  const tree = new Set([...step.done].map(v => step.via.get(v)));
  view.render({
    vertex: v => v === step.u || path.includes(v) ? 'current' : step.done.has(v) ? 'done'
      : step.labels.get(v).dist < Infinity ? 'waiting' : '',
    edge: e => e === step.edge || pathEdges.has(e) ? 'current' : tree.has(e) ? 'tree' : '',
    note: v => show(step.labels.get(v).dist),
  });
  $('status').textContent = !last ? step.text : path.length
    ? `${step.text} Đường đi ngắn nhất đến ${t}: ${path.join(' → ')}, trọng số ${step.labels.get(t).dist}.`
    : `${step.text} Không có đường đi đến ${t}.`;
  $('status').className = last ? 'status done' : 'status';
  renderRounds(step, last);
  renderCode($('code'), CODE, step.line);
}

function start() {
  player.load(dijkstraSteps(graph, $('source').value));
}

$('source').onchange = start;
$('target').onchange = () => {
  player.pause();
  player.go(player.steps.length - 1);
};
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: g => {
    const bad = g.edges.find(e => e.weight === null || e.weight < 0);
    if (!bad) return null;
    return bad.weight === null
      ? `Cạnh ${bad.from} – ${bad.to} chưa có trọng số.`
      : `Cạnh ${bad.from} – ${bad.to} có trọng số âm. Dijkstra chỉ dùng cho trọng số không âm.`;
  },
  onBuild: g => {
    graph = g;
    for (const id of ['source', 'target']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    $('target').selectedIndex = g.vertices.length - 1;
    start();
  },
});
