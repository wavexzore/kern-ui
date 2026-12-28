#!/usr/bin/env bash
set -euo pipefail

# Kern UI Docker 一键部署 / 升级脚本
# 用法：./scripts/docker-deploy.sh [deploy|upgrade|rollback|status|logs|down]
# 常用环境变量：
#   HOST_PORT=8080        宿主机端口
#   CONTAINER_NAME=kern-ui
#   IMAGE_REPO=kern-ui
#   IMAGE_TAG=            自定义镜像标签（默认 <时间>-<git short sha>）
#   HEALTH_TIMEOUT=60     健康检查等待秒数
#   DOCKER_BUILD_FLAGS=   追加给 docker build 的参数，如 "--pull"

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

ACTION="${1:-deploy}"
CONTAINER_NAME="${CONTAINER_NAME:-kern-ui}"
IMAGE_REPO="${IMAGE_REPO:-kern-ui}"
HOST_PORT="${HOST_PORT:-8080}"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT:-60}"

log() { printf '[kern-ui] %s\n' "$*"; }
die() { printf '[kern-ui] 错误: %s\n' "$*" >&2; exit 1; }

usage() {
  cat <<'EOF'
Kern UI Docker 一键部署 / 升级

用法:
  ./scripts/docker-deploy.sh [deploy|upgrade|rollback|status|logs|down]

命令:
  deploy    构建镜像并启动容器（默认；已存在容器时自动走 upgrade）
  upgrade   构建新版本并切换容器，失败自动回滚到上一版本
  rollback  回滚到最近一次成功升级前的镜像（:previous）
  status    查看容器状态
  logs      跟踪容器日志
  down      停止并删除容器（保留镜像）

环境变量:
  HOST_PORT=8080          宿主机端口（默认 8080）
  CONTAINER_NAME=kern-ui  容器名
  IMAGE_REPO=kern-ui      镜像名
  IMAGE_TAG=              镜像标签（默认 <时间>-<git short sha>）
  HEALTH_TIMEOUT=60       健康检查等待秒数
  DOCKER_BUILD_FLAGS=     追加 docker build 参数（如 --pull）

示例:
  ./scripts/docker-deploy.sh deploy
  HOST_PORT=80 ./scripts/docker-deploy.sh deploy
  ./scripts/docker-deploy.sh upgrade
  ./scripts/docker-deploy.sh rollback
EOF
}

require_docker() {
  command -v docker >/dev/null 2>&1 || die "未找到 docker，请先安装 Docker"
  docker info >/dev/null 2>&1 || die "Docker daemon 未运行，请先启动 Docker"
}

container_exists() {
  local name="${1:-$CONTAINER_NAME}"
  docker ps -a --format '{{.Names}}' | grep -Fxq "$name"
}

container_running() {
  local name="${1:-$CONTAINER_NAME}"
  [ "$(docker inspect -f '{{.State.Running}}' "$name" 2>/dev/null || echo false)" = "true" ]
}

container_image_id() {
  local name="${1:-$CONTAINER_NAME}"
  docker inspect -f '{{.Image}}' "$name" 2>/dev/null || true
}

container_port() {
  local name="${1:-$CONTAINER_NAME}"
  docker inspect -f '{{with .HostConfig.PortBindings}}{{with index . "80/tcp"}}{{with index . 0}}{{.HostPort}}{{end}}{{end}}{{end}}' "$name" 2>/dev/null || true
}

validate_port() {
  if ! [[ "$HOST_PORT" =~ ^[0-9]+$ ]] || [ "$HOST_PORT" -lt 1 ] || [ "$HOST_PORT" -gt 65535 ]; then
    die "无效端口 HOST_PORT=$HOST_PORT"
  fi
}

default_tag() {
  local ts sha
  ts="$(date +%Y%m%d%H%M%S)"
  if command -v git >/dev/null 2>&1 && git -C "$ROOT_DIR" rev-parse --short HEAD >/dev/null 2>&1; then
    sha="$(git -C "$ROOT_DIR" rev-parse --short HEAD)"
  else
    sha="nogit"
  fi
  printf '%s-%s' "$ts" "$sha"
}

IMAGE_TAG="${IMAGE_TAG:-$(default_tag)}"

build_image() {
  log "构建镜像 ${IMAGE_REPO}:${IMAGE_TAG}"
  # shellcheck disable=SC2086
  docker build ${DOCKER_BUILD_FLAGS:-} -f "$ROOT_DIR/Dockerfile" -t "${IMAGE_REPO}:${IMAGE_TAG}" "$ROOT_DIR"
}

run_container() {
  local image="$1"
  docker run -d \
    --name "$CONTAINER_NAME" \
    --restart unless-stopped \
    -p "${HOST_PORT}:80" \
    "$image" >/dev/null
}

remove_container() {
  docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
}

wait_healthy() {
  local name="${1:-$CONTAINER_NAME}" elapsed=0 state health
  while [ "$elapsed" -lt "$HEALTH_TIMEOUT" ]; do
    if ! container_exists "$name"; then
      return 1
    fi
    state="$(docker inspect -f '{{.State.Status}}' "$name" 2>/dev/null || echo missing)"
    case "$state" in
      running) ;;
      exited|dead|missing) return 1 ;;
      *)
        sleep 1
        elapsed=$((elapsed + 1))
        continue
        ;;
    esac
    health="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{end}}' "$name" 2>/dev/null || true)"
    if [ -z "$health" ] || [ "$health" = "healthy" ]; then
      return 0
    fi
    if [ "$health" = "unhealthy" ]; then
      return 1
    fi
    sleep 1
    elapsed=$((elapsed + 1))
  done
  return 1
}

print_failure_logs() {
  log "容器健康检查失败，最近日志："
  docker logs --tail 80 "$CONTAINER_NAME" 2>&1 || true
}

tag_latest() {
  docker tag "${IMAGE_REPO}:${IMAGE_TAG}" "${IMAGE_REPO}:latest"
}

deploy() {
  require_docker
  validate_port
  if container_exists; then
    log "检测到已存在容器 ${CONTAINER_NAME}，转交升级流程"
    upgrade
    return
  fi
  build_image
  log "启动容器 ${CONTAINER_NAME}（端口 ${HOST_PORT} -> 80）"
  if ! run_container "${IMAGE_REPO}:${IMAGE_TAG}"; then
    remove_container
    die "容器启动失败"
  fi
  if ! wait_healthy "$CONTAINER_NAME"; then
    print_failure_logs
    remove_container
    die "部署失败：容器未通过健康检查"
  fi
  tag_latest
  log "部署完成：${IMAGE_REPO}:${IMAGE_TAG}"
  log "访问地址：http://localhost:${HOST_PORT}"
}

upgrade() {
  require_docker
  if ! container_exists; then
    log "未发现已部署容器 ${CONTAINER_NAME}，执行首次部署"
    deploy
    return
  fi

  local old_port old_image
  old_port="$(container_port "$CONTAINER_NAME" || true)"
  if [ -n "$old_port" ]; then
    HOST_PORT="$old_port"
  fi
  validate_port

  old_image="$(container_image_id "$CONTAINER_NAME")"
  [ -n "$old_image" ] || die "无法读取旧容器镜像信息"

  build_image

  docker tag "$old_image" "${IMAGE_REPO}:previous"
  log "旧镜像已保存为 ${IMAGE_REPO}:previous"

  log "停止并移除旧容器 ${CONTAINER_NAME}"
  docker stop -t 10 "$CONTAINER_NAME" >/dev/null 2>&1 || true
  remove_container

  if ! run_container "${IMAGE_REPO}:${IMAGE_TAG}" || ! wait_healthy "$CONTAINER_NAME"; then
    print_failure_logs
    remove_container
    log "新版本启动失败，自动回滚到 ${IMAGE_REPO}:previous"
    if ! run_container "${IMAGE_REPO}:previous" || ! wait_healthy "$CONTAINER_NAME"; then
      print_failure_logs
      die "自动回滚失败，请手动检查容器与镜像"
    fi
    die "升级失败，已自动回滚到上一版本（端口 ${HOST_PORT}）"
  fi

  tag_latest
  log "升级完成：${IMAGE_REPO}:${IMAGE_TAG}"
  log "访问地址：http://localhost:${HOST_PORT}"
}

rollback() {
  require_docker
  if ! docker image inspect "${IMAGE_REPO}:previous" >/dev/null 2>&1; then
    die "未找到回滚镜像 ${IMAGE_REPO}:previous，只有执行过 upgrade 才会保存上一版本"
  fi
  if container_exists; then
    local old_port
    old_port="$(container_port "$CONTAINER_NAME" || true)"
    if [ -n "$old_port" ]; then
      HOST_PORT="$old_port"
    fi
  fi
  validate_port

  log "回滚到 ${IMAGE_REPO}:previous"
  if container_exists; then
    docker stop -t 10 "$CONTAINER_NAME" >/dev/null 2>&1 || true
    remove_container
  fi
  if ! run_container "${IMAGE_REPO}:previous" || ! wait_healthy "$CONTAINER_NAME"; then
    print_failure_logs
    remove_container
    die "回滚失败：容器未通过健康检查"
  fi
  docker tag "${IMAGE_REPO}:previous" "${IMAGE_REPO}:latest"
  log "回滚完成，访问地址：http://localhost:${HOST_PORT}"
}

status() {
  require_docker
  if ! container_exists; then
    log "容器 ${CONTAINER_NAME} 尚未部署"
    return 0
  fi
  docker ps -a \
    --filter "name=^/${CONTAINER_NAME}$" \
    --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}'
}

logs() {
  require_docker
  container_exists || die "容器 ${CONTAINER_NAME} 不存在"
  docker logs -f --tail "${LOG_LINES:-200}" "$CONTAINER_NAME"
}

down() {
  require_docker
  if ! container_exists; then
    log "容器 ${CONTAINER_NAME} 不存在，无需清理"
    return 0
  fi
  log "停止并删除容器 ${CONTAINER_NAME}"
  docker stop -t 10 "$CONTAINER_NAME" >/dev/null 2>&1 || true
  remove_container
  log "已移除容器（镜像保留）"
}

case "$ACTION" in
  deploy) deploy ;;
  upgrade) upgrade ;;
  rollback) rollback ;;
  status) status ;;
  logs) logs ;;
  down) down ;;
  -h|--help|help) usage ;;
  *) usage >&2; die "未知命令: $ACTION" ;;
esac
