# 使用 Node.js 官方镜像作为构建环境
FROM node:20-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 yarn.lock
COPY package*.json ./
COPY yarn.lock* ./

# 安装依赖
RUN yarn install --frozen-lockfile || yarn install

# 复制项目源代码
COPY . .

# 构建生产版本
RUN yarn build

# 使用 Nginx 作为生产服务器
FROM nginx:alpine AS production

# 从构建阶段复制构建产物到 Nginx 容器
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制自定义的 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露 80 端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
