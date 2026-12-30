const CODE = [
  'DFS_ToanBo(G)',
  '  time = 0; mọi đỉnh chưa viếng thăm',
  '  for each đỉnh s',
  '    if s chưa viếng thăm: DFS(s)',
  ' ',
  'DFS(u)',
  '  time = time + 1; d[u] = time',
  '  for each đỉnh v kề với u',
  '    if v chưa viếng thăm: pre[v] = u; DFS(v)',
  '  time = time + 1; f[u] = time',
];

const PRESETS = [
  {
    name: 'Vô hướng, cây có nhiều nhánh', directed: false, edges: '0 1\n0 5\n0 7\n1 2\n1 3\n1 4\n3 4\n5 6\n5 7',
    pos: { 0: [360, 70], 1: [200, 130], 2: [70, 240], 3: [160, 350], 4: [300, 300], 5: [520, 130], 6: [650, 240], 7: [430, 330] },
  },
  {
    name: 'Vô hướng, đồ thị của chủ đề 11', directed: false, edges: '0 1\n0 2\n1 3\n1 4\n2 4\n2 5\n3 6\n4 6\n5 7\n6 7',
    pos: { 0: [70, 210], 1: [220, 110], 2: [220, 310], 3: [380, 60], 4: [380, 210], 5: [380, 360], 6: [530, 130], 7: [650, 270] },
  },
  {
    name: 'Có hướng, rừng có hai cây', directed: true, edges: '0 1\n0 3\n1 2\n2 0\n3 2\n4 3\n4 5',
    pos: { 0: [100, 90], 1: [100, 330], 2: [280, 330], 3: [280, 90], 4: [480, 90], 5: [620, 270] },
  },
];

// ---- DFS toàn bộ đồ thị, ghi thời điểm bắt đầu d và kết thúc f ----
function timeSteps(graph) {
  const adj = graph.adjacency();
  const d = new Map(), f = new Map();
  const pre = new Map(graph.vertices.map(v => [v, null]));
  const tree = new Set();
  const order = [], brackets = [], steps = [];
  let time = 0;
  const snap = (line, text, u = null) => steps.push({
    line, text, u, time, d: new Map(d), f: new Map(f), pre: new Map(pre),
    tree: new Set(tree), order: [...order], brackets: [...brackets],
  });

  function dfs(u) {
    d.set(u, ++time);
    order.push(u);
    brackets.push(`(${u}`);
    const p = pre.get(u);
    snap(p === null ? [3, 6] : [8, 6], `Thời điểm ${time}: bắt đầu ${u}, ` +
      (p === null ? `là gốc của một cây mới. d[${u}] = ${time}.` : `là con của ${p}. d[${u}] = ${time}.`), u);
    for (const { to: v, edge } of adj.get(u)) {
      if (d.has(v)) continue;
      pre.set(v, u);
      tree.add(edge.id);
      dfs(v);
    }
    f.set(u, ++time);
    brackets.push(`${u})`);
    snap(9, `Thời điểm ${time}: đã xét hết các đỉnh kề, kết thúc ${u}. f[${u}] = ${time}.`, u);
  }

  snap(1, 'Khởi tạo: time = 0, chưa đỉnh nào được viếng thăm.');
  for (const s of graph.vertices) if (!d.has(s)) dfs(s);
  const roots = graph.vertices.filter(v => pre.get(v) === null);
  snap(null, `DFS hoàn tất tại thời điểm ${time} = 2 × ${graph.vertices.length}. ` + (roots.length === 1
    ? `Thu được một cây DFS gốc ${roots[0]}.`
    : `Thu được rừng DFS gồm ${roots.length} cây, gốc là ${roots.join(', ')}.`));
  return steps;
}

// So sánh khoảng thời gian của hai đỉnh sau khi DFS kết thúc
function compareText({ d, f }, u, v) {
  const span = x => `[${d.get(x)}, ${f.get(x)}]`;
  if (u === v) return `${u} có khoảng ${span(u)}. Chọn hai đỉnh khác nhau để so sánh.`;
  const inside = (a, b) => d.get(b) < d.get(a) && f.get(a) < f.get(b);   // khoảng của a nằm trong khoảng của b
  if (inside(v, u)) return `${span(v)} của ${v} nằm trong ${span(u)} của ${u}: ${u} là tổ tiên của ${v}.`;
  if (inside(u, v)) return `${span(u)} của ${u} nằm trong ${span(v)} của ${v}: ${v} là tổ tiên của ${u}.`;
  return `${span(u)} của ${u} và ${span(v)} của ${v} rời nhau: không đỉnh nào là tổ tiên của đỉnh kia.`;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph, freePos;

function render(step, last) {
  const picked = last ? [$('u').value, $('v').value] : [step.u];
  const state = v => picked.includes(v) ? 'current' : step.f.has(v) ? 'done' : step.d.has(v) ? 'waiting' : '';
  view.render({
    vertex: state,
    edge: e => step.tree.has(e.id) ? 'tree' : '',
    note: v => step.d.has(v) ? `${step.d.get(v)}/${step.f.get(v) ?? ''}` : undefined,
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';

  // Mỗi đỉnh một dòng, theo thứ tự viếng thăm
  const total = 2 * graph.vertices.length;
  $('timeline').replaceChildren(...step.order.flatMap(v => {
    const from = step.d.get(v), to = step.f.get(v) ?? step.time;
    const track = el('div', '', 'track');
    const bar = el('div', '', `bar ${step.f.has(v) ? '' : 'open'} ${picked.includes(v) ? 'current' : ''}`);
    bar.style.left = `${((from - 1) / total) * 100}%`;
    bar.style.width = `${((to - from + 1) / total) * 100}%`;
    bar.append(el('span', from), el('span', step.f.get(v) ?? ''));
    track.append(bar);
    return [el('b', v), track];
  }));
  $('brackets').textContent = step.brackets.join(' ') || '–';
  $('compare').textContent = last
    ? compareText(step, $('u').value, $('v').value)
    : 'Chọn u hoặc v để chuyển đến bước cuối và so sánh.';
  renderCode($('code'), CODE, step.line);
}

function arrange() {
  if ($('as-tree').checked) {
    const { order, pre } = player.steps.at(-1);
    const { pos, bend } = treeLayout(order, pre, graph.edges);
    view.bend = bend;
    view.setGraph(graph, pos);
  } else {
    view.bend = () => null;
    view.setGraph(graph, freePos);
  }
  player.go(player.index);
}

$('as-tree').onchange = () => {
  if ($('as-tree').checked) freePos = Object.fromEntries(view.pos);
  arrange();
};
$('u').onchange = $('v').onchange = () => {
  player.pause();
  player.go(player.steps.length - 1);
};
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('as-tree').checked = false;
    view.bend = () => null;
    for (const id of ['u', 'v']) $(id).replaceChildren(...g.vertices.map(x => new Option(x, x)));
    $('u').selectedIndex = Math.min(1, g.vertices.length - 1);
    $('v').selectedIndex = Math.min(4, g.vertices.length - 1);
    player.load(timeSteps(g));
  },
});
