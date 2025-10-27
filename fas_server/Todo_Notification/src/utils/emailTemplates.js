
export function buildWelcomeEmail(username = "bạn") {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chào mừng</title>
  <style>
    body { margin:0; padding:0; font-family: Arial, Helvetica, sans-serif; background:#f6f8fa; }
    .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06);} 
    .header { background:#0ea5e9; color:#fff; padding:16px 24px; font-size:18px; font-weight:700; }
    .content { padding: 24px; color:#111827; line-height:1.6; }
    .footer { padding: 16px 24px; font-size:12px; color:#6b7280; }
    .btn { display:inline-block; background:#0ea5e9; color:#fff !important; padding:10px 14px; border-radius:6px; text-decoration:none; }
  </style>
  </head>
  <body>
    <div class="container">
      <div class="header">ToDoList App</div>
      <div class="content">
        <h2>Xin chào ${username} 👋</h2>
        <p>Cảm ơn bạn đã đăng ký tài khoản tại <b>ToDoList App</b>.</p>
        <p>Chúc bạn quản lý công việc thật hiệu quả và vui vẻ mỗi ngày!</p>
        <p style="margin-top:20px;">
          <a class="btn" href="#" target="_blank">Mở ứng dụng</a>
        </p>
      </div>
      <div class="footer">Đây là email tự động, vui lòng không trả lời.</div>
    </div>
  </body>
</html>`;
}