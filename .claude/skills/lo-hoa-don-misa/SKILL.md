---
name: lo-hoa-don-misa
description: Lập lô hóa đơn bán lẻ nháp vào file mẫu bán hàng MISA ASP từ dữ liệu bán thật, có trừ tồn, chống trùng số chứng từ và danh sách kiểm tra. Dùng khi có file bán hàng, file tồn kho và file mẫu MISA.
---

# Lập lô hóa đơn bán lẻ vào mẫu MISA ASP

## Đầu vào
1. **Dữ liệu bán thật**: xuất từ máy tính tiền, phần mềm bán hàng, sổ bán lẻ, phiếu giao hàng hoặc đơn hàng, có ngày, mặt hàng, số lượng, giá.
2. File tồn kho đầu lô.
3. File mẫu MISA (`.xls`).
4. Sao kê ngân hàng: để đối chiếu tiền đã thu và lấy tên người chuyển.
5. File chứng từ đã có trên MISA: để biết số phiếu xuất, số chứng từ đã dùng.

Hỏi trước nếu chưa có: tên công ty, số chứng từ bắt đầu, khoảng ngày, chương trình khuyến mại đang áp dụng.

**Thiếu dữ liệu bán thật thì dừng.** Không sinh hóa đơn từ một khoảng số tiền, không chọn hàng ngẫu nhiên từ tồn kho để đủ số lượng hóa đơn hay đủ số tiền sao kê. Khi đó chỉ lập danh sách khoản thu chưa có căn cứ hàng hóa và chứng từ cần bổ sung.

## Cấu hình mặc định (người dùng đổi theo công ty)
- Mã khách lẻ: `KL`. Người mua không có thông tin xác thực: "Bán cho người tiêu dùng"; tên người chuyển khoản theo sao kê ghi ở ô Người liên hệ. Tổ chức, hộ kinh doanh: ghi đúng tên.
- Thanh toán: "Thu tiền ngay - Chuyển khoản", chỉ khi sao kê có khoản thu tương ứng. Thu tiền mặt thì ghi tiền mặt.
- Kho: `156` và `156-1`, theo kho thật của từng mã trong file tồn.

## Các bước
1. Đọc các file, báo số dòng và tổng tiền từng file.
2. Ghép giao dịch bán với khoản thu trên sao kê. Lệch thì báo, không sửa giá hay số lượng để ép khớp.
3. Đánh số chứng từ liên tục theo ngày. So với số đã có trên MISA; trùng thì lấy số trống kế tiếp và ghi lại.
4. Trừ tồn theo thứ tự ngày, gồm cả các hóa đơn đã lập trước đó. Mã âm kho thì dừng ở mã đó và báo: có thể thiếu phiếu nhập hoặc sai mã.
5. Khuyến mại: chỉ ghi khi chương trình có thật và áp dụng đúng ngày đó. Hàng tặng là dòng riêng, vẫn trừ tồn. Căn cứ thuế thì ghi "cần `luat-giai-trinh` kiểm tra".
6. Điền bản sao của file mẫu, giữ nguyên cột và định dạng. Không biết thì để trống.

## Kiểm tra trước khi giao
- [ ] Mỗi hóa đơn truy được về một giao dịch bán thật.
- [ ] Số lượng × đơn giá = thành tiền; cộng thuế = tổng thanh toán.
- [ ] Tổng lô = tổng dữ liệu bán.
- [ ] Không trùng số chứng từ, kể cả với MISA.
- [ ] Không mã nào âm kho tại bất kỳ ngày nào.
- [ ] Mã hàng, mã kho, mã khách đều có trong danh mục.
- [ ] Ngày nằm trong kỳ; cột và định dạng giống mẫu.

Trả về: file `.xls` nháp, file `.xlsx` kiểm tra có công thức, danh sách chỗ đoán và chỗ lệch. Kế toán trưởng chuyển tiếp cho `kiem-soat` soát.
