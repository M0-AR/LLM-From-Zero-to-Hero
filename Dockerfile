FROM nginx:1.29-alpine

LABEL org.opencontainers.image.title="LLM From Zero to Hero"
LABEL org.opencontainers.image.description="Static showcase and ten live browser labs for the LLM From Zero to Hero curriculum"
LABEL org.opencontainers.image.source="https://github.com/M0-AR/LLM-From-Zero-to-Hero"
LABEL org.opencontainers.image.licenses="MIT"

COPY preview.html index.html .nojekyll /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY demo /usr/share/nginx/html/demo

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
