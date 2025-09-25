import app from "./app.js";
import mongoose from "./config/db.js";

const PORT = process.env.PORT || 8002;

async function startServer() {
    try {
        await mongoose();
        console.log("✅ Database connected");
        app.listen(PORT, () => {
            console.log(`🚀 Product service running on port ${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error);
    }
}

startServer();