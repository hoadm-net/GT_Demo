# Slide bài giảng

Mỗi buổi học một bộ slide, theo đúng thứ tự các tuần trong đề cương.

| Tuần | Nội dung | Slide |
|---|---|---|
| 1 | Chương 1. Khái niệm về đồ thị | [week-01.html](./week-01.html) |

## Cách dùng

Mở file `.html` trực tiếp bằng trình duyệt.

| Phím | Tác dụng |
|---|---|
| → hoặc Space, bấm chuột | Slide kế tiếp, hoặc hiện bước kế tiếp (ví dụ đáp án bài tập) |
| ← | Lùi lại |
| Home, End | Về slide đầu, slide cuối |
| N | Hiện hoặc ẩn ghi chú của giảng viên |
| F | Toàn màn hình |

Để xuất PDF, dùng lệnh In của trình duyệt và chọn "Lưu thành PDF". Mỗi slide là một trang.

Slide dùng hai phông chữ Be Vietnam Pro và Inter tải từ Google Fonts. Khi không có mạng, trình duyệt dùng phông có sẵn trên máy, nội dung không đổi.

## Sửa nội dung

Nội dung từng bộ slide nằm trong `src/wNN.py`, phần dùng chung (màu sắc, cỡ chữ, hàm vẽ đồ thị) nằm trong `src/lib.py`. Sau khi sửa, chạy lại để sinh file HTML:

```
python3 slides/src/w01.py
```

Thêm `--preview` để chụp ảnh thu nhỏ của mọi slide vào `src/build/` (cần Google Chrome).
