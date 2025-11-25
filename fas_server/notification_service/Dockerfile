FROM node:20-slim

WORKDIR /app

# Copy package files
COPY package*.json ./

RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 5005

# Start the application
CMD ["nodemon", "src/server.js"]
