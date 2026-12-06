#!/bin/bash
# ============================================
# Zero Downtime Deployment Script for Landing Page
# ============================================

set -e

case "${1:-portfolio}" in
  portfolio)
    PROJECT="landing-page"
    SERVICE_PREFIX="landing"
    COMPOSE_FILE="docker-compose.yml"
    ;;
  handoff)
    PROJECT="new-design-landing-page"
    SERVICE_PREFIX="$PROJECT"
    COMPOSE_FILE="docker-compose.handoff.yml"
    ;;
  *)
    echo "Usage: $0 [portfolio|handoff]" >&2
    exit 2
    ;;
esac

COMPOSE=(docker compose -p "$PROJECT" -f "$COMPOSE_FILE")

# 1. Determine which container is currently running
if docker ps --format '{{.Names}}' | grep -Fxq "${PROJECT}-blue"; then
  TARGET_COLOR="green"
  CURRENT_COLOR="blue"
else
  TARGET_COLOR="blue"
  CURRENT_COLOR="green"
fi

TARGET="${PROJECT}-${TARGET_COLOR}"
CURRENT="${PROJECT}-${CURRENT_COLOR}"
TARGET_SERVICE="${SERVICE_PREFIX}-${TARGET_COLOR}"
CURRENT_SERVICE="${SERVICE_PREFIX}-${CURRENT_COLOR}"

echo "🚀 Starting Zero Downtime Deployment for $PROJECT..."
echo "📍 Current active instance: ${CURRENT:-None}"
echo "🎯 Deploying to: $TARGET"

# 2. Build and start the target container
# We explicitly build to ensure we have the latest code
echo "📦 Building and starting $TARGET..."
"${COMPOSE[@]}" up -d --build --force-recreate "$TARGET_SERVICE"

# 3. Wait for the health check to pass
echo "🏥 Waiting for health check to pass..."
ATTEMPTS=0
MAX_ATTEMPTS=60 # 60 * 2s = 2 minutes max wait

while [ $ATTEMPTS -lt $MAX_ATTEMPTS ]; do
  # Get container health status
  HEALTH=$(docker inspect --format='{{.State.Health.Status}}' "$TARGET" 2>/dev/null || echo "starting")
  
  if [ "$HEALTH" == "healthy" ]; then
    echo "✅ Success! $TARGET is healthy and receiving traffic."
    break
  fi
  
  if [ "$HEALTH" == "unhealthy" ]; then
    echo "❌ Deployment Failed: $TARGET is unhealthy."
    echo "Logs:"
    docker logs --tail 20 "$TARGET"
    echo "Stopping unhealthy container..."
    "${COMPOSE[@]}" stop "$TARGET_SERVICE"
    exit 1
  fi
  
  echo "⏳ Status: $HEALTH... ($((ATTEMPTS+1))/$MAX_ATTEMPTS)"
  sleep 2
  ATTEMPTS=$((ATTEMPTS+1))
done

if [ $ATTEMPTS -eq $MAX_ATTEMPTS ]; then
  echo "❌ Timeout waiting for health check."
  echo "Logs:"
  docker logs --tail 30 "$TARGET"
  echo "Stopping $TARGET..."
  "${COMPOSE[@]}" stop "$TARGET_SERVICE"
  exit 1
fi

# 4. Stop the old container
if docker ps --format '{{.Names}}' | grep -Fxq "$CURRENT"; then
  echo "🛑 Stopping old instance ($CURRENT)..."
  "${COMPOSE[@]}" stop "$CURRENT_SERVICE"
fi

echo "✨ Deployment Complete Successfully!"
echo "🌍 Portfolio is running on $TARGET."
