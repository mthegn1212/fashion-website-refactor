import { consumeEvents } from "../config/rabbitmq.js";
import notificationService from "../services/notification.service.js";

export const startEventListeners = async () => {
  // CHỈ listen event order_created từ Order Service
  await consumeEvents("notification_queue", async (data) => {
    const { eventType } = data;

    try {
      switch (eventType) {
        case "order_created":
          await handleOrderCreated(data);
          break;
        default:
          console.log(`Unknown event type: ${eventType}`);
      }
    } catch (error) {
      console.error(`Error handling event ${eventType}:`, error);
    }
  });

  console.log("✅ Notification event listeners started (Order Confirmation only)");
};

const handleOrderCreated = async (data) => {
  const { order, user } = data;
  await notificationService.sendOrderConfirmation(order, user);
  console.log(`✅ Order confirmation sent for order ${order._id}`);
};