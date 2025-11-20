FROM node:22-alpine

WORKDIR /app
COPY package.json .
RUN npm install --legacy-peer-deps
COPY . .

EXPOSE 3000
EXPOSE 6006

RUN rm -r ./.next || true
RUN npm run build
