export const generateOrderOTPEmail = (userName, otp, orderTotal) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order OTP Verification</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px 40px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600;">Fashion Store</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 24px;">Hi ${userName},</h2>
              <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                Thank you for your order! To confirm your purchase of <strong>$${orderTotal}</strong>, please use the verification code below:
              </p>
              
              <!-- OTP Box -->
              <table role="presentation" style="width: 100%; margin: 30px 0;">
                <tr>
                  <td align="center">
                    <div style="background-color: #f8f9fa; border: 2px dashed #667eea; border-radius: 8px; padding: 20px; display: inline-block;">
                      <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Your OTP Code</p>
                      <p style="margin: 0; color: #667eea; font-size: 36px; font-weight: bold; letter-spacing: 8px; font-family: 'Courier New', monospace;">${otp}</p>
                    </div>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 20px 0; color: #666666; font-size: 14px; line-height: 1.6;">
                <strong>⏰ This code will expire in 5 minutes.</strong>
              </p>
              
              <p style="margin: 20px 0 0 0; color: #666666; font-size: 14px; line-height: 1.6;">
                If you didn't make this purchase, please contact our support team immediately.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; color: #999999; font-size: 12px;">
                © 2025 Fashion Store. All rights reserved.
              </p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">
                This is an automated email. Please do not reply.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

export const generateForgotPasswordOTPEmail = (userName, otp) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset OTP</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px 40px; text-align: center; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600;">🔐 Password Reset</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 24px;">Hi ${userName},</h2>
              <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                We received a request to reset your password. Use the verification code below to proceed:
              </p>
              
              <!-- OTP Box -->
              <table role="presentation" style="width: 100%; margin: 30px 0;">
                <tr>
                  <td align="center">
                    <div style="background-color: #fff5f5; border: 2px dashed #f5576c; border-radius: 8px; padding: 20px; display: inline-block;">
                      <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Verification Code</p>
                      <p style="margin: 0; color: #f5576c; font-size: 36px; font-weight: bold; letter-spacing: 8px; font-family: 'Courier New', monospace;">${otp}</p>
                    </div>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 20px 0; color: #666666; font-size: 14px; line-height: 1.6;">
                <strong>⏰ This code will expire in 10 minutes.</strong>
              </p>
              
              <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px;">
                <p style="margin: 0; color: #856404; font-size: 14px; line-height: 1.6;">
                  ⚠️ <strong>Security Notice:</strong> If you didn't request a password reset, please ignore this email and your password will remain unchanged.
                </p>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; color: #999999; font-size: 12px;">
                © 2025 Fashion Store. All rights reserved.
              </p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">
                This is an automated email. Please do not reply.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

export const generateOrderConfirmationEmail = (order, user) => {
  const itemsHtml = order.orderItems
    .map(
      (item) => `
    <tr>
      <td style="padding: 15px; border-bottom: 1px solid #e0e0e0;">
        <div style="display: flex; align-items: center;">
          ${
            item.image
              ? `<img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px; margin-right: 15px;">`
              : ""
          }
          <div>
            <p style="margin: 0; color: #333333; font-size: 14px; font-weight: 600;">${
              item.name
            }</p>
            <p style="margin: 5px 0 0 0; color: #666666; font-size: 13px;">Quantity: ${
              item.quantity
            }</p>
          </div>
        </div>
      </td>
      <td style="padding: 15px; border-bottom: 1px solid #e0e0e0; text-align: right; color: #333333; font-size: 14px; font-weight: 600;">
        $${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>
  `
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px 40px; text-align: center; background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0 0 10px 0; color: #ffffff; font-size: 28px; font-weight: 600;">✅ Order Confirmed!</h1>
              <p style="margin: 0; color: #ffffff; font-size: 16px;">Order #${order._id}</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 10px 0; color: #333333; font-size: 24px;">Hi ${user.name},</h2>
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                Thank you for your order! We're preparing your items for shipment.
              </p>
              
              <!-- Order Items -->
              <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #43e97b; padding-bottom: 10px;">
                Order Details
              </h3>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                ${itemsHtml}
              </table>
              
              <!-- Order Summary -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                  <td style="padding: 8px 0; color: #666666; font-size: 14px;">Subtotal:</td>
                  <td style="padding: 8px 0; text-align: right; color: #333333; font-size: 14px;">$${order.subtotal.toFixed(
                    2
                  )}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666666; font-size: 14px;">Shipping Fee:</td>
                  <td style="padding: 8px 0; text-align: right; color: #333333; font-size: 14px;">$${order.shippingFee.toFixed(
                    2
                  )}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666666; font-size: 14px;">Tax:</td>
                  <td style="padding: 8px 0; text-align: right; color: #333333; font-size: 14px;">$${order.tax.toFixed(
                    2
                  )}</td>
                </tr>
                <tr style="border-top: 2px solid #43e97b;">
                  <td style="padding: 15px 0 0 0; color: #333333; font-size: 18px; font-weight: bold;">Total:</td>
                  <td style="padding: 15px 0 0 0; text-align: right; color: #43e97b; font-size: 20px; font-weight: bold;">$${order.totalPrice.toFixed(
                    2
                  )}</td>
                </tr>
              </table>
              
              <!-- Shipping Address -->
              <h3 style="margin: 30px 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #43e97b; padding-bottom: 10px;">
                Shipping Address
              </h3>
              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 0 0 5px 0; color: #333333; font-size: 14px; font-weight: 600;">${
                  order.shippingAddress.fullName
                }</p>
                <p style="margin: 5px 0; color: #666666; font-size: 14px;">${
                  order.shippingAddress.address
                }</p>
                <p style="margin: 5px 0; color: #666666; font-size: 14px;">${
                  order.shippingAddress.city
                }, ${order.shippingAddress.country}</p>
                <p style="margin: 5px 0 0 0; color: #666666; font-size: 14px;">📞 ${
                  order.shippingAddress.phone
                }</p>
              </div>
              
              <!-- Payment Info -->
              <div style="background-color: #e8f5e9; border-left: 4px solid #43e97b; padding: 15px; margin: 20px 0; border-radius: 4px;">
                <p style="margin: 0; color: #2e7d32; font-size: 14px;">
                  💳 <strong>Payment Method:</strong> ${order.paymentMethod}
                </p>
                <p style="margin: 10px 0 0 0; color: #2e7d32; font-size: 14px;">
                  ${
                    order.isPaid
                      ? `✅ <strong>Paid</strong> on ${new Date(
                          order.paidAt
                        ).toLocaleDateString()}`
                      : "⏳ <strong>Payment Pending</strong>"
                  }
                </p>
              </div>
              
              <p style="margin: 30px 0 0 0; color: #666666; font-size: 14px; line-height: 1.6;">
                We'll send you a shipping confirmation email with tracking information as soon as your order ships.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; color: #999999; font-size: 12px;">
                © 2025 Fashion Store. All rights reserved.
              </p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">
                Questions? Contact us at support@fashionstore.com
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};