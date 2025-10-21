FROM node:18-alpine
RUN apk add --no-cache curl

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8003
CMD ["npm", "run", "start"]