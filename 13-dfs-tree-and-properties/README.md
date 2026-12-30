# Cây DFS & tính chất

## Khái niệm

Khi chạy [DFS](../11-dfs-recursive/), các cạnh (pre[v], v) tạo thành **cây DFS**. Nếu đồ thị có những đỉnh không đến được từ đỉnh bắt đầu, ta chạy lại DFS từ một đỉnh chưa viếng thăm. Khi đó ta thu được nhiều cây, gọi chung là **rừng DFS**.

Trên cây DFS, u là **tổ tiên** của v (và v là **con cháu** của u) nếu u nằm trên đường đi từ gốc đến v. Trong tài liệu này, tổ tiên của v không tính chính v.

Để khai thác cấu trúc của cây, ta ghi lại hai **thời điểm** cho mỗi đỉnh u:

- **d[u]** (discovery time): thời điểm DFS(u) bắt đầu.
- **f[u]** (finish time): thời điểm DFS(u) kết thúc.

## Giải thích chi tiết

### Tính d và f

Dùng một bộ đếm time, ban đầu bằng 0. Mỗi khi một lời gọi **bắt đầu** hoặc **kết thúc**, tăng time thêm 1 rồi ghi lại.

```
DFS(u)
    time = time + 1; d[u] = time
    for each đỉnh v kề với u
        if v chưa viếng thăm: pre[v] = u; DFS(v)
    time = time + 1; f[u] = time
```

Với n đỉnh, các giá trị d và f là các số từ 1 đến 2n, mỗi số dùng đúng một lần. Ta luôn có d[u] < f[u].

### Tính chất 1: các khoảng thời gian lồng nhau hoặc rời nhau

Với hai đỉnh u, v bất kỳ, chỉ có thể xảy ra một trong ba trường hợp:

| Quan hệ giữa [d[u], f[u]] và [d[v], f[v]] | Ý nghĩa |
|---|---|
| Khoảng của v nằm trong khoảng của u | u là tổ tiên của v |
| Khoảng của u nằm trong khoảng của v | v là tổ tiên của u |
| Hai khoảng rời nhau | Không đỉnh nào là tổ tiên của đỉnh kia |

Hai khoảng **không bao giờ giao nhau một phần**. Lý do: nếu v được bắt đầu trong khi DFS(u) chưa kết thúc, lời gọi DFS(v) nằm phía trên DFS(u) trong ngăn xếp, nên phải kết thúc trước.

Tính chất này còn gọi là **định lý dấu ngoặc**. Nếu viết "(u" khi bắt đầu u và "u)" khi kết thúc u, ta luôn được một dãy ngoặc đúng.

**Ứng dụng:** sau một lần DFS, câu hỏi "u có phải là tổ tiên của v không?" được trả lời trong O(1) bằng cách kiểm tra d[u] < d[v] và f[v] < f[u].

### Tính chất 2: số đỉnh của cây con

Trong khoảng [d[u], f[u]], mỗi đỉnh thuộc cây con gốc u đóng góp đúng hai thời điểm. Vì vậy cây con gốc u, kể cả u, có số đỉnh là:

```
(f[u] – d[u] + 1) / 2
```

### Tính chất 3: đường đi gồm các đỉnh chưa viếng thăm

v là con cháu của u trong rừng DFS **khi và chỉ khi** tại thời điểm DFS(u) sắp bắt đầu, có đường đi từ u đến v chỉ gồm các đỉnh chưa viếng thăm (kể cả u và v).

Nói cách khác, DFS(u) không kết thúc khi chưa viếng thăm hết những đỉnh có thể đến từ u mà không phải đi qua đỉnh đã viếng thăm.

### Tính chất 4: cạnh ngoài cây của đồ thị vô hướng

Trong đồ thị **vô hướng**, mọi cạnh không thuộc rừng DFS đều nối một đỉnh với **tổ tiên** của nó. Không có cạnh nào nối hai nhánh khác nhau.

**Chứng minh.** Xét cạnh {u, v} và giả sử u được viếng thăm trước. Vì v kề với u, DFS(u) không thể kết thúc khi v chưa được viếng thăm. Do đó v được bắt đầu trong khi DFS(u) chưa kết thúc, và theo tính chất 1, u là tổ tiên của v.

**Hệ quả:** đồ thị vô hướng có chu trình khi và chỉ khi có cạnh không thuộc rừng DFS.

Với đồ thị **có hướng**, tính chất này không còn đúng: cung có thể nối hai nhánh, thậm chí hai cây khác nhau. Chủ đề 14 phân loại chi tiết các cung này.

### So sánh với cây BFS

| | [Cây BFS](../09-bfs-tree-and-shortest-path/) | Cây DFS |
|---|---|---|
| Hình dạng | Thường thấp và rộng | Thường cao và hẹp |
| Đường đi từ gốc đến v | Ít cạnh nhất | Không bảo đảm ít cạnh nhất |
| Cạnh ngoài cây (đồ thị vô hướng) | Nối hai đỉnh cùng lớp hoặc ở hai lớp liên tiếp | Nối một đỉnh với tổ tiên của nó |

## Độ phức tạp

| Công việc | Thời gian |
|---|---|
| DFS toàn bộ đồ thị, tính d và f (danh sách kề) | O(n + m) |
| Kiểm tra u có phải là tổ tiên của v | O(1) |
| Tính số đỉnh của cây con gốc u | O(1) |

## Ví dụ

Đồ thị vô hướng có các cạnh 0–1, 0–5, 0–7, 1–2, 1–3, 1–4, 3–4, 5–6, 5–7 (đồ thị mẫu đầu tiên trong demo). Chạy DFS từ 0, xét các đỉnh kề tăng dần:

| u | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| pre | – | 0 | 1 | 1 | 3 | 0 | 5 | 5 |
| d | 1 | 2 | 3 | 5 | 6 | 10 | 11 | 13 |
| f | 16 | 9 | 4 | 8 | 7 | 15 | 12 | 14 |

Cây DFS:

```
          0
        /   \
       1     5
      / \   / \
     2   3 6   7
         |
         4
```

Dãy ngoặc: `(0 (1 (2 2) (3 (4 4) 3) 1) (5 (6 6) (7 7) 5) 0)`

- Khoảng của 4 là [6, 7], nằm trong khoảng của 1 là [2, 9], nên 1 là tổ tiên của 4.
- Khoảng của 3 là [5, 8], khoảng của 6 là [11, 12]. Hai khoảng rời nhau, nên không đỉnh nào là tổ tiên của đỉnh kia.
- Cây con gốc 1 có (9 – 2 + 1) / 2 = 4 đỉnh: 1, 2, 3, 4.
- Hai cạnh ngoài cây là 1–4 và 0–7. Cả hai đều nối một đỉnh với tổ tiên của nó.

### Cài đặt bằng C#

```csharp
class DFSForest
{
    private readonly List<int>[] adj;
    private int time = 0;
    public int[] D, F, Pre;           // D[u] = 0 nghĩa là u chưa được viếng thăm

    public DFSForest(List<int>[] adj)
    {
        this.adj = adj;
        int n = adj.Length;
        D = new int[n];
        F = new int[n];
        Pre = new int[n];
        Array.Fill(Pre, -1);
        for (int s = 0; s < n; s++)
            if (D[s] == 0) Visit(s);
    }

    private void Visit(int u)
    {
        D[u] = ++time;
        foreach (int v in adj[u])
        {
            if (D[v] == 0)
            {
                Pre[v] = u;
                Visit(v);
            }
        }
        F[u] = ++time;
    }

    public bool IsAncestor(int u, int v) => D[u] < D[v] && F[v] < F[u];

    public int SubtreeSize(int u) => (F[u] - D[u] + 1) / 2;
}
```

### Câu hỏi tự kiểm tra

1. Có thể có hai đỉnh với khoảng thời gian [3, 8] và [5, 10] trong cùng một lần DFS không?
2. Đỉnh u có d[u] = 7 và f[u] = 8. Đỉnh u nằm ở đâu trên cây DFS?
3. Đồ thị vô hướng liên thông có 10 đỉnh và 12 cạnh. Có bao nhiêu cạnh nằm ngoài cây DFS? Đồ thị có chu trình không?
4. Trong ví dụ trên, gốc 0 có hai con là 1 và 5. Nếu xóa đỉnh 0, đồ thị có còn liên thông không?

<details>
<summary>Đáp án</summary>

1. Không. Hai khoảng này giao nhau một phần, trái với tính chất 1.
2. u là lá, vì cây con gốc u chỉ có (8 – 7 + 1) / 2 = 1 đỉnh.
3. Cây DFS có 9 cạnh, nên có 12 – 9 = 3 cạnh ngoài cây. Đồ thị có chu trình.
4. Không. Theo tính chất 4, không có cạnh nào nối nhánh của 1 với nhánh của 5, nên hai nhánh tách rời khi xóa 0. Nói cách khác, 0 là đỉnh khớp. Lập luận này đúng với mọi gốc có từ hai con trở lên.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Mỗi bước là một thời điểm: một đỉnh bắt đầu hoặc kết thúc.

- **Biểu đồ khoảng thời gian:** mỗi đỉnh một thanh từ d đến f. Các thanh luôn lồng nhau hoặc rời nhau.
- **Vẽ theo cây DFS:** đưa gốc lên trên cùng. Các cạnh ngoài cây được vẽ màu xám. Với đồ thị vô hướng, chúng luôn nối một đỉnh với tổ tiên của nó.
- **So sánh hai đỉnh:** chọn u và v để xem quan hệ của chúng dựa vào d và f.
