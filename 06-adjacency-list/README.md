# Danh sách kề

## Khái niệm

**Danh sách kề** (adjacency list) lưu cho mỗi đỉnh u một danh sách **adj[u]** gồm các đỉnh kề với u. Với đồ thị có hướng, adj[u] gồm các đỉnh v có cung **từ u đến v**.

Khác với [ma trận kề](../05-adjacency-matrix/), danh sách kề chỉ lưu những cạnh **có thật** và không tốn chỗ cho những cặp đỉnh không có cạnh.

## Giải thích chi tiết

### Cách dựng

1. Tạo n danh sách rỗng, mỗi đỉnh một danh sách.
2. Với mỗi cạnh {u, v} của đồ thị **vô hướng**: thêm v vào adj[u] **và** thêm u vào adj[v].
3. Với mỗi cung (u, v) của đồ thị **có hướng**: chỉ thêm v vào adj[u].

| | Đồ thị vô hướng | Đồ thị có hướng |
|---|---|---|
| Số lần mỗi cạnh được lưu | 2 | 1 |
| Tổng số phần tử của các danh sách | 2m | m |
| Độ dài của adj[u] | deg(u) | Bậc ra deg⁺(u) |

### Đồ thị có trọng số

Mỗi phần tử của adj[u] là một cặp **(đỉnh kề, trọng số)**. Ví dụ, adj[0] = [(1, 4), (2, 2)] nghĩa là cạnh từ 0 đến 1 có trọng số 4, cạnh từ 0 đến 2 có trọng số 2.

### Thứ tự trong danh sách

Thứ tự các phần tử **không** làm thay đổi đồ thị, nhưng ảnh hưởng đến thứ tự viếng thăm đỉnh của các thuật toán như [BFS](../08-breadth-first-search/). Demo của chủ đề này thêm phần tử theo thứ tự nhập cạnh. Khi giải bài bằng tay, ta thường xếp các đỉnh kề tăng dần để mọi người ra cùng một kết quả.

### So sánh với ma trận kề

| Tiêu chí | Ma trận kề | Danh sách kề |
|---|---|---|
| Bộ nhớ | O(n²) | **O(n + m)** |
| Kiểm tra có cạnh từ u đến v | **O(1)** | O(deg(u)) |
| Liệt kê các đỉnh kề với u | O(n) | **O(deg(u))** |
| Duyệt tất cả các cạnh | O(n²) | **O(n + m)** |
| Phù hợp với | Đồ thị dày, hoặc cần kiểm tra cạnh nhiều lần | Đồ thị thưa, hoặc cần duyệt các đỉnh kề |

Với đồ thị có hướng, deg(u) trong bảng là bậc ra của u.

Nhiều thuật toán trong môn học, như BFS, DFS và Dijkstra, chủ yếu lặp qua các đỉnh kề. Vì vậy danh sách kề là lựa chọn phổ biến nhất cho chúng.

Trở lại ví dụ ở chủ đề 05: mạng xã hội có 1 triệu người dùng, mỗi người có trung bình 200 bạn. Ma trận kề cần 10¹² ô, còn danh sách kề chỉ cần khoảng 2 × 10⁸ phần tử, ít hơn 5000 lần.

## Độ phức tạp

| Thao tác | Thời gian | Ghi chú |
|---|---|---|
| Dựng từ danh sách cạnh | O(n + m) | |
| Thêm một cạnh | O(1) | Thêm vào cuối, không kiểm tra trùng. Với `List<T>` của C#, đây là chi phí trung bình mỗi lần thêm |
| Kiểm tra có cạnh từ u đến v | O(deg(u)) | Duyệt adj[u] |
| Xóa cạnh {u, v} | O(deg(u) + deg(v)) | Phải tìm trong cả hai danh sách |
| Liệt kê các đỉnh kề với u | O(deg(u)) | |
| Duyệt tất cả các cạnh | O(n + m) | |

Bộ nhớ: O(n + m).

## Ví dụ

### Đồ thị vô hướng

Các cạnh: 0–1, 0–2, 1–2, 1–3, 3–4 (đồ thị mẫu đầu tiên trong demo).

| Đỉnh u | Danh sách kề của u |
|---|---|
| 0 | 1, 2 |
| 1 | 0, 2, 3 |
| 2 | 0, 1 |
| 3 | 1, 4 |
| 4 | 3 |

Tổng số phần tử là 10 = 2 × 5 cạnh.

### Đồ thị có hướng, có trọng số

Các cung kèm trọng số: (0, 1): 4, (0, 2): 2, (1, 3): 5, (2, 1): 1, (2, 3): 8, (3, 0): 7 (đồ thị mẫu cuối cùng trong demo).

Mỗi phần tử là một cặp (v, w): đỉnh kề v và trọng số w của cung (u, v).

| Đỉnh u | Danh sách kề của u |
|---|---|
| 0 | (1, 4), (2, 2) |
| 1 | (3, 5) |
| 2 | (1, 1), (3, 8) |
| 3 | (0, 7) |

Tổng số phần tử là 6, bằng số cung.

### Cài đặt bằng C#

Các đỉnh đánh số từ 0 đến n – 1:

```csharp
static List<int>[] BuildAdjacencyList(int n, List<(int U, int V)> edges, bool directed)
{
    List<int>[] adj = new List<int>[n];
    for (int u = 0; u < n; u++)
        adj[u] = new List<int>();        // bắt buộc: lúc đầu mỗi phần tử của mảng là null

    foreach (var (u, v) in edges)
    {
        adj[u].Add(v);
        if (!directed) adj[v].Add(u);
    }
    return adj;
}

// Đồ thị có trọng số: mỗi phần tử là cặp (đỉnh kề, trọng số)
static List<(int V, int W)>[] BuildWeightedList(int n, List<(int U, int V, int W)> edges, bool directed)
{
    List<(int V, int W)>[] adj = new List<(int V, int W)>[n];
    for (int u = 0; u < n; u++)
        adj[u] = new List<(int V, int W)>();

    foreach (var (u, v, w) in edges)
    {
        adj[u].Add((v, w));
        if (!directed) adj[v].Add((u, w));
    }
    return adj;
}

static bool HasEdge(List<int>[] adj, int u, int v)
{
    foreach (int x in adj[u])
        if (x == v) return true;
    return false;
}

static void PrintList(List<int>[] adj)
{
    for (int u = 0; u < adj.Length; u++)
        Console.WriteLine($"adj[{u}]: {string.Join(", ", adj[u])}");
}
```

### Câu hỏi tự kiểm tra

1. Danh sách kề của một đồ thị vô hướng có tổng cộng 18 phần tử. Đồ thị có bao nhiêu cạnh?
2. Với đồ thị có hướng lưu bằng danh sách kề, làm thế nào để tính bậc **vào** của đỉnh v? Tốn bao nhiêu thời gian?
3. Đồ thị có 1000 đỉnh và 3000 cạnh vô hướng. Nên dùng ma trận kề hay danh sách kề nếu cần chạy BFS?

<details>
<summary>Đáp án</summary>

1. 18 / 2 = 9 cạnh.
2. Duyệt tất cả các danh sách và đếm số lần v xuất hiện, tốn O(n + m). Trong khi đó, bậc ra của v có ngay từ độ dài của adj[v].
3. Danh sách kề. BFS cần duyệt các đỉnh kề của mọi đỉnh: danh sách kề có 6000 phần tử, còn ma trận kề có 1 000 000 ô.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt và chọn một trong ba thao tác:

- **Dựng danh sách kề:** mỗi bước thêm một phần tử.
- **Liệt kê các đỉnh kề với u:** chỉ duyệt adj[u], không phải duyệt cả n đỉnh.
- **Kiểm tra có cạnh từ u đến v:** phải duyệt adj[u] cho đến khi gặp v.

Các đồ thị mẫu giống với [demo ma trận kề](../05-adjacency-matrix/demo.html). Có thể mở hai demo cạnh nhau và thực hiện cùng một thao tác để so sánh.
