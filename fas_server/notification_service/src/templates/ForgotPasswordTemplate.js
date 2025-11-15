export const generateForgotPasswordEmail = ({ userName, otpCode }) => {
  return `
  <div style="font-family: Arial, sans-serif; background-color: #f5f7fa; padding: 20px;">
    <table width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
      <tr>
        <td style="background-color: #4CAF50; color: #fff; text-align: center; padding: 20px 0;">
          <h2 style="margin: 0;">ĐẶT LẠI MẬT KHẨU</h2>
        </td>
      </tr>
      <tr>
        <td style="padding: 30px;">
          <p>Xin chào <strong>${userName}</strong>,</p>
          <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn tại <strong>Plantdoctor Shop</strong>.</p>
          <p>Vui lòng sử dụng mã OTP bên dưới để xác thực yêu cầu này:</p>

          <div style="text-align: center; margin: 24px 0;">
            <span style="
              display: inline-block;
              font-size: 30px;
              font-weight: bold;
              letter-spacing: 8px;
              background-color: #f0f0f0;
              color: #4CAF50;
              padding: 14px 24px;
              border-radius: 8px;
            ">
              ${otpCode}
            </span>
          </div>

          <p style="font-size: 15px;">
            Mã OTP này sẽ hết hạn sau <strong>5 phút</strong>.  
            Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.
          </p>

          <p style="margin-top: 24px;">
            Trân trọng,<br />
            <strong>Đội ngũ plantdoctor Shop</strong><br />
            📞 Hotline: 0988 123 456<br />
            🌐 <a href="https://greenfarm.vn" target="_blank">https://devlord.vn</a>
          </p>
        </td>
      </tr>
      <tr>
        <td style="background-color: #f0f0f0; text-align: center; color: #777; font-size: 13px; padding: 12px;">
          © 2025 GreenFarm Shop. Mọi quyền được bảo lưu.
        </td>
      </tr>
    </table>
  </div>
  `;
};
