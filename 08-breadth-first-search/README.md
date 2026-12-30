# Tìm kiếm theo chiều rộng (Breadth-First Search – BFS)

## Khái niệm

Cho đồ thị G = (V, E) và một đỉnh nguồn s. BFS viếng thăm mọi đỉnh **đến được từ s** theo từng lớp: trước hết là s, rồi các đỉnh cách s 1 cạnh, rồi các đỉnh cách s 2 cạnh, và cứ thế tiếp tục.

## Giải thích chi tiết

BFS dùng một **hàng đợi (queue)**. Đỉnh nào được phát hiện trước thì được xử lý trước, nhờ vậy các đỉnh gần s luôn được viếng thăm trước các đỉnh xa hơn.

1. Đánh dấu s và đưa s vào hàng đợi.
2. Khi hàng đợi còn phần tử, lấy đỉnh u ở đầu hàng ra và viếng thăm u.
3. Với mỗi đỉnh v kề với u mà chưa được đánh dấu: đánh dấu v, ghi `pre[v] = u`, rồi đưa v vào cuối hàng đợi.

Các điểm cần lưu ý:

- **Đánh dấu ngay khi đưa vào hàng đợi**, không đợi đến lúc lấy ra. Nếu đánh dấu muộn, một đỉnh có thể bị đưa vào hàng đợi nhiều lần.
- **Thứ tự viếng thăm phụ thuộc vào thứ tự xét các đỉnh kề.** Demo và ví dụ dưới đây xét theo nhãn tăng dần.
- **Một lần BFS chỉ viếng thăm các đỉnh đến được từ s.** Với đồ thị vô hướng, đó là thành phần liên thông chứa s.
- Các cạnh (pre[v], v) tạo thành **cây BFS** gốc s.

## Độ phức tạp

| Cách biểu diễn đồ thị | Thời gian | Lý do |
|---|---|---|
| Danh sách kề | O(V + E) | Mỗi đỉnh vào hàng đợi tối đa 1 lần, mỗi danh sách kề được duyệt tối đa 1 lần |
| Ma trận kề | O(V²) | Tìm các đỉnh kề của mỗi đỉnh phải duyệt cả một dòng gồm V phần tử |

Bộ nhớ phụ là O(V) cho hàng đợi, `visited` và `pre`.

## Ví dụ

Đồ thị vô hướng có các cạnh: 0–1, 0–2, 1–3, 1–4, 2–4, 2–5, 3–6, 4–6, 5–7, 6–7. Chạy BFS từ đỉnh 0:

| Lần lặp | Xét đỉnh u | Queue đầu vòng lặp | Các đỉnh v kề u và chưa viếng thăm | Các đỉnh đã viếng thăm | Queue cuối vòng lặp |
|---|---|---|---|---|---|
| Kh/tạo | 0 | 0 | - | 0 | 0 |
| 1 | 0 | ∅ | 1, 2 | 0, 1, 2 | 1, 2 |
| 2 | 1 | 2 | 3, 4 | 0, 1, 2, 3, 4 | 2, 3, 4 |
| 3 | 2 | 3, 4 | 5 | 0, 1, 2, 3, 4, 5 | 3, 4, 5 |
| 4 | 3 | 4, 5 | 6 | 0, 1, 2, 3, 4, 5, 6 | 4, 5, 6 |
| 5 | 4 | 5, 6 | ∅ | 0, 1, 2, 3, 4, 5, 6 | 5, 6 |
| 6 | 5 | 6 | 7 | 0, 1, 2, 3, 4, 5, 6, 7 | 6, 7 |
| 7 | 6 | 7 | ∅ | 0, 1, 2, 3, 4, 5, 6, 7 | 7 |
| 8 | 7 | ∅ | ∅ | 0, 1, 2, 3, 4, 5, 6, 7 | ∅ |
| Kết thúc |  |  |  |  |  |

Cách đọc bảng, theo mẫu giải tay trên lớp:

- Mỗi lần lặp lấy một đỉnh u ở đầu queue. Cột **Queue đầu vòng lặp** là queue ngay sau khi lấy u ra, ghi từ đầu (qFront) đến cuối (qRear).
- Các đỉnh v kề u và chưa viếng thăm được đánh dấu rồi thêm vào cuối queue, theo nhãn tăng dần. Ký hiệu ∅ nghĩa là không có đỉnh nào.
- Thuật toán kết thúc khi queue rỗng.

Thứ tự viếng thăm: **0, 1, 2, 3, 4, 5, 6, 7**.

Cài đặt bằng C# với danh sách kề, các đỉnh đánh số từ 0 đến n – 1:

```csharp
static List<int> BFS(List<int>[] adj, int s)
{
    int n = adj.Length;
    bool[] visited = new bool[n];
    int[] pre = new int[n];
    Array.Fill(pre, -1);          // -1: không có đỉnh trước

    List<int> order = new List<int>();
    Queue<int> queue = new Queue<int>();
    visited[s] = true;
    queue.Enqueue(s);

    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        order.Add(u);
        foreach (int v in adj[u])
        {
            if (!visited[v])
            {
                visited[v] = true;   // đánh dấu ngay khi đưa vào hàng đợi
                pre[v] = u;
                queue.Enqueue(v);
            }
        }
    }
    return order;
}
```

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Có thể chọn đồ thị mẫu hoặc tự nhập, đổi đỉnh nguồn, rồi tiến/lùi từng bước (nút bấm hoặc phím ← →) để theo dõi hàng đợi, `visited`, `pre` và dòng mã giả tương ứng. Bảng theo dõi dưới hình vẽ được điền dần theo đúng mẫu ở trên, nên có thể dùng để kiểm tra bài giải tay.

Câu hỏi gợi mở:

1. Với đồ thị mẫu thứ hai, những đỉnh nào không được viếng thăm khi bắt đầu từ 0? Muốn viếng thăm hết thì cần sửa thuật toán thế nào?
2. Với đồ thị có hướng, đổi đỉnh nguồn từ 0 sang 5 thì tập đỉnh được viếng thăm thay đổi ra sao?
