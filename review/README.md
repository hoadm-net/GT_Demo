# Ôn tập cuối kỳ

Tài liệu ôn tập bám theo **nội dung ôn thi của lớp**. Mọi bảng giải tay đều kẻ theo mẫu đã dùng trong bài giảng.

## Cấu trúc đề thi

- **Thời gian:** 90 phút, làm bài trên giấy.
- **Sinh viên không được sử dụng tài liệu.**

| Phần | Tỉ lệ | Nội dung |
|---|---|---|
| A. Trắc nghiệm | 30% | Tất cả nội dung đã học, **trừ** luồng cực đại trong mạng, thuật toán Bellman–Ford và thuật toán Floyd–Warshall |
| B. Tự luận | 70% | 1. Các phương pháp biểu diễn đồ thị trên máy tính |
| | | 2. Thuật toán tìm kiếm trên đồ thị: BFS, DFS |
| | | 3. Thuật toán tìm đường đi ngắn nhất: Dijkstra |
| | | 4. Thuật toán tìm chu trình/đường đi Euler |

Sau khi ôn xong, làm thử [đề thi thử](./mock-exam.md) trong 90 phút.

## Phần A. Câu hỏi trắc nghiệm

Gồm 44 câu, xếp theo thứ tự các chương. Đáp án ở cuối phần.

**Câu 1.** Một đồ thị vô hướng có 6 đỉnh với bậc lần lượt là 2, 2, 3, 3, 4, 4. Đồ thị có bao nhiêu cạnh?

- A. 8
- B. 9
- C. 12
- D. 18

**Câu 2.** Dãy nào sau đây **không thể** là dãy bậc của một đồ thị vô hướng?

- A. 1, 1, 2, 2
- B. 3, 3, 3, 3
- C. 1, 2, 3, 3, 4
- D. 2, 2, 2

**Câu 3.** Đồ thị đầy đủ K₇ có bao nhiêu cạnh?

- A. 14
- B. 21
- C. 42
- D. 49

**Câu 4.** Đồ thị bánh xe W₆ (6 đỉnh, gồm 1 đỉnh tâm và vòng C₅) có bao nhiêu cạnh?

- A. 6
- B. 10
- C. 12
- D. 15

**Câu 5.** Đỉnh treo là đỉnh

- A. không có cạnh nào liên thuộc với nó
- B. có đúng một cạnh liên thuộc với nó
- C. kề với mọi đỉnh khác
- D. có bậc chẵn

**Câu 6.** Một đồ thị có hướng có tổng bậc ra của các đỉnh bằng 12. Số cung của đồ thị là

- A. 6
- B. 12
- C. 24
- D. Không xác định được

**Câu 7.** Đồ thị nào sau đây là đồ thị hai phía?

- A. K₃
- B. C₅
- C. C₆
- D. W₅

**Câu 8.** Đơn đồ thị vô hướng G có 6 đỉnh và 9 cạnh. Đồ thị bù của G có bao nhiêu cạnh?

- A. 6
- B. 9
- C. 15
- D. 21

**Câu 9.** Đồ thị phẳng là đồ thị

- A. có thể vẽ trên mặt phẳng sao cho các cạnh không cắt nhau
- B. không có chu trình
- C. có mọi đỉnh cùng bậc
- D. có số cạnh bằng số đỉnh

**Câu 10.** Đơn đồ thị là đồ thị

- A. không có khuyên và không có cạnh song song
- B. không có chu trình
- C. liên thông
- D. không có trọng số

**Câu 11.** Trong một cây có ít nhất 2 đỉnh, phát biểu nào đúng?

- A. Không có cạnh nào là cạnh cầu
- B. Mọi cạnh đều là cạnh cầu
- C. Chỉ các cạnh nối với đỉnh treo là cạnh cầu
- D. Mọi đỉnh đều là đỉnh khớp

**Câu 12.** Một đồ thị vô hướng có 10 đỉnh, 3 thành phần liên thông và không có chu trình. Đồ thị có bao nhiêu cạnh?

- A. 7
- B. 9
- C. 10
- D. 13

**Câu 13.** Đường đi đơn đỉnh là đường đi

- A. đi qua mỗi cạnh đúng một lần
- B. đi qua mỗi đỉnh tối đa một lần
- C. có đỉnh đầu trùng đỉnh cuối
- D. đi qua mọi đỉnh của đồ thị

**Câu 14.** Ma trận kề của đồ thị vô hướng luôn

- A. có mọi phần tử bằng 1
- B. đối xứng qua đường chéo chính
- C. có đường chéo chính khác 0
- D. có số phần tử khác 0 bằng số cạnh

**Câu 15.** Với ma trận kề của đồ thị có hướng, bậc vào của đỉnh u bằng

- A. số phần tử khác 0 trên dòng u
- B. số phần tử khác 0 trên cột u
- C. tổng dòng u cộng tổng cột u
- D. phần tử a[u,u]

**Câu 16.** Một đồ thị vô hướng có 9 cạnh. Tổng số phần tử trong các danh sách kề của nó là

- A. 9
- B. 18
- C. 27
- D. 81

**Câu 17.** Cách biểu diễn nào kiểm tra hai đỉnh có kề nhau hay không trong O(1)?

- A. Ma trận kề
- B. Danh sách kề
- C. Danh sách cạnh
- D. Cả ba cách

**Câu 18.** Thuật toán Kruskal cần duyệt các cạnh theo trọng số tăng dần. Cách biểu diễn thuận tiện nhất là

- A. Ma trận kề
- B. Danh sách kề
- C. Danh sách cạnh
- D. Ma trận trọng số

**Câu 19.** Ma trận kề của đồ thị n đỉnh cần bao nhiêu ô nhớ?

- A. O(n)
- B. O(n + m)
- C. O(m)
- D. O(n²)

**Câu 20.** Cấu trúc dữ liệu dùng trong BFS và trong DFS khử đệ quy lần lượt là

- A. Stack, Queue
- B. Queue, Stack
- C. Queue, Queue
- D. Stack, Stack

**Câu 21.** Độ phức tạp của BFS và DFS khi đồ thị lưu bằng danh sách kề là

- A. O(V)
- B. O(V + E)
- C. O(V · E)
- D. O(V²)

**Câu 22.** Trên đồ thị không có trọng số, thuật toán nào tìm được đường đi có ít cạnh nhất từ s đến t?

- A. DFS
- B. BFS
- C. Cả hai
- D. Không thuật toán nào

**Câu 23.** Cho đồ thị vô hướng có các cạnh 1–2, 1–3, 2–4, 3–4, 4–5. Xét các đỉnh kề từ nhỏ đến lớn, thứ tự viếng thăm của DFS xuất phát từ đỉnh 1 là

- A. 1, 2, 3, 4, 5
- B. 1, 2, 4, 3, 5
- C. 1, 3, 4, 2, 5
- D. 1, 2, 4, 5, 3

**Câu 24.** Với đồ thị ở câu trên, thứ tự viếng thăm của BFS xuất phát từ đỉnh 1 là

- A. 1, 2, 3, 4, 5
- B. 1, 2, 4, 3, 5
- C. 1, 3, 2, 4, 5
- D. 1, 2, 4, 5, 3

**Câu 25.** Khi cài đặt DFS bằng Stack, muốn thứ tự viếng thăm giống bản đệ quy thì phải

- A. đánh dấu đỉnh ngay khi thêm vào stack
- B. thêm các đỉnh kề vào stack theo thứ tự đảo ngược
- C. thay stack bằng queue
- D. chỉ thêm đỉnh kề nhỏ nhất vào stack

**Câu 26.** Duyệt đồ thị bằng cách gọi BFS (hoặc DFS) từ mỗi đỉnh chưa viếng thăm. Số lần gọi bằng

- A. số đỉnh
- B. số cạnh
- C. số thành phần liên thông
- D. số chu trình

**Câu 27.** Để kiểm tra cạnh e có phải là cạnh cầu hay không, ta

- A. đếm số cạnh kề với e
- B. xóa e rồi kiểm tra số thành phần liên thông có tăng không
- C. kiểm tra hai đầu của e có bậc 1 không
- D. kiểm tra e có trọng số nhỏ nhất không

**Câu 28.** Thuật toán Dijkstra **không** áp dụng được khi đồ thị

- A. có hướng
- B. có chu trình
- C. có cạnh trọng số âm
- D. không liên thông

**Câu 29.** Ở mỗi lần lặp, thuật toán Dijkstra chọn

- A. đỉnh chưa xét có dist nhỏ nhất
- B. đỉnh chưa xét có nhãn nhỏ nhất
- C. cạnh có trọng số nhỏ nhất
- D. đỉnh kề với đỉnh vừa xét

**Câu 30.** Trong Dijkstra, dist[v] được cập nhật qua đỉnh u khi

- A. dist[v] < dist[u] + w(u,v)
- B. dist[v] > dist[u] + w(u,v)
- C. dist[v] > w(u,v)
- D. dist[u] > dist[v] + w(u,v)

**Câu 31.** Trong bảng giải Dijkstra, ô (8,B) ở cột C có nghĩa là

- A. đường đi ngắn nhất tạm thời từ nguồn đến C dài 8 và đỉnh đứng ngay trước C là B
- B. cạnh (B, C) có trọng số 8
- C. từ C đến B dài 8
- D. C là đỉnh thứ 8 được chọn

**Câu 32.** Một cây có n đỉnh thì có bao nhiêu cạnh?

- A. n
- B. n – 1
- C. n + 1
- D. n(n – 1)/2

**Câu 33.** Đồ thị liên thông có 8 đỉnh và 15 cạnh. Mỗi cây khung của nó có

- A. 7 cạnh
- B. 8 cạnh
- C. 14 cạnh
- D. 15 cạnh

**Câu 34.** Cho đồ thị có các cạnh (a, b, 1), (b, c, 2), (a, c, 3), (c, d, 4), (b, d, 5). Trọng số của cây khung nhỏ nhất là

- A. 6
- B. 7
- C. 8
- D. 10

**Câu 35.** Phát biểu nào đúng về thuật toán Kruskal?

- A. Bắt đầu từ một đỉnh và mở rộng dần cây
- B. Lần lượt chọn cạnh nhỏ nhất không tạo thành chu trình với các cạnh đã chọn
- C. Chỉ dùng cho đồ thị có hướng
- D. Mỗi lần chọn đỉnh có dist nhỏ nhất

**Câu 36.** Trong thuật toán Prim, cạnh (u, v) được chọn ở mỗi lần lặp phải thỏa

- A. u và v đều thuộc cây
- B. u và v đều không thuộc cây
- C. u thuộc cây, v không thuộc cây và trọng số nhỏ nhất
- D. có trọng số nhỏ nhất trong toàn bộ đồ thị

**Câu 37.** Đồ thị vô hướng có chu trình Euler khi và chỉ khi các đỉnh có bậc lớn hơn 0 thuộc cùng một thành phần liên thông và

- A. mọi đỉnh có bậc chẵn
- B. có đúng 2 đỉnh bậc lẻ
- C. mọi đỉnh có bậc lẻ
- D. số cạnh là số chẵn

**Câu 38.** Một đồ thị vô hướng liên thông có bậc các đỉnh là 2, 2, 3, 3, 4. Đồ thị này

- A. có chu trình Euler
- B. có đường đi Euler nhưng không có chu trình Euler
- C. không có đường đi Euler
- D. là đồ thị Hamilton

**Câu 39.** Đồ thị nào sau đây có chu trình Euler?

- A. K₄
- B. K₅
- C. K₆
- D. W₅

**Câu 40.** Đồ thị có hướng liên thông có chu trình Euler khi và chỉ khi mọi đỉnh có

- A. bán bậc vào bằng bán bậc ra
- B. bán bậc vào là số chẵn
- C. tổng bậc là số chẵn
- D. bán bậc ra lớn hơn bán bậc vào

**Câu 41.** Chu trình Hamilton là chu trình đi qua

- A. mỗi cạnh đúng một lần
- B. mỗi đỉnh đúng một lần
- C. mỗi cạnh ít nhất một lần
- D. mỗi đỉnh ít nhất hai lần

**Câu 42.** Đơn đồ thị vô hướng 8 đỉnh. Theo định lý Dirac, đồ thị chắc chắn có chu trình Hamilton nếu mọi đỉnh có bậc ít nhất là

- A. 2
- B. 3
- C. 4
- D. 7

**Câu 43.** Phát biểu nào đúng?

- A. Định lý Dirac là điều kiện cần và đủ để có chu trình Hamilton
- B. Hiện chưa có điều kiện cần và đủ đơn giản để kiểm tra đồ thị có chu trình Hamilton
- C. Đồ thị Euler luôn là đồ thị Hamilton
- D. Đồ thị Hamilton luôn là đồ thị Euler

**Câu 44.** Đơn đồ thị có hướng 6 đỉnh, liên thông mạnh. Theo định lý Houiri, đồ thị chắc chắn có chu trình Hamilton nếu bậc tổng cộng (bán bậc vào cộng bán bậc ra) của mọi đỉnh ít nhất là

- A. 3
- B. 5
- C. 6
- D. 11

<details>
<summary>Đáp án phần A</summary>

| Câu | Đáp án | Giải thích |
|---|---|---|
| 1 | B | Tổng bậc là 18 = 2m, nên m = 9 (định lý bắt tay). |
| 2 | C | Tổng bậc là 13, một số lẻ. Tổng bậc luôn bằng 2m nên phải chẵn. |
| 3 | B | n(n – 1)/2 = 7 · 6 / 2 = 21. |
| 4 | B | 5 cạnh trên vòng và 5 cạnh nối với tâm. |
| 5 | B | Đỉnh treo có bậc 1. Đỉnh không có cạnh nào là đỉnh cô lập. |
| 6 | B | Tổng bậc vào = tổng bậc ra = số cung. |
| 7 | C | Đồ thị hai phía không có chu trình độ dài lẻ. K₃, C₅ và W₅ đều chứa chu trình lẻ. |
| 8 | A | K₆ có 15 cạnh. Số cạnh của G và của đồ thị bù cộng lại bằng 15, nên đồ thị bù có 15 – 9 = 6 cạnh. |
| 9 | A | Theo định nghĩa. Chỉ cần có một cách vẽ như vậy. |
| 10 | A | Đồ thị có khuyên hoặc cạnh song song là đa đồ thị. |
| 11 | B | Bỏ một cạnh bất kỳ thì cây mất tính liên thông. Đỉnh treo không phải là đỉnh khớp. |
| 12 | A | Mỗi thành phần là một cây. Rừng n đỉnh, k cây có n – k = 7 cạnh. |
| 13 | B | Theo định nghĩa. Chu trình là đường đi có đỉnh đầu trùng đỉnh cuối. |
| 14 | B | a[u,v] = a[v,u]. Số phần tử khác 0 bằng 2 lần số cạnh. |
| 15 | B | Cột u ghi các cung đi vào u, dòng u ghi các cung đi ra từ u. |
| 16 | B | Mỗi cạnh (u, v) xuất hiện trong danh sách kề của cả u và v. |
| 17 | A | Chỉ cần đọc ô a[u,v]. Hai cách còn lại phải duyệt danh sách. |
| 18 | C | Danh sách cạnh sắp xếp và duyệt trực tiếp được. |
| 19 | D | Ma trận n × n, không phụ thuộc số cạnh. |
| 20 | B | BFS dùng hàng đợi, DFS dùng ngăn xếp. |
| 21 | B | Mỗi đỉnh và mỗi danh sách kề được duyệt một lần. |
| 22 | B | BFS viếng thăm các đỉnh theo từng mức, từ gần đến xa. |
| 23 | B | 1 → 2 → 4 → 3, quay lui về 4 rồi đi tiếp 5. |
| 24 | A | Mức 1 gồm 2 và 3, mức 2 gồm 4, mức 3 gồm 5. |
| 25 | B | Stack lấy ra phần tử thêm vào sau cùng, nên đỉnh kề nhỏ nhất phải được thêm cuối. |
| 26 | C | Mỗi lần gọi viếng thăm trọn một thành phần liên thông. |
| 27 | B | Theo định nghĩa cạnh cầu. |
| 28 | C | Dijkstra giả định dist của đỉnh đã chọn không giảm nữa, điều này sai khi có cạnh âm. |
| 29 | A | Đây là bước tham lam của thuật toán. |
| 30 | B | Khi đó gán dist[v] = dist[u] + w(u,v) và pre[v] = u. |
| 31 | A | Mỗi ô ghi (dist,pre). |
| 32 | B | Cây là đồ thị liên thông, không có chu trình, có n – 1 cạnh. |
| 33 | A | Cây khung chứa mọi đỉnh nên có n – 1 = 7 cạnh. |
| 34 | B | Chọn (a, b, 1), (b, c, 2), (c, d, 4). Cạnh (a, c, 3) tạo chu trình. |
| 35 | B | Phương án A mô tả thuật toán Prim. |
| 36 | C | Nhờ vậy không bao giờ tạo thành chu trình. |
| 37 | A | Định lý Euler 1. |
| 38 | B | Có đúng 2 đỉnh bậc lẻ nên là đồ thị nửa Euler. |
| 39 | B | K₅ có mọi đỉnh bậc 4. K₄, K₆ và W₅ có đỉnh bậc lẻ. |
| 40 | A | Định lý Euler 3. |
| 41 | B | Đi qua mỗi cạnh đúng một lần là chu trình Euler. |
| 42 | C | deg(v) ≥ n/2 = 4. |
| 43 | B | Dirac và Ore chỉ là điều kiện đủ. Euler và Hamilton là hai tính chất độc lập. |
| 44 | C | deg⁺(v) + deg⁻(v) ≥ n = 6 với mọi đỉnh v. |

</details>

## Phần B. Bài tập tự luận

Cho đồ thị vô hướng, có trọng số G = (V, E), có số đỉnh n = 9, số cạnh m = 17 như hình sau:

![Đồ thị ôn tập gồm 9 đỉnh A đến I và 17 cạnh có trọng số](./class-graph.svg)

Trong quá trình duyệt đồ thị, các đỉnh và các cạnh được xét theo thứ tự alphabet: A → B → C → D → E → F → G → H → I.

Hãy tự làm từng câu trước khi mở lời giải. Có thể nhập đồ thị này vào các demo để xem từng bước. Danh sách cạnh ở câu 1.3 (bỏ dòng đầu) dán được thẳng vào ô "Tự nhập đồ thị".

### 1. Biểu diễn đồ thị trên máy tính

Biểu diễn G bằng: **1.1** ma trận kề, **1.2** danh sách kề, **1.3** danh sách cạnh.

<details>
<summary>Lời giải câu 1</summary>

**1.1. Ma trận kề.** Ô có cạnh ghi trọng số, ô không có cạnh ghi 0. Ma trận đối xứng qua đường chéo chính vì đồ thị vô hướng.

|  | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| **A** | 0 | 2 | 0 | 0 | 0 | 0 | 5 | 4 | 0 |
| **B** | 2 | 0 | 6 | 0 | 0 | 0 | 0 | 3 | 15 |
| **C** | 0 | 6 | 0 | 7 | 10 | 0 | 0 | 0 | 4 |
| **D** | 0 | 0 | 7 | 0 | 2 | 0 | 0 | 0 | 0 |
| **E** | 0 | 0 | 10 | 2 | 0 | 8 | 0 | 0 | 7 |
| **F** | 0 | 0 | 0 | 0 | 8 | 0 | 5 | 0 | 2 |
| **G** | 5 | 0 | 0 | 0 | 0 | 5 | 0 | 6 | 3 |
| **H** | 4 | 3 | 0 | 0 | 0 | 0 | 6 | 0 | 9 |
| **I** | 0 | 15 | 4 | 0 | 7 | 2 | 3 | 9 | 0 |

**1.2. Danh sách kề.** Mỗi đỉnh kề v ghi kèm trọng số w của cạnh (u, v).

| Đỉnh u | Danh sách kề của u, mỗi phần tử là (v, w) |
|---|---|
| A | (B, 2), (G, 5), (H, 4) |
| B | (A, 2), (C, 6), (H, 3), (I, 15) |
| C | (B, 6), (D, 7), (E, 10), (I, 4) |
| D | (C, 7), (E, 2) |
| E | (C, 10), (D, 2), (F, 8), (I, 7) |
| F | (E, 8), (G, 5), (I, 2) |
| G | (A, 5), (F, 5), (H, 6), (I, 3) |
| H | (A, 4), (B, 3), (G, 6), (I, 9) |
| I | (B, 15), (C, 4), (E, 7), (F, 2), (G, 3), (H, 9) |

**1.3. Danh sách cạnh.** Dòng đầu là số cạnh, mỗi dòng sau là một cạnh (u, v, w).

```
17
A B 2
A G 5
A H 4
B C 6
B H 3
B I 15
C D 7
C E 10
C I 4
D E 2
E F 8
E I 7
F G 5
F I 2
G H 6
G I 3
H I 9
```

Demo: [ma trận kề](../05-adjacency-matrix/demo.html), [danh sách kề](../06-adjacency-list/demo.html), [danh sách cạnh](../07-edge-list/demo.html).

</details>

### 2. Thuật toán duyệt đồ thị

**2.1.** Duyệt G bằng thuật toán BFS, xuất phát từ đỉnh C.

**2.2.** Duyệt G bằng thuật toán DFS cài đặt bằng Stack, xuất phát từ đỉnh C. Khi thêm các đỉnh vào stack, thêm theo thứ tự đảo ngược để kết quả duyệt các đỉnh theo thứ tự alphabet.

<details>
<summary>Lời giải câu 2</summary>

**2.1. BFS từ C**

| Lần lặp | Xét đỉnh u | Queue đầu vòng lặp | Các đỉnh v kề u và chưa viếng thăm | Các đỉnh đã viếng thăm | Queue cuối vòng lặp |
|---|---|---|---|---|---|
| Kh/tạo | C | C | - | C | C |
| 1 | C | ∅ | B, D, E, I | C, B, D, E, I | B, D, E, I |
| 2 | B | D, E, I | A, H | C, B, D, E, I, A, H | D, E, I, A, H |
| 3 | D | E, I, A, H | ∅ | C, B, D, E, I, A, H | E, I, A, H |
| 4 | E | I, A, H | F | C, B, D, E, I, A, H, F | I, A, H, F |
| 5 | I | A, H, F | G | C, B, D, E, I, A, H, F, G | A, H, F, G |
| 6 | A | H, F, G | ∅ | C, B, D, E, I, A, H, F, G | H, F, G |
| 7 | H | F, G | ∅ | C, B, D, E, I, A, H, F, G | F, G |
| 8 | F | G | ∅ | C, B, D, E, I, A, H, F, G | G |
| 9 | G | ∅ | ∅ | C, B, D, E, I, A, H, F, G | ∅ |
| Kết thúc |  |  |  |  |  |

Thứ tự các đỉnh được duyệt: **C, B, D, E, I, A, H, F, G**.

**2.2. DFS dùng Stack từ C**

| Lần lặp | u | Stack (→ Top) sau khi lấy đỉnh u | Đánh dấu đã viếng thăm u | Các đỉnh v kề u và chưa viếng thăm | Stack (→ Top) sau khi thêm các đỉnh v |
|---|---|---|---|---|---|
| Kh/tạo | C | - | - | - | C |
| 1 | C | ∅ | C | I, E, D, B | I→E→D→B |
| 2 | B | I→E→D | B | I, H, A | I→E→D→I→H→A |
| 3 | A | I→E→D→I→H | A | H, G | I→E→D→I→H→H→G |
| 4 | G | I→E→D→I→H→H | G | I, H, F | I→E→D→I→H→H→I→H→F |
| 5 | F | I→E→D→I→H→H→I→H | F | I, E | I→E→D→I→H→H→I→H→I→E |
| 6 | E | I→E→D→I→H→H→I→H→I | E | I, D | I→E→D→I→H→H→I→H→I→I→D |
| 7 | D | I→E→D→I→H→H→I→H→I→I | D | ∅ | I→E→D→I→H→H→I→H→I→I |
| 8 | I | I→E→D→I→H→H→I→H→I | I | H | I→E→D→I→H→H→I→H→I→H |
| 9 | H | I→E→D→I→H→H→I→H→I | H | ∅ | I→E→D→I→H→H→I→H→I |
| 10 | I (\*) | I→E→D→I→H→H→I→H | - | - | I→E→D→I→H→H→I→H |
| 11 | H (\*) | I→E→D→I→H→H→I | - | - | I→E→D→I→H→H→I |
| 12 | I (\*) | I→E→D→I→H→H | - | - | I→E→D→I→H→H |
| 13 | H (\*) | I→E→D→I→H | - | - | I→E→D→I→H |
| 14 | H (\*) | I→E→D→I | - | - | I→E→D→I |
| 15 | I (\*) | I→E→D | - | - | I→E→D |
| 16 | D (\*) | I→E | - | - | I→E |
| 17 | E (\*) | I | - | - | I |
| 18 | I (\*) | ∅ | - | - | ∅ |
| Kết thúc |  |  |  |  |  |

Dấu (\*) nghĩa là đỉnh đã được viếng thăm từ trước nên bị bỏ qua.

Thứ tự các đỉnh được duyệt: **C, B, A, G, F, E, D, I, H**.

**Tham khảo: DFS cài đặt đệ quy từ C**, cho cùng thứ tự duyệt:

| Call Stack DFS(u) | Đỉnh u | Các đỉnh đã viếng thăm | Đỉnh v kề u và chưa viếng thăm (chọn đỉnh nhỏ nhất) |
|---|---|---|---|
| C | C | C | B |
| C→B | B | C, B | A |
| C→B→A | A | C, B, A | G |
| C→B→A→G | G | C, B, A, G | F |
| C→B→A→G→F | F | C, B, A, G, F | E |
| C→B→A→G→F→E | E | C, B, A, G, F, E | D |
| C→B→A→G→F→E→D | D | C, B, A, G, F, E, D | - |
| C→B→A→G→F→E | E | - | I |
| C→B→A→G→F→E→I | I | C, B, A, G, F, E, D, I | H |
| C→B→A→G→F→E→I→H | H | C, B, A, G, F, E, D, I, H | - |
| C→B→A→G→F→E→I | I | - | - |
| C→B→A→G→F→E | E | - | - |
| C→B→A→G→F | F | - | - |
| C→B→A→G | G | - | - |
| C→B→A | A | - | - |
| C→B | B | - | - |
| C | C | - | - |
| - |  |  |  |

Demo: [BFS](../08-breadth-first-search/demo.html), [DFS đệ quy](../11-dfs-recursive/demo.html), [DFS dùng stack](../12-dfs-stack/demo.html).

</details>

### 3. Thuật toán tìm đường đi ngắn nhất

**3.1.** Dùng thuật toán Dijkstra tìm đường đi ngắn nhất từ đỉnh A đến tất cả các đỉnh còn lại của G. Vẽ cây đường đi ngắn nhất từ A.

<details>
<summary>Lời giải câu 3</summary>

| Bước | Đỉnh min | A (dist,pre) | B (dist,pre) | C (dist,pre) | D (dist,pre) | E (dist,pre) | F (dist,pre) | G (dist,pre) | H (dist,pre) | I (dist,pre) |
|---|---|---|---|---|---|---|---|---|---|---|
| Kh/tạo | / | (0,-1)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | A |  | (2,A)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (5,A) | (4,A) | (∞,-1) |
| 2 | B |  |  | (8,B) | (∞,-1) | (∞,-1) | (∞,-1) | (5,A) | (4,A)\* | (17,B) |
| 3 | H |  |  | (8,B) | (∞,-1) | (∞,-1) | (∞,-1) | (5,A)\* |  | (13,H) |
| 4 | G |  |  | (8,B)\* | (∞,-1) | (∞,-1) | (10,G) |  |  | (8,G) |
| 5 | C |  |  |  | (15,C) | (18,C) | (10,G) |  |  | (8,G)\* |
| 6 | I |  |  |  | (15,C) | (15,I) | (10,G)\* |  |  |  |
| 7 | F |  |  |  | (15,C)\* | (15,I) |  |  |  |  |
| 8 | D |  |  |  |  | (15,I)\* |  |  |  |  |
| 9 | E |  |  |  |  |  |  |  |  |  |
| Kết quả |  | (0,-1) | (2,A) | (8,B) | (15,C) | (15,I) | (10,G) | (5,A) | (4,A) | (8,G) |

- Mỗi ô ghi (dist,pre). Dấu \* là đỉnh có dist nhỏ nhất, được chọn làm đỉnh min ở bước kế tiếp. Đỉnh đã chọn thì để trống.
- Ở bước 4, C và I cùng có dist = 8. Ở bước 7, D và E cùng có dist = 15. Khi bằng nhau, chọn đỉnh đứng trước theo alphabet.

**Kết quả:**

| Đến đỉnh | Độ dài | Đường đi ngắn nhất từ A |
|---|---|---|
| B | 2 | A → B |
| C | 8 | A → B → C |
| D | 15 | A → B → C → D |
| E | 15 | A → G → I → E |
| F | 10 | A → G → F |
| G | 5 | A → G |
| H | 4 | A → H |
| I | 8 | A → G → I |

**Cây đường đi ngắn nhất** gồm các cạnh (pre[v], v): (A, B), (B, C), (C, D), (I, E), (G, F), (A, G), (A, H), (G, I).

![Cây đường đi ngắn nhất từ A, các cạnh của cây được tô đậm](./class-graph-tree.svg)

Demo: [Dijkstra](../16-dijkstra/demo.html).

</details>

**3.2. Thuật toán Bellman–Ford** và **3.3. Thuật toán Floyd–Warshall** không có trong đề thi. Nếu muốn xem lại: [chủ đề 18](../18-bellman-ford/), [chủ đề 19](../19-floyd-warshall/).

### 4. Cây khung nhỏ nhất

Hai thuật toán này không nằm trong phần tự luận, nhưng có thể xuất hiện trong phần trắc nghiệm.

**4.1.** Tìm cây khung nhỏ nhất của G bằng thuật toán Kruskal.

**4.2.** Tìm cây khung nhỏ nhất của G bằng thuật toán Prim, bắt đầu từ đỉnh A.

<details>
<summary>Lời giải câu 4</summary>

**4.1. Kruskal.** Cần chọn n – 1 = 8 cạnh. Các cạnh cùng trọng số xếp theo alphabet.

| Bước 1: danh sách cạnh xếp tăng dần theo trọng số | Bước 2: lần lượt chọn cạnh không tạo thành chu trình |
|---|---|
| (A, B, 2) | Chọn (1) |
| (D, E, 2) | Chọn (2) |
| (F, I, 2) | Chọn (3) |
| (B, H, 3) | Chọn (4) |
| (G, I, 3) | Chọn (5) |
| (A, H, 4) | Không chọn vì tạo thành chu trình với các cạnh (1) và (4) |
| (C, I, 4) | Chọn (6) |
| (A, G, 5) | Chọn (7) |
| (F, G, 5) | Không chọn vì tạo thành chu trình với các cạnh (3) và (5) |
| (B, C, 6) | Không chọn vì tạo thành chu trình với các cạnh (1), (5), (6) và (7) |
| (G, H, 6) | Không chọn vì tạo thành chu trình với các cạnh (1), (4) và (7) |
| (C, D, 7) | Chọn (8). Đã chọn đủ 8 cạnh nên dừng thuật toán |
| (E, I, 7) |  |
| (E, F, 8) |  |
| (H, I, 9) |  |
| (C, E, 10) |  |
| (B, I, 15) |  |

Cây khung nhỏ nhất là T = {(A, B, 2), (D, E, 2), (F, I, 2), (B, H, 3), (G, I, 3), (C, I, 4), (A, G, 5), (C, D, 7)}, có tổng trọng số = 2 + 2 + 2 + 3 + 3 + 4 + 5 + 7 = **28**.

**4.2. Prim từ A.** Mỗi cạnh ghi (u,v,w), với u thuộc cây và v ngoài cây.

| Lần lặp | Các cạnh được xét | Cạnh được chọn | Các đỉnh v ∈ T | T |
|---|---|---|---|---|
| Khởi tạo | - | - | A | ∅ |
| 1 | (A,B,2); (A,G,5); (A,H,4) | (A,B,2) | A, B | (A,B,2) |
| 2 | (A,G,5); (A,H,4); (B,C,6); (B,H,3); (B,I,15) | (B,H,3) | A, B, H | (A,B,2); (B,H,3) |
| 3 | (A,G,5); (B,C,6); (B,I,15); (H,G,6); (H,I,9) | (A,G,5) | A, B, H, G | (A,B,2); (B,H,3); (A,G,5) |
| 4 | (B,C,6); (B,I,15); (H,I,9); (G,F,5); (G,I,3) | (G,I,3) | A, B, H, G, I | (A,B,2); (B,H,3); (A,G,5); (G,I,3) |
| 5 | (B,C,6); (G,F,5); (I,C,4); (I,E,7); (I,F,2) | (I,F,2) | A, B, H, G, I, F | (A,B,2); (B,H,3); (A,G,5); (G,I,3); (I,F,2) |
| 6 | (B,C,6); (I,C,4); (I,E,7); (F,E,8) | (I,C,4) | A, B, H, G, I, F, C | (A,B,2); (B,H,3); (A,G,5); (G,I,3); (I,F,2); (I,C,4) |
| 7 | (I,E,7); (F,E,8); (C,D,7); (C,E,10) | (I,E,7) | A, B, H, G, I, F, C, E | (A,B,2); (B,H,3); (A,G,5); (G,I,3); (I,F,2); (I,C,4); (I,E,7) |
| 8 | (C,D,7); (E,D,2) | (E,D,2) | A, B, H, G, I, F, C, E, D | (A,B,2); (B,H,3); (A,G,5); (G,I,3); (I,F,2); (I,C,4); (I,E,7); (E,D,2) |

Cây khung nhỏ nhất có tổng trọng số = 2 + 3 + 5 + 3 + 2 + 4 + 7 + 2 = **28**, bằng với kết quả của Kruskal.

Demo: [Kruskal](../22-kruskal/demo.html), [Prim](../23-prim/demo.html).

</details>

### 5. Đồ thị Euler và Hamilton

**5.1.** G có chu trình Euler không? Có đường đi Euler không? Vì sao?

**5.2.** Nếu có, dùng thuật toán Hierholzer (sử dụng Stack) để tìm chu trình hoặc đường đi Euler.

<details>
<summary>Lời giải câu 5</summary>

**5.1.** Bậc của các đỉnh:

| Đỉnh | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| Bậc | 3 | 4 | 4 | 2 | 4 | 3 | 4 | 4 | 6 |

- G liên thông, nên các đỉnh có bậc lớn hơn 0 thuộc cùng một thành phần liên thông.
- Có đúng 2 đỉnh bậc lẻ là **A** và **F**, các đỉnh còn lại có bậc chẵn.

Vậy G **không có chu trình Euler** (vì có đỉnh bậc lẻ) nhưng **có đường đi Euler** (định lý Euler 2). G là đồ thị nửa Euler. Đường đi Euler bắt đầu tại một trong hai đỉnh A, F và kết thúc tại đỉnh còn lại.

**5.2.** Bắt đầu từ đỉnh bậc lẻ A. Mỗi dòng xét đỉnh u trên cùng của Stack. Nếu u còn cạnh (u, v) chưa đi qua thì đẩy v vào Stack, với v nhỏ nhất theo alphabet. Nếu không còn, chuyển u sang eulerStack.

| Stack | u | v | eulerStack |
|---|---|---|---|
| A | A | B | ∅ |
| A, B | B | C | ∅ |
| A, B, C | C | D | ∅ |
| A, B, C, D | D | E | ∅ |
| A, B, C, D, E | E | C | ∅ |
| A, B, C, D, E, C | C | I | ∅ |
| A, B, C, D, E, C, I | I | B | ∅ |
| A, B, C, D, E, C, I, B | B | H | ∅ |
| A, B, C, D, E, C, I, B, H | H | A | ∅ |
| A, B, C, D, E, C, I, B, H, A | A | G | ∅ |
| A, B, C, D, E, C, I, B, H, A, G | G | F | ∅ |
| A, B, C, D, E, C, I, B, H, A, G, F | F | E | ∅ |
| A, B, C, D, E, C, I, B, H, A, G, F, E | E | I | ∅ |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I | I | F | ∅ |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, F | F | - | F |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I | I | G | F |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, G | G | H | F |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, G, H | H | I | F |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, G, H, I | I | - | F, I |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, G, H | H | - | F, I, H |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I, G | G | - | F, I, H, G |
| A, B, C, D, E, C, I, B, H, A, G, F, E, I | I | - | F, I, H, G, I |
| A, B, C, D, E, C, I, B, H, A, G, F, E | E | - | F, I, H, G, I, E |
| A, B, C, D, E, C, I, B, H, A, G, F | F | - | F, I, H, G, I, E, F |
| A, B, C, D, E, C, I, B, H, A, G | G | - | F, I, H, G, I, E, F, G |
| A, B, C, D, E, C, I, B, H, A | A | - | F, I, H, G, I, E, F, G, A |
| A, B, C, D, E, C, I, B, H | H | - | F, I, H, G, I, E, F, G, A, H |
| A, B, C, D, E, C, I, B | B | - | F, I, H, G, I, E, F, G, A, H, B |
| A, B, C, D, E, C, I | I | - | F, I, H, G, I, E, F, G, A, H, B, I |
| A, B, C, D, E, C | C | - | F, I, H, G, I, E, F, G, A, H, B, I, C |
| A, B, C, D, E | E | - | F, I, H, G, I, E, F, G, A, H, B, I, C, E |
| A, B, C, D | D | - | F, I, H, G, I, E, F, G, A, H, B, I, C, E, D |
| A, B, C | C | - | F, I, H, G, I, E, F, G, A, H, B, I, C, E, D, C |
| A, B | B | - | F, I, H, G, I, E, F, G, A, H, B, I, C, E, D, C, B |
| A | A | - | F, I, H, G, I, E, F, G, A, H, B, I, C, E, D, C, B, A |
| ∅ |  |  | F, I, H, G, I, E, F, G, A, H, B, I, C, E, D, C, B, A |

Lấy lần lượt từng phần tử từ đỉnh eulerStack, ta được đường đi Euler qua đủ 17 cạnh:

**A → B → C → D → E → C → I → B → H → A → G → F → E → I → G → H → I → F**

Demo: [tìm chu trình, đường đi Euler](../25-euler-circuit-algorithm/demo.html).

</details>

**5.3. Thuật toán tìm chu trình Hamilton** không có trong phần tự luận. Phần định nghĩa và các định lý vẫn có thể xuất hiện trong trắc nghiệm: [chủ đề 26](../26-hamilton-graph-fundamentals/).

## Nội dung không thi

| Nội dung | Bài học |
|---|---|
| Thuật toán Bellman–Ford | [Chủ đề 17](../17-dijkstra-negative-weights/), [18](../18-bellman-ford/) |
| Thuật toán Floyd–Warshall | [Chủ đề 19](../19-floyd-warshall/) |
| Luồng cực đại trong mạng | [Chủ đề 28](../28-flow-network-fundamentals/), [29](../29-minimum-cut/), [30](../30-ford-fulkerson/) |
