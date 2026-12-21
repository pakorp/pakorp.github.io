# Serve the prebuilt static site with unprivileged nginx (port 8080).
# CI copies in build/ from the verify job, so the image ships exactly the files that were tested.
# Locally: npm run build && docker build .
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY build /srv/www
EXPOSE 8080
