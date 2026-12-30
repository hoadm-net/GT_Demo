# Thuật toán Floyd–Warshall

## Khái niệm

**Thuật toán Floyd–Warshall** tìm đường đi ngắn nhất giữa **mọi cặp đỉnh**, cho phép trọng số âm. Thuật toán làm việc trực tiếp trên [ma trận trọng số](../05-adjacency-matrix/) và phát hiện được chu trình âm.

Ý tưởng là **quy hoạch động** theo tập đỉnh trung gian. **Đỉnh trung gian** của một đường đi là các đỉnh nằm giữa, không kể đỉnh đầu và đỉnh cuối. Ban đầu chỉ cho đi trực tiếp bằng một cạnh, sau đó lần lượt cho phép đi qua thêm đỉnh 0, đỉnh 1, …, đỉnh n – 1.

## Giải thích chi tiết

### Công thức

Gọi D⁽ᵏ⁾[i][j] là trọng số của đường đi ngắn nhất từ i đến j mà các đỉnh trung gian chỉ thuộc **k đỉnh đầu tiên** {0, 1, …, k – 1}.

- D⁽⁰⁾ không cho phép đỉnh trung gian nào, nên D⁽⁰⁾ chính là ma trận trọng số: 0 trên đường chéo, w(i, j) nếu có cạnh, ngược lại ∞.
- D⁽ⁿ⁾ cho phép mọi đỉnh làm trung gian, nên D⁽ⁿ⁾[i][j] = δ(i, j).

Khi cho phép thêm đỉnh k, đường ngắn nhất từ i đến j có hai khả năng:

1. **Không đi qua k:** trọng số vẫn là D⁽ᵏ⁾[i][j].
2. **Có đi qua k:** gồm đoạn từ i đến k và đoạn từ k đến j. Cả hai đoạn chỉ dùng các đỉnh trung gian trước k, nên trọng số là D⁽ᵏ⁾[i][k] + D⁽ᵏ⁾[k][j].

```
D⁽ᵏ⁺¹⁾[i][j] = min( D⁽ᵏ⁾[i][j],  D⁽ᵏ⁾[i][k] + D⁽ᵏ⁾[k][j] )
```

Lập luận này cần giả thiết không có chu trình âm, để luôn có đường ngắn nhất chỉ đi qua k một lần.

### Thuật toán

```
FloydWarshall(W)
    D = W
    pre[i][j] = i với mọi i, j
    for each k
        for each i
            for each j
                if D[i][k] + D[k][j] < D[i][j]
                    D[i][j] = D[i][k] + D[k][j]
                    pre[i][j] = pre[k][j]
        if có D[i][i] < 0: return false   // chu trình âm
    return true
```

### Vì sao chỉ cần một ma trận?

Công thức tính D⁽ᵏ⁺¹⁾ từ D⁽ᵏ⁾, nhưng thuật toán ghi đè ngay lên cùng một ma trận. Cách này vẫn đúng vì vòng k chỉ đọc thêm **dòng k** và **cột k**, và hai phần này **không đổi** trong vòng k. Chẳng hạn với dòng k:

```
D[k][k] + D[k][j] = 0 + D[k][j] = D[k][j]   →  không nhỏ hơn, không cập nhật
```

Khi giải tay cũng vậy: ở vòng k, chép lại dòng k và cột k trước, rồi mới tính các ô còn lại.

### Vòng lặp k phải ở ngoài cùng

Đây là lỗi hay gặp nhất. Nếu viết theo thứ tự i, j, k thì mỗi ô D[i][j] được tính xong một lần rồi không xem lại, trong khi các đoạn đường nó cần có thể chưa được tính.

Ví dụ với các cung (0, 3): 1, (3, 2): 1, (2, 1): 1. Đường duy nhất từ 0 đến 1 là 0 → 3 → 2 → 1, trọng số 3. Với thứ tự i, j, k sai, ô D[0][1] được tính đầu tiên:

- Qua 2: cần D[0][2], lúc này vẫn là ∞.
- Qua 3: cần D[3][1], lúc này vẫn là ∞.

Vậy D[0][1] = ∞ và không bao giờ được sửa lại. Hai vòng lặp i và j bên trong thì đổi chỗ cho nhau được.

### Lấy ra đường đi

**pre[i][j]** là đỉnh đứng **ngay trước j** trên đường ngắn nhất từ i đến j. Lúc khởi tạo, đường từ i đến j chỉ là cạnh (i, j), nên pre[i][j] = i. Khi đường từ i đến j đổi sang đi qua k, đoạn cuối của nó chính là đường từ k đến j, nên pre[i][j] = pre[k][j].

Muốn có đường đi từ i đến j, lần ngược từ j về i theo **dòng i** của ma trận pre, rồi đảo ngược kết quả:

```
Path(i, j)
    if D[i][j] = ∞: không có đường đi
    u = j; ghi u
    while u ≠ i
        u = pre[i][u]
        ghi u
    đảo ngược dãy vừa ghi
```

Cách lần ngược này giống với mảng pre ở các chủ đề trước. Điểm khác là mỗi đỉnh nguồn i có một dòng pre riêng.

### Phát hiện chu trình âm

Ban đầu D[i][i] = 0. Nếu có lúc D[i][i] < 0 thì có cách đi từ i về lại i với tổng trọng số âm, tức là đồ thị có **chu trình âm**. Ngược lại, nếu đồ thị có chu trình âm thì chắc chắn sẽ xuất hiện một ô như vậy. Khác với Bellman–Ford, ở đây phát hiện được chu trình âm ở **bất kỳ đâu** trong đồ thị.

Nên kiểm tra ngay sau **mỗi vòng k** và dừng lại. Nếu chạy tiếp, các số âm cộng dồn vào nhau có thể tăng theo hàm mũ và gây tràn số.

## Độ phức tạp

- **Thời gian:** O(n³), không phụ thuộc số cạnh.
- **Bộ nhớ:** O(n²) cho D và pre.

So sánh với việc chạy thuật toán một nguồn từ từng đỉnh:

| Cách làm | Thời gian | Nên dùng khi |
|---|---|---|
| Floyd–Warshall | O(n³) | Đồ thị dày, hoặc n nhỏ (vài trăm đỉnh). Cho phép cạnh âm |
| [Dijkstra](../16-dijkstra/) n lần, hàng đợi ưu tiên | O(n · (n + m) log n) | Đồ thị thưa, trọng số không âm |
| [Bellman–Ford](../18-bellman-ford/) n lần | O(n² · m) | Hầu như không cần, vì không nhanh hơn Floyd–Warshall khi m ≥ n |

## Ví dụ

Đồ thị có hướng 4 đỉnh, các cung kèm trọng số: (0, 1): 3, (0, 3): 7, (1, 0): 8, (1, 2): –2, (2, 0): 5, (2, 3): 1, (3, 0): 2. Chữ đậm là các ô vừa giảm.

**D⁽⁰⁾**, ma trận trọng số:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 3 | ∞ | 7 |
| **1** | 8 | 0 | –2 | ∞ |
| **2** | 5 | ∞ | 0 | 1 |
| **3** | 2 | ∞ | ∞ | 0 |

**D⁽¹⁾**, sau vòng k = 0. Ví dụ D[2][1] = D[2][0] + D[0][1] = 5 + 3 = 8:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 3 | ∞ | 7 |
| **1** | 8 | 0 | –2 | **15** |
| **2** | 5 | **8** | 0 | 1 |
| **3** | 2 | **5** | ∞ | 0 |

**D⁽²⁾**, sau vòng k = 1. Ví dụ D[3][2] = D[3][1] + D[1][2] = 5 + (–2) = 3:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 3 | **1** | 7 |
| **1** | 8 | 0 | –2 | 15 |
| **2** | 5 | 8 | 0 | 1 |
| **3** | 2 | 5 | **3** | 0 |

**D⁽³⁾**, sau vòng k = 2. Ví dụ D[1][3] = D[1][2] + D[2][3] = –2 + 1 = –1:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 3 | 1 | **2** |
| **1** | **3** | 0 | –2 | **–1** |
| **2** | 5 | 8 | 0 | 1 |
| **3** | 2 | 5 | 3 | 0 |

**D⁽⁴⁾**, sau vòng k = 3, là kết quả cuối cùng. Ví dụ D[1][0] = D[1][3] + D[3][0] = –1 + 2 = 1:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 3 | 1 | 2 |
| **1** | **1** | 0 | –2 | –1 |
| **2** | **3** | **6** | 0 | 1 |
| **3** | 2 | 5 | 3 | 0 |

**Ma trận pre** khi kết thúc:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 2 |
| **1** | 3 | 1 | 1 | 2 |
| **2** | 3 | 0 | 2 | 2 |
| **3** | 3 | 0 | 1 | 3 |

Đường đi từ 2 đến 1, lần ngược từ đỉnh đích: pre[2][1] = 0, pre[2][0] = 3, pre[2][3] = 2 là đỉnh đầu nên dừng. Đảo ngược lại, đường đi là **2 → 3 → 0 → 1**, trọng số 1 + 2 + 3 = 6, đúng bằng D[2][1].

### Cài đặt bằng C#

Ma trận `w` được dựng bằng `BuildWeightMatrix` ở [chủ đề 05](../05-adjacency-matrix/):

```csharp
const int INF = int.MaxValue / 2;

// Trả về false nếu đồ thị có chu trình âm
static bool FloydWarshall(int[,] w, out int[,] dist, out int[,] pre)
{
    int n = w.GetLength(0);
    dist = (int[,])w.Clone();
    pre = new int[n, n];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            pre[i, j] = i;

    for (int k = 0; k < n; k++)
    {
        for (int i = 0; i < n; i++)
        {
            if (dist[i, k] == INF) continue;         // không đi từ i đến k được
            for (int j = 0; j < n; j++)
            {
                if (dist[k, j] != INF && dist[i, k] + dist[k, j] < dist[i, j])
                {
                    dist[i, j] = dist[i, k] + dist[k, j];
                    pre[i, j] = pre[k, j];
                }
            }
        }
        for (int i = 0; i < n; i++)
            if (dist[i, i] < 0) return false;
    }
    return true;
}

// Danh sách rỗng nếu không có đường đi. Chỉ gọi khi FloydWarshall trả về true.
static List<int> GetPath(int[,] dist, int[,] pre, int i, int j)
{
    List<int> path = new List<int>();
    if (dist[i, j] == INF) return path;
    int u = j;
    path.Add(u);
    while (u != i)
    {
        u = pre[i, u];                   // lần ngược theo dòng i
        path.Add(u);
    }
    path.Reverse();
    return path;
}
```

Phải kiểm tra `INF` trước khi cộng. Nếu không, INF + (–2) < INF, và một cặp không đến được bị ghi nhầm thành có đường đi rất dài.

### Câu hỏi tự kiểm tra

1. Trong ví dụ, D⁽²⁾[0][3] = 7 có ý nghĩa gì? Vì sao nó lớn hơn kết quả cuối cùng là 2?
2. Dùng ma trận pre, tìm đường đi ngắn nhất từ 1 đến 0.
3. Đồ thị có 1000 đỉnh, 5000 cạnh, trọng số không âm, cần khoảng cách giữa mọi cặp đỉnh. Nên dùng cách nào?
4. Với đồ thị vô hướng có trọng số không âm, ma trận D có gì đặc biệt?

<details>
<summary>Đáp án</summary>

1. Đó là trọng số nhỏ nhất của đường đi từ 0 đến 3 khi chỉ được đi qua các đỉnh trung gian 0 và 1, ở đây là cạnh trực tiếp. Đường ngắn nhất 0 → 1 → 2 → 3 cần đi qua đỉnh 2, đến vòng k = 2 mới được phép.
2. Lần ngược theo dòng 1: pre[1][0] = 3, pre[1][3] = 2, pre[1][2] = 1. Đảo ngược lại, đường đi là 1 → 2 → 3 → 0, trọng số –2 + 1 + 2 = 1.
3. Chạy Dijkstra từ từng đỉnh: khoảng 1000 · 6000 · 10 = 60 triệu thao tác, so với 1000³ = 1 tỉ của Floyd–Warshall.
4. D luôn đối xứng qua đường chéo chính, ở mọi vòng k. Khi giải tay chỉ cần tính một nửa.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Hai ma trận D và pre được cập nhật theo từng bước, đồ thị tô đường đi qua k đang được xét.

- **Một cặp (i, j)** mỗi bước: xem chi tiết từng phép so sánh. Demo bỏ qua các cặp chắc chắn không giảm được: dòng k, cột k, và các cặp có một đoạn bằng ∞.
- **Cả một vòng k** mỗi bước: cho lần lượt các ma trận D⁽⁰⁾, D⁽¹⁾, …, dùng để đối chiếu bài giải tay.
- Bấm vào một ô của ma trận để xem đường đi ngắn nhất của cặp đó.
- Mẫu "Có chu trình âm" cho thấy một ô trên đường chéo trở thành số âm.
