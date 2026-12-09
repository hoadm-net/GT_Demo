# Các thuật ngữ trên đồ thị

## Khái niệm

Chủ đề này giới thiệu các thuật ngữ dùng xuyên suốt môn học, chia thành bốn nhóm: quan hệ giữa đỉnh và cạnh, đường đi và chu trình, tính liên thông, đồ thị con. Riêng **bậc của đỉnh** được trình bày ở chủ đề 03.

Các ví dụ dùng hai đồ thị sau. Trong mỗi đồ thị, hai màu ứng với hai thành phần.

![Đồ thị G₁ và G₂](./graphs.svg)

## Giải thích chi tiết

### 1. Kề và liên thuộc

| Thuật ngữ | Đồ thị vô hướng, cạnh e = {u, v} | Đồ thị có hướng, cung e = (u, v) |
|---|---|---|
| **Kề** (adjacent): đỉnh với đỉnh | u và v kề nhau | v kề với u (đi được từ u sang v) |
| **Liên thuộc** (incident): cạnh với đỉnh | e liên thuộc với u và v | e đi ra khỏi u và đi vào v |
| Tên gọi của u, v | Hai **đầu mút** của e | u là **đỉnh đầu**, v là **đỉnh cuối** |

- Trong G₁, các đỉnh kề với 3 là 1, 2 và 4.
- Trong G₂, D kề với C vì có cung (C, D). Ngược lại, C **không** kề với D vì không có cung (D, C).

### 2. Đường đi và chu trình

**Đường đi** (walk) độ dài k từ u đến v là dãy đỉnh x₀, x₁, …, xₖ với x₀ = u, xₖ = v, trong đó hai đỉnh liên tiếp được nối bằng một cạnh. Với đồ thị có hướng, phải đi đúng chiều của cung. **Độ dài** là số cạnh đã đi qua, không phải số đỉnh.

| Thuật ngữ | Điều kiện | Ví dụ |
|---|---|---|
| **Đường đi** (walk) | Được lặp đỉnh và cạnh | 1, 2, 3, 1, 3, 4 trong G₁, độ dài 5 |
| **Đường đi đơn** (simple path) | Không lặp đỉnh | 1, 2, 3, 4, 6 trong G₁, độ dài 4 |
| **Chu trình** (cycle) | Có ít nhất 1 cạnh, đỉnh đầu trùng đỉnh cuối, không lặp cạnh | 1, 2, 3, 1 trong G₁, độ dài 3 |
| **Chu trình đơn** (simple cycle) | Là chu trình, không lặp đỉnh trừ đỉnh đầu và cuối | 4, 5, 6, 4 trong G₁; D, E, D trong G₂ |

Dãy 7, 8, 7 trong G₁ **không** phải là chu trình vì đi qua cạnh {7, 8} hai lần. Dãy D, E, D trong G₂ lại là chu trình, vì (D, E) và (E, D) là hai cung khác nhau.

> Các tài liệu dùng từ không thống nhất. Có sách gọi đường đi **không lặp cạnh** là "đường đi đơn", và gọi đường đi không lặp đỉnh là "đường đi sơ cấp". Trong giáo trình của Jeff Erickson, *walk* được lặp đỉnh còn *path* thì không. Tài liệu này dùng các định nghĩa trong bảng trên.

### 3. Tính liên thông

**Đồ thị vô hướng:**

- Đồ thị **liên thông** (connected) nếu giữa mọi cặp đỉnh đều có đường đi.
- **Thành phần liên thông** (connected component) là một nhóm đỉnh đến được nhau và không thể mở rộng thêm, cùng các cạnh giữa chúng. Đồ thị liên thông có đúng 1 thành phần.
- **Đỉnh khớp** (cut vertex) là đỉnh mà khi xóa nó cùng các cạnh liên thuộc, số thành phần liên thông tăng lên.
- **Cầu** (bridge) là cạnh mà khi xóa nó (giữ lại hai đầu mút), số thành phần liên thông tăng lên.

G₁ không liên thông, có 2 thành phần là {1, 2, 3, 4, 5, 6} và {7, 8}. Các đỉnh khớp là 3 và 4. Các cầu là {3, 4} và {7, 8}.

**Đồ thị có hướng:**

- Đồ thị **liên thông mạnh** (strongly connected) nếu với mọi cặp đỉnh u, v đều có đường đi từ u đến v **và** từ v đến u.
- Đồ thị **liên thông yếu** (weakly connected) nếu đồ thị vô hướng thu được khi bỏ hướng các cung là liên thông.
- **Thành phần liên thông mạnh** là một nhóm đỉnh đến được nhau theo cả hai chiều và không thể mở rộng thêm, cùng các cung giữa chúng.

G₂ liên thông yếu nhưng không liên thông mạnh: đi được từ A đến D nhưng không có đường về. Hai thành phần liên thông mạnh là {A, B, C} và {D, E}.

### 4. Đồ thị con

Cho đồ thị G = (V, E). Đồ thị G' = (V', E') là **đồ thị con** (subgraph) của G nếu V' ⊆ V và E' ⊆ E. Mọi cạnh trong E' phải có cả hai đầu mút thuộc V'.

| Loại | Điều kiện thêm |
|---|---|
| **Đồ thị con cảm sinh** (induced subgraph) | Giữ lại **mọi** cạnh của G có cả hai đầu mút thuộc V' |
| **Đồ thị con khung** (spanning subgraph) | Giữ lại **mọi** đỉnh, tức V' = V |

![Đồ thị H và các đồ thị con](./subgraphs.svg)

Hình thứ hai không phải là đồ thị con cảm sinh vì giữ cả 1 và 3 nhưng lại bỏ cạnh {1, 3}. Hình cuối không có chu trình và vẫn liên thông, nên còn là một **cây khung** của H. Cây khung được học ở [chủ đề 20](../20-spanning-tree/).

## Ví dụ

### Các thuật ngữ trong thực tế

| Tình huống | Thuật ngữ tương ứng |
|---|---|
| Hai người dùng là bạn của nhau | Hai đỉnh kề nhau |
| Đi từ trạm A đến trạm B mà không quay lại trạm nào | Đường đi đơn |
| Cây cầu duy nhất nối hai bờ sông bị hỏng | Cầu |
| Một router hỏng làm mạng bị chia cắt | Đỉnh khớp |
| Thành phố có đường một chiều, từ mọi nơi đều đi được đến mọi nơi | Đồ thị liên thông mạnh |

### Câu hỏi tự kiểm tra

1. Trong G₁, dãy 3, 1, 2, 3, 4 có phải là đường đi không? Có phải là đường đi đơn không? Độ dài bằng bao nhiêu?
2. Trong G₁, nếu xóa đỉnh 4 thì còn mấy thành phần liên thông?
3. Cần thêm ít nhất bao nhiêu cung để G₂ trở thành liên thông mạnh?

<details>
<summary>Đáp án</summary>

1. Là đường đi có độ dài 4. Không phải là đường đi đơn vì lặp đỉnh 3, dù không lặp cạnh nào.
2. Còn 3 thành phần: {1, 2, 3}, {5, 6} và {7, 8}.
3. Chỉ cần 1 cung từ {D, E} về {A, B, C}, chẳng hạn (E, A).

</details>
