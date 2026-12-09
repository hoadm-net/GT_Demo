# Thuật toán Ford–Fulkerson

## Khái niệm

[Chủ đề 28](../28-flow-network-fundamentals/) cho thấy nếu chỉ thêm dần luồng theo các đường từ s đến t thì có thể bị kẹt trước khi đạt cực đại. Thuật toán Ford–Fulkerson sửa điều đó bằng một ý tưởng: cho phép **rút bớt** luồng đã gửi trên một cung để chuyển sang hướng khác.

**Đường tăng luồng** (augmenting path) đối với luồng f là đường đi từ s đến t, trong đó mỗi bước từ u sang v thuộc một trong hai loại:

- **Cung xuôi:** đi theo cung (u, v) còn chưa bão hòa. Thêm được tối đa c(u, v) – f(u, v).
- **Cung ngược:** đi ngược cung (v, u) đang có luồng. Rút bớt được tối đa f(v, u).

**Thuật toán:** bắt đầu từ luồng bằng 0. Khi còn đường tăng luồng thì tăng luồng theo đường đó. Khi không còn, luồng đã cực đại.

## Giải thích chi tiết

### Mạng thặng dư

**Mạng thặng dư** (residual network) của luồng f ghi lại lượng còn có thể đi từ u sang v:

```
r(u, v) = c(u, v) – f(u, v) + f(v, u)
```

Nếu không có cung thì c và f của cung đó coi như bằng 0. Mạng thặng dư gồm các cung có r(u, v) > 0. Đường tăng luồng chính là một **đường đi từ s đến t trong mạng thặng dư**, nên có thể tìm bằng BFS hoặc DFS.

![Luồng, mạng thặng dư và luồng sau khi tăng](./residual.svg)

Đây là mạng bị kẹt ở chủ đề 28, mọi cung có khả năng thông qua bằng 1:

- **Hình trái:** luồng đi theo s → a → b → t.
- **Hình giữa:** trong mạng thặng dư, các cung đã bão hòa đổi chiều. Nhờ có cung b → a, ta tìm được đường tăng luồng s → b → a → t (màu xanh lá).
- **Hình phải:** đi ngược cung (a, b) nghĩa là rút 1 đơn vị khỏi nó. Đơn vị từng đi qua a → b nay đi thẳng a → t, còn đơn vị mới đi s → b → t.

### Tìm đường tăng luồng bằng cách gán nhãn

Khi giải tay, ta gán cho mỗi đỉnh v đến được từ s một nhãn gồm hai phần:

- **Đến từ đâu:** `+u` nếu đến bằng cung xuôi (u, v), `–u` nếu đến bằng cung ngược (v, u).
- **ε(v):** lượng lớn nhất đưa thêm được từ s đến v theo đường vừa tìm.

| Cách đến v từ u | Điều kiện | Nhãn của v |
|---|---|---|
| Cung xuôi (u, v) | f(u, v) < c(u, v) | (+u, min(ε(u), c(u, v) – f(u, v))) |
| Cung ngược (v, u) | f(v, u) > 0 | (–u, min(ε(u), f(v, u))) |

Mỗi vòng lặp gồm các bước:

1. Xóa mọi nhãn cũ, gán nhãn (–, ∞) cho s.
2. Từ các đỉnh đã có nhãn, gán nhãn cho các đỉnh kề chưa có nhãn, đến khi t có nhãn hoặc không gán thêm được.
3. Nếu t **không có nhãn** thì dừng, f là luồng cực đại.
4. Nếu t **có nhãn**, đặt δ = ε(t). Lần ngược theo nhãn từ t về s: gặp dấu `+` thì tăng luồng trên cung thêm δ, gặp dấu `–` thì giảm luồng trên cung đi δ.

### Vì sao thuật toán đúng?

**Sau mỗi lần tăng, f vẫn là luồng, và giá trị tăng thêm δ.**

- *Giới hạn khả năng thông qua:* δ không vượt quá lượng thêm được của mỗi cung xuôi và lượng rút được của mỗi cung ngược.
- *Cân bằng luồng:* mỗi đỉnh trung gian trên đường có một bước đến và một bước đi. Bước đến làm hiệu "vào trừ ra" của đỉnh tăng δ, dù là cung xuôi hay cung ngược. Bước đi làm hiệu đó giảm δ. Hai thay đổi bù nhau.
- *Giá trị:* ở s chỉ có bước đi, nên |f| tăng thêm δ.

**Khi dừng, f là luồng cực đại.** Gọi S là tập các đỉnh có nhãn, T là các đỉnh còn lại. Vì s ∈ S và t ∈ T nên (S, T) là một lát cắt. Không gán thêm được nhãn nghĩa là mọi cung từ S sang T đều bão hòa, và mọi cung từ T về S có luồng bằng 0. Theo [chủ đề 29](../29-minimum-cut/), |f| = c(S, T), nên f là luồng cực đại và **(S, T) là lát cắt nhỏ nhất**. Thuật toán cho cả hai kết quả cùng lúc.

**Thuật toán dừng** nếu các khả năng thông qua là số nguyên: khi đó δ luôn là số nguyên dương, nên mỗi vòng |f| tăng ít nhất 1, mà |f| bị chặn trên.

> **Hệ quả.** Nếu mọi khả năng thông qua là số nguyên thì có một luồng cực đại gồm toàn số nguyên. Nhờ vậy mới dùng được luồng để ghép cặp: mỗi cung có luồng 0 hoặc 1, không có chuyện giao nửa đề tài cho một sinh viên.

### Nên chọn đường nào?

Ford–Fulkerson không quy định cách tìm đường, và chọn đường không tốt có thể rất chậm. Lấy mạng trong hình trên, đổi khả năng thông qua của (a, b) thành 1 và bốn cung còn lại thành 1000. Nếu luân phiên chọn s → a → b → t và s → b → a → t thì mỗi lần chỉ tăng được 1, phải lặp **2000** lần. Trong khi đó chỉ cần hai đường s → a → t và s → b → t là xong.

**Thuật toán Edmonds–Karp** là Ford–Fulkerson dùng **BFS**, tức là luôn chọn đường tăng luồng có ít cung nhất. Khi đó số vòng lặp là O(n · m), không phụ thuộc vào độ lớn của khả năng thông qua.

## Độ phức tạp

Giả sử mạng liên thông nên m ≥ n – 1, và ký hiệu |f*| là giá trị luồng cực đại.

| Cách tìm đường | Số vòng tối đa | Mỗi vòng | Tổng |
|---|---|---|---|
| Bất kỳ, khả năng thông qua nguyên | \|f*\| + 1 | O(m) | O(m · \|f*\|) |
| BFS (Edmonds–Karp) | O(n · m) | O(m) | O(n · m²) |

- Bảng trên dùng danh sách kề. Với ma trận, mỗi vòng tốn O(n²).
- Nếu khả năng thông qua là số vô tỉ và chọn đường không tốt, thuật toán có thể không bao giờ dừng. Dùng BFS thì luôn dừng.

## Ví dụ

Mạng của chủ đề 28: (s, a): 10, (s, b): 8, (a, b): 3, (a, c): 6, (b, d): 7, (d, c): 4, (c, t): 9, (d, t): 5.

![Mạng của chủ đề 28](../28-flow-network-fundamentals/network.svg)

Tìm đường bằng BFS, xét các đỉnh kề theo thứ tự nhãn tăng dần, dừng ngay khi t có nhãn. Ô trống là đỉnh chưa có nhãn:

| Vòng | a | b | c | d | t | Đường tăng luồng | δ | \|f\| |
|---|---|---|---|---|---|---|---|---|
| 1 | (+s, 10) | (+s, 8) | (+a, 6) | (+b, 7) | (+c, 6) | s → a → c → t | 6 | 6 |
| 2 | (+s, 4) | (+s, 8) | (+d, 4) | (+b, 7) | (+d, 5) | s → b → d → t | 5 | 11 |
| 3 | (+s, 4) | (+s, 3) | (+d, 2) | (+b, 2) | (+c, 2) | s → b → d → c → t | 2 | 13 |
| 4 | (+s, 4) | (+s, 1) | | | | không có | | 13 |

Luồng sau mỗi vòng:

| Cung | (s, a) | (s, b) | (a, b) | (a, c) | (b, d) | (d, c) | (c, t) | (d, t) |
|---|---|---|---|---|---|---|---|---|
| Khả năng thông qua | 10 | 8 | 3 | 6 | 7 | 4 | 9 | 5 |
| Sau vòng 1 | 6 | 0 | 0 | 6 | 0 | 0 | 6 | 0 |
| Sau vòng 2 | 6 | 5 | 0 | 6 | 5 | 0 | 6 | 5 |
| Sau vòng 3 | 6 | 7 | 0 | 6 | 7 | 2 | 8 | 5 |

- **Vòng 2:** (a, c) đã bão hòa nên không gán được nhãn cho c từ a. Đỉnh c nhận nhãn từ d.
- **Vòng 3:** (d, t) đã bão hòa nên phải vòng qua c.
- **Vòng 4:** (a, c) và (b, d) đều bão hòa. Chỉ s, a, b có nhãn, nên luồng cực đại là **13** và lát cắt nhỏ nhất là **S = {s, a, b}**, đúng như chủ đề 29.

### Ví dụ có cung ngược

Mạng có 4 đỉnh trong hình ở trên, tìm đường bằng DFS:

| Vòng | Nhãn theo thứ tự gán | Đường tăng luồng | Thay đổi |
|---|---|---|---|
| 1 | a (+s, 1), b (+a, 1), t (+b, 1) | s → a → b → t | f(s, a), f(a, b), f(b, t) từ 0 lên 1 |
| 2 | b (+s, 1), a (**–b**, 1), t (+a, 1) | s → b ⇠ a → t | f(s, b), f(a, t) từ 0 lên 1, **f(a, b) từ 1 về 0** |
| 3 | không gán được nhãn nào | không có | |

Ký hiệu b ⇠ a nghĩa là đi từ b sang a bằng cách đi ngược cung (a, b). Luồng cực đại là 2, và S = {s}.

### Cài đặt bằng C#

Lưu c và f bằng ma trận như ở chủ đề 28, tìm đường bằng BFS. Mảng `parent` thay cho phần "đến từ đâu" của nhãn.

```csharp
// Lượng còn có thể đưa từ u sang v: thêm vào (u, v) và rút khỏi (v, u)
static int Residual(int[,] c, int[,] f, int u, int v) => c[u, v] - f[u, v] + f[v, u];

// BFS trong mạng thặng dư. parent[v] = -1 nếu v không có nhãn.
static int[] FindPath(int[,] c, int[,] f, int s)
{
    int n = c.GetLength(0);
    int[] parent = new int[n];
    Array.Fill(parent, -1);
    parent[s] = s;
    Queue<int> queue = new Queue<int>();
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        for (int v = 0; v < n; v++)
        {
            if (parent[v] != -1 || Residual(c, f, u, v) == 0) continue;
            parent[v] = u;
            queue.Enqueue(v);
        }
    }
    return parent;
}

// Trả về luồng cực đại
static int[,] FordFulkerson(int[,] c, int s, int t)
{
    int n = c.GetLength(0);
    int[,] f = new int[n, n];
    while (true)
    {
        int[] parent = FindPath(c, f, s);
        if (parent[t] == -1) return f;

        int delta = int.MaxValue;
        for (int v = t; v != s; v = parent[v])
            delta = Math.Min(delta, Residual(c, f, parent[v], v));

        for (int v = t; v != s; v = parent[v])
        {
            int u = parent[v];
            int back = Math.Min(f[v, u], delta);   // rút bớt trên cung ngược trước
            f[v, u] -= back;
            f[u, v] += delta - back;               // phần còn lại thêm vào cung xuôi
        }
    }
}
```

Dùng `FlowValue` ở chủ đề 28 để tính giá trị của luồng, và `MinCut` ở chủ đề 29 để lấy lát cắt nhỏ nhất.

### Câu hỏi tự kiểm tra

1. Sau vòng 1 của ví dụ đầu tiên, tính r(s, a), r(a, s), r(a, c) và r(c, a).
2. Lấy luồng giá trị 11 ở chủ đề 28: f(s, a) = 8, f(s, b) = 3, f(a, b) = 2, f(a, c) = 6, f(b, d) = 5, f(d, c) = 1, f(c, t) = 7, f(d, t) = 4. Tăng luồng theo s → b → d → c → t được bao nhiêu? Luồng mới đã cực đại chưa?
3. Câu 2 cho một luồng khác với luồng tìm được trong ví dụ. Có mâu thuẫn không?
4. Mọi khả năng thông qua đều là số chẵn. Giá trị luồng cực đại có chắc là số chẵn không?

<details>
<summary>Đáp án</summary>

1. r(s, a) = 10 – 6 = 4, r(a, s) = 6, r(a, c) = 6 – 6 = 0, r(c, a) = 6.
2. δ = min(8 – 3, 7 – 5, 4 – 1, 9 – 7) = min(5, 2, 3, 2) = 2. Luồng mới có giá trị 13, đã cực đại vì bằng khả năng thông qua của lát cắt {s, a, b}.
3. Không. Một mạng có thể có nhiều luồng cực đại, nhưng giá trị của chúng bằng nhau.
4. Chắc chắn. Giá trị này bằng khả năng thông qua của lát cắt nhỏ nhất, là tổng của các số chẵn.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Mỗi bước gán một nhãn, hoặc tăng luồng theo đường vừa tìm được. Số trên mỗi cung là **luồng/khả năng thông qua**.

- Nút **Đến lần tăng luồng kế tiếp** bỏ qua phần gán nhãn.
- Đánh dấu **Hiện mạng thặng dư** để xem đường tăng luồng là một đường đi bình thường trong mạng thặng dư.
- **Mạng của chủ đề 28:** đúng như ví dụ trên. Đổi sang DFS để thấy các đường tăng luồng khác, nhưng giá trị cuối cùng vẫn là 13.
- **Cần cung ngược (DFS):** ví dụ thứ hai ở trên. Đổi sang BFS thì không cần dùng cung ngược.
- **Cần cung ngược (BFS):** dùng BFS vẫn có lúc phải rút bớt luồng.
- **Ghép sinh viên với đề tài:** các sinh viên 1, 2, 3 và đề tài A, B, C. Khi dừng, cung có luồng 1 ở giữa là một cặp được ghép. Hai vòng đầu ghép 1 với A và 3 với B. Ở vòng cuối, để sinh viên 2 nhận được A, sinh viên 1 chuyển sang B và sinh viên 3 chuyển sang C.
- Mạng tự nhập có tối đa 12 đỉnh.
