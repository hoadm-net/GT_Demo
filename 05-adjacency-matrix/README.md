# Ma trận kề & ma trận trọng số

## Khái niệm

Để thuật toán xử lý được đồ thị, ta phải lưu đồ thị trong bộ nhớ. Cách trực tiếp nhất là dùng một **ma trận vuông n × n**, với n là số đỉnh: dòng u, cột v cho biết quan hệ từ u đến v.

- **Ma trận kề** (adjacency matrix) cho biết **có cạnh hay không**. Với đồ thị có trọng số, ô có cạnh ghi trọng số của cạnh đó.
- **Ma trận trọng số** (weight matrix) cũng ghi trọng số, nhưng ô không có cạnh ghi ∞. Dạng này dùng cho các thuật toán tìm đường đi ngắn nhất.

Tài liệu này xét đơn đồ thị, các đỉnh đánh số từ 0 đến n – 1.

## Giải thích chi tiết

### Ma trận kề

```
a[u][v] = 1   nếu có cạnh từ u đến v
a[u][v] = 0   nếu không có
```

| | Đồ thị vô hướng | Đồ thị có hướng |
|---|---|---|
| Mỗi cạnh ghi vào | 2 ô: a[u][v] và a[v][u] | 1 ô: a[u][v] |
| Tính đối xứng | Luôn đối xứng qua đường chéo chính | Có thể không đối xứng |
| Tổng dòng u | deg(u) | Bậc ra deg⁺(u) |
| Tổng cột u | deg(u) | Bậc vào deg⁻(u) |
| Tổng toàn ma trận | 2m | m |

Tổng 2m ở đồ thị vô hướng chính là [định lý bắt tay](../03-vertex-degree/).

### Ma trận kề của đồ thị có trọng số

Với đồ thị có trọng số, ô a[u][v] ghi luôn **trọng số** của cạnh thay cho số 1:

```
a[u][v] = trọng số của cạnh   nếu có cạnh từ u đến v
a[u][v] = 0                   nếu không có
```

Đây là cách ghi dùng trên lớp và trong bài thi khi đề yêu cầu biểu diễn đồ thị có trọng số bằng ma trận kề. Cách này mặc định rằng không có cạnh nào mang trọng số 0.

### Ma trận trọng số

Các thuật toán tìm đường đi ngắn nhất cần phân biệt "không có cạnh" với "cạnh có trọng số 0", nên chúng dùng **ma trận trọng số**, trong đó ô không có cạnh ghi ∞:

```
w[u][v] = trọng số của cạnh   nếu có cạnh từ u đến v
w[u][v] = 0                   nếu u = v
w[u][v] = ∞                   nếu u ≠ v và không có cạnh
```

Với bài toán đường đi ngắn nhất, ∞ mang đúng ý nghĩa "chưa đi được". [Thuật toán Floyd–Warshall](../19-floyd-warshall/) bắt đầu từ chính ma trận này.

Trong C#, ∞ thường được thay bằng một hằng số rất lớn. Không nên dùng thẳng `int.MaxValue`, vì `int.MaxValue + 1` bị tràn số và trở thành số âm. Có thể dùng `int.MaxValue / 2`, khi đó cộng hai giá trị ∞ vẫn không bị tràn.

### Ưu điểm và nhược điểm

- **Ưu điểm:** đơn giản, kiểm tra hai đỉnh có kề nhau không chỉ cần đọc một ô.
- **Nhược điểm:** luôn tốn n² ô nhớ dù đồ thị có ít cạnh, và phải duyệt cả dòng để tìm các đỉnh kề.

Ma trận phù hợp với **đồ thị dày** (số cạnh gần n²) hoặc đồ thị nhỏ. Với **đồ thị thưa** (ít cạnh), danh sách kề ở chủ đề 06 thường tốt hơn. Ví dụ, mạng xã hội có 1 triệu người dùng cần ma trận 10¹² ô. Nếu mỗi người có trung bình 200 bạn thì chỉ có 2 × 10⁸ ô khác 0, tức 0,02%.

## Độ phức tạp

| Thao tác | Thời gian |
|---|---|
| Khởi tạo ma trận | O(n²) |
| Kiểm tra có cạnh từ u đến v | O(1) |
| Thêm hoặc xóa một cạnh | O(1) |
| Liệt kê các đỉnh kề với u | O(n) |
| Duyệt tất cả các cạnh | O(n²) |

Bộ nhớ: O(n²), không phụ thuộc vào số cạnh.

## Ví dụ

### Ma trận kề của đồ thị vô hướng

Các cạnh: 0–1, 0–2, 1–2, 1–3, 3–4 (đồ thị mẫu đầu tiên trong demo).

| a | 0 | 1 | 2 | 3 | 4 | Tổng dòng |
|---|---|---|---|---|---|---|
| **0** | 0 | 1 | 1 | 0 | 0 | 2 |
| **1** | 1 | 0 | 1 | 1 | 0 | 3 |
| **2** | 1 | 1 | 0 | 0 | 0 | 2 |
| **3** | 0 | 1 | 0 | 0 | 1 | 2 |
| **4** | 0 | 0 | 0 | 1 | 0 | 1 |

Tổng toàn ma trận là 10 = 2 × 5 cạnh.

### Đồ thị có hướng, có trọng số

Các cung kèm trọng số: (0, 1): 4, (0, 2): 2, (1, 3): 5, (2, 1): 1, (2, 3): 8, (3, 0): 7 (đồ thị mẫu cuối cùng trong demo).

**Ma trận kề**, ô không có cung ghi 0:

| a | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 4 | 2 | 0 |
| **1** | 0 | 0 | 0 | 5 |
| **2** | 0 | 1 | 0 | 8 |
| **3** | 7 | 0 | 0 | 0 |

**Ma trận trọng số**, ô không có cung ghi ∞, đường chéo ghi 0:

| w | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 4 | 2 | ∞ |
| **1** | ∞ | 0 | ∞ | 5 |
| **2** | ∞ | 1 | 0 | 8 |
| **3** | 7 | ∞ | ∞ | 0 |

### Cài đặt bằng C#

```csharp
const int INF = int.MaxValue / 2;

static int[,] BuildAdjacencyMatrix(int n, List<(int U, int V)> edges, bool directed)
{
    int[,] a = new int[n, n];            // C# tự khởi tạo mọi ô bằng 0
    foreach (var (u, v) in edges)
    {
        a[u, v] = 1;
        if (!directed) a[v, u] = 1;
    }
    return a;
}

static int[,] BuildWeightMatrix(int n, List<(int U, int V, int W)> edges, bool directed)
{
    int[,] w = new int[n, n];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            w[i, j] = (i == j) ? 0 : INF;

    foreach (var (u, v, weight) in edges)
    {
        w[u, v] = weight;
        if (!directed) w[v, u] = weight;
    }
    return w;
}

// Các đỉnh kề với u, dựa vào ma trận kề
static List<int> Neighbors(int[,] a, int u)
{
    List<int> result = new List<int>();
    for (int v = 0; v < a.GetLength(0); v++)
        if (a[u, v] == 1) result.Add(v);
    return result;
}

static void PrintMatrix(int[,] matrix)
{
    int n = matrix.GetLength(0);
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
            Console.Write((matrix[i, j] == INF ? "INF" : matrix[i, j].ToString()).PadLeft(5));
        Console.WriteLine();
    }
}
```

### Câu hỏi tự kiểm tra

1. Ma trận kề của một đồ thị vô hướng có 14 ô bằng 1. Đồ thị có bao nhiêu cạnh?
2. Ma trận kề của một đồ thị có hướng có cột 3 toàn số 0. Điều đó cho biết gì về đỉnh 3?
3. Nếu ma trận kề của một đồ thị **có hướng** là ma trận đối xứng thì các cung của nó có đặc điểm gì?
4. Ma trận kề của Kₙ có dạng thế nào?

<details>
<summary>Đáp án</summary>

1. 14 / 2 = 7 cạnh.
2. Đỉnh 3 có bậc vào bằng 0, tức không có cung nào đi vào đỉnh 3.
3. Mỗi khi có cung (u, v) thì cũng có cung (v, u).
4. Đường chéo chính bằng 0, mọi ô còn lại bằng 1.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt.

- **Dựng ma trận:** mỗi bước ghi một ô, nên thấy rõ đồ thị vô hướng phải ghi hai ô đối xứng cho mỗi cạnh.
- **Tra cứu:** bấm một ô để kiểm tra có cạnh hay không, bấm tên dòng để tìm các đỉnh kề. Khi tra cứu, demo chuyển thẳng đến ma trận đã dựng xong.
- **Đồ thị có trọng số:** chọn ma trận kề không trọng số (0 và 1), ma trận kề có trọng số (ô không có cạnh ghi 0, theo quy ước trên lớp) hoặc ma trận trọng số (ô không có cạnh ghi ∞) để so sánh.
