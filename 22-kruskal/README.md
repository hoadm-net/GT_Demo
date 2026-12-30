# Thuật toán Kruskal

## Khái niệm

**Thuật toán Kruskal** tìm [cây khung nhỏ nhất](../21-minimum-spanning-tree/) của đồ thị vô hướng, liên thông, có trọng số.

Ý tưởng là **tham lam theo cạnh**: xét các cạnh từ nhẹ đến nặng, chọn một cạnh nếu nó **không tạo ra chu trình** với các cạnh đã chọn. Dừng lại khi đã có n – 1 cạnh.

Đây chính là cách "thêm dần từng cạnh" ở [chủ đề 20](../20-spanning-tree/), chỉ khác là các cạnh được xếp theo trọng số tăng dần.

## Giải thích chi tiết

### Thuật toán

```
Kruskal(G)
    xếp các cạnh theo trọng số tăng dần
    T = ∅; mỗi đỉnh là một tập riêng
    for each cạnh (u, v) theo thứ tự đó
        if Find(u) ≠ Find(v)
            thêm (u, v) vào T
            Union(u, v)
            if |T| = n – 1: dừng
    return T   // là cây khung nếu |T| = n – 1
```

Trong lúc chạy, T là một **rừng**. Các đỉnh đã nối với nhau thuộc cùng một tập. Cạnh (u, v) tạo chu trình khi và chỉ khi u và v đã thuộc cùng một tập.

### Vì sao đúng?

Dùng **tính chất lát cắt** ở chủ đề 21. Giả sử các cạnh đã chọn nằm trong một MST, và cạnh đang được chọn là e = (u, v).

1. Gọi S là tập chứa u. Vì v thuộc tập khác nên e đi qua lát cắt (S, V \ S). Không cạnh nào đã chọn đi qua lát cắt này, vì nếu có thì hai đầu của nó đã cùng một tập.
2. e là cạnh **nhẹ nhất** đi qua lát cắt. Thật vậy, cạnh f nhẹ hơn e đã được xét trước đó. Khi ấy f hoặc được chọn, hoặc bị loại vì hai đầu đã cùng một tập. Cả hai trường hợp, hai đầu của f đang cùng một tập, nên f không đi qua lát cắt.
3. Theo tính chất lát cắt, các cạnh đã chọn cùng với e vẫn nằm trong một MST.

Lặp lại đến khi đủ n – 1 cạnh, T chính là một MST.

### Cấu trúc các tập rời nhau

Kruskal cần trả lời nhanh câu hỏi "u và v có cùng một tập không?" và gộp nhanh hai tập. **Cấu trúc các tập rời nhau** (disjoint set, hay union–find) lưu mỗi tập thành một cây, trong đó:

- **parent[v]** là cha của v trong cây. **Gốc** có parent là chính nó, và đại diện cho cả tập.
- **Find(v)** đi theo parent lên đến gốc. Hai đỉnh cùng một tập khi và chỉ khi có cùng gốc.
- **Union(u, v)** gắn gốc của tập này làm con của gốc tập kia.

Lưu ý: cây này chỉ là cách lưu tập hợp. Các cặp (v, parent[v]) **không phải** là cạnh của cây khung.

Nếu gắn tùy tiện, cây có thể trở thành một đường dài và Find tốn O(n). Hai cải tiến giúp cây luôn thấp:

- **Gộp theo kích thước:** gắn gốc của tập **nhỏ hơn** vào gốc của tập lớn hơn. Mỗi lần một đỉnh sâu thêm 1 thì tập chứa nó lớn ít nhất gấp đôi, nên độ sâu không quá log₂ n.
- **Nén đường đi:** khi gọi Find(v), gán luôn parent của các đỉnh vừa đi qua thành gốc, để lần sau đi nhanh hơn.

Dùng cả hai, mỗi thao tác tốn trung bình O(α(n)), với α là hàm tăng cực chậm, không quá 4 với mọi n gặp trong thực tế. Có thể xem như hằng số.

### Một số lưu ý

- **Cạnh cùng trọng số:** xét theo thứ tự nào cũng được. Cây khung có thể khác nhau, nhưng trọng số luôn bằng nhau.
- **Trọng số âm:** dùng được bình thường, vì thuật toán chỉ so sánh các trọng số với nhau.
- **Đồ thị không liên thông:** xét hết các cạnh mà chưa đủ n – 1. T là **rừng khung nhỏ nhất**.

## Độ phức tạp

| Bước | Thời gian |
|---|---|
| Sắp xếp m cạnh | O(m log m) |
| Tối đa 2m lần Find và n – 1 lần Union | Gần như O(n + m) |
| **Tổng cộng** | **O(m log m)** với đồ thị liên thông |

- Với đơn đồ thị, m < n² nên log m < 2 log n. Vì vậy O(m log m) cũng chính là **O(m log n)**.
- Nếu dùng nhãn thành phần như ở chủ đề 20 thay cho union–find, tổng thời gian là O(m log m + n²).
- Bộ nhớ phụ: O(n + m).

Kruskal phù hợp với đồ thị **thưa**, và với dữ liệu cho sẵn dưới dạng [danh sách cạnh](../07-edge-list/).

## Ví dụ

Đồ thị của chủ đề 21: (0, 1): 4, (0, 4): 3, (1, 2): 6, (1, 4): 1, (2, 3): 2, (2, 5): 5, (3, 5): 7, (4, 5): 8. Cần chọn n – 1 = 5 cạnh.

Kẻ bảng theo mẫu trên lớp. Mỗi cạnh ghi (u, v, w). Số trong ngoặc sau chữ "Chọn" là thứ tự cạnh được chọn:

| Bước 1: danh sách cạnh xếp tăng dần theo trọng số | Bước 2: lần lượt chọn cạnh không tạo thành chu trình |
|---|---|
| (1, 4, 1) | Chọn (1) |
| (2, 3, 2) | Chọn (2) |
| (0, 4, 3) | Chọn (3) |
| (0, 1, 4) | Không chọn vì tạo thành chu trình với các cạnh (1) và (3) |
| (2, 5, 5) | Chọn (4) |
| (1, 2, 6) | Chọn (5). Đã chọn đủ 5 cạnh nên dừng thuật toán |
| (3, 5, 7) |  |
| (4, 5, 8) |  |

- Cạnh (0, 1, 4) bị loại vì cùng với hai cạnh đã chọn (1, 4, 1) và (0, 4, 3), nó tạo thành chu trình 0, 1, 4, 0.
- Hai cạnh (3, 5, 7) và (4, 5, 8) không cần xét.
- Cây khung nhỏ nhất là T = {(1, 4, 1), (2, 3, 2), (0, 4, 3), (2, 5, 5), (1, 2, 6)}, có tổng trọng số 1 + 2 + 3 + 5 + 6 = **17**.

Khi giải tay, kiểm tra chu trình bằng cách nhìn hình: cạnh (u, v) tạo chu trình khi các cạnh đã chọn đã nối được u với v. Khi cài đặt, việc này do union–find đảm nhận.

**Mảng parent của union–find**, gộp theo kích thước, nếu hai tập bằng nhau thì giữ gốc có nhãn nhỏ hơn:

| Sau khi chọn | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Ban đầu | 0 | 1 | 2 | 3 | 4 | 5 |
| (1, 4) | 0 | 1 | 2 | 3 | **1** | 5 |
| (2, 3) | 0 | 1 | 2 | **2** | 1 | 5 |
| (0, 4) | **1** | 1 | 2 | 2 | 1 | 5 |
| (2, 5) | 1 | 1 | 2 | 2 | 1 | **2** |
| (1, 2) | 1 | 1 | **1** | 2 | 1 | 2 |

Ở dòng (0, 4): tập {1, 4} lớn hơn tập {0}, nên gốc 0 được gắn vào gốc 1.

### Cài đặt bằng C#

```csharp
class DisjointSet
{
    private readonly int[] parent;
    private readonly int[] size;

    public DisjointSet(int n)
    {
        parent = new int[n];
        size = new int[n];
        for (int v = 0; v < n; v++)
        {
            parent[v] = v;
            size[v] = 1;
        }
    }

    public int Find(int v)
    {
        if (parent[v] != v) parent[v] = Find(parent[v]);   // nén đường đi
        return parent[v];
    }

    // Trả về false nếu u và v đã cùng một tập
    public bool Union(int u, int v)
    {
        int a = Find(u), b = Find(v);
        if (a == b) return false;
        if (size[a] < size[b] || (size[a] == size[b] && a > b)) (a, b) = (b, a);
        parent[b] = a;                                     // gắn tập nhỏ vào tập lớn
        size[a] += size[b];
        return true;
    }
}
```

```csharp
// Đồ thị liên thông khi và chỉ khi kết quả có n - 1 cạnh
static List<(int U, int V, int W)> Kruskal(int n, List<(int U, int V, int W)> edges)
{
    List<(int U, int V, int W)> tree = new List<(int U, int V, int W)>();
    DisjointSet sets = new DisjointSet(n);
    foreach (var e in edges.OrderBy(e => e.W))             // cần using System.Linq
    {
        if (tree.Count == n - 1) break;
        if (sets.Union(e.U, e.V)) tree.Add(e);
    }
    return tree;
}
```

`OrderBy` giữ nguyên thứ tự của các cạnh cùng trọng số và không làm thay đổi danh sách gốc. `List.Sort` thì không bảo đảm giữ thứ tự này, nên có thể cho một cây khác, nhưng trọng số vẫn như nhau.

### Câu hỏi tự kiểm tra

1. Vì sao không cần chạy BFS hay DFS để kiểm tra chu trình mỗi khi xét một cạnh?
2. Trong ví dụ, đổi trọng số của (0, 1) từ 4 thành 3, bằng với (0, 4). Cây khung nhỏ nhất có thể là những cây nào?
3. Sau khi Kruskal chọn được k cạnh, rừng T có bao nhiêu cây?
4. Có thể tìm cây khung **lớn nhất** bằng Kruskal không?

<details>
<summary>Đáp án</summary>

1. Vì chỉ cần biết u và v đã cùng một tập hay chưa. Union–find trả lời gần như trong O(1), còn BFS hay DFS trên rừng T tốn O(n) cho mỗi cạnh, tổng cộng O(n · m).
2. Sau khi chọn (1, 4) và (2, 3), chọn (0, 1) hoặc (0, 4) đều được, cạnh còn lại sẽ bị loại. Có hai cây khung nhỏ nhất, cùng trọng số 17.
3. n – k cây, kể cả các cây chỉ có một đỉnh. Mỗi cạnh được chọn nối hai cây thành một.
4. Được. Xếp các cạnh theo trọng số **giảm dần**, phần còn lại giữ nguyên.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Dãy ô phía trên đồ thị là danh sách cạnh đã sắp xếp. Các cạnh cùng trọng số giữ thứ tự nhập vào.

- Khi một cạnh bị loại, demo tô cam các cạnh đã chọn cùng tạo thành chu trình với nó.
- Bảng theo dõi dưới hình vẽ được điền dần theo đúng mẫu ở phần ví dụ.
- Bảng "Các tập rời nhau" cho thấy parent và size thay đổi sau mỗi lần gộp.
- **Nhiều cạnh cùng trọng số:** đổi thứ tự các dòng trong ô "Tự nhập đồ thị" để được cây khác có cùng trọng số.
- **Đồ thị không liên thông:** kết quả là rừng khung nhỏ nhất.
