const CODE = [
  'FloydWarshall(W)',
  '  D = W',
  '  next[i][j] = j nếu có cạnh (i, j), ngược lại null',
  '  for each k',
  '    for each i',
  '      for each j',
  '        if D[i][k] + D[k][j] < D[i][j]',
  '          D[i][j] = D[i][k] + D[k][j]',
  '          next[i][j] = next[i][k]',
  '    if có D[i][i] < 0: return false   // chu trình âm',
  '  return true',
];

const PRESETS = [
  {
    name: 'Có hướng, có cạnh âm', directed: true,
    edges: '0 1 3\n0 3 7\n1 0 8\n1 2 -2\n2 0 5\n2 3 1\n3 0 2',
    pos: { 0: [160, 80], 1: [560, 80], 2: [560, 340], 3: [160, 340] },
  },
  {
    name: 'Vô hướng', directed: false,
    edges: 'A B 4\nA C 1\nB C 2\nB D 5\nC D 8\nD E 3',
    pos: { A: [80, 210], B: [260, 80], C: [260, 340], D: [450, 210], E: [640, 210] },
  },
  {
    name: 'Có cặp đỉnh không đến được', directed: true,
    edges: '0 1 2\n0 2 6\n1 2 3\n3 2 1',
    pos: { 0: [110, 210], 1: [320, 80], 2: [430, 310], 3: [620, 130] },
  },
  {
    name: 'Có chu trình âm', directed: true,
    edges: '0 1 4\n1 2 3\n2 3 -6\n3 1 2',
    pos: { 0: [100, 210], 1: [300, 210], 2: [560, 80], 3: [560, 340] },
  },
];

const show = x => (x === Infinity ? '∞' : x);
const term = x => (x < 0 ? `(${x})` : show(x));
const copy = m => m.map(row => [...row]);

// Đường đi từ i đến j theo ma trận next, dạng dãy chỉ số. [] nếu không có đường đi.
function pathOf(next, i, j) {
  if (i === j) return [i];
  if (next[i][j] === null) return [];
  const path = [i];
  while (i !== j) path.push(i = next[i][j]);
  return path;
}

// ---- Thuật toán Floyd–Warshall ----
// byRound: true thì mỗi vòng k là một bước, ngược lại mỗi cặp (i, j) là một bước
function floydWarshallSteps(graph, byRound = false) {
  const names = graph.vertices;
  const n = names.length;
  const index = new Map(names.map((v, i) => [v, i]));
  const dist = names.map((_, i) => names.map((_, j) => (i === j ? 0 : Infinity)));
  const next = names.map(() => names.map(() => null));
  for (const e of graph.edges) {
    const u = index.get(e.from), v = index.get(e.to);
    dist[u][v] = e.weight;
    next[u][v] = v;
    if (!graph.directed) {
      dist[v][u] = e.weight;
      next[v][u] = u;
    }
  }

  const steps = [];
  let k = -1;
  let changed = [];     // các ô [i, j] giảm ở vòng k hiện tại
  const snap = (line, text, more = {}) => steps.push({
    line, text, k, changed: [...changed], dist: copy(dist), next: copy(next), cell: null, path: [], cycle: null, ...more,
  });

  snap([1, 2], 'Khởi tạo: D là ma trận trọng số, tức là chỉ đi trực tiếp bằng một cạnh, chưa qua đỉnh trung gian nào.');
  for (k = 0; k < n; k++) {
    const K = names[k];
    const before = copy(next);
    changed = [];
    if (!byRound) snap(3, `Vòng k = ${K}: cho phép đi qua đỉnh ${K}. Dòng ${K} và cột ${K} không đổi trong vòng này.`);

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        // Dòng k và cột k không thể giảm vì D[k][k] = 0; thiếu một trong hai đoạn thì không đi qua k được
        if (i === k || j === k || dist[i][k] === Infinity || dist[k][j] === Infinity) continue;
        const sum = dist[i][k] + dist[k][j];
        const old = dist[i][j];
        const better = sum < old;
        if (i === j && !better) continue;      // đi một vòng về lại i mà không âm thì không có gì để xét
        const [I, J] = [names[i], names[j]];
        const expr = `D[${I}][${K}] + D[${K}][${J}] = ${dist[i][k]} + ${term(dist[k][j])} = ${sum}`;
        if (better) {
          dist[i][j] = sum;
          next[i][j] = next[i][k];
          changed.push([i, j]);
        }
        if (!byRound) {
          snap(better ? [6, 7, 8] : 6, better
            ? `Từ ${I} đến ${J} qua ${K}: ${expr} < ${show(old)}, nên D[${I}][${J}] = ${sum}, next[${I}][${J}] = ${names[next[i][j]]}.`
            : `Từ ${I} đến ${J} qua ${K}: ${expr} không nhỏ hơn D[${I}][${J}] = ${show(old)}, giữ nguyên.`,
          { cell: [i, j], path: [...pathOf(before, i, k), ...pathOf(before, k, j).slice(1)] });
        }
      }
    }

    const bad = names.findIndex((_, i) => dist[i][i] < 0);
    if (bad >= 0) {
      const cycle = [...pathOf(before, bad, k), ...pathOf(before, k, bad).slice(1)];
      snap(9, `D[${names[bad]}][${names[bad]}] = ${dist[bad][bad]} < 0: đi ${cycle.map(i => names[i]).join(' → ')} có tổng trọng số âm. Đồ thị có chu trình âm, dừng thuật toán.`, { cycle });
      return steps;
    }
    const list = changed.map(([i, j]) => `D[${names[i]}][${names[j]}] = ${dist[i][j]}`).join(', ');
    snap(byRound ? [3, 4, 5, 6, 7, 8] : 9, `Hết vòng k = ${K}. ${list ? `Các ô đã giảm: ${list}.` : 'Không có ô nào giảm.'}`);
  }
  k = n;
  changed = [];
  snap(10, 'Hoàn thành, không có chu trình âm.');
  return steps;
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
const player = new Player($('player'), render);
let graph;

function renderMatrix(table, matrix, text, step, picked) {
  const same = (a, i, j) => a !== null && a[0] === i && a[1] === j;
  const row = cells => {
    const tr = document.createElement('tr');
    tr.append(...cells);
    return tr;
  };
  const head = document.createElement('thead');
  const body = document.createElement('tbody');
  head.append(row([el('th', 'i \\ j'), ...graph.vertices.map(v => el('th', v))]));
  body.append(...matrix.map((values, i) => row([el('th', graph.vertices[i]), ...values.map((x, j) => {
    const changed = step.changed.some(c => same(c, i, j));
    const td = el('td', text(x), [
      x === Infinity || x === null ? 'blank' : changed ? 'filled' : '',
      i === step.k || j === step.k ? 'scan' : '',
      same(step.cell, i, j) || same(picked, i, j) ? 'current' : '',
    ].join(' '));
    td.onclick = () => {
      $('from').value = graph.vertices[i];
      $('to').value = graph.vertices[j];
      showPath();
    };
    return td;
  })])));
  table.replaceChildren(head, body);
}

function render(step, last) {
  const names = graph.vertices;
  const answer = last && !step.cycle;
  const i = names.indexOf($('from').value), j = names.indexOf($('to').value);
  const path = (step.cycle ?? (answer ? pathOf(step.next, i, j) : step.path)).map(x => names[x]);
  const onPath = e => path.some((v, x) => x > 0 && (
    (e.from === path[x - 1] && e.to === v) || (!graph.directed && e.to === path[x - 1] && e.from === v)));
  const ends = step.cell ? step.cell.map(x => names[x]) : [];

  view.render({
    vertex: v => (step.cycle || answer) && path.includes(v) ? 'current'
      : answer ? ''
      : v === names[step.k] ? 'current'
      : ends.includes(v) ? 'waiting'
      : names.indexOf(v) < step.k ? 'done' : '',
    edge: e => onPath(e) ? (step.cycle ? 'back' : 'current') : '',
  });
  const picked = answer ? [i, j] : null;
  renderMatrix($('dist'), step.dist, show, step, picked);
  renderMatrix($('next'), step.next, x => (x === null ? '–' : names[x]), step, picked);
  renderCode($('code'), CODE, step.line);

  $('status').textContent = !answer ? step.text : path.length
    ? `${step.text} Đường đi ngắn nhất từ ${names[i]} đến ${names[j]}: ${path.join(' → ')}, trọng số ${step.dist[i][j]}.`
    : `${step.text} Không có đường đi từ ${names[i]} đến ${names[j]}.`;
  $('status').className = `status ${step.cycle ? 'wrong' : last ? 'done' : ''}`;
}

function showPath() {
  player.pause();
  player.go(player.steps.length - 1);
}

function start() {
  player.load(floydWarshallSteps(graph, $('detail').value === 'round'));
}

$('detail').onchange = start;
$('from').onchange = showPath;
$('to').onchange = showPath;
setupGraphInput({
  presets: PRESETS,
  view,
  weighted: true,
  validate: checkSignedWeights,
  onBuild: g => {
    graph = g;
    for (const id of ['from', 'to']) $(id).replaceChildren(...g.vertices.map(v => new Option(v, v)));
    $('to').selectedIndex = g.vertices.length - 1;
    start();
  },
});
