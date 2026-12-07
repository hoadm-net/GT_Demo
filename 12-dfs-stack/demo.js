// Cùng các đồ thị mẫu với chủ đề 08 và 11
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

// Ba cách làm. markOnPush: đánh dấu khi đưa vào ngăn xếp (cách sai)
const VARIANTS = {
  same: { descending: true, markOnPush: false },
  ascending: { descending: false, markOnPush: false },
  wrong: { descending: true, markOnPush: true },
};

function pseudocode({ descending, markOnPush }) {
  const loop = `    for each v kề với u, nhãn ${descending ? 'giảm' : 'tăng'} dần`;
  return markOnPush ? [
    'DFS_Sai(G, s)',
    '  visited[v] = false với mọi đỉnh v',
    '  visited[s] = true; Push(S, s)',
    '  while S khác rỗng',
    '    u = Pop(S); thăm u',
    loop,
    '      if not visited[v]',
    '        visited[v] = true; parent[v] = u',
    '        Push(S, v)',
  ] : [
    'DFS(G, s)',
    '  visited[v] = false với mọi đỉnh v',
    '  Push(S, s)',
    '  while S khác rỗng',
    '    u = Pop(S)',
    '    if visited[u]: bỏ qua u, quay lại while',
    '    visited[u] = true; thăm u',
    loop,
    '      if not visited[v]',
    '        parent[v] = u; Push(S, v)',
  ];
}

// Một thứ tự là thứ tự DFS nếu đỉnh tiếp theo luôn kề với đỉnh sâu nhất còn đỉnh kề chưa thăm
function isDfsOrder(adj, order) {
  const seen = new Set([order[0]]);
  const path = [order[0]];
  for (const v of order.slice(1)) {
    while (path.length && adj.get(path.at(-1)).every(x => seen.has(x.to))) path.pop();
    if (!path.length || !adj.get(path.at(-1)).some(x => x.to === v)) return false;
    seen.add(v);
    path.push(v);
  }
  return true;
}

// ---- Thuật toán DFS dùng ngăn xếp ----
function stackDfsSteps(graph, s, { descending, markOnPush }) {
  const adj = graph.adjacency();
  const visited = new Map(graph.vertices.map(v => [v, false]));
  const parent = new Map(graph.vertices.map(v => [v, null]));
  const via = new Map();      // đỉnh v -> cạnh nối parent[v] với v
  const stack = [];           // mỗi phần tử: { v, from }
  const order = [], steps = [];
  let u = null;
  const snap = (line, text) => steps.push({
    line, text, u,
    visited: new Map(visited), parent: new Map(parent), stack: [...stack], order: [...order],
    tree: new Set(order.filter(v => via.has(v)).map(v => via.get(v).id)),
  });

  snap(1, 'Khởi tạo: chưa đỉnh nào được thăm, ngăn xếp rỗng.');
  if (markOnPush) visited.set(s, true);
  stack.push({ v: s, from: null });
  snap(2, `${markOnPush ? `Đánh dấu ${s} và đưa` : 'Đưa'} ${s} vào ngăn xếp.`);

  while (stack.length > 0) {
    u = stack.pop().v;
    if (!markOnPush && visited.get(u)) {
      snap([4, 5], `Lấy ${u} ra khỏi đỉnh ngăn xếp: ${u} đã được thăm nên bỏ qua.`);
      continue;
    }
    visited.set(u, true);
    order.push(u);
    snap(markOnPush ? 4 : [4, 6], `Lấy ${u} ra khỏi đỉnh ngăn xếp${markOnPush ? '' : ', đánh dấu'} và thăm ${u}.`);

    const fresh = adj.get(u).filter(x => !visited.get(x.to));
    if (descending) fresh.reverse();
    for (const { to: v, edge } of fresh) {
      if (markOnPush) visited.set(v, true);
      parent.set(v, u);
      via.set(v, edge);
      stack.push({ v, from: u });
    }
    const names = fresh.map(x => x.to);
    snap(markOnPush ? [5, 6, 7, 8] : [7, 8, 9], names.length
      ? `Đưa các đỉnh kề ${markOnPush ? 'chưa đánh dấu' : 'chưa thăm'} của ${u} vào ngăn xếp: ${names.join(', ')}. Đỉnh ngăn xếp bây giờ là ${names.at(-1)}.`
      : `${u} không còn đỉnh kề nào ${markOnPush ? 'chưa đánh dấu' : 'chưa thăm'}, không đưa thêm gì vào ngăn xếp.`);
  }

  u = null;
  snap(3, `Ngăn xếp rỗng. Thứ tự thăm: ${order.join(', ')}. ` + (isDfsOrder(adj, order)
    ? 'Đây là một thứ tự DFS hợp lệ.'
    : 'Đây KHÔNG phải là thứ tự DFS: có lúc thuật toán bỏ dở một nhánh còn đi sâu được.'));
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

const variant = () => VARIANTS[$('variant').value];

function render(step, last) {
  const done = new Set(step.order);
  const inStack = new Set(step.stack.map(x => x.v));
  view.render({
    vertex: v => v === step.u ? 'current' : done.has(v) ? 'done' : inStack.has(v) ? 'waiting' : '',
    edge: e => step.tree.has(e.id) ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';

  $('stack').replaceChildren(...(step.stack.length ? [...step.stack].reverse().map(({ v, from }) => {
    const stale = done.has(v);
    const box = el('div', '', stale ? 'frame stale' : 'frame');
    box.append(el('b', v), el('span', stale ? 'đã thăm, sẽ bị bỏ qua' : from === null ? 'đỉnh bắt đầu' : `đưa vào khi xét ${from}`));
    return box;
  }) : [el('span', '(rỗng)', 'empty')]));

  renderChips($('order'), step.order);
  renderVertexTable($('table'), graph.vertices, [
    ['visited', v => step.visited.get(v) ? 'T' : 'F'],
    ['parent', v => step.parent.get(v) ?? '–'],
  ], v => v === step.u ? 'current' : '');
  renderCode($('code'), pseudocode(variant()), step.line);
}

function start() {
  player.load(stackDfsSteps(graph, $('source').value, variant()));
}

$('source').onchange = $('variant').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
