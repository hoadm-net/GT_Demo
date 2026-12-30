# Đồ thị Hamilton: định nghĩa & định lý

## Khái niệm

Năm 1857, William Rowan Hamilton đưa ra một trò chơi: tìm cách đi theo các cạnh của khối mười hai mặt, qua **mỗi đỉnh đúng một lần** rồi trở về chỗ cũ.

- **Đường đi Hamilton** là đường đi qua **tất cả các đỉnh** của đồ thị, mỗi đỉnh **đúng một lần**.
- **Chu trình Hamilton** là chu trình đơn qua tất cả các đỉnh, tức là qua mỗi đỉnh đúng một lần rồi trở về đỉnh đầu.
- **Đồ thị Hamilton** là đồ thị có chu trình Hamilton.
- **Đồ thị nửa Hamilton** là đồ thị có đường đi Hamilton nhưng không có chu trình Hamilton.

Nếu có chu trình Hamilton, bỏ đi một cạnh ta được đường đi Hamilton. Chiều ngược lại không đúng.

**Ứng dụng:** lập lộ trình giao hàng qua mọi địa điểm, xếp chỗ quanh bàn tròn sao cho hai người ngồi cạnh nhau đều quen nhau, hay lập thứ tự khoan các lỗ trên một bảng mạch. Nếu cạnh có trọng số và cần tìm chu trình Hamilton ngắn nhất, ta có **bài toán người du lịch**.

Trong bài này, đồ thị là **đơn đồ thị vô hướng** có n ≥ 3 đỉnh, trừ khi nói khác.

## Giải thích chi tiết

### Phân biệt với Euler

| | [Euler](../24-euler-graph-fundamentals/) | Hamilton |
|---|---|---|
| Đi qua đúng một lần | Mỗi **cạnh** | Mỗi **đỉnh** |
| Được lặp lại | Đỉnh | Không lặp đỉnh, và không cần đi hết các cạnh |
| Số cạnh của chu trình | m | n |
| Điều kiện cần và đủ dễ kiểm tra | Có, dựa vào bậc của đỉnh | **Chưa ai tìm ra** |
| Thuật toán | O(n + m) | Các thuật toán đã biết đều tốn thời gian hàm mũ trong trường hợp xấu nhất |

Hai tính chất này **độc lập** với nhau. Cả bốn khả năng đều xảy ra:

![Bốn đồ thị với đủ bốn khả năng Euler và Hamilton](./euler-vs-hamilton.svg)

Dòng chữ dưới mỗi hình cho biết có hay không có **chu trình** Euler, **chu trình** Hamilton. Cạnh màu xanh lá tạo thành một chu trình Hamilton.

### Vì sao bài toán khó?

Kiểm tra một dãy đỉnh cho trước có phải là chu trình Hamilton hay không thì rất dễ. Nhưng **tìm ra** nó, hoặc chứng tỏ nó không tồn tại, thì khó: bài toán này thuộc lớp **NP-đầy đủ**. Chưa ai biết thuật toán thời gian đa thức cho nó, và phần lớn các nhà nghiên cứu tin rằng không có.

Vì vậy ta dùng hai loại điều kiện:

- **Điều kiện cần:** nếu vi phạm thì chắc chắn **không** có chu trình Hamilton. Thỏa mãn thì chưa kết luận được gì.
- **Điều kiện đủ:** nếu thỏa mãn thì chắc chắn **có**. Vi phạm thì chưa kết luận được gì.

### Điều kiện cần

Nếu đồ thị G có chu trình Hamilton thì:

1. G liên thông và **mọi đỉnh có bậc ít nhất 2**, vì chu trình vào mỗi đỉnh bằng một cạnh và ra bằng một cạnh khác.
2. G **không có đỉnh khớp** và không có cầu.
3. Với mọi k ≥ 1, **bỏ đi k đỉnh bất kỳ thì phần còn lại có tối đa k thành phần liên thông**.
4. Nếu G là đồ thị hai phía thì **hai phía có số đỉnh bằng nhau**, vì chu trình đi luân phiên giữa hai phía.

**Chứng minh điều kiện 3.** Bỏ k đỉnh khỏi một chu trình, ta được tối đa k đoạn. Các cạnh khác của G chỉ có thể nối các đoạn lại với nhau, không làm tăng số thành phần. Điều kiện 2 về đỉnh khớp là trường hợp k = 1.

Với **đường đi** Hamilton, bỏ k đỉnh thì còn tối đa **k + 1** thành phần. Nếu là đồ thị hai phía thì số đỉnh hai phía chênh nhau tối đa 1.

### Điều kiện đủ

> **Định lý Dirac (1952).** Nếu mọi đỉnh của G có bậc **≥ n/2** thì G có chu trình Hamilton.

> **Định lý Ore (1960).** Nếu với mọi cặp đỉnh u, v **không kề nhau** đều có **deg(u) + deg(v) ≥ n** thì G có chu trình Hamilton.

Dirac là trường hợp riêng của Ore: nếu mọi bậc ≥ n/2 thì tổng hai bậc bất kỳ ≥ n. Vì vậy Ore áp dụng được cho nhiều đồ thị hơn.

Với đường đi Hamilton, chỉ cần deg(u) + deg(v) ≥ **n – 1** với mọi cặp không kề nhau.

<details>
<summary>Chứng minh định lý Ore</summary>

Giả sử có đồ thị thỏa điều kiện nhưng không có chu trình Hamilton.

1. Thêm dần các cạnh mà vẫn chưa tạo ra chu trình Hamilton, đến khi không thêm được nữa. Điều kiện của định lý vẫn đúng vì bậc chỉ tăng. Gọi đồ thị thu được là G. Vì Kₙ có chu trình Hamilton, G không phải là đồ thị đầy đủ, nên có hai đỉnh u, v không kề nhau.
2. Thêm cạnh (u, v) vào G thì xuất hiện chu trình Hamilton, và chu trình này phải dùng cạnh (u, v). Bỏ cạnh đó đi, ta được một đường đi Hamilton x₁, x₂, …, xₙ trong G với x₁ = u và xₙ = v.
3. Xét các vị trí i từ 1 đến n – 1. Có deg(u) vị trí mà u kề với xᵢ₊₁, và có deg(v) vị trí mà v kề với xᵢ. Tổng của chúng ≥ n, trong khi chỉ có n – 1 vị trí. Vậy có một vị trí i thỏa **cả hai**.
4. Khi đó x₁, x₂, …, xᵢ, xₙ, xₙ₋₁, …, xᵢ₊₁, x₁ là một chu trình Hamilton của G: nó dùng cạnh (xᵢ, v) và cạnh (xᵢ₊₁, u), phần còn lại là các cạnh của đường đi. Điều này mâu thuẫn với giả sử.

</details>

Hai định lý này **không phải là điều kiện cần**. Chu trình Cₙ với n ≥ 5 hiển nhiên có chu trình Hamilton, nhưng mọi bậc chỉ bằng 2.

### Quy tắc khi tìm bằng tay

Khi đi tìm chu trình Hamilton, hoặc muốn chứng tỏ nó không tồn tại:

1. Đỉnh có **bậc 2** thì cả hai cạnh của nó **bắt buộc** phải dùng.
2. Khi một đỉnh đã có **đủ 2 cạnh** được chọn, xóa mọi cạnh còn lại của nó.
3. Không được tạo ra **chu trình con** chưa chứa hết các đỉnh.

Lặp lại ba quy tắc. Nếu có đỉnh còn ít hơn 2 cạnh, hoặc bị buộc phải khép chu trình con, thì không có chu trình Hamilton.

### Một số dạng đồ thị quen thuộc

| Đồ thị | Có chu trình Hamilton khi |
|---|---|
| Chu trình Cₙ (n ≥ 3), bánh xe Wₙ (n ≥ 4) | Luôn có |
| Đầy đủ Kₙ, n ≥ 3 | Luôn có, gồm (n – 1)!/2 chu trình khác nhau |
| Hai phía đầy đủ Kₘ,ₙ | m = n ≥ 2 |
| Siêu khối Qₙ, n ≥ 2 | Luôn có |
| Cây | Không bao giờ |

### Đồ thị có hướng

Các định nghĩa giữ nguyên, nhưng phải đi đúng chiều của cung. Một kết quả đẹp là **định lý Rédei**: trong một giải đấu vòng tròn không có trận hòa, vẽ cung từ người thắng đến người thua của mỗi trận, thì luôn có **đường đi Hamilton**. Nói cách khác, luôn xếp được mọi người thành một hàng sao cho mỗi người thắng người đứng ngay sau mình.

## Độ phức tạp

| Việc cần làm | Thời gian |
|---|---|
| Kiểm tra một dãy đỉnh có là chu trình Hamilton không (ma trận kề) | O(n) |
| Kiểm tra điều kiện Dirac (danh sách kề) | O(n) |
| Kiểm tra điều kiện Ore (ma trận kề) | O(n²) |
| Tìm chu trình Hamilton bằng cách thử mọi thứ tự đỉnh | O(n!) |

Cách tìm bằng quay lui ở [chủ đề 27](../27-hamilton-backtracking/) nhanh hơn nhiều so với thử hết trong phần lớn trường hợp, nhưng trường hợp xấu nhất vẫn tăng rất nhanh theo n.

## Ví dụ

### Bốn đồ thị trong hình

- **H₁ = K₅:** mọi bậc bằng 4 ≥ 5/2, nên có chu trình Hamilton theo Dirac, ví dụ 0, 1, 2, 3, 4, 0. Mọi bậc chẵn, nên cũng có chu trình Euler.
- **H₂:** hai tam giác chung đỉnh 2. Mọi bậc chẵn nên có chu trình Euler. Đỉnh 2 là đỉnh khớp, nên không có chu trình Hamilton. Vẫn có đường đi Hamilton: 0, 1, 2, 3, 4.
- **H₃ = K₄:** mọi bậc bằng 3 ≥ 4/2, nên có chu trình Hamilton. Có 4 đỉnh bậc lẻ, nên không có chu trình Euler.
- **H₄ = K₂,₃:** bỏ hai đỉnh 0 và 1 thì còn 3 thành phần là {2}, {3}, {4}. Vì 3 > 2 nên không có chu trình Hamilton. Vẫn có đường đi Hamilton: 2, 0, 3, 1, 4. Đồ thị có đúng 2 đỉnh bậc lẻ là 0 và 1, nên không có chu trình Euler.

### Dùng định lý Ore khi Dirac không dùng được

Đồ thị hình ngôi nhà, là G₂ của chủ đề 24, có n = 5:

![Đồ thị hình ngôi nhà và một chu trình Hamilton](./ore.svg)

| Đỉnh | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Bậc | 2 | 4 | 4 | 3 | 3 |

- **Dirac:** deg(0) = 2 < 5/2, nên không kết luận được.
- **Ore:** chỉ có hai cặp không kề nhau là (0, 3) và (0, 4), cùng có tổng bậc 2 + 3 = 5 ≥ 5. Vậy đồ thị có chu trình Hamilton, ví dụ 0, 1, 3, 4, 2, 0.

Định lý chỉ cho biết chu trình **tồn tại**, không chỉ ra nó là chu trình nào.

### Dùng quy tắc bậc 2

Xét lại K₂,₃. Ba đỉnh 2, 3, 4 đều có bậc 2, nên cả 6 cạnh đều bắt buộc phải dùng. Nhưng khi đó đỉnh 0 có tới 3 cạnh được chọn, trong khi chu trình chỉ dùng 2 cạnh tại mỗi đỉnh. Vậy không có chu trình Hamilton, trùng với kết luận ở trên.

### Cài đặt bằng C#

Dùng ma trận kề như ở [chủ đề 05](../05-adjacency-matrix/):

```csharp
// cycle gồm n đỉnh, không ghi lại đỉnh đầu ở cuối
static bool IsHamiltonCycle(int[,] a, List<int> cycle)
{
    int n = a.GetLength(0);
    if (n < 3 || cycle.Count != n) return false;
    bool[] seen = new bool[n];
    for (int i = 0; i < n; i++)
    {
        int u = cycle[i], v = cycle[(i + 1) % n];
        if (seen[u] || a[u, v] == 0) return false;   // lặp đỉnh, hoặc không có cạnh
        seen[u] = true;
    }
    return true;
}

// true: chắc chắn có chu trình Hamilton. false: chưa kết luận được.
static bool SatisfiesOre(int[,] a)
{
    int n = a.GetLength(0);
    if (n < 3) return false;
    int[] degree = new int[n];
    for (int u = 0; u < n; u++)
        for (int v = 0; v < n; v++)
            degree[u] += a[u, v];

    for (int u = 0; u < n; u++)
        for (int v = u + 1; v < n; v++)
            if (a[u, v] == 0 && degree[u] + degree[v] < n) return false;
    return true;
}
```

### Câu hỏi tự kiểm tra

1. K₃,₄ có chu trình Hamilton không? Có đường đi Hamilton không?
2. Có 7 người, mỗi người quen ít nhất 4 người khác trong nhóm. Có thể xếp họ quanh một bàn tròn sao cho hai người ngồi cạnh nhau luôn quen nhau không?
3. Một đồ thị không thỏa điều kiện Ore. Có thể kết luận nó không có chu trình Hamilton không?
4. Một đồ thị có đỉnh bậc 1. Nó có thể có chu trình Hamilton không? Có thể có đường đi Hamilton không?

<details>
<summary>Đáp án</summary>

1. Không có chu trình, vì hai phía có 3 và 4 đỉnh, không bằng nhau. Có đường đi: bắt đầu và kết thúc ở phía có 4 đỉnh, đi luân phiên giữa hai phía.
2. Được. Đồ thị quen biết có n = 7 và mọi bậc ≥ 4 ≥ 7/2, nên theo định lý Dirac có chu trình Hamilton. Đó chính là thứ tự ngồi.
3. Không. Đó chỉ là điều kiện đủ. Ví dụ C₅ có tổng bậc của hai đỉnh không kề nhau là 4 < 5, nhưng có chu trình Hamilton.
4. Không thể có chu trình, vì chu trình cần hai cạnh tại mỗi đỉnh. Có thể có đường đi, và đỉnh bậc 1 phải là một đầu của đường đi đó. Nếu có từ 3 đỉnh bậc 1 trở lên thì không có cả đường đi Hamilton.

</details>
