docker build -f dev.Dockerfile -t blog-dev .
docker run --rm -p 8080:8080 -v "$(pwd)":/app/ -v /app/node_modules blog-dev
