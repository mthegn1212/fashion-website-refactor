// services/order.service.js
import axios from "axios";
import Order from "../models/order.model.js";
import ApiError from "../utils/apiError.js";

const COMMERCE_SERVICE_URL = "http://fas_commerce_service:8002";
console.log(">>> COMMERCE_SERVICE_URL (process.env):", process.env.COMMERCE_SERVICE_URL);
const GATEWAY_URL = process.env.GATEWAY_URL || ""; // nếu dùng gateway, set trong env

class OrderService {
  async createOrder(orderData, user, authHeader) {
    const { orderItems, addressId, paymentMethod, shippingFee, tax, notes } =
      orderData;

    // Build headers only if authHeader truthy
    const serviceAuthHeaders = {};
    if (authHeader && authHeader.trim() !== "") {
      serviceAuthHeaders.Authorization = authHeader;
    }

    // Resolve userId whether user is string or object
    const userId = (typeof user === "string" || typeof user === "number")
      ? String(user)
      : (user?.id || user?._id || user?.userId);

    // --- DEBUG LOG
    console.log("[OrderService.createOrder] user:", user);
    console.log("[OrderService.createOrder] resolved userId:", userId);
    console.log("[OrderService.createOrder] addressId:", addressId);
    console.log("[OrderService.createOrder] using GATEWAY_URL:", GATEWAY_URL || "(none)");
    console.log("[OrderService.createOrder] forwarding Authorization header:", !!serviceAuthHeaders.Authorization);

    // 1. Lấy địa chỉ user từ Gateway (nếu có) hoặc trực tiếp từ user service endpoint
    let shippingAddressFromDb;
    try {
      const url = GATEWAY_URL
        ? `${GATEWAY_URL}/api/users/address/${userId}`
        : `${process.env.USER_SERVICE_URL || "http://fas_user_service:8000"}/api/users/address/${userId}`;

      console.log("[OrderService] GET", url);
      const addressResponse = await axios.get(url, { headers: serviceAuthHeaders });

      const allAddresses = addressResponse.data?.data ?? [];
      console.log("[OrderService] addresses count:", allAddresses.length);
      console.log("[OrderService] address ids:", allAddresses.map(a => String(a._id)));

      shippingAddressFromDb = allAddresses.find(
        (addr) => String(addr._id) === String(addressId)
      );

      if (!shippingAddressFromDb) {
        console.warn("[OrderService] address not found for given addressId. first sample:", allAddresses[0] ?? null);
        throw new Error("Address ID not found in user's address list.");
      }
    } catch (err) {
      console.error("Address fetch error via Gateway/UserService:", err.response?.data ?? err.message);
      throw new ApiError(404, "Shipping address not found or does not belong to user.");
    }

    // 2. Lấy thông tin variant từ Commerce service
    let subtotal = 0;
    let stockUpdates = [];

    const populatedOrderItems = await Promise.all(
      orderItems.map(async (item) => {
        let variant;
        try {
          const variantResponse = await axios.get(`${COMMERCE_SERVICE_URL}/api/variants/${item.variantId}`, { headers: serviceAuthHeaders });
          variant = variantResponse.data?.data ?? variantResponse.data;
        } catch (err) {
          console.error("[OrderService] fetch variant error:", err.response?.data ?? err.message);
          throw new ApiError(404, `Variant not found: ${item.variantId}`);
        }

        if (!variant) {
          throw new ApiError(404, `Variant not found: ${item.variantId}`);
        }

        if (variant.stock < item.quantity) {
          throw new ApiError(400, `Not enough stock for ${variant.displayName || variant.product?.name || "product"}`);
        }

        subtotal += variant.price * item.quantity;
        stockUpdates.push({ variantId: variant._id, quantity: -item.quantity });

        return {
          name: variant.product?.name || variant.displayName || "Product",
          quantity: item.quantity,
          price: variant.price,
          image: variant.images?.[0] || variant.product?.image || "",
          product: variant.product?._id ?? null,
          variant: variant._id,
        };
      })
    );

    // 3. Tạo order (map theo model address: label, detail, phone)
    const totalPrice = subtotal + (shippingFee || 0) + (tax || 0);

    const order = new Order({
      user: userId,
      orderItems: populatedOrderItems,
      shippingAddress: {
        fullName: user?.name || shippingAddressFromDb.label || "Khách hàng", // label dùng khi user không có name
        address: shippingAddressFromDb.detail || shippingAddressFromDb.address || "",
        city: shippingAddressFromDb.city || "Unknown",
        postalCode: shippingAddressFromDb.postalCode || "", // Address model không có postalCode -> fallback ""
        country: shippingAddressFromDb.country || "Vietnam",
        phone: shippingAddressFromDb.phone || "",
      },
      paymentMethod,
      subtotal,
      shippingFee,
      tax,
      totalPrice,
      notes,
    });

    const createdOrder = await order.save();

    // 4. Update stock (non-blocking)
    // before calling commerce bulk stock update
    try {
      // build safe payload: commerce thường mong quantity >= 1, and maybe an action field
      const safeUpdates = stockUpdates.map(u => {
        const q = Number(u.quantity ?? u.qty ?? 0);
        const absQty = Number.isNaN(q) ? 0 : Math.abs(q);

        return {
          variantId: String(u.variantId),
          quantity: absQty,
          // add action so commerce can decrement/increment deterministically
          action: q < 0 ? "decrement" : "increment",
        };
      });

      console.log("[OrderService] bulk stock updates prepared (safe):", safeUpdates);

      // validate items
      const invalid = safeUpdates.find(it => !it.variantId || it.quantity <= 0);
      if (invalid) {
        console.error("[OrderService] Invalid stock update item detected:", invalid);
        throw new Error("Invalid stock update payload (missing variantId or quantity).");
      }

      // Try preferred contract: { updates: [ { variantId, quantity, action } ] }
      const patchUrl = `${COMMERCE_SERVICE_URL}/api/variants/bulk/stock`;
      console.log("[OrderService] PATCH (attempt 1) ->", patchUrl, "body:", { updates: safeUpdates });

      let patchRes;
      try {
        patchRes = await axios.patch(patchUrl, { updates: safeUpdates }, { headers: serviceAuthHeaders });
        console.log("[OrderService] stock update success (attempt 1):", patchRes.status, patchRes.data);
      } catch (err1) {
        console.warn("[OrderService] attempt 1 failed, will try alternate payload. err:", err1.response?.data ?? err1.message);

        // Alternate payload: maybe commerce expects quantity positive but no action, or expects 'qty' key
        const altUpdates1 = safeUpdates.map(it => ({ variantId: it.variantId, quantity: it.quantity }));
        console.log("[OrderService] PATCH (attempt 2) ->", patchUrl, "body:", { updates: altUpdates1 });

        try {
          patchRes = await axios.patch(patchUrl, { updates: altUpdates1 }, { headers: serviceAuthHeaders });
          console.log("[OrderService] stock update success (attempt 2):", patchRes.status, patchRes.data);
        } catch (err2) {
          console.warn("[OrderService] attempt 2 failed, trying qty alias. err:", err2.response?.data ?? err2.message);

          // Another alternate: some APIs expect { variantId, qty }
          const altUpdates2 = safeUpdates.map(it => ({ variantId: it.variantId, qty: it.quantity }));
          console.log("[OrderService] PATCH (attempt 3) ->", patchUrl, "body:", { updates: altUpdates2 });

          try {
            patchRes = await axios.patch(patchUrl, { updates: altUpdates2 }, { headers: serviceAuthHeaders });
            console.log("[OrderService] stock update success (attempt 3):", patchRes.status, patchRes.data);
          } catch (err3) {
            // all attempts failed -> log full response and continue (or handle compensating action)
            console.error("[OrderService] All stock update attempts failed. last error:", err3.response?.status, err3.response?.data ?? err3.message);
            // optional: set order.status = 'stock_failed' or enqueue retry job
          }
        }
      }
    } catch (err) {
      console.error("[OrderService] Failed to prepare/send stock update:", err.message ?? err);
      // decide: either throw to let client know (rollback order), or just log & continue.
      // Currently we log and continue (as before), but better to mark order for manual review.
    }

    return createdOrder;
  }

  async getOrdersByUserId(userId) {
    return Order.find({ user: userId }).sort({ createdAt: -1 });
  }

  async getOrderDetails(orderId, user) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new ApiError(404, "Order not found");
    }

    const resolvedUserId = (typeof user === "string" || typeof user === "number") ? String(user) : (user?.id || user?._id || user?.userId);

    if (String(order.user) !== String(resolvedUserId) && (user?.role !== "admin")) {
      throw new ApiError(403, "Not authorized to view this order.");
    }

    return order;
  }
}

export default new OrderService();