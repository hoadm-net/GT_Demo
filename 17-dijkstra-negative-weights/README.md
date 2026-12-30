# Vấn đề của Dijkstra với trọng số âm

## Khái niệm

[Dijkstra](../16-dijkstra/) chốt ngay đỉnh có dist nhỏ nhất và không bao giờ xem lại. Cách làm này chỉ chắc chắn đúng khi **mọi trọng số không âm**.

Khi có **cạnh âm**, một đường đi đang dài hơn vẫn có thể trở thành ngắn hơn ở phía sau. Dijkstra có thể chốt sai, và nó **không báo lỗi**: thuật toán vẫn dừng bình thường và trả về một kết quả sai.

Chủ đề này trả lời ba câu hỏi: Dijkstra sai ở đâu, vì sao các cách sửa đơn giản không ổn, và khi nào phải dùng thuật toán khác.

## Giải thích chi tiết

### Một ví dụ nhỏ

Đồ thị có hướng với các cung kèm trọng số: (0, 1): 5, (0, 2): 2, (1, 2): –4, (2, 3): 1. Nguồn s = 0.

- Dijkstra thấy dist[2] = 2 < dist[1] = 5, nên chốt đỉnh 2 trước, với dist[2] = 2.
- Nhưng đường 0 → 1 → 2 có trọng số 5 + (–4) = **1**, nhỏ hơn 2.
- Khi chốt đỉnh 1 và thấy cạnh (1, 2) thì đã muộn, vì đỉnh 2 đã chốt rồi.

Sai lầm còn **lan sang đỉnh khác**: dist[3] được tính từ dist[2], nên cũng sai theo.

### Chứng minh ở chủ đề 16 hỏng ở bước nào?

Chứng minh của Dijkstra xét một đường bất kỳ từ s đến u, với y là đỉnh chưa chốt đầu tiên trên đường đó. Lập luận là: đến y đã tốn ít nhất dist[y] ≥ dist[u], và đoạn còn lại từ y đến u có trọng số **≥ 0**.

Trong ví dụ trên, u = 2 và y = 1. Đến y tốn 5, lớn hơn dist[2] = 2, đúng như lập luận. Nhưng đoạn còn lại là cạnh (1, 2) có trọng số –4, nên cả đường chỉ còn 1. Khi có cạnh âm, "đi đến y đã tốn hơn" **không** còn suy ra "đi qua y sẽ tốn hơn".

### Có cạnh âm thì Dijkstra luôn sai?

Không. Kết quả có thể vẫn đúng, chẳng hạn khi cạnh âm được xét đến trước lúc đỉnh cuối của nó bị chốt. Vì vậy, chạy đúng trên vài đồ thị có cạnh âm không chứng tỏ được là dùng được.

Có thể **kiểm tra lại** kết quả của Dijkstra trong O(n + m). Kết quả đúng khi và chỉ khi không còn cạnh (u, v) nào, với u đến được từ s, thỏa mãn:

```
dist[u] + w(u, v) < dist[v]
```

- Nếu còn một cạnh như vậy, rõ ràng dist[v] chưa phải nhỏ nhất.
- Nếu không còn, xét một đường bất kỳ s = x₀, x₁, …, xₖ = v. Ta có dist[xᵢ₊₁] ≤ dist[xᵢ] + w(xᵢ, xᵢ₊₁) với mọi i. Cộng lại được dist[v] ≤ trọng số của đường đó. Vậy không đường nào ngắn hơn dist[v].

### Cách sửa 1: cộng hằng số cho hết âm

Ý tưởng là cộng cùng một số c vào mọi cạnh để không còn cạnh âm, rồi chạy Dijkstra. Cách này **sai**, vì đường có k cạnh bị cộng thêm k · c: đường nhiều cạnh bị thiệt hơn đường ít cạnh.

Với ví dụ trên và c = 4, xét các đường từ 0 đến 2:

| Đường đi | Số cạnh | Trọng số gốc | Sau khi cộng 4 vào mỗi cạnh |
|---|---|---|---|
| 0 → 2 | 1 | 2 | **6** |
| 0 → 1 → 2 | 2 | **1** | 9 |

Dijkstra chạy đúng trên đồ thị mới và chọn 0 → 2, nhưng đó không phải đường ngắn nhất trong đồ thị gốc.

### Cách sửa 2: cho mở lại đỉnh đã chốt

Khi tìm được đường ngắn hơn đến một đỉnh đã chốt, ta cập nhật dist và **bỏ chốt** đỉnh đó để xét lại về sau.

- **Không có chu trình âm:** kết quả đúng. Thuật toán chỉ dừng khi không còn cạnh nào nới lỏng được, tức là thỏa điều kiện kiểm tra ở trên.
- **Thời gian có thể tăng theo hàm mũ.** Một đỉnh bị mở lại kéo theo các đỉnh phía sau cũng bị mở lại. Mẫu "Mở lại rất nhiều lần" trong demo chỉ có 7 đỉnh nhưng cần 22 vòng, riêng đỉnh 6 được chốt 8 lần. Nối thêm mỗi khối 2 đỉnh theo cùng quy luật thì số lần chốt đỉnh cuối tăng gấp đôi.
- **Có chu trình âm đến được từ s:** thuật toán **không bao giờ dừng**, vì mỗi lần đi hết chu trình, dist lại giảm thêm.

### Vậy nên làm gì?

| Đồ thị | Nên dùng |
|---|---|
| Mọi trọng số không âm | Dijkstra |
| Có hướng, có cạnh âm | [Bellman–Ford](../18-bellman-ford/) (chủ đề 18), phát hiện được cả chu trình âm |
| Cần khoảng cách giữa mọi cặp đỉnh, có thể có cạnh âm | [Floyd–Warshall](../19-floyd-warshall/) (chủ đề 19) |
| Vô hướng, có cạnh âm | Không dùng được các thuật toán trên, vì một cạnh âm đã tạo ra chu trình âm (xem [chủ đề 15](../15-shortest-path-problem/)) |

## Độ phức tạp

| Cách làm trên đồ thị có cạnh âm | Thời gian | Kết quả |
|---|---|---|
| Dijkstra | O(n²) hoặc O((n + m) log n) | Có thể sai, không báo lỗi |
| Cộng hằng số rồi Dijkstra | Như trên | Có thể sai |
| Cho mở lại đỉnh đã chốt | Hàm mũ trong trường hợp xấu nhất | Đúng nếu không có chu trình âm, ngược lại không dừng |
| Bellman–Ford | O(n · m) | Đúng, và báo được chu trình âm |

## Ví dụ

### Dijkstra chốt sai

Đồ thị (0, 1): 5, (0, 2): 2, (1, 2): –4, (2, 3): 1. Bảng ghi theo mẫu của chủ đề 16: mỗi ô là (dist,pre), dấu \* là đỉnh có dist nhỏ nhất, được chọn ở bước kế tiếp.

| Bước | Đỉnh min | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| Kh/tạo | / | (0,-1)\* | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | 0 |  | (5,0) | (2,0)\* | (∞,-1) |
| 2 | 2 |  | (5,0) |  | (3,2)\* |
| 3 | 3 |  | (5,0)\* |  |  |
| 4 | 1 |  |  |  |  |
| Kết quả |  | (0,-1) | (5,0) | (2,0) | (3,2) |

Ở bước 4, đỉnh min là 1. Cạnh (1, 2) cho 5 + (–4) = 1 < 2, nhưng đỉnh 2 đã được chọn từ bước 2 nên bị bỏ qua.

| v | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| dist của Dijkstra | 0 | 5 | **2** | **3** |
| δ(0, v) | 0 | 5 | **1** | **2** |

### Cho mở lại đỉnh đã chốt

Ba bước đầu giống như trên. Ở bước 4, cạnh (1, 2) làm dist[2] giảm còn 1, nên đỉnh 2 được mở lại. Từ đó có thêm hai bước:

| Bước | Đỉnh min | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| 4 | 1 |  |  | (1,1)\* |  |
| 5 | 2 |  |  |  | (2,2)\* |
| 6 | 3 |  |  |  |  |

Kết quả đúng, nhưng phải chốt các đỉnh 2 và 3 hai lần.

### Cài đặt bằng C#

Kiểm tra kết quả của `Dijkstra` ở [chủ đề 16](../16-dijkstra/), với cùng danh sách kề và hằng số `INF`:

```csharp
// Trả về true nếu dist là khoảng cách đúng, với dist do Dijkstra tính ra
static bool IsShortest(List<(int V, int W)>[] adj, int[] dist)
{
    for (int u = 0; u < adj.Length; u++)
    {
        if (dist[u] == INF) continue;        // không đến được u
        foreach (var (v, w) in adj[u])
            if (dist[u] + w < dist[v]) return false;
    }
    return true;
}
```

Cách cho mở lại đỉnh đã chốt, dùng hàng đợi ưu tiên (.NET 6 trở lên):

```csharp
// Chỉ dùng khi chắc chắn không có chu trình âm, nếu không sẽ lặp vô hạn
static int[] DijkstraReopen(List<(int V, int W)>[] adj, int s)
{
    int[] dist = new int[adj.Length];
    Array.Fill(dist, INF);
    dist[s] = 0;

    PriorityQueue<int, int> queue = new PriorityQueue<int, int>();
    queue.Enqueue(s, 0);
    while (queue.TryDequeue(out int u, out int d))
    {
        if (d > dist[u]) continue;           // bản cũ, đã có dist nhỏ hơn
        foreach (var (v, w) in adj[u])
        {
            if (dist[u] + w < dist[v])       // không kiểm tra v đã chốt hay chưa
            {
                dist[v] = dist[u] + w;
                queue.Enqueue(v, dist[v]);
            }
        }
    }
    return dist;
}
```

Nhiều bản Dijkstra trong sách và trên mạng viết theo kiểu này: không có mảng `done`, chỉ có dòng `if (d > dist[u]) continue`. Với trọng số không âm, hai kiểu cho cùng kết quả. Với cạnh âm, chúng cư xử **khác nhau**: kiểu có `done` luôn dừng nhưng có thể sai, còn kiểu này đúng khi không có chu trình âm nhưng có thể rất chậm, hoặc không dừng khi có chu trình âm.

### Câu hỏi tự kiểm tra

1. Trong ví dụ, nếu đổi trọng số của (0, 1) từ 5 thành 1 thì Dijkstra có đúng không?
2. Các cạnh âm đều đi ra từ s, và không có cung nào đi vào s. Dijkstra có đúng không?
3. Đồ thị mà mọi đường đi từ s đến v đều có cùng số cạnh, với mỗi v. Cách cộng hằng số có đúng không?
4. Một bạn chạy Dijkstra trên đồ thị có chu trình âm, thấy chương trình vẫn dừng và kết luận là đồ thị không có chu trình âm. Bạn đó sai ở đâu?

<details>
<summary>Đáp án</summary>

1. Đúng. Đỉnh 1 có dist = 1 < 2 nên được chốt trước đỉnh 2. Sau đó dist[2] = 1 + (–4) = –3, rồi dist[3] = –2.
2. Đúng. Đường đi từ s không quay lại s, nên cạnh âm chỉ có thể là cạnh đầu tiên. Đoạn từ y đến u trong chứng minh không chứa cạnh đó, vì vậy vẫn có trọng số ≥ 0.
3. Đúng. Mọi đường đến v đều được cộng thêm cùng một lượng, nên đường ngắn nhất không đổi. Trọng số thật bằng trọng số mới trừ đi (số cạnh) · c.
4. Dijkstra chốt mỗi đỉnh tối đa một lần nên luôn dừng, dù đồ thị có chu trình âm hay không. Việc dừng không nói lên điều gì.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Ô "Cách chạy" cho phép thử cả ba cách trên cùng một đồ thị. Bước cuối so từng đường đi tìm được với khoảng cách đúng δ.

- **Một cạnh âm làm Dijkstra sai:** ví dụ trong bài. Cạnh cho thấy đã chốt sai được vẽ nét đứt màu đỏ.
- **Có cạnh âm nhưng Dijkstra vẫn đúng:** cạnh âm đi ra từ nguồn. Thử đổi sang cách cộng hằng số để thấy cách đó lại sai.
- **Có chu trình âm:** Dijkstra vẫn dừng, còn cách mở lại đỉnh thì lặp mãi, nên demo tự ngắt sau 3n vòng.
- **Mở lại rất nhiều lần:** chọn cách mở lại đỉnh và quan sát số vòng.
