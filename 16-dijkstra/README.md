# Thuật toán Dijkstra

## Khái niệm

**Thuật toán Dijkstra** tìm đường đi ngắn nhất từ một đỉnh nguồn s đến **mọi** đỉnh, trong đồ thị có **trọng số không âm**. Thuật toán dùng được cho cả đồ thị có hướng và vô hướng.

Đây là thuật toán **tham lam**: mỗi vòng, trong các đỉnh chưa chốt, chọn đỉnh có dist nhỏ nhất và khẳng định ngay rằng đó đã là khoảng cách ngắn nhất.

## Giải thích chi tiết

### Thuật toán

Thuật toán dùng mảng dist, pre và [phép nới lỏng](../15-shortest-path-problem/) ở chủ đề 15, thêm một tập các đỉnh **đã chốt**.

```
Dijkstra(G, s)
    for each v: dist[v] = ∞; pre[v] = -1
    dist[s] = 0; chưa chốt đỉnh nào
    while còn đỉnh chưa chốt
        u = đỉnh chưa chốt có dist nhỏ nhất
        if dist[u] = ∞: dừng
        chốt u
        for each đỉnh v kề với u, v chưa chốt
            if dist[u] + w(u, v) < dist[v]
                dist[v] = dist[u] + w(u, v)
                pre[v] = u
```

Nếu dist nhỏ nhất là ∞, các đỉnh còn lại đều không đến được từ s, nên dừng.

### Vì sao chốt được ngay?

**Khẳng định.** Khi u được chốt, dist[u] = δ(s, u).

**Chứng minh.** Giả sử các đỉnh chốt trước u đều đúng. Xét một đường đi bất kỳ từ s đến u. Trước khi chốt u, đường này phải rời khỏi tập đã chốt ở đâu đó. Gọi (x, y) là cạnh đầu tiên đi từ một đỉnh đã chốt x sang một đỉnh chưa chốt y.

1. Đoạn từ s đến y có trọng số ít nhất là dist[x] + w(x, y), và giá trị này ≥ dist[y] vì cạnh (x, y) đã được nới lỏng khi chốt x.
2. Đoạn còn lại từ y đến u có trọng số **≥ 0**, vì không có cạnh âm.
3. dist[y] ≥ dist[u], vì u là đỉnh chưa chốt có dist nhỏ nhất.

Do đó mọi đường đi từ s đến u đều có trọng số ≥ dist[u]. Trường hợp u = s là hiển nhiên.

Bước 2 là chỗ duy nhất cần **trọng số không âm**. [Chủ đề 17](../17-dijkstra-negative-weights/) cho thấy chuyện gì xảy ra khi có cạnh âm.

### So sánh với BFS

| | [BFS](../09-bfs-tree-and-shortest-path/) | Dijkstra |
|---|---|---|
| Đỉnh được xử lý tiếp theo | Vào hàng đợi sớm nhất | Có dist nhỏ nhất |
| dist[v] thay đổi mấy lần | Gán đúng 1 lần | Có thể giảm nhiều lần trước khi chốt |
| Điều kiện | Mọi cạnh có cùng trọng số dương | Trọng số không âm |

Khi mọi cạnh có trọng số 1, Dijkstra và BFS cho cùng mảng dist.

### Dừng sớm

Nếu chỉ cần đường đi đến một đỉnh t, có thể dừng ngay khi **chốt** t. Không được dừng khi t chỉ mới có dist hữu hạn, vì giá trị đó còn có thể giảm.

## Độ phức tạp

| Cách tìm đỉnh có dist nhỏ nhất | Thời gian (danh sách kề) | Phù hợp với |
|---|---|---|
| Duyệt mảng | O(n²) | Đồ thị dày, hoặc đồ thị nhỏ |
| Hàng đợi ưu tiên (binary heap) | O((n + m) log n) | Đồ thị thưa |

- **Duyệt mảng:** n vòng, mỗi vòng duyệt n đỉnh để tìm dist nhỏ nhất. Tổng số lần nới lỏng là O(m), không vượt quá O(n²) với đơn đồ thị.
- **Hàng đợi ưu tiên:** mỗi lần thêm hoặc lấy phần tử tốn O(log n).

Bộ nhớ phụ là O(n) với cách duyệt mảng, O(n + m) với cách dùng hàng đợi ưu tiên trong phần cài đặt bên dưới.

## Ví dụ

Đồ thị có hướng ở chủ đề 15, với các cung kèm trọng số: (0, 1): 4, (0, 2): 2, (1, 3): 5, (2, 1): 1, (2, 3): 8, (2, 4): 7, (3, 4): 2, (3, 5): 6, (4, 5): 3. Nguồn s = 0.

Khi giải bằng tay, ta kẻ bảng theo mẫu trên lớp, mỗi bước một dòng:

| Bước | Đỉnh min | 0 (dist,pre) | 1 (dist,pre) | 2 (dist,pre) | 3 (dist,pre) | 4 (dist,pre) | 5 (dist,pre) |
|---|---|---|---|---|---|---|---|
| Kh/tạo | / | (0,-1)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | 0 |  | (4,0) | (2,0)\* | (∞,-1) | (∞,-1) | (∞,-1) |
| 2 | 2 |  | (3,2)\* |  | (10,2) | (9,2) | (∞,-1) |
| 3 | 1 |  |  |  | (8,1)\* | (9,2) | (∞,-1) |
| 4 | 3 |  |  |  |  | (9,2)\* | (14,3) |
| 5 | 4 |  |  |  |  |  | (12,4)\* |
| 6 | 5 |  |  |  |  |  |  |
| Kết quả |  | (0,-1) | (3,2) | (2,0) | (8,1) | (9,2) | (12,4) |

Cách đọc bảng:

- Mỗi ô ghi **(dist,pre)**. Đỉnh chưa có đỉnh trước thì pre = -1.
- Dòng **Kh/tạo** là lúc khởi tạo. Dòng k ghi kết quả sau khi chọn **Đỉnh min** ở bước k và cập nhật các đỉnh kề với nó.
- Dấu \* đánh dấu đỉnh chưa chọn có dist nhỏ nhất. Đó là đỉnh min của bước kế tiếp, và giá trị có dấu \* là kết quả cuối cùng của đỉnh đó.
- Đỉnh đã chọn thì để trống ô, vì dist của nó không đổi nữa.

Nhận xét:

- Kết quả: dist = 0, 3, 2, 8, 9, 12.
- Đường đi đến 5: lần ngược theo pre, 5 ← 4 ← 2 ← 0, tức **0 → 2 → 4 → 5**, trọng số 12.
- dist[5] giảm từ 14 xuống 12 ở bước 5, nên không thể dừng khi vừa có dist[5] = 14.

### Cài đặt bằng C#

Dùng danh sách kề có trọng số như ở [chủ đề 06](../06-adjacency-list/).

**Cách 1: duyệt mảng**, O(n²), chạy được trên mọi phiên bản .NET có hỗ trợ tuple:

```csharp
const int INF = int.MaxValue / 2;

static (int[] Dist, int[] Pre) Dijkstra(List<(int V, int W)>[] adj, int s)
{
    int n = adj.Length;
    int[] dist = new int[n];
    int[] pre = new int[n];
    bool[] done = new bool[n];
    for (int v = 0; v < n; v++)
    {
        dist[v] = INF;
        pre[v] = -1;
    }
    dist[s] = 0;

    for (int round = 0; round < n; round++)
    {
        int u = -1;                          // đỉnh chưa chốt có dist nhỏ nhất
        for (int v = 0; v < n; v++)
            if (!done[v] && (u == -1 || dist[v] < dist[u])) u = v;
        if (dist[u] == INF) break;           // các đỉnh còn lại không đến được
        done[u] = true;

        foreach (var (v, w) in adj[u])
        {
            if (!done[v] && dist[u] + w < dist[v])
            {
                dist[v] = dist[u] + w;
                pre[v] = u;
            }
        }
    }
    return (dist, pre);
}
```

**Cách 2: hàng đợi ưu tiên**, O((n + m) log n). `PriorityQueue` chỉ có từ .NET 6:

```csharp
static (int[] Dist, int[] Pre) DijkstraHeap(List<(int V, int W)>[] adj, int s)
{
    int n = adj.Length;
    int[] dist = new int[n];
    int[] pre = new int[n];
    bool[] done = new bool[n];
    for (int v = 0; v < n; v++)
    {
        dist[v] = INF;
        pre[v] = -1;
    }
    dist[s] = 0;

    PriorityQueue<int, int> queue = new PriorityQueue<int, int>();
    queue.Enqueue(s, 0);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        if (done[u]) continue;               // bản cũ của một đỉnh đã chốt
        done[u] = true;
        foreach (var (v, w) in adj[u])
        {
            if (!done[v] && dist[u] + w < dist[v])
            {
                dist[v] = dist[u] + w;
                pre[v] = u;
                queue.Enqueue(v, dist[v]);   // thêm bản mới, không sửa bản cũ
            }
        }
    }
    return (dist, pre);
}
```

`PriorityQueue` không có thao tác giảm độ ưu tiên của một phần tử, nên mỗi khi dist[v] giảm ta thêm một bản mới. Các bản cũ bị bỏ qua nhờ mảng `done`, giống cách làm ở [DFS bằng stack](../12-dfs-stack/).

### Câu hỏi tự kiểm tra

1. Trong ví dụ trên, sau bước 1 đỉnh 1 có dist = 4. Vì sao không chọn đỉnh 1 ở bước 2?
2. Khi đang chạy Dijkstra, dãy các giá trị dist được chốt lần lượt có tính chất gì?
3. Đồ thị có 5000 đỉnh và 15 000 cạnh. Nên dùng cách cài đặt nào?
4. Mọi cạnh có trọng số 0. Dijkstra có còn đúng không?

<details>
<summary>Đáp án</summary>

1. Vì đỉnh 2 có dist = 2, nhỏ hơn 4. Đi qua đỉnh 2 có thể đến đỉnh 1 ngắn hơn, và thực tế dist[1] giảm còn 3.
2. Dãy không giảm. Ở ví dụ là 0, 2, 3, 8, 9, 12.
3. Hàng đợi ưu tiên. Duyệt mảng tốn khoảng 5000² = 25 triệu thao tác, còn (n + m) log₂ n chỉ khoảng 250 nghìn.
4. Đúng, vì chỉ cần trọng số không âm. Mọi đỉnh đến được từ s có dist = 0.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Bảng bên phải được điền dần giống hệt cách giải bằng tay, nên có thể dùng để kiểm tra bài làm: tự nhập đồ thị, tự kẻ bảng, rồi so sánh.

- Nếu nhiều đỉnh có cùng dist nhỏ nhất, demo chọn đỉnh có nhãn nhỏ hơn.
- Ở bước cuối, chọn đỉnh trong ô "Xem đường đi đến" để tô đường đi ngắn nhất.
- Demo không nhận trọng số âm. Trường hợp này được minh họa ở [chủ đề 17](../17-dijkstra-negative-weights/).
