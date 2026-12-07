const CODE = [
  'Dijkstra(G, s)',
  '  for each v: dist[v] = ∞; parent[v] = null',
  '  dist[s] = 0; chưa chốt đỉnh nào',
  '  while còn đỉnh chưa chốt',
  '    u = đỉnh chưa chốt có dist nhỏ nhất',
  '    if dist[u] = ∞: dừng',
  '    chốt u',
  '    for each đỉnh v kề với u, v chưa chốt',
  '      if dist[u] + w(u, v) < dist[v]',
  '        dist[v] = dist[u] + w(u, v)',
  '        parent[v] = u',
];
const CODES = {
  plain: CODE,
  shift: ['Cộng c vào mọi cạnh, rồi Dijkstra(G, s)', ...CODE.slice(1)],
  reopen: [...CODE.slice(0, 7), '    for each đỉnh v kề với u', ...CODE.slice(8), '        nếu v đã chốt: bỏ chốt v'],
};

const PRESETS = [
  {
    name: 'Một cạnh âm làm Dijkstra sai', directed: true,
    edges: '0 1 5\n0 2 2\n1 2 -4\n2 3 1',
    pos: { 0: [90, 210], 1: [330, 80], 2: [330, 340], 3: [600, 340] },
  },
  {
    name: 'Có cạnh âm nhưng Dijkstra vẫn đúng', directed: true,
    edges: '0 1 -2\n0 2 4\n1 2 3\n1 3 6\n2 3 1',
    pos: { 0: [90, 210], 1: [330, 80], 2: [330, 340], 3: [600, 210] },
  },
  {
    name: 'Có chu trình âm', directed: true,
    edges: '0 1 4\n1 2 3\n2 3 -6\n3 1 2\n3 4 5',
    pos: { 0: [70, 210], 1: [230, 210], 2: [400, 80], 3: [400, 340], 4: [640, 340] },
  },
  {
    name: 'Mở lại rất nhiều lần', directed: true,
    edges: '0 1 4\n0 2 0\n1 2 -8\n2 3 2\n2 4 0\n3 4 -4\n4 5 1\n4 6 0\n5 6 -2',
    pos: { 0: [60, 300], 1: [160, 110], 2: [260, 300], 3: [360, 110], 4: [460, 300], 5: [560, 110], 6: [660, 300] },
  },
];

const show = x => (x === Infinity ? '∞' : x === -Infinity ? '–∞' : x);
const term = x => (x < 0 ? `(${x})` : x);

// Khoảng cách đúng δ(s, v), bằng –∞ nếu đến được v từ một chu trình âm (cách tính: chủ đề 18)
function trueDistances(graph, s) {
  const adj = graph.adjacency();
  const n = graph.vertices.length;
  const delta = new Map(graph.vertices.map(v => [v, v === s ? 0 : Infinity]));
  for (let round = 1; round < 2 * n; round++) {
    for (const u of graph.vertices) {
      for (const { to, edge } of adj.get(u)) {
        // Sau n – 1 lượt mà vẫn giảm được thì có chu trình âm
        if (delta.get(u) + edge.weight < delta.get(to)) {
          delta.set(to, round < n ? delta.get(u) + edge.weight : -Infinity);
        }
      }
    }
  }
  return delta;
}

// Đồ thị mới có mọi trọng số tăng thêm c, giữ nguyên id của cạnh
function shifted(graph, c) {
  const g = new Graph(graph.directed);
  g.vertices = graph.vertices;
  g.edges = graph.edges.map(e => ({ ...e, weight: e.weight + c }));
  return g;
}

// ---- Dijkstra. reopen: cho phép mở lại đỉnh đã chốt; maxRounds: số vòng tối đa ----
function dijkstraSteps(graph, s, { reopen = false, maxRounds = Infinity, intro = null } = {}) {
  const adj = graph.adjacency();
  const label = new Map(graph.vertices.map(v => [v, { dist: Infinity, parent: null }]));
  const via = new Map();      // v -> cạnh nối parent[v] với v
  const done = new Set();
  const wrong = new Set();    // các cạnh cho thấy một đỉnh đã bị chốt sai
  const rounds = [];
  const steps = [];
  let changed = new Set();
  const dist = v => label.get(v).dist;
  const snap = (line, text, u = null, v = null, edge = null) => steps.push({
    line, text, u, v, edge, labels: new Map(label), done: new Set(done), via: new Map(via),
    wrong: new Set(wrong), rounds: [...rounds], changed: new Set(changed),
  });

  if (intro) snap(0, intro);
  label.set(s, { dist: 0, parent: null });
  snap([1, 2], `Khởi tạo: dist[${s}] = 0, các đỉnh khác có dist = ∞.`, null, s);

  while (done.size < graph.vertices.length) {
    const open = graph.vertices.filter(v => !done.has(v));
    const u = open.reduce((a, b) => (dist(b) < dist(a) ? b : a));   // bằng nhau thì chọn nhãn nhỏ hơn
    if (dist(u) === Infinity) {
      snap([4, 5], `Các đỉnh còn lại (${open.join(', ')}) đều có dist = ∞. Dừng thuật toán.`);
      break;
    }
    if (rounds.length >= maxRounds) {
      snap(3, `Đã qua ${rounds.length} vòng mà vẫn còn đỉnh bị mở lại. Do có chu trình âm, việc này lặp mãi, nên demo dừng ở đây.`);
      break;
    }
    const again = rounds.some(r => r.pick === u);
    rounds.push({ labels: new Map(label), closed: new Set(done), pick: u });
    done.add(u);
    changed = new Set();
    snap([4, 6], `Chọn ${u} có dist nhỏ nhất trong các đỉnh chưa chốt và chốt${again ? ' lại' : ''} dist[${u}] = ${dist(u)}.`, u);

    for (const { to: v, edge } of adj.get(u)) {
      const next = dist(u) + edge.weight;
      const sum = `${dist(u)} + ${term(edge.weight)} = ${next}`;
      const closed = done.has(v);
      if (closed && next >= dist(v)) continue;
      if (closed && !reopen) {
        wrong.add(edge);
        snap(7, `Đỉnh ${v} đã chốt nên Dijkstra bỏ qua cạnh (${u}, ${v}). Nhưng ${sum} < dist[${v}] = ${dist(v)}: đỉnh ${v} đã bị chốt quá sớm!`, u, v, edge);
      } else if (next < dist(v)) {
        const old = dist(v);
        label.set(v, { dist: next, parent: u });
        via.set(v, edge);
        changed.add(v);
        done.delete(v);
        snap(closed ? [8, 9, 10, 11] : [8, 9, 10],
          `Nới lỏng (${u}, ${v}): ${sum} < ${show(old)}, nên dist[${v}] = ${next}, parent[${v}] = ${u}.${closed ? ` Đỉnh ${v} đã chốt, phải mở lại.` : ''}`, u, v, edge);
      } else {
        snap(8, `Nới lỏng (${u}, ${v}): ${sum} không nhỏ hơn dist[${v}] = ${dist(v)}, giữ nguyên.`, u, v, edge);
      }
    }
  }
  snap(null, 'Kết thúc.');
  return steps;
}

// Đường đi theo parent: [] nếu không đến được, null nếu parent tạo thành vòng (do chu trình âm)
function pathTo(labels, t) {
  const path = [];
  if (labels.get(t).dist === Infinity) return path;
  for (let v = t; v !== null; v = labels.get(v).parent) {
    if (path.includes(v)) return null;
    path.unshift(v);
  }
  return path;
}

// So đường đi tìm được với δ: [{ v, path, weight, delta, ok }], weight tính theo đồ thị gốc
function compare(graph, step, delta) {
  return graph.vertices.map(v => {
    const path = pathTo(step.labels, v);
    const weight = path === null ? null : path.length === 0 ? Infinity
      : path.slice(1).reduce((sum, x) => sum + graph.edges[step.via.get(x).id].weight, 0);
    return { v, path, weight, delta: delta.get(v), ok: weight === delta.get(v) };
  });
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;    // đồ thị gốc
let delta;

function renderResult(rows) {
  const line = cells => {
    const tr = document.createElement('tr');
    tr.append(...cells);
    return tr;
  };
  $('result').replaceChildren(
    line(['v', 'Đường đi tìm được', 'Trọng số', 'δ(s, v)', ''].map(t => el('th', t))),
    ...rows.map(r => line([
      el('th', r.v),
      el('td', r.path === null ? 'đi vòng mãi' : r.path.join(' → ') || 'không có'),
      el('td', r.weight === null ? '–' : show(r.weight)),
      el('td', show(r.delta)),
      el('td', r.ok ? 'Đúng' : 'Sai', r.ok ? 'kind-tree' : 'kind-back'),
    ])),
  );
}

function verdict(step, rows) {
  const bad = rows.filter(r => !r.ok).map(r => r.v);
  const count = `Kết thúc sau ${step.rounds.length} vòng.`;
  if (rows.some(r => r.delta === -Infinity)) {
    return `Có chu trình âm đến được từ ${$('source').value}, nên không có đường đi ngắn nhất đến: ${rows.filter(r => r.delta === -Infinity).map(r => r.v).join(', ')}. ${
      $('mode').value === 'reopen' ? 'Cách này không tự dừng.' : 'Thuật toán vẫn dừng và không hề báo lỗi.'}`;
  }
  return bad.length ? `${count} Kết quả sai ở đỉnh: ${bad.join(', ')}.` : `${count} Mọi đường đi tìm được đều là ngắn nhất.`;
}

function render(step, last) {
  const tree = new Set([...step.done].map(v => step.via.get(v)));
  view.render({
    vertex: v => v === step.u ? 'current' : step.done.has(v) ? 'done'
      : step.labels.get(v).dist < Infinity ? 'waiting' : '',
    edge: e => step.wrong.has(e) ? 'back' : e === step.edge ? 'current' : tree.has(e) ? 'tree' : '',
    note: v => show(step.labels.get(v).dist),
  });

  const live = { labels: step.labels, closed: step.done, pick: null, v: step.v, changed: step.changed };
  const finished = last || step.done.size === graph.vertices.length;
  renderRounds($('rounds'), graph.vertices, finished ? step.rounds : [...step.rounds, live]);
  $('rounds-box').scrollTop = $('rounds-box').scrollHeight;

  // Bước cuối: thay mã giả bằng bảng so sánh với δ
  $('code-panel').hidden = last;
  $('result-panel').hidden = !last;
  renderCode($('code'), CODES[$('mode').value], step.line);
  const rows = last ? compare(graph, step, delta) : [];
  renderResult(rows);
  $('status').textContent = last ? verdict(step, rows) : step.text;
  $('status').className = `status ${last ? (rows.every(r => r.ok) ? 'done' : 'wrong') : step.wrong.has(step.edge) ? 'wrong' : ''}`;
}

function start() {
  const mode = $('mode').value;
  const s = $('source').value;
  delta = trueDistances(graph, s);
  const options = {};
  let shownGraph = graph;
  if (mode === 'shift') {
    const c = Math.max(0, ...graph.edges.map(e => -e.weight));
    shownGraph = shifted(graph, c);
    options.intro = c > 0
      ? `Cạnh nhỏ nhất có trọng số ${-c}. Cộng c = ${c} vào mọi cạnh để không còn cạnh âm.`
      : 'Đồ thị không có cạnh âm, nên c = 0.';
  }
  if (mode === 'reopen') {
    options.reopen = true;
    if ([...delta.values()].includes(-Infinity)) options.maxRounds = 3 * graph.vertices.length;
  }
  view.setGraph(shownGraph, Object.fromEntries(view.pos));
  player.load(dijkstraSteps(shownGraph, s, options));
}

$('mode').onchange = start;
$('source').onchange = start;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: g => {
    const bad = g.edges.find(e => !Number.isInteger(e.weight));
    if (bad) return `Cạnh ${bad.from} – ${bad.to} cần có trọng số là số nguyên.`;
    if (!g.directed && g.edges.some(e => e.weight < 0)) {
      return 'Trong đồ thị vô hướng, một cạnh âm đã tạo ra chu trình âm. Hãy chọn "Có hướng".';
    }
    return null;
  },
  onBuild: g => {
    graph = g;
    $('source').replaceChildren(...g.vertices.map(v => new Option(v, v)));
    start();
  },
});
