const CODE = [
  'FordFulkerson(G, s, t)',
  '  f = 0 trên mọi cung',
  '  repeat',
  '    xóa mọi nhãn, gán nhãn (–, ∞) cho s',
  '    while t chưa có nhãn, còn u có nhãn chưa xét xong',
  '      for each v chưa có nhãn, kề với u',
  '        if f(u, v) < c(u, v): nhãn v là (+u, ε)',
  '        if f(v, u) > 0:       nhãn v là (–u, ε)',
  '    if t chưa có nhãn: return f',
  '    δ = ε(t), lần theo nhãn từ t về s:',
  '      cung xuôi: f += δ;  cung ngược: f –= δ',
];

const PRESETS = [
  {
    name: 'Mạng của chủ đề 28', directed: true, order: 'bfs',
    edges: 's a 10\ns b 8\na b 3\na c 6\nb d 7\nd c 4\nc t 9\nd t 5',
    pos: { s: [70, 210], a: [240, 80], b: [240, 340], c: [480, 80], d: [480, 340], t: [650, 210] },
  },
  {
    name: 'Cần cung ngược (DFS)', directed: true, order: 'dfs',
    edges: 's a 1\ns b 1\na b 1\na t 1\nb t 1',
    pos: { s: [110, 210], a: [360, 80], b: [360, 340], t: [610, 210] },
  },
  {
    name: 'Cần cung ngược (BFS)', directed: true, order: 'bfs',
    edges: 's a 1\na b 1\nb c 1\nc t 1\ns d 1\nd e 1\ne f 1\nf t 1\na f 1',
    pos: { s: [60, 210], a: [200, 80], b: [360, 80], c: [520, 80], d: [200, 340], e: [360, 340], f: [520, 340], t: [660, 210] },
  },
  {
    name: 'Ghép sinh viên với đề tài', directed: true, order: 'bfs',
    edges: 's 1 1\ns 2 1\ns 3 1\n1 A 1\n1 B 1\n2 A 1\n3 B 1\n3 C 1\nA t 1\nB t 1\nC t 1',
    pos: { s: [70, 210], 1: [250, 70], 2: [250, 210], 3: [250, 350], A: [470, 70], B: [470, 210], C: [470, 350], t: [650, 210] },
  },
];

const MAX_VERTICES = 12;
const num = x => (x === Infinity ? '∞' : x);

// ---- Thuật toán: mỗi lần gán một nhãn, hoặc tăng luồng, là một bước ----
// flow: Map id cung -> luồng; labels: Map đỉnh -> { from, sign, eps }; path: [[u, v], ...] từ s đến t
function fordFulkerson(graph, s, t, order) {
  const arc = new Map(graph.edges.map(e => [JSON.stringify([e.from, e.to]), e]));
  const find = (u, v) => arc.get(JSON.stringify([u, v]));
  const near = new Map(graph.vertices.map(u => [u, graph.vertices.filter(v => find(u, v) || find(v, u))]));

  const flow = new Map(graph.edges.map(e => [e.id, 0]));
  const steps = [];
  const rounds = [];
  let labels = new Map();
  let value = 0;
  const push = (line, text, more = {}) => steps.push({
    line, text, u: null, v: null, path: null, augmented: false, cut: false,
    flow: new Map(flow), labels: new Map(labels), rounds: [...rounds], value, ...more,
  });

  // Gán nhãn cho v từ u nếu được
  function tryLabel(u, v) {
    if (labels.has(v)) return false;
    const go = find(u, v), back = find(v, u);
    const room = go ? go.weight - flow.get(go.id) : 0;   // thêm được vào cung xuôi (u, v)
    const undo = back ? flow.get(back.id) : 0;           // rút được từ cung ngược (v, u)
    if (room + undo === 0) return false;
    const sign = undo === 0 ? '+' : room === 0 ? '–' : '±';
    const eps = Math.min(labels.get(u).eps, room + undo);
    labels.set(v, { from: u, sign, eps });
    const why = [
      room > 0 && `cung xuôi (${u}, ${v}) còn thêm được ${room}`,
      undo > 0 && `cung ngược (${v}, ${u}) rút bớt được ${undo}`,
    ].filter(Boolean).join(', ');
    push([room > 0 && 6, undo > 0 && 7].filter(Boolean),
      `Xét ${u}: ${why}. Nhãn của ${v} là (${sign}${u}, ${eps}), với ε = min(${num(labels.get(u).eps)}, ${room + undo}).`, { u, v });
    return true;
  }
  const stuck = u => push([4, 5], `Xét ${u}: không gán được ${near.get(u).some(v => !labels.has(v)) ? 'thêm nhãn nào' : 'nhãn nào, các đỉnh kề đều đã có nhãn'}.`, { u });

  function bfs() {
    const queue = [s];
    for (const u of queue) {
      let found = false;
      for (const v of near.get(u)) {
        if (!tryLabel(u, v)) continue;
        if (v === t) return;
        found = true;
        queue.push(v);
      }
      if (!found) stuck(u);
    }
  }
  function dfs(u) {
    let found = false;
    for (const v of near.get(u)) {
      if (!tryLabel(u, v)) continue;
      if (v === t || dfs(v)) return true;
      found = true;
    }
    if (!found) stuck(u);
    return false;
  }

  push(1, 'Bắt đầu từ luồng bằng 0 trên mọi cung.');
  for (;;) {
    labels = new Map([[s, { from: null, sign: '–', eps: Infinity }]]);
    push([2, 3], `Vòng ${rounds.length + 1}: xóa nhãn cũ, gán nhãn (–, ∞) cho ${s}.`);
    if (order === 'bfs') bfs(); else dfs(s);

    if (!labels.has(t)) {
      const cut = graph.edges.filter(e => labels.has(e.from) && !labels.has(e.to));
      const S = [s, ...graph.vertices.filter(v => v !== s && labels.has(v))];
      push(8, `Không gán được nhãn cho ${t} nên luồng đã cực đại, giá trị ${value}. Các đỉnh có nhãn tạo thành S = {${S.join(', ')}}, lát cắt nhỏ nhất có khả năng thông qua ${cut.reduce((sum, e) => sum + e.weight, 0)}.`, { cut: true });
      return steps;
    }

    const path = [];
    for (let v = t; v !== s; v = labels.get(v).from) path.unshift([labels.get(v).from, v]);
    const delta = labels.get(t).eps;
    const name = path.reduce((text, [u, v]) => `${text} ${labels.get(v).sign === '+' ? '→' : '⇠'} ${v}`, s);
    push(9, `${t} đã có nhãn. Lần ngược theo nhãn được đường tăng luồng ${name}, với δ = ε(${t}) = ${delta}.`, { path });

    const changes = [];
    const change = (e, d) => {
      if (d === 0) return;
      changes.push(`f(${e.from}, ${e.to}): ${flow.get(e.id)} → ${flow.get(e.id) + d}`);
      flow.set(e.id, flow.get(e.id) + d);
    };
    for (const [u, v] of path) {
      const go = find(u, v), back = find(v, u);
      const undo = back ? Math.min(flow.get(back.id), delta) : 0;   // rút bớt trước, còn lại mới thêm
      if (back) change(back, -undo);
      if (go) change(go, delta - undo);
    }
    value += delta;
    rounds.push({ name, delta, value });
    push(10, `Tăng luồng thêm ${delta}. ${changes.join('; ')}. Giá trị luồng là ${value}.`, { path, augmented: true });
  }
}

// Mạng thặng dư: với mỗi cung (u, v), lượng còn đi thêm được từ u đến v và từ v đến u
function residualEdges(graph, flow) {
  const room = new Map();
  const add = (from, to, r) => {
    const key = JSON.stringify([from, to]);
    if (!room.has(key)) room.set(key, { from, to, weight: 0 });
    room.get(key).weight += r;
  };
  for (const e of graph.edges) {
    add(e.from, e.to, e.weight - flow.get(e.id));
    add(e.to, e.from, flow.get(e.id));
  }
  return [...room.values()].filter(e => e.weight > 0);
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const s = $('source').value, t = $('sink').value;
  const residual = $('residual').checked;
  const { labels } = step;

  // Vẽ lại với nhãn cung là "luồng/khả năng thông qua", hoặc vẽ mạng thặng dư
  const shown = new Graph(true);
  shown.vertices = graph.vertices;
  shown.edges = residual
    ? residualEdges(graph, step.flow)
    : graph.edges.map(e => ({ ...e, weight: `${step.flow.get(e.id)}/${e.weight}` }));
  view.setGraph(shown, Object.fromEntries(view.pos));

  const same = (pair, u, v) => pair[0] === u && pair[1] === v;
  const onPath = (u, v) => step.path?.some(p => same(p, u, v));
  const original = (u, v) => graph.edges.some(e => e.from === u && e.to === v);
  const edgeClass = e => {
    if (residual) {
      if (step.augmented) return '';                     // mạng thặng dư đã đổi, đường cũ không còn
      if (onPath(e.from, e.to)) return original(e.from, e.to) ? 'tree' : 'back';
      return step.v !== null && same([step.u, step.v], e.from, e.to) ? 'current' : '';
    }
    if (step.cut) return labels.has(e.from) && !labels.has(e.to) ? 'current' : '';
    if (onPath(e.from, e.to)) return 'tree';
    if (onPath(e.to, e.from)) return 'back';
    return step.v !== null && (same([step.u, step.v], e.from, e.to) || same([step.v, step.u], e.from, e.to)) ? 'current' : '';
  };
  view.render({
    vertex: v => (v === step.u ? 'current' : labels.has(v) ? 'waiting' : step.cut ? 'done' : ''),
    edge: edgeClass,
    note: v => {
      const x = labels.get(v);
      if (x?.from) return x.sign + x.from;
      return v === s && s !== 's' ? 'phát' : v === t && t !== 't' ? 'thu' : undefined;
    },
  });
  $('legend').replaceChildren(...(step.cut
    ? [['Có nhãn, thuộc S', 'waiting'], ['Không có nhãn, thuộc T', 'done'], ...(residual ? [] : [['Cung của lát cắt nhỏ nhất', 'cut']])]
    : [['Đang xét', 'current'], ['Đã có nhãn', 'waiting'], ['Đường tăng: cung xuôi', 'tree'], ['Đường tăng: cung ngược', 'back']]
  ).map(([text, cls]) => el('span', text, cls)));

  renderVertexTable($('labels'), [s, ...graph.vertices.filter(v => v !== s && v !== t), t], [
    ['Từ', v => (labels.has(v) ? labels.get(v).sign + (labels.get(v).from ?? '') : '')],
    ['ε', v => (labels.has(v) ? num(labels.get(v).eps) : '')],
  ], v => (v === step.v ? 'current' : ''));

  $('rounds-title').textContent = `Các lần tăng luồng: |f| = ${step.value}`;
  const line = (tag, cells, cls = '') => {
    const tr = document.createElement('tr');
    tr.append(...cells.map(x => el(tag, x, cls)));
    return tr;
  };
  $('rounds').replaceChildren(
    line('th', ['Vòng', 'Đường tăng luồng', 'δ', '|f|']),
    ...step.rounds.map((r, i) => line('td', [i + 1, r.name, r.delta, r.value], step.augmented && i === step.rounds.length - 1 ? 'picked' : '')),
  );
  $('rounds-box').scrollTop = $('rounds-box').scrollHeight;

  renderCode($('code'), CODE, step.line);
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  $('next-round').disabled = last;
}

function start() {
  player.load(fordFulkerson(graph, $('source').value, $('sink').value, $('order').value));
}

// Đỉnh phát và đỉnh thu phải khác nhau: nếu chọn trùng thì đổi đỉnh còn lại
function choose(changed, other) {
  if ($(changed).value === $(other).value) $(other).value = graph.vertices.find(v => v !== $(changed).value);
  start();
}

$('source').onchange = () => choose('source', 'sink');
$('sink').onchange = () => choose('sink', 'source');
$('order').onchange = start;
$('residual').onchange = () => player.go(player.index);
$('next-round').onclick = () => {
  player.pause();
  const next = player.steps.findIndex((x, i) => i > player.index && x.augmented);
  player.go(next < 0 ? player.steps.length - 1 : next);
};

setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: g => checkNetwork(g) ?? (g.vertices.length > MAX_VERTICES ? `Demo chỉ nhận mạng có tối đa ${MAX_VERTICES} đỉnh.` : null),
  onBuild: g => {
    graph = g;
    for (const id of ['source', 'sink']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    const named = g.vertices.includes('s') && g.vertices.includes('t');
    $('source').value = named ? 's' : g.vertices[0];
    $('sink').value = named ? 't' : g.vertices.at(-1);
    start();
  },
});

// Mỗi mạng mẫu có cách tìm đường phù hợp với điều muốn minh họa
const loadPreset = $('preset').onchange;
$('preset').onchange = () => {
  $('order').value = PRESETS[$('preset').value].order;
  loadPreset();
};
