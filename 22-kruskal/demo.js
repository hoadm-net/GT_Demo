const CODE = [
  'Kruskal(G)',
  '  xếp các cạnh theo trọng số tăng dần',
  '  T = ∅; mỗi đỉnh là một tập riêng',
  '  for each cạnh (u, v) theo thứ tự đó',
  '    if Find(u) ≠ Find(v)',
  '      thêm (u, v) vào T',
  '      Union(u, v)',
  '      if |T| = n – 1: dừng',
  '  return T   // là cây khung nếu |T| = n – 1',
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

const name = e => `(${e.from}, ${e.to})`;
const total = edges => +edges.reduce((sum, e) => sum + e.weight, 0).toFixed(6);

// Cấu trúc các tập rời nhau: gộp theo kích thước và nén đường đi
class DisjointSet {
  constructor(items) {
    this.parent = new Map(items.map(v => [v, v]));
    this.size = new Map(items.map(v => [v, 1]));
  }

  find(v) {
    if (this.parent.get(v) !== v) this.parent.set(v, this.find(this.parent.get(v)));
    return this.parent.get(v);
  }

  // a, b là hai gốc khác nhau. Trả về gốc mới: gốc của tập lớn hơn, bằng nhau thì lấy nhãn nhỏ hơn.
  union(a, b) {
    const d = this.size.get(a) - this.size.get(b);
    const [keep, drop] = d > 0 || (d === 0 && Graph.compare(a, b) < 0) ? [a, b] : [b, a];
    this.parent.set(drop, keep);
    this.size.set(keep, this.size.get(a) + this.size.get(b));
    return keep;
  }

  root(v) {     // như find nhưng không nén đường đi, dùng để vẽ
    while (this.parent.get(v) !== v) v = this.parent.get(v);
    return v;
  }
}

// Các cột của bảng theo dõi, theo mẫu giải tay trên lớp
const TRACE_HEAD = ['Bước 1: danh sách cạnh xếp tăng dần theo trọng số', 'Bước 2: lần lượt chọn cạnh không tạo thành chu trình'];

// ---- Thuật toán Kruskal: xét một cạnh là một bước ----
function kruskalSteps(graph) {
  const { vertices, edges } = graph;
  const n = vertices.length;
  const sets = new DisjointSet(vertices);
  const tree = [];
  const steps = [];
  let list = edges;
  let k = -1;           // vị trí của cạnh đang xét trong list
  let trace = [];       // các dòng của bảng theo dõi: [cạnh, kết quả]
  const snap = (line, text, edge = null, cycle = null) => steps.push({
    line, text, list, k, edge, cycle, tree: [...tree], trace: trace.map(r => [...r]),
    parent: new Map(sets.parent), size: new Map(sets.size), root: new Map(vertices.map(v => [v, sets.root(v)])),
  });

  snap(0, 'Các cạnh đang theo thứ tự nhập vào.');
  list = [...edges].sort((a, b) => a.weight - b.weight);    // cùng trọng số thì giữ thứ tự nhập
  trace = list.map(e => [`(${e.from}, ${e.to}, ${e.weight})`, '']);
  snap([1, 2], 'Xếp các cạnh theo trọng số tăng dần. Ban đầu T rỗng, mỗi đỉnh là một tập riêng.');

  for (const e of list) {
    if (tree.length === n - 1) break;
    k++;
    const a = sets.find(e.from), b = sets.find(e.to);
    const finds = `Cạnh ${name(e)} trọng số ${e.weight}: Find(${e.from}) = ${a}, Find(${e.to}) = ${b}.`;
    if (a === b) {
      const marks = treePath(tree, e.from, e.to).map(x => tree.indexOf(x) + 1).sort((x, y) => x - y).map(i => `(${i})`);
      trace[k][1] = `Không chọn vì tạo thành chu trình với ${marks.length > 1 ? 'các ' : ''}cạnh ${
        marks.length > 1 ? `${marks.slice(0, -1).join(', ')} và ${marks.at(-1)}` : marks[0]}`;
      snap(4, `${finds} Cùng một tập, chọn cạnh này sẽ tạo chu trình nên loại.`, e, treePath(tree, e.from, e.to));
      continue;
    }
    const keep = sets.union(a, b);
    tree.push(e);
    trace[k][1] = `Chọn (${tree.length})${tree.length === n - 1 ? `. Đã chọn đủ ${n - 1} cạnh nên dừng thuật toán` : ''}`;
    snap([5, 6], `${finds} Hai tập khác nhau: chọn cạnh này và gộp thành tập có gốc ${keep}.`, e);
  }

  const enough = tree.length === n - 1;
  k = list.length;
  snap(enough ? 7 : 8, enough
    ? `Đã đủ n – 1 = ${n - 1} cạnh. T là cây khung nhỏ nhất, trọng số ${total(tree)}.`
    : `Đã xét hết các cạnh mà T chỉ có ${tree.length} cạnh, ít hơn n – 1 = ${n - 1}. Đồ thị không liên thông, T là rừng khung nhỏ nhất, trọng số ${total(tree)}.`);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const { vertices } = graph;
  const touched = v => step.edge !== null && (step.edge.from === v || step.edge.to === v);
  view.render({
    vertex: v => `comp-${vertices.indexOf(step.root.get(v)) % 8} ${touched(v) ? 'current' : ''}`,
    edge: e => e === step.edge ? (step.cycle ? 'back' : 'current')
      : step.cycle?.includes(e) ? 'current' : step.tree.includes(e) ? 'tree' : '',
    note: v => step.root.get(v),
  });

  $('list-title').textContent = player.index === 0 ? 'Các cạnh theo thứ tự nhập' : 'Các cạnh theo trọng số tăng dần';
  $('list').replaceChildren(...step.list.map((e, i) => el('span', `${name(e)}: ${e.weight}`, `chip ${
    i === step.k ? 'current' : step.tree.includes(e) ? '' : i < step.k ? 'skipped' : 'waiting'}`)));

  $('tree-title').textContent = `T có ${step.tree.length} / ${vertices.length - 1} cạnh, trọng số ${total(step.tree)}`;
  renderChips($('tree'), step.tree.map(name));
  renderVertexTable($('sets'), vertices, [
    ['parent', v => step.parent.get(v)],
    ['size', v => (step.parent.get(v) === v ? step.size.get(v) : '–')],
    ['Gốc', v => step.root.get(v)],
  ], v => (touched(v) ? 'current' : ''));

  renderTrace($('trace'), TRACE_HEAD, step.trace, last, step.k);
  renderCode($('code'), CODE, step.line);
  $('status').textContent = step.text;
  $('status').className = `status ${last ? (step.tree.length === vertices.length - 1 ? 'done' : 'wrong') : ''}`;
}

setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  undirectedOnly: true,
  validate: checkWeighted,
  onBuild: g => {
    graph = g;
    player.load(kruskalSteps(g));
  },
});
