# Thuật toán tìm chu trình, đường đi Euler

## Khái niệm

[Chủ đề 24](../24-euler-graph-fundamentals/) cho biết **khi nào** đồ thị có chu trình hoặc đường đi Euler. Chủ đề này trả lời câu hỏi còn lại: **tìm ra** nó như thế nào.

Có hai thuật toán thường gặp:

- **Hierholzer:** đi đến khi kẹt, rồi lùi lại và ghép thêm các chu trình còn thiếu. Chạy trong O(n + m).
- **Fleury:** mỗi bước chọn cạnh cẩn thận để không bao giờ bị kẹt. Dễ làm bằng tay, nhưng chậm hơn.

Cả hai chỉ dùng được **sau khi đã kiểm tra** các điều kiện ở chủ đề 24.

## Giải thích chi tiết

### Chọn đỉnh bắt đầu

| | Có chu trình Euler | Chỉ có đường đi Euler |
|---|---|---|
| Vô hướng | Đỉnh bất kỳ có cạnh | Một trong hai đỉnh bậc lẻ |
| Có hướng | Đỉnh bất kỳ có cung | Đỉnh có bán bậc ra lớn hơn bán bậc vào |

### Đi tùy tiện thì sai ở đâu?

Nếu cứ đi theo cạnh chưa dùng cho đến khi kẹt, ta có thể bị kẹt **quá sớm**. Với đồ thị G₁ ở chủ đề 24, xuất phát từ 0 và luôn chọn đỉnh kề nhỏ nhất: 0, 1, 2, 0. Đỉnh 0 đã hết cạnh, trong khi mới đi qua 3 trong 10 cạnh.

Hierholzer chấp nhận bị kẹt rồi sửa lại sau. Fleury tìm cách không bị kẹt ngay từ đầu.

### Thuật toán Hierholzer

Đây là chứng minh của định lý 1 ở chủ đề 24 được viết thành thuật toán. Ngăn xếp S lưu đường đang đi, danh sách C lưu phần kết quả đã chắc chắn:

```
Hierholzer(G, s)
    S = ngăn xếp chỉ có s; C = danh sách rỗng
    while S không rỗng
        u = đỉnh trên cùng của S
        if u còn cạnh (u, v) chưa dùng
            đánh dấu cạnh (u, v) đã dùng
            đẩy v vào S
        else
            lấy u ra khỏi S, ghi u vào cuối C
    return C theo thứ tự ngược lại
```

- **Còn cạnh thì đi tiếp**, giống như đi tùy tiện.
- **Bị kẹt thì lùi lại.** Đỉnh bị kẹt được ghi vào C. Khi lùi về một đỉnh còn cạnh chưa dùng, thuật toán lại đi tiếp từ đó. Phần đi thêm này là một chu trình quay về chính đỉnh đó, và được ghép vào đúng vị trí trong kết quả.

**Vì sao phải đảo ngược C?** Đỉnh bị kẹt đầu tiên là đỉnh **cuối** của đường đi Euler, nên C được ghi từ cuối về đầu. Với đồ thị vô hướng, đọc C theo chiều nào cũng được một đường đi Euler. Với đồ thị có hướng thì bắt buộc phải đảo lại cho đúng chiều các cung.

### Thuật toán Fleury

Chỉ dùng cho đồ thị **vô hướng**. Quy tắc là: **không đi qua cầu nếu còn lựa chọn khác**. Cầu ở đây là cầu của phần đồ thị **còn lại**, sau khi đã xóa các cạnh đi qua.

```
Fleury(G, s)
    u = s; C = danh sách chỉ có s
    while u còn cạnh
        if u chỉ còn một cạnh: chọn cạnh đó
        else: chọn một cạnh (u, v) không phải là cầu
        xóa cạnh (u, v) khỏi G
        ghi v vào cuối C; u = v
    return C
```

**Vì sao phải tránh cầu?** Đi qua cầu rồi thì không còn đường quay lại. Nếu phía sau vẫn còn cạnh chưa đi, các cạnh đó sẽ bị bỏ sót. Khi u chỉ còn đúng một cạnh thì phía sau không còn gì, nên đi qua cầu cũng an toàn.

Có thể chứng minh rằng khi u còn từ hai cạnh trở lên, nhiều nhất một trong số đó là cầu. Vì vậy luôn chọn được cạnh để đi.

### So sánh

| | Hierholzer | Fleury |
|---|---|---|
| Khi bị kẹt | Lùi lại rồi ghép thêm | Không bao giờ bị kẹt sớm |
| Kết quả được ghi | Từ cuối về đầu | Từ đầu đến cuối |
| Đồ thị có hướng | Dùng được | Không dùng trực tiếp được |
| Thời gian | O(n + m) | O(m · (n + m)) |
| Phù hợp với | Cài đặt trên máy | Giải tay đồ thị nhỏ |

## Độ phức tạp

- **Hierholzer:** mỗi cạnh được dùng một lần, mỗi phần tử vào và ra khỏi S một lần, tổng cộng có m + 1 phần tử. Nếu tìm được cạnh chưa dùng tiếp theo mà không phải quét lại từ đầu danh sách kề, tổng thời gian là **O(n + m)**.
- **Fleury:** mỗi bước có thể phải kiểm tra cầu bằng BFS hoặc DFS, tốn O(n + m). Vì nhiều nhất một cạnh tại u là cầu, mỗi bước chỉ cần kiểm tra tối đa hai cạnh. Tổng cộng **O(m · (n + m))**.
- **Bộ nhớ phụ:** O(n + m).

## Ví dụ

Đồ thị G₁ của chủ đề 24 có 10 cạnh: (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5). Mọi đỉnh có bậc chẵn. Bắt đầu từ 0, luôn xét đỉnh kề có nhãn nhỏ trước.

### Hierholzer

| Việc làm | Ngăn xếp S | C |
|---|---|---|
| Bắt đầu | 0 | |
| Đi đến khi kẹt ở 0 | 0, 1, 2, 0 | |
| Lùi: ghi 0 vào C, về đến 2 còn cạnh | 0, 1, 2 | 0 |
| Đi tiếp từ 2 đến khi kẹt ở 2 | 0, 1, 2, 3, 1, 4, 2 | 0 |
| Lùi: ghi 2 vào C, về đến 4 còn cạnh | 0, 1, 2, 3, 1, 4 | 0, 2 |
| Đi tiếp từ 4 đến khi kẹt ở 4 | 0, 1, 2, 3, 1, 4, 3, 5, 4 | 0, 2 |
| Hết cạnh, lấy hết S ra | | 0, 2, 4, 5, 3, 4, 1, 3, 2, 1, 0 |

Đảo ngược C, ta được chu trình Euler: **0, 1, 2, 3, 1, 4, 3, 5, 4, 2, 0**.

### Fleury

| Đang ở | Các cạnh còn lại tại đó | Chọn |
|---|---|---|
| 0 | (0, 1), (0, 2) | (0, 1) |
| 1 | (1, 2), (1, 3), (1, 4) | (1, 2) |
| 2 | (2, 0), (2, 3), (2, 4) | (2, 0) là cầu nên tránh, chọn (2, 3) |
| 3 | (3, 1), (3, 4), (3, 5) | (3, 1) |
| 1 | (1, 4) | (1, 4) |
| 4 | (4, 2), (4, 3), (4, 5) | (4, 2) là cầu nên tránh, chọn (4, 3) |
| 3 | (3, 5) | (3, 5) |
| 5 | (5, 4) | (5, 4) |
| 4 | (4, 2) | (4, 2) |
| 2 | (2, 0) | (2, 0) |

Kết quả là 0, 1, 2, 3, 1, 4, 3, 5, 4, 2, 0. Ở ví dụ này hai thuật toán cho cùng một chu trình, nhưng nói chung chúng có thể khác nhau.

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

1. Đồ thị có m cạnh. Dãy đỉnh kết quả có bao nhiêu phần tử? Ngăn xếp S chứa tối đa bao nhiêu phần tử?
2. Chạy Hierholzer trên G₂ của chủ đề 24 (G₁ bỏ đỉnh 5) từ đỉnh 0, là đỉnh bậc chẵn. Kết quả có đúng không?
3. Trong Fleury, cạnh (2, 0) bị tránh ở bước thứ ba. Vì sao cuối cùng vẫn đi qua được?
4. Muốn đi qua mỗi cạnh của một đồ thị vô hướng liên thông **đúng hai lần**, mỗi chiều một lần, thì cần điều kiện gì?

<details>
<summary>Đáp án</summary>

1. Dãy có m + 1 phần tử, vì mỗi cạnh nối hai phần tử liên tiếp. S cũng chứa tối đa m + 1 phần tử, xảy ra khi chỉ bị kẹt sau khi đã đi hết mọi cạnh.
2. Không đúng. Kết quả là 0, 1, 2, 3, 1, 4, 3, 2, 0, vẫn có đủ 9 phần tử, nhưng đi qua cạnh (2, 3) hai lần và bỏ sót (2, 4). Vì vậy phải chọn đúng đỉnh bắt đầu, và không thể chỉ đếm số phần tử để kiểm tra kết quả.
3. Lúc quay lại 2 lần cuối, đỉnh 2 chỉ còn cạnh (2, 0). Mọi cạnh khác đã đi hết, nên qua cầu không bỏ sót gì.
4. Không cần thêm điều kiện nào. Thay mỗi cạnh bằng hai cung ngược chiều, mọi đỉnh có bán bậc ra bằng bán bậc vào, nên luôn có chu trình Euler.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Demo tự kiểm tra điều kiện, và chỉ cho chọn các đỉnh bắt đầu hợp lệ.

- **Hierholzer:** cạnh nét chấm xanh dương còn nằm trong ngăn xếp, cạnh xanh lá đã được ghi vào C. Chú ý các lúc bị kẹt rồi lùi lại.
- **Fleury:** cạnh nét đứt màu đỏ là cầu đang được tránh. Với đồ thị có hướng, demo chỉ dùng Hierholzer.
- Ở bước cuối, số ghi trên mỗi cạnh là thứ tự đi qua.
- Mẫu K₄ không có đường đi Euler. Các đỉnh bậc lẻ được tô xanh dương.
