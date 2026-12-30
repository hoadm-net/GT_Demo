const PRESETS = [
  {
    name: 'Có hướng, đủ bốn loại cung', directed: true, edges: '0 1\n0 2\n0 3\n1 2\n2 0\n3 2\n4 3\n4 5',
    pos: { 0: [230, 70], 1: [80, 210], 2: [230, 350], 3: [400, 210], 4: [540, 90], 5: [640, 290] },
  },
  {
    name: 'Có hướng, không có chu trình', directed: true, edges: '0 2\n0 3\n1 3\n2 4\n3 4\n3 5',
    pos: { 0: [130, 100], 1: [130, 320], 2: [350, 80], 3: [350, 260], 4: [580, 130], 5: [580, 340] },
  },
  {
    name: 'Vô hướng (chỉ có cạnh cây và cạnh ngược)', directed: false, edges: '0 1\n0 5\n0 7\n1 2\n1 3\n1 4\n3 4\n5 6\n5 7',
    pos: { 0: [360, 70], 1: [200, 130], 2: [70, 240], 3: [160, 350], 4: [300, 300], 5: [520, 130], 6: [650, 240], 7: [430, 330] },
  },
];

const KINDS = { tree: 'cây', back: 'ngược', forward: 'tới', cross: 'chéo' };

const pseudocode = directed => [
  'DFS(u)',
  '  time = time + 1; d[u] = time; u đang xử lý',
  `  for each ${directed ? 'cung (u, v)' : 'cạnh {u, v} chưa phân loại'}`,
  `    if v chưa viếng thăm: ${directed ? 'CUNG' : 'CẠNH'} CÂY, gọi DFS(v)`,
  `    else if v đang xử lý: ${directed ? 'CUNG' : 'CẠNH'} NGƯỢC`,
  ...(directed ? ['    else if d[u] < d[v]: CUNG TỚI', '    else: CUNG CHÉO'] : []),
  '  time = time + 1; f[u] = time; u đã xong',
];

// ---- DFS toàn bộ đồ thị, phân loại từng cung ngay khi xét ----
function classifySteps(graph) {
  const { directed, vertices } = graph;
  const adj = graph.adjacency();
  const d = new Map(), f = new Map();
  const pre = new Map(vertices.map(v => [v, null]));
  const kinds = new Map();      // id của cạnh -> { u, v, kind, why }, theo thứ tự phân loại
  const order = [], finished = [], steps = [];
  const word = directed ? 'cung' : 'cạnh';
  const lastLine = directed ? 7 : 5;
  let time = 0, cycle = null;
  const snap = (line, text, u = null, edge = null) => steps.push({
    line, text, u, edge, d: new Map(d), f: new Map(f), pre: new Map(pre), kinds: new Map(kinds),
    order: [...order], finished: [...finished], cycle,
  });
  const name = (u, v) => (directed ? `(${u}, ${v})` : `{${u}, ${v}}`);

  function dfs(u) {
    d.set(u, ++time);
    order.push(u);
    snap(1, `Bắt đầu ${u}: d[${u}] = ${time}.`, u);
    for (const { to: v, edge } of adj.get(u)) {
      if (kinds.has(edge.id)) continue;       // chỉ xảy ra với đồ thị vô hướng: đã xét từ phía bên kia
      const say = (line, kind, why) => {
        kinds.set(edge.id, { u, v, kind, why });
        snap(line, `Xét ${word} ${name(u, v)}: ${why}, nên là ${word.toUpperCase()} ${KINDS[kind].toUpperCase()}.`, u, edge.id);
      };
      if (!d.has(v)) {
        pre.set(v, u);
        say(3, 'tree', `${v} chưa viếng thăm`);
        dfs(v);
      } else if (!f.has(v)) {
        if (!cycle) {
          cycle = [u];
          while (cycle[0] !== v) cycle.unshift(pre.get(cycle[0]));
          cycle.push(v);
        }
        say(4, 'back', `${v} đang xử lý`);
      } else if (d.get(u) < d.get(v)) {
        say(5, 'forward', `${v} đã xong và d[${u}] = ${d.get(u)} < d[${v}] = ${d.get(v)}`);
      } else {
        say(6, 'cross', `${v} đã xong và d[${u}] = ${d.get(u)} > d[${v}] = ${d.get(v)}`);
      }
    }
    f.set(u, ++time);
    finished.push(u);
    snap(lastLine, `Kết thúc ${u}: f[${u}] = ${time}.`, u);
  }

  snap(null, 'Khởi tạo: chưa đỉnh nào được viếng thăm. DFS sẽ chạy từ mọi đỉnh chưa viếng thăm, theo nhãn tăng dần.');
  for (const s of vertices) if (!d.has(s)) dfs(s);
  snap(null, cycle
    ? `DFS hoàn tất. Có ${word} ngược nên đồ thị có chu trình, ví dụ: ${cycle.join(directed ? ' → ' : ' – ')}.`
    : `DFS hoàn tất. Không có ${word} ngược nên đồ thị không có chu trình.` +
      (directed ? ` Thứ tự tô-pô: ${[...finished].reverse().join(', ')}.` : ''));
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph, freePos;

function render(step, last) {
  view.render({
    vertex: v => v === step.u ? 'current' : step.f.has(v) ? 'done' : step.d.has(v) ? 'waiting' : '',
    edge: e => step.kinds.get(e.id)?.kind ?? '',
    note: v => step.d.has(v) ? `${step.d.get(v)}/${step.f.get(v) ?? ''}` : undefined,
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';

  const head = document.createElement('tr');
  head.append(...[graph.directed ? 'Cung' : 'Cạnh', 'Loại', 'Lý do'].map(t => el('th', t)));
  $('kinds').replaceChildren(head, ...[...step.kinds].map(([id, { u, v, kind, why }]) => {
    const tr = document.createElement('tr');
    const mark = id === step.edge ? 'current' : '';
    tr.append(
      el('td', graph.directed ? `(${u}, ${v})` : `{${u}, ${v}}`, mark),
      el('td', KINDS[kind], `kind-${kind} ${mark}`),
      el('td', why, mark),
    );
    return tr;
  }));
  renderCode($('code'), pseudocode(graph.directed), step.line);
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
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('as-tree').checked = false;
    view.bend = () => null;
    view.draw();
    player.load(classifySteps(g));
  },
});
