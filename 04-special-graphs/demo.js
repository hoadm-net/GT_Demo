const CX = GraphView.W / 2, CY = GraphView.H / 2;
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

// Các đỉnh 1..n trên đường tròn, đỉnh đầu tiên ở trên cùng
const ring = n => Object.fromEntries(range(1, n).map(i => {
  const a = (2 * Math.PI * (i - 1)) / n - Math.PI / 2;
  return [i, [CX + 180 * Math.cos(a), CY + 175 * Math.sin(a)]];
}));
// k đỉnh cách đều trên một hàng ngang
const row = (labels, y) => Object.fromEntries(labels.map((v, i) =>
  [v, [(GraphView.W * (i + 1)) / (labels.length + 1), y]]));
// Các đỉnh cho trước xếp đều trên đường tròn: không có ba đỉnh nào thẳng hàng
const ringOf = labels => Object.fromEntries(labels.map((v, i) => {
  const a = (2 * Math.PI * i) / labels.length - Math.PI / 2;
  return [v, [CX + 180 * Math.cos(a), CY + 175 * Math.sin(a)]];
}));
const cycleEdges = n => range(1, n).map(i => [i, i % n + 1]);

// Siêu khối: mỗi bit ứng với một hướng vẽ
const CUBE_AXES = {
  1: [[260, 0]],
  2: [[260, 0], [0, 240]],
  3: [[260, 0], [0, 210], [130, -90]],
  4: [[380, 0], [-10, 200], [80, -50], [140, 100]],
};
function cubePositions(labels, n) {
  return Object.fromEntries(labels.map(s => {
    const at = k => CUBE_AXES[n].reduce((sum, axis, i) => sum + (Number(s[i]) - 0.5) * axis[k], 0);
    return [s, [CX + at(0), CY + at(1)]];
  }));
}

// build trả về { edges, pos }; hai công thức dùng để đối chiếu với số đếm được
const FAMILIES = [
  {
    name: 'Đồ thị đầy đủ Kₙ', title: (n) => `K${sub(n)}`, n: [2, 9, 5],
    about: 'Mỗi cặp đỉnh được nối bằng đúng một cạnh.',
    vertices: ['n', n => n], size: ['n(n – 1)/2', n => n * (n - 1) / 2],
    build: n => ({ edges: range(1, n).flatMap(i => range(i + 1, n).map(j => [i, j])), pos: ring(n) }),
  },
  {
    name: 'Đồ thị đường Pₙ', title: (n) => `P${sub(n)}`, n: [2, 9, 5],
    about: 'Các đỉnh nối liên tiếp thành một đường, không khép kín.',
    vertices: ['n', n => n], size: ['n – 1', n => n - 1],
    build: n => ({ edges: range(1, n - 1).map(i => [i, i + 1]), pos: row(range(1, n), CY) }),
  },
  {
    name: 'Đồ thị vòng Cₙ', title: (n) => `C${sub(n)}`, n: [3, 10, 6],
    about: 'Các đỉnh nối liên tiếp thành một vòng khép kín.',
    vertices: ['n', n => n], size: ['n', n => n],
    build: n => ({ edges: cycleEdges(n), pos: ring(n) }),
  },
  {
    name: 'Đồ thị bánh xe Wₙ', title: (n) => `W${sub(n)}`, n: [4, 11, 7],
    about: 'Lấy đồ thị vòng Cₙ₋₁, thêm đỉnh tâm 0 và nối tâm với mọi đỉnh trên vòng. Tổng cộng có n đỉnh.',
    vertices: ['n', n => n], size: ['2(n – 1)', n => 2 * (n - 1)],
    build: n => ({
      edges: [...cycleEdges(n - 1), ...range(1, n - 1).map(i => [0, i])],
      pos: { ...ring(n - 1), 0: n === 4 ? [CX, CY + 5] : [CX, CY] },
    }),
  },
  {
    name: 'Siêu khối Qₙ', title: (n) => `Q${sub(n)}`, n: [1, 4, 3], cube: true,
    about: 'Mỗi đỉnh là một chuỗi n bit. Hai đỉnh kề nhau khi hai chuỗi khác nhau đúng 1 bit.',
    vertices: ['2ⁿ', n => 2 ** n], size: ['n · 2ⁿ⁻¹', n => n * 2 ** (n - 1)],
    build: n => {
      const label = x => x.toString(2).padStart(n, '0');
      const all = range(0, 2 ** n - 1);
      return {
        edges: all.flatMap(x => range(0, n - 1).filter(i => !(x >> i & 1)).map(i => [label(x), label(x | 1 << i)])),
        pos: cubePositions(all.map(label), n),
      };
    },
  },
  {
    name: 'Hai phía đầy đủ Kₘ,ₙ', title: (n, m) => `K${sub(m)},${sub(n)}`, m: [1, 6, 3], n: [1, 6, 3],
    about: 'Đỉnh chia thành hai phía A và B. Mỗi đỉnh phía A nối với mọi đỉnh phía B.',
    vertices: ['m + n', (n, m) => m + n], size: ['m · n', (n, m) => m * n],
    build: (n, m) => {
      const A = range(1, m).map(i => `A${i}`), B = range(1, n).map(i => `B${i}`);
      return { edges: A.flatMap(a => B.map(b => [a, b])), pos: { ...row(A, 80), ...row(B, 340) } };
    },
  },
];

function sub(k) {
  return String(k).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
}

// ---- Kiểm tra hai phía: tô 2 màu bằng BFS ----
// Trả về { side: Map đỉnh -> 0/1 } nếu hai phía, ngược lại { oddCycle: [đỉnh...] }
function checkBipartite(graph) {
  const adj = graph.adjacency();
  const side = new Map(), parent = new Map();
  for (const s of graph.vertices) {
    if (side.has(s)) continue;
    side.set(s, 0);
    parent.set(s, null);
    const queue = [s];
    while (queue.length > 0) {
      const u = queue.shift();
      for (const { to: v } of adj.get(u)) {
        if (!side.has(v)) {
          side.set(v, 1 - side.get(u));
          parent.set(v, u);
          queue.push(v);
        } else if (side.get(v) === side.get(u)) {
          return { oddCycle: oddCycle(u, v, parent) };
        }
      }
    }
  }
  return { side };
}

// Cạnh {u, v} nối hai đỉnh cùng màu: ghép hai đường đi trong cây BFS lên tổ tiên chung gần nhất
function oddCycle(u, v, parent) {
  const up = x => { const path = []; for (; x !== null; x = parent.get(x)) path.push(x); return path; };
  const pu = up(u), pv = up(v);
  const meet = pu.find(x => pv.includes(x));
  return [...pu.slice(0, pu.indexOf(meet) + 1), ...pv.slice(0, pv.indexOf(meet)).reverse()];
}

// ---- Giao diện ----
const view = new GraphView($('graph'));
let graph, family;

function setLegend(items) {
  $('legend').replaceChildren(...items.map(([text, cls]) => el('span', text, cls)));
}

function update() {
  const n = Number($('n').value), m = Number($('m').value);
  $('n-value').textContent = n;
  $('m-value').textContent = m;

  const base = family.build(n, m);
  const original = Graph.parse(base.edges.map(e => e.join(' ')).join('\n'));
  const complement = $('complement').checked;
  const name = family.title(n, m);
  const count = original.vertices.length, full = count * (count - 1) / 2;
  if (complement) {
    // Đồ thị bù: giữ nguyên các đỉnh, nối hai đỉnh khi chúng không kề nhau trong đồ thị gốc
    const has = new Set(original.edges.flatMap(e => [`${e.from} ${e.to}`, `${e.to} ${e.from}`]));
    const V = original.vertices;
    const lines = [...V];                       // mỗi đỉnh một dòng, để giữ cả đỉnh cô lập
    V.forEach((u, i) => V.slice(i + 1).forEach(v => { if (!has.has(`${u} ${v}`)) lines.push(`${u} ${v}`); }));
    graph = Graph.parse(lines.join('\n'));
    view.setGraph(graph, family.cube ? base.pos : ringOf(V));
  } else {
    graph = original;
    view.setGraph(graph, base.pos);
  }

  const adj = graph.adjacency();
  const degrees = [...new Set(graph.vertices.map(v => adj.get(v).length))].sort((a, b) => a - b);
  const result = checkBipartite(graph);
  const rows = [
    ['Tính chất', 'Giá trị', 'Công thức / điều kiện'],
    ['Số đỉnh', graph.vertices.length, complement ? `giữ nguyên các đỉnh của ${name}` : `${family.vertices[0]} = ${family.vertices[1](n, m)}`],
    ['Số cạnh', graph.edges.length, complement
      ? `${count}(${count} – 1)/2 – ${original.edges.length} = ${full - original.edges.length}`
      : `${family.size[0]} = ${family.size[1](n, m)}`],
    ['Các bậc xuất hiện', degrees.join(', '), ''],
    ['Chính quy', degrees.length === 1 ? `Có, bậc ${degrees[0]}` : 'Không', 'mọi đỉnh cùng bậc'],
    ['Hai phía', result.side ? 'Có' : 'Không', 'không có chu trình độ dài lẻ'],
  ];
  $('name').textContent = complement ? `Tính chất của đồ thị bù của ${name}` : `Tính chất của ${name}`;
  const about = complement
    ? `Đồ thị bù của ${name}: giữ nguyên các đỉnh, hai đỉnh kề nhau khi chúng không kề nhau trong ${name}. ${name} có ${original.edges.length} cạnh, đồ thị bù có ${graph.edges.length} cạnh, cộng lại bằng ${full} cạnh của K${sub(count)}.`
    : family.about;
  $('facts').replaceChildren(...rows.map((cells, i) => {
    const tr = document.createElement('tr');
    tr.append(...cells.map((c, j) => el(i === 0 || j === 0 ? 'th' : 'td', c)));
    return tr;
  }));

  if (!$('show-sides').checked) {
    $('status').textContent = about;
    view.render({});
    setLegend([]);
  } else if (result.side) {
    const list = k => graph.vertices.filter(v => result.side.get(v) === k).join(', ');
    $('status').textContent = `Là đồ thị hai phía: {${list(0)}} và {${list(1)}}. Mọi cạnh đều nối hai phía khác nhau.`;
    view.render({ vertex: v => result.side.get(v) ? 'done' : 'waiting' });
    setLegend([['Phía thứ nhất', 'waiting'], ['Phía thứ hai', 'done']]);
  } else {
    const c = result.oddCycle;
    const next = new Map(c.map((v, i) => [v, c[(i + 1) % c.length]]));
    $('status').textContent = `Không phải đồ thị hai phía, vì có chu trình độ dài lẻ: ${[...c, c[0]].join(', ')} (độ dài ${c.length}).`;
    view.render({
      vertex: v => next.has(v) ? 'current' : '',
      edge: e => next.get(e.from) === e.to || next.get(e.to) === e.from ? 'current' : '',
    });
    setLegend([['Chu trình độ dài lẻ', 'current']]);
  }
}

function setSlider(id, [min, max, value]) {
  Object.assign($(id), { min, max, value });
}

function selectFamily() {
  family = FAMILIES[$('family').value];
  setSlider('n', family.n);
  if (family.m) setSlider('m', family.m);
  $('m-field').hidden = !family.m;
  update();
}

$('family').append(...FAMILIES.map((f, i) => new Option(f.name, i)));
$('family').onchange = selectFamily;
$('n').oninput = $('m').oninput = $('show-sides').onchange = $('complement').onchange = update;
selectFamily();
