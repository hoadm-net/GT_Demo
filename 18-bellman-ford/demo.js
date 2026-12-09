const CODE = [
  'BellmanFord(G, s)',
  '  for each v: dist[v] = ∞; parent[v] = null',
  '  dist[s] = 0',
  '  lặp n – 1 lượt',
  '    for each cạnh (u, v)',
  '      if dist[u] + w(u, v) < dist[v]',
  '        dist[v] = dist[u] + w(u, v)',
  '        parent[v] = u',
  '    if lượt này không có dist nào giảm: return true',
  '  for each cạnh (u, v)',
  '    if dist[u] + w(u, v) < dist[v]',
  '      return false   // có chu trình âm',
  '  return true',
];

const PRESETS = [
  {
    name: 'Có cạnh âm', directed: true,
    edges: '0 1 6\n0 2 7\n1 3 5\n1 4 -4\n2 3 -3\n3 1 -2\n4 3 7',
    pos: { 0: [70, 210], 1: [270, 80], 2: [270, 340], 3: [500, 340], 4: [630, 80] },
  },
  {
    name: 'Đồ thị làm Dijkstra sai (chủ đề 17)', directed: true,
    edges: '0 1 5\n0 2 2\n1 2 -4\n2 3 1',
    pos: { 0: [90, 210], 1: [330, 80], 2: [330, 340], 3: [600, 340] },
  },
  {
    name: 'Có chu trình âm', directed: true,
    edges: '0 1 4\n1 2 3\n2 3 -6\n3 1 2\n3 4 5',
    pos: { 0: [70, 210], 1: [230, 210], 2: [400, 80], 3: [400, 340], 4: [640, 340] },
  },
  {
    name: 'Thứ tự cạnh xấu nhất', directed: true,
    edges: '4 5 2\n3 4 1\n2 3 3\n1 2 -1\n0 1 4',
    pos: { 0: [60, 210], 1: [180, 210], 2: [300, 210], 3: [420, 210], 4: [540, 210], 5: [660, 210] },
  },
];

const show = x => (x === Infinity ? '∞' : x);
const term = x => (x < 0 ? `(${x})` : x);

// Các cung theo thứ tự xét. Cạnh vô hướng được xét theo cả hai chiều.
function arcList(graph, reverse = false) {
  const arcs = graph.edges.flatMap(e => [
    { u: e.from, v: e.to, w: e.weight, edge: e },
    ...(graph.directed ? [] : [{ u: e.to, v: e.from, w: e.weight, edge: e }]),
  ]);
  return reverse ? arcs.reverse() : arcs;
}

// ---- Thuật toán Bellman–Ford: xét một cung là một bước ----
function bellmanFordSteps(graph, s, arcs) {
  const n = graph.vertices.length;
  const label = new Map(graph.vertices.map(v => [v, { dist: Infinity, parent: null }]));
  const via = new Map();      // v -> cạnh nối parent[v] với v
  const rounds = [];          // nhãn khi hết từng lượt, dòng đầu là lúc khởi tạo
  const steps = [];
  let changed = new Set();
  let pass = 0;               // 1..n – 1, hoặc n khi kiểm tra chu trình âm
  const dist = v => label.get(v).dist;
  const row = () => ({ labels: new Map(label), closed: new Set(), pick: null, changed: new Set(changed) });
  // k: vị trí của cung đang xét trong arcs; arcs.length nếu đã xét hết lượt
  const snap = (line, text, k = -1, more = {}) => steps.push({
    line, text, k, pass, labels: new Map(label), via: new Map(via),
    rounds: [...rounds], live: pass > rounds.length - 1 && pass < n ? row() : null, cycle: null, ...more,
  });
  const finish = (line, text, more) => snap(line, text, arcs.length, { live: null, ...more });

  label.set(s, { dist: 0, parent: null });
  rounds.push(row());
  snap([1, 2], `Khởi tạo: dist[${s}] = 0, các đỉnh khác có dist = ∞. Đồ thị có n = ${n} đỉnh, nên cần tối đa ${n - 1} lượt.`);

  for (pass = 1; pass < n; pass++) {
    changed = new Set();
    arcs.forEach(({ u, v, w, edge }, k) => {
      if (dist(u) === Infinity) {
        snap(5, `Cạnh (${u}, ${v}): dist[${u}] = ∞, chưa đến được ${u} nên bỏ qua.`, k);
        return;
      }
      const next = dist(u) + w;
      const sum = `${dist(u)} + ${term(w)} = ${next}`;
      if (next < dist(v)) {
        const old = dist(v);
        label.set(v, { dist: next, parent: u });
        via.set(v, edge);
        changed.add(v);
        snap([5, 6, 7], `Cạnh (${u}, ${v}): ${sum} < ${show(old)}, nên dist[${v}] = ${next}, parent[${v}] = ${u}.`, k);
      } else {
        snap(5, `Cạnh (${u}, ${v}): ${sum} không nhỏ hơn dist[${v}] = ${dist(v)}, giữ nguyên.`, k);
      }
    });
    rounds.push(row());
    if (changed.size === 0) {
      finish(8, `Lượt ${pass} không có dist nào giảm, nên các lượt sau cũng vậy. Dừng sớm, không có chu trình âm đến được từ ${s}.`);
      return steps;
    }
    snap(8, `Hết lượt ${pass}. Các đỉnh có dist giảm: ${[...changed].sort(Graph.compare).join(', ')}.`, arcs.length);
  }

  // Đã xong n – 1 lượt: nếu vẫn còn cạnh nới lỏng được thì có chu trình âm
  for (const [k, { u, v, w, edge }] of arcs.entries()) {
    if (dist(u) + w < dist(v)) {
      snap([10, 11], `Kiểm tra cạnh (${u}, ${v}): ${dist(u)} + ${term(w)} = ${dist(u) + w} < dist[${v}] = ${dist(v)}. Sau ${n - 1} lượt mà vẫn giảm được!`, k);
      const cycle = negativeCycle(n, label, via, { u, v, edge });
      const path = [...cycle.vertices, cycle.vertices[0]].join(' → ');
      finish(11, `Có chu trình âm đến được từ ${s}: ${path}, tổng trọng số ${cycle.weight}. Không tồn tại đường đi ngắn nhất đến các đỉnh đi tới được từ chu trình này.`, { cycle });
      return steps;
    }
    snap(10, dist(u) === Infinity
      ? `Kiểm tra cạnh (${u}, ${v}): chưa đến được ${u}, bỏ qua.`
      : `Kiểm tra cạnh (${u}, ${v}): ${dist(u)} + ${term(w)} = ${dist(u) + w} không nhỏ hơn dist[${v}] = ${dist(v)}.`, k);
  }
  finish(12, `Không còn cạnh nào nới lỏng được. Không có chu trình âm đến được từ ${s}.`);
  return steps;
}

// Tìm chu trình âm từ một cung (u, v) vẫn nới lỏng được sau n – 1 lượt:
// đi ngược parent n bước để chắc chắn đã vào chu trình, rồi đi hết một vòng.
function negativeCycle(n, label, via, { u, v, edge }) {
  const parent = x => (x === v ? u : label.get(x).parent);
  const edgeTo = x => (x === v ? edge : via.get(x));
  let x = v;
  for (let i = 0; i < n; i++) x = parent(x);
  const vertices = [], edges = [];
  for (let y = x; vertices.length === 0 || y !== x; y = parent(y)) {
    vertices.unshift(y);
    edges.push(edgeTo(y));
  }
  return { vertices, edges, weight: edges.reduce((sum, e) => sum + e.weight, 0) };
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
let arcs;

function render(step, last) {
  const t = $('target').value;
  const n = graph.vertices.length;
  const arc = arcs[step.k];
  const path = last && !step.cycle ? pathTo(step.labels, t) : [];
  const pathEdges = new Set(path.slice(1).map(v => step.via.get(v)));
  const tree = new Set(step.via.values());
  view.render({
    vertex: v => v === arc?.u || v === arc?.v || path.includes(v) || step.cycle?.vertices.includes(v) ? 'current'
      : step.labels.get(v).dist < Infinity ? 'waiting' : '',
    edge: e => step.cycle?.edges.includes(e) ? 'back' : e === arc?.edge || pathEdges.has(e) ? 'current' : tree.has(e) ? 'tree' : '',
    note: v => show(step.labels.get(v).dist),
  });

  $('pass').textContent = step.pass === 0 ? 'Các cạnh theo thứ tự xét'
    : step.pass < n ? `Lượt ${step.pass} / ${n - 1}` : 'Kiểm tra chu trình âm';
  $('arcs').replaceChildren(...arcs.map((a, i) =>
    el('span', `(${a.u}, ${a.v}): ${a.w}`, `chip ${i === step.k ? 'current' : i > step.k ? 'waiting' : ''}`)));

  const rows = step.live ? [...step.rounds, { ...step.live, v: arc?.v }] : step.rounds;
  renderRounds($('rounds'), graph.vertices, rows, { title: 'Lượt', first: 0 });
  renderCode($('code'), CODE, step.line);

  $('status').textContent = !last || step.cycle ? step.text : path.length
    ? `${step.text} Đường đi ngắn nhất đến ${t}: ${path.join(' → ')}, trọng số ${step.labels.get(t).dist}.`
    : `${step.text} Không có đường đi đến ${t}.`;
  $('status').className = `status ${step.cycle ? 'wrong' : last ? 'done' : ''}`;
}

function start() {
  arcs = arcList(graph, $('order').value === 'reverse');
  player.load(bellmanFordSteps(graph, $('source').value, arcs));
}

$('order').onchange = start;
$('source').onchange = start;
$('target').onchange = () => {
  player.pause();
  player.go(player.steps.length - 1);
};
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: checkSignedWeights,
  onBuild: g => {
    graph = g;
    for (const id of ['source', 'target']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    $('target').selectedIndex = g.vertices.length - 1;
    start();
  },
});
