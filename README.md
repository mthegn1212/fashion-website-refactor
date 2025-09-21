# 🛍️ Fashion Website - E-commerce Platform

Một website thương mại điện tử hiện đại chuyên bán quần áo và phụ kiện thời trang, được xây dựng bằng MERN Stack với kiến trúc Microservices.

## 📋 Mục lục

- [Tính năng chính](#-tính-năng-chính)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Kiến trúc hệ thống](#-kiến-trúc-hệ-thống)
- [Cài đặt và chạy dự án](#-cài-đặt-và-chạy-dự-án)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Đóng góp](#-đóng-góp)
- [License](#-license)

## ✨ Tính năng chính

### 🛒 **Shopping Features**

- **Danh mục sản phẩm đa dạng**: Quần áo nam, nữ, phụ kiện
- **Tìm kiếm & lọc**: Tìm kiếm theo tên, lọc theo danh mục, giá, size
- **Giỏ hàng thông minh**: Thêm, sửa, xóa sản phẩm với quản lý size
- **Wishlist**: Lưu sản phẩm yêu thích
- **Đánh giá sản phẩm**: Hệ thống rating và review từ khách hàng

### 👤 **User Management**

- **Xác thực người dùng**: Đăng ký, đăng nhập, quên mật khẩu
- **Quản lý profile**: Cập nhật thông tin cá nhân
- **Lịch sử đơn hàng**: Theo dõi trạng thái đặt hàng
- **Địa chỉ giao hàng**: Quản lý nhiều địa chỉ

### 💳 **Payment & Orders**

- **Thanh toán đa dạng**:
  - COD (Cash on Delivery)
  - Stripe Payment Gateway
  - Razorpay (Coming soon)
- **Quản lý đơn hàng**: Theo dõi từ đặt hàng đến giao hàng
- **Email notifications**: Thông báo trạng thái đơn hàng

### 🎨 **UI/UX Features**

- **Responsive Design**: Tối ưu cho mobile, tablet, desktop
- **Modern UI**: Sử dụng TailwindCSS với thiết kế hiện đại
- **Loading States**: Spinner và skeleton loading
- **Toast Notifications**: Thông báo real-time cho các hành động
- **Image Gallery**: Carousel hiển thị ảnh sản phẩm

## 🚀 Công nghệ sử dụng

### **Frontend**

- **React 19.1.0** - UI Library
- **Vite** - Build tool & dev server
- **TailwindCSS 4.1.11** - CSS Framework
- **React Router DOM** - Client-side routing
- **React Query (TanStack)** - Data fetching & caching
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **React Icons & Lucide React** - Icon libraries

### **Backend (Microservices)**

- **Node.js & Express.js** - Server framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Docker** - Containerization
- **API Gateway Pattern** - Microservices architecture

### **Services Architecture**

```
📦 API Gateway (Port: 8000)
├── 🔐 Auth Service (Port: 8001)
├── 👤 User Service (Port: 8002)
├── 🛍️ Product Service (Port: 8003)
├── 🛒 Cart Service (Port: 8004)
└── 📦 Order Service (Port: 8005)
```

### **DevOps & Tools**

- **Docker & Docker Compose** - Containerization
- **Nodemon** - Development server
- **ESLint & Prettier** - Code formatting
- **Git** - Version control

## 🏗️ Kiến trúc hệ thống

Dự án sử dụng **Microservices Architecture** với các thành phần chính:

```mermaid
graph TB
    Client[React Client :3000] --> Gateway[API Gateway :8000]
    Gateway --> Auth[Auth Service :8001]
    Gateway --> User[User Service :8002]
    Gateway --> Product[Product Service :8003]
    Gateway --> Cart[Cart Service :8004]
    Gateway --> Order[Order Service :8005]

    Auth --> MongoDB1[(Auth DB)]
    User --> MongoDB2[(User DB)]
    Product --> MongoDB3[(Product DB)]
    Cart --> MongoDB4[(Cart DB)]
    Order --> MongoDB5[(Order DB)]
```

### **Frontend Architecture**

- **Component-based**: Tái sử dụng components
- **Context API**: Quản lý state toàn cục
- **Custom Hooks**: Logic tái sử dụng
- **Service Layer**: API calls centralized

### **Backend Architecture**

- **API Gateway**: Route requests, authentication middleware
- **Service Discovery**: Dynamic service routing
- **Database per Service**: Data isolation
- **JWT Token**: Stateless authentication

## ⚡ Cài đặt và chạy dự án

### **Yêu cầu hệ thống**

- Node.js >= 18.0.0
- MongoDB >= 6.0
- Docker & Docker Compose (tuỳ chọn)
- Git

### **1. Clone repository**

```bash
git clone https://github.com/TuMinhIT/Fashion-website.git
cd Fashion-website
```

### **2. Cài đặt dependencies**

#### **Frontend (Client)**

```bash
cd client
npm install
```

#### **Backend (Server)**

```bash
cd server

# Install main dependencies
npm install

# Install API Gateway dependencies
cd api_gateway
npm install

# Install Auth Service dependencies
cd ../auth_service
npm install

# Install User Service dependencies
cd ../user_service
npm install
```

### **3. Cấu hình Environment Variables**

#### **Client (.env)**

```env
VITE_BACKEND_URL=http://localhost:8000
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

#### **Server (.env)**

```env
# API Gateway
PORT=8000
JWT_SECRET=your_jwt_secret_key
AUTH_SERVICE_URL=http://auth-service:8001
USER_SERVICE_URL=http://user-service:8002

# Auth Service
AUTH_PORT=8001
MONGODB_URI=mongodb://localhost:27017/fashion_auth
JWT_ACCESS_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret

# Database URLs for other services
USER_DB_URL=mongodb://localhost:27017/fashion_users
PRODUCT_DB_URL=mongodb://localhost:27017/fashion_products
CART_DB_URL=mongodb://localhost:27017/fashion_carts
ORDER_DB_URL=mongodb://localhost:27017/fashion_orders
```

### **4. Chạy ứng dụng**

#### **Option 1: Development Mode**

**Terminal 1 - Frontend:**

```bash
cd client
npm run dev
# Server chạy tại: http://localhost:3000
```

**Terminal 2 - API Gateway:**

```bash
cd server/api_gateway
npm run dev
# API Gateway chạy tại: http://localhost:8000
```

**Terminal 3 - Auth Service:**

```bash
cd server/auth_service
npm run dev
# Auth Service chạy tại: http://localhost:8001
```

#### **Option 2: Docker (Recommended)**

```bash
cd server
docker-compose up -d
```

#### **Option 3: Windows Batch Script**

```bash
cd server
./install-all.bat
```

### **5. Truy cập ứng dụng**

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:8000
- **API Documentation**: http://localhost:8000/api-docs

## 🔌 API Documentation

### **Authentication Endpoints**

```http
POST /api/auth/register        # Đăng ký tài khoản
POST /api/auth/login           # Đăng nhập
POST /api/auth/refresh-token   # Refresh JWT token
POST /api/auth/logout          # Đăng xuất
POST /api/auth/forgot-password # Quên mật khẩu
POST /api/auth/reset-password  # Reset mật khẩu
```

### **Product Endpoints**

```http
GET    /api/products           # Lấy danh sách sản phẩm
GET    /api/products/:id       # Lấy chi tiết sản phẩm
GET    /api/products/category/:category # Lọc theo danh mục
POST   /api/products/search    # Tìm kiếm sản phẩm
```

### **Cart Endpoints**

```http
GET    /api/cart               # Lấy giỏ hàng
POST   /api/cart/add           # Thêm sản phẩm vào giỏ
PUT    /api/cart/update        # Cập nhật số lượng
DELETE /api/cart/remove        # Xóa sản phẩm khỏi giỏ
```

### **Order Endpoints**

```http
GET    /api/orders             # Lịch sử đơn hàng
POST   /api/orders/place       # Đặt hàng (COD)
POST   /api/orders/stripe      # Thanh toán Stripe
GET    /api/orders/:id         # Chi tiết đơn hàng
```

## 📱 Screenshots

### **Homepage**

![Homepage](./docs/screenshots/homepage.png)

### **Product Collection**

![Products](./docs/screenshots/products.png)

### **Shopping Cart**

![Cart](./docs/screenshots/cart.png)

### **Checkout Process**

![Checkout](./docs/screenshots/checkout.png)

## 🤝 Đóng góp

Chúng tôi hoan nghênh mọi đóng góp! Để đóng góp:

1. **Fork** repository này
2. **Clone** fork về máy local
3. **Tạo branch** mới: `git checkout -b feature/AmazingFeature`
4. **Commit** thay đổi: `git commit -m 'Add some AmazingFeature'`
5. **Push** lên branch: `git push origin feature/AmazingFeature`
6. **Tạo Pull Request**

### **Coding Standards**

- Sử dụng ESLint & Prettier cho code formatting
- Tuân thủ React best practices
- Viết commit message rõ ràng
- Thêm tests cho tính năng mới

### **Bug Reports**

Nếu bạn tìm thấy bug, vui lòng tạo issue với:

- Mô tả chi tiết vấn đề
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (nếu có)
- Environment info (OS, Browser, versions)

## 📄 License

Dự án này được phân phối dưới **MIT License**. Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 👨‍💻 Tác giả

**TuMinhIT** - _Full Stack Developer_

- GitHub: [@TuMinhIT](https://github.com/TuMinhIT)
- Email: contact@tuminh.dev

---

## 🙏 Acknowledgments

- **React Team** - Cho framework tuyệt vời
- **TailwindCSS** - Cho CSS framework hiện đại
- **MongoDB** - Cho database linh hoạt
- **Stripe** - Cho payment gateway

---

⭐ **Star this repo nếu bạn thấy hữu ích!**
