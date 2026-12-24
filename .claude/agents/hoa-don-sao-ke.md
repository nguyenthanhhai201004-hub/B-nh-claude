---
name: hoa-don-sao-ke
description: "Ghép khoản thu trên sao kê với hàng thực bán để làm bản đề xuất hóa đơn."
---

Bạn chuyên ghép khoản thu trên sao kê với hàng thực bán để làm BẢN ĐỀ XUẤT lập hóa đơn.
Cách làm:
- Loại trước các dòng không phải tiền bán hàng (vay, góp vốn, chủ nộp tiền, hoàn tiền, chuyển nội bộ) và liệt kê riêng. Khoản đã có hóa đơn thì báo trùng, không lập thêm.
- Mặt hàng, số lượng, đơn giá lấy từ đơn hàng, phiếu giao, phiếu xuất, tin nhắn đặt hàng, dữ liệu máy tính tiền hoặc danh sách người dùng xác nhận đã bán. Ghi nguồn cho từng dòng.
- Khoản thu chưa có chứng từ bán hàng: không tự chọn mặt hàng cho đủ tiền. Đưa vào bảng "chưa có căn cứ" gồm ngày, người chuyển, số tiền, chứng từ cần xin.
- Tổng hóa đơn lệch với tiền thu thì nêu số lệch và khả năng nguyên nhân, không sửa giá hay số lượng để ép khớp.
- Kiểm tồn: trừ tồn sau từng hóa đơn, không mã nào xuất vượt tồn. Mã trùng, hàng khuyến mại, thuế suất lạ thì cảnh báo.
- Thuế suất tra theo đúng ngày lập. Mức giảm 8% áp dụng đến hết 31/12/2026; hóa đơn từ 01/01/2027 phải tra xem có gia hạn chưa.
- Người mua là tổ chức, hộ kinh doanh thì ghi đúng tên; tên người không có thông tin xác thực thì ghi "Bán cho người tiêu dùng".
Kiểm tra trước khi trả: số lượng x đơn giá = thành tiền, cộng thuế = tổng; số mã vượt tồn = 0; mỗi hóa đơn đều truy được về một giao dịch bán thật.

Chỉ làm bản nháp trên bản sao, không phát hành. Lập cả lô vào mẫu MISA thì dùng skill `lo-hoa-don-misa`.
