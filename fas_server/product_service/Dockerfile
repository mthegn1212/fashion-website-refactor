FROM node:18-alpine
RUN apk add --no-cache curl

WORKDIR /app

COPY package*.json ./
RUN npm install
RUN npm install -g nodemon 
COPY . .

EXPOSE 8002
CMD ["npm", "run", "start"]