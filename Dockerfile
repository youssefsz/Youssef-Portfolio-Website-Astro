FROM node:22-alpine AS builder

WORKDIR /app

RUN npm install --global pnpm@12.3.4

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM nginx:alpine AS handoff
COPY --from=builder /app/dist/preview-handoff/ /usr/share/nginx/html/
COPY --from=builder /app/dist/_astro/ /usr/share/nginx/html/_astro/
COPY --from=builder /app/dist/favicons/favicon.ico /usr/share/nginx/html/favicon.ico
COPY nginx.handoff.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
