# Ôn tập cuối kỳ

Bộ câu hỏi ôn tập cho tuần 12, gồm 24 câu theo thứ tự các tuần học, và một [đề thi thử](./mock-exam.md) tự luận 90 phút.

**Cách dùng:**

- Tự làm ra giấy trước, rồi mới mở phần **Đáp án**.
- Mọi bài giải tay đều **xét đỉnh kề theo nhãn tăng dần**, giống các bài học.
- Muốn xem từng bước, mở demo của chủ đề tương ứng và nhập đồ thị của bài vào ô "Tự nhập đồ thị".

| Phần | Câu | Xem lại chủ đề |
|---|---|---|
| [1. Khái niệm và biểu diễn](#phần-1-khái-niệm-và-biểu-diễn) | 1 – 4 | 01 – 07 |
| [2. BFS và DFS](#phần-2-bfs-và-dfs) | 5 – 8 | 08 – 14 |
| [3. Đường đi ngắn nhất](#phần-3-đường-đi-ngắn-nhất) | 9 – 12 | 15 – 19 |
| [4. Cây khung nhỏ nhất](#phần-4-cây-khung-nhỏ-nhất) | 13 – 15 | 20 – 23 |
| [5. Euler và Hamilton](#phần-5-euler-và-hamilton) | 16 – 18 | 24 – 27 |
| [6. Luồng cực đại](#phần-6-luồng-cực-đại) | 19 – 21 | 28 – 30 |
| [7. Mô hình hóa và lập trình](#phần-7-mô-hình-hóa-và-lập-trình) | 22 – 24 | Tổng hợp |

## Phần 1. Khái niệm và biểu diễn

**Câu 1.** Với mỗi dãy sau, có đơn đồ thị vô hướng 5 đỉnh nào có các bậc như vậy không? Nếu có thì vẽ một đồ thị, nếu không thì giải thích.

- a) 3, 3, 3, 2, 2
- b) 4, 4, 4, 1, 1
- c) 3, 2, 2, 2, 1

<details>
<summary>Đáp án</summary>

- a) **Không.** Tổng các bậc là 13, số lẻ, trái với định lý bắt tay.
- b) **Không.** Tổng là 14, số chẵn, nhưng ba đỉnh bậc 4 đều kề với mọi đỉnh khác, nên đỉnh nào cũng phải có bậc ít nhất 3. Tổng chẵn chỉ là điều kiện cần.
- c) **Có.** Ví dụ các cạnh 0–1, 0–2, 0–3, 1–2, 3–4.

</details>

**Câu 2.** Tính:

- a) Số đỉnh của đồ thị đầy đủ có 45 cạnh.
- b) Số đỉnh của đồ thị có 15 cạnh, mọi đỉnh đều bậc 3.
- c) Số cạnh của K₄,₆.
- d) Số cạnh của một rừng có 20 đỉnh và 4 cây.

<details>
<summary>Đáp án</summary>

- a) n(n – 1)/2 = 45, nên n = **10**.
- b) 3n = 2 · 15, nên n = **10**.
- c) 4 · 6 = **24**.
- d) Mỗi cây có số cạnh ít hơn số đỉnh 1, nên có 20 – 4 = **16** cạnh.

</details>

**Câu 3.** Đồ thị có hướng có ma trận kề sau:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 1 | 1 | 0 |
| **1** | 0 | 0 | 1 | 1 |
| **2** | 0 | 0 | 0 | 1 |
| **3** | 1 | 0 | 0 | 0 |

- a) Viết danh sách kề và danh sách cạnh.
- b) Tính bán bậc ra và bán bậc vào của mỗi đỉnh. Trên ma trận, chúng ứng với gì?

<details>
<summary>Đáp án</summary>

a) Danh sách kề: 0: 1, 2; 1: 2, 3; 2: 3; 3: 0. Danh sách cạnh: (0, 1), (0, 2), (1, 2), (1, 3), (2, 3), (3, 0).

b) Bán bậc ra là tổng của dòng, bán bậc vào là tổng của cột:

| Đỉnh | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Bán bậc ra | 2 | 2 | 1 | 1 |
| Bán bậc vào | 1 | 1 | 2 | 2 |

Cả hai dòng đều có tổng bằng 6, đúng bằng số cung.

</details>

**Câu 4.** Chọn cách biểu diễn cho mỗi trường hợp và giải thích:

- a) Mạng xã hội có 100 000 người, mỗi người có trung bình 50 bạn, cần chạy BFS.
- b) Đồ thị 500 đỉnh, gần như đầy đủ, phải kiểm tra rất nhiều lần hai đỉnh có kề nhau không.
- c) Chạy thuật toán Kruskal.

<details>
<summary>Đáp án</summary>

- a) **Danh sách kề.** Chỉ có 100 000 · 50 / 2 = 2,5 triệu cạnh, tức 5 triệu phần tử trong các danh sách. Ma trận kề cần 10¹⁰ ô.
- b) **Ma trận kề.** Kiểm tra một cặp tốn O(1), và 250 000 ô là nhỏ. Đồ thị dày nên danh sách kề không tiết kiệm được bộ nhớ.
- c) **Danh sách cạnh.** Kruskal chỉ cần sắp xếp rồi duyệt các cạnh.

</details>

## Phần 2. BFS và DFS

Đồ thị dùng cho câu 5 và 6:

![Đồ thị 8 đỉnh: 0–1, 0–3, 1–2, 1–4, 2–5, 3–4, 3–6, 4–7, 6–7](./traverse.svg)

**Câu 5.** Chạy BFS từ đỉnh 0.

- a) Lập bảng hàng đợi, ghi thứ tự thăm.
- b) Ghi khoảng cách và đỉnh cha của mỗi đỉnh. Tìm đường đi ít cạnh nhất từ 0 đến 7.
- c) Đồ thị có phải là đồ thị hai phía không? Nếu thêm cạnh 0–4 thì sao?

<details>
<summary>Đáp án</summary>

a)

| Lấy ra | Đỉnh mới đưa vào | Hàng đợi sau bước này |
|---|---|---|
| (khởi tạo) | 0 | 0 |
| 0 | 1, 3 | 1, 3 |
| 1 | 2, 4 | 3, 2, 4 |
| 3 | 6 | 2, 4, 6 |
| 2 | 5 | 4, 6, 5 |
| 4 | 7 | 6, 5, 7 |
| 6 | – | 5, 7 |
| 5 | – | 7 |
| 7 | – | (rỗng) |

Thứ tự thăm: **0, 1, 3, 2, 4, 6, 5, 7**.

b)

| v | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| dist | 0 | 1 | 2 | 1 | 2 | 3 | 2 | 3 |
| parent | – | 0 | 1 | 0 | 1 | 2 | 3 | 4 |

Lần ngược 7 ← 4 ← 1 ← 0, được đường **0, 1, 4, 7** có 3 cạnh.

c) **Có.** Chia theo khoảng cách chẵn, lẻ: {0, 2, 4, 6} và {1, 3, 5, 7}. Mọi cạnh đều nối hai phía. Thêm cạnh 0–4 thì **không còn** là đồ thị hai phía, vì có chu trình lẻ 0, 1, 4, 0.

</details>

**Câu 6.** Chạy DFS đệ quy từ đỉnh 0 trên cùng đồ thị.

- a) Ghi thứ tự thăm, thời điểm d và f của mỗi đỉnh.
- b) Những cạnh nào nằm ngoài cây DFS? Mỗi cạnh đó cho biết chu trình nào?

<details>
<summary>Đáp án</summary>

a) Thứ tự thăm: **0, 1, 2, 5, 4, 3, 6, 7**.

| u | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| parent | – | 0 | 1 | 4 | 1 | 2 | 3 | 6 |
| d | 1 | 2 | 3 | 8 | 7 | 4 | 9 | 10 |
| f | 16 | 15 | 6 | 13 | 14 | 5 | 12 | 11 |

b) Có 9 – 7 = 2 cạnh ngoài cây, đều là cạnh ngược:

- 3–0 cho chu trình 0, 1, 4, 3, 0.
- 7–4 cho chu trình 4, 3, 6, 7, 4.

</details>

**Câu 7.** Chạy DFS trên đồ thị có hướng sau, bắt đầu từ các đỉnh theo nhãn tăng dần.

![Đồ thị có hướng: (0, 1), (0, 2), (0, 3), (1, 3), (2, 3), (3, 1), (4, 2), (4, 5)](./arcs.svg)

- a) Tính d, f và phân loại từng cung.
- b) Đồ thị có chu trình không? Cần bỏ ít nhất mấy cung để sắp xếp tô-pô được? Ghi một thứ tự tô-pô sau khi bỏ cung (3, 1).

<details>
<summary>Đáp án</summary>

a)

| u | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| d | 1 | 2 | 6 | 3 | 9 | 10 |
| f | 8 | 5 | 7 | 4 | 12 | 11 |

| Loại | Cung |
|---|---|
| Cây | (0, 1), (1, 3), (0, 2), (4, 5) |
| Ngược | (3, 1) |
| Tới | (0, 3) |
| Chéo | (2, 3), (4, 2) |

b) **Có**, vì có cung ngược (3, 1): chu trình 1 → 3 → 1. Chỉ cần bỏ **một** cung, (3, 1) hoặc (1, 3). Bỏ (3, 1) rồi xếp các đỉnh theo f giảm dần: **4, 5, 0, 2, 1, 3**. Có thể có thứ tự khác cũng đúng.

</details>

**Câu 8.** Đúng hay sai? Giải thích ngắn gọn hoặc nêu phản ví dụ.

- a) Nếu DFS và BFS bắt đầu từ cùng một đỉnh thì thăm cùng một tập đỉnh.
- b) Đường đi từ s đến v trên cây DFS luôn có ít cạnh nhất.
- c) Đồ thị vô hướng liên thông có n đỉnh và n cạnh thì có đúng một chu trình đơn.
- d) Trong đồ thị có hướng, nếu từ s đến được v thì từ v đến được s.

<details>
<summary>Đáp án</summary>

- a) **Đúng.** Cả hai đều thăm mọi đỉnh đến được từ s.
- b) **Sai.** Trên tam giác 0, 1, 2, DFS từ 0 đi đến 2 theo 0, 1, 2, trong khi có cạnh 0–2.
- c) **Đúng.** Cây khung có n – 1 cạnh, thêm một cạnh còn lại tạo đúng một chu trình.
- d) **Sai.** Đồ thị chỉ có một cung (s, v).

</details>

## Phần 3. Đường đi ngắn nhất

**Câu 9.** Chạy Dijkstra từ đỉnh 0. Lập bảng từng vòng và ghi đường đi ngắn nhất đến 6.

![Đồ thị có trọng số 7 đỉnh: (0, 1): 9, (0, 2): 3, (1, 2): 2, (1, 3): 7, (2, 4): 11, (3, 4): 1, (3, 5): 6, (4, 5): 4, (4, 6): 8, (5, 6): 5](./weighted.svg)

<details>
<summary>Đáp án</summary>

| Vòng | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| 1 | **0 \*** | ∞ | ∞ | ∞ | ∞ | ∞ | ∞ |
| 2 | – | 9 (0) | **3 (0) \*** | ∞ | ∞ | ∞ | ∞ |
| 3 | – | **5 (2) \*** | – | ∞ | 14 (2) | ∞ | ∞ |
| 4 | – | – | – | **12 (1) \*** | 14 (2) | ∞ | ∞ |
| 5 | – | – | – | – | **13 (3) \*** | 18 (3) | ∞ |
| 6 | – | – | – | – | – | **17 (4) \*** | 21 (4) |
| 7 | – | – | – | – | – | – | **21 (4) \*** |

Lần ngược 6 ← 4 ← 3 ← 1 ← 2 ← 0, được đường **0, 2, 1, 3, 4, 6**, trọng số **21**.

</details>

**Câu 10.** Cho đồ thị có hướng sau, nguồn s = 0.

![Đồ thị có hướng có trọng số âm: (0, 1): 4, (0, 2): 6, (1, 3): 5, (2, 1): –4, (3, 4): –2, (4, 2): 3](./negative.svg)

- a) Chạy Bellman–Ford, mỗi lượt xét các cung theo thứ tự (0, 1), (0, 2), (1, 3), (2, 1), (3, 4), (4, 2). Dừng sớm nếu một lượt không có thay đổi.
- b) Đổi trọng số của (4, 2) từ 3 thành 0. Điều gì xảy ra?

<details>
<summary>Đáp án</summary>

a)

| Lượt | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 0 | 0 | ∞ | ∞ | ∞ | ∞ |
| 1 | 0 | **2 (2)** | **6 (0)** | **9 (1)** | **7 (3)** |
| 2 | 0 | 2 (2) | 6 (0) | **7 (1)** | **5 (3)** |
| 3 | 0 | 2 (2) | 6 (0) | 7 (1) | 5 (3) |

Lượt 3 không thay đổi nên dừng. Đường đến 4 là 0 → 2 → 1 → 3 → 4, trọng số 6 – 4 + 5 – 2 = **5**.

b) Chu trình 2 → 1 → 3 → 4 → 2 có trọng số –4 + 5 – 2 + 0 = **–1**, là chu trình âm đến được từ 0. Sau n – 1 = 4 lượt vẫn còn cung nới lỏng được, nên thuật toán báo có chu trình âm. Không có đường đi ngắn nhất đến 1, 2, 3, 4.

</details>

**Câu 11.** Chạy Floyd–Warshall trên đồ thị sau. Ghi ma trận D sau mỗi vòng k, và tìm đường đi ngắn nhất từ 2 đến 1.

![Đồ thị có hướng 4 đỉnh: (0, 1): 2, (0, 3): 9, (1, 2): 3, (2, 0): 4, (2, 3): 1, (3, 1): 2](./all-pairs.svg)

<details>
<summary>Đáp án</summary>

Chữ đậm là ô vừa giảm.

**Ban đầu**

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 2 | ∞ | 9 |
| **1** | ∞ | 0 | 3 | ∞ |
| **2** | 4 | ∞ | 0 | 1 |
| **3** | ∞ | 2 | ∞ | 0 |

**k = 0**

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 2 | ∞ | 9 |
| **1** | ∞ | 0 | 3 | ∞ |
| **2** | 4 | **6** | 0 | 1 |
| **3** | ∞ | 2 | ∞ | 0 |

**k = 1**

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 2 | **5** | 9 |
| **1** | ∞ | 0 | 3 | ∞ |
| **2** | 4 | 6 | 0 | 1 |
| **3** | ∞ | 2 | **5** | 0 |

**k = 2**

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 2 | 5 | **6** |
| **1** | **7** | 0 | 3 | **4** |
| **2** | 4 | 6 | 0 | 1 |
| **3** | **9** | 2 | 5 | 0 |

**k = 3**, kết quả cuối cùng

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 2 | 5 | 6 |
| **1** | 7 | 0 | 3 | 4 |
| **2** | 4 | **3** | 0 | 1 |
| **3** | 9 | 2 | 5 | 0 |

D[2][1] giảm từ 6 xuống 3 ở vòng k = 3, nên đường đi qua đỉnh 3: **2 → 3 → 1**, trọng số 1 + 2 = 3.

</details>

**Câu 12.** Chọn thuật toán phù hợp nhất và ghi độ phức tạp:

- a) Bản đồ giao thông, trọng số là thời gian đi, tìm đường nhanh nhất giữa hai điểm.
- b) Mạng máy tính, tìm đường qua ít trạm trung gian nhất.
- c) Đồ thị có hướng có trọng số âm, tìm khoảng cách từ một đỉnh, hoặc phát hiện chu trình âm.
- d) Đồ thị 200 đỉnh, gần như đầy đủ, cần bảng khoảng cách giữa mọi cặp đỉnh.

<details>
<summary>Đáp án</summary>

- a) **Dijkstra** với hàng đợi ưu tiên, O((n + m) log n). Trọng số không âm và đồ thị thưa.
- b) **BFS**, O(n + m). Mọi cạnh coi như có trọng số bằng nhau.
- c) **Bellman–Ford**, O(n · m).
- d) **Floyd–Warshall**, O(n³). Với n = 200 chỉ có 8 triệu bước, và cài đặt rất ngắn.

</details>

## Phần 4. Cây khung nhỏ nhất

Câu 13 và 14 dùng lại đồ thị của câu 9.

**Câu 13.** Chạy Kruskal. Ghi từng cạnh được xét, quyết định chọn hay loại, và các tập đỉnh sau đó.

<details>
<summary>Đáp án</summary>

| Cạnh | Trọng số | Quyết định | Các tập sau đó | Tổng |
|---|---|---|---|---|
| (3, 4) | 1 | Chọn | {0} {1} {2} {3, 4} {5} {6} | 1 |
| (1, 2) | 2 | Chọn | {0} {1, 2} {3, 4} {5} {6} | 3 |
| (0, 2) | 3 | Chọn | {0, 1, 2} {3, 4} {5} {6} | 6 |
| (4, 5) | 4 | Chọn | {0, 1, 2} {3, 4, 5} {6} | 10 |
| (5, 6) | 5 | Chọn | {0, 1, 2} {3, 4, 5, 6} | 15 |
| (3, 5) | 6 | Loại, tạo chu trình 3, 4, 5, 3 | {0, 1, 2} {3, 4, 5, 6} | 15 |
| (1, 3) | 7 | Chọn, đủ 6 cạnh nên dừng | {0, 1, 2, 3, 4, 5, 6} | 22 |

Trọng số cây khung nhỏ nhất là **22**.

</details>

**Câu 14.** Chạy Prim từ đỉnh 0. So sánh cây tìm được với cây đường đi ngắn nhất ở câu 9: khác nhau ở đâu, và vì sao?

<details>
<summary>Đáp án</summary>

| Vòng | 0 | 1 | 2 | 3 | 4 | 5 | 6 | Cạnh được chọn |
|---|---|---|---|---|---|---|---|---|
| 1 | **0 \*** | ∞ | ∞ | ∞ | ∞ | ∞ | ∞ | Không có |
| 2 | – | 9 (0) | **3 (0) \*** | ∞ | ∞ | ∞ | ∞ | (0, 2): 3 |
| 3 | – | **2 (2) \*** | – | ∞ | 11 (2) | ∞ | ∞ | (1, 2): 2 |
| 4 | – | – | – | **7 (1) \*** | 11 (2) | ∞ | ∞ | (1, 3): 7 |
| 5 | – | – | – | – | **1 (3) \*** | 6 (3) | ∞ | (3, 4): 1 |
| 6 | – | – | – | – | – | **4 (4) \*** | 8 (4) | (4, 5): 4 |
| 7 | – | – | – | – | – | – | **5 (5) \*** | (5, 6): 5 |

Tổng trọng số là 22, cùng một cây với Kruskal.

Hai cây chỉ khác ở đỉnh 6. Prim nối 6 bằng cạnh (5, 6), vì 5 < 8. Dijkstra nối 6 bằng cạnh (4, 6), vì tính từ nguồn thì 13 + 8 = 21 nhỏ hơn 17 + 5 = 22. Prim so trọng số của **một cạnh**, Dijkstra so độ dài của **cả đường đi**.

</details>

**Câu 15.** G liên thông, các trọng số đôi một khác nhau. Đúng hay sai?

- a) G có đúng một cây khung nhỏ nhất.
- b) Cạnh nặng nhất của G không bao giờ thuộc cây khung nhỏ nhất.
- c) Cạnh nặng nhất của một chu trình không thuộc cây khung nhỏ nhất.
- d) Bình phương mọi trọng số, biết chúng đều dương, thì cây khung nhỏ nhất không đổi.

<details>
<summary>Đáp án</summary>

- a) **Đúng.** Với trọng số khác nhau, cạnh nhẹ nhất qua mỗi lát cắt là duy nhất, nên cây khung nhỏ nhất là duy nhất.
- b) **Sai.** Nếu cạnh đó là cầu thì mọi cây khung đều phải chứa nó.
- c) **Đúng.** Nếu cây chứa cạnh đó, bỏ nó đi thì cây tách làm hai phần. Chu trình có một cạnh khác nối hai phần này, nhẹ hơn, nên thay vào được cây tốt hơn.
- d) **Đúng.** Với số dương, bình phương giữ nguyên thứ tự các cạnh, mà Kruskal chỉ dựa vào thứ tự.

</details>

## Phần 5. Euler và Hamilton

**Câu 16.** Cho đồ thị:

![Đồ thị 6 đỉnh: 0–1, 0–2, 1–2, 1–3, 1–4, 2–4, 3–4, 3–5, 4–5](./euler.svg)

- a) Đồ thị có chu trình Euler không? Có đường đi Euler không?
- b) Tìm một đường đi Euler bằng Hierholzer, bắt đầu từ 2.
- c) Thêm một cạnh nào thì có chu trình Euler mà vẫn là đơn đồ thị?
- d) Đồ thị ban đầu có chu trình Hamilton không?

<details>
<summary>Đáp án</summary>

a) Đồ thị liên thông, các bậc là 2, 4, 3, 3, 4, 2. Có đúng hai đỉnh bậc lẻ là 2 và 3, nên **không** có chu trình Euler nhưng **có** đường đi Euler, đi từ 2 đến 3 hoặc ngược lại.

b) **2, 0, 1, 2, 4, 1, 3, 4, 5, 3**. Dãy có 10 đỉnh, đi qua đủ 9 cạnh. Các đáp án khác cũng đúng nếu mỗi cạnh xuất hiện đúng một lần.

c) Thêm cạnh **2–3**, hiện chưa có. Khi đó mọi đỉnh đều có bậc chẵn.

d) **Có**, ví dụ 0, 1, 3, 5, 4, 2, 0.

</details>

**Câu 17.** Với m, n ≥ 2, khi nào Kₘ,ₙ có chu trình Euler? Khi nào có chu trình Hamilton?

<details>
<summary>Đáp án</summary>

- **Euler:** khi **m và n đều chẵn**. Đồ thị liên thông, các đỉnh một phía có bậc n, phía kia có bậc m, và mọi bậc phải chẵn.
- **Hamilton:** khi **m = n**. Chu trình luân phiên giữa hai phía nên hai phía phải có số đỉnh bằng nhau. Ngược lại, nếu m = n thì đi luân phiên lần lượt qua các đỉnh là được.

</details>

**Câu 18.** Nêu điểm khác nhau giữa chu trình Euler và chu trình Hamilton về định nghĩa, cách kiểm tra và độ khó. Cho ví dụ một đồ thị có chu trình Euler nhưng không có chu trình Hamilton, và một đồ thị ngược lại.

<details>
<summary>Đáp án</summary>

| | Euler | Hamilton |
|---|---|---|
| Định nghĩa | Qua mỗi **cạnh** đúng một lần | Qua mỗi **đỉnh** đúng một lần |
| Kiểm tra | Có điều kiện cần và đủ: các cạnh liên thông, mọi bậc chẵn | Chỉ có các điều kiện cần, hoặc đủ, như Dirac và Ore |
| Tìm | O(n + m) bằng Hierholzer | Chưa có thuật toán đa thức, quay lui tốn thời gian hàm mũ |

- **Euler, không Hamilton:** hai tam giác chung một đỉnh. Mọi bậc chẵn, nhưng muốn sang tam giác kia rồi quay về thì phải qua đỉnh chung hai lần.
- **Hamilton, không Euler:** K₄. Có chu trình 0, 1, 2, 3, 0, nhưng mọi đỉnh đều có bậc 3.

</details>

## Phần 6. Luồng cực đại

Mạng dùng cho câu 19 và 20:

![Mạng 6 đỉnh: (s, a): 8, (s, b): 6, (a, c): 5, (a, d): 2, (b, c): 2, (b, d): 9, (c, t): 10, (d, t): 4](./network.svg)

**Câu 19.** Tìm luồng cực đại bằng Ford–Fulkerson, tìm đường tăng luồng bằng BFS. Ghi nhãn ở mỗi vòng.

<details>
<summary>Đáp án</summary>

| Vòng | a | b | c | d | t | Đường tăng luồng | δ | \|f\| |
|---|---|---|---|---|---|---|---|---|
| 1 | (+s, 8) | (+s, 6) | (+a, 5) | (+a, 2) | (+c, 5) | s → a → c → t | 5 | 5 |
| 2 | (+s, 3) | (+s, 6) | (+b, 2) | (+a, 2) | (+d, 2) | s → a → d → t | 2 | 7 |
| 3 | (+s, 1) | (+s, 6) | (+b, 2) | (+b, 6) | (+c, 2) | s → b → c → t | 2 | 9 |
| 4 | (+s, 1) | (+s, 4) | | (+b, 4) | (+d, 2) | s → b → d → t | 2 | 11 |
| 5 | (+s, 1) | (+s, 2) | | (+b, 2) | | không có | | 11 |

Luồng cực đại có giá trị **11**:

| Cung | (s, a) | (s, b) | (a, c) | (a, d) | (b, c) | (b, d) | (c, t) | (d, t) |
|---|---|---|---|---|---|---|---|---|
| Luồng | 7 | 4 | 5 | 2 | 2 | 2 | 7 | 4 |

Ở vòng 2, đỉnh d nhận nhãn trước t và có ε(d) = 2. Từ d thêm được tối đa 4 vào (d, t), nên ε(t) = min(2, 4) = 2.

</details>

**Câu 20.** Tiếp câu 19:

- a) Chỉ ra lát cắt nhỏ nhất và kiểm tra khả năng thông qua của nó.
- b) Tăng khả năng thông qua của (s, b) từ 6 lên 20 thì luồng cực đại thay đổi thế nào?
- c) Thay vào đó, tăng (d, t) từ 4 lên 10. Luồng cực đại có tăng thêm 6 không?

<details>
<summary>Đáp án</summary>

a) Các đỉnh có nhãn ở vòng 5: **S = {s, a, b, d}**, T = {c, t}. Các cung từ S sang T là (a, c), (b, c), (d, t), khả năng thông qua 5 + 2 + 4 = **11**, bằng giá trị luồng.

b) **Không đổi.** Cung (s, b) nằm trong S, không thuộc lát cắt này, nên lát cắt vẫn là 11 và chặn luồng ở 11.

c) **Không.** Lát cắt {s, a, b, d} tăng lên 17, nhưng lát cắt {s, a} có khả năng thông qua 6 + 5 + 2 = 13. Luồng cực đại mới là **13**, chỉ tăng thêm 2.

</details>

**Câu 21.** Một bạn chạy thuật toán nhưng **không dùng cung ngược**: chỉ tìm các đường từ s đến t gồm toàn cung xuôi chưa bão hòa. Kết quả có luôn đúng không? Nêu ví dụ nhỏ nhất bạn nghĩ ra được.

<details>
<summary>Đáp án</summary>

**Không.** Lấy mạng (s, a), (s, b), (a, b), (a, t), (b, t), mọi khả năng thông qua bằng 1. Nếu đường đầu tiên là s → a → b → t thì không còn đường nào chỉ gồm cung xuôi, và kết quả là 1. Luồng cực đại là 2, đạt được nhờ đi ngược cung (a, b) ở đường thứ hai: s → b → a → t.

</details>

## Phần 7. Mô hình hóa và lập trình

**Câu 22.** Với mỗi bài toán, cho biết đỉnh là gì, cạnh là gì, có hướng hay trọng số không, và dùng thuật toán nào.

- a) Sắp xếp thứ tự học các môn, biết một số môn phải học trước môn khác.
- b) Nối mạng cáp cho các tòa nhà với chi phí thấp nhất, biết một số đoạn cáp đã có sẵn.
- c) Mỗi đường truyền có xác suất hoạt động p, với 0 < p ≤ 1, độc lập với nhau. Tìm đường từ A đến B có xác suất hoạt động cao nhất.
- d) Phân công coi thi: mỗi giảng viên coi tối đa 2 ca và chỉ nhận những ca mình rảnh, mỗi ca cần đúng 2 giảng viên khác nhau. Có phân công đủ được không?

<details>
<summary>Đáp án</summary>

- a) Đỉnh là môn học, cung (u, v) nghĩa là u phải học trước v. Có hướng, không trọng số. **Sắp xếp tô-pô bằng DFS.** Nếu có cung ngược thì các điều kiện mâu thuẫn nhau.
- b) Đỉnh là tòa nhà, cạnh là đoạn cáp có thể kéo, trọng số là chi phí. Vô hướng. Các đoạn đã có sẵn cho trọng số **0**, rồi tìm **cây khung nhỏ nhất** bằng Kruskal hoặc Prim.
- c) Đỉnh là thiết bị, cạnh là đường truyền. Xác suất của cả đường là **tích** các p. Đặt trọng số là **–log p**, không âm vì p ≤ 1. Khi đó tích lớn nhất ứng với tổng nhỏ nhất, nên dùng **Dijkstra**.
- d) **Luồng cực đại.** Nối s đến mỗi giảng viên với khả năng thông qua 2, mỗi giảng viên đến những ca mình rảnh với khả năng thông qua 1, mỗi ca đến t với khả năng thông qua 2. Phân công đủ được khi và chỉ khi luồng cực đại bằng 2 lần số ca. Khả năng thông qua 1 ở giữa bảo đảm hai người trong một ca là khác nhau.

</details>

**Câu 23.** Hàm BFS sau in ra thứ tự thăm, nhưng có lỗi:

```csharp
static void Bfs(List<int>[] adj, int s)
{
    bool[] visited = new bool[adj.Length];
    Queue<int> queue = new Queue<int>();
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        visited[u] = true;
        Console.Write(u + " ");
        foreach (int v in adj[u])
            if (!visited[v]) queue.Enqueue(v);
    }
}
```

- a) Chạy trên đồ thị của câu 5 từ đỉnh 0. Đỉnh nào bị in lặp đầu tiên, và vì sao?
- b) Sửa lại cho đúng.

<details>
<summary>Đáp án</summary>

a) Đỉnh **4**. Khi xét 1, đỉnh 4 được đưa vào hàng đợi nhưng chưa được đánh dấu. Sau đó xét 3, đỉnh 4 vẫn "chưa thăm" nên được đưa vào lần nữa. Chương trình in `0 1 3 2 4 4 6 5 7 7 7`.

b) Đánh dấu **ngay khi đưa vào** hàng đợi, không phải khi lấy ra:

```csharp
static void BfsFixed(List<int>[] adj, int s)
{
    bool[] visited = new bool[adj.Length];
    Queue<int> queue = new Queue<int>();
    visited[s] = true;
    queue.Enqueue(s);
    while (queue.Count > 0)
    {
        int u = queue.Dequeue();
        Console.Write(u + " ");
        foreach (int v in adj[u])
        {
            if (visited[v]) continue;
            visited[v] = true;
            queue.Enqueue(v);
        }
    }
}
```

</details>

**Câu 24.** Viết hàm C# kiểm tra một đơn đồ thị vô hướng, cho bằng danh sách kề, có phải là **cây** không. Nêu độ phức tạp.

<details>
<summary>Đáp án</summary>

Đồ thị là cây khi và chỉ khi có đúng n – 1 cạnh và liên thông.

```csharp
static bool IsTree(List<int>[] adj)
{
    int n = adj.Length, degreeSum = 0;
    foreach (List<int> list in adj) degreeSum += list.Count;
    if (degreeSum != 2 * (n - 1)) return false;   // tổng bậc bằng 2m

    bool[] visited = new bool[n];
    Stack<int> stack = new Stack<int>();
    visited[0] = true;
    stack.Push(0);
    int count = 0;
    while (stack.Count > 0)
    {
        int u = stack.Pop();
        count++;
        foreach (int v in adj[u])
        {
            if (visited[v]) continue;
            visited[v] = true;
            stack.Push(v);
        }
    }
    return count == n;                            // đến được mọi đỉnh
}
```

Độ phức tạp là O(n), vì nếu số cạnh khác n – 1 thì hàm dừng ngay, còn nếu bằng thì phần duyệt tốn O(n + m) = O(n). Hàm giả sử đồ thị có ít nhất một đỉnh.

</details>
