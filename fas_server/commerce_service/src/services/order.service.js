import Order from "../models/order.model.js";
import ApiError from "../utils/ApiError.js";
class OrderService {
  async createOrder(orderData, userId) {
    try {
      // Validate items array
      if (!orderData.items || orderData.items.length === 0) {
        throw new ApiError(400, "Order must have at least one item");
      }
      const order = new Order({
        ...orderData,
        userId: userId || null,
      });

      const createdOrder = await order.save();
      return createdOrder;
    } catch (err) {
      throw err;
    }
  }

  async getOrdersByUserId(userId) {
    return Order.find({ userId: userId }).sort({ createdAt: -1 }).lean();
  }

  async getAllOrders(filters = {}) {
    const { page = 1, limit = 20, status } = filters;

    const query = {};

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Order.countDocuments(query),
    ]);

    return {
      orders,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getOrderDetails(orderId, user) {
    const order = await Order.findById(orderId).lean();
    if (!order) {
      throw new ApiError(404, "Order not found");
    }

    const resolvedUserId =
      typeof user === "string" || typeof user === "number"
        ? String(user)
        : user?.id || user?._id || user?.userId;

    if (
      order.userId &&
      String(order.userId) !== String(resolvedUserId) &&
      user?.role !== "admin"
    ) {
      throw new ApiError(403, "Not authorized to view this order.");
    }

    return order;
  }

  async updateOrderStatus(orderId, status) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new ApiError(404, "Order not found");
    }

    const validStatuses = [
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      throw new ApiError(400, "Invalid status");
    }

    order.status = status;
    await order.save();

    return order;
  }

  /**
   * Claim guest orders by email when user logs in
   * Updates userId for all orders with matching email where userId is null
   */
  async claimGuestOrdersByEmail(email, userId) {
    try {
      // Find all guest orders with matching email
      const result = await Order.updateMany(
        {
          email: email,
          userId: null,
        },
        {
          $set: { userId: userId },
        }
      );

      return {
        success: true,
        claimedOrders: result.modifiedCount,
        message: `Successfully claimed ${result.modifiedCount} guest order(s)`,
      };
    } catch (err) {
      throw new ApiError(500, "Failed to claim guest orders: " + err.message);
    }
  }

  async getOrdersByEmail(email, userId = null) {
    try {
      const query = { email: email };

      // If userId provided, include orders with this userId OR matching email
      if (userId) {
        query.$or = [{ userId: userId }, { email: email, userId: null }];
        delete query.email;
      }

      const orders = await Order.find(query).sort({ createdAt: -1 }).lean();

      return orders;
    } catch (err) {
      throw new ApiError(500, "Failed to fetch orders: " + err.message);
    }
  }
}

export default new OrderService();
