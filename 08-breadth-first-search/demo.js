const CODE = [
  'BFS(G, s)',
  '  for each v: visited[v] = false; parent[v] = null',
  '  visited[s] = true',
  '  Enqueue(Q, s)',
  '  while Q khác rỗng',
  '    u = Dequeue(Q); thăm u',
  '    for each đỉnh v kề với u',
  '      if not visited[v]',
  '        visited[v] = true; parent[v] = u',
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

// ---- Thuật toán BFS: trả về danh sách các bước để minh họa ----
function bfsSteps(graph, s) {
  const adj = graph.adjacency();
  const visited = new Map(graph.vertices.map(v => [v, false]));
  const parent = new Map(graph.vertices.map(v => [v, null]));
  const queue = [];
  const order = [];
  const tree = new Set();   // id các cạnh thuộc cây BFS
  const steps = [];
  let u = null;

  const snap = (line, text, v = null, edge = null) => steps.push({
    line, text, u, v, edge,
    visited: new Map(visited), parent: new Map(parent),
    queue: [...queue], order: [...order], tree: new Set(tree),
  });

  snap(1, `Khởi tạo: chưa đỉnh nào được thăm. Đỉnh nguồn là ${s}.`);
  visited.set(s, true);
  snap(2, `Đánh dấu đỉnh nguồn ${s}.`, s);
  queue.push(s);
  snap(3, `Đưa ${s} vào hàng đợi.`, s);

  while (queue.length > 0) {
    u = queue.shift();
    order.push(u);
    snap(5, `Lấy ${u} ra khỏi đầu hàng đợi và thăm ${u}.`);
    for (const { to: v, edge } of adj.get(u)) {
      if (visited.get(v)) {
        snap(7, `Xét ${v} kề với ${u}: ${v} đã được đánh dấu nên bỏ qua.`, v, edge.id);
        continue;
      }
      snap(7, `Xét ${v} kề với ${u}: ${v} chưa được đánh dấu.`, v, edge.id);
      visited.set(v, true);
      parent.set(v, u);
      tree.add(edge.id);
      snap(8, `Đánh dấu ${v} và ghi nhận parent[${v}] = ${u}.`, v, edge.id);
      queue.push(v);
      snap(9, `Đưa ${v} vào cuối hàng đợi.`, v, edge.id);
    }
  }

  u = null;
  const missed = graph.vertices.filter(v => !visited.get(v));
  snap(4, `Hàng đợi rỗng, BFS kết thúc. Thứ tự thăm: ${order.join(', ')}.` +
    (missed.length ? ` Không đến được từ ${s}: ${missed.join(', ')}.` : ''));
  return steps;
}

// ---- Giao diện ----
const $ = id => document.getElementById(id);
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function el(tag, text, className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function renderChips(box, items, className) {
  box.replaceChildren(...(items.length
    ? items.map(v => el('span', v, `chip ${className}`))
    : [el('span', '(rỗng)', 'empty')]));
}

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
  renderChips($('order'), step.order, '');

  const row = (title, cell) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), ...graph.vertices.map(cell));
    return tr;
  };
  const mark = v => (v === step.v ? 'current' : '');
  $('table').replaceChildren(
    row('v', v => el('th', v)),
    row('visited', v => el('td', step.visited.get(v) ? 'T' : 'F', mark(v))),
    row('parent', v => el('td', step.parent.get(v) ?? '–', mark(v))),
  );
  [...$('code').children].forEach((line, i) => line.classList.toggle('active', i === step.line));
}

function start() {
  player.load(bfsSteps(graph, $('source').value));
}

function build(positions) {
  try {
    graph = Graph.parse($('edges').value, $('directed').checked);
  } catch (err) {
    $('error').textContent = err.message;
    return;
  }
  $('error').textContent = '';
  $('source').replaceChildren(...graph.vertices.map(v => new Option(v, v)));
  view.setGraph(graph, positions);
  start();
}

function loadPreset() {
  const p = PRESETS[$('preset').value];
  $('edges').value = p.edges;
  $('directed').checked = p.directed;
  build(p.pos);
}

$('code').append(...CODE.map(line => el('div', line)));
$('preset').append(...PRESETS.map((p, i) => new Option(p.name, i)));
$('preset').onchange = loadPreset;
$('source').onchange = start;
// Giữ nguyên vị trí các đỉnh nếu tập đỉnh không có đỉnh mới
$('apply').onclick = () => build(Object.fromEntries(view.pos));
loadPreset();
