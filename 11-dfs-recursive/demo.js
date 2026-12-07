// Cùng các đồ thị mẫu với chủ đề 08 (BFS) để tiện so sánh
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
  'DFS(u)',
  '  visited[u] = true; thăm u',
  '  for each đỉnh v kề với u',
  '    if not visited[v]',
  '      parent[v] = u',
  '      DFS(v)',
  '  kết thúc DFS(u), quay lui',
];

// ---- Thuật toán DFS đệ quy: trả về danh sách các bước để minh họa ----
function dfsSteps(graph, s) {
  const adj = graph.adjacency();
  const visited = new Map(graph.vertices.map(v => [v, false]));
  const parent = new Map(graph.vertices.map(v => [v, null]));
  const frames = [];        // các lời gọi chưa kết thúc: { u, v } với v là đỉnh kề đang xét
  const order = [];
  const done = new Set();   // các đỉnh đã kết thúc lời gọi
  const tree = new Set();
  const steps = [];
  const snap = (line, text, v = null, edge = null) => steps.push({
    line, text, v, edge,
    visited: new Map(visited), parent: new Map(parent), frames: frames.map(f => ({ ...f })),
    order: [...order], done: new Set(done), tree: new Set(tree),
  });

  function dfs(u) {
    const frame = { u, v: null };
    frames.push(frame);
    visited.set(u, true);
    order.push(u);
    snap([0, 1], `Gọi DFS(${u}): đánh dấu và thăm ${u}.`, u);
    for (const { to: v, edge } of adj.get(u)) {
      frame.v = v;
      if (visited.get(v)) {
        snap(3, `Trong DFS(${u}), xét ${v}: đã được thăm nên bỏ qua.`, v, edge.id);
        continue;
      }
      parent.set(v, u);
      tree.add(edge.id);
      snap([3, 4, 5], `Trong DFS(${u}), xét ${v}: chưa được thăm. Tạm dừng DFS(${u}) để gọi DFS(${v}).`, v, edge.id);
      dfs(v);
    }
    frame.v = null;
    done.add(u);
    snap(6, `Đã xét hết các đỉnh kề với ${u}, DFS(${u}) kết thúc. ` + (parent.get(u) === null
      ? 'Đây là lời gọi đầu tiên.'
      : `Quay lui về DFS(${parent.get(u)}).`));
    frames.pop();
  }

  snap(null, `Khởi tạo: chưa đỉnh nào được thăm. Sắp gọi DFS(${s}).`);
  dfs(s);
  const missed = graph.vertices.filter(v => !visited.get(v));
  snap(null, `DFS hoàn tất. Thứ tự thăm: ${order.join(', ')}.` +
    (missed.length ? ` Không đến được từ ${s}: ${missed.join(', ')}.` : ''));
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function renderFrames(frames) {
  $('frames').replaceChildren(...(frames.length ? [...frames].reverse().map(({ u, v }, i) => {
    const box = el('div', '', 'frame');
    box.append(el('b', `DFS(${u})`), el('span', v === null ? '' : i === 0 ? `đang xét v = ${v}` : `đang chờ DFS(${v})`));
    return box;
  }) : [el('span', '(rỗng)', 'empty')]));
}

function render(step, last) {
  const top = step.frames.at(-1)?.u;
  view.render({
    vertex: v => v === top ? 'current' : step.done.has(v) ? 'done' : step.visited.get(v) ? 'waiting' : '',
    edge: e => e.id === step.edge ? 'current' : step.tree.has(e.id) ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderFrames(step.frames);
  renderChips($('order'), step.order);
  renderVertexTable($('table'), graph.vertices, [
    ['visited', v => step.visited.get(v) ? 'T' : 'F'],
    ['parent', v => step.parent.get(v) ?? '–'],
  ], v => v === step.v ? 'current' : '');
  renderCode($('code'), CODE, step.line);
}

function start() {
  player.load(dfsSteps(graph, $('source').value));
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
