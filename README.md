# Fashion Website – Microservices E-commerce Platform

## 1. Thông tin đánh giá (Accounts & Links)

### **URLs**

- **Client (User):** [http://localhost:5173](http://localhost:5173)
- **Admin Dashboard:** [http://localhost:5174](http://localhost:5174)
- **API Gateway:** [http://localhost:8000](http://localhost:8000)

#### **Admin Account (Full quyền)**

- Email: `admin@gmail.com`
- Password: `Admin123@`
  **Quyền:** truy cập CMS, quản lý sản phẩm, đơn hàng, xem thống kê.

#### **User Account (Có dữ liệu mẫu)**

- Email: `user@gmail.com`
- Password: `User123@`
  **Có sẵn:** lịch sử đơn hàng, địa chỉ, giỏ hàng.

#### **User Account (Khách hàng mới)**

- Email: `newuser@gmail.com`
- Password: `User123@`

---

## 2. Các tính năng nâng cao & Điểm cộng

Nhóm đã tối ưu hóa hệ thống để đáp ứng các tiêu chí đánh giá nâng cao:

- **Microservices Architecture & Horizontal Scaling:**
  - Hệ thống thiết kế theo kiến trúc **Stateless**, tách biệt các module (User, Commerce, Search...) giúp dễ dàng mở rộng theo chiều ngang (Horizontal Scaling) để chịu tải cao mà không ảnh hưởng toàn bộ hệ thống.
- **UI/UX & Fully Responsive:**
  - Giao diện được thiết kế hiện đại, trực quan với **TailwindCSS**.
  - Tương thích hoàn hảo trên mọi thiết bị (Mobile, Tablet, Desktop), đảm bảo trải nghiệm người dùng liền mạch (Seamless Experience).
- **Advanced Search (Elasticsearch):**
  - Tích hợp công cụ tìm kiếm chuyên dụng, hỗ trợ **Fuzzy Search** (tìm kiếm gần đúng) với tốc độ phản hồi cực nhanh.
- **Asynchronous Processing (RabbitMQ):**
  - Sử dụng Message Queue để xử lý bất đồng bộ các tác vụ nặng (như gửi Email xác nhận), giúp giảm tải cho server chính.
- **Real-time Interaction (Socket.io):**
  - Hệ thống Chat trực tuyến thời gian thực giữa Admin và User, có lưu trữ lịch sử hội thoại.
- **DevOps (Dockerization):**
  - Toàn bộ hệ thống Backend ecosystem được đóng gói hoàn chỉnh, chạy môi trường đồng nhất chỉ với 1 lệnh `docker-compose`.

---

## 3. Kiến trúc hệ thống (API Gateway Pattern)

````
 API Gateway (Port: 8000)
- Auth Middleware (JWT Validation)
- User Service (Port: 8001)
- Commerce Service (Port: 8002)
- Search Service (Port: 8003)
- Interaction Service (Port: 8004)
- Notification Service (Port: 8005)


##  4. Cài đặt và chạy dự án

### **Yêu cầu**

- Node.js ≥ 18
- Docker Desktop
- Git

---

### **Bước 1 — Khởi chạy Backend (Docker)**

```bash
cd Fashion-website-main/fas_server
docker-compose up --build
````

> Lưu ý: Docker sẽ tải images và khởi động các service (MongoD, RabbitMQ, Elasticsearch,…). Có thể mất vài phút.

---

### **Bước 2 — Khởi chạy Client**

```bash
cd Fashion-website-main/client
npm install
npm run dev
```

Truy cập: **[http://localhost:5173](http://localhost:5173)**

---

### **Bước 3 — Khởi chạy Admin Dashboard**

```bash
cd Fashion-website-main/admin
npm install
npm run dev
```

Truy cập: **[http://localhost:5174](http://localhost:5174)**

---

## 5. Công nghệ sử dụng

### **Frontend (Client & Admin)**

- React 19
- Vite
- TailwindCSS
- React Query
- Socket.io Client

### **Backend Ecosystem**

- Node.js & Express
- MongoDB (Database per Service)
- Redis
- RabbitMQ
- Elasticsearch
- Socket.io
- Docker
