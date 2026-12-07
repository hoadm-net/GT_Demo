// Cùng các đồ thị mẫu với chủ đề 08
const PRESETS = [
  {
    name: 'Vô hướng, liên thông',
    directed: false,
    edges: '0 1\n0 2\n1 3\n1 4\n2 4\n2 5\n3 6\n4 6\n5 7\n6 7',
    pos: { 0: [70, 210], 1: [220, 110], 2: [220, 310], 3: [380, 60], 4: [380, 210], 5: [380, 360], 6: [530, 130], 7: [650, 270] },
  },
  {
    name: 'Vô hướng, không liên thông',
    directed: false,
    edges: '0 1\n0 2\n1 2\n1 3\n4 5\n4 6\n7',
    pos: { 0: [90, 210], 1: [230, 100], 2: [230, 320], 3: [370, 100], 4: [480, 210], 5: [620, 110], 6: [620, 310], 7: [370, 360] },
  },
  {
    name: 'Có hướng',
    directed: true,
    edges: '0 1\n0 2\n1 3\n2 1\n2 4\n3 4\n4 3\n4 5\n5 2',
    pos: { 0: [80, 210], 1: [240, 90], 2: [240, 330], 3: [460, 90], 4: [460, 330], 5: [640, 210] },
  },
];

const CODE = [
  'BFS(G, s)',
  '  for each v: dist[v] = ∞; parent[v] = null',
  '  dist[s] = 0; Enqueue(Q, s)',
  '  while Q khác rỗng',
  '    u = Dequeue(Q)',
  '    for each đỉnh v kề với u',
  '      if dist[v] = ∞',
  '        dist[v] = dist[u] + 1; parent[v] = u',
  '        Enqueue(Q, v)',
  ' ',
  'DuongDi(s, t)',
  '  if dist[t] = ∞: return không có đường đi',
  '  path = [t]',
  '  while đầu path khác s',
  '    thêm parent[đầu path] vào đầu path',
  '  return path',
];

const show = x => (x === Infinity ? '∞' : x);

// ---- Giai đoạn 1: BFS tính dist và parent. Giai đoạn 2: lần ngược parent từ t về s ----
// Các đỉnh kề đã có dist được bỏ qua, không tạo bước riêng (xem chi tiết ở chủ đề 08).
function pathSteps(graph, s, t) {
  const adj = graph.adjacency();
  const dist = new Map(graph.vertices.map(v => [v, Infinity]));
  const parent = new Map(graph.vertices.map(v => [v, null]));
  const via = new Map();     // đỉnh v -> cạnh của cây BFS đi vào v
  const queue = [];
  const done = new Set();
  let path = [];
  const steps = [];
  const snap = (line, text, u = null, v = null) => steps.push({
    line, text, u, v,
    dist: new Map(dist), parent: new Map(parent), queue: [...queue], done: new Set(done), path: [...path],
    tree: new Set([...via.values()].map(e => e.id)),
    pathEdges: new Set(path.slice(1).map(x => via.get(x).id)),
  });

  snap(1, `Khởi tạo: dist của mọi đỉnh bằng ∞. Cần tìm đường đi từ ${s} đến ${t}.`);
  dist.set(s, 0);
  queue.push(s);
  snap(2, `dist[${s}] = 0: đỉnh nguồn cách chính nó 0 cạnh. Đưa ${s} vào hàng đợi.`, null, s);

  while (queue.length > 0) {
    const u = queue.shift();
    done.add(u);
    const fresh = adj.get(u).filter(x => dist.get(x.to) === Infinity);
    snap(4, `Lấy ${u} ra khỏi hàng đợi, dist[${u}] = ${dist.get(u)}. ` +
      (fresh.length ? `Các đỉnh kề chưa có dist: ${fresh.map(x => x.to).join(', ')}.` : 'Không có đỉnh kề nào chưa có dist.'), u);
    for (const { to: v, edge } of fresh) {
      dist.set(v, dist.get(u) + 1);
      parent.set(v, u);
      via.set(v, edge);
      queue.push(v);
      snap([7, 8], `dist[${v}] = dist[${u}] + 1 = ${dist.get(v)}, parent[${v}] = ${u}. Đưa ${v} vào hàng đợi.`, u, v);
    }
  }

  snap(3, 'Hàng đợi rỗng, BFS kết thúc. Các cạnh màu xanh tạo thành cây BFS.');
  if (dist.get(t) === Infinity) {
    snap(11, `dist[${t}] = ∞: không có đường đi từ ${s} đến ${t}.`, null, t);
    return steps;
  }
  path = [t];
  snap(12, `Lần ngược từ đỉnh đích ${t}.`, null, t);
  while (path[0] !== s) {
    const x = path[0];
    path.unshift(parent.get(x));
    snap(14, `parent[${x}] = ${path[0]}: thêm ${path[0]} vào đầu đường đi.`, null, x);
  }
  snap(15, `Đường đi ít cạnh nhất từ ${s} đến ${t}: ${path.join(' → ')}, độ dài ${dist.get(t)}.`);
  return steps;
}

// ---- Vị trí theo lớp: mỗi cột là một giá trị dist, các đỉnh không đến được ở cột cuối ----
function layerPositions(dist) {
  const columns = new Map();
  for (const [v, d] of dist) columns.set(d, [...(columns.get(d) ?? []), v]);
  const keys = [...columns.keys()].sort((a, b) => a - b);
  const pos = {};
  keys.forEach((d, i) => {
    const list = columns.get(d);
    list.forEach((v, k) => {
      // Lệch so le để cạnh nối hai đỉnh cùng lớp không bị đỉnh ở giữa che mất
      const shift = list.length > 2 ? (k % 2 ? 22 : -22) : 0;
      pos[v] = [(GraphView.W * (i + 0.5)) / keys.length + shift, (GraphView.H * (k + 0.5)) / list.length];
    });
  });
  return pos;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph, freePos;

function render(step, last) {
  const inQueue = new Set(step.queue);
  const onPath = new Set(step.path);
  view.render({
    vertex: v => v === step.u || onPath.has(v) ? 'current' : inQueue.has(v) ? 'waiting' : step.done.has(v) ? 'done' : '',
    edge: e => step.pathEdges.has(e.id) ? 'current' : step.tree.has(e.id) ? 'tree' : '',
    note: v => show(step.dist.get(v)),
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderChips($('queue'), step.queue, 'waiting');
  renderChips($('path'), step.path, 'current');
  renderVertexTable($('table'), graph.vertices, [
    ['dist', v => show(step.dist.get(v))],
    ['parent', v => step.parent.get(v) ?? '–'],
  ], v => v === step.v ? 'current' : '');
  renderCode($('code'), CODE, step.line);
}

function arrange() {
  view.setGraph(graph, $('layers').checked ? layerPositions(player.steps.at(-1).dist) : freePos);
  player.go(player.index);
}

function start() {
  player.load(pathSteps(graph, $('source').value, $('target').value));
  if ($('layers').checked) arrange();
}

$('source').onchange = $('target').onchange = start;
$('layers').onchange = () => {
  if ($('layers').checked) freePos = Object.fromEntries(view.pos);
  arrange();
};
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('layers').checked = false;
    for (const id of ['source', 'target']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    $('target').selectedIndex = g.vertices.length - 1;
    start();
  },
});
