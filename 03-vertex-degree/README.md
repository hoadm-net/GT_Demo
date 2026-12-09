# Bậc của đỉnh & định lý bắt tay

## Khái niệm

**Đồ thị vô hướng:** **bậc** (degree) của đỉnh v, ký hiệu **deg(v)**, là số cạnh liên thuộc với v. Mỗi khuyên tại v được tính **2 lần**, vì cả hai đầu mút của nó đều là v.

- **Đỉnh cô lập** (isolated vertex): đỉnh có bậc 0.
- **Đỉnh treo** (pendant vertex): đỉnh có bậc 1.

**Đồ thị có hướng:** mỗi đỉnh có hai loại bậc.

- **Bậc ra** (out-degree), ký hiệu **deg⁺(v)**: số cung đi ra khỏi v.
- **Bậc vào** (in-degree), ký hiệu **deg⁻(v)**: số cung đi vào v.

## Giải thích chi tiết

### Định lý bắt tay (Handshaking lemma)

Với mọi đồ thị vô hướng có m cạnh, **tổng bậc của các đỉnh bằng hai lần số cạnh**:

```
Σ deg(v) = 2m
```

**Chứng minh.** Mỗi cạnh {u, v} đóng góp 1 vào deg(u) và 1 vào deg(v). Nếu là khuyên, nó đóng góp 2 vào bậc của một đỉnh. Vậy mỗi cạnh luôn đóng góp đúng 2 vào tổng bậc, nên m cạnh đóng góp 2m.

Tên định lý đến từ hình ảnh quen thuộc: mỗi cái bắt tay có hai người tham gia. Nếu mỗi người đếm số lần mình bắt tay, tổng các số đó gấp đôi số cái bắt tay.

### Hệ quả: số đỉnh bậc lẻ luôn là số chẵn

**Chứng minh.** Tổng bậc bằng 2m nên là số chẵn. Tổng của các bậc chẵn cũng là số chẵn, do đó tổng của các bậc lẻ phải chẵn. Tổng của một số lượng lẻ các số lẻ là số lẻ, vì vậy số đỉnh bậc lẻ phải là số chẵn.

Hệ quả này được dùng lại khi học đồ thị Euler ở [chủ đề 24](../24-euler-graph-fundamentals/).

### Định lý cho đồ thị có hướng

Với mọi đồ thị có hướng có m cung:

```
Σ deg⁺(v) = Σ deg⁻(v) = m
```

Lý do: mỗi cung đi ra khỏi đúng một đỉnh và đi vào đúng một đỉnh.

## Độ phức tạp

Thời gian tính bậc của **tất cả** các đỉnh, với n đỉnh và m cạnh:

| Cách biểu diễn đồ thị | Thời gian | Cách tính |
|---|---|---|
| Danh sách cạnh | O(n + m) | Duyệt từng cạnh, tăng bậc của hai đầu mút |
| Danh sách kề | O(n + m) | Đồ thị vô hướng: đếm số phần tử trong danh sách của mỗi đỉnh |
| Ma trận kề | O(n²) | Duyệt toàn bộ ma trận |

Các cách biểu diễn này được học ở tuần 2.

## Ví dụ

### Đồ thị vô hướng

Cho V = {1, 2, 3, 4, 5, 6} và các cạnh 1–2, 1–3, 2–3, 3–4, 4–5 (đồ thị mẫu đầu tiên trong demo).

| v | 1 | 2 | 3 | 4 | 5 | 6 | Tổng |
|---|---|---|---|---|---|---|---|
| deg(v) | 2 | 2 | 3 | 2 | 1 | 0 | 10 |

- Tổng bậc là 10 = 2 × 5, đúng với định lý.
- Đỉnh 5 là đỉnh treo, đỉnh 6 là đỉnh cô lập.
- Có 2 đỉnh bậc lẻ là 3 và 5.

### Đồ thị có hướng

Cho các cung (A, B), (A, C), (B, C), (C, A), (C, D), (D, C), (E, A) (đồ thị mẫu cuối cùng trong demo).

| v | A | B | C | D | E | Tổng |
|---|---|---|---|---|---|---|
| deg⁺(v) | 2 | 1 | 2 | 1 | 1 | 7 |
| deg⁻(v) | 2 | 1 | 3 | 1 | 0 | 7 |

### Cài đặt bằng C#

Đồ thị cho bằng danh sách cạnh, các đỉnh đánh số từ 0 đến n – 1:

```csharp
// Đồ thị vô hướng
static int[] Degrees(int n, List<(int U, int V)> edges)
{
    int[] deg = new int[n];
    foreach (var (u, v) in edges)
    {
        deg[u]++;
        deg[v]++;      // nếu là khuyên (u == v), bậc của u tăng 2
    }
    return deg;
}

// Đồ thị có hướng
static (int[] Out, int[] In) DirectedDegrees(int n, List<(int U, int V)> arcs)
{
    int[] outDeg = new int[n];
    int[] inDeg = new int[n];
    foreach (var (u, v) in arcs)
    {
        outDeg[u]++;
        inDeg[v]++;
    }
    return (outDeg, inDeg);
}
```

### Câu hỏi tự kiểm tra

1. Một đồ thị vô hướng có 10 đỉnh, mỗi đỉnh có bậc 4. Đồ thị có bao nhiêu cạnh?
2. Có thể nối 9 máy tính sao cho mỗi máy nối trực tiếp với đúng 5 máy khác không?
3. Chứng minh rằng trong một nhóm có từ 2 người trở lên, luôn có hai người có cùng số bạn trong nhóm. Biết rằng quan hệ bạn bè là hai chiều.

<details>
<summary>Đáp án</summary>

1. 2m = 10 × 4 = 40, nên m = 20 cạnh.
2. Không. Nếu nối được thì tổng bậc là 9 × 5 = 45, một số lẻ, trái với định lý bắt tay.
3. Xem mỗi người là một đỉnh, mỗi quan hệ bạn bè là một cạnh, ta có đơn đồ thị n đỉnh. Bậc của mỗi đỉnh thuộc {0, 1, …, n – 1}. Không thể vừa có đỉnh bậc 0 (không quen ai) vừa có đỉnh bậc n – 1 (quen tất cả), nên chỉ có tối đa n – 1 giá trị bậc khác nhau cho n đỉnh. Theo nguyên lý Dirichlet, có hai đỉnh cùng bậc.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Mỗi bước đếm một cạnh, nên có thể thấy tổng bậc luôn bằng hai lần số cạnh đã đếm, không chỉ ở bước cuối. Khi đếm xong, các đỉnh bậc lẻ được tô màu xanh dương.

Thử mở mục "Tự nhập đồ thị" và tạo một đồ thị có đúng 1 đỉnh bậc lẻ. Vì sao không làm được?

Demo chỉ nhận đơn đồ thị, nên chưa minh họa được khuyên và cạnh song song.
