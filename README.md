# 🛍️ Fashion Website – Microservices E-commerce Platform

Dự án website thương mại điện tử thời trang sử dụng kiến trúc **Microservices** hiện đại kết hợp MERN Stack cùng các công nghệ mạnh như **Elasticsearch, RabbitMQ, Redis, Docker**.

---

## 📋 Mục lục

1. Thông tin đánh giá (Accounts & Links)
2. Các tính năng nâng cao (Điểm cộng)
3. Kiến trúc hệ thống
4. Cài đặt và chạy dự án
5. Công nghệ sử dụng
6. Liên hệ

---

## 🔑 1. Thông tin đánh giá (Accounts & Links)

### **URLs**

* **Client (User):** [http://localhost:5173](http://localhost:5173)
* **Admin Dashboard:** [http://localhost:5174](http://localhost:5174)
* **API Gateway:** [http://localhost:8000](http://localhost:8000)

### **Tài khoản kiểm thử (Pre-loaded Data)**

#### **Admin Account (Full quyền)**

* Email: `admin@gmail.com`
* Password: `Admin123@`
  **Quyền:** truy cập CMS, quản lý sản phẩm, đơn hàng, xem thống kê.

#### **User Account (Có dữ liệu mẫu)**

* Email: `user@gmail.com`
* Password: `User123@`
  **Có sẵn:** lịch sử đơn hàng, địa chỉ, giỏ hàng.

#### **User Account (Khách hàng mới)**

* Email: `newuser@gmail.com`
* Password: `User123@`

---

## 🏆 2. Các tính năng nâng cao (Điểm cộng)

* **Microservices Architecture**: Hệ thống gồm nhiều service độc lập (User, Commerce, Search, Interaction, Notification).
* **Elasticsearch Search Service**: Tìm kiếm nhanh, hỗ trợ fuzzy search.
* **RabbitMQ Message Queue**: Xử lý các tác vụ nặng, đặc biệt gửi Email ở Notification Service.
* **Real-time Chat (Socket.io)**: Chat trực tiếp giữa User ↔ Admin, có lưu lịch sử.
* **Redis Caching**: Tăng tốc truy vấn, lưu session.
* **Dockerization**: Chạy toàn bộ Backend ecosystem chỉ bằng 1 lệnh `docker-compose`.

---

## 🏗️ 3. Kiến trúc hệ thống (API Gateway Pattern)

```
📦 API Gateway (Port: 8000)
 ┣ 🛡️ Auth Middleware (JWT Validation)
 ┣ 👤 User Service (Port: 8001)
 ┃    ┗ User, Auth, Address
 ┣ 🛒 Commerce Service (Port: 8002)
 ┃    ┗ Product, Cart, Order, Coupon, Inventory
 ┣ 🔍 Search Service (Port: 8003)
 ┃    ┗ Elasticsearch search engine
 ┣ 💬 Interaction Service (Port: 8004)
 ┃    ┗ Real-time chat (Socket.io)
 ┗ 🔔 Notification Service (Port: 8005)
      ┗ Email sending (RabbitMQ consumer)
```

---

## ⚡ 4. Cài đặt và chạy dự án

### **Yêu cầu**

* Node.js ≥ 18
* Docker Desktop
* Git

---

### **Bước 1 — Khởi chạy Backend (Docker)**

```bash
cd Fashion-website-main/fas_server
docker-compose up --build
```

> Lưu ý: Docker sẽ tải images và khởi động các service (MongoDB, Redis, RabbitMQ, Elasticsearch,…). Có thể mất vài phút.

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

## 🚀 5. Công nghệ sử dụng

### **Frontend (Client & Admin)**

* React 19
* Vite
* TailwindCSS
* React Query
* Socket.io Client

### **Backend Ecosystem**

* Node.js & Express
* MongoDB (Database per Service)
* Redis
* RabbitMQ
* Elasticsearch
* Socket.io
* Docker

---

## 🤝 6. Đóng góp & Liên hệ

Nếu có vấn đề trong quá trình chạy dự án, vui lòng liên hệ:

* **Sinh viên:** [Tên Của Bạn]
* **MSSV:** [Mã Số Sinh Viên]
* **Email:** [Email Của Bạn]

---