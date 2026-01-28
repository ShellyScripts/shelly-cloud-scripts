# FROM pandoc/extra:latest AS builder

# WORKDIR /app

# COPY . .

# RUN pandoc documentation.md  -o index.html  --template=/app/api-template.html  --toc  --standalone


# FROM httpd:2.4

# COPY --from=builder /app/index.html /usr/local/apache2/htdocs/index.html
# COPY --from=builder /app/Images /usr/local/apache2/htdocs/Images
# COPY --from=builder /app/assets /usr/local/apache2/htdocs/assets

# EXPOSE 80

FROM pandoc/extra:latest AS builder

WORKDIR /app
COPY . .

RUN pandoc documentation.md -t chunkedhtml -o site \
    --template=/app/api-multi-template.html \
    --toc --toc-depth=3 \
    --split-level=1 \
    --chunk-template="%i.html"

RUN python3 - <<'PY'
import pathlib, re

site = pathlib.Path("/app/site")
intro = site / "introduction.html"
index = site / "index.html"

if index.exists():
    index.unlink()

if intro.exists():
    intro.rename(index)
else:
    raise SystemExit("ERROR: introduction.html not found in /app/site. Can't create index.html")

pattern = re.compile(r'(?<![\w/-])introduction\.html\b', re.IGNORECASE)

for p in site.rglob("*.html"):
    txt = p.read_text(encoding="utf-8", errors="ignore")
    new = pattern.sub("index.html", txt)
    if new != txt:
        p.write_text(new, encoding="utf-8")
PY

FROM httpd:2.4

COPY --from=builder /app/site/ /usr/local/apache2/htdocs/

COPY --from=builder /app/Images /usr/local/apache2/htdocs/Images
COPY --from=builder /app/assets /usr/local/apache2/htdocs/assets
COPY --from=builder /app/logo.png /usr/local/apache2/htdocs/logo.png

RUN sed -i 's/^#LoadModule rewrite_module/LoadModule rewrite_module/' /usr/local/apache2/conf/httpd.conf \
 && printf "\nInclude conf/extra/docs-rewrite.conf\n" >> /usr/local/apache2/conf/httpd.conf

COPY docs-rewrite.conf /usr/local/apache2/conf/extra/docs-rewrite.conf

EXPOSE 80
