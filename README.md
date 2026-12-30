# Thuật toán đồ thị

Tài liệu và demo tương tác cho môn Thuật toán đồ thị (Graph Algorithms), gồm 30 chủ đề theo đề cương. Mỗi chủ đề là một folder có `README.md` giải thích lý thuyết và, nếu cần trực quan hóa, một `demo.html`.

**Cách dùng:** tải cả repo về rồi mở `demo.html` bằng trình duyệt. Không cần cài đặt hay chạy server, nhưng phải giữ nguyên folder `assets/` vì các demo dùng chung phần vẽ đồ thị và điều khiển trong đó.

## Tuần 1 — Khái niệm về đồ thị
- 01. [Định nghĩa & phân loại đồ thị](./01-graph-definition-and-types/)
- 02. [Các thuật ngữ trên đồ thị](./02-graph-terminology/)
- 03. [Bậc của đỉnh & định lý bắt tay](./03-vertex-degree/) — [demo](./03-vertex-degree/demo.html)
- 04. [Một số dạng đồ thị đặc biệt](./04-special-graphs/) — [demo](./04-special-graphs/demo.html)

## Tuần 2 — Biểu diễn đồ thị trên máy tính
- 05. [Ma trận kề & ma trận trọng số](./05-adjacency-matrix/) — [demo](./05-adjacency-matrix/demo.html)
- 06. [Danh sách kề](./06-adjacency-list/) — [demo](./06-adjacency-list/demo.html)
- 07. [Danh sách cạnh](./07-edge-list/) — [demo](./07-edge-list/demo.html)

## Tuần 3 — Tìm kiếm theo chiều rộng
- 08. [Thuật toán BFS](./08-breadth-first-search/) — [demo](./08-breadth-first-search/demo.html)
- 09. [Cây BFS & đường đi ít cạnh nhất](./09-bfs-tree-and-shortest-path/) — [demo](./09-bfs-tree-and-shortest-path/demo.html)
- 10. [Ứng dụng BFS](./10-bfs-applications/) — demo: [thành phần liên thông](./10-bfs-applications/components.html), [đồ thị hai phía](./10-bfs-applications/bipartite.html), [mê cung](./10-bfs-applications/maze.html)

## Tuần 4 — Tìm kiếm theo chiều sâu
- 11. [DFS bằng đệ quy](./11-dfs-recursive/) — [demo](./11-dfs-recursive/demo.html)
- 12. [DFS bằng stack](./12-dfs-stack/) — [demo](./12-dfs-stack/demo.html)
- 13. [Cây DFS & tính chất](./13-dfs-tree-and-properties/) — [demo](./13-dfs-tree-and-properties/demo.html)
- 14. [Các loại cung DFS](./14-dfs-edge-classification/) — [demo](./14-dfs-edge-classification/demo.html)

## Tuần 5 — Đường đi ngắn nhất: Dijkstra
- 15. [Đồ thị có trọng số & bài toán đường đi ngắn nhất](./15-shortest-path-problem/)
- 16. [Thuật toán Dijkstra](./16-dijkstra/) — [demo](./16-dijkstra/demo.html)

## Tuần 6 — Đường đi ngắn nhất: Bellman–Ford, Floyd–Warshall
- 17. [Vấn đề của Dijkstra với trọng số âm](./17-dijkstra-negative-weights/) — [demo](./17-dijkstra-negative-weights/demo.html)
- 18. [Thuật toán Bellman–Ford](./18-bellman-ford/) — [demo](./18-bellman-ford/demo.html)
- 19. [Thuật toán Floyd–Warshall](./19-floyd-warshall/) — [demo](./19-floyd-warshall/demo.html)

## Tuần 7 — Cây khung
- 20. [Cây khung & thuật toán tìm cây khung](./20-spanning-tree/) — [demo](./20-spanning-tree/demo.html)
- 21. [Cây khung nhỏ nhất: định nghĩa](./21-minimum-spanning-tree/)

## Tuần 8 — Cây khung nhỏ nhất
- 22. [Thuật toán Kruskal](./22-kruskal/) — [demo](./22-kruskal/demo.html)
- 23. [Thuật toán Prim](./23-prim/) — [demo](./23-prim/demo.html)

## Tuần 9 — Đồ thị Euler
- 24. [Đồ thị Euler: định nghĩa & định lý](./24-euler-graph-fundamentals/)
- 25. [Thuật toán tìm chu trình, đường đi Euler](./25-euler-circuit-algorithm/) — [demo](./25-euler-circuit-algorithm/demo.html)

## Tuần 10 — Đồ thị Hamilton
- 26. [Đồ thị Hamilton: định nghĩa & định lý](./26-hamilton-graph-fundamentals/)
- 27. [Tìm chu trình Hamilton bằng quay lui](./27-hamilton-backtracking/) — [demo](./27-hamilton-backtracking/demo.html)

## Tuần 11 — Luồng cực đại trong mạng
- 28. [Mạng, luồng & bài toán luồng cực đại](./28-flow-network-fundamentals/)
- 29. [Lát cắt nhỏ nhất](./29-minimum-cut/) — [demo](./29-minimum-cut/demo.html)
- 30. [Thuật toán Ford–Fulkerson](./30-ford-fulkerson/) — [demo](./30-ford-fulkerson/demo.html)

## Tuần 12 — Ôn tập
- [Ôn tập cuối kỳ](./review/): cấu trúc đề thi, câu hỏi trắc nghiệm, bài tập tự luận có lời giải
- [Đề thi thử](./review/mock-exam.md): 90 phút, trắc nghiệm 30% và tự luận 70%

## Slide bài giảng

- [Slide theo từng tuần](./slides/): mở bằng trình duyệt, bấm phím mũi tên để chuyển slide

---

Tiến độ soạn nội dung được theo dõi trong skill [`gt-course`](./.claude/skills/gt-course/SKILL.md).
