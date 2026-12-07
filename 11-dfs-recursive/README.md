# DFS bằng đệ quy

## Khái niệm

**Tìm kiếm theo chiều sâu** (Depth-First Search – DFS) thăm mọi đỉnh **đến được từ s** theo nguyên tắc: từ đỉnh hiện tại, đi ngay sang một đỉnh kề chưa thăm và tiếp tục đi sâu từ đó. Khi đỉnh hiện tại không còn đỉnh kề nào chưa thăm, **quay lui** (backtrack) về đỉnh trước.

Cách làm này giống khi đi trong mê cung: cứ đi tiếp đến khi gặp ngõ cụt, rồi quay lại ngã rẽ gần nhất còn lối chưa thử.

## Giải thích chi tiết

### Thuật toán

```
DFS(u)
    visited[u] = true; thăm u
    for each đỉnh v kề với u
        if not visited[v]
            parent[v] = u
            DFS(v)
```

Để bắt đầu, gán visited = false cho mọi đỉnh rồi gọi DFS(s).

### Đệ quy nhớ đường về như thế nào?

Khi DFS(u) gọi DFS(v), lời gọi DFS(u) **tạm dừng** và được giữ trên **ngăn xếp lời gọi** (call stack), kèm theo vị trí đang xét trong danh sách đỉnh kề. Khi DFS(v) kết thúc, DFS(u) chạy tiếp đúng từ chỗ đã dừng. Đó chính là bước quay lui, và ta không phải viết thêm dòng code nào cho nó.

Tại mọi thời điểm, mỗi đỉnh ở một trong ba trạng thái:

| Trạng thái | Ý nghĩa | Màu trong demo |
|---|---|---|
| Chưa thăm | Chưa gọi DFS | Trắng |
| Đang xử lý | Đã gọi DFS nhưng lời gọi chưa kết thúc | Cam (đang chạy), xanh dương (đang tạm dừng) |
| Đã xong | Lời gọi DFS đã kết thúc | Xanh lá |

Các đỉnh đang xử lý luôn tạo thành một **đường đi từ s đến đỉnh hiện tại**.

### Những điều cần lưu ý

- **Phải đánh dấu visited ngay khi bắt đầu DFS(u).** Nếu không, đồ thị có chu trình sẽ làm đệ quy chạy mãi.
- **Thứ tự thăm phụ thuộc vào thứ tự xét các đỉnh kề.** Tài liệu này xét theo nhãn tăng dần.
- **Đường đi trên cây DFS thường không phải là đường ngắn nhất.** Xem ví dụ bên dưới.
- **Đồ thị không liên thông:** một lần gọi DFS(s) chỉ thăm các đỉnh đến được từ s. Muốn thăm hết, duyệt mọi đỉnh và gọi DFS từ mỗi đỉnh chưa thăm, giống cách tìm [thành phần liên thông bằng BFS](../10-bfs-applications/).
- **Giới hạn độ sâu đệ quy:** nếu đồ thị là một đường dài hàng chục nghìn đỉnh, số lời gọi lồng nhau có thể làm tràn ngăn xếp. Trong C#, lỗi `StackOverflowException` làm chương trình dừng ngay và không bắt được bằng `try/catch`. Chủ đề 12 khắc phục bằng cách dùng stack thay cho đệ quy.

### So sánh với BFS

| | [BFS](../08-breadth-first-search/) | DFS |
|---|---|---|
| Cách đi | Lan đều theo từng lớp | Đi sâu hết một nhánh rồi quay lui |
| Cấu trúc dữ liệu | Hàng đợi (FIFO) | Ngăn xếp lời gọi (LIFO) |
| Đường đi ít cạnh nhất | Tìm được | Không bảo đảm |
| Thời gian (danh sách kề) | O(n + m) | O(n + m) |
| Ứng dụng tiêu biểu | Đường đi ít cạnh nhất | Phát hiện chu trình, sắp xếp tô-pô, tìm cầu và đỉnh khớp |

Cả hai cùng thăm đúng một tập đỉnh: các đỉnh đến được từ s.

## Độ phức tạp

| Cách biểu diễn đồ thị | Thời gian | Lý do |
|---|---|---|
| Danh sách kề | O(n + m) | Mỗi đỉnh được gọi DFS tối đa 1 lần, mỗi danh sách kề được duyệt tối đa 1 lần |
| Ma trận kề | O(n²) | Mỗi lời gọi phải duyệt cả một dòng gồm n ô |

Bộ nhớ phụ là O(n) cho visited, parent và ngăn xếp lời gọi. Ngăn xếp có thể chứa tới n lời gọi khi đồ thị là một đường.

## Ví dụ

Đồ thị vô hướng giống ví dụ của BFS: 0–1, 0–2, 1–3, 1–4, 2–4, 2–5, 3–6, 4–6, 5–7, 6–7. Gọi DFS(0):

| Lời gọi | Các đỉnh kề, theo thứ tự xét | Đi tiếp đến |
|---|---|---|
| DFS(0) | **1**, 2 | 1 |
| DFS(1) | 0, **3**, 4 | 3 |
| DFS(3) | 1, **6** | 6 |
| DFS(6) | 3, **4**, 7 | 4 |
| DFS(4) | 1, **2**, 6 | 2 |
| DFS(2) | 0, 4, **5** | 5 |
| DFS(5) | 2, **7** | 7 |
| DFS(7) | 5, 6 | Không còn đỉnh chưa thăm, quay lui |

Khi quay lui, mọi đỉnh kề còn lại đều đã được thăm, nên các lời gọi lần lượt kết thúc theo thứ tự 7, 5, 2, 4, 6, 3, 1, 0.

- Thứ tự thăm của DFS: **0, 1, 3, 6, 4, 2, 5, 7**. Với BFS, thứ tự là 0, 1, 2, 3, 4, 5, 6, 7.
- Trên cây DFS, đường đi từ 0 đến 7 là 0 → 1 → 3 → 6 → 4 → 2 → 5 → 7, gồm **7 cạnh**. BFS tìm được 0 → 2 → 5 → 7, chỉ gồm **3 cạnh**.

### Cài đặt bằng C#

```csharp
static void DFS(List<int>[] adj, int u, bool[] visited, int[] parent, List<int> order)
{
    visited[u] = true;
    order.Add(u);
    foreach (int v in adj[u])
    {
        if (!visited[v])
        {
            parent[v] = u;
            DFS(adj, v, visited, parent, order);
        }
    }
}

// Chuẩn bị các mảng rồi gọi DFS từ đỉnh s
static List<int> RunDFS(List<int>[] adj, int s)
{
    int n = adj.Length;
    bool[] visited = new bool[n];
    int[] parent = new int[n];
    Array.Fill(parent, -1);              // -1: không có đỉnh cha
    List<int> order = new List<int>();
    DFS(adj, s, visited, parent, order);
    return order;
}
```

### Câu hỏi tự kiểm tra

1. Trong ví dụ trên, khi DFS(4) vừa bắt đầu, ngăn xếp lời gọi đang chứa những lời gọi nào?
2. Chạy DFS trên đồ thị vòng Cₙ từ một đỉnh bất kỳ. Ngăn xếp có lúc chứa nhiều nhất bao nhiêu lời gọi?
3. Nếu bỏ dòng `visited[u] = true`, chuyện gì xảy ra với đồ thị chỉ có một cạnh 0–1?

<details>
<summary>Đáp án</summary>

1. Từ dưới lên: DFS(0), DFS(1), DFS(3), DFS(6), DFS(4).
2. n lời gọi, vì DFS đi hết cả vòng rồi mới quay lui.
3. DFS(0) gọi DFS(1), DFS(1) lại gọi DFS(0), và cứ thế mãi cho đến khi tràn ngăn xếp.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Khung bên phải hiển thị ngăn xếp lời gọi: mỗi ô là một lời gọi chưa kết thúc, kèm đỉnh kề mà nó đang xét hoặc đang chờ.

Các đồ thị mẫu giống với [demo BFS](../08-breadth-first-search/demo.html). Có thể mở hai demo cạnh nhau, chọn cùng đồ thị và cùng đỉnh bắt đầu để so sánh thứ tự thăm.
