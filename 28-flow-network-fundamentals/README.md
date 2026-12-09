# Mạng, luồng & bài toán luồng cực đại

## Khái niệm

Một hệ thống ống dẫn nước nối nhà máy với khu dân cư. Mỗi ống chỉ chịu được một lưu lượng nhất định. Hỏi mỗi giờ chuyển được **nhiều nhất** bao nhiêu nước? Đây là **bài toán luồng cực đại**. Nước có thể thay bằng xe trên đường, dữ liệu trên đường truyền, hay hàng hóa trên các tuyến vận chuyển.

**Mạng** (flow network) là đồ thị có hướng G = (V, E), trong đó:

- Có một **đỉnh phát** s (source), không có cung đi vào.
- Có một **đỉnh thu** t (sink), không có cung đi ra.
- Mỗi cung (u, v) có **khả năng thông qua** c(u, v) ≥ 0 (capacity), là lượng tối đa đi được qua cung đó.

![Mạng có 6 đỉnh](./network.svg)

Trong hình, số trên mỗi cung là khả năng thông qua của nó.

## Giải thích chi tiết

### Luồng

**Luồng** (flow) f gán cho mỗi cung (u, v) một số f(u, v), là lượng thực sự đi qua cung đó, thỏa mãn hai điều kiện:

1. **Giới hạn khả năng thông qua:** 0 ≤ f(u, v) ≤ c(u, v) với mọi cung.
2. **Cân bằng luồng:** tại mọi đỉnh v khác s và t, tổng luồng **đi vào** bằng tổng luồng **đi ra**. Đỉnh trung gian không tạo thêm và không giữ lại gì.

**Giá trị của luồng**, ký hiệu |f|, là tổng luồng đi ra khỏi s:

```
|f| = tổng của f(s, v) với mọi cung (s, v)
```

Cung có f(u, v) = c(u, v) gọi là cung **bão hòa**, không thể cho thêm luồng đi qua.

**Bài toán luồng cực đại:** cho một mạng, tìm luồng có giá trị lớn nhất.

### Lượng đi ra khỏi s bằng lượng đi vào t

**Khẳng định.** |f| cũng bằng tổng luồng đi vào t.

**Chứng minh.** Với mỗi đỉnh v, xét hiệu "tổng ra trừ tổng vào". Cộng hiệu này trên **tất cả** các đỉnh thì được 0, vì luồng trên mỗi cung được cộng một lần ở đỉnh đầu và trừ một lần ở đỉnh cuối. Mà hiệu này bằng 0 ở mọi đỉnh trung gian, bằng |f| ở s, và bằng trừ của tổng luồng vào ở t. Vậy |f| trừ tổng luồng vào t bằng 0.

### Chặn trên đơn giản

Vì luồng trên mỗi cung không vượt quá khả năng thông qua:

- |f| không vượt quá tổng khả năng thông qua của các cung **đi ra khỏi s**.
- |f| không vượt quá tổng khả năng thông qua của các cung **đi vào t**.

Trong hình, hai tổng này là 10 + 8 = 18 và 9 + 5 = 14, nên |f| ≤ 14. Chặn trên này chưa chắc đạt được, vì chỗ hẹp nhất có thể nằm ở giữa mạng. [Chủ đề 29](../29-minimum-cut/) dùng **lát cắt** để tìm chặn trên tốt nhất.

### Vì sao không thể chỉ thêm dần luồng?

Cách làm tự nhiên là: tìm một đường từ s đến t mà mọi cung đều chưa bão hòa, cho thêm luồng đi qua, lặp lại đến khi không còn đường nào. Cách này **không phải lúc nào cũng cho luồng cực đại**:

![Luồng bị chặn nhưng chưa cực đại](./blocked.svg)

Ở hình trái, luồng đi theo s → a → b → t. Mọi đường từ s đến t lúc này đều có cung bão hòa, nên không thêm được nữa, dù giá trị mới là 1. Luồng cực đại ở hình phải có giá trị 2.

Nguyên nhân là lựa chọn đầu tiên không tốt và không có cách sửa lại. Thuật toán Ford–Fulkerson ở [chủ đề 30](../30-ford-fulkerson/) giải quyết bằng cách cho phép **rút bớt** luồng đã gửi.

### Đưa các bài toán khác về dạng chuẩn

| Tình huống | Cách đưa về mạng có một s và một t |
|---|---|
| Nhiều đỉnh phát | Thêm đỉnh phát chung s, nối đến từng đỉnh phát. Khả năng thông qua là lượng mỗi đỉnh cung cấp được, hoặc ∞ nếu không giới hạn |
| Nhiều đỉnh thu | Thêm đỉnh thu chung t, nối từ từng đỉnh thu đến t theo cách tương tự |
| Đỉnh v chỉ cho qua tối đa c(v) | Tách v thành v₁ và v₂, nối (v₁, v₂) với khả năng thông qua c(v). Cung vào v đổi thành vào v₁, cung ra khỏi v đổi thành ra khỏi v₂ |
| Đường hai chiều giữa u và v | Thay bằng hai cung (u, v) và (v, u) |

**Ghép cặp trên đồ thị hai phía** cũng là bài toán luồng cực đại. Ví dụ có một số sinh viên và một số đề tài, mỗi sinh viên chọn được vài đề tài, mỗi đề tài chỉ dành cho một người. Nối s đến mỗi sinh viên, mỗi sinh viên đến các đề tài đã chọn, mỗi đề tài đến t, tất cả có khả năng thông qua bằng 1. Giá trị luồng cực đại là số sinh viên nhiều nhất được nhận đề tài đúng nguyện vọng.

## Độ phức tạp

Kiểm tra một luồng cho trước có hợp lệ không, và tính giá trị của nó:

- **Danh sách cung:** O(n + m). Duyệt các cung để kiểm tra giới hạn và tính hiệu ra – vào của từng đỉnh.
- **Ma trận:** O(n²).

Thời gian **tìm** luồng cực đại được trình bày ở [chủ đề 30](../30-ford-fulkerson/).

## Ví dụ

Mạng trong hình đầu tiên có các cung kèm khả năng thông qua: (s, a): 10, (s, b): 8, (a, b): 3, (a, c): 6, (b, d): 7, (d, c): 4, (c, t): 9, (d, t): 5.

![Hai luồng trên cùng một mạng](./flow.svg)

Số trên mỗi cung là **luồng / khả năng thông qua**. Cung màu đỏ đã bão hòa, cung màu xanh dương còn cho thêm được, cung màu xám chưa dùng.

### Kiểm tra luồng f ở hình trái

**Giới hạn khả năng thông qua:** trên mỗi cung, số trước không lớn hơn số sau. Đúng.

**Cân bằng luồng:**

| Đỉnh | Tổng vào | Tổng ra |
|---|---|---|
| a | 8 | 2 + 6 = 8 |
| b | 3 + 2 = 5 | 5 |
| c | 6 + 1 = 7 | 7 |
| d | 5 | 1 + 4 = 5 |

Vậy f là một luồng. Giá trị |f| = 8 + 3 = **11**, và tổng luồng vào t cũng là 7 + 4 = 11.

### Luồng cực đại

Luồng ở hình phải có giá trị 6 + 7 = **13**. Không thể lớn hơn: muốn đi từ phần {s, a, b} sang phần {c, d, t}, chỉ có hai cung (a, c) và (b, d), với tổng khả năng thông qua 6 + 7 = 13. Cả hai cung này đều đã bão hòa.

Lập luận này chính là ý tưởng của lát cắt nhỏ nhất ở chủ đề 29. Chặn trên 13 tốt hơn chặn trên 14 tính được từ các cung đi vào t.

### Cài đặt bằng C#

Lưu c và f bằng hai ma trận, ô không có cung bằng 0. Với ví dụ trên, đánh số s = 0, a = 1, b = 2, c = 3, d = 4, t = 5.

```csharp
static bool IsValidFlow(int[,] c, int[,] f, int s, int t)
{
    int n = c.GetLength(0);
    for (int u = 0; u < n; u++)
    {
        int balance = 0;                     // tổng ra trừ tổng vào của u
        for (int v = 0; v < n; v++)
        {
            if (f[u, v] < 0 || f[u, v] > c[u, v]) return false;
            balance += f[u, v] - f[v, u];
        }
        if (u != s && u != t && balance != 0) return false;
    }
    return true;
}

static int FlowValue(int[,] f, int s)
{
    int value = 0;
    for (int v = 0; v < f.GetLength(0); v++)
        value += f[s, v] - f[v, s];          // f[v, s] luôn bằng 0 nếu s không có cung vào
    return value;
}
```

### Câu hỏi tự kiểm tra

1. Trong luồng f ở hình trái, tăng f(d, c) từ 1 lên 3 và giữ nguyên các cung khác. Đó có còn là luồng không?
2. Một luồng làm bão hòa mọi cung đi ra khỏi s. Luồng đó có chắc là cực đại không?
3. Luồng bằng 0 trên mọi cung có phải là một luồng hợp lệ không?
4. Hai nhà máy sản xuất tối đa 20 và 30 tấn, giao cho ba cửa hàng cần 10, 15 và 18 tấn qua một mạng đường cho trước. Đưa về bài toán luồng cực đại thế nào? Khi nào thì đáp ứng đủ cả ba cửa hàng?

<details>
<summary>Đáp án</summary>

1. Không. Đỉnh d có tổng vào 5 nhưng tổng ra 3 + 4 = 7, và đỉnh c có tổng vào 9 nhưng tổng ra 7. Giới hạn khả năng thông qua vẫn đúng, nhưng cân bằng luồng thì không.
2. Chắc chắn. Giá trị của nó bằng tổng khả năng thông qua của các cung ra khỏi s, là một chặn trên của mọi luồng.
3. Có. Nó thỏa cả hai điều kiện, với giá trị 0. Các thuật toán tìm luồng cực đại thường bắt đầu từ luồng này.
4. Thêm s nối đến hai nhà máy với khả năng thông qua 20 và 30, thêm t với ba cung từ các cửa hàng đến t có khả năng thông qua 10, 15 và 18. Đáp ứng đủ khi và chỉ khi luồng cực đại bằng 10 + 15 + 18 = 43.

</details>
