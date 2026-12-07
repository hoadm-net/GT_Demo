# Đồ thị có trọng số & bài toán đường đi ngắn nhất

## Khái niệm

**Đồ thị có trọng số** là đồ thị mà mỗi cạnh (u, v) được gán một số thực **w(u, v)**, gọi là trọng số. Tùy bài toán, trọng số có thể là độ dài, thời gian, chi phí, và có thể âm.

**Trọng số của đường đi** là tổng trọng số các cạnh trên đường đi đó:

```
w(x₀, x₁, …, xₖ) = w(x₀, x₁) + w(x₁, x₂) + … + w(xₖ₋₁, xₖ)
```

**Đường đi ngắn nhất** từ u đến v là đường đi có trọng số **nhỏ nhất**. Trọng số đó gọi là **khoảng cách** từ u đến v, ký hiệu **δ(u, v)**. Nếu không có đường đi thì δ(u, v) = ∞.

Từ chủ đề này trở đi, "ngắn nhất" nghĩa là **tổng trọng số nhỏ nhất**, không phải ít cạnh nhất như ở [chủ đề 09](../09-bfs-tree-and-shortest-path/). Hai khái niệm trùng nhau khi mọi cạnh có cùng một trọng số dương.

## Giải thích chi tiết

### Ít cạnh nhất chưa chắc là ngắn nhất

![Đồ thị có trọng số và cây đường đi ngắn nhất](./weighted-graph.svg)

Xét đường đi từ 0 đến 1 trong hình:

- 0 → 1 có 1 cạnh, trọng số 4.
- 0 → 2 → 1 có 2 cạnh, trọng số 2 + 1 = **3**.

BFS chọn đường thứ nhất, nhưng đường thứ hai mới là ngắn nhất. Vì vậy cần những thuật toán khác.

### Các dạng bài toán

| Dạng | Cần tìm | Cách giải thường dùng |
|---|---|---|
| **Một nguồn** | Từ s đến mọi đỉnh | Dijkstra, Bellman–Ford |
| **Một cặp đỉnh** | Từ s đến t | Giải bài toán một nguồn từ s, có thể dừng sớm khi đã chắc chắn về t |
| **Một đích** | Từ mọi đỉnh đến t | Đảo chiều các cung, rồi giải bài toán một nguồn từ t |
| **Mọi cặp đỉnh** | Từ mọi u đến mọi v | Floyd–Warshall, hoặc chạy thuật toán một nguồn từ từng đỉnh |

Với bài toán một cặp đỉnh, chưa có thuật toán nào nhanh hơn hẳn trong **trường hợp xấu nhất** so với giải cả bài toán một nguồn. Vì vậy môn học tập trung vào dạng một nguồn và mọi cặp đỉnh.

### Trọng số âm và chu trình âm

![Cạnh âm và chu trình âm](./negative-weights.svg)

- **Cạnh âm** (hình trái) không làm bài toán mất ý nghĩa. Đường ngắn nhất từ s đến b là s → a → b, có trọng số 5 + (–4) = 1, nhỏ hơn cạnh trực tiếp s → b có trọng số 2.
- **Chu trình âm** (hình phải) là chu trình có tổng trọng số âm. Mỗi lần đi thêm một vòng, tổng trọng số lại giảm thêm 2, nên **không tồn tại** đường đi ngắn nhất. Ta viết δ = –∞ cho mọi đỉnh đến được từ chu trình đó, kể cả t.

Chu trình âm chỉ gây ảnh hưởng nếu **đến được từ s**. Chu trình âm nằm ở nơi s không đến được thì không thay đổi kết quả.

**Đồ thị vô hướng:** chỉ một cạnh âm {u, v} đã đủ gây vấn đề, vì có thể đi qua lại u, v, u, v, … để giảm tổng trọng số mãi. Do đó với đồ thị vô hướng, các thuật toán trong môn học đều yêu cầu trọng số không âm.

### Ba tính chất quan trọng

Giả sử không có chu trình âm đến được từ s.

**1. Luôn có đường đi ngắn nhất không lặp đỉnh.** Nếu đường đi có chứa chu trình, bỏ chu trình đó đi không làm tổng trọng số tăng. Do đó chỉ cần xét các đường đi có tối đa **n – 1 cạnh**. Bellman–Ford dựa vào điều này.

**2. Mỗi đoạn của đường đi ngắn nhất cũng là đường đi ngắn nhất.** Giả sử đường ngắn nhất từ s đến t đi qua x rồi y. Nếu có đường từ x đến y ngắn hơn đoạn đang dùng, thay vào sẽ được đường từ s đến t ngắn hơn, mâu thuẫn. Nhờ đó ta có thể dựng lời giải lớn từ các lời giải nhỏ.

**3. Bất đẳng thức tam giác.** Với mọi cạnh (u, v): δ(s, v) ≤ δ(s, u) + w(u, v). Lý do là đi đến u bằng đường ngắn nhất rồi qua cạnh (u, v) cũng là **một** cách để đến v.

### Phép nới lỏng (relaxation)

Cả Dijkstra và Bellman–Ford đều dựa trên cùng một thao tác. Ta lưu:

- **dist[v]**: trọng số nhỏ nhất **đã biết** của đường đi từ s đến v. Ban đầu dist[s] = 0, các đỉnh khác bằng ∞.
- **parent[v]**: đỉnh đứng ngay trước v trên đường đi đó.

**Nới lỏng cạnh (u, v)** là kiểm tra xem đi qua u có giúp đến v ngắn hơn không:

```
Relax(u, v)
    if dist[u] + w(u, v) < dist[v]
        dist[v] = dist[u] + w(u, v)
        parent[v] = u
```

Trong suốt quá trình nới lỏng, luôn có **dist[v] ≥ δ(s, v)**, vì mỗi giá trị hữu hạn của dist[v] đều là trọng số của một đường đi có thật. Thuật toán chỉ cần nới lỏng đủ để dist giảm xuống đúng bằng δ. Các thuật toán khác nhau ở **thứ tự và số lần** nới lỏng các cạnh.

### Cây đường đi ngắn nhất

Khi thuật toán kết thúc, các cạnh (parent[v], v) tạo thành **cây đường đi ngắn nhất** gốc s, là các cạnh xanh lá trong hình đầu tiên. Đường đi từ s đến v trên cây là một đường đi ngắn nhất. Muốn lấy đường đi, ta lần ngược parent từ v về s, giống như với BFS.

### Chọn thuật toán nào?

| Thuật toán | Dạng bài toán | Điều kiện về trọng số | Thời gian | Học ở |
|---|---|---|---|---|
| BFS | Một nguồn | Mọi cạnh có cùng trọng số dương | O(n + m) | Chủ đề 09 |
| Dijkstra | Một nguồn | Không âm | O(n²), hoặc O((n + m) log n) với hàng đợi ưu tiên | Chủ đề 16 |
| Bellman–Ford | Một nguồn | Cho phép âm, phát hiện được chu trình âm | O(n · m) | Chủ đề 18 |
| Floyd–Warshall | Mọi cặp đỉnh | Cho phép âm, phát hiện được chu trình âm | O(n³) | Chủ đề 19 |

## Ví dụ

### Khoảng cách từ đỉnh 0

Đồ thị trong hình đầu tiên có các cung kèm trọng số: (0, 1): 4, (0, 2): 2, (2, 1): 1, (1, 3): 5, (2, 3): 8, (2, 4): 7, (3, 4): 2, (3, 5): 6, (4, 5): 3.

| v | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| δ(0, v) | 0 | 3 | 2 | 8 | 9 | 12 |
| parent | – | 2 | 0 | 1 | 2 | 4 |

Ví dụ với đỉnh 5: parent[5] = 4, parent[4] = 2, parent[2] = 0. Đường ngắn nhất là 0 → 2 → 4 → 5, trọng số 2 + 7 + 3 = 12.

### Nới lỏng vài cạnh đầu tiên

| Cạnh | Kiểm tra | Kết quả |
|---|---|---|
| (0, 1) | 0 + 4 < ∞ | dist[1] = 4, parent[1] = 0 |
| (0, 2) | 0 + 2 < ∞ | dist[2] = 2, parent[2] = 0 |
| (2, 1) | 2 + 1 < 4 | dist[1] = 3, parent[1] = 2 |
| (1, 3) | 3 + 5 < ∞ | dist[3] = 8, parent[3] = 1 |
| (2, 3) | 2 + 8 < 8 sai | Không đổi |

Nếu nới lỏng (1, 3) **trước** (2, 1) thì dist[3] = 4 + 5 = 9, và phải nới lỏng (1, 3) thêm một lần nữa mới được 8. Đây là lý do thứ tự nới lỏng rất quan trọng.

### Cài đặt bằng C#

Phép nới lỏng với INF = `int.MaxValue / 2`, như ở [chủ đề 05](../05-adjacency-matrix/):

```csharp
const int INF = int.MaxValue / 2;

// Trả về true nếu dist[v] giảm
static bool Relax(int u, int v, int w, int[] dist, int[] parent)
{
    if (dist[u] == INF) return false;      // chưa đến được u
    if (dist[u] + w >= dist[v]) return false;
    dist[v] = dist[u] + w;
    parent[v] = u;
    return true;
}
```

Dòng kiểm tra `dist[u] == INF` cần thiết khi có trọng số âm. Nếu thiếu, INF + w có thể nhỏ hơn INF, khiến một đỉnh chưa đến được bị xem là đã đến được.

### Câu hỏi tự kiểm tra

1. Trong hình đầu tiên, 0 → 2 → 1 → 3 là đường ngắn nhất từ 0 đến 3. Không cần tính lại, có thể kết luận gì về đường 2 → 1 → 3?
2. Nếu cộng thêm 10 vào trọng số của **mọi** cạnh, đường đi ngắn nhất có thay đổi không?
3. Nếu nhân trọng số của mọi cạnh với 10 thì sao?
4. Vì sao không tìm đường ngắn nhất bằng cách liệt kê tất cả các đường đi đơn?

<details>
<summary>Đáp án</summary>

1. Đó là đường ngắn nhất từ 2 đến 3, theo tính chất 2. Trọng số là 6.
2. Có thể thay đổi, vì đường có nhiều cạnh bị cộng thêm nhiều hơn. Trong hình, đường từ 0 đến 1 qua 2 tăng từ 3 lên 23, còn cạnh trực tiếp chỉ tăng từ 4 lên 14. Do đó không thể khử trọng số âm bằng cách cộng một hằng số.
3. Không thay đổi, vì trọng số của mọi đường đi đều được nhân với 10.
4. Số đường đi đơn có thể tăng theo giai thừa của số đỉnh. Với đồ thị đầy đủ 20 đỉnh, số đường đi đơn giữa hai đỉnh đã vượt quá 10¹⁶.

</details>
