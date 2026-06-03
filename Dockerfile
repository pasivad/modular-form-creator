FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY .npmrc ./
RUN npm install

COPY tsconfig*.json ./
COPY vite.config.ts ./
COPY eslint.config.js ./
COPY index.html ./
COPY .prettierrc ./
COPY public ./public
COPY src ./src

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
