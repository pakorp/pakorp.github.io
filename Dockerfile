# Serve the prebuilt static site with unprivileged nginx (port 8080).
# CI copies in build/ from the verify job, so the image ships exactly the files that were tested.
# Locally: npm run build && docker build .
# Pinned by digest (the tag is only a label for humans): the same bytes every build, and Dependabot's
# docker entry proposes the next digest as a pull request. docs/adr/0002-pin-the-base-image-by-digest.md
FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY build /srv/www
EXPOSE 8080
