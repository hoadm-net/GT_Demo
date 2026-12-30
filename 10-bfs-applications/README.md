# Ứng dụng BFS: thành phần liên thông, đồ thị hai phía, mê cung

## Khái niệm

Nhiều bài toán trông rất khác nhau nhưng đều giải được bằng [BFS](../08-breadth-first-search/) với vài thay đổi nhỏ. Chủ đề này xét ba bài toán:

| Bài toán | Thay đổi so với BFS cơ bản | Demo |
|---|---|---|
| Tìm các **thành phần liên thông** | Chạy lại BFS từ mỗi đỉnh chưa được viếng thăm, ghi số hiệu thành phần | [components.html](./components.html) |
| Kiểm tra **đồ thị hai phía** | Thay mảng visited bằng mảng màu, kiểm tra hai đầu của mỗi cạnh | [bipartite.html](./bipartite.html) |
| Tìm đường ngắn nhất trong **mê cung** | Không lưu đồ thị, tính các đỉnh kề trực tiếp từ lưới | [maze.html](./maze.html) |

## Giải thích chi tiết

### 1. Thành phần liên thông

Trong đồ thị vô hướng, một lần BFS từ s viếng thăm đúng các đỉnh thuộc [thành phần liên thông](../02-graph-terminology/) chứa s. Muốn tìm tất cả các thành phần, ta duyệt lần lượt các đỉnh. Gặp đỉnh nào chưa thuộc thành phần nào thì tăng bộ đếm và chạy BFS từ đỉnh đó.

Kết quả là mảng **comp**, trong đó comp[v] là số hiệu thành phần chứa v. Sau khi có mảng này:

- Đồ thị liên thông khi và chỉ khi số thành phần bằng 1.
- Câu hỏi "có đường đi giữa u và v không?" được trả lời trong O(1): so sánh comp[u] với comp[v].

Cách này chỉ đúng cho đồ thị **vô hướng**. Tìm thành phần liên thông **mạnh** của đồ thị có hướng cần thuật toán khác.

### 2. Kiểm tra đồ thị hai phía

Đồ thị là [hai phía](../04-special-graphs/) khi có thể tô các đỉnh bằng 2 màu sao cho hai đỉnh kề nhau luôn khác màu. BFS thử tô như sau:

1. Tô đỉnh bắt đầu màu 1.
2. Khi xử lý u, mỗi đỉnh kề v chưa có màu được tô màu **ngược** với u. Nếu dùng hai màu 1 và 2 thì màu ngược là 3 – color[u].
3. Nếu v đã có màu và **cùng màu** với u thì đồ thị không phải là hai phía.

Cách thử này không bỏ sót trường hợp nào: khi đã chọn màu cho đỉnh bắt đầu, màu của mọi đỉnh khác trong cùng thành phần là **bắt buộc**. Nếu gặp mâu thuẫn thì không còn cách tô nào khác.

Đồ thị có thể không liên thông, nên phải chạy BFS cho **mọi** thành phần. Chỉ cần một thành phần không tô được thì cả đồ thị không phải là hai phía.

### 3. Đường ngắn nhất trong mê cung

Cho lưới ô vuông gồm ô trống và tường. Mỗi bước đi sang một ô trống chung cạnh. Tìm số bước ít nhất từ S đến T.

Mô hình hóa thành đồ thị:

- **Đỉnh:** mỗi ô trống.
- **Cạnh:** nối hai ô trống chung cạnh.

Mỗi bước đi tốn như nhau, nên đây đúng là bài toán [đường đi ít cạnh nhất](../09-bfs-tree-and-shortest-path/).

Điểm mới là **không cần dựng ma trận kề hay danh sách kề**. Từ ô (r, c), các ô kề được tính trực tiếp bằng cách cộng thêm (–1, 0), (0, 1), (1, 0), (0, –1), rồi loại bỏ các ô nằm ngoài lưới hoặc là tường. Đồ thị như vậy gọi là **đồ thị ẩn** (implicit graph).

Cách nghĩ này áp dụng được cho nhiều bài toán không có sẵn bản đồ: mỗi **trạng thái** là một đỉnh, mỗi **thao tác** là một cạnh. Ví dụ, bài toán đong nước có trạng thái là lượng nước trong hai bình, còn trò chơi xếp số 8 ô có trạng thái là cách sắp xếp các ô.

## Độ phức tạp

| Bài toán | Thời gian | Bộ nhớ phụ |
|---|---|---|
| Thành phần liên thông (danh sách kề) | O(n + m) | O(n) |
| Kiểm tra hai phía (danh sách kề) | O(n + m) | O(n) |
| Mê cung R dòng, C cột | O(R · C) | O(R · C) |

- Tìm thành phần liên thông gọi BFS nhiều lần nhưng vẫn chỉ tốn O(n + m), vì mỗi đỉnh vào hàng đợi đúng một lần trong **toàn bộ** quá trình.
- Mê cung có tối đa R · C đỉnh, mỗi đỉnh có tối đa 4 đỉnh kề, nên n + m vẫn là O(R · C).

## Ví dụ

### Thành phần liên thông

V = {0, …, 7}, các cạnh: 0–1, 0–2, 1–2, 1–3, 4–5, 4–6 (đồ thị mẫu đầu tiên trong demo).

| v | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| comp | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |

BFS được gọi 3 lần, từ các đỉnh 0, 4 và 7.

```csharp
static (int Count, int[] Comp) ConnectedComponents(List<int>[] adj)
{
    int n = adj.Length;
    int[] comp = new int[n];             // 0: chưa thuộc thành phần nào
    int count = 0;
    Queue<int> queue = new Queue<int>();

    for (int s = 0; s < n; s++)
    {
        if (comp[s] != 0) continue;
        count++;
        comp[s] = count;
        queue.Enqueue(s);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            foreach (int v in adj[u])
            {
                if (comp[v] == 0)
                {
                    comp[v] = count;
                    queue.Enqueue(v);
                }
            }
        }
    }
    return (count, comp);
}
```

### Kiểm tra hai phía

Đồ thị có các cạnh 0–1, 1–2, 1–5, 2–3, 3–4, 4–5 (đồ thị mẫu thứ hai trong demo). Chạy từ đỉnh 0:

| Lấy ra | Tô màu | Ghi chú |
|---|---|---|
| (bắt đầu) | 0: màu 1 | |
| 0 | 1: màu 2 | |
| 1 | 2: màu 1, 5: màu 1 | 0 có màu 1, hợp lệ |
| 2 | 3: màu 2 | 1 có màu 2, hợp lệ |
| 5 | 4: màu 2 | 1 có màu 2, hợp lệ |
| 3 | | 2 hợp lệ, nhưng 4 **cùng màu 2** với 3: dừng |

Đồ thị không phải là hai phía, vì có chu trình 1, 2, 3, 4, 5, 1 độ dài 5.

```csharp
static bool IsBipartite(List<int>[] adj)
{
    int n = adj.Length;
    int[] color = new int[n];            // 0: chưa tô, 1 và 2: hai màu
    Queue<int> queue = new Queue<int>();

    for (int s = 0; s < n; s++)
    {
        if (color[s] != 0) continue;
        color[s] = 1;
        queue.Enqueue(s);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            foreach (int v in adj[u])
            {
                if (color[v] == 0)
                {
                    color[v] = 3 - color[u];
                    queue.Enqueue(v);
                }
                else if (color[v] == color[u])
                {
                    return false;
                }
            }
        }
    }
    return true;
}
```

### Mê cung

Ký hiệu `#` là tường, `.` là ô trống. Bên phải là dist của từng ô:

```
S . . #        0  1  2  #
# # . .        #  #  3  4
T . . #        6  5  4  #
```

Đường ngắn nhất từ S đến T có 6 bước.

```csharp
// Trả về số bước ít nhất từ S đến T, hoặc -1 nếu không có đường đi
static int ShortestPath(string[] maze, (int R, int C) start, (int R, int C) target)
{
    int rows = maze.Length, cols = maze[0].Length;
    int[] dr = { -1, 0, 1, 0 };          // trên, phải, dưới, trái
    int[] dc = { 0, 1, 0, -1 };

    int[,] dist = new int[rows, cols];
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            dist[r, c] = -1;

    Queue<(int R, int C)> queue = new Queue<(int R, int C)>();
    dist[start.R, start.C] = 0;
    queue.Enqueue(start);
    while (queue.Count > 0)
    {
        var (r, c) = queue.Dequeue();
        if ((r, c) == target) return dist[r, c];
        for (int k = 0; k < 4; k++)
        {
            int r2 = r + dr[k], c2 = c + dc[k];
            // Phải kiểm tra trong lưới trước khi truy cập maze[r2][c2]
            if (r2 < 0 || r2 >= rows || c2 < 0 || c2 >= cols) continue;
            if (maze[r2][c2] == '#' || dist[r2, c2] != -1) continue;
            dist[r2, c2] = dist[r, c] + 1;
            queue.Enqueue((r2, c2));
        }
    }
    return -1;
}
```

### Câu hỏi tự kiểm tra

1. Đồ thị vô hướng có 10 đỉnh và 3 thành phần liên thông. Cần thêm ít nhất bao nhiêu cạnh để đồ thị liên thông?
2. Một lớp cần chia thành hai nhóm sao cho hai người không hợp nhau thì ở khác nhóm. Bài toán này tương ứng với bài toán nào ở trên?
3. Nếu trong mê cung được đi cả theo đường chéo, cần sửa code ở đâu?
4. Nếu đi vào một số ô tốn 5 bước thay vì 1, BFS như trên còn đúng không?

<details>
<summary>Đáp án</summary>

1. 2 cạnh. Mỗi cạnh thêm vào nối được nhiều nhất hai thành phần, nên giảm số thành phần nhiều nhất 1.
2. Kiểm tra đồ thị hai phía: mỗi người là một đỉnh, mỗi cặp không hợp nhau là một cạnh, hai màu là hai nhóm.
3. Thêm 4 hướng chéo vào `dr` và `dc`, đồng thời đổi giới hạn vòng lặp từ 4 thành 8.
4. Không, vì các cạnh không còn cùng chi phí. Khi đó cần thuật toán Dijkstra ở tuần 5.

</details>

## Demo

Mở trực tiếp bằng trình duyệt:

- [components.html](./components.html): mỗi thành phần được tô một màu. Thử đồ thị "Các thành phần xen kẽ nhau" để thấy số hiệu đỉnh không cho biết đỉnh thuộc thành phần nào.
- [bipartite.html](./bipartite.html): tô hai màu từng bước. Nếu không tô được, demo chỉ ra một chu trình độ dài lẻ.
- [maze.html](./maze.html): bấm vào các ô để đặt hoặc xóa tường, đổi vị trí S và T. Thử mê cung "Ít tường" để thấy BFS lan đều ra xung quanh, như gợn sóng trên mặt nước.
