# Slide bài giảng

Mỗi buổi học một file PowerPoint, theo đúng thứ tự các tuần trong đề cương.

| Tuần | Nội dung | Slide |
|---|---|---|
| 1 | Chương 1. Khái niệm về đồ thị | [week-01.pptx](./week-01.pptx) |
| 2 | Chương 2. Biểu diễn đồ thị trên máy tính | [week-02.pptx](./week-02.pptx) |
| 3 | Chương 3. Tìm kiếm trên đồ thị theo chiều rộng (BFS) | [week-03.pptx](./week-03.pptx) |
| 4 | Chương 4. Tìm kiếm trên đồ thị theo chiều sâu (DFS) | [week-04.pptx](./week-04.pptx) |
| 5 | Chương 5 (5.1 – 5.5). Đường đi ngắn nhất và thuật toán Dijkstra | [week-05.pptx](./week-05.pptx) |
| 6 | Chương 5 (5.6 – 5.10). Thuật toán Bellman–Ford và Floyd–Warshall | [week-06.pptx](./week-06.pptx) |
| 7 | Chương 6 (6.1). Cây và cây khung | [week-07.pptx](./week-07.pptx) |
| 8 | Chương 6 (6.2). Thuật toán Kruskal và Prim | [week-08.pptx](./week-08.pptx) |
| 9 | Chương 7 (7.1). Đồ thị Euler | [week-09.pptx](./week-09.pptx) |
| 10 | Chương 7 (7.2). Đồ thị Hamilton | [week-10.pptx](./week-10.pptx) |
| 11 | Chương 8. Luồng cực đại trong mạng | [week-11.pptx](./week-11.pptx) |
| 12 | Ôn tập cuối kỳ | [week-12.pptx](./week-12.pptx) |

## Cách dùng

Mở file `.pptx` bằng PowerPoint và sửa như một file PowerPoint bình thường.

- **Hình đồ thị** vẽ bằng hình khối của PowerPoint: kéo được từng đỉnh, đổi được màu và nhãn. Cạnh không tự dính vào đỉnh, nên khi dời đỉnh cần kéo lại đầu cạnh.
- **Ghi chú giảng viên** nằm ở phần Notes của mỗi slide: gợi ý câu hỏi cho lớp và đáp án.
- **Câu hỏi và bài tập** có slide đáp án riêng nằm ngay sau slide câu hỏi.
- **Màu sắc** theo bảng màu chủ đề của file: đổi một lần ở Design > Variants > Colors.

## Sinh lại file từ mã nguồn

Nội dung từng tuần nằm trong `src/wNN.js`, phần dùng chung (bố cục, màu, hàm vẽ đồ thị) nằm trong `src/lib.js`.

```
cd slides/src
npm install
node w01.js   # hoặc w02.js, ...
```

Chạy lại sẽ **ghi đè** file `.pptx` của tuần đó. Nếu đã sửa tay trong PowerPoint thì lưu bản sửa dưới tên khác trước.
