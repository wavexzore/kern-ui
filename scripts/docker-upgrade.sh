#!/usr/bin/env bash
set -euo pipefail

# 一键升级入口：等价于 ./scripts/docker-deploy.sh upgrade
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec "$SCRIPT_DIR/docker-deploy.sh" upgrade "$@"
