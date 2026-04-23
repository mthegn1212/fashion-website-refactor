import { subscribeEvent } from "../config/rabbitmq.js";
import notificationService from "../services/notification.service.js";

export const startEventListeners = async () => {
  console.log("Starting RabbitMQ Event Listeners for Notification...");

  await subscribeEvent(
    "order.events",
    "order.created",
    "notification_order_created_queue",
    async (payload) => {
      console.log(`[Event] Bắt được sự kiện tạo đơn hàng: ${payload._id}`);
      
      try {
        const orderData = {
          email: payload.email,
          customerName: payload.shippingAddress?.fullName || "Khách hàng",
          orderCode: payload._id,
          orderItems: payload.items,
          totalAmount: payload.totalAmount
        };

        await notificationService.sendOrderOTP(orderData);
        console.log(`[Background Job] Đã gửi mail OTP cho đơn hàng: ${payload._id}`);
      } catch (error) {
        console.error("Lỗi khi gửi mail từ Background Job:", error.message);
        throw error;
      }
    }
  );

  await subscribeEvent(
    "order.events",
    "order.updated",
    "notification_order_updated_queue",
    async (payload) => {
      console.log(`[Event] Đơn hàng ${payload.orderId} vừa chuyển trạng thái thành: ${payload.status}`);
    }
  );
};