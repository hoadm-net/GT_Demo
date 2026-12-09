# Đồ thị Euler: định nghĩa & định lý

## Khái niệm

**Bài toán bảy cây cầu Königsberg.** Thành phố Königsberg có 4 vùng đất A, B, C, D nối với nhau bằng 7 cây cầu. Có cách nào đi dạo qua **mỗi cây cầu đúng một lần** không? Năm 1736, Leonhard Euler chứng minh là không thể. Đây thường được xem là bài toán khai sinh lý thuyết đồ thị.

![Đồ thị bảy cây cầu Königsberg](./konigsberg.svg)

Mỗi vùng đất là một đỉnh, mỗi cây cầu là một cạnh. Câu hỏi trở thành: có đường đi nào qua mỗi cạnh đúng một lần không?

- **Đường đi Euler** là đường đi qua **tất cả các cạnh** của đồ thị, mỗi cạnh **đúng một lần**.
- **Chu trình Euler** là đường đi Euler có đỉnh đầu trùng đỉnh cuối.
- **Đồ thị Euler** là đồ thị có chu trình Euler.
- **Đồ thị nửa Euler** là đồ thị có đường đi Euler nhưng không có chu trình Euler.

Đường đi Euler **được phép đi qua một đỉnh nhiều lần**, chỉ không được lặp lại cạnh. Trò chơi vẽ hình bằng một nét, không nhấc bút và không tô lại, chính là tìm đường đi Euler.

Trong bài này, đồ thị có thể có cạnh song song (đa đồ thị), và được giả sử có ít nhất một cạnh.

## Giải thích chi tiết

### Định lý cho đồ thị vô hướng

Gọi điều kiện **(LT)** là: mọi cạnh của đồ thị nằm trong cùng một thành phần liên thông. Đồ thị được phép có thêm đỉnh cô lập, vì đỉnh cô lập không ảnh hưởng đến việc đi qua các cạnh.

> **Định lý 1.** Đồ thị vô hướng có **chu trình Euler** khi và chỉ khi thỏa (LT) và **mọi đỉnh có bậc chẵn**.

> **Định lý 2.** Đồ thị vô hướng có **đường đi Euler nhưng không có chu trình Euler** khi và chỉ khi thỏa (LT) và có **đúng hai đỉnh bậc lẻ**. Khi đó mọi đường đi Euler đều bắt đầu ở một đỉnh bậc lẻ và kết thúc ở đỉnh bậc lẻ kia.

Chỉ cần đếm số đỉnh bậc lẻ là biết kết quả:

| Số đỉnh bậc lẻ, với đồ thị thỏa (LT) | Kết luận |
|---|---|
| 0 | Đồ thị Euler |
| 2 | Đồ thị nửa Euler |
| 4, 6, 8, … | Không có đường đi Euler |

Không có trường hợp số lẻ, vì [số đỉnh bậc lẻ luôn chẵn](../03-vertex-degree/).

![Ba đồ thị Euler, nửa Euler và không phải cả hai](./examples.svg)

Đỉnh bậc lẻ có màu đỏ, đỉnh bậc chẵn có màu xanh.

### Chứng minh định lý 1

**Điều kiện cần.** Đi theo chu trình Euler. Mỗi lần ghé một đỉnh, ta vào bằng một cạnh và ra bằng một cạnh khác. Với đỉnh xuất phát, lần ra đầu tiên ghép cặp với lần về cuối cùng. Vậy các cạnh tại mỗi đỉnh được chia hết thành từng cặp, nên bậc của nó chẵn. Mọi cạnh cùng nằm trên một chu trình nên thỏa (LT).

**Điều kiện đủ.** Giả sử mọi bậc đều chẵn và thỏa (LT).

1. Xuất phát từ một đỉnh u có cạnh, cứ đi tiếp theo cạnh chưa dùng cho đến khi không đi được nữa. Ta chỉ có thể **kẹt lại ở chính u**: với mọi đỉnh khác, vào được thì đã dùng một số lẻ cạnh, mà bậc chẵn, nên luôn còn cạnh để ra. Vậy ta được một chu trình C.
2. Nếu C đã chứa mọi cạnh thì xong. Nếu chưa, do thỏa (LT), có một đỉnh v trên C còn cạnh chưa dùng.
3. Bỏ các cạnh của C đi, mọi bậc vẫn chẵn. Làm lại bước 1 từ v với các cạnh còn lại, ta được một chu trình C' đi qua v. **Ghép C' vào C** tại v, ta được một chu trình dài hơn.
4. Số cạnh hữu hạn, nên lặp lại sẽ được chu trình Euler.

Chứng minh này cũng chính là một thuật toán, gọi là thuật toán Hierholzer, được học ở [chủ đề 25](../25-euler-circuit-algorithm/).

### Chứng minh định lý 2

- **Điều kiện cần.** Với đường đi Euler từ a đến b, a ≠ b: mọi đỉnh ở giữa có số lần vào bằng số lần ra nên bậc chẵn. Riêng a có thêm một lần ra và b có thêm một lần vào, nên có bậc lẻ.
- **Điều kiện đủ.** Gọi a, b là hai đỉnh bậc lẻ. Thêm một cạnh mới nối a và b, mọi bậc trở thành chẵn, nên có chu trình Euler theo định lý 1. Bỏ cạnh vừa thêm khỏi chu trình, ta được đường đi Euler từ a đến b.

### Đồ thị có hướng

Với đồ thị có hướng, phải đi đúng chiều của cung. Điều kiện (LT) được xét khi **bỏ hướng** các cung.

> **Định lý 3.** Đồ thị có hướng có **chu trình Euler** khi và chỉ khi thỏa (LT) và mọi đỉnh có **bán bậc ra bằng bán bậc vào**.

> **Định lý 4.** Đồ thị có hướng có **đường đi Euler từ a đến b**, với a ≠ b, khi và chỉ khi thỏa (LT) và:
> - a có bán bậc ra lớn hơn bán bậc vào đúng 1,
> - b có bán bậc vào lớn hơn bán bậc ra đúng 1,
> - mọi đỉnh khác có hai bán bậc bằng nhau.

Cách chứng minh giống như trên: mỗi lần ghé một đỉnh dùng một cung vào và một cung ra.

### Một số dạng đồ thị quen thuộc

| Đồ thị | Bậc của các đỉnh | Có chu trình Euler khi |
|---|---|---|
| Chu trình Cₙ | 2 | Luôn có |
| Đầy đủ Kₙ, n ≥ 3 | n – 1 | n lẻ |
| Hai phía đầy đủ Kₘ,ₙ | m và n | m và n đều chẵn |
| Bánh xe Wₙ | Trên vòng: 3, tâm: n | Không bao giờ |
| Cây có ít nhất 1 cạnh | Lá có bậc 1 | Không bao giờ |

### Cần ít nhất bao nhiêu nét vẽ?

Nếu đồ thị liên thông có **2k đỉnh bậc lẻ** với k ≥ 1, cần ít nhất **k** đường đi không lặp cạnh để phủ hết các cạnh, và k đường là đủ.

- **Không thể ít hơn k:** mỗi đỉnh bậc lẻ phải là đầu mút của ít nhất một đường, mà mỗi đường chỉ có 2 đầu mút.
- **k đường là đủ:** thêm k cạnh nối các đỉnh bậc lẻ theo từng cặp, ta được chu trình Euler. Bỏ k cạnh đó đi, chu trình tách thành tối đa k đường.

Königsberg có 4 đỉnh bậc lẻ, nên cần ít nhất 2 lượt đi dạo.

## Độ phức tạp

Kiểm tra một đồ thị có phải Euler hay nửa Euler không:

- Tính bậc của các đỉnh và đếm số đỉnh bậc lẻ: O(n + m) với danh sách kề.
- Kiểm tra (LT) bằng BFS hoặc DFS: O(n + m).

Tổng cộng **O(n + m)**. Đây là điều đặc biệt: bài toán trông giống nhau nhưng đi qua mỗi **đỉnh** đúng một lần, học ở [chủ đề 26](../26-hamilton-graph-fundamentals/), thì khó hơn rất nhiều.

## Ví dụ

### Ba đồ thị trong hình

| Đồ thị | Bậc của các đỉnh 0, 1, 2, … | Đỉnh bậc lẻ | Kết luận |
|---|---|---|---|
| G₁ | 2, 4, 4, 4, 4, 2 | Không có | Euler |
| G₂ | 2, 4, 4, 3, 3 | 3 và 4 | Nửa Euler, đi từ 3 đến 4 hoặc ngược lại |
| G₃ | 3, 3, 3, 3 | Cả 4 đỉnh | Không có đường đi Euler |

- Một đường đi Euler của G₂, qua đủ 8 cạnh: 3, 1, 0, 2, 1, 4, 2, 3, 4.
- G₁ là G₂ thêm đỉnh 5 nối với 3 và 4. Nối tiếp đường trên qua 5, ta được một chu trình Euler qua đủ 10 cạnh: 3, 1, 0, 2, 1, 4, 2, 3, 4, 5, 3.
- G₃ là K₄. Cần ít nhất 2 nét để vẽ.

### Đồ thị có hướng

Các cung: (0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 2).

| Đỉnh | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Bán bậc ra | 1 | 1 | 2 | 1 | 1 |
| Bán bậc vào | 1 | 1 | 2 | 1 | 1 |

Hai dòng giống nhau, nên có chu trình Euler, ví dụ 0, 1, 2, 3, 4, 2, 0.

Nếu bỏ cung (2, 0): đỉnh 0 có bán bậc ra 1, vào 0, còn đỉnh 2 có bán bậc ra 1, vào 2. Đồ thị có đường đi Euler từ 0 đến 2: 0, 1, 2, 3, 4, 2.

### Cài đặt bằng C#

Dùng danh sách kề như ở [chủ đề 06](../06-adjacency-list/). Nếu có cạnh song song, đỉnh kề xuất hiện nhiều lần trong danh sách, và `Count` vẫn là bậc của đỉnh.

```csharp
enum EulerType { None, Path, Circuit }       // không có, chỉ có đường đi, có chu trình
```

```csharp
static EulerType CheckUndirected(List<int>[] adj)
{
    if (!EdgesConnected(adj)) return EulerType.None;
    int odd = 0;
    foreach (List<int> list in adj)
        if (list.Count % 2 == 1) odd++;
    if (odd == 0) return EulerType.Circuit;
    return odd == 2 ? EulerType.Path : EulerType.None;
}

static EulerType CheckDirected(List<int>[] adj)
{
    int n = adj.Length;
    int[] diff = new int[n];                 // bán bậc ra trừ bán bậc vào
    List<int>[] both = new List<int>[n];     // đồ thị sau khi bỏ hướng
    for (int v = 0; v < n; v++) both[v] = new List<int>();
    for (int u = 0; u < n; u++)
    {
        foreach (int v in adj[u])
        {
            diff[u]++;
            diff[v]--;
            both[u].Add(v);
            both[v].Add(u);
        }
    }
    if (!EdgesConnected(both)) return EulerType.None;

    int start = 0, end = 0;
    foreach (int d in diff)
    {
        if (d == 1) start++;
        else if (d == -1) end++;
        else if (d != 0) return EulerType.None;
    }
    if (start == 0 && end == 0) return EulerType.Circuit;
    return start == 1 && end == 1 ? EulerType.Path : EulerType.None;
}

// Điều kiện (LT): mọi đỉnh có cạnh đều đến được từ một đỉnh có cạnh
static bool EdgesConnected(List<int>[] adj)
{
    int s = Array.FindIndex(adj, list => list.Count > 0);
    if (s == -1) return true;                // không có cạnh nào
    bool[] visited = new bool[adj.Length];
    Queue<int> queue = new Queue<int>();
    visited[s] = true;
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        foreach (int v in adj[queue.Dequeue()])
        {
            if (visited[v]) continue;
            visited[v] = true;
            queue.Enqueue(v);
        }
    }
    for (int v = 0; v < adj.Length; v++)
        if (adj[v].Count > 0 && !visited[v]) return false;
    return true;
}
```

### Câu hỏi tự kiểm tra

1. Đồ thị gồm hai tam giác rời nhau, mọi đỉnh đều có bậc 2. Đồ thị này có chu trình Euler không?
2. Có thể thêm **một** cây cầu ở Königsberg để có đường đi qua mỗi cầu đúng một lần không? Muốn có chu trình thì cần thêm ít nhất mấy cầu?
3. K₆ có chu trình Euler không? Cần bỏ ít nhất bao nhiêu cạnh để có?
4. Một đồ thị Euler có thể có cầu (cạnh mà bỏ đi thì số thành phần liên thông tăng) không?

<details>
<summary>Đáp án</summary>

1. Không. Các cạnh nằm ở hai thành phần liên thông khác nhau, không thỏa (LT).
2. Được. Thêm cầu giữa hai vùng bất kỳ thì số đỉnh bậc lẻ giảm từ 4 xuống 2, nên có đường đi Euler. Muốn có chu trình phải làm cả 4 đỉnh có bậc chẵn, cần ít nhất 2 cầu, ví dụ A – B và C – D.
3. Không, vì mọi đỉnh có bậc 5. Phải giảm bậc của cả 6 đỉnh, mỗi cạnh bỏ đi giảm được 2 đỉnh, nên cần bỏ ít nhất 3 cạnh đôi một không chung đỉnh. Đồ thị còn lại có mọi bậc bằng 4 và vẫn liên thông.
4. Không. Nếu đi qua cầu từ phần này sang phần kia thì không còn cạnh nào để quay về, nên không thể có chu trình Euler.

</details>
