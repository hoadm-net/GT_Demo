const CODE = [
  'MinCutBruteForce(G, s, t)',
  '  best = ∞',
  '  for each tập S chứa s và không chứa t',
  '    T = V \\ S',
  '    sum = tổng c(u, v) với u ∈ S, v ∈ T',
  '    if sum < best: best = sum, ghi nhớ S',
  '  return best',
];

const PRESETS = [
  {
    name: 'Mạng của chủ đề 28', directed: true,
    edges: 's a 10\ns b 8\na b 3\na c 6\nb d 7\nd c 4\nc t 9\nd t 5',
    pos: { s: [70, 210], a: [240, 80], b: [240, 340], c: [480, 80], d: [480, 340], t: [650, 210] },
  },
  {
    name: 'Có cung lớn đi từ T về S', directed: true,
    edges: 's a 6\ns b 3\nb a 9\na t 5\nb t 4',
    pos: { s: [110, 210], a: [360, 80], b: [360, 340], t: [610, 210] },
  },
  {
    name: 'Nhiều lát cắt nhỏ nhất', directed: true,
    edges: 's a 4\na b 3\na c 1\nb t 3\nc t 1',
    pos: { s: [80, 210], a: [250, 210], b: [440, 80], c: [440, 340], t: [640, 210] },
  },
];

const MAX_VERTICES = 10;
const setOf = list => `{${list.join(', ')}}`;

// Lát cắt (S, V \ S): các cung đi từ S sang T, các cung đi ngược lại, và khả năng thông qua
function cutOf(graph, S) {
  const forward = graph.edges.filter(e => S.has(e.from) && !S.has(e.to));
  const backward = graph.edges.filter(e => !S.has(e.from) && S.has(e.to));
  return { S, forward, backward, capacity: forward.reduce((sum, e) => sum + e.weight, 0) };
}

// ---- Xét mọi tập S: bước thứ mask có S gồm s và các đỉnh giữa ứng với các bit 1 của mask ----
function cutSteps(graph, s, t) {
  const middle = graph.vertices.filter(v => v !== s && v !== t);
  const steps = [];
  let best = null;
  for (let mask = 0; mask < 2 ** middle.length; mask++) {
    const S = new Set([s, ...middle.filter((v, i) => mask >> i & 1)]);
    const cut = cutOf(graph, S);
    const better = best === null || cut.capacity < best.capacity;
    if (better) best = cut;
    const sum = cut.forward.map(e => e.weight).join(' + ') || '0';
    steps.push({
      mask, cut, best, line: better ? [3, 4, 5] : [3, 4],
      text: `S = ${setOf([...S])}: c(S, T) = ${sum}${cut.forward.length > 1 ? ` = ${cut.capacity}` : ''}. ${
        better ? 'Nhỏ nhất tính đến lúc này.' : `Không nhỏ hơn ${best.capacity}.`}`,
    });
  }
  const bestMask = steps.find(x => x.cut === best).mask;
  const ties = steps.filter(x => x.cut.capacity === best.capacity).length;
  steps.push({
    mask: bestMask, cut: best, best, line: 6,
    text: `Đã xét ${steps.length} lát cắt. Nhỏ nhất là S = ${setOf([...best.S])}, khả năng thông qua ${best.capacity}${
      ties > 1 ? `. Có ${ties} lát cắt cùng đạt giá trị này` : ''}.`,
  });
  return steps;
}

// Luồng cực đại: Map cung -> luồng. Cách làm được giải thích ở chủ đề 30.
function maxFlow(graph, s, t) {
  const flow = new Map(graph.edges.map(e => [e, 0]));
  for (;;) {
    const via = new Map([[s, null]]);      // đỉnh -> { e, from, room }
    for (const u of via.keys()) {
      for (const e of graph.edges) {
        if (e.from === u && !via.has(e.to) && flow.get(e) < e.weight) via.set(e.to, { e, from: u, room: e.weight - flow.get(e), sign: 1 });
        if (e.to === u && !via.has(e.from) && flow.get(e) > 0) via.set(e.from, { e, from: u, room: flow.get(e), sign: -1 });
      }
    }
    if (!via.has(t)) return flow;
    const path = [];
    for (let x = via.get(t); x; x = via.get(x.from)) path.push(x);
    const add = Math.min(...path.map(x => x.room));
    for (const { e, sign } of path) flow.set(e, flow.get(e) + sign * add);
  }
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;
let flow;

function render(step, last) {
  const { cut } = step;
  const withFlow = $('show-flow').checked;
  const s = $('source').value, t = $('sink').value;
  // view vẽ một bản sao có nhãn cung là chuỗi, nên tìm cung gốc theo id
  const has = (list, e) => list.some(x => x.id === e.id);
  view.render({
    vertex: v => (cut.S.has(v) ? 'waiting' : 'done'),
    edge: e => has(cut.forward, e) ? 'current' : has(cut.backward, e) ? 'back' : '',
    // Đỉnh đã mang tên s, t thì không cần ghi chú thêm
    note: v => (v === s && v !== 's' ? 'phát' : v === t && v !== 't' ? 'thu' : undefined),
  });

  const line = cells => {
    const tr = document.createElement('tr');
    tr.append(...cells);
    return tr;
  };
  const arcs = list => list.map(e => `(${e.from}, ${e.to})`).join(', ') || 'không có';
  const sum = list => list.reduce((total, e) => total + flow.get(e), 0);
  const rows = [
    ['S', setOf([...cut.S])],
    ['T', setOf([...graph.vertices.filter(v => !cut.S.has(v) && v !== t), t])],
    ['Cung S → T', arcs(cut.forward)],
    ['Cung T → S', arcs(cut.backward)],
    ['c(S, T)', cut.capacity],
  ];
  if (withFlow) {
    const out = sum(cut.forward), back = sum(cut.backward);
    rows.push(['Luồng qua lát cắt', `${out} – ${back} = ${out - back}`]);
  }
  $('current').replaceChildren(...rows.map(([name, value]) => line([el('th', name), el('td', value)])));

  // Bảng mọi lát cắt; các lát cắt chưa xét đến được làm mờ
  const all = player.steps.slice(0, -1);
  const now = last ? all.length : step.mask;
  $('cuts-title').textContent = `Các lát cắt: đã xét ${Math.min(now + 1, all.length)} / ${all.length}`;
  $('cuts').replaceChildren(line(['S', 'c(S, T)'].map(x => el('th', x))), ...all.map(x => {
    const seen = x.mask <= now;
    const cls = x.mask === step.mask && !last ? 'current' : !seen ? 'later' : x.cut.capacity === step.best.capacity ? 'picked' : '';
    const tr = line([el('td', setOf([...x.cut.S]), cls), el('td', seen ? x.cut.capacity : '?', cls)]);
    tr.onclick = () => jump(x.mask);
    return tr;
  }));
  const box = $('cuts-box');
  const row = $('cuts').rows[step.mask + 1];
  box.scrollTop = row.offsetTop - box.clientHeight / 2;

  renderCode($('code'), CODE, step.line);
  const value = sum(graph.edges.filter(e => e.from === s)) - sum(graph.edges.filter(e => e.to === s));
  $('status').textContent = step.text + (withFlow ? ` Luồng cực đại có giá trị ${value}.` : '');
  $('status').className = last ? 'status done' : 'status';
}

function jump(mask) {
  player.pause();
  player.go(mask);
}

// Vẽ lại đồ thị với nhãn cung là "khả năng thông qua" hoặc "luồng/khả năng thông qua"
function drawLabels() {
  const copy = new Graph(true);
  copy.vertices = graph.vertices;
  copy.edges = graph.edges.map(e => ({ ...e, weight: $('show-flow').checked ? `${flow.get(e)}/${e.weight}` : e.weight }));
  view.setGraph(copy, Object.fromEntries(view.pos));
}

function start() {
  flow = maxFlow(graph, $('source').value, $('sink').value);
  drawLabels();
  player.load(cutSteps(graph, $('source').value, $('sink').value));
}

// Đỉnh phát và đỉnh thu phải khác nhau: nếu chọn trùng thì đổi đỉnh còn lại
function choose(changed, other) {
  if ($(changed).value === $(other).value) $(other).value = graph.vertices.find(v => v !== $(changed).value);
  start();
}

$('source').onchange = () => choose('source', 'sink');
$('sink').onchange = () => choose('sink', 'source');
$('show-flow').onchange = () => {
  drawLabels();
  player.go(player.index);
};

// Bấm (không kéo) vào một đỉnh: chuyển đỉnh đó giữa S và T
let press = null;
$('graph').addEventListener('pointerdown', ev => {
  const v = ev.target.closest('.vertex')?.dataset.v;
  press = v === undefined ? null : { v, x: ev.clientX, y: ev.clientY };
});
$('graph').addEventListener('pointerup', ev => {
  if (!press || Math.hypot(ev.clientX - press.x, ev.clientY - press.y) > 4) return;
  const middle = graph.vertices.filter(v => v !== $('source').value && v !== $('sink').value);
  const bit = middle.indexOf(press.v);
  if (bit >= 0) jump(player.steps[player.index].mask ^ (1 << bit));
});

setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: g => checkNetwork(g) ?? (g.vertices.length > MAX_VERTICES ? `Demo chỉ xét mạng có tối đa ${MAX_VERTICES} đỉnh.` : null),
  onBuild: g => {
    graph = g;
    for (const id of ['source', 'sink']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    const named = g.vertices.includes('s') && g.vertices.includes('t');
    $('source').value = named ? 's' : g.vertices[0];
    $('sink').value = named ? 't' : g.vertices.at(-1);
    start();
  },
});
