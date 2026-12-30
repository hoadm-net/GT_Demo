# Đề thi thử cuối kỳ

**Môn:** Thuật toán đồ thị. **Thời gian:** 90 phút. **Hình thức:** làm bài trên giấy, **không được sử dụng tài liệu**.

Đây là đề tự luyện theo cấu trúc trong [nội dung ôn thi](./README.md), không phải đề thi chính thức. Thang điểm là gợi ý. Đáp án ở cuối trang.

## Phần A. Trắc nghiệm (3 điểm)

Mỗi câu 0,25 điểm. Chọn một phương án đúng.

**Câu 1.** Một đồ thị vô hướng có 7 đỉnh, mỗi đỉnh có bậc 4. Đồ thị có bao nhiêu cạnh?

- A. 7
- B. 14
- C. 21
- D. 28

**Câu 2.** Trong đơn đồ thị vô hướng có n đỉnh, bậc lớn nhất mà một đỉnh có thể có là

- A. n
- B. n – 1
- C. n + 1
- D. 2n

**Câu 3.** Đồ thị vòng Cₙ là đồ thị hai phía khi và chỉ khi

- A. n là số chẵn
- B. n là số lẻ
- C. n ≥ 3
- D. n là số nguyên tố

**Câu 4.** Ma trận kề của một đồ thị vô hướng, không có khuyên, có 12 phần tử khác 0. Đồ thị có bao nhiêu cạnh?

- A. 6
- B. 12
- C. 24
- D. 144

**Câu 5.** Với danh sách kề của đồ thị có hướng, tổng số phần tử của tất cả các danh sách bằng

- A. số đỉnh
- B. số cung
- C. 2 lần số cung
- D. bình phương số đỉnh

**Câu 6.** Trong thuật toán BFS, một đỉnh được đánh dấu đã viếng thăm khi

- A. được thêm vào queue
- B. được lấy ra khỏi queue
- C. mọi đỉnh kề của nó đã được xét
- D. thuật toán kết thúc

**Câu 7.** Trong thuật toán DFS cài đặt bằng Stack (đánh dấu khi lấy ra), phát biểu nào đúng?

- A. Mỗi đỉnh chỉ xuất hiện trong stack một lần
- B. Một đỉnh có thể xuất hiện trong stack nhiều lần
- C. Stack không bao giờ chứa quá 2 đỉnh
- D. Đỉnh được đánh dấu khi thêm vào stack

**Câu 8.** Trong thuật toán Dijkstra, sau khi một đỉnh được chọn làm đỉnh min thì dist của đỉnh đó

- A. có thể giảm tiếp
- B. không thay đổi nữa
- C. được gán lại bằng ∞
- D. được gán bằng 0

**Câu 9.** Một đồ thị vô hướng liên thông có 9 đỉnh và không có chu trình. Đồ thị có bao nhiêu cạnh?

- A. 8
- B. 9
- C. 10
- D. 36

**Câu 10.** Thuật toán Kruskal trên đồ thị liên thông n đỉnh dừng khi

- A. đã xét hết mọi cạnh có trọng số nhỏ nhất
- B. đã chọn đủ n – 1 cạnh
- C. đã chọn đủ n cạnh
- D. gặp cạnh đầu tiên tạo thành chu trình

**Câu 11.** Một đồ thị vô hướng liên thông có bậc các đỉnh là 2, 4, 4, 4, 2. Đồ thị này

- A. có chu trình Euler
- B. chỉ có đường đi Euler
- C. không có đường đi Euler
- D. không xác định được

**Câu 12.** Đồ thị nào sau đây chắc chắn có chu trình Hamilton?

- A. Cây có 5 đỉnh
- B. Đồ thị đầy đủ K₅
- C. Đồ thị có một đỉnh treo
- D. Đồ thị không liên thông

## Phần B. Tự luận (7 điểm)

Cho đồ thị vô hướng, có trọng số G = (V, E) gồm 8 đỉnh và 12 cạnh như hình sau:

![Đồ thị G gồm 8 đỉnh A đến H và 12 cạnh có trọng số](./exam-graph.svg)

Trong quá trình duyệt đồ thị, các đỉnh và các cạnh được xét theo thứ tự alphabet.

### Câu 1 (1,5 điểm)

Biểu diễn đồ thị G bằng:

a) (0,5 điểm) Ma trận kề.

b) (0,5 điểm) Danh sách kề.

c) (0,5 điểm) Danh sách cạnh.

### Câu 2 (2 điểm)

a) (1 điểm) Duyệt G bằng thuật toán BFS, xuất phát từ đỉnh A. Trình bày theo bảng:

| Lần lặp | Xét đỉnh u | Queue đầu vòng lặp | Các đỉnh v kề u và chưa viếng thăm | Các đỉnh đã viếng thăm | Queue cuối vòng lặp |
|---|---|---|---|---|---|
| Kh/tạo | | | | | |
| … | | | | | |

b) (1 điểm) Duyệt G bằng thuật toán DFS cài đặt bằng Stack, xuất phát từ đỉnh A. Các đỉnh được thêm vào stack theo thứ tự đảo ngược. Trình bày theo bảng:

| Lần lặp | u | Stack (→ Top) sau khi lấy đỉnh u | Đánh dấu đã viếng thăm u | Các đỉnh v kề u và chưa viếng thăm | Stack (→ Top) sau khi thêm các đỉnh v |
|---|---|---|---|---|---|
| Kh/tạo | | | | | |
| … | | | | | |

### Câu 3 (2 điểm)

a) (1,5 điểm) Dùng thuật toán Dijkstra tìm đường đi ngắn nhất từ đỉnh A đến tất cả các đỉnh còn lại của G. Trình bày theo bảng:

| Bước | Đỉnh min | A (dist,pre) | B (dist,pre) | C (dist,pre) | D (dist,pre) | E (dist,pre) | F (dist,pre) | G (dist,pre) | H (dist,pre) |
|---|---|---|---|---|---|---|---|---|---|
| Kh/tạo | / | (0,-1)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | | | | | | | | | |
| … | | | | | | | | | |

b) (0,5 điểm) Vẽ cây đường đi ngắn nhất từ A. Cho biết đường đi ngắn nhất từ A đến H và độ dài của nó.

### Câu 4 (1,5 điểm)

a) (0,5 điểm) Đồ thị G ở trên có chu trình Euler không? Có đường đi Euler không? Giải thích.

b) (1 điểm) Cho đồ thị vô hướng H như hình dưới. Chứng tỏ H có chu trình Euler, rồi dùng thuật toán Hierholzer (sử dụng Stack) tìm một chu trình Euler xuất phát từ đỉnh A. Trình bày theo bảng gồm các cột: Stack, u, v, eulerStack.

![Đồ thị H gồm 6 đỉnh A đến F và 9 cạnh](./exam-euler.svg)

## Đáp án và thang điểm gợi ý

<details>
<summary>Phần A</summary>

| Câu | Đáp án | Giải thích |
|---|---|---|
| 1 | B | Tổng bậc là 28 = 2m, nên m = 14. |
| 2 | B | Một đỉnh kề được với nhiều nhất n – 1 đỉnh còn lại. |
| 3 | A | Cₙ là một chu trình độ dài n, và đồ thị hai phía không có chu trình lẻ. |
| 4 | A | Mỗi cạnh ứng với 2 ô đối xứng. |
| 5 | B | Mỗi cung (u, v) chỉ xuất hiện trong danh sách kề của u. |
| 6 | A | Nhờ vậy mỗi đỉnh chỉ vào queue một lần. |
| 7 | B | Vì chưa đánh dấu lúc thêm vào. Bản cũ bị bỏ qua khi lấy ra. |
| 8 | B | Đó là giá trị tối ưu, với điều kiện đồ thị không có cạnh âm. |
| 9 | A | Đó là một cây, có n – 1 = 8 cạnh. |
| 10 | B | Cây khung có đúng n – 1 cạnh. |
| 11 | A | Mọi đỉnh có bậc chẵn và đồ thị liên thông. |
| 12 | B | Kₙ với n ≥ 3 luôn có chu trình Hamilton. Ba đồ thị còn lại không thể có. |

</details>

<details>
<summary>Câu 1</summary>

**a) Ma trận kề.** Ô không có cạnh ghi 0. Thiếu tính đối xứng hoặc sai quá 2 ô: không cho điểm ý này.

|  | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| **A** | 0 | 0 | 4 | 2 | 0 | 0 | 0 | 0 |
| **B** | 0 | 0 | 3 | 0 | 6 | 0 | 0 | 7 |
| **C** | 4 | 3 | 0 | 1 | 8 | 0 | 0 | 0 |
| **D** | 2 | 0 | 1 | 0 | 0 | 3 | 10 | 0 |
| **E** | 0 | 6 | 8 | 0 | 0 | 0 | 2 | 4 |
| **F** | 0 | 0 | 0 | 3 | 0 | 0 | 8 | 0 |
| **G** | 0 | 0 | 0 | 10 | 2 | 8 | 0 | 0 |
| **H** | 0 | 7 | 0 | 0 | 4 | 0 | 0 | 0 |

**b) Danh sách kề.** Mỗi phần tử là (v, w).

| Đỉnh u | Danh sách kề của u, mỗi phần tử là (v, w) |
|---|---|
| A | (C, 4), (D, 2) |
| B | (C, 3), (E, 6), (H, 7) |
| C | (A, 4), (B, 3), (D, 1), (E, 8) |
| D | (A, 2), (C, 1), (F, 3), (G, 10) |
| E | (B, 6), (C, 8), (G, 2), (H, 4) |
| F | (D, 3), (G, 8) |
| G | (D, 10), (E, 2), (F, 8) |
| H | (B, 7), (E, 4) |

**c) Danh sách cạnh.** Dòng đầu là số cạnh.

```
12
A C 4
A D 2
B C 3
B E 6
B H 7
C D 1
C E 8
D F 3
D G 10
E G 2
E H 4
F G 8
```

</details>

<details>
<summary>Câu 2</summary>

**a) BFS từ A.** Bảng đúng: 0,75 điểm. Thứ tự duyệt: 0,25 điểm.

| Lần lặp | Xét đỉnh u | Queue đầu vòng lặp | Các đỉnh v kề u và chưa viếng thăm | Các đỉnh đã viếng thăm | Queue cuối vòng lặp |
|---|---|---|---|---|---|
| Kh/tạo | A | A | - | A | A |
| 1 | A | ∅ | C, D | A, C, D | C, D |
| 2 | C | D | B, E | A, C, D, B, E | D, B, E |
| 3 | D | B, E | F, G | A, C, D, B, E, F, G | B, E, F, G |
| 4 | B | E, F, G | H | A, C, D, B, E, F, G, H | E, F, G, H |
| 5 | E | F, G, H | ∅ | A, C, D, B, E, F, G, H | F, G, H |
| 6 | F | G, H | ∅ | A, C, D, B, E, F, G, H | G, H |
| 7 | G | H | ∅ | A, C, D, B, E, F, G, H | H |
| 8 | H | ∅ | ∅ | A, C, D, B, E, F, G, H | ∅ |
| Kết thúc |  |  |  |  |  |

Thứ tự các đỉnh được duyệt: **A, C, D, B, E, F, G, H**.

**b) DFS dùng Stack từ A.** Bảng đúng: 0,75 điểm. Thứ tự duyệt: 0,25 điểm.

| Lần lặp | u | Stack (→ Top) sau khi lấy đỉnh u | Đánh dấu đã viếng thăm u | Các đỉnh v kề u và chưa viếng thăm | Stack (→ Top) sau khi thêm các đỉnh v |
|---|---|---|---|---|---|
| Kh/tạo | A | - | - | - | A |
| 1 | A | ∅ | A | D, C | D→C |
| 2 | C | D | C | E, D, B | D→E→D→B |
| 3 | B | D→E→D | B | H, E | D→E→D→H→E |
| 4 | E | D→E→D→H | E | H, G | D→E→D→H→H→G |
| 5 | G | D→E→D→H→H | G | F, D | D→E→D→H→H→F→D |
| 6 | D | D→E→D→H→H→F | D | F | D→E→D→H→H→F→F |
| 7 | F | D→E→D→H→H→F | F | ∅ | D→E→D→H→H→F |
| 8 | F (\*) | D→E→D→H→H | - | - | D→E→D→H→H |
| 9 | H | D→E→D→H | H | ∅ | D→E→D→H |
| 10 | H (\*) | D→E→D | - | - | D→E→D |
| 11 | D (\*) | D→E | - | - | D→E |
| 12 | E (\*) | D | - | - | D |
| 13 | D (\*) | ∅ | - | - | ∅ |
| Kết thúc |  |  |  |  |  |

Dấu (\*) nghĩa là đỉnh đã được viếng thăm từ trước nên bị bỏ qua.

Thứ tự các đỉnh được duyệt: **A, C, B, E, G, D, F, H**.

</details>

<details>
<summary>Câu 3</summary>

**a)** Mỗi bước đúng: khoảng 0,15 điểm. Dòng kết quả: 0,25 điểm.

| Bước | Đỉnh min | A (dist,pre) | B (dist,pre) | C (dist,pre) | D (dist,pre) | E (dist,pre) | F (dist,pre) | G (dist,pre) | H (dist,pre) |
|---|---|---|---|---|---|---|---|---|---|
| Kh/tạo | / | (0,-1)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 1 | A |  | (∞,-1) | (4,A) | (2,A)\* | (∞,-1) | (∞,-1) | (∞,-1) | (∞,-1) |
| 2 | D |  | (∞,-1) | (3,D)\* |  | (∞,-1) | (5,D) | (12,D) | (∞,-1) |
| 3 | C |  | (6,C) |  |  | (11,C) | (5,D)\* | (12,D) | (∞,-1) |
| 4 | F |  | (6,C)\* |  |  | (11,C) |  | (12,D) | (∞,-1) |
| 5 | B |  |  |  |  | (11,C)\* |  | (12,D) | (13,B) |
| 6 | E |  |  |  |  |  |  | (12,D)\* | (13,B) |
| 7 | G |  |  |  |  |  |  |  | (13,B)\* |
| 8 | H |  |  |  |  |  |  |  |  |
| Kết quả |  | (0,-1) | (6,C) | (3,D) | (2,A) | (11,C) | (5,D) | (12,D) | (13,B) |

**b)** Cây đường đi ngắn nhất gồm các cạnh (pre[v], v): (C, B), (D, C), (A, D), (C, E), (D, F), (D, G), (B, H).

![Cây đường đi ngắn nhất từ A của đồ thị G](./exam-graph-tree.svg)

Đường đi ngắn nhất từ A đến H: **A → D → C → B → H**, độ dài **13**.

</details>

<details>
<summary>Câu 4</summary>

**a)** Bậc của các đỉnh của G:

| Đỉnh | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Bậc | 2 | 3 | 4 | 4 | 4 | 2 | 3 | 2 |

G liên thông và có đúng 2 đỉnh bậc lẻ là B và G. Vậy G **không có chu trình Euler** nhưng **có đường đi Euler**, bắt đầu tại một trong hai đỉnh B, G và kết thúc tại đỉnh còn lại.

**b)** Bậc của các đỉnh của H:

| Đỉnh | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Bậc | 2 | 4 | 4 | 2 | 4 | 2 |

H liên thông và mọi đỉnh có bậc chẵn, nên H có chu trình Euler (0,25 điểm).

Bảng đúng: 0,5 điểm. Chu trình: 0,25 điểm.

| Stack | u | v | eulerStack |
|---|---|---|---|
| A | A | B | ∅ |
| A, B | B | C | ∅ |
| A, B, C | C | A | ∅ |
| A, B, C, A | A | - | A |
| A, B, C | C | D | A |
| A, B, C, D | D | E | A |
| A, B, C, D, E | E | B | A |
| A, B, C, D, E, B | B | F | A |
| A, B, C, D, E, B, F | F | E | A |
| A, B, C, D, E, B, F, E | E | C | A |
| A, B, C, D, E, B, F, E, C | C | - | A, C |
| A, B, C, D, E, B, F, E | E | - | A, C, E |
| A, B, C, D, E, B, F | F | - | A, C, E, F |
| A, B, C, D, E, B | B | - | A, C, E, F, B |
| A, B, C, D, E | E | - | A, C, E, F, B, E |
| A, B, C, D | D | - | A, C, E, F, B, E, D |
| A, B, C | C | - | A, C, E, F, B, E, D, C |
| A, B | B | - | A, C, E, F, B, E, D, C, B |
| A | A | - | A, C, E, F, B, E, D, C, B, A |
| ∅ |  |  | A, C, E, F, B, E, D, C, B, A |

Lấy lần lượt từng phần tử từ đỉnh eulerStack, ta được chu trình Euler qua đủ 9 cạnh: **A → B → C → D → E → B → F → E → C → A**.

</details>
