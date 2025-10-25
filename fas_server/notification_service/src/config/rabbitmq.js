import amqp from "amqplib";

let connection = null;
let channel = null;

export const connectRabbitMQ = async () => {
  try {
    connection = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
    channel = await connection.createChannel();
    
    // Tạo exchange và queue cho notifications
    await channel.assertExchange("order_events", "topic", { durable: true });
    await channel.assertQueue("notification_queue", { durable: true });
    
    // Bind queue với routing keys
    await channel.bindQueue("notification_queue", "order_events", "order.created"); // đổi nè
    await channel.bindQueue("notification_queue", "order_events", "order.completed"); // đổi nè
    await channel.bindQueue("notification_queue", "order_events", "order.cancelled"); // đổi nè
    
    console.log("✅ RabbitMQ Connected");
    return channel;
  } catch (error) {
    console.error("❌ RabbitMQ Connection Error:", error);
    throw error;
  }
};

export const getChannel = () => {
  if (!channel) {
    throw new Error("RabbitMQ channel not initialized");
  }
  return channel;
};

export const publishEvent = async (exchange, routingKey, data) => {
  try {
    const ch = getChannel();
    ch.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(data)),
      { persistent: true }
    );
    console.log(`📤 Event published: ${routingKey}`, data);
  } catch (error) {
    console.error("❌ Publish event error:", error);
    throw error;
  }
};

export const consumeEvents = async (queue, callback) => {
  try {
    const ch = getChannel();
    
    await ch.consume(queue, async (msg) => {
      if (msg !== null) {
        const data = JSON.parse(msg.content.toString());
        console.log(`📥 Event received from ${queue}:`, data);
        
        try {
          await callback(data);
          ch.ack(msg); // Acknowledge message
        } catch (error) {
          console.error("Error processing message:", error);
          ch.nack(msg, false, true); // Requeue if failed
        }
      }
    });
    
    console.log(`👂 Listening on queue: ${queue}`);
  } catch (error) {
    console.error("❌ Consume events error:", error);
    throw error;
  }
};