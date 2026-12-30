# Thuật toán Prim

## Khái niệm

**Thuật toán Prim** tìm [cây khung nhỏ nhất](../21-minimum-spanning-tree/) của đồ thị vô hướng, liên thông, có trọng số.

Ý tưởng là **cho một cây lớn dần**: bắt đầu từ một đỉnh s bất kỳ, mỗi vòng chọn cạnh **nhẹ nhất** nối cây với một đỉnh bên ngoài, rồi đưa đỉnh đó vào cây. Sau n – 1 lần như vậy, cây chứa mọi đỉnh.

Khác với [Kruskal](../22-kruskal/), T ở đây luôn là **một cây duy nhất**, nên không cần kiểm tra chu trình: cạnh nối với một đỉnh bên ngoài không bao giờ tạo ra chu trình.

## Giải thích chi tiết

### Thuật toán

Gọi các đỉnh đã thuộc cây là tập đỉnh của T. Mỗi lần lặp chọn một cạnh (u, v) thỏa ba điều kiện:

1. u thuộc cây.
2. v không thuộc cây.
3. Trọng số của (u, v) nhỏ nhất trong các cạnh thỏa hai điều kiện trên.

```
Prim(G, s)
    T = ∅; đưa s vào cây
    lặp n – 1 lần
        xét các cạnh (u, v) có u thuộc cây, v ngoài cây
        if không có cạnh nào: dừng   // không liên thông
        chọn cạnh (u, v) có trọng số nhỏ nhất
        thêm (u, v) vào T; đưa v vào cây
    return T
```

Đây là cách làm khi giải tay. Nếu nhiều cạnh cùng nhẹ nhất, chọn cạnh nào cũng được một cây khung nhỏ nhất.

**Cài đặt nhanh hơn với key và pre.** Mỗi lần lặp duyệt lại mọi cạnh thì chậm. Thay vào đó, với mỗi đỉnh v **ngoài cây**, ta lưu:

- **key[v]**: trọng số của cạnh nhẹ nhất nối v với cây, bằng ∞ nếu chưa có cạnh nào.
- **pre[v]**: đầu kia của cạnh đó, nằm trong cây.

```
Prim(G, s)
    for each v: key[v] = ∞; pre[v] = -1
    key[s] = 0; chưa đỉnh nào thuộc cây
    while còn đỉnh ngoài cây
        u = đỉnh ngoài cây có key nhỏ nhất
        if key[u] = ∞: dừng   // không liên thông
        đưa u vào cây, cùng với cạnh (pre[u], u)
        for each đỉnh v kề với u, v ngoài cây
            if w(u, v) < key[v]
                key[v] = w(u, v)
                pre[v] = u
```

Khi u vào cây, chỉ các đỉnh kề với u mới có thêm cạnh nối với cây, nên chỉ cần cập nhật key của chúng. Riêng đỉnh s vào cây mà không kèm cạnh nào. Hai cách chọn cùng một cạnh ở mỗi lần lặp, trừ khi có nhiều cạnh cùng nhẹ nhất.

### Vì sao đúng?

Gọi S là tập các đỉnh đã thuộc cây. Mỗi vòng, thuật toán chọn cạnh nhẹ nhất đi qua lát cắt (S, V \ S). Các cạnh đã chọn đều nằm bên trong S, nên không cạnh nào đi qua lát cắt này.

Theo **tính chất lát cắt** ở chủ đề 21, nếu các cạnh đã chọn nằm trong một MST thì thêm cạnh này vào vẫn nằm trong một MST. Lặp lại đến khi S chứa mọi đỉnh, ta được một MST.

### Prim và Dijkstra: chỉ khác một chỗ

Hai thuật toán có cùng cấu trúc, nên rất dễ nhầm:

| | Prim | [Dijkstra](../16-dijkstra/) |
|---|---|---|
| Giá trị lưu cho đỉnh v | key[v]: trọng số của **một cạnh** nối v với cây | dist[v]: trọng số của **cả đường đi** từ s đến v |
| Điều kiện cập nhật | w(u, v) < key[v] | **dist[u] +** w(u, v) < dist[v] |
| Kết quả | Cây khung nhỏ nhất | Cây đường đi ngắn nhất từ s |
| Trọng số âm | Dùng được | Không dùng được |
| Đổi đỉnh bắt đầu | Tổng trọng số của cây không đổi | Kết quả thay đổi |

### Prim và Kruskal

| | Prim | Kruskal |
|---|---|---|
| T trong lúc chạy | Một cây lớn dần | Một rừng được nối dần lại |
| Việc lặp lại | Chọn đỉnh ngoài cây gần nhất | Chọn cạnh nhẹ nhất chưa xét |
| Tránh chu trình nhờ | Chỉ nối với đỉnh ngoài cây | Union–find |
| Biểu diễn thuận tiện | Ma trận trọng số hoặc danh sách kề | Danh sách cạnh |
| Phù hợp với | Đồ thị dày | Đồ thị thưa |
| Đồ thị không liên thông | Chỉ tìm được cây của phần chứa s | Tìm được cả rừng khung nhỏ nhất |

Nếu các cạnh có trọng số đôi một khác nhau, hai thuật toán cho cùng một cây, vì MST là duy nhất. Nếu có cạnh trùng trọng số, hai cây có thể khác nhau nhưng trọng số bằng nhau.

## Độ phức tạp

| Cách tìm đỉnh có key nhỏ nhất | Thời gian | Phù hợp với |
|---|---|---|
| Duyệt mảng | O(n²) | Đồ thị dày |
| Hàng đợi ưu tiên (binary heap), danh sách kề | O((n + m) log n) | Đồ thị thưa |

Phân tích giống hệt Dijkstra. Bộ nhớ phụ là O(n) với cách duyệt mảng, O(n + m) với hàng đợi ưu tiên.

Với đồ thị đầy đủ, m ≈ n²/2. Cách duyệt mảng tốn O(n²), nhanh hơn Kruskal với O(n² log n).

## Ví dụ

Đồ thị của chủ đề 21: (0, 1): 4, (0, 4): 3, (1, 2): 6, (1, 4): 1, (2, 3): 2, (2, 5): 5, (3, 5): 7, (4, 5): 8. Bắt đầu từ s = 0.

Kẻ bảng theo mẫu trên lớp. Mỗi cạnh ghi (u,v,w), với u thuộc cây và v ngoài cây:

| Lần lặp | Các cạnh được xét | Cạnh được chọn | Các đỉnh v ∈ T | T |
|---|---|---|---|---|
| Khởi tạo | - | - | 0 | ∅ |
| 1 | (0,1,4); (0,4,3) | (0,4,3) | 0, 4 | (0,4,3) |
| 2 | (0,1,4); (4,1,1); (4,5,8) | (4,1,1) | 0, 4, 1 | (0,4,3); (4,1,1) |
| 3 | (4,5,8); (1,2,6) | (1,2,6) | 0, 4, 1, 2 | (0,4,3); (4,1,1); (1,2,6) |
| 4 | (4,5,8); (2,3,2); (2,5,5) | (2,3,2) | 0, 4, 1, 2, 3 | (0,4,3); (4,1,1); (1,2,6); (2,3,2) |
| 5 | (4,5,8); (2,5,5); (3,5,7) | (2,5,5) | 0, 4, 1, 2, 3, 5 | (0,4,3); (4,1,1); (1,2,6); (2,3,2); (2,5,5) |

- **Các cạnh được xét** là mọi cạnh nối một đỉnh thuộc cây với một đỉnh ngoài cây. Sau mỗi lần lặp, bỏ các cạnh dẫn đến đỉnh vừa vào cây, rồi thêm các cạnh đi từ đỉnh đó ra ngoài.
- Cây khung nhỏ nhất là T = {(0,4,3), (4,1,1), (1,2,6), (2,3,2), (2,5,5)}, có tổng trọng số 3 + 1 + 6 + 2 + 5 = **17**. Đây cũng là cây mà Kruskal tìm được, nhưng các cạnh được chọn theo thứ tự khác.
- Trọng số được chọn không nhất thiết tăng dần: 3, 1, 6, 2, 5.
- Ở lần lặp 2, cạnh (0,1,4) vẫn được xét nhưng thua cạnh (4,1,1) vừa xuất hiện. Sang lần lặp 3 nó bị bỏ, vì đỉnh 1 đã thuộc cây.
- Nếu tính nhầm theo Dijkstra, cạnh (4, 5) sẽ được ghi với giá trị 3 + 8 = 11 thay vì 8.

### Cài đặt bằng C#

Dùng danh sách kề có trọng số như ở [chủ đề 06](../06-adjacency-list/). Mỗi cạnh vô hướng xuất hiện trong danh sách của cả hai đầu.

**Cách 1: duyệt mảng**, O(n²):

```csharp
const int INF = int.MaxValue;

// Đồ thị liên thông khi và chỉ khi kết quả có n - 1 cạnh
static List<(int U, int V, int W)> Prim(List<(int V, int W)>[] adj, int s)
{
    int n = adj.Length;
    int[] key = new int[n];
    int[] pre = new int[n];
    bool[] inTree = new bool[n];
    Array.Fill(key, INF);
    Array.Fill(pre, -1);
    key[s] = 0;

    List<(int U, int V, int W)> tree = new List<(int U, int V, int W)>();
    for (int round = 0; round < n; round++)
    {
        int u = -1;                          // đỉnh ngoài cây có key nhỏ nhất
        for (int v = 0; v < n; v++)
            if (!inTree[v] && (u == -1 || key[v] < key[u])) u = v;
        if (key[u] == INF) break;            // không liên thông

        inTree[u] = true;
        if (pre[u] != -1) tree.Add((pre[u], u, key[u]));
        foreach (var (v, w) in adj[u])
        {
            if (!inTree[v] && w < key[v])
            {
                key[v] = w;
                pre[v] = u;
            }
        }
    }
    return tree;
}
```

Ở đây dùng thẳng `int.MaxValue` làm INF được, vì Prim chỉ **so sánh** các key, không cộng chúng với nhau.

**Cách 2: hàng đợi ưu tiên**, O((n + m) log n), cần .NET 6 trở lên. Mỗi phần tử trong hàng đợi là một cạnh đi từ cây ra ngoài:

```csharp
static List<(int U, int V, int W)> PrimHeap(List<(int V, int W)>[] adj, int s)
{
    bool[] inTree = new bool[adj.Length];
    List<(int U, int V, int W)> tree = new List<(int U, int V, int W)>();
    PriorityQueue<(int U, int V, int W), int> queue = new PriorityQueue<(int U, int V, int W), int>();

    void AddVertex(int u)
    {
        inTree[u] = true;
        foreach (var (v, w) in adj[u])
            if (!inTree[v]) queue.Enqueue((u, v, w), w);
    }

    AddVertex(s);
    while (queue.Count > 0)
    {
        var e = queue.Dequeue();
        if (inTree[e.V]) continue;           // đầu kia đã vào cây từ trước
        tree.Add(e);
        AddVertex(e.V);
    }
    return tree;
}
```

Cách này không cần mảng key và pre. Đổi lại, hàng đợi có thể chứa nhiều cạnh cùng dẫn đến một đỉnh, các cạnh thừa sẽ bị bỏ qua khi lấy ra.

### Câu hỏi tự kiểm tra

1. Chạy Prim từ đỉnh 3 trên đồ thị ví dụ. Các cạnh được chọn theo thứ tự nào?
2. Nếu quên điều kiện "v ngoài cây" khi cập nhật key và pre thì có thể sai thế nào?
3. Đồ thị đầy đủ 1000 đỉnh. Nên dùng Prim hay Kruskal?
4. Đường đi từ s đến v trên cây của Prim có phải là đường đi ngắn nhất không?

<details>
<summary>Đáp án</summary>

1. (3,2,2), (2,5,5), (2,1,6), (1,4,1), (4,0,3). Vẫn là cây đó, trọng số 17.
2. pre của một đỉnh đã thuộc cây có thể bị ghi đè. Trong ví dụ, sau khi 1 vào cây với pre[1] = 4, xét cạnh (1, 4) theo chiều ngược lại: w = 1 < key[4] = 3, nên pre[4] bị đổi thành 1. Khi đó 1 và 4 là cha của nhau, cạnh (0, 4) bị mất và mảng pre không còn biểu diễn một cây.
3. Prim với cách duyệt mảng: khoảng 1000² = 1 triệu thao tác. Kruskal phải sắp xếp gần 500 nghìn cạnh, khoảng 9,5 triệu thao tác.
4. Không nhất thiết. Trên cây trong ví dụ, đường từ 0 đến 5 là 0, 4, 1, 2, 5 có trọng số 15, trong khi đường ngắn nhất 0, 4, 5 có trọng số 11.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Các đồ thị mẫu giống chủ đề 22, nên có thể mở hai demo cạnh nhau để so sánh với Kruskal.

- Bảng theo dõi dưới hình vẽ được điền dần theo đúng mẫu ở phần ví dụ. Nếu nhiều cạnh cùng nhẹ nhất, demo chọn cạnh đứng trước trong cột "Các cạnh được xét".
- Các cạnh nét chấm màu xanh dương là các cạnh được xét. Cạnh được chọn luôn là cạnh nhẹ nhất trong số này.
- Đổi đỉnh bắt đầu để thấy thứ tự chọn cạnh thay đổi, còn tổng trọng số thì không.
