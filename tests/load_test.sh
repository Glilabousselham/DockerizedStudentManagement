#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:9200}"

echo "=== 1. Health Check ==="
curl -fsS "${BASE_URL}/api/health/" && echo ""

echo "=== 2. Unauthenticated Access Check (expect 401) ==="
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "${BASE_URL}/api/students/")
echo "GET /api/students/ without token -> HTTP ${HTTP_CODE}"

echo "=== 3. Admin Login & Stats Check ==="
ADMIN_TOKEN=$(curl -fsS -X POST "${BASE_URL}/api/auth/login/" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['access'])")
curl -fsS "${BASE_URL}/api/students/stats/" -H "Authorization: Bearer ${ADMIN_TOKEN}" && echo ""

if command -v ab >/dev/null 2>&1; then
  echo "=== 4. Apache Bench Load Test ==="
  ab -n 5000 -c 1000 -H "Authorization: Bearer ${ADMIN_TOKEN}" "${BASE_URL}/api/students/"
else
  echo "Apache Bench (ab) not installed. Install with: sudo apt install apache2-utils"
fi
