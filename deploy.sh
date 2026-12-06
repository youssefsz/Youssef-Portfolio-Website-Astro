#!/bin/bash
# ============================================
# Zero Downtime Deployment Script for Landing Page
# ============================================

set -e

# The Compose service and container names share this prefix.
PROJECT="new-design-landing-page"

# 1. Determine which container is currently running
if docker ps --format '{{.Names}}' | grep -Fxq "${PROJECT}-blue"; then
  TARGET="${PROJECT}-green"
  CURRENT="${PROJECT}-blue"
else
  TARGET="${PROJECT}-blue"
  CURRENT="${PROJECT}-green"
fi

echo "🚀 Starting Zero Downtime Deployment for $PROJECT..."
echo "📍 Current active instance: ${CURRENT:-None}"
echo "🎯 Deploying to: $TARGET"

# 2. Build and start the target container
# We explicitly build to ensure we have the latest code
echo "📦 Building and starting $TARGET..."
docker compose up -d --build --force-recreate "$TARGET"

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
    docker compose stop "$TARGET"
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
  docker compose stop "$TARGET"
  exit 1
fi

# 4. Stop the old container
if docker ps --format '{{.Names}}' | grep -Fxq "$CURRENT"; then
  echo "🛑 Stopping old instance ($CURRENT)..."
  docker compose stop "$CURRENT"
fi

echo "✨ Deployment Complete Successfully!"
echo "🌍 Portfolio is running on $TARGET."
