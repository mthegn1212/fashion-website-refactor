require('dotenv').config(); // Load environment variables from .env file
const app = require('./app');

const PORT = process.env.PORT || 8002;

app.listen(PORT, () => {
    console.log(`Order service is running on port ${PORT}`);
});