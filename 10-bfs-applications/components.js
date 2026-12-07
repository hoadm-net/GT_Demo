const CODE = [
  'ThanhPhanLienThong(G)',
  '  count = 0; comp[v] = 0 với mọi đỉnh v',
  '  for each đỉnh s',
  '    if comp[s] = 0',
  '      count = count + 1',
  '      comp[s] = count; Enqueue(Q, s)',
  '      while Q khác rỗng',
  '        u = Dequeue(Q)',
  '        for each đỉnh v kề với u',
  '          if comp[v] = 0',
  '            comp[v] = count; Enqueue(Q, v)',
  '  return count',
];

const PRESETS = [
  {
    name: 'Ba thành phần', directed: false, edges: '0 1\n0 2\n1 2\n1 3\n4 5\n4 6\n7',
    pos: { 0: [90, 210], 1: [230, 100], 2: [230, 320], 3: [370, 100], 4: [480, 210], 5: [620, 110], 6: [620, 310], 7: [370, 360] },
  },
  {
    name: 'Các thành phần xen kẽ nhau', directed: false, edges: '0 4\n0 8\n4 8\n1 3\n3 5\n5 7\n2 6',
    pos: { 0: [90, 80], 4: [330, 80], 8: [210, 200], 1: [90, 340], 3: [250, 340], 5: [410, 340], 7: [570, 340], 2: [480, 80], 6: [630, 200] },
  },
  {
    name: 'Liên thông (một thành phần)', directed: false, edges: '0 1\n0 2\n1 3\n2 3\n3 4\n4 5',
    pos: { 0: [90, 210], 1: [230, 100], 2: [230, 320], 3: [370, 210], 4: [500, 210], 5: [630, 210] },
  },
];

// ---- Thuật toán: mỗi lần lấy một đỉnh ra khỏi hàng đợi là một bước ----
function componentSteps(graph) {
  const adj = graph.adjacency();
  const comp = new Map(graph.vertices.map(v => [v, 0]));
  const queue = [], steps = [];
  const tree = new Set();
  let count = 0;
  const snap = (line, text, at = null) => steps.push({
    line, text, at, count, comp: new Map(comp), queue: [...queue], tree: new Set(tree),
  });

  snap(1, 'Khởi tạo: chưa đỉnh nào thuộc thành phần nào.');
  for (const s of graph.vertices) {
    if (comp.get(s) !== 0) {
      snap(3, `Xét đỉnh ${s}: đã thuộc thành phần ${comp.get(s)}, bỏ qua.`, s);
      continue;
    }
    count++;
    comp.set(s, count);
    queue.push(s);
    snap([3, 4, 5], `Xét đỉnh ${s}: chưa thuộc thành phần nào. Mở thành phần ${count} và chạy BFS từ ${s}.`, s);
    while (queue.length > 0) {
      const u = queue.shift();
      const fresh = adj.get(u).filter(x => comp.get(x.to) === 0);
      for (const { to: v, edge } of fresh) {
        comp.set(v, count);
        tree.add(edge.id);
        queue.push(v);
      }
      snap(fresh.length ? [7, 10] : 7, `Lấy ${u} ra khỏi hàng đợi. ` + (fresh.length
        ? `Đưa vào thành phần ${count}: ${fresh.map(x => x.to).join(', ')}.`
        : 'Không có đỉnh kề mới.'), u);
    }
  }
  const groups = Array.from({ length: count }, (_, i) =>
    `{${graph.vertices.filter(v => comp.get(v) === i + 1).join(', ')}}`);
  snap(11, count === 1
    ? 'Xong. Chỉ có 1 thành phần, vậy đồ thị liên thông.'
    : `Xong. Đồ thị có ${count} thành phần liên thông: ${groups.join(', ')}.`);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  view.render({
    vertex: v => {
      const c = step.comp.get(v);
      return `${c ? `comp-${(c - 1) % 6}` : ''} ${v === step.at ? 'current' : ''}`;
    },
    edge: e => step.tree.has(e.id) ? 'tree' : '',
    note: v => step.comp.get(v) || undefined,
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderChips($('queue'), step.queue, 'waiting');
  renderVertexTable($('table'), graph.vertices, [['comp', v => step.comp.get(v)]], v => v === step.at ? 'current' : '');
  renderCode($('code'), CODE, step.line);
}

setupGraphInput({
  presets: PRESETS, view, undirectedOnly: true,
  onBuild: g => { graph = g; player.load(componentSteps(g)); },
});
