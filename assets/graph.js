// Đồ thị dùng chung: đọc danh sách cạnh, tạo danh sách kề và vẽ bằng SVG.
// Dùng script thường (không phải ES module) để mở được trực tiếp qua file://

class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.vertices = [];  // nhãn đỉnh, dạng chuỗi
    this.edges = [];     // { id, from, to, weight } — weight là null nếu không có
  }

  // Mỗi dòng: "u v", "u v trọng_số", hoặc "u" (đỉnh cô lập).
  // Ném Error kèm số dòng khi dữ liệu sai.
  static parse(text, directed = false) {
    const g = new Graph(directed);
    const labels = new Set();
    const seen = new Set();
    text.split('\n').forEach((line, i) => {
      const parts = line.trim().split(/[\s,]+/).filter(Boolean);
      if (parts.length === 0) return;
      const fail = msg => { throw new Error(`Dòng ${i + 1}: ${msg}`); };
      if (parts.length > 3) fail('mỗi dòng có dạng "u v" hoặc "u v trọng_số".');
      const [u, v, w] = parts;
      labels.add(u);
      if (v === undefined) return;
      if (u === v) fail(`demo không hỗ trợ khuyên (${u} – ${v}).`);
      const key = JSON.stringify(directed ? [u, v] : [u, v].sort());
      if (seen.has(key)) fail(`cạnh ${u} – ${v} bị lặp.`);
      const weight = w === undefined ? null : Number(w);
      if (weight !== null && !Number.isFinite(weight)) fail(`trọng số "${w}" không phải là số.`);
      seen.add(key);
      labels.add(v);
      g.edges.push({ id: g.edges.length, from: u, to: v, weight });
    });
    if (labels.size === 0) throw new Error('Đồ thị chưa có đỉnh nào.');
    g.vertices = [...labels].sort(Graph.compare);
    return g;
  }

  static compare(a, b) {
    return a.localeCompare(b, 'vi', { numeric: true });
  }

  // Map: đỉnh -> [{ to, edge }], các đỉnh kề xếp tăng dần theo nhãn
  adjacency() {
    const adj = new Map(this.vertices.map(v => [v, []]));
    for (const e of this.edges) {
      adj.get(e.from).push({ to: e.to, edge: e });
      if (!this.directed) adj.get(e.to).push({ to: e.from, edge: e });
    }
    for (const list of adj.values()) list.sort((a, b) => Graph.compare(a.to, b.to));
    return adj;
  }
}

class GraphView {
  static W = 720;
  static H = 420;
  static R = 22;

  constructor(svg) {
    this.svg = svg;
    this.graph = null;
    this.pos = new Map();
    this.state = {};
    this.bend = () => null;   // độ cong của từng cạnh (null: mặc định), xem treeLayout
    svg.classList.add('graph');
    svg.setAttribute('viewBox', `0 0 ${GraphView.W} ${GraphView.H}`);

    // Kéo thả đỉnh
    let dragging = null;
    svg.addEventListener('pointerdown', ev => {
      const el = ev.target.closest('.vertex');
      if (!el) return;
      dragging = el.dataset.v;
      svg.setPointerCapture(ev.pointerId);
    });
    svg.addEventListener('pointermove', ev => {
      if (dragging === null) return;
      const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const m = GraphView.R + 4;
      this.pos.set(dragging, [
        Math.min(GraphView.W - m, Math.max(m, p.x)),
        Math.min(GraphView.H - m, Math.max(m, p.y)),
      ]);
      this.draw();
    });
    const stop = () => { dragging = null; };
    svg.addEventListener('pointerup', stop);
    svg.addEventListener('pointercancel', stop);
  }

  // positions: { đỉnh: [x, y] }. Thiếu tọa độ của đỉnh nào thì xếp cả đồ thị lên đường tròn.
  setGraph(graph, positions = {}) {
    this.graph = graph;
    this.state = {};
    const n = graph.vertices.length;
    const complete = graph.vertices.every(v => Object.hasOwn(positions, v));
    this.pos = new Map(graph.vertices.map((v, i) => {
      if (complete) return [v, positions[v]];
      const a = (2 * Math.PI * i) / n - Math.PI / 2;
      return [v, [GraphView.W / 2 + 260 * Math.cos(a), GraphView.H / 2 + 165 * Math.sin(a)]];
    }));
    this.draw();
  }

  // state: { vertex: v => 'tên class', edge: e => 'tên class', note: v => 'ghi chú cạnh đỉnh' }
  render(state) {
    this.state = state;
    this.draw();
  }

  draw() {
    this.svg.replaceChildren();
    for (const e of this.graph.edges) this.drawEdge(e);
    for (const v of this.graph.vertices) this.drawVertex(v);
  }

  // Điểm điều khiển của đường cong vẽ cạnh e, kèm pháp tuyến và độ cong
  curve(e) {
    const [x1, y1] = this.pos.get(e.from);
    const [x2, y2] = this.pos.get(e.to);
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
    // Hai cung ngược chiều nhau thì uốn cong để không đè lên nhau
    const twoWay = this.graph.directed && this.graph.edges.some(o => o.from === e.to && o.to === e.from);
    const bend = this.bend(e) ?? (twoWay ? 45 : 0);
    return { cx: (x1 + x2) / 2 + nx * bend, cy: (y1 + y2) / 2 + ny * bend, nx, ny, bend };
  }

  drawEdge(e) {
    const R = GraphView.R;
    const [x1, y1] = this.pos.get(e.from);
    const [x2, y2] = this.pos.get(e.to);
    const { cx, cy, nx, ny, bend } = this.curve(e);

    const toward = (x, y, d) => {
      const l = Math.hypot(cx - x, cy - y) || 1;
      return [x + ((cx - x) / l) * d, y + ((cy - y) / l) * d];
    };
    const [sx, sy] = toward(x1, y1, R);
    const [tx, ty] = toward(x2, y2, R + 3);                              // mũi tên
    const [ex, ey] = toward(x2, y2, this.graph.directed ? R + 13 : R);   // cuối nét vẽ

    const g = this.add(this.svg, 'g', { class: `edge ${this.state.edge?.(e) ?? ''}` });
    this.add(g, 'path', { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}` });
    if (this.graph.directed) {
      const l = Math.hypot(tx - ex, ty - ey) || 1;
      const px = (-(ty - ey) / l) * 6, py = ((tx - ex) / l) * 6;
      this.add(g, 'polygon', { points: `${tx},${ty} ${ex + px},${ey + py} ${ex - px},${ey - py}` });
    }
    if (e.weight !== null) {
      const off = bend / 2 + (bend === 45 ? 0 : bend < 0 ? -12 : 12);
      this.add(g, 'text', { x: (x1 + x2) / 2 + nx * off, y: (y1 + y2) / 2 + ny * off }, e.weight);
    }
  }

  drawVertex(v) {
    const [x, y] = this.pos.get(v);
    const g = this.add(this.svg, 'g', { class: `vertex ${this.state.vertex?.(v) ?? ''}`, 'data-v': v });
    this.add(g, 'circle', { cx: x, cy: y, r: GraphView.R });
    this.add(g, 'text', { x, y }, v);
    const note = this.state.note?.(v);
    if (note !== undefined) {
      const [nx, ny] = this.notePosition(v);
      this.add(g, 'text', { x: nx, y: ny, class: 'note' }, note);
    }
  }

  // Chỗ ghi chú quanh đỉnh v, tránh các cạnh liên thuộc để không che mũi tên.
  // Ưu tiên góc trên bên phải; nếu vướng cạnh thì chọn hướng thoáng nhất trong 8 hướng.
  notePosition(v) {
    const [x, y] = this.pos.get(v);
    const used = this.graph.edges.filter(e => e.from === v || e.to === v).map(e => {
      const { cx, cy } = this.curve(e);
      return Math.atan2(cy - y, cx - x);
    });
    const options = [-1, -3, 1, 3, -2, 2, 0, 4].map(k => {
      const a = (k * Math.PI) / 4;
      const at = [x + 36 * Math.cos(a), y + 32 * Math.sin(a)];
      const inside = at[0] > 20 && at[0] < GraphView.W - 20 && at[1] > 8 && at[1] < GraphView.H - 8;
      const gap = Math.min(Math.PI, ...used.map(b => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))));
      return { at, gap: inside ? gap : -1 };
    });
    const first = options.find(o => o.gap > 0.75);
    return (first ?? options.reduce((a, b) => (b.gap > a.gap ? b : a))).at;
  }

  add(parent, tag, attrs, text) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, val] of Object.entries(attrs)) el.setAttribute(k, val);
    if (text !== undefined) el.textContent = text;
    parent.appendChild(el);
    return el;
  }
}

// Vị trí để vẽ rừng DFS: gốc ở trên cùng, các con xếp từ trái sang phải theo thứ tự viếng thăm.
// order: các đỉnh theo thứ tự viếng thăm; parent: Map đỉnh -> đỉnh cha hoặc null; edges: các cạnh của đồ thị.
// Trả về { pos, bend }: gán bend cho GraphView để cạnh ngoài cây uốn cong, không đè lên đỉnh khác.
function treeLayout(order, parent, edges) {
  const children = new Map(order.map(v => [v, []]));
  const depth = new Map();
  const roots = [];
  for (const v of order) {
    const p = parent.get(v);
    depth.set(v, p === null ? 0 : depth.get(p) + 1);
    (p === null ? roots : children.get(p)).push(v);
  }
  const leaves = order.filter(v => children.get(v).length === 0).length;
  const gap = Math.min(95, (GraphView.H - 70) / Math.max(1, ...depth.values()));
  const pos = {};
  let leaf = 0;
  const place = v => {
    const kids = children.get(v);
    kids.forEach(place);
    const x = kids.length
      ? (pos[kids[0]][0] + pos[kids.at(-1)][0]) / 2
      : ((leaf++ + 0.5) * GraphView.W) / leaves;
    pos[v] = [x, 35 + depth.get(v) * gap];
  };
  roots.forEach(place);

  // Khoảng cách nhỏ nhất từ cạnh e, uốn cong mức b, đến các đỉnh khác
  const clearance = (e, b) => {
    const [x1, y1] = pos[e.from], [x2, y2] = pos[e.to];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const cx = (x1 + x2) / 2 - ((y2 - y1) / len) * b, cy = (y1 + y2) / 2 + ((x2 - x1) / len) * b;
    let best = Infinity;
    for (let t = 0.05; t < 1; t += 0.05) {
      const x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2;
      const y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2;
      if (x < 5 || x > GraphView.W - 5 || y < 5 || y > GraphView.H - 5) return 0;
      for (const v of order) {
        if (v !== e.from && v !== e.to) best = Math.min(best, Math.hypot(pos[v][0] - x, pos[v][1] - y));
      }
    }
    return best;
  };
  // Cạnh của cây vẽ thẳng. Cạnh khác chọn độ cong nhỏ nhất mà không chạm đỉnh nào,
  // nếu không có thì chọn mức thoáng nhất. Cung ngược chiều với một cung đã vẽ phải cách cung đó.
  const chosen = new Map();
  const isTree = e => parent.get(e.to) === e.from || (parent.get(e.from) === e.to && !edges.some(o => o.from === e.to && o.to === e.from));
  for (const e of [...edges.filter(isTree), ...edges.filter(e => !isTree(e))]) {
    const twin = edges.find(o => o.from === e.to && o.to === e.from);
    const options = [0];
    for (let b = 30; b <= 300 && !isTree(e); b += 30) options.push(b, -b);
    // Pháp tuyến của hai cung ngược chiều đối nhau, nên cùng một đường cong có độ cong trái dấu
    const allowed = chosen.has(twin) ? options.filter(b => Math.abs(b + chosen.get(twin)) >= 60) : options;
    const scores = allowed.map(b => clearance(e, b));
    const ok = scores.findIndex(c => c >= GraphView.R + 6);
    chosen.set(e, allowed[ok >= 0 ? ok : scores.indexOf(Math.max(...scores))]);
  }
  const bend = e => chosen.get(e);
  return { pos, bend };
}

// Các cạnh trên đường đi từ u đến v trong cây (hoặc rừng) vô hướng tree, hoặc null nếu không có
function treePath(tree, u, v, from = null) {
  if (u === v) return [];
  for (const e of tree) {
    if (e === from || (e.from !== u && e.to !== u)) continue;
    const rest = treePath(tree, e.from === u ? e.to : e.from, v, e);
    if (rest) return [e, ...rest];
  }
  return null;
}
