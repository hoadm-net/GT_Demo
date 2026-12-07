# Định nghĩa & phân loại đồ thị

## Khái niệm

**Đồ thị (graph)** là mô hình gồm các đối tượng và mối quan hệ giữa chúng, ký hiệu **G = (V, E)**, trong đó:

- **V** (vertices) là tập **đỉnh**, hữu hạn và khác rỗng, biểu diễn các đối tượng.
- **E** (edges) là tập **cạnh**, mỗi cạnh nối hai đỉnh và biểu diễn một mối quan hệ.

Ta thường ký hiệu n = |V| là số đỉnh, m = |E| là số cạnh.

Đồ thị chỉ quan tâm **đỉnh nào nối với đỉnh nào**. Vị trí các đỉnh, cạnh vẽ thẳng hay cong đều không quan trọng: hai hình vẽ khác nhau vẫn có thể là cùng một đồ thị.

## Giải thích chi tiết

Để phân loại một đồ thị, ta trả lời ba câu hỏi: cạnh có hướng không, có cạnh song song hoặc khuyên không, và cạnh có trọng số không.

![Các loại đồ thị](./graph-types.svg)  *Màu cam: cạnh song song và khuyên.*

### 1. Cạnh có hướng không?

| | Đồ thị vô hướng | Đồ thị có hướng |
|---|---|---|
| Tên gọi của E | Tập **cạnh** (edge) | Tập **cung** (arc) |
| Mỗi phần tử là | Cặp **không** có thứ tự {u, v} | Cặp **có** thứ tự (u, v), đi từ u đến v |
| Đổi chỗ u và v | {u, v} = {v, u} | (u, v) ≠ (v, u) |
| Ví dụ | Kết bạn trên Facebook, đường hai chiều | Theo dõi trên Instagram, đường một chiều |

### 2. Có cạnh song song hoặc khuyên không?

- **Cạnh song song** (cạnh bội): nhiều cạnh cùng nối một cặp đỉnh. Với đồ thị có hướng, các cung song song phải **cùng chiều**.
- **Khuyên** (loop): cạnh nối một đỉnh với chính nó.

| Loại đồ thị vô hướng | Cạnh song song | Khuyên |
|---|---|---|
| **Đơn đồ thị** (simple graph) | Không | Không |
| **Đa đồ thị** (multigraph) | Cho phép | Không |
| **Giả đồ thị** (pseudograph) | Cho phép | Cho phép |

Với đồ thị có hướng:

- **Đơn đồ thị có hướng** không có cung song song và không có khuyên. Nó vẫn có thể chứa đồng thời (u, v) và (v, u), vì đây là hai cung **ngược chiều**.
- **Đa đồ thị có hướng** cho phép cung song song.

Khi có cạnh song song, E không còn là tập hợp theo nghĩa thông thường, vì một cặp đỉnh có thể xuất hiện nhiều lần.

> Tên gọi có thể khác nhau giữa các tài liệu. Chẳng hạn, có sách cho phép đa đồ thị chứa khuyên. Khi đọc tài liệu khác, cần xem lại định nghĩa của tác giả.

### 3. Cạnh có trọng số không?

**Đồ thị có trọng số** (weighted graph) gán cho mỗi cạnh e một số w(e), chẳng hạn độ dài, chi phí hoặc thời gian. Trọng số có thể âm, ví dụ khi cạnh biểu diễn một khoản lãi hay lỗ.

Ba câu hỏi trên độc lập với nhau. Ví dụ, bản đồ đường một chiều có ghi độ dài là đồ thị **có hướng** và **có trọng số**.

### Số cạnh tối đa của đơn đồ thị n đỉnh

| Loại | Số cạnh tối đa | Lý do |
|---|---|---|
| Vô hướng | n(n – 1)/2 | Mỗi cặp đỉnh có tối đa 1 cạnh |
| Có hướng | n(n – 1) | Mỗi cặp đỉnh có tối đa 2 cung ngược chiều |

Với n = 5, đơn đồ thị vô hướng có tối đa 10 cạnh, còn đơn đồ thị có hướng có tối đa 20 cung.

## Ví dụ

### Từ hình vẽ sang ký hiệu

Đơn đồ thị vô hướng ở góc trên bên trái của hình:

```
V = {A, B, C, D}
E = {{A, B}, {A, C}, {B, C}, {C, D}}
n = 4, m = 4
```

Đơn đồ thị có hướng ở góc dưới bên trái:

```
V = {A, B, C, D}
E = {(A, B), (B, A), (A, C), (C, B), (C, D)}
n = 4, m = 5
```

### Mô hình hóa bài toán thực tế

| Bài toán | Đỉnh | Cạnh | Loại đồ thị |
|---|---|---|---|
| Quan hệ bạn bè | Người dùng | Hai người là bạn | Vô hướng, đơn |
| Liên kết giữa các trang web | Trang web | Trang u có liên kết đến trang v | Có hướng |
| Điều kiện học trước | Học phần | u phải học trước v | Có hướng, đơn |
| Khoảng cách đường bộ giữa các thành phố | Thành phố | Đường nối trực tiếp, kèm số km | Vô hướng, có trọng số |
| Các chuyến bay trong ngày | Sân bay | Mỗi chuyến bay từ u đến v | Có hướng, đa đồ thị |

### Câu hỏi tự kiểm tra

1. Đồ thị có hướng gồm hai cung (A, B) và (B, A) có phải là đơn đồ thị không?
2. Một đơn đồ thị vô hướng có 6 đỉnh thì có tối đa bao nhiêu cạnh? Có thể có đúng 16 cạnh không?
3. Một nhóm sinh viên nhắn tin cho nhau, ta cần lưu **từng tin nhắn** kèm người gửi và người nhận. Nên dùng loại đồ thị nào?

<details>
<summary>Đáp án</summary>

1. Có. Hai cung này ngược chiều nên không phải là cung song song.
2. Tối đa 6 · 5 / 2 = 15 cạnh, nên không thể có 16 cạnh.
3. Đa đồ thị có hướng: mỗi tin nhắn là một cung từ người gửi đến người nhận, và một người có thể gửi nhiều tin cho cùng một người.

</details>
