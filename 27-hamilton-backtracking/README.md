# Tìm chu trình Hamilton bằng quay lui

## Khái niệm

**Quay lui** (backtracking) là cách thử mọi khả năng một cách có hệ thống: dựng lời giải từng phần, và khi thấy phần đang dựng không thể hoàn thành thì **bỏ lựa chọn cuối cùng** để thử lựa chọn khác.

Với bài toán [chu trình Hamilton](../26-hamilton-graph-fundamentals/), phần đang dựng là một đường đi đơn X[0], X[1], …, X[k – 1]. Mỗi bước, ta nối thêm một đỉnh kề với đỉnh cuối và chưa có trong đường đi. Khi đã đủ n đỉnh, kiểm tra xem có khép lại được thành chu trình không.

Không có cách nào nhanh cho mọi đồ thị, nên quay lui là cách làm cơ bản nhất. Nó luôn tìm ra chu trình nếu có, và chứng tỏ được là không có nếu đã thử hết.

## Giải thích chi tiết

### Thuật toán

```
Try(k)   // đã có X[0..k–1]; ban đầu X[0] = s, gọi Try(1)
    if k = n
        if X[n–1] kề với X[0]: ghi nhận chu trình X
        return
    for each đỉnh v kề với X[k–1], v chưa viếng thăm
        X[k] = v; đánh dấu v đã viếng thăm
        Try(k + 1)
        bỏ đánh dấu v   // quay lui
```

Trước khi gọi Try(1), gán X[0] = s và đánh dấu s đã viếng thăm.

- **Chọn s là đỉnh nào cũng được**, vì chu trình Hamilton đi qua mọi đỉnh. Chỉ cần thử một đỉnh bắt đầu, không cần thử cả n đỉnh.
- **Nếu chỉ cần một chu trình**, dừng lại ngay khi ghi nhận được kết quả đầu tiên.

### Dòng "bỏ đánh dấu v" làm gì?

Thuật toán trông rất giống [DFS đệ quy](../11-dfs-recursive/), và khác biệt nằm ở đúng dòng này:

| | DFS | Quay lui |
|---|---|---|
| Khi rời khỏi một đỉnh | **Giữ** dấu đã viếng thăm | **Bỏ** dấu đã viếng thăm |
| Mỗi đỉnh được viếng thăm | Tối đa 1 lần | Có thể rất nhiều lần, trong các đường đi khác nhau |
| Trả lời câu hỏi | Đến được những đỉnh nào | Có những đường đi đơn nào |
| Thời gian | O(n + m) | Hàm mũ trong trường hợp xấu nhất |

Nếu quên bỏ đánh dấu, một đỉnh đã dùng trong một nhánh thất bại sẽ không được dùng lại ở nhánh khác, và thuật toán có thể bỏ sót chu trình.

### Cây tìm kiếm

Có thể hình dung quá trình chạy như việc duyệt một cây. Gốc là s, mỗi nút là một lần chọn đỉnh, và đường từ gốc đến một nút chính là X lúc đó. Một nhánh kết thúc trong ba trường hợp:

1. **Tìm được:** đủ n đỉnh và đỉnh cuối kề với s.
2. **Không khép được:** đủ n đỉnh nhưng đỉnh cuối không kề với s.
3. **Bị kẹt:** chưa đủ n đỉnh mà mọi đỉnh kề đều đã viếng thăm.

### Tìm đường đi Hamilton

Chỉ cần sửa hai chỗ:

- Khi k = n, ghi nhận luôn, không cần kiểm tra X[n – 1] có kề với X[0] không.
- **Phải thử mọi đỉnh bắt đầu s**, vì đường đi Hamilton có thể chỉ bắt đầu được từ một số đỉnh.

### Tìm tất cả các chu trình

Không dừng ở kết quả đầu tiên mà thử cho hết. Với đồ thị vô hướng, mỗi chu trình được ghi nhận **hai lần**, theo hai chiều. Để chỉ đếm một lần, chỉ ghi nhận khi X[1] < X[n – 1].

### Cắt bớt các nhánh vô ích

Các cách sau không làm thay đổi trường hợp xấu nhất, nhưng thường giúp chạy nhanh hơn rất nhiều:

- **Kiểm tra trước:** nếu đồ thị không liên thông, có đỉnh bậc nhỏ hơn 2 hoặc có đỉnh khớp, kết luận ngay là không có chu trình. Chọn s là đỉnh có bậc nhỏ để cây tìm kiếm hẹp ngay từ gốc.
- **Giữ đường về:** khi chưa đủ n đỉnh, nếu mọi đỉnh kề với s đều đã viếng thăm thì không thể quay về s được nữa, lùi lại ngay.
- **Ưu tiên đỉnh khó:** trong các đỉnh kề chưa viếng thăm, thử trước đỉnh còn ít lựa chọn nhất. Đây là quy tắc Warnsdorff, nổi tiếng với bài toán mã đi tuần.

## Độ phức tạp

- **Thời gian, trường hợp xấu nhất: O(n!).** Sau khi cố định X[0], có tối đa (n – 1)! cách sắp xếp các đỉnh còn lại. Tổng số nút của cây tìm kiếm không quá 3 · (n – 1)!, và mỗi nút tốn O(n) để duyệt các đỉnh kề.
- **Bộ nhớ phụ: O(n)** cho X, mảng đánh dấu và độ sâu đệ quy.

Số cách sắp xếp tăng rất nhanh:

| n | 5 | 10 | 15 | 20 |
|---|---|---|---|---|
| (n – 1)! | 24 | 362 880 | ≈ 8,7 · 10¹⁰ | ≈ 1,2 · 10¹⁷ |

Thời gian thực tế phụ thuộc nhiều vào đồ thị. Với đồ thị đầy đủ, chu trình được tìm thấy ngay ở lần thử đầu tiên. Trường hợp tốn thời gian nhất thường là đồ thị có nhiều cạnh nhưng **không** có chu trình, vì phải thử hết mới kết luận được.

Có thuật toán quy hoạch động chạy trong O(n² · 2ⁿ), nhanh hơn O(n!) khi n lớn nhưng vẫn là hàm mũ, và cần O(n · 2ⁿ) bộ nhớ.

## Ví dụ

Đồ thị hình ngôi nhà của chủ đề 26, có 8 cạnh: (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4). Bắt đầu từ s = 0, các đỉnh kề được thử theo nhãn tăng dần.

**Cây tìm kiếm** cho đến khi tìm được chu trình đầu tiên:

```
0
  1
    2
      3
        4   ✗ không về được 0
      4
        3   ✗ không về được 0
    3
      2
        4   ✗ không về được 0
      4
        2   ✓
```

| Lần | X khi đủ 5 đỉnh | Đỉnh cuối kề với 0? | Việc tiếp theo |
|---|---|---|---|
| 1 | 0, 1, 2, 3, 4 | Không | Lùi về 3, rồi về 2, thử 4 |
| 2 | 0, 1, 2, 4, 3 | Không | Lùi về 4, 2, rồi về 1, thử 3 |
| 3 | 0, 1, 3, 2, 4 | Không | Lùi về 2, rồi về 3, thử 4 |
| 4 | 0, 1, 3, 4, 2 | **Có** | Ghi nhận chu trình 0, 1, 3, 4, 2, 0 |

Cây có 12 nút. Nếu thử cho hết, thuật toán ghi nhận 4 kết quả, ứng với **2** chu trình khác nhau:

- 0, 1, 3, 4, 2, 0 và chiều ngược lại 0, 2, 4, 3, 1, 0.
- 0, 1, 4, 3, 2, 0 và chiều ngược lại 0, 2, 3, 4, 1, 0.

### Cài đặt bằng C#

Dùng ma trận kề như ở [chủ đề 05](../05-adjacency-matrix/), để kiểm tra hai đỉnh có kề nhau trong O(1):

```csharp
class HamiltonFinder
{
    private readonly int[,] a;
    private readonly int n;
    private readonly int[] x;
    private readonly bool[] visited;

    public HamiltonFinder(int[,] matrix)
    {
        a = matrix;
        n = a.GetLength(0);
        x = new int[n];
        visited = new bool[n];
    }

    // Trả về null nếu không có chu trình Hamilton
    public int[] FindCycle()
    {
        return n >= 3 && Start(0, true) ? x : null;
    }

    // Trả về null nếu không có đường đi Hamilton
    public int[] FindPath()
    {
        for (int s = 0; s < n; s++)
            if (Start(s, false)) return x;
        return null;
    }

    private bool Start(int s, bool cycle)
    {
        Array.Fill(visited, false);
        x[0] = s;
        visited[s] = true;
        return Try(1, cycle);
    }

    // Trả về true nếu đã tìm được, để các lời gọi bên ngoài dừng ngay
    private bool Try(int k, bool cycle)
    {
        if (k == n) return !cycle || a[x[n - 1], x[0]] != 0;
        for (int v = 0; v < n; v++)
        {
            if (visited[v] || a[x[k - 1], v] == 0) continue;
            x[k] = v;
            visited[v] = true;
            if (Try(k + 1, cycle)) return true;
            visited[v] = false;              // quay lui
        }
        return false;
    }
}
```

Không cần xóa x[k] khi quay lui, vì giá trị mới sẽ ghi đè lên. Riêng `visited[v]` thì bắt buộc phải trả lại.

Điều kiện `n >= 3` là cần thiết với đồ thị vô hướng: với 2 đỉnh kề nhau, đi 0, 1 rồi về 0 sẽ dùng một cạnh hai lần.

### Câu hỏi tự kiểm tra

1. Vì sao khi tìm chu trình chỉ cần thử một đỉnh bắt đầu, còn khi tìm đường đi phải thử mọi đỉnh?
2. Trong ví dụ, nếu bỏ dòng `visited[v] = false` thì thuật toán có tìm được chu trình không?
3. Áp dụng cách cắt nhánh "giữ đường về" cho ví dụ với s = 0. Nhánh nào được dừng sớm?
4. Với K₂,₃, nên chạy quay lui hay dùng điều kiện cần ở chủ đề 26?

<details>
<summary>Đáp án</summary>

1. Chu trình Hamilton qua mọi đỉnh, nên có thể xem bất kỳ đỉnh nào là đỉnh đầu. Đường đi thì có hai đầu cố định: với hai tam giác chung một đỉnh, không có đường đi Hamilton nào bắt đầu từ đỉnh chung đó.
2. Không. Sau lần thử 0, 1, 2, 3, 4, cả 5 đỉnh đều giữ dấu đã viếng thăm, nên không còn đỉnh nào để thử tiếp.
3. Các đỉnh kề với 0 là 1 và 2. Ở nhánh 0, 1, 2 thì cả hai đã viếng thăm mà mới có 3 đỉnh, nên dừng ngay, không cần thử 3 và 4. Ở nhánh 0, 1, 3, 2 cũng vậy.
4. Dùng điều kiện cần. Bỏ hai đỉnh 0 và 1 thì còn 3 thành phần, kết luận được ngay. Quay lui phải thử hết mọi khả năng, và với Kₙ,ₙ₊₁ khi n lớn thì không thể chờ được.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Cây tìm kiếm bên phải được viết dần theo từng bước: chữ xanh dương là các nút đang có trong X, chữ xám là các nút đã bỏ.

- **Đồ thị hình ngôi nhà:** ví dụ trong bài. Chọn "Tìm tất cả" rồi bấm vào từng kết quả ở bước cuối để xem.
- **K₂,₃:** không có chu trình nhưng có đường đi. Đổi đỉnh bắt đầu để thấy có đỉnh bắt đầu được, có đỉnh thì không.
- Ghi chú x₀, x₁, … bên cạnh đỉnh là vị trí của đỉnh trong X.
- Các đỉnh kề được thử theo nhãn tăng dần, demo không dùng cách cắt nhánh nào.
- Với đồ thị lớn tự nhập, demo dừng sau 3000 bước.
