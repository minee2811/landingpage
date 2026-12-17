# Landing Page (Vite + React + TypeScript + Tailwind CSS + Vercel)

## 1. Chạy trên máy (Local)
```bash
npm install
npm run dev
```

## 2. Chỉnh sửa nội dung & hình ảnh
- **Sửa toàn bộ chữ, menu, FAQ, thông tin liên hệ**: mở `src/data/content.ts`.
- **Thay hình ảnh**: chép ảnh vào `public/images/` và đổi tên file tương ứng trong `src/data/content.ts`.

## 3. Deploy lên Vercel & xem lượt truy cập
1. Đẩy thư mục này lên GitHub.
2. Vào [vercel.com](https://vercel.com) → **Add New → Project** → chọn repo → bấm **Deploy**.
3. Trong dashboard Vercel của dự án → tab **Analytics** → bấm **Enable** để xem số người truy cập (đã tích hợp sẵn `@vercel/analytics`).
