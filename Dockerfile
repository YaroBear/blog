FROM node:lts-alpine AS assets
WORKDIR /app
COPY package*.json ./
RUN npm i
COPY . .
RUN npx @11ty/eleventy

FROM nginx:alpine
COPY --from=assets /app/_site /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
