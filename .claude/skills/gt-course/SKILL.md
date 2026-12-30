---
name: gt-course
description: Tiếp tục xây dựng tài liệu và demo môn Thuật toán đồ thị trong repo này — đọc checklist, làm đúng 1 chủ đề rồi dừng chờ review. Dùng khi người dùng nói "làm tiếp", "chủ đề tiếp theo", hoặc nêu tên một chủ đề trong checklist.
---

# Graph Algorithms Course Builder

## Quy trình

1. Mỗi lượt làm đúng 1 chủ đề: chủ đề người dùng nêu, nếu không nêu thì dòng `[ ]` đầu tiên trong checklist.
2. Tạo `README.md`, và `demo.html` + `demo.js` nếu checklist ghi có demo. Lấy `08-breadth-first-search` làm mẫu.
3. Mở thử demo trong trình duyệt, đối chiếu kết quả với ví dụ trong README.
4. Đổi `[ ]` thành `[x]` và thêm link vào `README.md` gốc.
5. Commit và push chủ đề vừa xong lên `origin main` (người dùng đã yêu cầu push sau mỗi chủ đề).
6. Dừng lại, tóm tắt ngắn gọn và chờ người dùng review.

Không tự thêm, bớt hay đổi thứ tự chủ đề nếu người dùng không yêu cầu.

## Checklist (30 chủ đề)

### Tuần 1 — Khái niệm về đồ thị
- [x] 01. `01-graph-definition-and-types` — Định nghĩa & phân loại đồ thị — Demo: không
- [x] 02. `02-graph-terminology` — Các thuật ngữ trên đồ thị — Demo: không
- [x] 03. `03-vertex-degree` — Bậc của đỉnh & định lý bắt tay — Demo: có
- [x] 04. `04-special-graphs` — Một số dạng đồ thị đặc biệt — Demo: có

### Tuần 2 — Biểu diễn đồ thị trên máy tính
- [x] 05. `05-adjacency-matrix` — Ma trận kề & ma trận trọng số — Demo: có
- [x] 06. `06-adjacency-list` — Danh sách kề — Demo: có
- [x] 07. `07-edge-list` — Danh sách cạnh — Demo: có

### Tuần 3 — Tìm kiếm theo chiều rộng
- [x] 08. `08-breadth-first-search` — Thuật toán BFS — Demo: có
- [x] 09. `09-bfs-tree-and-shortest-path` — Cây BFS & đường đi ít cạnh nhất — Demo: có
- [x] 10. `10-bfs-applications` — Ứng dụng BFS: thành phần liên thông, đồ thị hai phía, mê cung — Demo: có

### Tuần 4 — Tìm kiếm theo chiều sâu
- [x] 11. `11-dfs-recursive` — DFS bằng đệ quy — Demo: có
- [x] 12. `12-dfs-stack` — DFS bằng stack — Demo: có
- [x] 13. `13-dfs-tree-and-properties` — Cây DFS & tính chất — Demo: có
- [x] 14. `14-dfs-edge-classification` — Các loại cung DFS — Demo: có

### Tuần 5 — Đường đi ngắn nhất: Dijkstra
- [x] 15. `15-shortest-path-problem` — Đồ thị có trọng số & bài toán đường đi ngắn nhất — Demo: không
- [x] 16. `16-dijkstra` — Thuật toán Dijkstra — Demo: có

### Tuần 6 — Đường đi ngắn nhất: Bellman–Ford, Floyd–Warshall
- [x] 17. `17-dijkstra-negative-weights` — Vấn đề của Dijkstra với trọng số âm — Demo: có
- [x] 18. `18-bellman-ford` — Thuật toán Bellman–Ford — Demo: có
- [x] 19. `19-floyd-warshall` — Thuật toán Floyd–Warshall — Demo: có

### Tuần 7 — Cây khung
- [x] 20. `20-spanning-tree` — Cây khung & thuật toán tìm cây khung — Demo: có
- [x] 21. `21-minimum-spanning-tree` — Cây khung nhỏ nhất: định nghĩa — Demo: không

### Tuần 8 — Cây khung nhỏ nhất
- [x] 22. `22-kruskal` — Thuật toán Kruskal — Demo: có
- [x] 23. `23-prim` — Thuật toán Prim — Demo: có

### Tuần 9 — Đồ thị Euler
- [x] 24. `24-euler-graph-fundamentals` — Đồ thị Euler: định nghĩa & định lý — Demo: không
- [x] 25. `25-euler-circuit-algorithm` — Thuật toán tìm chu trình, đường đi Euler — Demo: có

### Tuần 10 — Đồ thị Hamilton
- [x] 26. `26-hamilton-graph-fundamentals` — Đồ thị Hamilton: định nghĩa & định lý — Demo: không
- [x] 27. `27-hamilton-backtracking` — Tìm chu trình Hamilton bằng quay lui — Demo: có

### Tuần 11 — Luồng cực đại trong mạng
- [x] 28. `28-flow-network-fundamentals` — Mạng, luồng & bài toán luồng cực đại — Demo: không
- [x] 29. `29-minimum-cut` — Lát cắt nhỏ nhất — Demo: có
- [x] 30. `30-ford-fulkerson` — Thuật toán Ford–Fulkerson — Demo: có

### Tuần 12 — Ôn tập (ngoài 30 chủ đề)
- [x] `review` — `README.md`: cấu trúc đề thi, trắc nghiệm, bài tự luận của lớp (đồ thị A–I) có lời giải; `mock-exam.md`: đề thi thử 90 phút, trắc nghiệm 30% + tự luận 70%, không dùng tài liệu

## Quy ước

- Tên folder: tiếng Anh, kebab-case, số thứ tự 2 chữ số. Nội dung và giao diện: tiếng Việt.
- `README.md` gồm các mục: Khái niệm, Giải thích chi tiết, Độ phức tạp (nếu có), Ví dụ (mã C# khi có cài đặt), Demo (nếu có).
- Demo dùng HTML/CSS/JS thuần, không framework, không CDN, không ES module, để mở được qua `file://`.
- Xét các đỉnh kề theo nhãn tăng dần, để kết quả của demo khớp với bài giải tay.
- Nội dung bám theo đề cương 2024. Không thêm thuật toán hay mục ngoài đề cương (đã bỏ Fleury, bao đóng bắc cầu, số nét vẽ, định lý Cayley).

## Đồng bộ với bài giảng trên lớp (ThS. Huỳnh Thành Lộc)

Bảng giải tay trong README, bảng theo dõi trong demo và lời giải ôn tập phải theo đúng mẫu trên lớp:

- Thuật ngữ: "viếng thăm" (không viết "thăm"), mảng đỉnh trước tên là `pre`, chưa có đỉnh trước thì `pre = -1`.
- BFS: Lần lặp | Xét đỉnh u | Queue đầu vòng lặp | Các đỉnh v kề u và chưa viếng thăm | Các đỉnh đã viếng thăm | Queue cuối vòng lặp. Có dòng Kh/tạo và Kết thúc.
- DFS đệ quy: Call Stack DFS(u) | Đỉnh u | Các đỉnh đã viếng thăm | Đỉnh v kề u và chưa viếng thăm.
- DFS dùng Stack: Lần lặp | u | Stack sau khi lấy u | Đánh dấu đã viếng thăm u | Các đỉnh v | Stack sau khi thêm. Đánh dấu khi lấy ra, thêm đỉnh kề theo thứ tự đảo ngược, stack ghi `đáy→đỉnh`, đỉnh bị bỏ qua ghi (*).
- Dijkstra: Bước | Đỉnh min | mỗi đỉnh một cột ghi `(dist,pre)`. Dấu * là đỉnh min của bước kế tiếp, đỉnh đã chọn để trống, có dòng Kh/tạo và Kết quả.
- Kruskal: danh sách cạnh `(u, v, w)` xếp tăng dần, ghi "Chọn (k)" hoặc "Không chọn vì tạo thành chu trình với các cạnh (i) và (j)".
- Prim: Lần lặp | Các cạnh được xét | Cạnh được chọn | Các đỉnh v ∈ T | T, cạnh ghi `(u,v,w)`.
- Euler: thuật toán Hierholzer dùng Stack, bảng Stack | u | v | eulerStack.
- Floyd–Warshall: ma trận `pre`, khởi tạo `pre[i][j] = i`, cập nhật `pre[i][j] = pre[k][j]`.
- Ma trận kề của đồ thị có trọng số: ô không có cạnh ghi 0. Ma trận trọng số với ∞ chỉ dùng cho đường đi ngắn nhất.
- Bánh xe Wₙ có tổng cộng n đỉnh.
- Slide bài giảng: mỗi tuần của đề cương một bộ, là một file PowerPoint trong `slides/` (`week-NN.pptx`, nguồn ở `slides/src/wNN.js` dùng `lib.js`, sinh bằng pptxgenjs). Câu hỏi có slide đáp án riêng ngay sau, ghi chú giảng viên nằm trong Notes. Bìa ghi tên giảng viên Đinh Minh Hòa, không ghi tên trường.
- Bài 04 có đồ thị bù và đồ thị phẳng. Bài 26 có định lý Houiri, Meyniel (đồ thị có hướng) và 4 quy tắc tìm chu trình Hamilton, đánh số như trên lớp.
- Đề thi: 90 phút, không dùng tài liệu; trắc nghiệm 30% (trừ luồng, Bellman–Ford, Floyd–Warshall), tự luận 70% (biểu diễn đồ thị, BFS/DFS, Dijkstra, Euler). Đồ thị trong đề dùng nhãn chữ, xét theo alphabet.

## Phần dùng chung trong `assets/`

- `style.css`: giao diện; trạng thái đỉnh `current`, `waiting`, `done`; trạng thái cạnh `current`, `tree`, `back`, `forward`, `cross`.
- `graph.js`: `Graph.parse(text, directed)`, `graph.adjacency()`, và `GraphView` (vẽ SVG, kéo thả đỉnh, cung có hướng, trọng số, ghi chú `note` cạnh đỉnh), `treeLayout` (vị trí vẽ rừng DFS), `treePath` (đường đi trong cây khung).
- `player.js`: `Player` (tiến, lùi, chạy tự động, tốc độ, phím ← →).
- `ui.js`: `$`, `el`, `renderChips`, `renderVertexTable`, `renderCode`, `renderRounds` (bảng `(dist,pre)` từng bước của Dijkstra, Bellman–Ford), `renderTrace` (bảng theo dõi theo mẫu trên lớp, dùng ở BFS, DFS, Kruskal, Prim, Euler), `checkWeighted` (mọi cạnh phải có trọng số), `checkNetwork` (mạng: có hướng, khả năng thông qua nguyên không âm), `checkSignedWeights` (kiểm tra đồ thị có thể có trọng số âm), và `setupGraphInput` (đồ thị mẫu, tự nhập đồ thị).

Trong `demo.js`, thuật toán là một hàm thuần trả về mảng các bước. Mỗi bước là bản sao đầy đủ của trạng thái, kèm `line` (dòng mã giả) và `text` (lời giải thích). Hàm `render(step, last)` chỉ vẽ lại theo bước đó.

Khi sửa `assets/`, kiểm tra lại các demo đã có.
