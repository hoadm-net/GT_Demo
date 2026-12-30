const codeFor = cycle => [
  'Try(k)   // ban đầu X[0] = s, gọi Try(1)',
  '  if k = n',
  cycle ? '    if X[n–1] kề với X[0]: ghi nhận chu trình X' : '    ghi nhận đường đi X',
  '    return',
  '  for each đỉnh v kề với X[k–1], v chưa viếng thăm',
  '    X[k] = v; đánh dấu v đã viếng thăm',
  '    Try(k + 1)',
  '    bỏ đánh dấu v   // quay lui',
];

const PRESETS = [
  {
    name: 'Đồ thị hình ngôi nhà', directed: false, edges: '0 1\n0 2\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4',
    pos: { 0: [360, 45], 1: [240, 160], 2: [480, 160], 3: [240, 370], 4: [480, 370] },
  },
  {
    name: 'K₂,₃: không có chu trình', directed: false, edges: '0 2\n0 3\n0 4\n1 2\n1 3\n1 4',
    pos: { 0: [260, 90], 1: [460, 90], 2: [160, 330], 3: [360, 330], 4: [560, 330] },
  },
  {
    name: 'Đồ thị 7 đỉnh', directed: false, edges: '0 1\n0 2\n0 4\n1 2\n1 3\n2 5\n3 4\n3 6\n4 5\n5 6',
    pos: { 0: [90, 90], 1: [330, 60], 2: [130, 340], 3: [590, 100], 4: [350, 190], 5: [400, 360], 6: [640, 320] },
  },
  {
    name: 'Có hướng', directed: true, edges: '0 1\n0 2\n1 2\n1 3\n2 3\n3 4\n4 0\n4 1',
    pos: { 0: [110, 210], 1: [310, 60], 2: [310, 350], 3: [600, 340], 4: [600, 80] },
  },
];

const MAX_STEPS = 3000;

// Vị trí trong X, viết gọn bằng chỉ số dưới: x₀, x₁, ...
const position = i => 'x' + String(i).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

// ---- Quay lui ----
// Trả về { steps, nodes, found }. Mỗi bước: { line, text, path, count, good }, count là số kết quả đã có,
// good là true nếu path vừa được ghi nhận.
// Cây tìm kiếm chỉ lưu một lần: nút { v, depth, born, closed, note }, hiện ra từ bước born và đóng lại từ bước closed.
function hamiltonSteps(graph, s, { cycle = true, all = false } = {}) {
  const adj = graph.adjacency();
  const n = graph.vertices.length;
  const steps = [];
  const nodes = [];
  const found = [];
  const path = [];
  let stop = false;       // đã đủ kết quả, hoặc quá nhiều bước
  let cut = false;
  const snap = (line, text, good = false) => {
    steps.push({ line, text, path: [...path], count: found.length, good });
    if (steps.length >= MAX_STEPS) stop = cut = true;
  };
  const open = v => {
    path.push(v);
    nodes.push({ v, depth: path.length - 1, born: steps.length, closed: Infinity, note: '' });
    return nodes.at(-1);
  };

  const attempt = node => {
    const u = path.at(-1);
    if (path.length === n) {
      const closes = adj.get(u).some(x => x.to === s);
      if (!cycle || (closes && n > (graph.directed ? 1 : 2))) {
        found.push([...path]);
        node.note = '✓';
        snap([1, 2], cycle
          ? `Đã đủ ${n} đỉnh và ${u} kề với ${s}: tìm được chu trình ${[...path, s].join(' → ')}.`
          : `Đã đủ ${n} đỉnh: tìm được đường đi ${path.join(' → ')}.`, true);
        if (!all) stop = true;
      } else {
        node.note = `✗ không về được ${s}`;
        snap([1, 2], n < 3 && closes
          ? 'Đồ thị có quá ít đỉnh để tạo thành chu trình.'
          : `Đã đủ ${n} đỉnh, nhưng từ ${u} không có cạnh về ${s} nên không khép được chu trình.`);
      }
      return;
    }
    const before = nodes.length;
    for (const { to: v } of adj.get(u)) {
      if (stop) return;
      if (path.includes(v)) continue;
      const child = open(v);
      snap([4, 5, 6], `Từ ${u} đi tiếp đến ${v} chưa viếng thăm. X có ${path.length} / ${n} đỉnh.`);
      if (stop) return;
      attempt(child);
      if (stop) return;
      path.pop();
      child.closed = steps.length;
      snap(7, `Quay lui: bỏ ${v} ra khỏi X, trở về ${u} để thử đỉnh kề tiếp theo.`);
    }
    if (nodes.length === before && !stop) {
      node.note = '✗ kẹt';
      snap(4, `Mọi đỉnh kề với ${u} đều đã viếng thăm mà X mới có ${path.length} / ${n} đỉnh: bị kẹt.`);
    }
  };

  const root = open(s);
  snap(0, `Bắt đầu với X[0] = ${s}.`);
  attempt(root);

  const what = cycle ? 'chu trình Hamilton' : `đường đi Hamilton bắt đầu từ ${s}`;
  const mirror = cycle && all && !graph.directed && found.length
    ? ` Mỗi chu trình được tìm thấy hai lần, theo hai chiều, nên có ${found.length / 2} chu trình khác nhau.` : '';
  steps.push({
    line: null, path: cut ? [...path] : [], count: found.length, good: false, cut,
    text: cut ? `Demo dừng sau ${MAX_STEPS} bước vì có quá nhiều khả năng. Đã tìm được ${found.length} kết quả.`
      : !found.length ? `Đã thử hết mọi khả năng: không có ${what}.`
      : all ? `Đã thử hết mọi khả năng, ghi nhận ${found.length} kết quả.${mirror}`
      : `Tìm được ${what}: ${(cycle ? [...found[0], s] : found[0]).join(' → ')}.`,
  });
  return { steps, nodes, found };
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;
let search;         // kết quả của hamiltonSteps
let shown = 0;      // kết quả đang được tô ở bước cuối

function render(step, last) {
  const cycle = $('kind').value === 'cycle';
  const result = last ? search.found[shown] : step.good ? step.path : null;
  const walk = result ?? step.path;
  const closed = result && cycle ? [...walk, walk[0]] : walk;
  const onWalk = e => closed.some((v, i) => i > 0 && (
    (e.from === closed[i - 1] && e.to === v) || (!graph.directed && e.to === closed[i - 1] && e.from === v)));
  view.render({
    vertex: v => result ? (walk.includes(v) ? 'done' : '') : v === walk.at(-1) ? 'current' : walk.includes(v) ? 'waiting' : '',
    edge: e => onWalk(e) ? (result ? 'tree' : 'current') : '',
    note: v => (walk.includes(v) ? position(walk.indexOf(v)) : undefined),
  });

  renderChips($('path'), walk, result ? '' : 'waiting');
  $('found-title').textContent = `Kết quả đã tìm được: ${step.count}`;
  $('found').replaceChildren(...search.found.slice(0, step.count).map((x, i) => {
    const button = el('button', (cycle ? [...x, x[0]] : x).join(' '), last && i === shown ? 'primary' : '');
    button.onclick = () => {
      shown = i;
      player.pause();
      player.go(player.steps.length - 1);
    };
    return button;
  }));

  // Cây tìm kiếm đến bước hiện tại
  const now = player.index;
  const visible = search.nodes.filter(x => x.born <= now);
  const active = visible.filter(x => x.closed > now && !last);
  const rows = visible.map(x => {
    // Ghi chú chỉ hiện sau khi nút đã được xét, tức là từ bước ngay sau khi nút được tạo
    const note = now > x.born ? x.note : '';
    const cls = note === '✓' ? 'found' : active.includes(x) ? 'open' : '';
    return el('div', `${'  '.repeat(x.depth)}${x.v} ${note}`, `${cls} ${x === active.at(-1) ? 'top' : ''}`);
  });
  $('tree-title').textContent = `Cây tìm kiếm: ${visible.length} nút`;
  $('tree').replaceChildren(...rows);
  $('tree').scrollTop = $('tree').scrollHeight;

  renderCode($('code'), codeFor(cycle), step.line);
  $('status').textContent = step.text;
  $('status').className = `status ${step.good || (last && step.count) ? 'done' : last ? 'wrong' : ''}`;
}

function start() {
  shown = 0;
  search = hamiltonSteps(graph, $('source').value, { cycle: $('kind').value === 'cycle', all: $('amount').value === 'all' });
  player.load(search.steps);
}

for (const id of ['kind', 'amount', 'source']) $(id).onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
