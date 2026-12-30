# Thuật toán tìm chu trình, đường đi Euler

## Khái niệm

[Chủ đề 24](../24-euler-graph-fundamentals/) cho biết **khi nào** đồ thị có chu trình hoặc đường đi Euler. Chủ đề này trả lời câu hỏi còn lại: **tìm ra** nó như thế nào.

Chủ đề này dùng **thuật toán Hierholzer**: cứ đi theo cạnh chưa đi qua cho đến khi kẹt, rồi lùi lại và ghép thêm các chu trình còn thiếu. Thuật toán chạy trong O(n + m).

Thuật toán chỉ dùng được **sau khi đã kiểm tra** các điều kiện ở chủ đề 24.

## Giải thích chi tiết

### Chọn đỉnh bắt đầu

| | Có chu trình Euler | Chỉ có đường đi Euler |
|---|---|---|
| Vô hướng | Đỉnh bất kỳ có cạnh | Một trong hai đỉnh bậc lẻ |
| Có hướng | Đỉnh bất kỳ có cung | Đỉnh có bán bậc ra lớn hơn bán bậc vào |

### Đi tùy tiện thì sai ở đâu?

Nếu cứ đi theo cạnh chưa dùng cho đến khi kẹt, ta có thể bị kẹt **quá sớm**. Với đồ thị G₁ ở chủ đề 24, xuất phát từ 0 và luôn chọn đỉnh kề nhỏ nhất: 0, 1, 2, 0. Đỉnh 0 đã hết cạnh, trong khi mới đi qua 3 trong 10 cạnh.

Hierholzer chấp nhận bị kẹt rồi sửa lại sau.

### Thuật toán Hierholzer

Đây là chứng minh của định lý 1 ở chủ đề 24 được viết thành thuật toán. Ngăn xếp **Stack** lưu đường đang đi, ngăn xếp **eulerStack** lưu phần kết quả đã chắc chắn:

```
Hierholzer(G, s)
    Stack = ngăn xếp chỉ có s; eulerStack = rỗng
    while Stack không rỗng
        u = đỉnh trên cùng của Stack
        if u còn cạnh (u, v) chưa đi qua
            đánh dấu cạnh (u, v) đã đi qua
            đẩy v vào Stack
        else
            lấy u ra khỏi Stack, đẩy u vào eulerStack
    return các đỉnh lấy lần lượt từ đỉnh eulerStack
```

- **Còn cạnh thì đi tiếp**, giống như đi tùy tiện.
- **Bị kẹt thì lùi lại.** Đỉnh bị kẹt được chuyển sang eulerStack. Khi lùi về một đỉnh còn cạnh chưa đi qua, thuật toán lại đi tiếp từ đó. Phần đi thêm này là một chu trình quay về chính đỉnh đó, và được ghép vào đúng vị trí trong kết quả.

**Vì sao phải lấy ngược từ đỉnh eulerStack?** Đỉnh bị kẹt đầu tiên là đỉnh **cuối** của đường đi Euler, nên eulerStack được ghi từ cuối về đầu. Với đồ thị vô hướng, đọc theo chiều nào cũng được một đường đi Euler. Với đồ thị có hướng thì bắt buộc phải lấy ngược lại cho đúng chiều các cung.

## Độ phức tạp

- **Thời gian:** mỗi cạnh được đi qua một lần, mỗi phần tử vào và ra khỏi Stack một lần, tổng cộng có m + 1 phần tử. Nếu tìm được cạnh chưa đi qua tiếp theo mà không phải quét lại từ đầu danh sách kề, tổng thời gian là **O(n + m)**.
- **Bộ nhớ phụ:** O(n + m).

## Ví dụ

Đồ thị G₁ của chủ đề 24 có 10 cạnh: (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5). Mọi đỉnh có bậc chẵn. Bắt đầu từ 0, luôn xét đỉnh kề có nhãn nhỏ trước.

Kẻ bảng theo mẫu trên lớp. Mỗi dòng là một lần xét đỉnh u trên cùng của Stack. Cột v là đỉnh đi tiếp theo cạnh (u, v) chưa đi qua. Dấu - nghĩa là u hết cạnh, nên u được chuyển sang eulerStack:

| Stack | u | v | eulerStack |
|---|---|---|---|
| 0 | 0 | 1 | ∅ |
| 0, 1 | 1 | 2 | ∅ |
| 0, 1, 2 | 2 | 0 | ∅ |
| 0, 1, 2, 0 | 0 | - | 0 |
| 0, 1, 2 | 2 | 3 | 0 |
| 0, 1, 2, 3 | 3 | 1 | 0 |
| 0, 1, 2, 3, 1 | 1 | 4 | 0 |
| 0, 1, 2, 3, 1, 4 | 4 | 2 | 0 |
| 0, 1, 2, 3, 1, 4, 2 | 2 | - | 0, 2 |
| 0, 1, 2, 3, 1, 4 | 4 | 3 | 0, 2 |
| 0, 1, 2, 3, 1, 4, 3 | 3 | 5 | 0, 2 |
| 0, 1, 2, 3, 1, 4, 3, 5 | 5 | 4 | 0, 2 |
| 0, 1, 2, 3, 1, 4, 3, 5, 4 | 4 | - | 0, 2, 4 |
| 0, 1, 2, 3, 1, 4, 3, 5 | 5 | - | 0, 2, 4, 5 |
| 0, 1, 2, 3, 1, 4, 3 | 3 | - | 0, 2, 4, 5, 3 |
| 0, 1, 2, 3, 1, 4 | 4 | - | 0, 2, 4, 5, 3, 4 |
| 0, 1, 2, 3, 1 | 1 | - | 0, 2, 4, 5, 3, 4, 1 |
| 0, 1, 2, 3 | 3 | - | 0, 2, 4, 5, 3, 4, 1, 3 |
| 0, 1, 2 | 2 | - | 0, 2, 4, 5, 3, 4, 1, 3, 2 |
| 0, 1 | 1 | - | 0, 2, 4, 5, 3, 4, 1, 3, 2, 1 |
| 0 | 0 | - | 0, 2, 4, 5, 3, 4, 1, 3, 2, 1, 0 |
| ∅ |  |  | 0, 2, 4, 5, 3, 4, 1, 3, 2, 1, 0 |

Lấy lần lượt từng phần tử từ đỉnh eulerStack, tức là đọc dòng cuối từ phải sang trái, ta được chu trình Euler: **0, 1, 2, 3, 1, 4, 3, 5, 4, 2, 0**.

Thuật toán bị kẹt ba lần: ở đỉnh 0 sau 3 cạnh, rồi ở đỉnh 2 và đỉnh 4. Mỗi lần như vậy nó lùi lại đến đỉnh gần nhất còn cạnh chưa đi qua rồi đi tiếp.

### Cài đặt bằng C#

Mỗi cạnh có một số thứ tự `Id`. Với đồ thị vô hướng, cạnh nằm trong danh sách kề của cả hai đầu với **cùng một Id**, nhờ đó đánh dấu một lần là cả hai phía đều biết cạnh đã dùng. Cách này dùng được cả khi có cạnh song song.

```csharp
// Chỉ gọi khi đồ thị có chu trình hoặc đường đi Euler (kiểm tra bằng các hàm ở chủ đề 24)
static List<int> FindEuler(int n, List<(int U, int V)> edges, bool directed)
{
    List<(int V, int Id)>[] adj = new List<(int V, int Id)>[n];
    int[] diff = new int[n];                 // bán bậc ra trừ bán bậc vào
    for (int v = 0; v < n; v++) adj[v] = new List<(int V, int Id)>();
    for (int id = 0; id < edges.Count; id++)
    {
        var (u, v) = edges[id];
        adj[u].Add((v, id));
        if (!directed) adj[v].Add((u, id));
        diff[u]++;
        diff[v]--;
    }
    foreach (var list in adj) list.Sort();   // xét đỉnh kề theo nhãn tăng dần

    // Đỉnh bắt đầu: ưu tiên đỉnh bậc lẻ, hoặc đỉnh dư một cung ra
    int s = Array.FindIndex(adj, list => list.Count > 0);
    for (int v = n - 1; v >= 0; v--)
        if (directed ? diff[v] == 1 : adj[v].Count % 2 == 1) s = v;

    List<int> result = new List<int>();
    if (s == -1) return result;              // không có cạnh nào
    bool[] used = new bool[edges.Count];
    int[] next = new int[n];                 // vị trí cần xét tiếp trong adj[v]
    Stack<int> stack = new Stack<int>();
    stack.Push(s);
    while (stack.Count > 0)
    {
        int u = stack.Peek();
        while (next[u] < adj[u].Count && used[adj[u][next[u]].Id]) next[u]++;
        if (next[u] < adj[u].Count)
        {
            var (v, id) = adj[u][next[u]];
            used[id] = true;
            stack.Push(v);
        }
        else
        {
            result.Add(stack.Pop());
        }
    }
    result.Reverse();
    return result;
}
```

Mảng `next` giúp mỗi danh sách kề chỉ được duyệt một lần trong cả thuật toán. Nếu mỗi lần đều tìm cạnh chưa dùng từ đầu danh sách, một đỉnh có bậc lớn có thể làm thời gian tăng lên O(m²).

### Câu hỏi tự kiểm tra

1. Đồ thị có m cạnh. Dãy đỉnh kết quả có bao nhiêu phần tử? Stack chứa tối đa bao nhiêu phần tử?
2. Chạy Hierholzer trên G₂ của chủ đề 24 (G₁ bỏ đỉnh 5) từ đỉnh 0, là đỉnh bậc chẵn. Kết quả có đúng không?
3. Muốn đi qua mỗi cạnh của một đồ thị vô hướng liên thông **đúng hai lần**, mỗi chiều một lần, thì cần điều kiện gì?

<details>
<summary>Đáp án</summary>

1. Dãy có m + 1 phần tử, vì mỗi cạnh nối hai phần tử liên tiếp. Stack cũng chứa tối đa m + 1 phần tử, xảy ra khi chỉ bị kẹt sau khi đã đi hết mọi cạnh.
2. Không đúng. Kết quả là 0, 1, 2, 3, 1, 4, 3, 2, 0, vẫn có đủ 9 phần tử, nhưng đi qua cạnh (2, 3) hai lần và bỏ sót (2, 4). Vì vậy phải chọn đúng đỉnh bắt đầu, và không thể chỉ đếm số phần tử để kiểm tra kết quả.
3. Không cần thêm điều kiện nào. Thay mỗi cạnh bằng hai cung ngược chiều, mọi đỉnh có bán bậc ra bằng bán bậc vào, nên luôn có chu trình Euler.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Demo tự kiểm tra điều kiện, và chỉ cho chọn các đỉnh bắt đầu hợp lệ.

- Cạnh nét chấm xanh dương còn nằm trong Stack, cạnh xanh lá đã được ghi vào eulerStack. Chú ý các lúc bị kẹt rồi lùi lại.
- Bảng theo dõi dưới hình vẽ được điền dần theo đúng mẫu ở phần ví dụ.
- Ở bước cuối, số ghi trên mỗi cạnh là thứ tự đi qua.
- Mẫu K₄ không có đường đi Euler. Các đỉnh bậc lẻ được tô xanh dương.
