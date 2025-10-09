// import app from "./app.js";
// import connectDB from "./config/db.js";

// const PORT = process.env.PORT || 8002;

// async function startServer() {
//   try {
//     await connectDB();
//     console.log(" Database connected");
//     app.listen(PORT, () => {
//       console.log(` Product service running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error(" Failed to start server:", error);
//   }
// }

// startServer();

// server.js (file chính để start server)
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 8002;

async function startServer() {
  try {
    console.log('=== STARTING COMMERCE SERVICE ===');
    console.log('Connecting to MongoDB...');
    
    await connectDB();
    console.log("✓ Database connected");
    
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`✓ Product service running on port ${PORT}`);
      console.log(`✓ Health check: http://localhost:${PORT}/`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
    });

    // Handle server errors
    server.on('error', (error) => {
      console.error('✗ Server error:', error);
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use`);
      }
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down gracefully');
      server.close(() => {
        console.log('Process terminated');
      });
    });

  } catch (error) {
    console.error("✗ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();