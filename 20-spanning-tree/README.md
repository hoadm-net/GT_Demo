# Cây khung & thuật toán tìm cây khung

## Khái niệm

**Cây** là đồ thị vô hướng **liên thông** và **không có chu trình**. Đồ thị vô hướng không có chu trình, nhưng không nhất thiết liên thông, gọi là **rừng**: mỗi thành phần liên thông của nó là một cây.

**Cây khung** (spanning tree, còn gọi là cây bao trùm) của đồ thị vô hướng G là một cây gồm **tất cả các đỉnh** của G và **một số cạnh** của G.

Nói cách khác, cây khung giữ lại ít cạnh nhất mà vẫn đi được giữa mọi cặp đỉnh. Ví dụ: có sẵn sơ đồ các tuyến có thể kéo cáp giữa các phòng, cần chọn ít tuyến nhất để mọi phòng đều nối mạng với nhau.

## Giải thích chi tiết

### Các cách nhận biết cây

Với đồ thị vô hướng T có n đỉnh, các điều sau **tương đương** nhau:

1. T là cây, tức là liên thông và không có chu trình.
2. T liên thông và có đúng **n – 1 cạnh**.
3. T không có chu trình và có đúng **n – 1 cạnh**.
4. Giữa hai đỉnh bất kỳ của T có **đúng một** đường đi đơn.
5. T liên thông, nhưng bỏ đi cạnh nào cũng mất liên thông.
6. T không có chu trình, nhưng thêm cạnh nào giữa hai đỉnh có sẵn cũng tạo ra **đúng một** chu trình.

Trong ba tính chất "liên thông", "không có chu trình", "có n – 1 cạnh", chỉ cần **hai** là đủ để kết luận T là cây. Riêng điều kiện có n – 1 cạnh thì chưa đủ.

### Khi nào có cây khung?

**Định lý.** Đồ thị vô hướng G có cây khung khi và chỉ khi G **liên thông**.

**Chứng minh.**

- Nếu G có cây khung, hai đỉnh bất kỳ đã nối được với nhau bằng các cạnh của cây, nên G liên thông.
- Nếu G liên thông mà còn chu trình, bỏ một cạnh trên chu trình đó. Đồ thị vẫn liên thông, vì hai đầu của cạnh vừa bỏ còn nối với nhau qua phần còn lại của chu trình. Lặp lại đến khi hết chu trình, ta được một cây khung.

Nếu G không liên thông, mỗi thành phần liên thông có một cây khung riêng. Gộp chúng lại ta được **rừng khung**, có n – c cạnh với c là số thành phần liên thông.

### Một đồ thị có bao nhiêu cây khung?

| Đồ thị | Số cây khung |
|---|---|
| Cây | 1 |
| Chu trình Cₙ | n (bỏ một trong n cạnh) |
| Đồ thị đầy đủ Kₙ | nⁿ⁻² (định lý Cayley), ví dụ K₅ có 125 |

Số cây khung có thể rất lớn. Khi các cạnh có trọng số, không thể liệt kê hết để chọn cây tốt nhất. Đó là bài toán cây khung nhỏ nhất ở [chủ đề 21](../21-minimum-spanning-tree/).

### Cách 1: dùng BFS hoặc DFS

Duyệt đồ thị từ một đỉnh s. Mỗi khi từ u đến được một đỉnh v **chưa được đánh dấu**, thêm cạnh (u, v) vào T.

```
SpanningTreeBFS(G, s)
    T = ∅; đánh dấu s; cho s vào hàng đợi Q
    while Q không rỗng
        u = lấy ra khỏi Q
        for each đỉnh v kề với u
            if v chưa được đánh dấu
                đánh dấu v; thêm cạnh (u, v) vào T
                cho v vào Q
    return T   // là cây khung nếu |T| = n – 1
```

```
SpanningTreeDFS(u)   // ban đầu T = ∅, gọi với u = s
    đánh dấu u
    for each đỉnh v kề với u
        if v chưa được đánh dấu
            thêm cạnh (u, v) vào T
            SpanningTreeDFS(v)
// T là cây khung nếu |T| = n – 1
```

**Vì sao đúng?** Mỗi cạnh được thêm nối một đỉnh mới với phần đã đánh dấu, nên phần đã đánh dấu luôn liên thông. Mỗi đỉnh khác s ứng với đúng một cạnh, nên k đỉnh được đánh dấu có k – 1 cạnh. Nếu G liên thông thì k = n, và T là cây khung theo cách nhận biết số 2.

T chính là [cây BFS](../09-bfs-tree-and-shortest-path/) hoặc [cây DFS](../13-dfs-tree-and-properties/) đã học:

| | Cây khung BFS | Cây khung DFS |
|---|---|---|
| Hình dạng thường gặp | Thấp và rộng | Cao và hẹp |
| Tính chất riêng | Đường từ s đến mọi đỉnh có ít cạnh nhất | Mỗi cạnh ngoài cây nối một đỉnh với tổ tiên của nó |

### Cách 2: thêm dần từng cạnh

Không cần duyệt đồ thị. Xét lần lượt từng cạnh, thêm vào T nếu **không tạo ra chu trình**.

```
SpanningTreeByEdges(G)
    T = ∅; mỗi đỉnh là một thành phần riêng
    for each cạnh (u, v)
        if u và v thuộc hai thành phần khác nhau
            thêm cạnh (u, v) vào T
            gộp hai thành phần thành một
            if |T| = n – 1: dừng
    return T   // là cây khung nếu |T| = n – 1
```

Cạnh (u, v) tạo ra chu trình khi và chỉ khi trong T đã có đường đi giữa u và v, tức là chúng thuộc **cùng một thành phần**. Cách đơn giản nhất để theo dõi là gán cho mỗi đỉnh một nhãn thành phần. Khi gộp, đổi nhãn của cả một thành phần sang nhãn của thành phần kia.

Cách này làm việc được với **mọi thứ tự cạnh**, và mỗi thứ tự có thể cho một cây khác nhau. Thuật toán Kruskal ở [chủ đề 22](../22-kruskal/) chính là cách này với các cạnh được xếp theo trọng số tăng dần.

### Đổi cạnh để được cây khung khác

Cho cây khung T và một cạnh e của G không thuộc T:

1. Thêm e vào T, ta được đúng một chu trình.
2. Bỏ một cạnh f bất kỳ trên chu trình đó, ta lại được một cây khung.

Phép **đổi cạnh** này là công cụ chính để chứng minh các thuật toán tìm cây khung nhỏ nhất.

## Độ phức tạp

| Cách tìm | Thời gian | Bộ nhớ phụ |
|---|---|---|
| BFS, DFS (danh sách kề) | O(n + m) | O(n) |
| BFS, DFS (ma trận kề) | O(n²) | O(n) |
| Thêm dần từng cạnh, dùng nhãn thành phần | O(n² + m) | O(n) |

Với cách thêm dần cạnh, mỗi lần kiểm tra tốn O(1), còn mỗi lần gộp phải duyệt n đỉnh để đổi nhãn. Có tối đa n – 1 lần gộp, nên tổng cộng là O(n² + m). Chủ đề 22 dùng một cấu trúc dữ liệu giúp gộp nhanh hơn.

## Ví dụ

Đồ thị vô hướng 6 đỉnh, 8 cạnh: (0, 1), (0, 4), (1, 2), (1, 4), (2, 3), (2, 5), (3, 5), (4, 5). Cây khung cần n – 1 = 5 cạnh, tức là phải bỏ đi 3 cạnh.

| Cách tìm | Các cạnh của T, theo thứ tự được thêm |
|---|---|
| BFS từ 0 | (0, 1), (0, 4), (1, 2), (4, 5), (2, 3) |
| DFS từ 0 | (0, 1), (1, 2), (2, 3), (3, 5), (4, 5) |
| Thêm dần cạnh theo danh sách | (0, 1), (0, 4), (1, 2), (2, 3), (2, 5) |

Ba cách cho ba cây khung khác nhau, và cả ba đều đúng.

**Chi tiết cách thêm dần cạnh.** Nhãn của thành phần là đỉnh nhỏ nhất trong đó:

| Cạnh | Nhãn hai đầu | Quyết định | Nhãn của 0, 1, 2, 3, 4, 5 sau đó |
|---|---|---|---|
| Ban đầu | | | 0, 1, 2, 3, 4, 5 |
| (0, 1) | 0 và 1 | Thêm | 0, 0, 2, 3, 4, 5 |
| (0, 4) | 0 và 4 | Thêm | 0, 0, 2, 3, 0, 5 |
| (1, 2) | 0 và 2 | Thêm | 0, 0, 0, 3, 0, 5 |
| (1, 4) | 0 và 0 | Bỏ qua, tạo chu trình 0, 1, 4, 0 | 0, 0, 0, 3, 0, 5 |
| (2, 3) | 0 và 3 | Thêm | 0, 0, 0, 0, 0, 5 |
| (2, 5) | 0 và 5 | Thêm, đủ 5 cạnh nên dừng | 0, 0, 0, 0, 0, 0 |

### Cài đặt bằng C#

Cả ba hàm trả về danh sách cạnh của T. Đồ thị liên thông khi và chỉ khi danh sách có n – 1 cạnh.

```csharp
static List<(int U, int V)> SpanningTreeBFS(List<int>[] adj, int s)
{
    List<(int U, int V)> tree = new List<(int U, int V)>();
    bool[] marked = new bool[adj.Length];
    Queue<int> queue = new Queue<int>();
    marked[s] = true;
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        foreach (int v in adj[u])
        {
            if (marked[v]) continue;
            marked[v] = true;
            tree.Add((u, v));
            queue.Enqueue(v);
        }
    }
    return tree;
}

// Gọi với marked toàn false và tree rỗng
static void SpanningTreeDFS(List<int>[] adj, int u, bool[] marked, List<(int U, int V)> tree)
{
    marked[u] = true;
    foreach (int v in adj[u])
    {
        if (marked[v]) continue;
        tree.Add((u, v));
        SpanningTreeDFS(adj, v, marked, tree);
    }
}

static List<(int U, int V)> SpanningTreeByEdges(int n, List<(int U, int V)> edges)
{
    List<(int U, int V)> tree = new List<(int U, int V)>();
    int[] comp = new int[n];                 // nhãn thành phần của từng đỉnh
    for (int v = 0; v < n; v++) comp[v] = v;

    foreach (var (u, v) in edges)
    {
        if (tree.Count == n - 1) break;
        if (comp[u] == comp[v]) continue;    // sẽ tạo chu trình
        tree.Add((u, v));
        int keep = Math.Min(comp[u], comp[v]);
        int drop = Math.Max(comp[u], comp[v]);
        for (int x = 0; x < n; x++)
            if (comp[x] == drop) comp[x] = keep;
    }
    return tree;
}
```

Trong hàm cuối, phải lưu `keep` và `drop` ra biến riêng **trước** vòng lặp. Nếu so sánh trực tiếp với `comp[u]` hay `comp[v]` trong lúc đang đổi nhãn, giá trị dùng để so sánh sẽ bị thay đổi giữa chừng.

### Câu hỏi tự kiểm tra

1. Đồ thị liên thông có 10 đỉnh và 15 cạnh. Phải bỏ bao nhiêu cạnh để được cây khung?
2. Đồ thị có n đỉnh và đúng n – 1 cạnh thì có chắc là cây không?
3. Những cạnh nào của đồ thị liên thông G có mặt trong **mọi** cây khung của G?
4. Với cây khung BFS trong ví dụ, thêm cạnh (3, 5) thì tạo ra chu trình nào? Có thể bỏ những cạnh nào để được lại một cây khung?

<details>
<summary>Đáp án</summary>

1. Cây khung có 9 cạnh, nên phải bỏ 15 – 9 = 6 cạnh.
2. Không. Ví dụ một tam giác cùng một đỉnh cô lập có 4 đỉnh, 3 cạnh, nhưng có chu trình và không liên thông. Cần thêm điều kiện liên thông hoặc không có chu trình.
3. Các **cầu**, tức là những cạnh mà bỏ đi thì G mất liên thông. Cạnh không phải cầu thì nằm trên một chu trình, và luôn có cây khung không chứa nó.
4. Chu trình 3, 2, 1, 0, 4, 5, 3. Có thể bỏ bất kỳ cạnh nào trong 6 cạnh trên chu trình. Nếu bỏ chính (3, 5) thì được lại cây cũ.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Chọn một trong ba cách tìm và so sánh các cây khung nhận được.

- Với BFS và DFS, thử đổi đỉnh bắt đầu. Các đỉnh kề được xét theo nhãn tăng dần. Demo không xét lại cạnh vừa dùng để đến đỉnh hiện tại.
- Với cách thêm dần cạnh, mỗi thành phần có một màu, và nhãn thành phần ghi bên cạnh đỉnh. Đổi thứ tự các dòng trong ô "Tự nhập đồ thị" để được cây khác.
- Ở bước cuối, bấm vào một cạnh ngoài cây để xem chu trình mà cạnh đó tạo ra.
