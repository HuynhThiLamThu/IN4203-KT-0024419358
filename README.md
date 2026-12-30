# Homestay - 0024419358

> Ứng dụng mẫu tìm kiếm, so sánh và ước tính chi phí đặt homestay tại Đồng Tháp.

**Môn học:** IN420308 · **Đề:** Kiểm tra thực hành số 01  
**Sinh viên:** Huỳnh Thị Lâm Thư · **MSSV:** 0024419358 · **Lớp:** ĐHCNTT24E-IT

## Giao diện

| Danh sách | Chi tiết |
| --- | --- |
| <img src="MinhChung/img.png" width="260" alt="Danh sách homestay" /> | <img src="MinhChung/img_1.png" width="260" alt="Chi tiết homestay" /> |

<details>
<summary>Xem thêm ảnh đặt phòng và xác nhận</summary>

| Đặt phòng | Xác nhận | Kết quả |
| --- | --- | --- |
| <img src="MinhChung/img_2.png" width="220" alt="Biểu mẫu đặt phòng" /> | <img src="MinhChung/img_3.png" width="220" alt="Xác nhận đặt phòng" /> | <img src="MinhChung/img_4.png" width="220" alt="Kết quả đặt phòng" /> |

</details>

## Tính năng

- **Danh sách** hiển thị ảnh, tên, khu vực và giá mỗi đêm của 6 homestay.
- **Tìm kiếm** theo tên, lọc yêu thích và sắp xếp theo giá hoặc khoảng cách đến trường.
- **Yêu thích** bằng cách nhấn giữ thẻ khoảng 450 ms. Trái tim xuất hiện ở góc trên bên phải ảnh. Nhấn giữ lần nữa để bỏ yêu thích.
- **So sánh** tối đa 2 homestay theo giá, khu vực và khoảng cách.
- **Chi tiết** hiển thị ảnh, giới thiệu và nút đặt phòng.
- **Đặt phòng** kiểm tra họ tên, số điện thoại và tính tạm tính theo số đêm, tùy chọn ăn sáng.
- **Xác nhận** hiển thị thông tin trong hộp thoại trước khi báo đặt phòng thành công.
- **Hiệu ứng chạm** thu nhẹ thẻ khi nhấn và tạo hiệu ứng nảy khi thêm yêu thích.

## Chạy ứng dụng

### Chuẩn bị

- Node.js và npm, ưu tiên bản Node.js LTS tương thích với Expo của project.
- Expo Go tương thích với SDK của project hoặc môi trường giả lập phù hợp.

### Cài đặt

Mở terminal tại thư mục project và chạy

```bash
npm ci
npm start
```

Sau khi Expo khởi động, quét mã QR bằng thiết bị tương thích hoặc mở ứng dụng trên trình giả lập.

| Nền tảng | Lệnh |
| --- | --- |
| Android | `npm run android` |
| iOS | `npm run ios` |
| Web | `npm run web` |

Chạy trình giả lập iOS cần macOS và Xcode. Nếu dùng điện thoại thật, hãy bảo đảm thiết bị kết nối được với máy chạy Expo.

### Kiểm tra TypeScript

```bash
npx tsc --noEmit
```

## Cách dùng thử

1. Nhập tên homestay vào ô tìm kiếm.
2. Nhấn giữ một thẻ để thêm vào yêu thích. Chọn **Chỉ yêu thích** để lọc.
3. Chọn **Gần nhất** hoặc **Giá tăng** để đổi thứ tự danh sách.
4. Bật **Chọn so sánh**, chạm hai thẻ rồi xem thông tin đối chiếu.
5. Chọn **Chốt phòng này** để mở chi tiết, sau đó chọn **Đặt phòng**.
6. Nhập họ tên và số điện thoại 10 chữ số bắt đầu bằng 0. Điều chỉnh số đêm và tùy chọn ăn sáng.
7. Chọn **Đặt phòng**, kiểm tra thông tin và nhấn **Đồng ý**.

## Cấu trúc thư mục

```text
├── assets/              # Ảnh homestay h1.jpg – h6.jpg
├── components/          # Thẻ homestay và bảng so sánh
├── data/                # Dữ liệu mẫu và ánh xạ ảnh
├── screens/             # Danh sách, chi tiết, đặt phòng
├── services/            # API giả lập
├── utils/               # Tính khoảng cách, định dạng giá
├── MinhChung/           # Ảnh chụp màn hình
├── App.tsx              # Điều hướng giữa các màn hình
├── config.ts            # MSSV hiển thị trên tiêu đề
├── theme.ts             # Màu sắc và khoảng cách
├── types.ts             # Kiểu dữ liệu TypeScript
└── BAI-LAM.md           # Nội dung bài làm
```

## Công nghệ

- React Native và Expo
- TypeScript
- React Navigation
- React Native Animated

## Phạm vi dữ liệu

Project dùng dữ liệu mẫu trong `data/homestays.ts`. API giả lập trả dữ liệu sau khoảng một giây. Khoảng cách được tính theo công thức Haversine từ tọa độ trường trong `utils/distance.ts`, vì vậy là khoảng cách đường chim bay.

Chi phí ăn sáng giả định là **50.000 đ mỗi đêm**. Tổng tiền được tính bằng `số đêm × (giá phòng + phụ phí ăn sáng mỗi đêm)`. Phụ phí bằng 0 khi tắt ăn sáng. Việc đặt phòng và yêu thích chỉ lưu trong trạng thái ứng dụng hiện tại, chưa kết nối hệ thống đặt phòng thực tế.

---

Xem thêm [bài làm](BAI-LAM.md) và [ảnh minh chứng](MinhChung/README.md).
