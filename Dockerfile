FROM pandoc/extra:latest AS builder

WORKDIR /app

COPY . .

RUN pandoc documentation.md  -o index.html  --template=/app/api-template.html  --toc  --standalone


FROM httpd:2.4

COPY --from=builder /app/index.html /usr/local/apache2/htdocs/index.html
COPY --from=builder /app/Images /usr/local/apache2/htdocs/images
COPY --from=builder /app/assets /usr/local/apache2/htdocs/assets

EXPOSE 80
