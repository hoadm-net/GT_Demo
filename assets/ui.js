// Các thành phần giao diện dùng chung. Nạp sau graph.js.

const $ = id => document.getElementById(id);

function el(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

// Dãy phần tử (hàng đợi, ngăn xếp, thứ tự thăm...)
function renderChips(box, items, className = '') {
  box.replaceChildren(...(items.length
    ? items.map(v => el('span', v, `chip ${className}`))
    : [el('span', '(rỗng)', 'empty')]));
}

// Bảng có mỗi cột là một đỉnh.
// rows: [[tên dòng, v => giá trị], ...]; mark: v => tên class của ô
function renderVertexTable(table, vertices, rows, mark = () => '') {
  const line = (title, cells) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), ...cells);
    return tr;
  };
  table.replaceChildren(
    line('v', vertices.map(v => el('th', v))),
    ...rows.map(([title, value]) => line(title, vertices.map(v => el('td', value(v), mark(v))))),
  );
}

// Mã giả, tô sáng dòng đang chạy. active: chỉ số dòng, mảng chỉ số, hoặc null
function renderCode(box, lines, active) {
  const on = [active].flat();
  box.replaceChildren(...lines.map((text, i) => el('div', text, on.includes(i) ? 'active' : '')));
}

// Bảng dist từng vòng (Dijkstra, Bellman–Ford; Prim dùng với key thay cho dist): mỗi dòng một vòng, mỗi ô ghi "dist (parent)".
// rounds: [{ labels: Map v -> { dist, parent }, closed: Set, pick }], pick là đỉnh được chốt ở vòng đó.
// Dòng đang cập nhật có pick = null, kèm v (đỉnh đang xét) và changed (Set các đỉnh vừa giảm dist).
// title: tên cột đầu; first: số thứ tự của dòng đầu tiên.
function renderRounds(table, vertices, rounds, { title = 'Vòng', first = 1 } = {}) {
  const row = (title, cells) => {
    const tr = document.createElement('tr');
    tr.append(el('th', title), ...cells);
    return tr;
  };
  const cell = (r, v) => {
    if (r.closed.has(v)) return el('td', '–', 'closed');
    const { dist, parent } = r.labels.get(v);
    const text = (dist === Infinity ? '∞' : dist) + (parent === null ? '' : ` (${parent})`) + (v === r.pick ? ' *' : '');
    return el('td', text, v === r.pick ? 'picked' : v === r.v ? 'current' : r.changed?.has(v) ? 'changed' : '');
  };
  table.replaceChildren(
    row(title, vertices.map(v => el('th', v))),
    ...rounds.map((r, i) => row(i + first, vertices.map(v => cell(r, v)))),
  );
}

// Dùng làm validate cho các demo cần mọi cạnh có trọng số
function checkWeighted(graph) {
  const bad = graph.edges.find(e => e.weight === null);
  return bad ? `Cạnh ${bad.from} – ${bad.to} chưa có trọng số.` : null;
}

// Dùng làm validate cho các demo đường đi ngắn nhất cho phép trọng số âm
function checkSignedWeights(graph) {
  const bad = graph.edges.find(e => !Number.isInteger(e.weight));
  if (bad) return `Cạnh ${bad.from} – ${bad.to} cần có trọng số là số nguyên.`;
  if (!graph.directed && graph.edges.some(e => e.weight < 0)) {
    return 'Trong đồ thị vô hướng, một cạnh âm đã tạo ra chu trình âm. Hãy chọn "Có hướng".';
  }
  return null;
}

// Dùng làm validate cho các demo về luồng; trọng số là khả năng thông qua
function checkNetwork(graph) {
  if (!graph.directed) return 'Mạng phải là đồ thị có hướng. Hãy chọn "Có hướng".';
  if (graph.vertices.length < 2) return 'Mạng cần có ít nhất hai đỉnh.';
  const bad = graph.edges.find(e => !Number.isInteger(e.weight) || e.weight < 0);
  return bad ? `Cung (${bad.from}, ${bad.to}) cần có khả năng thông qua là số nguyên không âm.` : null;
}

// Chọn đồ thị mẫu trong <select id="preset"> hoặc tự nhập trong <details id="graph-input">.
// presets: [{ name, directed, edges, pos }]; gọi onBuild(graph) mỗi khi có đồ thị mới.
// weighted: true nếu demo dùng đến trọng số (chỉ đổi lời hướng dẫn nhập).
// undirectedOnly: true nếu thuật toán chỉ dùng cho đồ thị vô hướng (ẩn ô chọn "Có hướng").
// validate: graph => thông báo lỗi nếu demo không dùng được đồ thị này, ngược lại null.
function setupGraphInput({ presets, view, onBuild, weighted = false, undirectedOnly = false, validate = () => null }) {
  $('graph-input').innerHTML = `
    <summary>Tự nhập đồ thị</summary>
    <p class="hint">Mỗi dòng một cạnh: <code>u v</code>${weighted ? ' hoặc <code>u v trọng_số</code>' : ''}. Dòng chỉ có một nhãn là đỉnh cô lập.</p>
    <textarea id="edges" spellcheck="false" aria-label="Danh sách cạnh"></textarea>
    <div class="controls">
      <label ${undirectedOnly ? 'hidden' : ''}><input type="checkbox" id="directed"> Có hướng</label>
      <button class="primary" id="apply">Dựng đồ thị</button>
    </div>
    <p class="error" id="error" role="alert"></p>`;

  function build(positions) {
    let graph;
    try {
      graph = Graph.parse($('edges').value, $('directed').checked);
      const problem = validate(graph);
      if (problem) throw new Error(problem);
    } catch (err) {
      $('error').textContent = err.message;
      return;
    }
    $('error').textContent = '';
    view.setGraph(graph, positions);
    onBuild(graph);
  }

  function loadPreset() {
    const p = presets[$('preset').value];
    $('edges').value = p.edges;
    $('directed').checked = p.directed;
    build(p.pos);
  }

  $('preset').append(...presets.map((p, i) => new Option(p.name, i)));
  $('preset').onchange = loadPreset;
  // Giữ nguyên vị trí các đỉnh nếu tập đỉnh không có đỉnh mới
  $('apply').onclick = () => build(Object.fromEntries(view.pos));
  loadPreset();
}
