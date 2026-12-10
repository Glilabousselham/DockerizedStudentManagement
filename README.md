# Student Management System — Dockerized Web Application

Simple 3-container web application for managing students, containerized with Docker & Docker Compose, featuring isolated networks, persistent PostgreSQL storage, JWT authentication, and an Nginx reverse proxy serving the React SPA.

## Architecture

Only **frontend** (Nginx) is exposed to the host (`9200:80`). All other services communicate internally over Docker networks:

- **frontend**: Nginx container serving the React.js (Vite) SPA (`/`) and reverse-proxying `/api/` and `/admin/` to `backend` (`frontend_net`).
- **backend**: Django REST Framework + Gunicorn running as non-root `appuser` (`frontend_net` & `backend_net`).
- **postgres**: PostgreSQL 15 with `postgres_data` persistent volume, strictly isolated on `backend_net` (`internal: true`).

## Quick Start

```bash
cp .env.example .env
docker compose up -d --build
```

Open `http://localhost:9200` in your browser.

### Check Container Health
```bash
docker compose ps
```

### Demo Account
- **Admin:** `admin` / `admin123`

## Verification & Load Test
```bash
chmod +x tests/load_test.sh
./tests/load_test.sh http://localhost:9200
```

### Verify Persistence
```bash
docker compose restart postgres backend
# Seeded and created student records remain preserved in postgres_data
```



## kill container 
PID=$(docker inspect -f '{{.State.Pid}}' ccp-backend) && echo "Killing PID: $PID" && sudo kill -9 "$PID"