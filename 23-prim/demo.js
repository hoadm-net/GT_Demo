const CODE = [
  'Prim(G, s)',
  '  T = ∅; đưa s vào cây',
  '  lặp n – 1 lần',
  '    xét các cạnh (u, v) có u thuộc cây, v ngoài cây',
  '    if không có cạnh nào: dừng   // không liên thông',
  '    chọn cạnh (u, v) có trọng số nhỏ nhất',
  '    thêm (u, v) vào T; đưa v vào cây',
  '  return T',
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

// Các cột của bảng theo dõi, theo mẫu giải tay trên lớp
const TRACE_HEAD = ['Lần lặp', 'Các cạnh được xét', 'Cạnh được chọn', 'Các đỉnh v ∈ T', 'T'];
const triple = c => `(${c.u},${c.v},${c.edge.weight})`;
const list = items => (items.length ? items.map(triple).join('; ') : '∅');
const total = edges => +edges.reduce((sum, e) => sum + e.weight, 0).toFixed(6);

// ---- Thuật toán Prim: mỗi lần lặp gồm hai bước, xét các cạnh rồi chọn cạnh nhẹ nhất ----
// Mỗi cạnh được xét là { u, v, edge } với u thuộc cây, v ngoài cây. Danh sách giữ thứ tự: theo lúc u vào cây,
// rồi theo nhãn của v. Nếu nhiều cạnh cùng nhẹ nhất thì chọn cạnh đứng trước trong danh sách.
function primSteps(graph, s) {
  const adj = graph.adjacency();
  const n = graph.vertices.length;
  const inTree = [s];
  const tree = [];            // các cạnh đã chọn, dạng { u, v, edge }
  const trace = [['Khởi tạo', '-', '-', s, '∅']];
  const steps = [];
  const leaving = u => adj.get(u).filter(x => !inTree.includes(x.to)).map(x => ({ u, v: x.to, edge: x.edge }));
  let considered = leaving(s);
  const snap = (line, text, u = null, edge = null) => steps.push({
    line, text, u, edge, inTree: new Set(inTree), tree: tree.map(c => c.edge),
    considered: considered.map(c => c.edge), reach: new Set(considered.map(c => c.v)), trace: trace.map(r => [...r]),
  });

  snap(1, `Khởi tạo: T chưa có cạnh nào, cây chỉ gồm đỉnh ${s}.`, s);
  while (inTree.length < n) {
    if (considered.length === 0) {
      const out = graph.vertices.filter(v => !inTree.includes(v));
      snap(4, `Không còn cạnh nào nối cây với các đỉnh bên ngoài (${out.join(', ')}). Dừng thuật toán.`);
      break;
    }
    const row = [tree.length + 1, list(considered), '', inTree.join(', '), list(tree)];
    trace.push(row);
    snap(3, `Lần lặp ${row[0]}: có ${considered.length} cạnh nối một đỉnh thuộc cây với một đỉnh ngoài cây.`);

    const best = considered.reduce((a, b) => (b.edge.weight < a.edge.weight ? b : a));
    tree.push(best);
    inTree.push(best.v);
    row.splice(2, 3, triple(best), inTree.join(', '), list(tree));
    considered = considered.filter(c => c.v !== best.v).concat(leaving(best.v));
    snap([5, 6], `Cạnh nhẹ nhất trong các cạnh được xét là ${triple(best)}. Thêm cạnh này vào T và đưa ${best.v} vào cây.`, best.v, best.edge);
  }
  snap(tree.length === n - 1 ? 7 : null, tree.length === n - 1
    ? `Mọi đỉnh đã thuộc cây. Cây khung nhỏ nhất có trọng số ${total(steps.at(-1).tree)}.`
    : `Đồ thị không liên thông nên không có cây khung. Đã tìm được cây khung nhỏ nhất của phần chứa ${s}, trọng số ${total(steps.at(-1).tree)}.`);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  view.render({
    vertex: v => v === step.u ? 'current' : step.inTree.has(v) ? 'done' : step.reach.has(v) ? 'waiting' : '',
    edge: e => e === step.edge ? 'current' : step.tree.includes(e) ? 'tree' : step.considered.includes(e) ? 'forward' : '',
  });

  $('tree-title').textContent = `T có ${step.tree.length} / ${graph.vertices.length - 1} cạnh, trọng số ${total(step.tree)}`;
  renderChips($('tree'), step.tree.map(e => `(${e.from}, ${e.to})`));
  renderTrace($('trace'), TRACE_HEAD, step.trace, last);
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
