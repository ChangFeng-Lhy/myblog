# 1. 进入项目目录
cd e:\code\web\myblog

# 2. 构建 Docker 镜像
docker build -t myblog:latest .

# 3. 运行容器
docker run -d -p 3398:80 --name myblog-app myblog:latest

# 4. 查看容器状态
docker ps

# 5. 查看日志
docker logs -f myblog-app

# 6. 停止容器
docker stop myblog-app

# 7. 删除容器
docker rm myblog-app

# 8. 删除镜像
docker rmi myblog:latest


防火墙
sudo ufw allow 3398/tcp