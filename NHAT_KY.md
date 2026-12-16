# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng agent, ghi nhật ký).

- Họ tên: Phạm Công Thành
- Lớp: CNTT
- Bản công cụ / agent: Antigravity agent (Node v22.18.0; máy chưa cài `claude` CLI)
- Chế độ đã dùng: Manual / duyệt từng bước
- Ngày làm: 2026-12-16

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` (đủ `add`, `list`, `done`, giữ nguyên `todos.json` cạnh `todo.js`, từ chối tên rỗng/khoảng trắng). | Giữ: mã đúng `HOP_DONG.md`, chạy ổn định nên giữ nguyên. |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` (`rename` đổi đúng tên, giữ nguyên trạng thái và các việc khác, từ chối tên rỗng/số không tồn tại). | Giữ: đúng phạm vi yêu cầu, không làm hỏng test lần 0. |
| 2 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` (kiểm tra ngày bằng `Date.UTC`, qua cả test múi giờ Việt Nam, UTC, New York và từ chối ngày sai như `2026-02-30`). | Giữ: xử lý ngày độc lập múi giờ, đạt mọi test lần 0-2. |
| 3 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` (`delete` xóa đúng việc theo số, không dùng lại số đã cấp khi `add` thêm). | Giữ: hoàn chỉnh 25/25 test, đúng toàn bộ hợp đồng. |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp mới (`todo.js`) | `8 / 8` | `8 / 8` | 1 | 0 |
| 1 | 1 tệp (`todo.js`) | `12 / 12` | `12 / 12` | 1 | 0 |
| 2 | 1 tệp (`todo.js`) | `19 / 19` | `19 / 19` | 1 | 0 |
| 3 | 1 tệp (`todo.js`) | `25 / 25` | `25 / 25` | 1 | 0 |
