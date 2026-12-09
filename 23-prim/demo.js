const CODE = [
  'Prim(G, s)',
  '  for each v: key[v] = ∞; parent[v] = null',
  '  key[s] = 0; chưa đỉnh nào thuộc cây',
  '  while còn đỉnh ngoài cây',
  '    u = đỉnh ngoài cây có key nhỏ nhất',
  '    if key[u] = ∞: dừng   // không liên thông',
  '    đưa u vào cây, cùng với cạnh (parent[u], u)',
  '    for each đỉnh v kề với u, v ngoài cây',
  '      if w(u, v) < key[v]',
  '        key[v] = w(u, v)',
  '        parent[v] = u',
];

const PRESETS = [
  {
    name: 'Đồ thị của chủ đề 21', directed: false,
    edges: '0 1 4\n0 4 3\n1 2 6\n1 4 1\n2 3 2\n2 5 5\n3 5 7\n4 5 8',
    pos: { 0: [80, 210], 1: [250, 80], 2: [460, 80], 3: [640, 210], 4: [250, 340], 5: [460, 340] },
  },
  {
    name: 'Đồ thị 7 đỉnh', directed: false,
    edges: 'A B 7\nA D 5\nB C 8\nB D 9\nB E 7\nC E 5\nD E 15\nD F 6\nE F 8\nE G 9\nF G 11',
    pos: { A: [90, 70], B: [310, 100], C: [590, 60], D: [150, 250], E: [470, 220], F: [330, 365], G: [630, 350] },
  },
  {
    name: 'Nhiều cạnh cùng trọng số', directed: false,
    edges: '0 1 2\n0 2 2\n1 2 2\n1 3 3\n2 3 3\n2 4 1\n3 4 3',
    pos: { 0: [100, 210], 1: [290, 80], 2: [290, 340], 3: [480, 80], 4: [600, 340] },
  },
  {
    name: 'Đồ thị không liên thông', directed: false,
    edges: '0 1 3\n0 2 1\n1 2 2\n1 3 5\n2 3 4\n4 5 2\n4 6 6\n5 6 1',
    pos: { 0: [80, 210], 1: [220, 80], 2: [220, 340], 3: [360, 210], 4: [500, 110], 5: [650, 210], 6: [500, 310] },
  },
];

const show = x => (x === Infinity ? '∞' : x);
const name = e => `(${e.from}, ${e.to})`;
const total = edges => +edges.reduce((sum, e) => sum + e.weight, 0).toFixed(6);

// ---- Thuật toán Prim: đưa một đỉnh vào cây hoặc xét một cạnh là một bước ----
// Nhãn của mỗi đỉnh là { dist, parent } để dùng chung renderRounds; dist ở đây chính là key
function primSteps(graph, s) {
  const adj = graph.adjacency();
  const n = graph.vertices.length;
  const label = new Map(graph.vertices.map(v => [v, { dist: Infinity, parent: null }]));
  const via = new Map();      // v -> cạnh nối parent[v] với v
  const inTree = new Set();
  const tree = [];
  const rounds = [];
  const steps = [];
  let changed = new Set();    // các đỉnh có key giảm trong vòng hiện tại
  const key = v => label.get(v).dist;
  const snap = (line, text, u = null, v = null, edge = null) => steps.push({
    line, text, u, v, edge, labels: new Map(label), via: new Map(via), inTree: new Set(inTree),
    tree: [...tree], rounds: [...rounds], changed: new Set(changed),
  });

  label.set(s, { dist: 0, parent: null });
  snap([1, 2], `Khởi tạo: key[${s}] = 0, các đỉnh khác có key = ∞. Chưa đỉnh nào thuộc cây.`, null, s);

  while (inTree.size < n) {
    const out = graph.vertices.filter(v => !inTree.has(v));
    const u = out.reduce((a, b) => (key(b) < key(a) ? b : a));    // bằng nhau thì chọn nhãn nhỏ hơn
    if (key(u) === Infinity) {
      snap([4, 5], `Không còn cạnh nào nối cây với các đỉnh bên ngoài (${out.join(', ')}). Dừng thuật toán.`);
      break;
    }
    rounds.push({ labels: new Map(label), closed: new Set(inTree), pick: u });
    inTree.add(u);
    changed = new Set();
    const { parent } = label.get(u);
    if (parent !== null) tree.push(via.get(u));
    snap([4, 6], parent === null
      ? `Bắt đầu cây từ đỉnh ${u}.`
      : `Đỉnh ngoài cây có key nhỏ nhất là ${u}, key = ${key(u)}. Đưa ${u} vào cây cùng với cạnh (${parent}, ${u}).`, u);

    for (const { to: v, edge } of adj.get(u)) {
      if (inTree.has(v)) continue;
      if (edge.weight < key(v)) {
        const old = key(v);
        label.set(v, { dist: edge.weight, parent: u });
        via.set(v, edge);
        changed.add(v);
        snap([8, 9, 10], `Cạnh (${u}, ${v}): ${edge.weight} < key[${v}] = ${show(old)}, nên key[${v}] = ${edge.weight}, parent[${v}] = ${u}.`, u, v, edge);
      } else {
        snap(8, `Cạnh (${u}, ${v}): ${edge.weight} không nhỏ hơn key[${v}] = ${key(v)}, giữ nguyên.`, u, v, edge);
      }
    }
  }
  snap(null, tree.length === n - 1
    ? `Mọi đỉnh đã thuộc cây. Cây khung nhỏ nhất có trọng số ${total(tree)}.`
    : `Đồ thị không liên thông nên không có cây khung. Đã tìm được cây khung nhỏ nhất của phần chứa ${s}, trọng số ${total(tree)}.`);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  // Với mỗi đỉnh ngoài cây, cạnh nhẹ nhất đã biết nối nó với cây
  const candidates = new Set(graph.vertices.filter(v => !step.inTree.has(v)).map(v => step.via.get(v)));
  view.render({
    vertex: v => v === step.u ? 'current' : step.inTree.has(v) ? 'done'
      : step.labels.get(v).dist < Infinity ? 'waiting' : '',
    edge: e => e === step.edge ? 'current' : step.tree.includes(e) ? 'tree' : candidates.has(e) ? 'forward' : '',
    note: v => (step.inTree.has(v) ? undefined : show(step.labels.get(v).dist)),
  });

  $('tree-title').textContent = `T có ${step.tree.length} / ${graph.vertices.length - 1} cạnh, trọng số ${total(step.tree)}`;
  renderChips($('tree'), step.tree.map(name));
  // Dòng cuối là nhãn sẽ dùng để chọn đỉnh ở vòng kế tiếp
  const live = { labels: step.labels, closed: step.inTree, pick: null, v: step.v, changed: step.changed };
  const finished = last || step.inTree.size === graph.vertices.length;
  renderRounds($('rounds'), graph.vertices, finished ? step.rounds : [...step.rounds, live]);
  renderCode($('code'), CODE, step.line);
  $('status').textContent = step.text;
  $('status').className = `status ${last ? (step.tree.length === graph.vertices.length - 1 ? 'done' : 'wrong') : ''}`;
}

function start() {
  player.load(primSteps(graph, $('source').value));
}

$('source').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  undirectedOnly: true,
  validate: checkWeighted,
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
