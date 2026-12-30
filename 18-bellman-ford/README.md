# Thuật toán Bellman–Ford

## Khái niệm

**Thuật toán Bellman–Ford** tìm đường đi ngắn nhất từ một đỉnh nguồn s đến mọi đỉnh, **cho phép trọng số âm**. Nếu có chu trình âm đến được từ s, thuật toán phát hiện và báo lại.

Dijkstra chọn khéo thứ tự nên mỗi cạnh chỉ cần nới lỏng một lần, nhưng có thể sai khi có cạnh âm ([chủ đề 17](../17-dijkstra-negative-weights/)). Bellman–Ford không chọn lựa gì: cứ **nới lỏng tất cả các cạnh**, lặp lại **n – 1 lượt**. Cách này chậm hơn nhưng luôn đúng khi không có chu trình âm.

## Giải thích chi tiết

### Thuật toán

```
BellmanFord(G, s)
    for each v: dist[v] = ∞; pre[v] = -1
    dist[s] = 0
    lặp n – 1 lượt
        for each cạnh (u, v)
            if dist[u] + w(u, v) < dist[v]
                dist[v] = dist[u] + w(u, v)
                pre[v] = u
        if lượt này không có dist nào giảm: return true
    for each cạnh (u, v)
        if dist[u] + w(u, v) < dist[v]
            return false   // có chu trình âm
    return true
```

Thuật toán gồm ba phần:

1. **Khởi tạo** dist và pre như Dijkstra.
2. **Nới lỏng** mọi cạnh, tối đa n – 1 lượt. Nếu một lượt không làm thay đổi gì thì các lượt sau cũng vậy, nên dừng sớm được.
3. **Kiểm tra:** sau n – 1 lượt, nếu vẫn còn cạnh nới lỏng được thì có chu trình âm.

Các cạnh được xét theo thứ tự nào cũng được, miễn là mỗi lượt xét đủ tất cả.

### Vì sao n – 1 lượt là đủ?

**Khẳng định.** Sau lượt thứ k, dist[v] không lớn hơn trọng số của bất kỳ đường đi nào từ s đến v có **tối đa k cạnh**.

**Chứng minh** bằng quy nạp theo k.

- k = 0: đường đi 0 cạnh duy nhất là từ s đến chính nó, và dist[s] = 0.
- Giả sử đúng với k – 1. Xét một đường có tối đa k cạnh từ s đến v, với cạnh cuối là (u, v). Phần trước đó, từ s đến u, có tối đa k – 1 cạnh, nên sau lượt k – 1 thì dist[u] không lớn hơn trọng số của phần này. Trong lượt k, cạnh (u, v) được nới lỏng, nên dist[v] ≤ dist[u] + w(u, v), tức là không lớn hơn trọng số của cả đường.

Nếu không có chu trình âm đến được từ s, luôn có đường ngắn nhất không lặp đỉnh, nên có tối đa **n – 1 cạnh** ([chủ đề 15](../15-shortest-path-problem/)). Vậy sau n – 1 lượt, dist[v] ≤ δ(s, v). Mặt khác dist[v] luôn ≥ δ(s, v), nên dist[v] = δ(s, v).

### Vì sao phát hiện được chu trình âm?

- **Không có chu trình âm đến được từ s:** sau n – 1 lượt, dist đã bằng δ. Theo bất đẳng thức tam giác, không cạnh nào nới lỏng được nữa.
- **Có chu trình âm x₀ → x₁ → … → xₖ = x₀ đến được từ s:** giả sử không cạnh nào nới lỏng được, tức là dist[xᵢ₊₁] ≤ dist[xᵢ] + w(xᵢ, xᵢ₊₁) với mọi i. Cộng tất cả lại, các dist ở hai vế triệt tiêu, còn lại 0 ≤ tổng trọng số của chu trình. Điều này mâu thuẫn với chu trình âm. Vậy luôn còn ít nhất một cạnh nới lỏng được.

**Tìm ra chu trình đó.** Giả sử cạnh (u, v) vẫn nới lỏng được sau n – 1 lượt. Gán pre[v] = u, rồi:

1. Từ v, đi ngược pre **n bước**. Đỉnh x đến được chắc chắn nằm trên chu trình.
2. Từ x, tiếp tục đi ngược pre cho đến khi gặp lại x. Các đỉnh đã đi qua, đọc ngược lại, là một chu trình âm.

Không thể bắt đầu ghi ngay từ v, vì v có thể nằm ngoài chu trình và chỉ bị ảnh hưởng bởi nó.

### Chỉ phát hiện chu trình âm đến được từ s

Nếu s không đến được chu trình âm, các đỉnh trên đó giữ dist = ∞ và không ảnh hưởng đến kết quả. Khi đó thuật toán trả về true, và dist vẫn đúng.

Muốn biết **cả đồ thị** có chu trình âm hay không, khởi tạo dist[v] = 0 cho **mọi** đỉnh. Cách này giống như thêm một đỉnh nguồn mới, có cạnh trọng số 0 đến mọi đỉnh.

### Thứ tự cạnh ảnh hưởng đến số lượt

Dist được cập nhật ngay trong lượt, nên một lượt có thể đi được nhiều cạnh của đường ngắn nhất. Xét đường thẳng 0 → 1 → 2 → 3 → 4 → 5 với s = 0:

| Thứ tự xét cạnh | Số lượt có thay đổi |
|---|---|
| (0, 1), (1, 2), (2, 3), (3, 4), (4, 5) | 1 |
| (4, 5), (3, 4), (2, 3), (1, 2), (0, 1) | 5, đúng bằng n – 1 |

Kết quả cuối giống nhau, chỉ khác số lượt. Trường hợp thứ hai cho thấy nói chung **không thể bớt** n – 1 lượt.

### So sánh với Dijkstra

| | [Dijkstra](../16-dijkstra/) | Bellman–Ford |
|---|---|---|
| Trọng số âm | Không dùng được | Dùng được |
| Chu trình âm | Không phát hiện | Phát hiện |
| Số lần nới lỏng mỗi cạnh | 1 | Tối đa n – 1 |
| Biểu diễn thuận tiện | Danh sách kề | Danh sách cạnh |
| Thời gian | O(n²) hoặc O((n + m) log n) | O(n · m) |

Khi mọi trọng số không âm, nên dùng Dijkstra vì nhanh hơn.

## Độ phức tạp

| | Danh sách cạnh | Ma trận trọng số |
|---|---|---|
| Thời gian, trường hợp xấu nhất | O(n · m) | O(n³) |
| Bộ nhớ phụ | O(n) | O(n) |

- Với danh sách cạnh: n – 1 lượt, mỗi lượt xét m cạnh, thêm một lượt kiểm tra.
- Với ma trận trọng số: muốn xét hết các cạnh phải duyệt cả n² ô trong mỗi lượt.
- Nếu dừng sớm sau vài lượt, thời gian chỉ còn O(n + m) cho trường hợp tốt nhất.

## Ví dụ

Đồ thị có hướng 5 đỉnh, các cung kèm trọng số: (0, 1): 6, (0, 2): 7, (1, 3): 5, (1, 4): –4, (2, 3): –3, (3, 1): –2, (4, 3): 7. Nguồn s = 0. Các cạnh được xét theo đúng thứ tự này.

**Lượt 1:**

| Cạnh | Kiểm tra | Kết quả |
|---|---|---|
| (0, 1) | 0 + 6 < ∞ | dist[1] = 6, pre[1] = 0 |
| (0, 2) | 0 + 7 < ∞ | dist[2] = 7, pre[2] = 0 |
| (1, 3) | 6 + 5 < ∞ | dist[3] = 11, pre[3] = 1 |
| (1, 4) | 6 + (–4) < ∞ | dist[4] = 2, pre[4] = 1 |
| (2, 3) | 7 + (–3) < 11 | dist[3] = 4, pre[3] = 2 |
| (3, 1) | 4 + (–2) < 6 | dist[1] = 2, pre[1] = 3 |
| (4, 3) | 2 + 7 < 4 sai | Không đổi |

**Bảng tổng hợp**, mỗi ô ghi (dist,pre) khi hết lượt, chưa có đỉnh trước thì pre = -1, chữ đậm là giá trị vừa giảm:

| Lượt | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 0 | (0,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | (0,-1) | **(2,3)** | **(7,0)** | **(4,2)** | **(2,1)** |
| 2 | (0,-1) | (2,3) | (7,0) | (4,2) | **(–2,1)** |
| 3 | (0,-1) | (2,3) | (7,0) | (4,2) | (–2,1) |

- Sau lượt 1, dist[4] = 2 được tính từ giá trị cũ dist[1] = 6. Lượt 2 sửa lại thành 2 + (–4) = –2.
- Lượt 3 không thay đổi gì, nên dừng sớm, không cần lượt 4.
- Đường đi đến 4: lần ngược 4 ← 1 ← 3 ← 2 ← 0, tức **0 → 2 → 3 → 1 → 4**, trọng số 7 – 3 – 2 – 4 = –2.

### Ví dụ có chu trình âm

Các cung (0, 1): 4, (1, 2): 3, (2, 3): –6, (3, 1): 2, (3, 4): 5, với s = 0. Chu trình 1 → 2 → 3 → 1 có trọng số 3 – 6 + 2 = **–1**.

| Lượt | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 0 | (0,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | (0,-1) | (3,3) | (7,1) | (1,2) | (6,3) |
| 2 | (0,-1) | (2,3) | (6,1) | (0,2) | (5,3) |
| 3 | (0,-1) | (1,3) | (5,1) | (–1,2) | (4,3) |
| 4 | (0,-1) | (0,3) | (4,1) | (–2,2) | (3,3) |

Mỗi lượt, dist của các đỉnh 1, 2, 3, 4 đều giảm thêm 1 và không bao giờ ổn định. Sau n – 1 = 4 lượt, cạnh (1, 2) vẫn nới lỏng được vì 0 + 3 < 4, nên kết luận có chu trình âm.

### Cài đặt bằng C#

Dùng danh sách cạnh như ở [chủ đề 07](../07-edge-list/). Với đồ thị vô hướng có trọng số không âm, thêm mỗi cạnh theo cả hai chiều.

```csharp
const int INF = int.MaxValue / 2;

// Trả về false nếu có chu trình âm đến được từ s
static bool BellmanFord(int n, List<(int U, int V, int W)> edges, int s, out int[] dist, out int[] pre)
{
    dist = new int[n];
    pre = new int[n];
    Array.Fill(dist, INF);
    Array.Fill(pre, -1);
    dist[s] = 0;

    for (int pass = 1; pass <= n - 1; pass++)
    {
        bool changed = false;
        foreach (var (u, v, w) in edges)
        {
            if (dist[u] != INF && dist[u] + w < dist[v])
            {
                dist[v] = dist[u] + w;
                pre[v] = u;
                changed = true;
            }
        }
        if (!changed) return true;           // dừng sớm
    }

    foreach (var (u, v, w) in edges)
        if (dist[u] != INF && dist[u] + w < dist[v]) return false;
    return true;
}
```

Điều kiện `dist[u] != INF` là bắt buộc: nếu thiếu, cạnh âm đi ra từ một đỉnh chưa đến được sẽ cho INF + w < INF, và đỉnh cuối bị xem nhầm là đã đến được.

Lấy ra một chu trình âm, gọi sau khi `BellmanFord` trả về false:

```csharp
static List<int> FindNegativeCycle(int n, List<(int U, int V, int W)> edges, int[] dist, int[] pre)
{
    foreach (var (u, v, w) in edges)
    {
        if (dist[u] == INF || dist[u] + w >= dist[v]) continue;
        pre[v] = u;

        int x = v;
        for (int i = 0; i < n; i++) x = pre[x];   // chắc chắn vào trong chu trình

        List<int> cycle = new List<int> { x };
        for (int y = pre[x]; y != x; y = pre[y]) cycle.Add(y);
        cycle.Reverse();
        return cycle;
    }
    return new List<int>();                          // không có chu trình âm
}
```

### Câu hỏi tự kiểm tra

1. Trong ví dụ đầu, nếu bỏ phần dừng sớm thì thuật toán xét tổng cộng bao nhiêu lần cạnh, kể cả phần kiểm tra?
2. Đồ thị có 1000 đỉnh, 5000 cạnh, trọng số không âm. Nên dùng Bellman–Ford hay Dijkstra?
3. Bellman–Ford chạy từ s trả về true. Có thể kết luận đồ thị không có chu trình âm không?
4. Nếu chỉ chạy k lượt với k < n – 1, dist[v] có luôn bằng trọng số nhỏ nhất của các đường đi **có tối đa k cạnh** không?

<details>
<summary>Đáp án</summary>

1. 4 lượt, mỗi lượt 7 cạnh, thêm 7 cạnh ở phần kiểm tra: 4 · 7 + 7 = 35 lần. Nhờ dừng sớm, chỉ còn 3 · 7 = 21 lần.
2. Dijkstra với hàng đợi ưu tiên: khoảng (n + m) log₂ n ≈ 60 nghìn thao tác, so với n · m = 5 triệu của Bellman–Ford trong trường hợp xấu nhất.
3. Không. Chỉ kết luận được là không có chu trình âm **đến được từ s**.
4. Không. dist[v] có thể nhỏ hơn, vì trong một lượt dist được cập nhật ngay và đường đi có thể dài thêm nhiều cạnh. Trong ví dụ đầu, sau lượt 1 đã có dist[1] = 2 ứng với đường 0 → 2 → 3 → 1 có 3 cạnh. Muốn giới hạn đúng k cạnh, mỗi lượt phải tính từ bản sao dist của lượt trước.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Dãy ô phía trên đồ thị là danh sách cạnh theo thứ tự xét, bảng bên phải được điền dần theo từng lượt.

- **Có cạnh âm** và **Có chu trình âm:** hai ví dụ trong bài. Với mẫu thứ hai, thử chọn nguồn là 4 để thấy chu trình âm không đến được thì không bị phát hiện.
- **Đồ thị làm Dijkstra sai:** ví dụ của chủ đề 17, Bellman–Ford cho kết quả đúng.
- **Thứ tự cạnh xấu nhất:** đổi ô "Thứ tự xét cạnh" để so sánh số lượt.
