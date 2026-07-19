FROM node:22-alpine
RUN npm install -g serve
COPY site /app
EXPOSE 3000
CMD ["serve", "-s", "/app", "-l", "3000"]
