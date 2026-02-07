# Docker Setup Guide

This guide will help you run SubTrack using Docker. This is the easiest way to get started!

## Prerequisites

- [Docker](https://www.docker.com/get-started) installed on your machine
- [Docker Compose](https://docs.docker.com/compose/install/) (usually comes with Docker Desktop)

## Quick Start

1. **Clone the repository** (if you haven't already)
   ```bash
   git clone <repository-url>
   cd subtrack-hub-main
   ```

2. **Create environment file** (optional - uses defaults if skipped)
   ```bash
   cp .env.example .env
   # Edit .env and set your JWT_SECRET
   ```

3. **Start all services**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - PostgreSQL database on port 5432
   - Backend API on port 3001
   - Frontend on port 80

4. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:3001
   - Database: localhost:5432

## Useful Commands

### Start services
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Rebuild after code changes
```bash
# Rebuild all services
docker-compose up -d --build

# Rebuild specific service
docker-compose up -d --build backend
```

### Access database
```bash
docker-compose exec db psql -U subtrack -d subtrack
```

### Run Prisma commands
```bash
# Generate Prisma Client
docker-compose exec backend npx prisma generate

# Run migrations
docker-compose exec backend npx prisma migrate dev

# Run seed
docker-compose exec backend npx prisma db seed

# Open Prisma Studio
docker-compose exec backend npx prisma studio
```

### Reset database
```bash
docker-compose exec backend npx prisma migrate reset --force
```

### Clean up everything (including volumes)
```bash
docker-compose down -v
```

## Default Credentials

After seeding, you can use these default credentials:

- **Admin User**
  - Email: admin@subtrack.com
  - Password: (check your seed file)

## Troubleshooting

### Port already in use
If you get an error about ports already being in use, you can change them in `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "3002:3001"  # Change 3002 to any available port
  
  frontend:
    ports:
      - "8080:80"    # Change 8080 to any available port
```

### Database connection issues
Make sure the database container is healthy:
```bash
docker-compose ps
```

Check database logs:
```bash
docker-compose logs db
```

### Frontend not loading
Clear browser cache and try again. Check frontend logs:
```bash
docker-compose logs frontend
```

### Changes not reflected
Rebuild the containers:
```bash
docker-compose up -d --build
```

## Development Mode

For development with hot-reload, you can use Docker Compose override:

Create `docker-compose.override.yml`:
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.dev
    volumes:
      - ./src:/app/src
      - ./public:/app/public
    command: npm run dev
    ports:
      - "5173:5173"
```

## Production Deployment

For production, make sure to:

1. Set a strong `JWT_SECRET` in your `.env` file
2. Use proper database credentials
3. Enable HTTPS/SSL
4. Set `NODE_ENV=production`
5. Review and update CORS settings in the backend

## Architecture

```
┌─────────────────┐
│   Frontend      │
│   (React+Vite)  │
│   Port: 80      │
└────────┬────────┘
         │
         ├─ /api/* → Backend
         │
┌────────▼────────┐
│   Backend       │
│   (Express)     │
│   Port: 3001    │
└────────┬────────┘
         │
┌────────▼────────┐
│   PostgreSQL    │
│   Port: 5432    │
└─────────────────┘
```

## Need Help?

- Check the logs: `docker-compose logs -f`
- Restart services: `docker-compose restart`
- Full reset: `docker-compose down -v && docker-compose up -d`
