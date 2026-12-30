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

### 4. Đồ thị bù

Cho đơn đồ thị vô hướng G = (V, E). Đồ thị H là **đồ thị bù** (complement graph) của G nếu:

- H có **cùng tập đỉnh** với G;
- H chứa đúng những cạnh **cần thêm vào G** để G trở thành đồ thị đầy đủ.

Nói cách khác, hai đỉnh kề nhau trong H khi và chỉ khi chúng **không** kề nhau trong G. Viết gọn: H = (V, K \ E), với K là tập tất cả các cặp gồm 2 đỉnh phân biệt của V.

![Đồ thị G, đồ thị bù H và K5](./complement.svg)

Với đồ thị n đỉnh, từ định nghĩa suy ra:

| Tính chất | Công thức | Trong hình (n = 5) |
|---|---|---|
| Số cạnh của G và H cộng lại bằng số cạnh của Kₙ | m(G) + m(H) = n(n – 1)/2 | 6 + 4 = 10 |
| Bậc của một đỉnh trong G và trong H cộng lại bằng n – 1 | deg_H(v) = n – 1 – deg_G(v) | Đỉnh 1: bậc 3 trong G, bậc 4 – 3 = 1 trong H |
| Lấy bù hai lần thì được đồ thị ban đầu | Bù của H là G | |

Một vài trường hợp quen thuộc:

- Đồ thị bù của Kₙ gồm n đỉnh cô lập, không có cạnh nào.
- Đồ thị bù của Kₘ,ₙ gồm hai phần rời nhau là Kₘ và Kₙ: các đỉnh cùng phía trước đây không kề nhau, nay kề nhau hết.

### 5. Đồ thị phẳng

**Đồ thị phẳng** (planar graph) là đồ thị **có thể vẽ được** trên một mặt phẳng sao cho **các cạnh không cắt nhau**, tức là hai cạnh chỉ gặp nhau tại đỉnh chung.

![K4 vẽ theo hai cách, và K3,3](./planar.svg)

Tính phẳng là tính chất của **đồ thị**, không phải của một hình vẽ. K₄ vẽ theo hình vuông thì có hai đường chéo cắt nhau, nhưng đưa một đỉnh vào giữa tam giác thì không còn cạnh nào cắt nhau. Chỉ cần có **một** cách vẽ như vậy, đồ thị là phẳng.

Ngược lại, K₃,₃ và K₅ **không phẳng**: dù vẽ cách nào cũng có ít nhất hai cạnh cắt nhau.

| Đồ thị | Phẳng khi |
|---|---|
| Pₙ, Cₙ, Wₙ | Luôn phẳng |
| Kₙ | n ≤ 4 |
| Kₘ,ₙ | m ≤ 2 hoặc n ≤ 2 |
| Qₙ | n ≤ 3 |

Đồ thị phẳng xuất hiện khi thiết kế **mạch in**: các đường dẫn điện trên cùng một lớp không được cắt nhau.

## Ví dụ

### Trong thực tế

| Tình huống | Dạng đồ thị |
|---|---|
| Giải đấu vòng tròn một lượt, mỗi trận là một cạnh | Kₙ |
| Mạng máy tính nối qua một switch trung tâm | Hình sao K₁,ₙ |
| Mạng vòng (ring) | Cₙ |
| Phân công: mỗi cạnh nối một ứng viên với một công việc phù hợp | Hai phía |
| Đồ thị "quen nhau" của một nhóm người, đổi thành đồ thị "chưa quen nhau" | Đồ thị bù |
| Các đường dẫn điện trên một lớp của bảng mạch in | Phẳng |

### Câu hỏi tự kiểm tra

1. Giải đấu vòng tròn một lượt có 7 đội thì có bao nhiêu trận?
2. Có đồ thị nào có 7 đỉnh mà mọi đỉnh đều có bậc 3 không?
3. W₅ có bao nhiêu đỉnh, bao nhiêu cạnh?
4. Q₂ và K₂,₂ trùng với đồ thị nào trong họ Cₙ (không tính tên đỉnh)?
5. Đơn đồ thị G có 6 đỉnh và 9 cạnh. Đồ thị bù của G có bao nhiêu cạnh? Một đỉnh có bậc 2 trong G thì có bậc mấy trong đồ thị bù?
6. Đồ thị bù của C₄ gồm những cạnh nào? Đồ thị bù của C₅ là đồ thị gì?
7. Hình vẽ một đồ thị có hai cạnh cắt nhau. Có thể kết luận đồ thị đó không phẳng không?

<details>
<summary>Đáp án</summary>

1. Số cạnh của K₇: 7 · 6 / 2 = 21 trận.
2. Không. Tổng bậc sẽ là 7 · 3 = 21, một số lẻ, trái với định lý bắt tay.
3. W₅ có 5 đỉnh và 2 · 4 = 8 cạnh: 4 cạnh trên vòng và 4 cạnh nối với tâm.
4. Cả hai đều là C₄: 4 đỉnh, 4 cạnh, nối thành một vòng.
5. K₆ có 6 · 5 / 2 = 15 cạnh, nên đồ thị bù có 15 – 9 = 6 cạnh. Đỉnh bậc 2 trong G có bậc 6 – 1 – 2 = 3 trong đồ thị bù.
6. Với C₄ có các cạnh (1, 2), (2, 3), (3, 4), (4, 1), đồ thị bù chỉ gồm hai cạnh rời nhau (1, 3) và (2, 4). Đồ thị bù của C₅ lại là một vòng 5 đỉnh: mỗi đỉnh có bậc 5 – 1 – 2 = 2, và các cạnh 1–3, 3–5, 5–2, 2–4, 4–1 nối thành một vòng.
7. Không. Phải xét mọi cách vẽ. K₄ vẽ theo hình vuông có hai đường chéo cắt nhau, nhưng vẫn là đồ thị phẳng vì có cách vẽ khác không có cạnh nào cắt nhau.

</details>

## Demo

Mở [demo.html](./demo.html) trực tiếp bằng trình duyệt. Chọn dạng đồ thị và kéo thanh trượt để thay đổi kích thước. Bảng bên phải đối chiếu số đỉnh, số cạnh đếm được với công thức.

Đánh dấu "Kiểm tra tính hai phía" để tô màu hai phía. Nếu đồ thị không phải là hai phía, demo chỉ ra một chu trình độ dài lẻ.

Đánh dấu "Vẽ đồ thị bù" để xem đồ thị bù của dạng đang chọn. Các đỉnh được xếp lại trên một đường tròn để dễ nhìn các cạnh.

Gợi ý:

- Chọn Cₙ, bật kiểm tra hai phía rồi kéo n từ 3 đến 10. Kết quả thay đổi theo quy luật nào?
- Chọn Kₘ,ₙ rồi bật đồ thị bù. Vì sao đồ thị tách thành hai phần rời nhau?
