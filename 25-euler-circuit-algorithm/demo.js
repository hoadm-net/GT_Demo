const CODES = {
  hierholzer: [
    'Hierholzer(G, s)',
    '  S = ngăn xếp chỉ có s; C = danh sách rỗng',
    '  while S không rỗng',
    '    u = đỉnh trên cùng của S',
    '    if u còn cạnh (u, v) chưa dùng',
    '      đánh dấu cạnh (u, v) đã dùng',
    '      đẩy v vào S',
    '    else',
    '      lấy u ra khỏi S, ghi u vào cuối C',
    '  return C theo thứ tự ngược lại',
  ],
  fleury: [
    'Fleury(G, s)',
    '  u = s; C = danh sách chỉ có s',
    '  while u còn cạnh',
    '    if u chỉ còn một cạnh: chọn cạnh đó',
    '    else: chọn một cạnh (u, v) không phải là cầu',
    '    xóa cạnh (u, v) khỏi G',
    '    ghi v vào cuối C; u = v',
    '  return C',
  ],
};

const HOUSE = '0 1\n0 2\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4';
const PRESETS = [
  {
    name: 'Đồ thị Euler (G₁ của chủ đề 24)', directed: false, edges: `${HOUSE}\n3 5\n4 5`,
    pos: { 0: [90, 210], 1: [250, 80], 2: [250, 340], 3: [470, 80], 4: [470, 340], 5: [630, 210] },
  },
  {
    name: 'Đồ thị nửa Euler (G₂ của chủ đề 24)', directed: false, edges: HOUSE,
    pos: { 0: [360, 45], 1: [240, 160], 2: [480, 160], 3: [240, 370], 4: [480, 370] },
  },
  {
    name: 'Không có đường đi Euler (K₄)', directed: false, edges: '0 1\n0 2\n0 3\n1 2\n1 3\n2 3',
    pos: { 0: [230, 80], 1: [490, 80], 2: [490, 340], 3: [230, 340] },
  },
  {
    name: 'Có hướng, có chu trình Euler', directed: true, edges: '0 1\n1 2\n2 0\n2 3\n3 4\n4 2',
    pos: { 0: [120, 90], 1: [120, 330], 2: [360, 210], 3: [600, 90], 4: [600, 330] },
  },
  {
    name: 'Có hướng, chỉ có đường đi Euler', directed: true, edges: '0 1\n1 2\n2 3\n3 1\n1 4\n4 5\n5 4',
    pos: { 0: [80, 210], 1: [250, 210], 2: [330, 70], 3: [170, 70], 4: [440, 300], 5: [640, 210] },
  },
];

// ---- Phân loại theo các định lý ở chủ đề 24 ----
// Trả về { type: 'circuit' | 'path' | 'none', starts, odd, reason, out, in }
function classify(graph) {
  const { vertices, edges, directed } = graph;
  const out = new Map(vertices.map(v => [v, 0]));
  const into = new Map(vertices.map(v => [v, 0]));
  const near = new Map(vertices.map(v => [v, []]));     // các đỉnh kề khi bỏ hướng
  for (const { from, to } of edges) {
    out.set(from, out.get(from) + 1);
    into.set(to, into.get(to) + 1);
    near.get(from).push(to);
    near.get(to).push(from);
  }
  const used = vertices.filter(v => near.get(v).length > 0);
  const seen = new Set([used[0]]);
  for (const u of seen) near.get(u).forEach(v => seen.add(v));
  const diff = v => out.get(v) - into.get(v);
  const odd = vertices.filter(v => (directed ? diff(v) !== 0 : near.get(v).length % 2 === 1));
  const result = { odd, out, into, degree: v => near.get(v).length };

  if (seen.size < used.length) {
    return { ...result, type: 'none', starts: [], reason: 'Các cạnh nằm ở nhiều thành phần liên thông khác nhau, nên không có đường đi Euler.' };
  }
  if (odd.length === 0) {
    return { ...result, type: 'circuit', starts: used, reason: directed ? 'Mọi đỉnh có bán bậc ra bằng bán bậc vào, nên có chu trình Euler.' : 'Mọi đỉnh có bậc chẵn, nên có chu trình Euler.' };
  }
  if (!directed && odd.length === 2) {
    return { ...result, type: 'path', starts: odd, reason: `Có đúng hai đỉnh bậc lẻ là ${odd.join(' và ')}, nên có đường đi Euler nối hai đỉnh này.` };
  }
  if (directed && odd.length === 2 && odd.every(v => Math.abs(diff(v)) === 1)) {
    const a = odd.find(v => diff(v) === 1), b = odd.find(v => diff(v) === -1);
    return { ...result, type: 'path', starts: [a], reason: `Đỉnh ${a} dư một cung ra, đỉnh ${b} dư một cung vào, nên có đường đi Euler từ ${a} đến ${b}.` };
  }
  return {
    ...result, type: 'none', starts: [], reason: directed
      ? `Các đỉnh ${odd.join(', ')} có bán bậc ra khác bán bậc vào và không thỏa điều kiện của đường đi Euler.`
      : `Có ${odd.length} đỉnh bậc lẻ (${odd.join(', ')}), nhiều hơn 2, nên không có đường đi Euler.`,
  };
}

// ---- Hierholzer. Mỗi bước: { line, text, u, edge, used, onStack, stack, result, rejected } ----
function hierholzerSteps(graph, s, reason) {
  const adj = graph.adjacency();
  const stack = [s];
  const via = [null];         // via[i]: cạnh đã đi để đẩy stack[i] vào
  const used = new Set();
  const result = [];
  const steps = [];
  const snap = (line, text, u = null, edge = null) => steps.push({
    line, text, u, edge, used: new Set(used), onStack: new Set(via), stack: [...stack], result: [...result], rejected: null,
  });

  snap(1, `${reason} Bắt đầu từ ${s}.`, s);
  while (stack.length) {
    const u = stack.at(-1);
    const next = adj.get(u).find(x => !used.has(x.edge));
    if (next) {
      used.add(next.edge);
      stack.push(next.to);
      via.push(next.edge);
      snap([4, 5, 6], `Đi theo cạnh (${u}, ${next.to}) chưa dùng, đẩy ${next.to} vào S.`, next.to, next.edge);
    } else {
      stack.pop();
      const edge = via.pop();
      result.push(u);
      const top = stack.at(-1);
      const left = top !== undefined && adj.get(top).some(x => !used.has(x.edge));
      snap(8, `Đỉnh ${u} không còn cạnh chưa dùng: lấy ${u} ra khỏi S và ghi vào C.${
        left ? ` Lùi về ${top}, ở đây vẫn còn cạnh chưa dùng.` : ''}`, top ?? null, edge);
    }
  }
  return { steps, walk: result.reverse() };
}

// ---- Fleury, chỉ cho đồ thị vô hướng ----
function fleurySteps(graph, s, reason) {
  const adj = graph.adjacency();
  const used = new Set();
  const result = [s];
  const steps = [];
  const snap = (line, text, u, edge = null, rejected = null) => steps.push({
    line, text, u, edge, used: new Set(used), onStack: new Set(), stack: [], result: [...result], rejected,
  });
  const free = u => adj.get(u).filter(x => !used.has(x.edge));
  // Cạnh e = (u, v) là cầu nếu bỏ e đi thì từ v không về được u
  const isBridge = (e, u, v) => {
    const seen = new Set([v]);
    for (const x of seen) for (const { to, edge } of free(x)) if (edge !== e) seen.add(to);
    return !seen.has(u);
  };

  snap(1, `${reason} Bắt đầu từ ${s}.`, s);
  for (let u = s; free(u).length;) {
    const options = free(u);
    for (const { to: v, edge } of options) {
      if (options.length > 1 && isBridge(edge, u, v)) {
        snap(4, `Cạnh (${u}, ${v}) là cầu của phần còn lại. Đi qua bây giờ thì không quay lại được, nên tạm tránh.`, u, null, edge);
        continue;
      }
      used.add(edge);
      result.push(v);
      snap(options.length > 1 ? [4, 5, 6] : [3, 5, 6], options.length > 1
        ? `Cạnh (${u}, ${v}) không phải là cầu: đi qua và xóa cạnh này.`
        : `Đỉnh ${u} chỉ còn cạnh (${u}, ${v}): đi qua và xóa cạnh này.`, v, edge);
      u = v;
      break;
    }
  }
  return { steps, walk: result };
}

// Toàn bộ các bước, kèm bước cuối ghi thứ tự đi trên từng cạnh
function eulerSteps(graph, s, method) {
  const info = classify(graph);
  if (info.type === 'none') {
    return [{ line: null, text: info.reason, u: null, edge: null, used: new Set(), onStack: new Set(), stack: [], result: [], rejected: null, walk: null }];
  }
  const { steps, walk } = (method === 'fleury' ? fleurySteps : hierholzerSteps)(graph, s, info.reason);
  steps.push({
    ...steps.at(-1), line: method === 'fleury' ? 7 : 9, u: null, edge: null, rejected: null, result: walk, walk,
    text: `${info.type === 'circuit' ? 'Chu trình' : 'Đường đi'} Euler qua đủ ${graph.edges.length} cạnh: ${walk.join(' → ')}.`,
  });
  return steps;
}

// Map cạnh -> thứ tự đi qua, theo dãy đỉnh walk
function edgeOrder(graph, walk) {
  const order = new Map();
  walk.slice(1).forEach((v, i) => {
    const u = walk[i];
    const edge = graph.edges.find(e => !order.has(e) && (
      (e.from === u && e.to === v) || (!graph.directed && e.from === v && e.to === u)));
    order.set(edge, i + 1);
  });
  return order;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;
let info;

function render(step, last) {
  const method = $('method').value;
  const none = info.type === 'none';
  // Đồ thị không có trọng số, nên mượn chỗ ghi trọng số để ghi thứ tự đi
  const order = step.walk ? edgeOrder(graph, step.walk) : new Map();
  for (const e of graph.edges) e.weight = order.get(e) ?? null;

  view.render({
    vertex: v => v === step.u ? 'current' : none && info.odd.includes(v) ? 'waiting' : '',
    edge: e => e === step.rejected ? 'back' : e === step.edge ? 'current'
      : step.onStack.has(e) && !step.walk ? 'forward' : step.used.has(e) ? 'tree' : '',
  });

  $('work').hidden = none;
  $('stack-box').hidden = method === 'fleury';
  renderChips($('stack'), step.stack, 'waiting');
  $('result-title').textContent = step.walk ? `Kết quả: ${step.walk.length} đỉnh, ${graph.edges.length} cạnh`
    : method === 'fleury' ? 'Đường đã đi C' : 'C, ghi từ cuối đường đi về đầu';
  renderChips($('result'), step.result);
  renderCode($('code'), CODES[method], step.line);
  $('status').textContent = step.text;
  $('status').className = `status ${none ? 'wrong' : last ? 'done' : ''}`;
}

function start() {
  player.load(eulerSteps(graph, $('source').value, $('method').value));
}

function renderLegend() {
  const items = $('method').value === 'fleury'
    ? [['current', 'Đang xét'], ['tree', 'Cạnh đã đi'], ['back', 'Cầu, tạm tránh']]
    : [['current', 'Đang xét'], ['forward', 'Cạnh đã dùng, còn trong S'], ['tree', 'Cạnh đã ghi vào C']];
  $('legend').replaceChildren(...items.map(([c, text]) => el('span', text, c)));
}

$('method').onchange = () => {
  renderLegend();
  start();
};
$('source').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  validate: g => (g.edges.length ? null : 'Đồ thị cần có ít nhất một cạnh.'),
  onBuild: g => {
    graph = g;
    info = classify(g);
    $('source').replaceChildren(...info.starts.map(v => new Option(v, v)));
    $('source-label').hidden = info.type === 'none';
    // Quy tắc tránh cầu chỉ áp dụng cho đồ thị vô hướng
    if (g.directed) $('method').value = 'hierholzer';
    $('method').disabled = g.directed;
    renderLegend();

    $('degree-title').textContent = g.directed ? 'Bán bậc của các đỉnh' : 'Bậc của các đỉnh';
    renderVertexTable($('degree'), g.vertices, g.directed
      ? [['Ra', v => info.out.get(v)], ['Vào', v => info.into.get(v)]]
      : [['Bậc', info.degree]], v => (info.odd.includes(v) ? 'current' : ''));
    start();
  },
});
