FROM nginx:1.27-alpine

# Copy custom nginx config listening on Cloud Run's PORT (8080)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static microsite assets & generated imagery
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/
COPY images/ /usr/share/nginx/html/images/
COPY src/ /usr/share/nginx/html/src/

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
