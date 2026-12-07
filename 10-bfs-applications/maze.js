const CODE = [
  'MeCung(S, T)',
  '  dist = ∞ với mọi ô',
  '  dist[S] = 0; Enqueue(Q, S)',
  '  while Q khác rỗng',
  '    u = Dequeue(Q)',
  '    if u = T: lần ngược parent để lấy đường đi',
  '    for each ô v ở trên, phải, dưới, trái của u',
  '      if v trong lưới, không phải tường, dist[v] = ∞',
  '        dist[v] = dist[u] + 1; parent[v] = u',
  '        Enqueue(Q, v)',
  '  return không có đường đi',
];

// '#': tường, '.': ô trống, S: xuất phát, T: đích
const PRESETS = [
  {
    name: 'Mê cung có hai lối đi',
    rows: ['S.#.....#.....', '..#.###.#.###.', '.##.#...#...#.', '....#.#####.#.', '.####.....#.#.', '......###...#.', '.####.#.#####.', '......#.....#T'],
  },
  {
    name: 'Không có đường đến đích',
    rows: ['S.#.....#.....', '..#.###.#.###.', '.##.#...#...#.', '....#.#####.#.', '.####.....#.#.', '......####..#.', '.####.#.#####.', '......#.....#T'],
  },
  {
    name: 'Ít tường (xem BFS lan đều ra xung quanh)',
    rows: ['..............', '..............', '........#.....', '....S...#.....', '........#..T..', '........#.....', '..............', '..............'],
  },
];
const MOVES = [[-1, 0], [0, 1], [1, 0], [0, -1]];

const cellName = i => `(${Math.floor(i / maze.cols)}, ${i % maze.cols})`;

// maze: { rows, cols, wall: [bool], start, target }, ô (r, c) có chỉ số r * cols + c
function parseMaze(rows) {
  const text = rows.join('');
  return {
    rows: rows.length, cols: rows[0].length,
    wall: [...text].map(ch => ch === '#'),
    start: text.indexOf('S'), target: text.indexOf('T'),
  };
}

// Các ô trống chung cạnh với ô i: đồ thị không cần lưu, tính trực tiếp từ lưới
function neighbors({ rows, cols, wall }, i) {
  const r = Math.floor(i / cols), c = i % cols;
  return MOVES.map(([dr, dc]) => [r + dr, c + dc])
    .filter(([y, x]) => y >= 0 && y < rows && x >= 0 && x < cols && !wall[y * cols + x])
    .map(([y, x]) => y * cols + x);
}

// ---- Thuật toán: mỗi lần lấy một ô ra khỏi hàng đợi là một bước ----
function mazeSteps(m) {
  const dist = Array(m.wall.length).fill(Infinity);
  const parent = Array(m.wall.length).fill(null);
  const queue = [], steps = [];
  let done = 0;
  const snap = (line, text, u = null, path = []) =>
    steps.push({ line, text, u, path, done, dist: [...dist], queue: [...queue] });

  dist[m.start] = 0;
  queue.push(m.start);
  snap([1, 2], `Khởi tạo: ô xuất phát ${cellName(m.start)} có dist = 0 và được đưa vào hàng đợi.`);
  while (queue.length > 0) {
    const u = queue.shift();
    done++;
    if (u === m.target) {
      const path = [];
      for (let x = u; x !== null; x = parent[x]) path.unshift(x);
      snap([4, 5], `Đã đến đích. Đường đi ngắn nhất có ${dist[u]} bước.`, u, path);
      return steps;
    }
    const fresh = neighbors(m, u).filter(v => dist[v] === Infinity);
    for (const v of fresh) {
      dist[v] = dist[u] + 1;
      parent[v] = u;
      queue.push(v);
    }
    snap(fresh.length ? [4, 8, 9] : 4, `Lấy ô ${cellName(u)} ra khỏi hàng đợi, dist = ${dist[u]}. ` + (fresh.length
      ? `Đưa vào hàng đợi: ${fresh.map(cellName).join(', ')} với dist = ${dist[u] + 1}.`
      : 'Không có ô mới bên cạnh.'), u);
  }
  snap(10, 'Hàng đợi rỗng mà chưa đến đích: không có đường đi từ S đến T.');
  return steps;
}

// ---- Giao diện ----
const player = new Player($('player'), render);
let maze;

function render(step, last) {
  const inQueue = new Set(step.queue), path = new Set(step.path);
  $('maze').replaceChildren(...maze.wall.map((wall, i) => {
    const d = step.dist[i];
    const isEnd = i === maze.start || i === maze.target;
    const state = wall ? 'wall' : i === step.u || path.has(i) ? 'current'
      : inQueue.has(i) ? 'waiting' : d < Infinity ? 'done' : '';
    return el('div', i === maze.start ? 'S' : i === maze.target ? 'T' : d < Infinity ? d : '', `${state} ${isEnd ? 'end' : ''}`);
  }));
  $('status').textContent = step.text;
  $('status').className = last ? 'status done' : 'status';
  const rows = [
    ['Số ô đã xử lý', step.done],
    ['Số ô trong hàng đợi', step.queue.length],
    ['dist của các ô trong hàng đợi', [...new Set(step.queue.map(i => step.dist[i]))].join(', ') || '–'],
  ];
  $('stats').replaceChildren(...rows.map(([title, value]) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), el('td', value));
    return tr;
  }));
  renderCode($('code'), CODE, step.line);
}

$('maze').onclick = ev => {
  const i = [...$('maze').children].indexOf(ev.target);
  if (i < 0) return;
  const tool = $('tool').value;
  if (i === maze.start || i === maze.target) return;   // S và T không đè lên nhau, không thành tường
  if (tool === 'wall') maze.wall[i] = !maze.wall[i];
  else {
    maze[tool] = i;
    maze.wall[i] = false;
  }
  player.load(mazeSteps(maze));
};

function loadPreset() {
  maze = parseMaze(PRESETS[$('preset').value].rows);
  $('maze').style.gridTemplateColumns = `repeat(${maze.cols}, 1fr)`;
  player.load(mazeSteps(maze));
}

$('preset').append(...PRESETS.map((p, i) => new Option(p.name, i)));
$('preset').onchange = loadPreset;
loadPreset();
