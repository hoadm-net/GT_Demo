# Lát cắt nhỏ nhất

## Khái niệm

[Chủ đề 28](../28-flow-network-fundamentals/) kết thúc bằng câu hỏi: làm sao biết một luồng đã là cực đại? Câu trả lời nằm ở **chỗ hẹp nhất** của mạng, được mô tả bằng lát cắt.

**Lát cắt** (S, T) của một mạng là cách chia các đỉnh thành hai phần S và T = V \ S, sao cho **s ∈ S** và **t ∈ T**.

**Khả năng thông qua của lát cắt** là tổng khả năng thông qua của các cung đi **từ S sang T**:

```
c(S, T) = tổng của c(u, v) với mọi cung (u, v) có u ∈ S, v ∈ T
```

**Chỉ tính một chiều:** các cung đi từ T về S **không** được tính.

**Lát cắt nhỏ nhất** (minimum cut) là lát cắt có khả năng thông qua nhỏ nhất.

Ý nghĩa thực tế: nếu cắt bỏ mọi cung từ S sang T thì không còn đường nào từ s đến t. Lát cắt nhỏ nhất là cách tốn ít nhất để cắt đứt s khỏi t.

> Lát cắt ở [chủ đề 21](../21-minimum-spanning-tree/) dùng cho đồ thị vô hướng và không có s, t. Ở đây đồ thị có hướng, s và t phải nằm ở hai phía khác nhau, và chỉ tính các cung theo một chiều.

## Giải thích chi tiết

### Luồng qua lát cắt

> **Bổ đề.** Với mọi luồng f và mọi lát cắt (S, T), giá trị của luồng bằng lượng đi từ S sang T **trừ** lượng đi từ T về S:
>
> |f| = f(S, T) – f(T, S)

**Chứng minh.** Cộng hiệu "tổng ra trừ tổng vào" của tất cả các đỉnh trong S. Đỉnh s đóng góp |f|, các đỉnh khác trong S đóng góp 0 do cân bằng luồng, nên tổng bằng |f|. Mặt khác, cung nằm hẳn trong S được cộng một lần và trừ một lần nên triệt tiêu. Chỉ còn lại các cung từ S sang T với dấu cộng, và các cung từ T về S với dấu trừ.

Nói cách khác, dù cắt mạng ở đâu thì lượng thực sự đi qua chỗ cắt luôn như nhau, và bằng |f|.

### Mọi lát cắt đều là chặn trên

Từ bổ đề, vì f(S, T) ≤ c(S, T) và f(T, S) ≥ 0:

> Với **mọi** luồng f và **mọi** lát cắt (S, T): **|f| ≤ c(S, T)**.

Hệ quả: nếu tìm được một luồng f và một lát cắt (S, T) có **|f| = c(S, T)** thì chắc chắn f là luồng cực đại và (S, T) là lát cắt nhỏ nhất. Lát cắt đóng vai trò "bằng chứng" cho thấy không thể tăng luồng thêm nữa.

### Định lý luồng cực đại – lát cắt nhỏ nhất

> **Định lý Ford–Fulkerson (1956).** Giá trị của luồng cực đại **bằng** khả năng thông qua của lát cắt nhỏ nhất.

Ta đã biết luồng cực đại không vượt quá lát cắt nhỏ nhất. Chỉ cần chỉ ra một lát cắt có khả năng thông qua đúng bằng giá trị của luồng cực đại.

**Chứng minh.** Cho f là luồng cực đại. Gọi S là tập các đỉnh đến được từ s khi từ mỗi đỉnh được phép đi theo:

- cung **xuôi chiều** còn **chưa bão hòa**, hoặc
- cung **ngược chiều** đang có **luồng lớn hơn 0**.

Đỉnh t không thuộc S. Nếu t thuộc S thì dọc theo đường từ s đến t đó, ta tăng luồng trên các cung xuôi và giảm luồng trên các cung ngược, được một luồng lớn hơn f, mâu thuẫn. [Chủ đề 30](../30-ford-fulkerson/) trình bày kỹ bước tăng luồng này.

Vậy (S, T) với T = V \ S là một lát cắt, và:

- Mọi cung từ S sang T đều **bão hòa**, nếu không thì đầu kia cũng thuộc S.
- Mọi cung từ T về S đều có luồng **bằng 0**, vì lý do tương tự.

Theo bổ đề, |f| = f(S, T) – f(T, S) = c(S, T) – 0 = c(S, T).

### Cách tìm lát cắt nhỏ nhất

Chứng minh trên cũng là một cách tìm:

1. Tìm luồng cực đại bằng Ford–Fulkerson ở [chủ đề 30](../30-ford-fulkerson/).
2. Từ s, duyệt BFS hoặc DFS theo các cung xuôi chưa bão hòa và các cung ngược có luồng lớn hơn 0.
3. Các đỉnh đến được tạo thành S. Các cung từ S sang T chính là chỗ hẹp nhất.

Một mạng có thể có **nhiều** lát cắt nhỏ nhất. Cách này cho lát cắt có S nhỏ nhất.

### Ứng dụng

- **Tìm chỗ nghẽn:** muốn tăng luồng cực đại thì phải tăng khả năng thông qua của cung nằm trên lát cắt nhỏ nhất. Tăng các cung khác không có tác dụng.
- **Độ tin cậy của mạng:** cho mọi cung có khả năng thông qua bằng 1. Lát cắt nhỏ nhất là số cung ít nhất phải hỏng thì s mới mất liên lạc với t, và cũng bằng số đường đi nhiều nhất từ s đến t đôi một không chung cung.
- **Tách vật thể khỏi nền ảnh:** mỗi điểm ảnh là một đỉnh, lát cắt nhỏ nhất chia ảnh thành hai vùng.

## Độ phức tạp

Mạng có n đỉnh thì có **2ⁿ⁻²** lát cắt, vì mỗi đỉnh khác s và t có thể thuộc S hoặc T.

| Cách tìm lát cắt nhỏ nhất | Thời gian |
|---|---|
| Thử mọi lát cắt | O(2ⁿ · m) |
| Từ một luồng cực đại đã có (danh sách kề) | O(n + m) |
| Từ một luồng cực đại đã có (ma trận) | O(n²) |

Với n = 50, thử mọi lát cắt phải xét hơn 10¹⁴ trường hợp. Vì vậy trong thực tế luôn tìm luồng cực đại trước.

## Ví dụ

Mạng của chủ đề 28: (s, a): 10, (s, b): 8, (a, b): 3, (a, c): 6, (b, d): 7, (d, c): 4, (c, t): 9, (d, t): 5.

![Mạng của chủ đề 28](../28-flow-network-fundamentals/network.svg)

Có 2⁴ = 16 lát cắt. Một số lát cắt tiêu biểu:

| S | Các cung từ S sang T | c(S, T) |
|---|---|---|
| {s} | (s, a), (s, b) | 10 + 8 = 18 |
| {s, a} | (s, b), (a, b), (a, c) | 8 + 3 + 6 = 17 |
| {s, b} | (s, a), (b, d) | 10 + 7 = 17 |
| **{s, a, b}** | **(a, c), (b, d)** | **6 + 7 = 13** |
| {s, a, b, c} | (b, d), (c, t) | 7 + 9 = 16 |
| {s, a, b, d} | (a, c), (d, c), (d, t) | 6 + 4 + 5 = 15 |
| {s, a, b, c, d} | (c, t), (d, t) | 9 + 5 = 14 |

- Với S = {s, b}, cung (a, b) đi từ T về S nên **không tính**.
- Với S = {s, a, b, c}, cung (d, c) đi từ T về S nên không tính.
- Lát cắt nhỏ nhất là S = {s, a, b}, khả năng thông qua **13**, đúng bằng giá trị luồng cực đại ở chủ đề 28.

### Kiểm tra bổ đề

Lấy luồng f có giá trị 11 ở chủ đề 28: f(s, a) = 8, f(s, b) = 3, f(a, b) = 2, f(a, c) = 6, f(b, d) = 5, f(d, c) = 1, f(c, t) = 7, f(d, t) = 4.

| S | Từ S sang T | Từ T về S | Hiệu |
|---|---|---|---|
| {s} | 8 + 3 = 11 | 0 | 11 |
| {s, b} | 8 + 5 = 13 | f(a, b) = 2 | 11 |
| {s, a, b} | 6 + 5 = 11 | 0 | 11 |
| {s, a, b, c} | 5 + 7 = 12 | f(d, c) = 1 | 11 |

Hiệu luôn bằng 11.

### Tìm S từ luồng cực đại

Luồng cực đại: f(s, a) = 6, f(s, b) = 7, f(a, b) = 0, f(a, c) = 6, f(b, d) = 7, f(d, c) = 2, f(c, t) = 8, f(d, t) = 5. Bắt đầu từ s:

1. (s, a) có 6/10 và (s, b) có 7/8, đều chưa bão hòa, nên đến được a và b.
2. Từ a: (a, c) có 6/6, đã bão hòa.
3. Từ b: (b, d) có 7/7, đã bão hòa.

Dừng lại với S = {s, a, b}, đúng là lát cắt nhỏ nhất.

### Cài đặt bằng C#

Lưu c và f bằng ma trận như ở chủ đề 28.

```csharp
// inS[v] cho biết v có thuộc S không
static int CutCapacity(int[,] c, bool[] inS)
{
    int n = c.GetLength(0), sum = 0;
    for (int u = 0; u < n; u++)
        for (int v = 0; v < n; v++)
            if (inS[u] && !inS[v]) sum += c[u, v];
    return sum;
}

// f phải là luồng cực đại. Trả về tập S của một lát cắt nhỏ nhất.
static bool[] MinCut(int[,] c, int[,] f, int s)
{
    int n = c.GetLength(0);
    bool[] inS = new bool[n];
    Queue<int> queue = new Queue<int>();
    inS[s] = true;
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        for (int v = 0; v < n; v++)
        {
            bool canPass = f[u, v] < c[u, v] || f[v, u] > 0;   // cung xuôi hoặc cung ngược
            if (inS[v] || !canPass) continue;
            inS[v] = true;
            queue.Enqueue(v);
        }
    }
    return inS;
}
```

Sau khi gọi `MinCut`, có thể dùng `CutCapacity` để kiểm tra: kết quả phải bằng giá trị của luồng. Nếu không bằng thì f chưa phải là luồng cực đại.

### Câu hỏi tự kiểm tra

1. Trong ví dụ, tăng khả năng thông qua của (s, a) từ 10 lên 100. Luồng cực đại thay đổi thế nào?
2. Tăng khả năng thông qua của (a, c) từ 6 lên 10. Luồng cực đại mới bằng bao nhiêu?
3. Một bạn tìm được luồng giá trị 20 và một lát cắt có khả năng thông qua 25. Kết luận được gì?
4. Vì sao không tính các cung từ T về S vào khả năng thông qua của lát cắt?

<details>
<summary>Đáp án</summary>

1. Không thay đổi. Lát cắt {s, a, b} không chứa cung (s, a) nên vẫn có khả năng thông qua 13.
2. Lát cắt {s, a, b} tăng lên 10 + 7 = 17, nhưng lát cắt {s, a, b, c, d} vẫn là 14. Luồng cực đại mới là **14**, không phải 17: chỗ hẹp nhất đã chuyển sang các cung đi vào t.
3. Luồng cực đại nằm trong khoảng từ 20 đến 25. Chưa biết luồng đã cực đại chưa, và lát cắt đã nhỏ nhất chưa.
4. Vì chúng không giúp đưa luồng từ s sang t. Luồng đi từ T về S chỉ làm giảm lượng ròng đi qua lát cắt, nên chặn trên |f| ≤ c(S, T) vẫn đúng khi bỏ qua chúng.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Demo xét lần lượt mọi lát cắt và ghi lại lát cắt nhỏ nhất.

- **Bấm vào một đỉnh** trên hình để chuyển đỉnh đó giữa S và T, hoặc bấm vào một dòng trong bảng. Vẫn kéo được đỉnh để sắp xếp lại hình.
- Đánh dấu **Hiện luồng cực đại** để thấy lượng ròng đi qua lát cắt nào cũng bằng nhau. Ở lát cắt nhỏ nhất, mọi cung từ S sang T đều bão hòa.
- **Có cung lớn đi từ T về S:** cung (b, a) có khả năng thông qua 9 nhưng không được tính ở lát cắt nhỏ nhất.
- Vì phải xét 2ⁿ⁻² lát cắt, demo chỉ nhận mạng có tối đa 10 đỉnh.
