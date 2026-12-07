# Danh sách cạnh

## Khái niệm

**Danh sách cạnh** (edge list) lưu đồ thị bằng một danh sách gồm m dòng, mỗi dòng là một cạnh:

- Đồ thị không có trọng số: cặp **(u, v)**.
- Đồ thị có trọng số: bộ ba **(u, v, w)**.

Đây là cách biểu diễn gần nhất với định nghĩa G = (V, E): ta liệt kê trực tiếp các phần tử của E.

## Giải thích chi tiết

### Một số lưu ý

- **Đồ thị vô hướng:** mỗi cạnh chỉ lưu **1 lần**. Dòng (u, v) cũng chính là cạnh {v, u}, nên khi tìm kiếm phải so sánh cả hai chiều.
- **Đồ thị có hướng:** dòng (u, v) là cung đi từ u đến v, thứ tự có ý nghĩa.
- **Phải lưu riêng số đỉnh n.** Đỉnh cô lập không thuộc cạnh nào nên không xuất hiện trong danh sách.

### Ưu điểm và nhược điểm

- **Ưu điểm:** đơn giản, tốn ít bộ nhớ, dễ đọc từ file, dễ **sắp xếp các cạnh theo trọng số**.
- **Nhược điểm:** muốn biết bất cứ điều gì về một đỉnh cụ thể đều phải duyệt cả danh sách.

Danh sách cạnh phù hợp với các thuật toán xử lý **từng cạnh** thay vì từng đỉnh:

- **Kruskal** (tuần 8): sắp xếp các cạnh theo trọng số, rồi xét lần lượt.
- **Bellman–Ford** (tuần 6): duyệt toàn bộ các cạnh, lặp lại nhiều lần.

### Tổng kết ba cách biểu diễn

| Tiêu chí | [Ma trận kề](../05-adjacency-matrix/) | [Danh sách kề](../06-adjacency-list/) | Danh sách cạnh |
|---|---|---|---|
| Bộ nhớ | O(n²) | O(n + m) | **O(m)** |
| Kiểm tra có cạnh từ u đến v | **O(1)** | O(deg(u)) | O(m) |
| Liệt kê các đỉnh kề với u | O(n) | **O(deg(u))** | O(m) |
| Duyệt tất cả các cạnh | O(n²) | O(n + m) | **O(m)** |
| Thuật toán tiêu biểu | Floyd–Warshall | BFS, DFS, Dijkstra, Prim | Kruskal, Bellman–Ford |

Không có cách nào tốt nhất cho mọi trường hợp. Trong thực hành, ta thường đọc đồ thị từ file dưới dạng danh sách cạnh, rồi **chuyển** sang cách biểu diễn mà thuật toán cần. Từ danh sách cạnh, dựng danh sách kề tốn O(n + m), dựng ma trận kề tốn O(n² + m), tức O(n²) với đơn đồ thị.

## Độ phức tạp

| Thao tác | Thời gian | Ghi chú |
|---|---|---|
| Thêm một cạnh | O(1) | Thêm vào cuối, không kiểm tra trùng |
| Kiểm tra có cạnh từ u đến v | O(m) | |
| Xóa một cạnh | O(m) | Phải tìm cạnh trước |
| Liệt kê các đỉnh kề với u | O(m) | Luôn phải duyệt hết danh sách |
| Sắp xếp theo trọng số | O(m log m) | |

Bộ nhớ: O(m).

## Ví dụ

### Đồ thị vô hướng, có trọng số

Đồ thị mẫu thứ ba trong demo, n = 5, m = 5:

| Dòng | u | v | w |
|---|---|---|---|
| 1 | 0 | 1 | 4 |
| 2 | 0 | 2 | 2 |
| 3 | 1 | 2 | 1 |
| 4 | 1 | 3 | 5 |
| 5 | 3 | 4 | 3 |

- Các đỉnh kề với 1 là 0 (dòng 1), 2 (dòng 3) và 3 (dòng 4). Phải duyệt cả 5 dòng mới chắc chắn không bỏ sót.
- Sắp xếp theo trọng số: (1, 2, 1), (0, 2, 2), (3, 4, 3), (0, 1, 4), (1, 3, 5).

### Đọc đồ thị từ file bằng C#

Định dạng file thường gặp: dòng đầu ghi n và m, mỗi dòng trong m dòng tiếp theo ghi u, v, w.

```
5 5
0 1 4
0 2 2
1 2 1
1 3 5
3 4 3
```

```csharp
static (int N, List<(int U, int V, int W)> Edges) ReadGraph(string path)
{
    using StreamReader reader = new StreamReader(path);
    int[] first = ReadInts(reader);
    int n = first[0], m = first[1];

    List<(int U, int V, int W)> edges = new List<(int U, int V, int W)>();
    for (int i = 0; i < m; i++)
    {
        int[] line = ReadInts(reader);
        edges.Add((line[0], line[1], line[2]));
    }
    return (n, edges);
}

// Đọc một dòng gồm các số nguyên cách nhau bởi khoảng trắng
static int[] ReadInts(StreamReader reader)
{
    string[] parts = reader.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    return Array.ConvertAll(parts, int.Parse);
}

// Các đỉnh kề với u trong đồ thị vô hướng
static List<int> Neighbors(List<(int U, int V, int W)> edges, int u)
{
    List<int> result = new List<int>();
    foreach (var (x, y, _) in edges)
    {
        if (x == u) result.Add(y);
        else if (y == u) result.Add(x);
    }
    return result;
}

static void SortByWeight(List<(int U, int V, int W)> edges)
{
    edges.Sort((a, b) => a.W.CompareTo(b.W));
}
```

### Câu hỏi tự kiểm tra

1. Một đồ thị được lưu bằng các dòng (0, 1), (1, 2), (2, 0). Chỉ từ danh sách này, có thể kết luận đồ thị có đúng 3 đỉnh không?
2. Một đồ thị vô hướng có 100 đỉnh và 300 cạnh. Để liệt kê các đỉnh kề với **từng** đỉnh, cần duyệt tổng cộng bao nhiêu dòng nếu dùng danh sách cạnh? Bao nhiêu phần tử nếu dùng danh sách kề?
3. Nên chọn cách biểu diễn nào nếu phải trả lời rất nhiều câu hỏi "u và v có kề nhau không?" trên đồ thị 500 đỉnh?

<details>
<summary>Đáp án</summary>

1. Không. Đồ thị có thể còn các đỉnh cô lập, nên cần biết thêm n.
2. Danh sách cạnh: 100 × 300 = 30 000 dòng. Danh sách kề: 2 × 300 = 600 phần tử.
3. Ma trận kề, vì mỗi câu hỏi chỉ tốn O(1) và 500² = 250 000 ô là nhỏ.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt và chọn một trong bốn thao tác: dựng danh sách cạnh, liệt kê các đỉnh kề với u, kiểm tra có cạnh từ u đến v, hoặc sắp xếp theo trọng số (chỉ dùng được khi đồ thị có trọng số).

Các đồ thị mẫu giống với demo [ma trận kề](../05-adjacency-matrix/demo.html) và [danh sách kề](../06-adjacency-list/demo.html). Thử tìm các đỉnh kề với đỉnh 1 bằng cả ba demo, rồi so sánh số ô, số phần tử và số dòng phải duyệt.
