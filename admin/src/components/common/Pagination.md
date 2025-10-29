# Component Pagination - Hướng dẫn sử dụng

## Mô tả

Component Pagination có thể tái sử dụng để hiển thị phân trang dữ liệu từ API. Component tự động tính toán và hiển thị các trang phù hợp.

## Props

### `pagination` (Object) - **Bắt buộc**

Thông tin phân trang từ API backend

```javascript
{
  currentPage: 1,      // Trang hiện tại
  totalPages: 10,      // Tổng số trang
  totalItems: 95,      // Tổng số items
  itemsPerPage: 10     // Số items mỗi trang
}
```

### `onPageChange` (Function) - **Bắt buộc**

Callback function được gọi khi người dùng chuyển trang

```javascript
const handlePageChange = (page) => {
  setCurrentPage(page);
  // Có thể thêm logic khác như scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
};
```

## Cách sử dụng

### 1. Import component

```javascript
import Pagination from "../common/Pagination";
```

### 2. Sử dụng trong component

#### Ví dụ 1: Với React Query

```javascript
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Pagination from "../common/Pagination";

const MyComponent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Fetch data với phân trang
  const { data, isLoading } = useQuery({
    queryKey: ["items", currentPage],
    queryFn: () => fetchItems({ page: currentPage, limit: itemsPerPage }),
    keepPreviousData: true,
  });

  const items = data?.items || [];
  const pagination = data?.pagination || {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {/* Hiển thị data */}
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}

      {/* Phân trang */}
      <Pagination pagination={pagination} onPageChange={handlePageChange} />
    </div>
  );
};
```

#### Ví dụ 2: Với useState và useEffect

```javascript
import { useState, useEffect } from "react";
import Pagination from "../common/Pagination";

const MyComponent = () => {
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  });

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = async () => {
    const response = await fetch(`/api/items?page=${currentPage}&limit=10`);
    const result = await response.json();

    setItems(result.data.items);
    setPagination(result.data.pagination);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}

      <Pagination pagination={pagination} onPageChange={handlePageChange} />
    </div>
  );
};
```

## Format dữ liệu API trả về

Backend API cần trả về dữ liệu theo format:

```javascript
{
  success: true,
  data: {
    items: [...],  // Mảng dữ liệu
    pagination: {
      currentPage: 1,
      totalPages: 10,
      totalItems: 95,
      itemsPerPage: 10
    }
  }
}
```

## Ví dụ với Service Layer

### ordersService.jsx

```javascript
const getAllOrder = async (params = {}) => {
  try {
    const res = await api.get("/api/orders/all", {
      params: {
        page: params.page || 1,
        limit: params.limit || 10,
        status: params.status !== "all" ? params.status : undefined,
        search: params.search || undefined,
      },
    });

    if (!res.data.success) {
      toast.error(res.data.message);
      return null;
    }

    // Trả về object chứa cả items và pagination
    return res.data.data;
  } catch (err) {
    toast.error("Failed to fetch orders: " + err.message);
    throw err;
  }
};
```

## Features

1. **Tự động ẩn khi chỉ có 1 trang** - Component tự động ẩn nếu `totalPages <= 1`
2. **Smart pagination** - Hiển thị tối đa 5 số trang cùng lúc
3. **Nút First/Last** - Nút nhảy đến trang đầu/cuối (« và »)
4. **Disable state** - Tự động disable nút Trước/Sau khi ở trang đầu/cuối
5. **Responsive** - Tương thích với mobile
6. **Accessibility** - Có title và states rõ ràng

## Styling

Component sử dụng Tailwind CSS. Bạn có thể tùy chỉnh colors và styles:

```javascript
// Màu chủ đạo: indigo
// Active page: bg-indigo-600
// Buttons: bg-indigo-500
// Disabled: bg-gray-200
```

## Browser Support

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
