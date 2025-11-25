# Hướng dẫn sử dụng Coupon API

## 📋 Tổng quan

API Coupon cho phép quản lý và áp dụng mã giảm giá cho đơn hàng trong hệ thống PlantDoctor.

## 🔑 Các loại Coupon

1. **percentage**: Giảm giá theo phần trăm (%)
2. **fixed**: Giảm giá cố định (số tiền VNĐ)

---

## 🚀 Hướng dẫn áp dụng Coupon cho đơn hàng

### Bước 1: Lấy danh sách Coupon hợp lệ (Tùy chọn)

**Endpoint:** `GET /api/coupons/valid`

**Response:**

```json
{
  "success": true,
  "message": "Lấy coupon hợp lệ thành công",
  "data": [
    {
      "_id": "coupon_id",
      "code": "SUMMER2024",
      "description": "Giảm 20% cho đơn hàng mùa hè",
      "type": "percentage",
      "discountValue": 20,
      "conditions": {
        "minOrderAmount": 200000
      }
    }
  ]
}
```

### Bước 2: Kiểm tra Coupon (Khi user nhập mã)

**Endpoint:** `GET /api/coupons/code/:code`

**Example:** `GET /api/coupons/code/SUMMER2024`

**Response:**

```json
{
  "success": true,
  "message": "Lấy thông tin coupon thành công",
  "data": {
    "_id": "coupon_id",
    "code": "SUMMER2024",
    "description": "Giảm 20% cho đơn hàng mùa hè",
    "type": "percentage",
    "discountValue": 20,
    "maxDiscountAmount": 100000,
    "conditions": {
      "minOrderAmount": 200000
    },
    "validFrom": "2024-06-01T00:00:00.000Z",
    "validTo": "2024-08-31T23:59:59.999Z",
    "isActive": true
  }
}
```

### Bước 3: Apply Coupon và tính toán giảm giá

**Endpoint:** `POST /api/coupons/apply/:code`

**Headers:**

```json
{
  "Content-Type": "application/json",
  "x-user-id": "user123" // Optional - để check giới hạn per user
}
```

**Body:**

```json
{
  "orderAmount": 500000
}
```

**Example:** `POST /api/coupons/apply/SUMMER2024`

**Response - Success:**

```json
{
  "success": true,
  "message": "Áp dụng coupon thành công",
  "data": {
    "couponId": "coupon_id",
    "code": "SUMMER2024",
    "description": "Giảm 20% cho đơn hàng mùa hè",
    "type": "percentage",
    "discountValue": 20,
    "discountAmount": 100000,
    "finalAmount": 400000,
    "maxDiscountAmount": 100000
  }
}
```

**Response - Error:**

```json
{
  "success": false,
  "message": "Đơn hàng tối thiểu 200,000đ"
}
```

### Bước 4: Áp dụng vào đơn hàng

Sau khi nhận được response từ bước 3, bạn sử dụng thông tin để:

```javascript
// Frontend code example
const orderData = {
  items: [...],
  subtotal: 500000,

  // Thông tin coupon từ API
  coupon: {
    code: "SUMMER2024",
    couponId: "coupon_id",
    discountAmount: 100000
  },

  // Tính toán cuối cùng
  total: 400000 // subtotal - discountAmount
};
```

---

## 📊 Flow hoàn chỉnh trong ứng dụng

### 1. Trang Giỏ hàng / Checkout

```javascript
// 1. User nhập mã coupon
const couponCode = "SUMMER2024";
const orderAmount = calculateOrderTotal(); // 500000

// 2. Gọi API apply coupon
try {
  const response = await fetch(`/api/coupons/apply/${couponCode}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": currentUserId,
    },
    body: JSON.stringify({ orderAmount }),
  });

  const result = await response.json();

  if (result.success) {
    // 3. Hiển thị thông tin giảm giá
    const { discountAmount, finalAmount } = result.data;

    console.log(`Giảm giá: ${discountAmount.toLocaleString()}đ`);
    console.log(`Tổng tiền: ${finalAmount.toLocaleString()}đ`);

    // 4. Lưu thông tin để tạo đơn hàng
    return {
      couponCode: result.data.code,
      couponId: result.data.couponId,
      discountAmount: result.data.discountAmount,
      finalAmount: result.data.finalAmount,
    };
  } else {
    // Hiển thị lỗi
    alert(result.message);
  }
} catch (error) {
  console.error("Lỗi khi áp dụng coupon:", error);
}
```

### 2. Tạo đơn hàng

```javascript
// Khi tạo đơn hàng, gửi thông tin coupon
const orderData = {
  userId: currentUserId,
  items: cartItems,
  shippingAddress: {...},
  paymentMethod: 'COD',

  // Thông tin coupon
  coupon: {
    code: 'SUMMER2024',
    couponId: 'coupon_id',
    discountAmount: 100000
  },

  // Tính toán giá
  subtotal: 500000,
  shippingFee: 30000,
  discount: 100000,
  total: 430000
};

// POST /api/orders
const order = await createOrder(orderData);
```

### 3. Sau khi đơn hàng thành công

Bạn cần đánh dấu coupon đã được sử dụng (thường làm ở backend khi tạo order):

```javascript
// Backend - trong order service
async function createOrder(orderData) {
  // 1. Tạo order
  const order = await Order.create(orderData);

  // 2. Nếu có coupon, đánh dấu đã sử dụng
  if (orderData.coupon?.couponId) {
    await markCouponAsUsed(orderData.coupon.couponId, orderData.userId);
  }

  return order;
}

async function markCouponAsUsed(couponId, userId) {
  // Gọi coupon service
  await fetch(`/api/coupons/${couponId}/use`, {
    method: "PATCH",
    headers: {
      "x-user-id": userId,
    },
  });
}
```

---

## 🎯 Các trường hợp đặc biệt

### 1. Coupon chỉ cho user mới

```json
{
  "conditions": {
    "newUserOnly": true
  }
}
```

### 2. Giới hạn tổng số lượt sử dụng

```json
{
  "usageLimit": {
    "totalUsageLimit": 100,
    "perUserLimit": 1
  }
}
```

### 3. Coupon có giảm giá tối đa (percentage)

```json
{
  "type": "percentage",
  "discountValue": 20,
  "maxDiscountAmount": 100000
}
```

**Ví dụ:**

- Đơn hàng 500,000đ: Giảm 20% = 100,000đ ✅
- Đơn hàng 1,000,000đ: Giảm 20% = 200,000đ → Áp dụng max = 100,000đ ✅

---

## 🔐 Admin APIs

### Tạo Coupon mới

**POST /api/coupons**

```json
{
  "code": "SUMMER2024",
  "description": "Giảm giá mùa hè 2024",
  "type": "percentage",
  "discountValue": 20,
  "maxDiscountAmount": 100000,
  "conditions": {
    "minOrderAmount": 200000,
    "newUserOnly": false
  },
  "validFrom": "2024-06-01T00:00:00.000Z",
  "validTo": "2024-08-31T23:59:59.999Z",
  "usageLimit": {
    "totalUsageLimit": 100,
    "perUserLimit": 1
  },
  "isActive": true
}
```

### Lấy danh sách Coupon

**GET /api/coupons?page=1&limit=10&isActive=true**

### Xóa Coupon

**DELETE /api/coupons/:id**

---

## ✅ Checklist khi tích hợp

- [ ] Hiển thị danh sách coupon hợp lệ cho user
- [ ] Form nhập mã coupon
- [ ] Validate coupon khi user nhập
- [ ] Hiển thị số tiền giảm giá
- [ ] Tính toán lại tổng tiền sau khi áp dụng coupon
- [ ] Lưu thông tin coupon vào đơn hàng
- [ ] Đánh dấu coupon đã sử dụng sau khi order thành công
- [ ] Xử lý các trường hợp lỗi (hết hạn, không đủ điều kiện, v.v.)

---

## 🐛 Error Handling

```javascript
// Các lỗi thường gặp
{
  "Coupon không hợp lệ hoặc đã hết hạn": 400,
  "Đơn hàng tối thiểu XXXđ": 400,
  "Coupon đã hết lượt sử dụng": 400,
  "Bạn đã sử dụng hết lượt cho coupon này": 400,
  "Không tìm thấy mã coupon": 404
}
```
