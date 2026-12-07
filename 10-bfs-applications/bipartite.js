const CODE = [
  'HaiPhia(G)',
  '  color[v] = 0 với mọi đỉnh v',
  '  for each đỉnh s có color[s] = 0',
  '    color[s] = 1; Enqueue(Q, s)',
  '    while Q khác rỗng',
  '      u = Dequeue(Q)',
  '      for each đỉnh v kề với u',
  '        if color[v] = 0',
  '          color[v] = 3 – color[u]; Enqueue(Q, v)',
  '        else if color[v] = color[u]',
  '          return false',
  '  return true',
];

const PRESETS = [
  {
    name: 'Hai phía', directed: false, edges: '0 1\n0 3\n1 2\n1 4\n2 5\n3 4\n4 5',
    pos: { 0: [140, 110], 1: [360, 110], 2: [580, 110], 3: [140, 310], 4: [360, 310], 5: [580, 310] },
  },
  {
    name: 'Có chu trình độ dài 5', directed: false, edges: '0 1\n1 2\n1 5\n2 3\n3 4\n4 5',
    pos: { 0: [90, 210], 1: [230, 210], 2: [370, 80], 3: [580, 130], 4: [580, 290], 5: [370, 340] },
  },
  {
    name: 'Không liên thông, một phần có tam giác', directed: false, edges: '0 1\n1 2\n2 3\n0 3\n4 5\n4 6\n5 6',
    pos: { 0: [100, 110], 1: [280, 110], 2: [280, 310], 3: [100, 310], 4: [520, 90], 5: [420, 310], 6: [620, 310] },
  },
];

// Cạnh {u, v} nối hai đỉnh cùng màu: ghép hai đường đi trong cây BFS lên tổ tiên chung gần nhất
function oddCycle(u, v, parent) {
  const up = x => { const path = []; for (; x !== null; x = parent.get(x)) path.push(x); return path; };
  const pu = up(u), pv = up(v);
  const meet = pu.find(x => pv.includes(x));
  return [...pu.slice(0, pu.indexOf(meet) + 1), ...pv.slice(0, pv.indexOf(meet)).reverse()];
}

// ---- Thuật toán: mỗi lần xét một đỉnh kề là một bước ----
function bipartiteSteps(graph) {
  const adj = graph.adjacency();
  const color = new Map(graph.vertices.map(v => [v, 0]));
  const parent = new Map();
  const queue = [], steps = [];
  const good = new Set();
  let u = null;
  const snap = (line, text, v = null, edge = null, cycle = []) => steps.push({
    line, text, u, v, edge, cycle, color: new Map(color), queue: [...queue], good: new Set(good),
  });

  snap(1, 'Khởi tạo: chưa đỉnh nào được tô màu.');
  for (const s of graph.vertices) {
    if (color.get(s) !== 0) continue;
    u = null;
    color.set(s, 1);
    parent.set(s, null);
    queue.push(s);
    snap(3, `Đỉnh ${s} chưa được tô: tô màu 1 và chạy BFS từ ${s}.`, s);
    while (queue.length > 0) {
      u = queue.shift();
      snap(5, `Lấy ${u} ra khỏi hàng đợi, ${u} có màu ${color.get(u)}. Các đỉnh kề phải có màu ${3 - color.get(u)}.`);
      for (const { to: v, edge } of adj.get(u)) {
        if (color.get(v) === 0) {
          color.set(v, 3 - color.get(u));
          parent.set(v, u);
          queue.push(v);
          good.add(edge.id);
          snap(8, `${v} chưa được tô: tô màu ${color.get(v)} và đưa vào hàng đợi.`, v, edge.id);
        } else if (color.get(v) === color.get(u)) {
          const cycle = oddCycle(u, v, parent);
          snap([9, 10], `${u} và ${v} kề nhau nhưng cùng màu ${color.get(u)}.`, v, edge.id);
          u = null;
          snap(10, `Không phải đồ thị hai phía. Chu trình độ dài lẻ: ${[...cycle, cycle[0]].join(', ')} (độ dài ${cycle.length}).`, null, null, cycle);
          return steps;
        } else {
          good.add(edge.id);
          snap(9, `${v} đã có màu ${color.get(v)}, khác màu của ${u}: hợp lệ.`, v, edge.id);
        }
      }
    }
  }
  u = null;
  const side = k => graph.vertices.filter(v => color.get(v) === k).join(', ');
  snap(11, `Là đồ thị hai phía: {${side(1)}} và {${side(2)}}.`);
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function render(step, last) {
  const next = new Map(step.cycle.map((v, i) => [v, step.cycle[(i + 1) % step.cycle.length]]));
  view.render({
    vertex: v => `${['', 'waiting', 'done'][step.color.get(v)]} ${v === step.u || next.has(v) ? 'current' : ''}`,
    edge: e => e.id === step.edge || next.get(e.from) === e.to || next.get(e.to) === e.from ? 'current'
      : step.good.has(e.id) ? 'tree' : '',
  });
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  renderChips($('queue'), step.queue, 'waiting');
  renderVertexTable($('table'), graph.vertices, [['color', v => step.color.get(v)]], v => v === step.v ? 'current' : '');
  renderCode($('code'), CODE, step.line);
}

setupGraphInput({
  presets: PRESETS, view, undirectedOnly: true,
  onBuild: g => { graph = g; player.load(bipartiteSteps(g)); },
});
