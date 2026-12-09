const CODES = {
  bfs: [
    'SpanningTreeBFS(G, s)',
    '  T = ∅; đánh dấu s; cho s vào hàng đợi Q',
    '  while Q không rỗng',
    '    u = lấy ra khỏi Q',
    '    for each đỉnh v kề với u',
    '      if v chưa được đánh dấu',
    '        đánh dấu v; thêm cạnh (u, v) vào T',
    '        cho v vào Q',
    '  return T   // là cây khung nếu |T| = n – 1',
  ],
  dfs: [
    'SpanningTreeDFS(u)   // ban đầu T = ∅, gọi với u = s',
    '  đánh dấu u',
    '  for each đỉnh v kề với u',
    '    if v chưa được đánh dấu',
    '      thêm cạnh (u, v) vào T',
    '      SpanningTreeDFS(v)',
    '// T là cây khung nếu |T| = n – 1',
  ],
  edges: [
    'SpanningTreeByEdges(G)',
    '  T = ∅; mỗi đỉnh là một thành phần riêng',
    '  for each cạnh (u, v)',
    '    if u và v thuộc hai thành phần khác nhau',
    '      thêm cạnh (u, v) vào T',
    '      gộp hai thành phần thành một',
    '      if |T| = n – 1: dừng',
    '  return T   // là cây khung nếu |T| = n – 1',
  ],
};

const PRESETS = [
  {
    name: 'Đồ thị liên thông', directed: false, edges: '0 1\n0 4\n1 2\n1 4\n2 3\n2 5\n3 5\n4 5',
    pos: { 0: [80, 210], 1: [250, 80], 2: [460, 80], 3: [640, 210], 4: [250, 340], 5: [460, 340] },
  },
  { name: 'Đồ thị đầy đủ K₅', directed: false, edges: 'A B\nA C\nA D\nA E\nB C\nB D\nB E\nC D\nC E\nD E', pos: {} },
  {
    name: 'Đồ thị không liên thông', directed: false, edges: '0 1\n0 2\n1 2\n1 3\n2 3\n4 5\n4 6\n5 6',
    pos: { 0: [80, 210], 1: [220, 80], 2: [220, 340], 3: [360, 210], 4: [500, 110], 5: [650, 210], 6: [500, 310] },
  },
];

const name = e => `(${e.from}, ${e.to})`;

// Câu kết luận: T là cây khung khi và chỉ khi có đủ n – 1 cạnh
function conclusion(graph, tree) {
  const n = graph.vertices.length;
  return tree.length === n - 1
    ? `Xong. T có n – 1 = ${n - 1} cạnh và nối mọi đỉnh, nên T là một cây khung.`
    : `Xong. T chỉ có ${tree.length} cạnh, ít hơn n – 1 = ${n - 1}. Đồ thị không liên thông nên không có cây khung.`;
}

// ---- BFS và DFS: mỗi đỉnh mới được đánh dấu thêm đúng một cạnh vào T ----
// Mỗi bước: { line, text, u, edge, marked, work, tree }; work là hàng đợi hoặc dãy lời gọi đệ quy
function bfsSteps(graph, s) {
  const adj = graph.adjacency();
  const marked = new Set([s]);
  const queue = [s];
  const tree = [];
  const steps = [];
  const snap = (line, text, u = null, edge = null) =>
    steps.push({ line, text, u, edge, marked: new Set(marked), work: [...queue], tree: [...tree] });

  snap(1, `Bắt đầu từ ${s}: đánh dấu ${s} và cho vào hàng đợi.`);
  while (queue.length) {
    const u = queue.shift();
    snap(3, `Lấy ${u} ra khỏi hàng đợi.`, u);
    for (const { to: v, edge } of adj.get(u)) {
      if (tree.includes(edge)) continue;      // cạnh vừa dùng để đến u
      if (marked.has(v)) {
        snap(5, `${v} đã được đánh dấu. Thêm cạnh (${u}, ${v}) sẽ tạo chu trình, nên bỏ qua.`, u, edge);
        continue;
      }
      marked.add(v);
      tree.push(edge);
      queue.push(v);
      snap([6, 7], `${v} chưa được đánh dấu: thêm cạnh (${u}, ${v}) vào T, cho ${v} vào hàng đợi.`, u, edge);
    }
  }
  snap(8, conclusion(graph, tree));
  return steps;
}

function dfsSteps(graph, s) {
  const adj = graph.adjacency();
  const marked = new Set();
  const calls = [];
  const tree = [];
  const steps = [];
  const snap = (line, text, u = null, edge = null) =>
    steps.push({ line, text, u, edge, marked: new Set(marked), work: [...calls], tree: [...tree] });

  const visit = u => {
    marked.add(u);
    calls.push(u);
    snap(1, `Gọi SpanningTreeDFS(${u}): đánh dấu ${u}.`, u);
    for (const { to: v, edge } of adj.get(u)) {
      if (tree.includes(edge)) continue;      // cạnh vừa dùng để đến u
      if (marked.has(v)) {
        snap(3, `${v} đã được đánh dấu. Thêm cạnh (${u}, ${v}) sẽ tạo chu trình, nên bỏ qua.`, u, edge);
        continue;
      }
      tree.push(edge);
      snap([4, 5], `${v} chưa được đánh dấu: thêm cạnh (${u}, ${v}) vào T, rồi đi tiếp đến ${v}.`, u, edge);
      visit(v);
    }
    calls.pop();
    snap(2, calls.length ? `Đã xét hết các đỉnh kề với ${u}, quay lại ${calls.at(-1)}.` : `Đã xét hết các đỉnh kề với ${u}.`, calls.at(-1) ?? null);
  };
  visit(s);
  snap(6, conclusion(graph, tree));
  return steps;
}

// ---- Thêm dần cạnh: comp[v] là nhãn thành phần chứa v, bằng đỉnh nhỏ nhất của thành phần ----
function edgesSteps(graph) {
  const { vertices, edges } = graph;
  const comp = new Map(vertices.map(v => [v, v]));
  const tree = [];
  const steps = [];
  let k = -1;     // vị trí của cạnh đang xét
  const snap = (line, text, edge = null) =>
    steps.push({ line, text, u: null, edge, k, comp: new Map(comp), tree: [...tree] });

  snap(1, 'Ban đầu T rỗng, mỗi đỉnh là một thành phần riêng. Số ghi bên mỗi đỉnh là nhãn thành phần.');
  for (const e of edges) {
    if (tree.length === vertices.length - 1) break;
    k++;
    const a = comp.get(e.from), b = comp.get(e.to);
    if (a === b) {
      snap(3, `Cạnh ${name(e)}: hai đầu cùng thuộc thành phần ${a}. Thêm vào sẽ tạo chu trình, nên bỏ qua.`, e);
      continue;
    }
    const [keep, drop] = Graph.compare(a, b) < 0 ? [a, b] : [b, a];
    for (const v of vertices) if (comp.get(v) === drop) comp.set(v, keep);
    tree.push(e);
    snap([4, 5], `Cạnh ${name(e)}: nối thành phần ${a} với thành phần ${b}. Thêm vào T và gộp thành thành phần ${keep}.`, e);
  }
  const enough = tree.length === vertices.length - 1;
  k = edges.length;
  snap(enough ? 6 : 7, conclusion(graph, tree) + (enough ? '' : ' T là rừng khung, gồm một cây cho mỗi thành phần liên thông.'));
  return steps;
}

// Các cạnh trên đường đi từ u đến v trong cây, hoặc null nếu không có
function treePath(tree, u, v, from = null) {
  if (u === v) return [];
  for (const e of tree) {
    if (e === from || (e.from !== u && e.to !== u)) continue;
    const rest = treePath(tree, e.from === u ? e.to : e.from, v, e);
    if (rest) return [e, ...rest];
  }
  return null;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;
let extra = null;     // cạnh ngoài cây đang được chọn ở bước cuối

const LEGENDS = {
  search: [['', 'Chưa đánh dấu'], ['waiting', 'Đã đánh dấu'], ['current', 'Đang xét']],
  edges: [['current', 'Đang xét']],
};

function render(step, last) {
  const method = $('method').value;
  const byEdges = method === 'edges';
  const outside = last ? graph.edges.filter(e => !step.tree.includes(e)) : [];
  if (!last) extra = null;
  const cycle = extra ? treePath(step.tree, extra.from, extra.to) : null;
  const inCycle = v => cycle?.some(e => e.from === v || e.to === v);

  // Mỗi thành phần một màu, theo vị trí của đỉnh làm nhãn
  const color = v => `comp-${graph.vertices.indexOf(step.comp.get(v)) % 6}`;
  const touched = v => byEdges && !last && step.edge && (step.edge.from === v || step.edge.to === v);
  view.render({
    vertex: v => {
      if (v === step.u || inCycle(v)) return 'current';
      if (byEdges) return `${color(v)} ${touched(v) ? 'current' : ''}`;
      return step.marked.has(v) ? 'waiting' : '';
    },
    edge: e => e === extra ? 'back' : cycle?.includes(e) || e === step.edge ? 'current' : step.tree.includes(e) ? 'tree' : '',
    note: v => (byEdges ? step.comp.get(v) : undefined),
  });

  if (byEdges) {
    $('work-title').textContent = 'Các cạnh theo thứ tự xét';
    $('work').replaceChildren(...graph.edges.map((e, i) => el('span', name(e), `chip ${
      i === step.k ? 'current' : step.tree.includes(e) ? '' : i < step.k ? 'skipped' : 'waiting'}`)));
  } else {
    $('work-title').textContent = method === 'bfs' ? 'Hàng đợi Q' : 'Các lời gọi đệ quy đang mở';
    renderChips($('work'), step.work, 'waiting');
  }
  $('tree-title').textContent = `T có ${step.tree.length} cạnh (cần n – 1 = ${graph.vertices.length - 1})`;
  renderChips($('tree'), step.tree.map(name));

  $('outside-panel').hidden = outside.length === 0;
  $('outside').replaceChildren(...outside.map(e => {
    const button = el('button', name(e), e === extra ? 'primary' : '');
    button.onclick = () => {
      extra = e === extra ? null : e;
      render(step, last);
    };
    return button;
  }));

  const complete = step.tree.length === graph.vertices.length - 1;
  $('status').textContent = !extra ? step.text : cycle
    ? `Thêm ${name(extra)} vào T tạo ra đúng một chu trình, có ${cycle.length + 1} cạnh. Bỏ một cạnh bất kỳ trên chu trình này thì hết chu trình${complete ? ', và lại được một cây khung' : ''}.`
    : `Cạnh ${name(extra)} nằm ở phần không đến được từ ${$('source').value}, nên thêm vào T không tạo chu trình.`;
  $('status').className = `status ${last ? (complete ? 'done' : 'wrong') : ''}`;
  renderCode($('code'), CODES[method], step.line);
}

function start() {
  const method = $('method').value;
  const byEdges = method === 'edges';
  extra = null;
  $('source-label').hidden = byEdges;
  $('legend').replaceChildren(
    ...LEGENDS[byEdges ? 'edges' : 'search'].map(([c, text]) => el('span', text, c)),
    el('span', 'Cạnh của T', 'tree'),
    el('span', 'Cạnh ngoài cây đang chọn', 'back'),
  );
  const s = $('source').value;
  player.load(method === 'bfs' ? bfsSteps(graph, s) : method === 'dfs' ? dfsSteps(graph, s) : edgesSteps(graph));
}

$('method').onchange = start;
$('source').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  undirectedOnly: true,
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
