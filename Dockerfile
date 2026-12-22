# Serve the prebuilt static site with unprivileged nginx (port 8080).
# CI copies in build/ from the verify job, so the image ships exactly the files that were tested.
# Locally: npm run build && docker build .
# Pinned by digest (the tag is only a label for humans): the same bytes every build, and Dependabot's
# docker entry proposes the next digest as a pull request. docs/adr/0002-pin-the-base-image-by-digest.md
FROM nginxinc/nginx-unprivileged:1.29-alpine@sha256:0c79d56aee561a1d81c63f00eee5fb5fe29279560cdc55e91425133104c7fbe6
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY build /srv/www
EXPOSE 8080
