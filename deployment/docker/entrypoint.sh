#!/usr/bin/env bash
set -euo pipefail

echo "Starting ITMS container"
echo "Config directory: ${ITMS_CONFIG_DIR:-/app/configs}"
echo "Log directory: ${ITMS_LOG_DIR:-/app/logs}"

mkdir -p "${ITMS_LOG_DIR:-/app/logs}"

exec "$@"
