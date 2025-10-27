import { consumeQueue } from "../config/rabbitmq.js";
import { sendWelcomeEmail } from "../services/mailer.js";
import Notification from "../models/notification.model.js";

export const startEventListeners = async () => {
  await consumeQueue("welcome_emails", async (data) => {
    const { userId, username, email } = data || {};
    const to = email || username; 
    if (!to) {
      console.warn("[Notification] Bỏ qua event vì thiếu địa chỉ email:", data);
      return;
    }

    try {
      const { subject, html } = await sendWelcomeEmail({ to, username });

      // Lưu lịch sử gửi email vào DB
      await Notification.create({
        userId,
        email: to,
        subject,
     
        status: "sent",
      });

      console.log(`📧 [Notification] Đã gửi email chào mừng tới '${to}' (userId=${userId}).`);
    } catch (err) {
      console.error("[Notification] Gửi email thất bại:", err?.message || err);
      try {
        await Notification.create({
          userId,
          email: to,
          subject: "Chào mừng đến với ToDoList App",
          content: `Send failed: ${err?.message || err}`,
          status: "failed",
        });
      } catch (persistErr) {
        console.error("[Notification] Lưu trạng thái thất bại:", persistErr?.message || persistErr);
      }
    }
  });

  console.log(" Notification event listener started for 'welcome_emails'");
};
