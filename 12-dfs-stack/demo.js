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
    '    u = Pop(S); viếng thăm u',
    loop,
    '      if not visited[v]',
    '        visited[v] = true; pre[v] = u',
    '        Push(S, v)',
  ] : [
    'DFS(G, s)',
    '  visited[v] = false với mọi đỉnh v',
    '  Push(S, s)',
    '  while S khác rỗng',
    '    u = Pop(S)',
    '    if visited[u]: bỏ qua u, quay lại while',
    '    visited[u] = true; viếng thăm u',
    loop,
    '      if not visited[v]',
    '        pre[v] = u; Push(S, v)',
  ];
}

// Một thứ tự là thứ tự DFS nếu đỉnh tiếp theo luôn kề với đỉnh sâu nhất còn đỉnh kề chưa viếng thăm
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

// Các cột của bảng theo dõi, theo mẫu giải tay trên lớp
const TRACE_HEAD = ['Lần lặp', 'u', 'Stack (→ Top) sau khi lấy đỉnh u', 'Đánh dấu đã viếng thăm u', 'Các đỉnh v kề u và chưa viếng thăm', 'Stack (→ Top) sau khi thêm các đỉnh v'];

// ---- Thuật toán DFS dùng ngăn xếp ----
function stackDfsSteps(graph, s, { descending, markOnPush }) {
  const adj = graph.adjacency();
  const visited = new Map(graph.vertices.map(v => [v, false]));
  const pre = new Map(graph.vertices.map(v => [v, null]));
  const via = new Map();      // đỉnh v -> cạnh nối pre[v] với v
  const stack = [];           // mỗi phần tử: { v, from }
  const order = [], steps = [];
  let u = null;
  const trace = [];           // các dòng của bảng theo dõi
  const show = () => (stack.length ? stack.map(x => x.v).join('→') : '∅');
  const snap = (line, text) => steps.push({
    line, text, u, trace: trace.map(r => [...r]),
    visited: new Map(visited), pre: new Map(pre), stack: [...stack], order: [...order],
    tree: new Set(order.filter(v => via.has(v)).map(v => via.get(v).id)),
  });

  snap(1, 'Khởi tạo: chưa đỉnh nào được viếng thăm, ngăn xếp rỗng.');
  if (markOnPush) visited.set(s, true);
  stack.push({ v: s, from: null });
  trace.push(['Kh/tạo', s, '-', '-', '-', s]);
  snap(2, `${markOnPush ? `Đánh dấu ${s} và đưa` : 'Đưa'} ${s} vào ngăn xếp.`);

  while (stack.length > 0) {
    u = stack.pop().v;
    const row = [trace.length, u, show(), '-', '-', show()];
    trace.push(row);
    if (!markOnPush && visited.get(u)) {
      row[1] = `${u} (*)`;
      snap([4, 5], `Lấy ${u} ra khỏi đỉnh ngăn xếp: ${u} đã được viếng thăm nên bỏ qua.`);
      continue;
    }
    visited.set(u, true);
    order.push(u);
    row[3] = u;
    snap(markOnPush ? 4 : [4, 6], `Lấy ${u} ra khỏi đỉnh ngăn xếp${markOnPush ? '' : ', đánh dấu'} và viếng thăm ${u}.`);

    const fresh = adj.get(u).filter(x => !visited.get(x.to));
    if (descending) fresh.reverse();
    for (const { to: v, edge } of fresh) {
      if (markOnPush) visited.set(v, true);
      pre.set(v, u);
      via.set(v, edge);
      stack.push({ v, from: u });
    }
    const names = fresh.map(x => x.to);
    row.splice(4, 2, names.length ? names.join(', ') : '∅', show());
    snap(markOnPush ? [5, 6, 7, 8] : [7, 8, 9], names.length
      ? `Đưa các đỉnh kề ${markOnPush ? 'chưa đánh dấu' : 'chưa viếng thăm'} của ${u} vào ngăn xếp: ${names.join(', ')}. Đỉnh ngăn xếp bây giờ là ${names.at(-1)}.`
      : `${u} không còn đỉnh kề nào ${markOnPush ? 'chưa đánh dấu' : 'chưa viếng thăm'}, không đưa thêm gì vào ngăn xếp.`);
  }

  u = null;
  trace.push(['Kết thúc', '', '', '', '', '']);
  snap(3, `Ngăn xếp rỗng. Thứ tự viếng thăm: ${order.join(', ')}. ` + (isDfsOrder(adj, order)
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
    box.append(el('b', v), el('span', stale ? 'đã viếng thăm, sẽ bị bỏ qua' : from === null ? 'đỉnh bắt đầu' : `đưa vào khi xét ${from}`));
    return box;
  }) : [el('span', '(rỗng)', 'empty')]));

  renderChips($('order'), step.order);
  renderVertexTable($('table'), graph.vertices, [
    ['visited', v => step.visited.get(v) ? 'T' : 'F'],
    ['pre', v => step.pre.get(v) ?? -1],
  ], v => v === step.u ? 'current' : '');
  renderTrace($('trace'), TRACE_HEAD, step.trace, last);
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
