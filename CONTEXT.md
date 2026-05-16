# Context

## Flashcard App

- `Flashcard App`: WebApp học tập chạy trên điện thoại và trình duyệt web.
- `Deck`: Một bộ flashcard được tạo từ 1 Google Sheet.
- `Flashcard`: Một cặp `front/back` sinh ra từ 1 dòng dữ liệu trong Google Sheet.
- `Session`: Một phiên học có giới hạn thời gian; mặc định 15 phút, cho phép người dùng chọn 15, 30, hoặc 45 phút.
- `Study count`: Số lần người dùng đã mở một thẻ.
- `Self-rating`: Mức tự đánh giá sau khi học thẻ, gồm `easy`, `medium`, `hard`.

## Data Source

- `Source Sheet`: 1 Google Sheet duy nhất cho mỗi deck.
- `Sheet tab`: 1 tab cố định trong file Sheet.
- `Sheet columns`: `front`, `back`, `tag`, `difficulty`, `topic`, `image`, `hint`.
- `Metadata`: Các cột ngoài `front/back` chỉ để hiển thị, không tham gia thuật toán học.

## Learning Rules

- `Open card`: Mỗi lần người dùng mở thẻ được tính là 1 lượt học.
- `Weighted random`: Cơ chế chọn thẻ có trọng số dựa trên lịch sử học và tự đánh giá.
- `Mixed selection`: 70% chọn theo trọng số, 30% chọn ngẫu nhiên.
- `Session visibility`: Thẻ đã học xong trong session hiện tại sẽ không xuất hiện lại trong session đó.

## Account

- `Google login`: Cách đăng nhập của người dùng.
- `Firestore`: Nơi lưu tiến độ học theo người dùng và theo thẻ.

## Sync

- `Auto sync`: Đồng bộ dữ liệu từ Google Sheet mỗi 1 giờ.
- `Manual sync`: Người dùng có thể bấm nút đồng bộ thủ công.

## UI

- `Mobile-first`: Thiết kế ưu tiên điện thoại trước, sau đó mở rộng cho web.
- `Visual style`: Giao diện sáng, sạch, phục vụ học tập.
