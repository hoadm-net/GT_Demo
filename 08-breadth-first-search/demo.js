const CODE = [
  'BFS(G, s)',
  '  for each v: visited[v] = false; pre[v] = -1',
  '  visited[s] = true',
  '  Enqueue(Q, s)',
  '  while Q khác rỗng',
  '    u = Dequeue(Q); viếng thăm u',
  '    for each đỉnh v kề với u',
  '      if not visited[v]',
  '        visited[v] = true; pre[v] = u',
  '        Enqueue(Q, v)',
];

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

// Các cột của bảng theo dõi, theo mẫu giải tay trên lớp
const TRACE_HEAD = ['Lần lặp', 'Xét đỉnh u', 'Queue đầu vòng lặp', 'Các đỉnh v kề u và chưa viếng thăm', 'Các đỉnh đã viếng thăm', 'Queue cuối vòng lặp'];
const list = items => (items.length ? items.join(', ') : '∅');

// ---- Thuật toán BFS: trả về danh sách các bước để minh họa ----
function bfsSteps(graph, s) {
  const adj = graph.adjacency();
  const visited = new Map(graph.vertices.map(v => [v, false]));
  const pre = new Map(graph.vertices.map(v => [v, null]));
  const queue = [];
  const order = [];
  const tree = new Set();   // id các cạnh thuộc cây BFS
  const steps = [];
  const seen = [];     // các đỉnh đã đánh dấu, theo thứ tự đánh dấu
  const trace = [];    // các dòng của bảng theo dõi
  let u = null;

  const snap = (line, text, v = null, edge = null) => steps.push({
    line, text, u, v, edge, trace: trace.map(r => [...r]),
    visited: new Map(visited), pre: new Map(pre),
    queue: [...queue], order: [...order], tree: new Set(tree),
  });

  snap(1, `Khởi tạo: chưa đỉnh nào được viếng thăm. Đỉnh nguồn là ${s}.`);
  visited.set(s, true);
  seen.push(s);
  snap(2, `Đánh dấu đỉnh nguồn ${s}.`, s);
  queue.push(s);
  trace.push(['Kh/tạo', s, s, '-', s, s]);
  snap(3, `Đưa ${s} vào hàng đợi.`, s);

  while (queue.length > 0) {
    u = queue.shift();
    order.push(u);
    const added = [];
    const row = [order.length, u, list(queue), '∅', list(seen), list(queue)];
    trace.push(row);
    snap(5, `Lấy ${u} ra khỏi đầu hàng đợi và viếng thăm ${u}.`);
    for (const { to: v, edge } of adj.get(u)) {
      if (visited.get(v)) {
        snap(7, `Xét ${v} kề với ${u}: ${v} đã được đánh dấu nên bỏ qua.`, v, edge.id);
        continue;
      }
      snap(7, `Xét ${v} kề với ${u}: ${v} chưa được đánh dấu.`, v, edge.id);
      visited.set(v, true);
      pre.set(v, u);
      tree.add(edge.id);
      snap(8, `Đánh dấu ${v} và ghi nhận pre[${v}] = ${u}.`, v, edge.id);
      queue.push(v);
      seen.push(v);
      added.push(v);
      row.splice(3, 3, list(added), list(seen), list(queue));
      snap(9, `Đưa ${v} vào cuối hàng đợi.`, v, edge.id);
    }
  }

  u = null;
  trace.push(['Kết thúc', '', '', '', '', '']);
  const missed = graph.vertices.filter(v => !visited.get(v));
  snap(4, `Hàng đợi rỗng, BFS kết thúc. Thứ tự viếng thăm: ${order.join(', ')}.` +
    (missed.length ? ` Không đến được từ ${s}: ${missed.join(', ')}.` : ''));
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const inQueue = new Set(step.queue);
  const done = new Set(step.order);
  view.render({
    vertex: v => v === step.u ? 'current' : inQueue.has(v) ? 'waiting' : done.has(v) ? 'done' : '',
    edge: e => e.id === step.edge ? 'current' : step.tree.has(e.id) ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderChips($('queue'), step.queue, 'waiting');
  renderChips($('order'), step.order);
  renderVertexTable($('table'), graph.vertices, [
    ['visited', v => step.visited.get(v) ? 'T' : 'F'],
    ['pre', v => step.pre.get(v) ?? -1],
  ], v => v === step.v ? 'current' : '');
  renderTrace($('trace'), TRACE_HEAD, step.trace, last);
  renderCode($('code'), CODE, step.line);
}

function start() {
  player.load(bfsSteps(graph, $('source').value));
}

$('source').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
