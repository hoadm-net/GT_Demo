# Một số dạng đồ thị đặc biệt

## Khái niệm

Một số đơn đồ thị vô hướng xuất hiện thường xuyên đến mức có tên và ký hiệu riêng. Biết tên của chúng giúp mô tả đồ thị ngắn gọn, và cho sẵn nhiều ví dụ để kiểm tra một định lý hay thuật toán.

![Sáu dạng đồ thị](./special-graphs.svg)

*Xanh dương và xanh lá: hai phía của đồ thị hai phía. Màu trắng: đồ thị không phải là hai phía.*

## Giải thích chi tiết

### 1. Các họ đồ thị thường gặp

| Tên | Ký hiệu | Mô tả | Số đỉnh | Số cạnh | Bậc của đỉnh |
|---|---|---|---|---|---|
| **Đầy đủ** (complete) | Kₙ, n ≥ 1 | Mỗi cặp đỉnh có đúng một cạnh | n | n(n – 1)/2 | n – 1 |
| **Đường** (path) | Pₙ, n ≥ 2 | Các đỉnh nối liên tiếp, không khép kín | n | n – 1 | Hai đầu bậc 1, còn lại bậc 2 |
| **Vòng** (cycle) | Cₙ, n ≥ 3 | Các đỉnh nối liên tiếp thành vòng khép kín | n | n | 2 |
| **Bánh xe** (wheel) | Wₙ, n ≥ 4 | Cₙ₋₁ thêm một đỉnh tâm nối với mọi đỉnh trên vòng | n | 2(n – 1) | Tâm bậc n – 1, còn lại bậc 3 |
| **Siêu khối** (hypercube) | Qₙ, n ≥ 1 | Đỉnh là chuỗi n bit, kề nhau khi khác đúng 1 bit | 2ⁿ | n · 2ⁿ⁻¹ | n |
| **Hai phía đầy đủ** (complete bipartite) | Kₘ,ₙ | Mỗi đỉnh của phía m đỉnh nối với mọi đỉnh của phía n đỉnh | m + n | m · n | n ở phía m đỉnh, m ở phía n đỉnh |

Đồ thị K₁,ₙ còn gọi là **đồ thị hình sao** (star).

> Ký hiệu có thể khác giữa các tài liệu. Ở đây Wₙ có **tổng cộng n đỉnh**, gồm tâm và n – 1 đỉnh trên vòng, nhưng có sách dùng Wₙ cho bánh xe có n đỉnh trên vòng, tức n + 1 đỉnh tất cả. Tương tự, có sách dùng Pₙ cho đường có n **cạnh**.

Số cạnh trong bảng có thể suy ra từ [định lý bắt tay](../03-vertex-degree/). Ví dụ, Qₙ có 2ⁿ đỉnh, mỗi đỉnh bậc n, nên 2m = n · 2ⁿ, suy ra m = n · 2ⁿ⁻¹.

### 2. Đồ thị chính quy

Đồ thị **chính quy bậc k** (k-regular) là đồ thị có mọi đỉnh đều có bậc k. Theo định lý bắt tay, đồ thị chính quy bậc k với n đỉnh có **nk/2** cạnh, nên n và k không thể cùng lẻ.

- Luôn chính quy: Kₙ, Cₙ, Qₙ.
- Kₘ,ₙ chính quy khi và chỉ khi m = n.
- Wₙ chỉ chính quy khi n = 4, và W₄ chính là K₄.

### 3. Đồ thị hai phía

Đồ thị là **hai phía** (bipartite) nếu chia được tập đỉnh thành hai phần sao cho **mọi cạnh đều nối hai đỉnh thuộc hai phần khác nhau**. Nói cách khác, có thể tô các đỉnh bằng 2 màu sao cho hai đỉnh kề nhau luôn khác màu.

**Định lý.** Đồ thị là hai phía khi và chỉ khi nó không có chu trình độ dài lẻ.

**Ý tưởng chứng minh.**

- *Chiều thuận:* đi dọc theo một chu trình, mỗi cạnh đổi sang phía bên kia. Muốn quay về đúng đỉnh ban đầu thì phải đổi phía một số chẵn lần, nên mọi chu trình đều có độ dài chẵn.
- *Chiều ngược:* trong mỗi thành phần liên thông, chọn một đỉnh s và tô màu mỗi đỉnh theo tính chẵn lẻ của khoảng cách đến s. Nếu có cạnh nối hai đỉnh cùng màu, cạnh đó cùng với hai đường đi ngắn nhất về s tạo ra một chu trình độ dài lẻ, trái với giả thiết.

| Đồ thị | Hai phía? | Lý do |
|---|---|---|
| Pₙ | Luôn có | Không có chu trình |
| Cₙ | Khi n chẵn | Chu trình duy nhất có độ dài n |
| Kₙ | Chỉ khi n ≤ 2 | Từ n = 3 trở đi có tam giác |
| Wₙ | Không bao giờ | Tâm và hai đỉnh kề nhau trên vòng tạo thành tam giác |
| Qₙ | Luôn có | Một phía gồm các chuỗi có số bit 1 chẵn, phía kia gồm các chuỗi có số bit 1 lẻ |
| Kₘ,ₙ | Luôn có | Theo định nghĩa |

Thuật toán kiểm tra tính hai phía bằng BFS được học ở tuần 3.

## Ví dụ

### Trong thực tế

| Tình huống | Dạng đồ thị |
|---|---|
| Giải đấu vòng tròn một lượt, mỗi trận là một cạnh | Kₙ |
| Mạng máy tính nối qua một switch trung tâm | Hình sao K₁,ₙ |
| Mạng vòng (ring) | Cₙ |
| Phân công: mỗi cạnh nối một ứng viên với một công việc phù hợp | Hai phía |

### Câu hỏi tự kiểm tra

1. Giải đấu vòng tròn một lượt có 7 đội thì có bao nhiêu trận?
2. Có đồ thị nào có 7 đỉnh mà mọi đỉnh đều có bậc 3 không?
3. W₅ có bao nhiêu đỉnh, bao nhiêu cạnh?
4. Q₂ và K₂,₂ trùng với đồ thị nào trong họ Cₙ (không tính tên đỉnh)?

<details>
<summary>Đáp án</summary>

1. Số cạnh của K₇: 7 · 6 / 2 = 21 trận.
2. Không. Tổng bậc sẽ là 7 · 3 = 21, một số lẻ, trái với định lý bắt tay.
3. W₅ có 5 đỉnh và 2 · 4 = 8 cạnh: 4 cạnh trên vòng và 4 cạnh nối với tâm.
4. Cả hai đều là C₄: 4 đỉnh, 4 cạnh, nối thành một vòng.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Chọn dạng đồ thị và kéo thanh trượt để thay đổi kích thước. Bảng bên phải đối chiếu số đỉnh, số cạnh đếm được với công thức.

Đánh dấu "Kiểm tra tính hai phía" để tô màu hai phía. Nếu đồ thị không phải là hai phía, demo chỉ ra một chu trình độ dài lẻ.

Gợi ý: chọn Cₙ, bật kiểm tra hai phía rồi kéo n từ 3 đến 10. Kết quả thay đổi theo quy luật nào?
