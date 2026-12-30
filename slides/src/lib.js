// Dùng chung cho các bộ slide PowerPoint: chủ đề màu, bố cục, và các hàm vẽ (văn bản, thẻ, đồ thị).
// Chạy: NODE_PATH=<thư mục node_modules có pptxgenjs> node slides/src/w01.js
const pptxgen = require('pptxgenjs');
const JSZip = require('jszip');
const fs = require('fs');

const THEME = {
  name: 'Thuat toan do thi', headFontFace: 'Arial', bodyFontFace: 'Calibri',
  colors: { dk1: '16233A', lt1: 'FFFFFF', dk2: '46536A', lt2: 'F1F4F8', accent1: '1864AB', accent2: 'C2410C',
            accent3: '2B8A3E', accent4: '7A8699', accent5: 'E7F1FB', accent6: 'FDEBDD', hlink: '1864AB', folHlink: '7A8699' },
};
const W = 13.333, H = 7.5, MX = 0.6;          // khổ slide và lề trái/phải (inch)
const TOP = 1.85, BOTTOM = 6.75;              // vùng nội dung của slide thường

function createDeck({ title, footer, eyebrow, author }) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = title; pres.author = author; pres.subject = 'Thuật toán đồ thị';
  const C = pres.SchemeColor;
  const ph = (name, type, o) => ({ placeholder: { options: { name, type, margin: 0, ...o }, text: '' } });
  const foot = color => [
    { text: { text: footer, options: { x: MX, y: 7.0, w: 8, h: 0.3, fontSize: 10, color, margin: 0 } } },
  ];
  const num = color => ({ x: W - MX - 1, y: 7.0, w: 1, h: 0.3, fontSize: 10, color, align: 'right', margin: 0 });

  pres.defineSlideMaster({ title: 'COVER', background: { color: THEME.colors.dk1 }, objects: [
    ph('eyebrow', 'body', { x: 0.8, y: 1.75, w: 6.4, h: 0.35, fontSize: 13, bold: true, color: '74C0FC', charSpacing: 2 }),
    ph('title', 'title', { x: 0.8, y: 2.15, w: 6.4, h: 1.9, fontSize: 50, bold: true, color: C.background1, valign: 'top', align: 'left' }),
    ph('subtitle', 'body', { x: 0.8, y: 4.15, w: 6.2, h: 1.0, fontSize: 20, color: 'B9C6D8', valign: 'top' }),
    ph('author', 'body', { x: 0.8, y: 5.45, w: 6.2, h: 0.4, fontSize: 17, color: C.background1, valign: 'top' }),
  ] });
  pres.defineSlideMaster({ title: 'DIVIDER', background: { color: THEME.colors.dk1 }, slideNumber: num('B9C6D8'), objects: [
    ...foot('B9C6D8'),
    ph('eyebrow', 'body', { x: 0.8, y: 2.55, w: 11, h: 0.35, fontSize: 13, bold: true, color: '74C0FC', charSpacing: 2 }),
    ph('title', 'title', { x: 0.8, y: 2.95, w: 11.7, h: 1.0, fontSize: 46, bold: true, color: C.background1, valign: 'top', align: 'left' }),
    ph('subtitle', 'body', { x: 0.8, y: 4.1, w: 11.7, h: 0.6, fontSize: 20, color: 'B9C6D8', valign: 'top' }),
  ] });
  pres.defineSlideMaster({ title: 'CONTENT', background: { color: THEME.colors.lt1 }, slideNumber: num(C.text2), objects: [
    ...foot(C.text2),
    { text: { text: eyebrow, options: { x: MX, y: 0.5, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.accent1, charSpacing: 2, margin: 0 } } },
    ph('title', 'title', { x: MX, y: 0.82, w: W - 2 * MX, h: 0.75, fontSize: 32, bold: true, color: C.text1, valign: 'top', align: 'left' }),
  ] });
  pres.defineSlideMaster({ title: 'STATEMENT', background: { color: THEME.colors.accent1 }, slideNumber: num('D0E4F7'), objects: [
    ...foot('D0E4F7'),
    ph('eyebrow', 'body', { x: 0.8, y: 1.3, w: 11, h: 0.35, fontSize: 13, bold: true, color: 'D0E4F7', charSpacing: 2 }),
    ph('title', 'title', { x: 0.8, y: 1.7, w: 11.7, h: 0.9, fontSize: 34, bold: true, color: C.background1, valign: 'top', align: 'left' }),
  ] });
  return { pres, C };
}

// ---------- Văn bản
// "**đậm**" thành chữ đậm màu tối; "{o:...}", "{g:...}", "{b:...}" thành chữ đậm màu cam, xanh lá, xanh dương
function runs(text, base = {}, C) {
  const out = [];
  const re = /\*\*(.+?)\*\*|\{([ogb]):(.+?)\}/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), options: { ...base } });
    if (m[1]) out.push({ text: m[1], options: { ...base, bold: true, color: base.strong || C.text1 } });
    else out.push({ text: m[3], options: { ...base, bold: true, color: { o: C.accent2, g: C.accent3, b: C.accent1 }[m[2]] } });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ text: text.slice(last), options: { ...base } });
  out.forEach(r => delete r.options.strong);
  return out;
}

function makeTools(pres, C) {
  let n = 0;
  const name = k => `${k} ${++n}`;

  // Một hộp chữ gồm nhiều đoạn. Mỗi phần tử: chuỗi (đoạn thường) hoặc { t, bullet, size, color, bold, after, align }
  function text(slide, items, box, o = {}) {
    const list = Array.isArray(items) ? items : [items];
    const all = [];
    list.forEach((it, i) => {
      const p = typeof it === 'string' ? { t: it } : it;
      const base = { fontSize: p.size || o.size || 20, color: p.color || o.color || C.text2, bold: p.bold || false, strong: p.strong || o.strong };
      if (p.head) base.fontFace = THEME.headFontFace;
      const rs = runs(p.t, base, C);
      const para = { paraSpaceAfter: p.after ?? o.after ?? 8, align: p.align || o.align || 'left' };
      if (p.bullet) Object.assign(para, { bullet: { indent: 18 } });
      Object.assign(rs[0].options, para);
      rs.slice(1).forEach(r => Object.assign(r.options, { align: para.align }));
      if (i < list.length - 1) rs[rs.length - 1].options.breakLine = true;
      all.push(...rs);
    });
    slide.addText(all, { ...box, margin: 0, valign: o.valign || 'top', isTextBox: true, objectName: name('Văn bản') });
  }

  // Thẻ nền nhạt, bo góc; chữ nằm trong thẻ
  function card(slide, items, box, o = {}) {
    slide.addShape(pres.ShapeType.roundRect, { ...box, rectRadius: 0.12, fill: { color: o.fill || C.background2 }, line: { color: o.fill || C.background2, width: 0 }, objectName: name('Thẻ') });
    const pad = o.pad ?? 0.22;
    text(slide, items, { x: box.x + pad, y: box.y + pad, w: box.w - 2 * pad, h: box.h - 2 * pad }, { color: C.text1, ...o });
  }

  // Đồ thị vẽ bằng hình khối của PowerPoint: sửa được từng đỉnh, từng cạnh.
  // nodes: { nhãn: [px, py] } theo điểm ảnh; (x, y) là góc trên trái (inch); z là hệ số phóng.
  // lab: hệ số thu nhỏ nhãn trọng số, dùng khi đồ thị được vẽ nhỏ
  // edges: [u, v, { w: trọng số, k: 'o'|'g'|'b'|'x', bend: độ cong, loop: true, t: vị trí nhãn }]
  const NODE = { '': ['E7F1FB', '1864AB'], g: ['E3F4E7', '2B8A3E'], o: ['FDEBDD', 'C2410C'], d: ['22344F', '74C0FC'] };
  const EDGE = { '': ['7A8699', 2], o: ['C2410C', 3.25], g: ['2B8A3E', 3.25], b: ['1864AB', 3.25], d: ['5B7396', 2] };
  function graph(slide, nodes, edges, { x, y, z = 1, directed = false, kinds = {}, dark = false, r = 0.26, lab = 1 }) {
    const s = z / 144;
    const P = Object.fromEntries(Object.entries(nodes).map(([k, [px, py]]) => [k, [x + px * s, y + py * s]]));
    const pairs = new Set(edges.map(e => e[0] + '>' + e[1]));
    const labels = [];
    for (const [u, v, o = {}] of edges) {
      const [color, width] = EDGE[o.k || (dark ? 'd' : '')];
      const [x1, y1] = P[u];
      if (o.loop) {
        slide.addShape(pres.ShapeType.ellipse, { x: x1 - 0.2, y: y1 - r - 0.32, w: 0.4, h: 0.4, line: { color, width }, objectName: name('Khuyên') });
        continue;
      }
      const [x2, y2] = P[v];
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      if (o.bend) {
        const b = o.bend * s, cx = (x1 + x2) / 2 + nx * b, cy = (y1 + y2) / 2 + ny * b;
        const bx = Math.min(x1, x2, cx), by = Math.min(y1, y2, cy);
        const bw = Math.max(x1, x2, cx) - bx || 0.01, bh = Math.max(y1, y2, cy) - by || 0.01;
        slide.addShape(pres.ShapeType.custGeom, { x: bx, y: by, w: bw, h: bh, line: { color, width }, objectName: name('Cạnh cong'),
          points: [{ x: x1 - bx, y: y1 - by, moveTo: true }, { x: x2 - bx, y: y2 - by, curve: { type: 'quadratic', x1: cx - bx, y1: cy - by } }] });
        continue;
      }
      const off = directed && pairs.has(v + '>' + u) ? 0.065 : 0;
      const ax = x1 + ux * r + nx * off, ay = y1 + uy * r + ny * off;
      const bx = x2 - ux * r + nx * off, by = y2 - uy * r + ny * off;
      const line = { color, width };
      if (directed) line.endArrowType = 'triangle';
      slide.addShape(pres.ShapeType.line, { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(bx - ax), h: Math.abs(by - ay),
        flipH: bx < ax, flipV: by < ay, line, objectName: name(directed ? 'Cung' : 'Cạnh') });
      if (o.w !== undefined) {
        const t = o.t ?? 0.5;
        labels.push([String(o.w), ax + (bx - ax) * t, ay + (by - ay) * t]);
      }
    }
    for (const [k, [cx, cy]] of Object.entries(P)) {
      const [fill, stroke] = NODE[kinds[k] || (dark ? 'd' : '')];
      slide.addText(k, { shape: pres.ShapeType.ellipse, x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, fill: { color: fill }, line: { color: stroke, width: 2 },
        fontSize: 15, bold: true, color: dark ? 'FFFFFF' : C.text1, align: 'center', valign: 'middle', margin: 0, objectName: 'Đỉnh ' + k });
    }
    for (const [t, lx, ly] of labels) {
      const lw = Math.max(0.3, 0.1 * t.length + 0.1) * lab;
      slide.addText(t, { x: lx - lw / 2, y: ly - 0.12 * lab, w: lw, h: 0.24 * lab, fill: { color: C.background1 }, fontSize: 13 * lab, bold: true, color: C.text1,
        align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: name('Trọng số') });
    }
  }

  const ring = (labels, cx, cy, rad) => Object.fromEntries(labels.map((l, i) => {
    const a = -Math.PI / 2 + 2 * Math.PI * i / labels.length;
    return [l, [Math.round(cx + rad * Math.cos(a)), Math.round(cy + rad * Math.sin(a))]];
  }));

  // Bảng. Mỗi ô: chuỗi ("**x**" là chữ đậm) hoặc { t, fill, bold, color }.
  // o.headCol: cột đầu cũng là tiêu đề (dùng cho ma trận); o.align: căn chữ trong ô.
  function table(slide, rows, box, o = {}) {
    const data = rows.map((r, i) => r.map((c, j) => {
      const cell = typeof c === 'string' ? { t: c } : c;
      const head = i === 0 || (o.headCol && j === 0);
      return { text: cell.t.replace(/\*\*/g, ''), options: {
        bold: cell.bold ?? (head || /^\*\*/.test(cell.t)), color: cell.color || (head ? C.text1 : C.text2),
        fill: { color: cell.fill || (head ? C.background2 : C.background1) }, align: o.align || 'left' } };
    }));
    slide.addTable(data, { ...box, fontSize: o.size || 18, border: { type: 'solid', color: 'C9D1DC', pt: 1 }, margin: o.margin || [0.08, 0.12, 0.08, 0.12], valign: 'middle', objectName: name('Bảng') });
  }

  // Khối mã nguồn: nền nhạt, chữ đơn cách. Dòng chú thích (bắt đầu bằng //) có màu nhạt hơn.
  function code(slide, lines, box, o = {}) {
    slide.addShape(pres.ShapeType.roundRect, { ...box, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: name('Nền mã nguồn') });
    const size = o.size || 14;
    const all = lines.map((l, i) => ({ text: l.replace(/^ +/, m => '\u00A0'.repeat(m.length)) || '\u00A0', options: {
      fontFace: 'Courier New', fontSize: size, color: /^\s*\/\//.test(l) ? C.text2 : C.text1, paraSpaceAfter: 0, breakLine: i < lines.length - 1 } }));
    slide.addText(all, { x: box.x + 0.22, y: box.y + 0.18, w: box.w - 0.44, h: box.h - 0.36, margin: 0, valign: 'top', isTextBox: true, objectName: name('Mã nguồn') });
  }
  return { text, card, graph, ring, table, code };
}

// pptxgenjs không ghi được màu chủ đề: ghi file xong thì sửa bảng màu trong theme1.xml,
// để các màu "theo chủ đề" trên slide đúng với THEME và đổi được trong PowerPoint (Design > Variants > Colors).
async function save(pres, file) {
  await pres.writeFile({ fileName: file });
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const part = 'ppt/theme/theme1.xml';
  let xml = await zip.file(part).async('string');
  for (const [k, hex] of Object.entries(THEME.colors)) {
    const re = new RegExp(`<a:${k}>.*?</a:${k}>`, 's');
    if (!re.test(xml)) throw new Error('Không thấy màu chủ đề ' + k);
    xml = xml.replace(re, `<a:${k}><a:srgbClr val="${hex}"/></a:${k}>`);
  }
  xml = xml.replace(/<a:clrScheme name="[^"]*">/, `<a:clrScheme name="${THEME.name}">`);
  // Ghi lại không kèm mục thư mục trong ZIP (một số dịch vụ đám mây từ chối file có các mục này)
  const clean = new JSZip();
  for (const [name, f] of Object.entries(zip.files))
    if (!f.dir) clean.file(name, name === part ? xml : await f.async('nodebuffer'), { createFolders: false });
  fs.writeFileSync(file, await clean.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
}

module.exports = { pptxgen, THEME, createDeck, makeTools, save, W, H, MX, TOP, BOTTOM };
