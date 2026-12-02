# Bạn đồng hành cho bé — thiết kế (đã duyệt 2026-12-02)

## Vì sao
Bé gần 2 tuổi rất thích iPad (YouTube, game). Bố mẹ thấy dùng nhiều không tốt nhưng không đủ thời gian chơi cùng con. Muốn một "người bạn" trên iPad làm thời gian màn hình có ích hơn và kéo con ra hoạt động thật.

## Mục tiêu
- Nhân vật thân thiện nói tiếng Việt, gọi tên con, dạy điều cơ bản hợp tuổi 2.
- Phiên ngắn (~5 phút mặc định), tự kết thúc.
- Phần lớn hoạt động rủ con rời màn hình: tìm đồ, chạm mũi, vỗ tay.

## Không làm / phản mục tiêu
- Không video, không AI trò chuyện tự do, không quảng cáo, không link ngoài.
- Không điểm số, phần thưởng gây nghiện; không chạy vô hạn.
- Thất bại nếu con ngồi lì lâu hơn hoặc app kích thích dồn dập như YouTube.

## Ràng buộc
- Chạy trên Safari iPad, thêm ra màn hình chính; hoạt động offline sau lần đầu là tốt nhưng không bắt buộc.
- Giọng: Web Speech API, giọng vi-VN có sẵn trên iPad. Cần một lần chạm để mở âm thanh (giới hạn iOS).
- Không chữ trên màn hình cho bé; vùng chạm lớn.

## Cách làm (đã chọn)
1. **Web app một file HTML (chọn)** — nhanh, dễ sửa, không cần Xcode.
2. App SwiftUI — để sau nếu bé thích.
3. AI trò chuyện — loại: bé nói chưa rõ, khó kiểm soát nội dung, tốn chi phí.

## Thiết kế
- Nhân vật SVG vẽ đơn giản (gốc, tự vẽ), chớp mắt, nhún nhảy khi nói, vẫy tay.
- Màn hình bắt đầu: nhân vật ngủ, bé chạm để đánh thức (mở âm thanh).
- Phiên gồm 4–5 hoạt động ngẫu nhiên: con vật & tiếng kêu, bộ phận cơ thể, màu sắc ngoài đời, vận động, đếm 1-2-3, thói quen tốt.
- Hết giờ: nhân vật chào đi ngủ, màn tối, khóa. Mở lại: giữ góc trên phải 3 giây.
- Góc bố mẹ (cũng giữ góc 3 giây): tên con, thời lượng phiên; lưu localStorage.

## Để người làm quyết
Tên và hình nhân vật, nội dung câu thoại cụ thể, màu sắc, hiệu ứng.
