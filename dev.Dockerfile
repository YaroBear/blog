FROM node:lts-alpine
WORKDIR /app
COPY package*.json ./
# RUN npm ci
RUN npm install
# COPY . .
# RUN npm run copy

EXPOSE 8080

CMD ["npx","@11ty/eleventy", "--serve"]