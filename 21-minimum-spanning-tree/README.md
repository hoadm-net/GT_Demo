# Cây khung nhỏ nhất: định nghĩa

## Khái niệm

Cho đồ thị vô hướng, liên thông G, mỗi cạnh e có trọng số w(e). **Trọng số của cây khung** T là tổng trọng số các cạnh của nó:

```
w(T) = tổng của w(e) với mọi cạnh e thuộc T
```

**Cây khung nhỏ nhất** (minimum spanning tree, viết tắt **MST**) là cây khung có trọng số nhỏ nhất trong tất cả các [cây khung](../20-spanning-tree/) của G.

![Đồ thị có trọng số và cây khung nhỏ nhất](./mst.svg)

**Ứng dụng:** kéo cáp mạng, đường điện hay ống nước nối mọi địa điểm với tổng chi phí thấp nhất. Trọng số của cạnh là chi phí nối trực tiếp hai địa điểm.

## Giải thích chi tiết

### Bài toán

- **Đầu vào:** đồ thị vô hướng, liên thông, có trọng số. Trọng số **có thể âm**.
- **Đầu ra:** n – 1 cạnh tạo thành một cây khung có trọng số nhỏ nhất.

Đồ thị liên thông luôn có cây khung và số cây khung là hữu hạn, nên MST luôn tồn tại. Nếu đồ thị không liên thông, ta tìm **rừng khung nhỏ nhất**, gồm một MST cho mỗi thành phần liên thông.

Cách thử hết mọi cây khung không dùng được trong thực tế. Đồ thị đầy đủ 20 đỉnh đã có 20¹⁸ cây khung.

### MST có duy nhất không?

Một đồ thị có thể có nhiều MST, và tất cả có cùng trọng số. Ví dụ tam giác có ba cạnh trọng số 1: bỏ cạnh nào cũng được một MST trọng số 2.

**Định lý.** Nếu các cạnh có trọng số **đôi một khác nhau** thì MST là duy nhất.

**Chứng minh.** Giả sử có hai MST khác nhau là A và B. Trong các cạnh chỉ thuộc một trong hai cây, gọi e là cạnh nhẹ nhất, và giả sử e thuộc A. Thêm e vào B, ta được một chu trình. Chu trình này phải có một cạnh f không thuộc A, vì A không có chu trình. Cạnh f chỉ thuộc B, nên w(f) > w(e) theo cách chọn e. Thay f bằng e trong B, ta được một cây khung nhẹ hơn B, mâu thuẫn.

Chiều ngược lại không đúng: có cạnh trùng trọng số thì MST vẫn có thể duy nhất.

### MST khác cây đường đi ngắn nhất

Đây là chỗ hay nhầm. Hai loại cây tối ưu hai đại lượng khác nhau:

| | Cây khung nhỏ nhất | [Cây đường đi ngắn nhất](../15-shortest-path-problem/) |
|---|---|---|
| Tối ưu | **Tổng** trọng số mọi cạnh của cây | Khoảng cách từ s đến **từng** đỉnh |
| Phụ thuộc đỉnh nguồn | Không | Có |
| Loại đồ thị | Vô hướng | Vô hướng hoặc có hướng |

Trong hình, đường từ 0 đến 5 trên MST là 0, 4, 1, 2, 5 có trọng số 3 + 1 + 6 + 5 = **15**. Đường ngắn nhất thật sự là 0, 4, 5 có trọng số 3 + 8 = **11**. Vì vậy **không** dùng MST để tìm đường đi ngắn nhất.

### Tính chất lát cắt

**Lát cắt** (S, V \ S) là một cách chia các đỉnh thành hai phần khác rỗng. Một cạnh **đi qua lát cắt** nếu hai đầu của nó nằm ở hai phần khác nhau.

![Lát cắt và cạnh nhẹ nhất đi qua](./cut.svg)

**Định lý.** Giả sử tập cạnh A nằm trong một MST nào đó, và không cạnh nào của A đi qua lát cắt (S, V \ S). Gọi e là một cạnh **nhẹ nhất** đi qua lát cắt. Khi đó A cùng với e cũng nằm trong một MST.

**Chứng minh.** Gọi T là một MST chứa A. Nếu T chứa e thì xong. Nếu không:

1. Thêm e vào T, ta được một chu trình. Chu trình này đi qua lát cắt bằng cạnh e, nên phải quay về bằng ít nhất một cạnh f khác cũng đi qua lát cắt.
2. Vì e nhẹ nhất nên w(e) ≤ w(f). Thay f bằng e, ta được cây khung T' có w(T') ≤ w(T). Vậy T' cũng là MST.
3. Cạnh f không thuộc A, vì A không có cạnh nào đi qua lát cắt. Do đó T' vẫn chứa A, và chứa thêm e.

Trong hình, S = {0, 1, 4}. Các cạnh đi qua lát cắt là (1, 2) trọng số 6 và (4, 5) trọng số 8. Lấy A rỗng, ta kết luận được ngay (1, 2) thuộc một MST mà không cần xét phần còn lại của đồ thị.

### Tính chất chu trình

**Định lý.** Nếu cạnh e **nặng hơn mọi cạnh khác** trên một chu trình nào đó thì e **không thuộc** MST nào.

**Chứng minh.** Giả sử một MST T chứa e. Bỏ e khỏi T, cây tách thành hai phần. Chu trình đi qua lát cắt giữa hai phần này bằng e, nên còn một cạnh f khác cũng đi qua. Thay e bằng f, ta được cây khung nhẹ hơn T, mâu thuẫn.

Ví dụ trong hình, trên chu trình 0, 1, 4, 0 thì cạnh (0, 1) trọng số 4 nặng nhất, nên không thuộc MST.

Hai tính chất bổ sung cho nhau: lát cắt cho biết cạnh nào **nên chọn**, chu trình cho biết cạnh nào **nên bỏ**.

### Khung chung của các thuật toán

Từ tính chất lát cắt, ta có một cách làm tham lam luôn đúng:

```
GenericMST(G)
    T = ∅
    while T chưa có đủ n – 1 cạnh
        chọn một lát cắt mà không cạnh nào của T đi qua
        e = cạnh nhẹ nhất đi qua lát cắt đó
        thêm e vào T
    return T
```

Kruskal và Prim đều theo khung này, chỉ khác ở cách chọn lát cắt:

| | [Kruskal](../22-kruskal/) (chủ đề 22) | [Prim](../23-prim/) (chủ đề 23) |
|---|---|---|
| Trong lúc chạy, T là | Một rừng, gồm nhiều cây nhỏ được nối dần lại | Một cây duy nhất, lớn dần từ một đỉnh |
| Cạnh được chọn tiếp theo | Nhẹ nhất trong các cạnh nối hai cây khác nhau | Nhẹ nhất trong các cạnh nối cây với đỉnh bên ngoài |
| Lát cắt tương ứng | Một trong hai cây đó, và phần còn lại | Cây hiện tại, và phần còn lại |

## Ví dụ

Đồ thị trong hình có 6 đỉnh và 8 cạnh kèm trọng số: (0, 1): 4, (0, 4): 3, (1, 2): 6, (1, 4): 1, (2, 3): 2, (2, 5): 5, (3, 5): 7, (4, 5): 8. Đây là đồ thị của chủ đề 20 có thêm trọng số.

Ba cây khung tìm được ở chủ đề 20 có trọng số khác nhau, và chưa cây nào nhỏ nhất:

| Cây khung | Các cạnh | Trọng số |
|---|---|---|
| BFS từ 0 | (0, 1), (0, 4), (1, 2), (4, 5), (2, 3) | 4 + 3 + 6 + 8 + 2 = 23 |
| DFS từ 0 | (0, 1), (1, 2), (2, 3), (3, 5), (4, 5) | 4 + 6 + 2 + 7 + 8 = 27 |
| Thêm dần cạnh theo danh sách | (0, 1), (0, 4), (1, 2), (2, 3), (2, 5) | 4 + 3 + 6 + 2 + 5 = 20 |
| **MST** | (0, 4), (1, 2), (1, 4), (2, 3), (2, 5) | 3 + 6 + 1 + 2 + 5 = **17** |

Đồ thị này có tất cả 30 cây khung, trọng số từ 17 đến 30. Các trọng số của cạnh đôi một khác nhau, nên chỉ có một cây đạt 17.

### Kiểm tra bằng hai tính chất

**Các cạnh ngoài cây** đều nặng nhất trên một chu trình, nên bị loại:

| Cạnh | Chu trình | Trọng số các cạnh khác trên chu trình |
|---|---|---|
| (0, 1): 4 | 0, 1, 4, 0 | 1, 3 |
| (3, 5): 7 | 3, 5, 2, 3 | 5, 2 |
| (4, 5): 8 | 4, 5, 2, 1, 4 | 5, 6, 1 |

Ba cạnh bị loại, còn lại đúng 5 cạnh. Vì MST phải có 5 cạnh nên đó chính là MST.

**Các cạnh trong cây** đều nhẹ nhất qua một lát cắt. Ví dụ (2, 5): với S = {5}, các cạnh đi qua là (2, 5): 5, (3, 5): 7 và (4, 5): 8, trong đó (2, 5) nhẹ nhất.

### Cài đặt bằng C#

Hai thuật toán tìm MST được học ở chủ đề 22 và 23. Trước mắt, có thể viết hàm kiểm tra một tập cạnh có phải cây khung không, và tính trọng số của nó:

```csharp
// Cây khung: đúng n - 1 cạnh và không có chu trình
static bool IsSpanningTree(int n, List<(int U, int V, int W)> tree)
{
    if (tree.Count != n - 1) return false;
    int[] comp = new int[n];                 // nhãn thành phần, như ở chủ đề 20
    for (int v = 0; v < n; v++) comp[v] = v;

    foreach (var (u, v, _) in tree)
    {
        int a = comp[u], b = comp[v];
        if (a == b) return false;            // cạnh này tạo chu trình
        for (int x = 0; x < n; x++)
            if (comp[x] == b) comp[x] = a;
    }
    return true;
}

static int TotalWeight(List<(int U, int V, int W)> tree)
{
    int sum = 0;
    foreach (var (_, _, w) in tree) sum += w;
    return sum;
}
```

### Câu hỏi tự kiểm tra

1. Cộng thêm 10 vào trọng số của mọi cạnh. MST có thay đổi không? Còn đường đi ngắn nhất thì sao?
2. Làm thế nào để tìm cây khung có trọng số **lớn nhất**?
3. Cạnh nhẹ nhất của đồ thị, giả sử chỉ có một, có chắc thuộc mọi MST không? Cạnh nặng nhất có chắc không thuộc MST nào không?
4. Trong hình, tăng trọng số của cạnh (1, 2) từ 6 lên 9 thì MST thay đổi thế nào?

<details>
<summary>Đáp án</summary>

1. MST không đổi, vì mọi cây khung đều có n – 1 cạnh nên cùng tăng thêm 10 · (n – 1). Đường đi ngắn nhất có thể đổi, vì các đường đi có số cạnh khác nhau (xem [chủ đề 17](../17-dijkstra-negative-weights/)).
2. Đổi dấu mọi trọng số rồi tìm MST. Cách này được vì bài toán MST cho phép trọng số âm.
3. Cạnh nhẹ nhất thuộc mọi MST: nếu một MST không chứa nó, thêm nó vào rồi bỏ một cạnh khác trên chu trình sẽ được cây nhẹ hơn. Cạnh nặng nhất thì chưa chắc bị loại: nếu nó là cầu, mọi cây khung đều phải chứa nó.
4. Qua lát cắt {0, 1, 4} và {2, 3, 5} chỉ có (1, 2) và (4, 5). Lúc này (4, 5) trọng số 8 nhẹ hơn, nên MST mới dùng (4, 5) thay cho (1, 2), trọng số 17 – 6 + 8 = 19.

</details>
