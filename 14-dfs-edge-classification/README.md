# Các loại cung DFS

## Khái niệm

Khi chạy DFS trên đồ thị **có hướng**, mỗi cung (u, v) thuộc đúng một trong bốn loại, tùy theo vị trí của u và v trong [rừng DFS](../13-dfs-tree-and-properties/):

| Loại cung | Ý nghĩa |
|---|---|
| **Cung cây** (tree edge) | v được viếng thăm lần đầu nhờ cung này, tức pre[v] = u |
| **Cung ngược** (back edge) | Đi từ u **lên** tổ tiên v của nó |
| **Cung tới** (forward edge) | Đi từ u **xuống** con cháu v của nó, nhưng không phải cung cây |
| **Cung chéo** (cross edge) | Các cung còn lại: u và v không phải tổ tiên của nhau, có thể thuộc hai cây khác nhau |

Nếu đồ thị có khuyên (u, u), khuyên được xem là cung ngược.

> Tên tiếng Việt chưa thống nhất: có tài liệu gọi cung tới là "cung xuôi" hoặc "cung tiến". Khi đọc sách, nên đối chiếu với tên tiếng Anh.

## Giải thích chi tiết

### Phân loại ngay khi DFS đang chạy

Khi DFS(u) xét cung (u, v), chỉ cần nhìn **trạng thái của v** tại thời điểm đó:

| Trạng thái của v | Loại cung |
|---|---|
| Chưa viếng thăm | Cung cây |
| Đang xử lý (DFS(v) chưa kết thúc) | Cung ngược |
| Đã xong và d[u] < d[v] | Cung tới |
| Đã xong và d[u] > d[v] | Cung chéo |

Nhiều sách gọi ba trạng thái này là **trắng**, **xám** và **đen**.

**Vì sao v đang xử lý thì là cung ngược?** Các đỉnh đang xử lý tạo thành đường đi từ gốc đến u, nên v là tổ tiên của u.

### Phân loại sau khi DFS kết thúc

Nếu đã có d và f, có thể phân loại bằng cách so sánh các khoảng thời gian:

| Loại cung (u, v) | Điều kiện |
|---|---|
| Cung cây, cung tới | d[u] < d[v] < f[v] < f[u] |
| Cung ngược | d[v] < d[u] < f[u] < f[v] |
| Cung chéo | d[v] < f[v] < d[u] < f[u] |

Cung cây và cung tới có cùng điều kiện. Muốn phân biệt, kiểm tra thêm pre[v] = u.

Trường hợp còn lại, d[u] < f[u] < d[v] < f[v], **không thể xảy ra**: nếu có cung (u, v) thì DFS(u) không thể kết thúc khi v chưa được viếng thăm. Vì vậy cung chéo luôn đi từ đỉnh được viếng thăm **sau** về đỉnh được viếng thăm **trước**.

### Đồ thị vô hướng

Đồ thị vô hướng **chỉ có cạnh cây và cạnh ngược**. Đây chính là tính chất 4 ở chủ đề 13: mọi cạnh ngoài cây đều nối một đỉnh với tổ tiên của nó.

Khi cài đặt, mỗi cạnh {u, v} xuất hiện trong cả adj[u] và adj[v], nên phải cẩn thận để không xét hai lần. Đặc biệt, khi từ u nhìn lại pre[u], đó là **chính cạnh cây vừa đi qua**, không phải cạnh ngược.

### Ứng dụng 1: phát hiện chu trình

**Định lý.** Đồ thị có hướng có chu trình khi và chỉ khi DFS gặp cung ngược.

**Chứng minh.**

- *Có cung ngược thì có chu trình:* nếu (u, v) là cung ngược, v là tổ tiên của u. Đường đi từ v xuống u trên cây cùng với cung (u, v) tạo thành chu trình.
- *Có chu trình thì có cung ngược:* gọi v là đỉnh được viếng thăm đầu tiên trên chu trình, u là đỉnh đứng ngay trước v. Khi DFS(v) bắt đầu, các đỉnh khác trên chu trình đều chưa viếng thăm, nên u trở thành con cháu của v. Khi xét cung (u, v), v vẫn đang xử lý, nên (u, v) là cung ngược.

**Sai lầm thường gặp:** kết luận có chu trình mỗi khi gặp một đỉnh đã viếng thăm. Điều đó sai với đồ thị có hướng, vì cung tới và cung chéo cũng dẫn đến đỉnh đã viếng thăm mà không tạo ra chu trình nào.

### Ứng dụng 2: sắp xếp tô-pô

**Thứ tự tô-pô** của đồ thị có hướng là cách xếp các đỉnh thành một hàng sao cho mọi cung (u, v) đều có u đứng trước v. Ví dụ, đó là thứ tự học các học phần khi có điều kiện học trước. Thứ tự này tồn tại khi và chỉ khi đồ thị **không có chu trình**.

**Cách tìm:** chạy DFS trên toàn bộ đồ thị, rồi xếp các đỉnh theo **f giảm dần**.

**Vì sao đúng?** Khi không có cung ngược, ba loại cung còn lại đều có f[v] < f[u], như trong bảng điều kiện ở trên. Vì vậy u luôn đứng trước v.

## Độ phức tạp

Phân loại cung, phát hiện chu trình và sắp xếp tô-pô đều chỉ là một lần DFS, tốn O(n + m) thời gian với danh sách kề và O(n) bộ nhớ phụ (chưa tính danh sách kết quả).

## Ví dụ

### Đồ thị có đủ bốn loại cung

Các cung: (0, 1), (0, 2), (0, 3), (1, 2), (2, 0), (3, 2), (4, 3), (4, 5) (đồ thị mẫu đầu tiên trong demo). DFS xét các đỉnh theo nhãn tăng dần:

| u | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| d | 1 | 2 | 3 | 6 | 9 | 10 |
| f | 8 | 5 | 4 | 7 | 12 | 11 |

| Cung | Loại | Lý do |
|---|---|---|
| (0, 1), (1, 2), (0, 3), (4, 5) | Cây | Đỉnh cuối chưa viếng thăm |
| (2, 0) | Ngược | 0 đang xử lý |
| (0, 2) | Tới | 2 đã xong, d[0] = 1 < d[2] = 3 |
| (3, 2) | Chéo | 2 đã xong, d[3] = 6 > d[2] = 3 |
| (4, 3) | Chéo | 3 đã xong, d[4] = 9 > d[3] = 6. Hai đỉnh thuộc hai cây khác nhau |

Có cung ngược (2, 0), nên đồ thị có chu trình 0 → 1 → 2 → 0.

### Sắp xếp tô-pô

Các cung: (0, 2), (0, 3), (1, 3), (2, 4), (3, 4), (3, 5) (đồ thị mẫu thứ hai). DFS kết thúc các đỉnh theo thứ tự 4, 2, 5, 3, 0, 1. Đảo ngược lại, ta được thứ tự tô-pô **1, 0, 3, 5, 2, 4**.

Thứ tự tô-pô không duy nhất. Ví dụ, 0, 1, 2, 3, 4, 5 cũng hợp lệ.

### Cài đặt bằng C#

```csharp
class EdgeClassifier
{
    private readonly List<int>[] adj;
    private readonly int[] d, f;         // 0: chưa bắt đầu, chưa kết thúc
    private int time = 0;
    public List<(int U, int V, string Kind)> Result = new List<(int U, int V, string Kind)>();

    // adj là danh sách kề của đồ thị CÓ HƯỚNG
    public EdgeClassifier(List<int>[] adj)
    {
        this.adj = adj;
        d = new int[adj.Length];
        f = new int[adj.Length];
        for (int s = 0; s < adj.Length; s++)
            if (d[s] == 0) Visit(s);
    }

    private void Visit(int u)
    {
        d[u] = ++time;
        foreach (int v in adj[u])
        {
            if (d[v] == 0)                       // v chưa viếng thăm
            {
                Result.Add((u, v, "cây"));
                Visit(v);
            }
            else if (f[v] == 0)                  // v đang xử lý
                Result.Add((u, v, "ngược"));
            else if (d[u] < d[v])
                Result.Add((u, v, "tới"));
            else
                Result.Add((u, v, "chéo"));
        }
        f[u] = ++time;
    }
}
```

Sắp xếp tô-pô chỉ cần ba trạng thái, không cần d và f:

```csharp
static class Topological
{
    // Trả về false nếu đồ thị có chu trình
    public static bool TrySort(List<int>[] adj, out List<int> order)
    {
        int[] state = new int[adj.Length];       // 0: chưa viếng thăm, 1: đang xử lý, 2: đã xong
        order = new List<int>();
        for (int s = 0; s < adj.Length; s++)
            if (state[s] == 0 && !Visit(adj, s, state, order)) return false;
        order.Reverse();                         // đang theo thứ tự kết thúc
        return true;
    }

    private static bool Visit(List<int>[] adj, int u, int[] state, List<int> order)
    {
        state[u] = 1;
        foreach (int v in adj[u])
        {
            if (state[v] == 1) return false;     // cung ngược: có chu trình
            if (state[v] == 0 && !Visit(adj, v, state, order)) return false;
        }
        state[u] = 2;
        order.Add(u);
        return true;
    }
}
```

### Câu hỏi tự kiểm tra

1. Cung (u, v) có d[u] = 4, f[u] = 5, d[v] = 2, f[v] = 9. Đó là loại cung nào?
2. DFS trên một đồ thị có hướng chỉ gặp cung cây, cung tới và cung chéo. Đồ thị có chu trình không?
3. Loại của một cung có thay đổi nếu ta xét các đỉnh theo thứ tự khác không?
4. Vì sao đồ thị vô hướng không có cạnh chéo?

<details>
<summary>Đáp án</summary>

1. Cung ngược, vì khoảng của u nằm trong khoảng của v: v là tổ tiên của u.
2. Không, vì không có cung ngược.
3. Có thể. Ví dụ, với đồ thị chỉ có hai cung (0, 1) và (1, 0), cung (0, 1) là cung cây nếu bắt đầu từ 0, nhưng là cung ngược nếu bắt đầu từ 1. Tuy vậy, việc **có hay không** có cung ngược thì không đổi, vì nó chỉ phụ thuộc vào đồ thị có chu trình hay không.
4. Giả sử cạnh {u, v} có u được viếng thăm trước. Vì v kề với u, v phải được viếng thăm trước khi DFS(u) kết thúc, nên v là con cháu của u. Hai đỉnh không thể thuộc hai nhánh khác nhau.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Khi xét đến cung nào, cung đó được phân loại và tô màu ngay. Mỗi loại cung còn có một kiểu nét riêng để dễ phân biệt khi trình chiếu.

- Đánh dấu **"Vẽ theo cây DFS"** để thấy ý nghĩa của tên gọi: cung ngược đi lên, cung tới đi xuống, cung chéo đi ngang sang nhánh khác.
- Ở bước cuối, demo chỉ ra một chu trình nếu có. Nếu đồ thị có hướng không có chu trình, demo cho biết một thứ tự tô-pô.
