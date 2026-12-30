# DFS bằng stack

## Khái niệm

[DFS đệ quy](../11-dfs-recursive/) dựa vào ngăn xếp lời gọi của hệ thống để nhớ đường về. Ta có thể **khử đệ quy** bằng cách tự quản lý một **ngăn xếp (stack)** chứa các đỉnh chờ viếng thăm.

Lợi ích chính: ngăn xếp này nằm trên vùng nhớ heap, lớn hơn nhiều so với ngăn xếp lời gọi, nên không bị `StackOverflowException` khi đồ thị rất sâu.

## Giải thích chi tiết

### Thuật toán

```
DFS(G, s)
    visited[v] = false với mọi đỉnh v
    Push(S, s)
    while S khác rỗng
        u = Pop(S)
        if visited[u]: bỏ qua u, quay lại while
        visited[u] = true; viếng thăm u
        for each v kề với u, nhãn giảm dần
            if not visited[v]
                pre[v] = u; Push(S, v)
```

Nhìn qua, thuật toán này gần giống [BFS](../08-breadth-first-search/) với hàng đợi được thay bằng ngăn xếp. Nhưng có **hai điểm khác** quan trọng.

### Điểm khác thứ nhất: đánh dấu khi lấy ra

- BFS đánh dấu đỉnh **khi đưa vào** hàng đợi.
- DFS dùng stack phải đánh dấu đỉnh **khi lấy ra** khỏi ngăn xếp.

Vì chưa đánh dấu lúc đưa vào, một đỉnh có thể nằm trong ngăn xếp **nhiều lần**. Đó là điều ta muốn: khi một đỉnh sâu hơn cũng dẫn đến v, v được đưa lên lại đỉnh ngăn xếp để được viếng thăm ngay từ nhánh sâu hơn. Các bản cũ còn sót lại bị bỏ qua nhờ phép kiểm tra visited[u] sau khi Pop.

pre[v] có thể bị ghi đè nhiều lần trước khi v được viếng thăm. Kết quả vẫn đúng, vì bản của v được lấy ra trước luôn là bản được đưa vào **sau cùng**, cũng là lần ghi pre[v] gần nhất.

**Nếu đánh dấu khi đưa vào**, thuật toán vẫn viếng thăm đủ các đỉnh nhưng thứ tự viếng thăm có thể **không còn là DFS**. Xem ví dụ bên dưới.

### Điểm khác thứ hai: thứ tự đưa vào

Ngăn xếp lấy ra phần tử vào sau cùng. Muốn viếng thăm các đỉnh kề theo nhãn **tăng dần** như bản đệ quy, phải đưa chúng vào theo nhãn **giảm dần**.

Nếu đưa vào tăng dần, ta vẫn có một thứ tự DFS hợp lệ, nhưng là một thứ tự khác: các đỉnh kề có nhãn lớn được viếng thăm trước.

### Nên dùng đệ quy hay stack?

| | Đệ quy | Stack |
|---|---|---|
| Độ dài code | Ngắn, gần với ý tưởng | Dài hơn một chút |
| Đồ thị rất sâu | Có thể tràn ngăn xếp lời gọi | An toàn |
| Biết lúc **kết thúc** một đỉnh | Có sẵn, ngay sau vòng lặp | Không có sẵn trong cách làm trên |

Dòng cuối quan trọng với các chủ đề sau: thời điểm kết thúc dùng để phân loại cung và sắp xếp tô-pô. Nếu cần cả thời điểm kết thúc và tránh đệ quy, dùng cách thứ hai trong phần cài đặt.

## Độ phức tạp

| | Giá trị | Lý do |
|---|---|---|
| Thời gian (danh sách kề) | O(n + m) | Mỗi đỉnh chỉ được viếng thăm 1 lần, tổng số lần Push không vượt quá 1 + 2m |
| Bộ nhớ phụ, đánh dấu khi lấy ra | O(n + m) | Một đỉnh có thể nằm trong ngăn xếp nhiều lần |
| Bộ nhớ phụ, cách thứ hai trong phần cài đặt | O(n) | Ngăn xếp chỉ chứa đường đi từ s đến đỉnh hiện tại |

## Ví dụ

Đồ thị vô hướng giống các chủ đề trước: 0–1, 0–2, 1–3, 1–4, 2–4, 2–5, 3–6, 4–6, 5–7, 6–7. Bắt đầu từ 0, đưa vào giảm dần:

| Lần lặp | u | Stack (→ Top) sau khi lấy đỉnh u | Đánh dấu đã viếng thăm u | Các đỉnh v kề u và chưa viếng thăm | Stack (→ Top) sau khi thêm các đỉnh v |
|---|---|---|---|---|---|
| Kh/tạo | 0 | - | - | - | 0 |
| 1 | 0 | ∅ | 0 | 2, 1 | 2→1 |
| 2 | 1 | 2 | 1 | 4, 3 | 2→4→3 |
| 3 | 3 | 2→4 | 3 | 6 | 2→4→6 |
| 4 | 6 | 2→4 | 6 | 7, 4 | 2→4→7→4 |
| 5 | 4 | 2→4→7 | 4 | 2 | 2→4→7→2 |
| 6 | 2 | 2→4→7 | 2 | 5 | 2→4→7→5 |
| 7 | 5 | 2→4→7 | 5 | 7 | 2→4→7→7 |
| 8 | 7 | 2→4→7 | 7 | ∅ | 2→4→7 |
| 9 | 7 (\*) | 2→4 | - | - | 2→4 |
| 10 | 4 (\*) | 2 | - | - | 2 |
| 11 | 2 (\*) | ∅ | - | - | ∅ |
| Kết thúc |  |  |  |  |  |

Cách đọc bảng, theo mẫu giải tay trên lớp:

- Stack ghi từ đáy đến đỉnh, đỉnh stack (Top) ở **bên phải**.
- Mỗi lần lặp lấy đỉnh u ở đỉnh stack. Nếu u chưa được viếng thăm thì đánh dấu u, rồi thêm các đỉnh kề chưa viếng thăm theo nhãn **giảm dần**.
- Dấu (\*) nghĩa là u đã được viếng thăm từ trước nên bị bỏ qua. Ở đây là các bản cũ của 7, 4 và 2.

Thứ tự viếng thăm đọc theo cột "Đánh dấu đã viếng thăm u": **0, 1, 3, 6, 4, 2, 5, 7**.

### So sánh ba cách làm trên cùng đồ thị

| Cách làm | Thứ tự viếng thăm | Là thứ tự DFS? |
|---|---|---|
| Đưa vào giảm dần | 0, 1, 3, 6, 4, 2, 5, 7 | Có, giống bản đệ quy |
| Đưa vào tăng dần | 0, 2, 5, 7, 6, 4, 1, 3 | Có |
| Đánh dấu khi đưa vào (giảm dần) | 0, 1, 3, 6, 7, 5, 4, 2 | **Không** |

Vì sao cách cuối cùng không phải DFS? Sau khi viếng thăm 5, đỉnh 2 kề với 5 và chưa được viếng thăm, nên DFS phải đi tiếp đến 2. Nhưng 2 đã bị đánh dấu từ lúc xét đỉnh 0 nên không được đưa lên đỉnh ngăn xếp, và thuật toán lại nhảy sang 4.

### Cài đặt bằng C#

**Cách 1: đánh dấu khi lấy ra.** Giả sử các danh sách kề đã được sắp xếp tăng dần:

```csharp
static List<int> DFS(List<int>[] adj, int s)
{
    int n = adj.Length;
    bool[] visited = new bool[n];
    int[] pre = new int[n];
    Array.Fill(pre, -1);

    List<int> order = new List<int>();
    Stack<int> stack = new Stack<int>();
    stack.Push(s);
    while (stack.Count > 0)
    {
        int u = stack.Pop();
        if (visited[u]) continue;        // bản cũ của một đỉnh đã viếng thăm
        visited[u] = true;
        order.Add(u);
        // Duyệt ngược để đỉnh kề có nhãn nhỏ nhất nằm trên đỉnh ngăn xếp
        for (int i = adj[u].Count - 1; i >= 0; i--)
        {
            int v = adj[u][i];
            if (!visited[v])
            {
                pre[v] = u;
                stack.Push(v);
            }
        }
    }
    return order;
}
```

**Cách 2: mô phỏng đúng đệ quy.** Ngăn xếp chứa các đỉnh đang xử lý, `next[u]` cho biết sắp xét đến đỉnh kề thứ mấy của u:

```csharp
static (List<int> Order, List<int> Finished) DFSWithFinish(List<int>[] adj, int s)
{
    int n = adj.Length;
    bool[] visited = new bool[n];
    int[] next = new int[n];
    List<int> order = new List<int>();
    List<int> finished = new List<int>();    // các đỉnh theo thứ tự kết thúc

    Stack<int> stack = new Stack<int>();
    visited[s] = true;
    order.Add(s);
    stack.Push(s);
    while (stack.Count > 0)
    {
        int u = stack.Peek();                // chỉ xem, chưa lấy ra
        if (next[u] == adj[u].Count)
        {
            stack.Pop();                     // đã xét hết các đỉnh kề: quay lui
            finished.Add(u);
            continue;
        }
        int v = adj[u][next[u]++];
        if (!visited[v])
        {
            visited[v] = true;
            order.Add(v);
            stack.Push(v);
        }
    }
    return (order, finished);
}
```

Ở cách 2, đánh dấu khi đưa vào là **đúng**, vì mỗi đỉnh được viếng thăm ngay lúc đưa vào, không có đỉnh nào phải chờ.

### Câu hỏi tự kiểm tra

1. Trong ví dụ trên, vì sao có lúc đỉnh 7 xuất hiện hai lần trong ngăn xếp?
2. Nếu bỏ dòng `if (visited[u]) continue;` ở cách 1 thì kết quả sai như thế nào?
3. Đồ thị là một đường dài 1 triệu đỉnh. Nên dùng bản đệ quy hay bản stack?

<details>
<summary>Đáp án</summary>

1. Lần đầu 7 được đưa vào khi xét đỉnh 6, lần thứ hai khi xét đỉnh 5. Ở cả hai lần 7 đều chưa được viếng thăm.
2. Một số đỉnh bị viếng thăm nhiều lần. Trong ví dụ, các đỉnh 7, 4 và 2 xuất hiện lại ở cuối danh sách `order`.
3. Bản stack. Bản đệ quy cần 1 triệu lời gọi lồng nhau, rất dễ bị tràn ngăn xếp.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt và chọn một trong ba cách làm. Ở bước cuối, demo cho biết thứ tự viếng thăm có phải là thứ tự DFS hợp lệ hay không.

Trong khung ngăn xếp, các ô viền đứt nét là bản cũ của đỉnh đã viếng thăm, sẽ bị bỏ qua khi lấy ra. Có thể mở thêm [demo DFS đệ quy](../11-dfs-recursive/demo.html) để so sánh hai ngăn xếp.
