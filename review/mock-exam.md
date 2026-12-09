# Đề thi thử cuối kỳ

**Môn:** Thuật toán đồ thị. **Hình thức:** tự luận, được sử dụng tài liệu. **Thời gian:** 90 phút.

Đây là đề tự luyện, không phải đề thi chính thức. Trong mọi câu, xét đỉnh kề theo nhãn tăng dần. Đáp án và thang điểm gợi ý ở cuối trang.

## Câu 1 (2 điểm)

![Đồ thị 7 đỉnh: 0–2, 0–5, 1–2, 1–6, 2–3, 3–4, 4–5, 5–6](./exam-1.svg)

a) (1 điểm) Chạy BFS từ đỉnh 0. Ghi thứ tự thăm, khoảng cách và đỉnh cha của mỗi đỉnh.

b) (0,5 điểm) Đồ thị có phải là đồ thị hai phía không? Giải thích.

c) (0,5 điểm) Chạy DFS đệ quy từ đỉnh 0. Ghi thứ tự thăm và các cạnh ngoài cây DFS.

## Câu 2 (2 điểm)

![Đồ thị có hướng có trọng số: (0, 1): 3, (0, 2): 8, (1, 2): 4, (1, 3): 10, (2, 3): 1, (2, 4): 3, (3, 4): 4, (3, 5): 9, (4, 5): 4](./exam-2.svg)

a) (1,5 điểm) Chạy Dijkstra từ đỉnh 0, lập bảng từng vòng. Ghi đường đi ngắn nhất từ 0 đến 5.

b) (0,5 điểm) Nếu một số cung có trọng số âm nhưng không có chu trình âm, nên dùng thuật toán nào để luôn có kết quả đúng? Độ phức tạp là bao nhiêu?

## Câu 3 (2 điểm)

![Đồ thị vô hướng có trọng số: (0, 1): 5, (0, 3): 4, (1, 2): 7, (1, 3): 2, (1, 4): 6, (2, 4): 3, (2, 5): 8, (3, 4): 9, (4, 5): 1](./exam-3.svg)

a) (1,25 điểm) Tìm cây khung nhỏ nhất bằng Kruskal. Ghi các cạnh theo thứ tự xét, cạnh nào được chọn, cạnh nào bị loại.

b) (0,75 điểm) Trọng số của cạnh (1, 2) giảm từ 7 xuống 5. Không chạy lại thuật toán từ đầu, hãy tìm cây khung nhỏ nhất mới và giải thích.

## Câu 4 (2 điểm)

Một khu phố có 5 ngã tư và 8 con đường hai chiều:

![Đồ thị 5 đỉnh: 0–1, 0–2, 1–2, 1–3, 1–4, 2–3, 2–4, 3–4](./exam-4.svg)

a) (1 điểm) Xe quét đường có thể đi qua mỗi con đường đúng một lần không, nếu không cần quay về chỗ xuất phát? Nếu được, ghi một lộ trình.

b) (0,5 điểm) Nếu phải quay về chỗ xuất phát thì cần đi lại ít nhất mấy con đường? Đó là con đường nào?

c) (0,5 điểm) Một người muốn đi qua mỗi ngã tư đúng một lần rồi quay về chỗ cũ. Có được không?

## Câu 5 (2 điểm)

![Mạng: (s, a): 6, (s, b): 7, (a, c): 4, (a, d): 3, (b, d): 5, (d, c): 6, (c, t): 9, (d, t): 4](./exam-5.svg)

a) (1,25 điểm) Tìm luồng cực đại từ s đến t bằng Ford–Fulkerson. Ghi đường tăng luồng và giá trị δ ở mỗi vòng.

b) (0,25 điểm) Chỉ ra lát cắt nhỏ nhất.

c) (0,5 điểm) Được tăng khả năng thông qua của **một** cung thêm 2 đơn vị. Chọn cung nào để luồng cực đại tăng nhiều nhất?

---

## Đáp án và thang điểm gợi ý

<details>
<summary>Câu 1</summary>

a) Thứ tự thăm: **0, 2, 5, 1, 3, 4, 6** (0,5 điểm). Khoảng cách và đỉnh cha (0,5 điểm):

| v | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| dist | 0 | 2 | 1 | 2 | 2 | 1 | 2 |
| parent | – | 2 | 0 | 2 | 5 | 0 | 5 |

b) **Không** (0,25 điểm). Cạnh 3–4 nối hai đỉnh cùng có khoảng cách 2, tạo chu trình lẻ 0, 2, 3, 4, 5, 0 có 5 cạnh (0,25 điểm).

c) Thứ tự thăm: **0, 2, 1, 6, 5, 4, 3** (0,25 điểm). Các cạnh ngoài cây là **0–5** và **2–3** (0,25 điểm).

</details>

<details>
<summary>Câu 2</summary>

a) Bảng (1,25 điểm):

| Vòng | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1 | **0 \*** | ∞ | ∞ | ∞ | ∞ | ∞ |
| 2 | – | **3 (0) \*** | 8 (0) | ∞ | ∞ | ∞ |
| 3 | – | – | **7 (1) \*** | 13 (1) | ∞ | ∞ |
| 4 | – | – | – | **8 (2) \*** | 10 (2) | ∞ |
| 5 | – | – | – | – | **10 (2) \*** | 17 (3) |
| 6 | – | – | – | – | – | **14 (4) \*** |

Đường đi ngắn nhất đến 5 là **0 → 1 → 2 → 4 → 5**, trọng số **14** (0,25 điểm).

b) **Bellman–Ford** (0,25 điểm), độ phức tạp O(n · m) (0,25 điểm). Dijkstra có thể sai vì đỉnh đã chốt không được cập nhật lại.

</details>

<details>
<summary>Câu 3</summary>

a) Mỗi quyết định đúng được khoảng 0,2 điểm:

| Cạnh | Trọng số | Quyết định | Tổng |
|---|---|---|---|
| (4, 5) | 1 | Chọn | 1 |
| (1, 3) | 2 | Chọn | 3 |
| (2, 4) | 3 | Chọn | 6 |
| (0, 3) | 4 | Chọn | 10 |
| (0, 1) | 5 | Loại, tạo chu trình 0, 1, 3, 0 | 10 |
| (1, 4) | 6 | Chọn, đủ 5 cạnh nên dừng | 16 |

Cây khung nhỏ nhất có trọng số **16**.

b) Thêm cạnh (1, 2) vào cây cũ thì tạo chu trình 1, 2, 4, 1 (0,25 điểm). Cạnh nặng nhất của chu trình này là (1, 4): 6, nặng hơn 5, nên bỏ (1, 4) và giữ (1, 2) (0,25 điểm). Cây mới gồm (4, 5), (1, 3), (2, 4), (0, 3), (1, 2), trọng số 16 – 6 + 5 = **15** (0,25 điểm).

</details>

<details>
<summary>Câu 4</summary>

a) Bậc của các đỉnh 0, 1, 2, 3, 4 lần lượt là 2, 4, 4, 3, 3. Đồ thị liên thông và có đúng hai đỉnh bậc lẻ là 3 và 4, nên **được**, phải đi từ 3 đến 4 hoặc ngược lại (0,5 điểm). Một lộ trình: **3, 1, 0, 2, 1, 4, 2, 3, 4** (0,5 điểm, các lộ trình đúng khác được đủ điểm).

b) Ít nhất **một** con đường, vì đồ thị không có chu trình Euler (0,25 điểm). Đi lại đường **3–4**: khi đó bậc của 3 và 4 đều thành 4, mọi bậc đều chẵn (0,25 điểm).

c) **Được**, ví dụ 0, 1, 3, 4, 2, 0, là một chu trình Hamilton (0,5 điểm).

</details>

<details>
<summary>Câu 5</summary>

a) Tìm đường bằng BFS (1 điểm cho các vòng, 0,25 điểm cho giá trị luồng):

| Vòng | a | b | c | d | t | Đường tăng luồng | δ | \|f\| |
|---|---|---|---|---|---|---|---|---|
| 1 | (+s, 6) | (+s, 7) | (+a, 4) | (+a, 3) | (+c, 4) | s → a → c → t | 4 | 4 |
| 2 | (+s, 2) | (+s, 7) | (+d, 2) | (+a, 2) | (+d, 2) | s → a → d → t | 2 | 6 |
| 3 | (–d, 2) | (+s, 7) | (+d, 5) | (+b, 5) | (+d, 2) | s → b → d → t | 2 | 8 |
| 4 | (–d, 2) | (+s, 5) | (+d, 3) | (+b, 3) | (+c, 3) | s → b → d → c → t | 3 | 11 |
| 5 | | (+s, 2) | | | | không có | | 11 |

Luồng cực đại có giá trị **11**. Chọn các đường khác vẫn đúng nếu giá trị cuối cùng là 11.

Ở vòng 3 và 4, cung (s, a) đã bão hòa, nên a nhận nhãn từ d nhờ cung ngược: f(a, d) = 2 có thể rút bớt.

b) **S = {s, b}**, gồm các cung (s, a) và (b, d), khả năng thông qua 6 + 5 = 11 (0,25 điểm).

c) Chỉ tăng các cung thuộc lát cắt nhỏ nhất mới có tác dụng, nên chỉ cần so hai cung (0,25 điểm):

- Tăng (s, a) lên 8: lát cắt {s, a, b} có khả năng thông qua 4 + 3 + 5 = 12 nên luồng chỉ đạt **12**.
- Tăng (b, d) lên 7: luồng đạt **13**, bằng tổng khả năng thông qua của các cung ra khỏi s.

Vậy chọn **(b, d)** (0,25 điểm).

</details>
