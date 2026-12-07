# Cây BFS & đường đi ít cạnh nhất

## Khái niệm

**Khoảng cách** từ s đến v, ký hiệu d(s, v), là số cạnh của đường đi **ít cạnh nhất** từ s đến v. Nếu không có đường đi thì d(s, v) = ∞.

Khi chạy [BFS](../08-breadth-first-search/) từ s, ta thu được hai kết quả quan trọng:

- **dist[v]** bằng đúng khoảng cách d(s, v).
- **Cây BFS** gốc s, gồm các cạnh (parent[v], v). Đường đi từ s đến v trên cây này là một đường đi ít cạnh nhất từ s đến v.

## Giải thích chi tiết

### Tính dist trong BFS

Chỉ cần thêm mảng dist vào thuật toán ở chủ đề 08:

- Lúc đầu dist[s] = 0, các đỉnh khác có dist = ∞.
- Khi từ u phát hiện đỉnh mới v, gán **dist[v] = dist[u] + 1** và **parent[v] = u**.

Không cần mảng visited nữa: dist[v] = ∞ nghĩa là v chưa được đánh dấu.

### Các lớp của BFS

**Lớp k** gồm các đỉnh có dist = k. BFS xử lý hết lớp k rồi mới đến lớp k + 1. Tại mọi thời điểm, hàng đợi chỉ chứa các đỉnh thuộc tối đa hai lớp liên tiếp.

Với đồ thị **vô hướng**, mỗi cạnh {u, v} trong phần đến được từ s chỉ nối hai đỉnh **cùng lớp** hoặc thuộc **hai lớp liên tiếp**. Nếu u ở lớp k thì chỉ cần đi thêm 1 cạnh là đến v, nên v không thể ở xa hơn lớp k + 1.

Với đồ thị **có hướng**, cung (u, v) chỉ bảo đảm dist[v] ≤ dist[u] + 1. Cung có thể quay ngược về một lớp gần s hơn nhiều.

### Vì sao dist là khoảng cách ngắn nhất?

Ý tưởng là chứng minh quy nạp theo k rằng BFS đưa vào hàng đợi **đúng** các đỉnh cách s k cạnh, với dist = k, trước mọi đỉnh ở xa hơn.

- Với k = 0, chỉ có s.
- Giả sử đúng đến k. Xét đỉnh v cách s đúng k + 1 cạnh. Đỉnh đứng ngay trước v trên một đường đi ít cạnh nhất cách s đúng k cạnh, nên có dist = k. Khi BFS xử lý các đỉnh có dist = k, v được phát hiện và nhận dist[v] = k + 1. v không thể được phát hiện sớm hơn, vì nếu vậy v đã cách s không quá k cạnh.

### Tìm lại đường đi

parent chỉ cho biết đỉnh đứng ngay trước, nên ta phải **lần ngược từ t về s**:

1. Nếu dist[t] = ∞ thì không có đường đi.
2. Bắt đầu với path = [t].
3. Khi đầu path chưa phải là s, thêm parent của đỉnh đó vào đầu path.

### Những điều cần lưu ý

- **Có thể có nhiều đường đi ít cạnh nhất.** BFS chỉ trả về một, tùy thuộc vào thứ tự xét các đỉnh kề.
- **Cây BFS không duy nhất**, nhưng dist thì luôn duy nhất.
- **Không dùng BFS cho đồ thị có trọng số khác nhau.** Ví dụ, cạnh A–B có trọng số 10, còn A–C và C–B cùng có trọng số 1. BFS chọn A, B vì chỉ có 1 cạnh, nhưng A, C, B có tổng trọng số nhỏ hơn (2 so với 10). Bài toán này cần thuật toán Dijkstra ở tuần 5.

## Độ phức tạp

| Công việc | Thời gian |
|---|---|
| BFS tính dist và parent, dùng danh sách kề | O(n + m) |
| Lần ngược một đường đi có k cạnh | O(k), không quá O(n) |

Một lần BFS từ s cho khoảng cách đến **mọi** đỉnh. Muốn tìm đường đi từ s đến nhiều đỉnh đích, chỉ cần chạy BFS một lần. Bộ nhớ phụ là O(n).

## Ví dụ

Đồ thị vô hướng giống ví dụ ở chủ đề 08: 0–1, 0–2, 1–3, 1–4, 2–4, 2–5, 3–6, 4–6, 5–7, 6–7. Chạy BFS từ s = 0:

| v | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| dist | 0 | 1 | 1 | 2 | 2 | 2 | 3 | 3 |
| parent | – | 0 | 0 | 1 | 1 | 2 | 3 | 5 |

- Các lớp: {0}, {1, 2}, {3, 4, 5}, {6, 7}.
- Đường đi đến 7: parent[7] = 5, parent[5] = 2, parent[2] = 0. Kết quả là **0 → 2 → 5 → 7**, gồm 3 cạnh.
- Đường đi đến 6 là 0 → 1 → 3 → 6. Ngoài ra còn 0 → 1 → 4 → 6 và 0 → 2 → 4 → 6 cũng có 3 cạnh, nhưng BFS chỉ trả về một đường.

### Cài đặt bằng C#

Dùng -1 thay cho ∞ ở dist và cho "không có" ở parent:

```csharp
static (int[] Dist, int[] Parent) BFS(List<int>[] adj, int s)
{
    int n = adj.Length;
    int[] dist = new int[n];
    int[] parent = new int[n];
    Array.Fill(dist, -1);
    Array.Fill(parent, -1);

    Queue<int> queue = new Queue<int>();
    dist[s] = 0;
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        foreach (int v in adj[u])
        {
            if (dist[v] == -1)
            {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue.Enqueue(v);
            }
        }
    }
    return (dist, parent);
}

// Trả về danh sách rỗng nếu không có đường đi đến t
static List<int> GetPath(int[] dist, int[] parent, int t)
{
    List<int> path = new List<int>();
    if (dist[t] == -1) return path;
    for (int v = t; v != -1; v = parent[v])
        path.Add(v);
    path.Reverse();      // đang theo thứ tự từ t về s
    return path;
}
```

Code thêm vào cuối rồi đảo ngược một lần, vì chèn vào đầu `List<T>` tốn O(độ dài) cho mỗi lần chèn.

### Câu hỏi tự kiểm tra

1. BFS từ s thăm được 12 đỉnh. Cây BFS có bao nhiêu cạnh?
2. Trong đồ thị vô hướng, có thể có cạnh nối một đỉnh ở lớp 1 với một đỉnh ở lớp 3 không?
3. Cần tìm khoảng cách từ **mọi** đỉnh đến một đỉnh t trong đồ thị có hướng. Làm thế nào để chỉ chạy BFS một lần?

<details>
<summary>Đáp án</summary>

1. 11 cạnh: mỗi đỉnh trừ s có đúng một cạnh nối với parent của nó.
2. Không. Nếu có cạnh đó, đỉnh ở lớp 3 chỉ cách s nhiều nhất 2 cạnh, nên phải thuộc lớp 2 trở xuống.
3. Đảo chiều tất cả các cung rồi chạy BFS từ t. Đường đi từ t đến v trong đồ thị đảo chính là đường đi từ v đến t trong đồ thị gốc.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt, chọn đỉnh nguồn s và đỉnh đích t. Demo chạy qua hai giai đoạn: BFS tính dist và parent, sau đó lần ngược từ t về s.

Đánh dấu **"Xếp các đỉnh theo lớp"** để mỗi cột là một giá trị dist. Các đỉnh không đến được từ s nằm ở cột cuối cùng. Khi đó dễ thấy rằng trong đồ thị vô hướng, không cạnh nào nhảy qua một lớp.

Demo bỏ qua các bước xét đỉnh kề đã được đánh dấu cho gọn. Muốn xem đầy đủ, mở [demo BFS](../08-breadth-first-search/demo.html).
