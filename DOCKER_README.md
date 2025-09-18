# Docker Setup för Flashcard App

Komplett Docker-konfiguration för att köra hela applikationen med PostgreSQL, backend och frontend.

## 🐳 Docker Arkitektur

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   PostgreSQL    │
│   (Nginx)       │◄──►│   (Node.js)     │◄──►│   Database      │
│   Port: 3001    │    │   Port: 3000    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📁 Docker Filer

### Backend

- `Dockerfile.backend` - Node.js backend container
- `.dockerignore` - Exkluderar onödiga filer

### Frontend

- `frontend/Dockerfile` - Multi-stage build med Nginx
- `frontend/nginx.conf` - Nginx konfiguration
- `frontend/.dockerignore` - Exkluderar onödiga filer

### Orchestration

- `docker-compose.yml` - Orchestrerar alla tjänster
- `env.docker` - Miljövariabler för Docker

## 🚀 Snabbstart

### 1. Förutsättningar

- Docker Desktop installerat
- Docker Compose installerat
- Minst 4GB RAM tillgängligt

### 2. Starta applikationen

```bash
# Klona och navigera till projektet
cd flashcard

# Starta alla tjänster
docker-compose up -d

# Visa loggar
docker-compose logs -f
```

### 3. Öppna applikationen

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

## 🔧 Docker Commands

### Grundläggande kommandon

```bash
# Starta alla tjänster
docker-compose up -d

# Stoppa alla tjänster
docker-compose down

# Starta om alla tjänster
docker-compose restart

# Visa status
docker-compose ps

# Visa loggar
docker-compose logs -f

# Visa loggar för specifik tjänst
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Utveckling

```bash
# Bygg om alla images
docker-compose build

# Bygg om specifik tjänst
docker-compose build backend
docker-compose build frontend

# Starta utan cache
docker-compose build --no-cache

# Starta i utvecklingsläge (med volumes)
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

### Databas

```bash
# Anslut till databasen
docker-compose exec db psql -U flashcard_user -d flashcard_db

# Kör Prisma migrationer
docker-compose exec backend npx prisma migrate deploy

# Kör Prisma seed
docker-compose exec backend npm run seed

# Återställ databasen
docker-compose down -v
docker-compose up -d
```

### Debugging

```bash
# Anslut till backend container
docker-compose exec backend sh

# Anslut till frontend container
docker-compose exec frontend sh

# Anslut till databas container
docker-compose exec db sh

# Visa container resurser
docker stats

# Visa container detaljer
docker inspect flashcard_backend
```

## 🗄️ Databas

### PostgreSQL Konfiguration

- **Database**: flashcard_db
- **User**: flashcard_user
- **Password**: flashcard_password
- **Port**: 5432
- **Volume**: postgres_data (persistent)

### Databas Setup

```bash
# Kör Prisma migrationer
docker-compose exec backend npx prisma migrate deploy

# Generera Prisma client
docker-compose exec backend npx prisma generate

# Lägg till exempeldata
docker-compose exec backend npm run seed
```

## 🌐 Nätverk

### Portar

- **3001** - Frontend (Nginx)
- **3000** - Backend API
- **5432** - PostgreSQL Database

### Internt nätverk

Alla tjänster kommunicerar via `flashcard_network` bridge network.

## 📦 Volumes

### Persistent Data

- `postgres_data` - PostgreSQL databas data
- `./src` - Backend source code (utveckling)
- `./prisma` - Prisma schema (utveckling)

### Volume Management

```bash
# Visa volumes
docker volume ls

# Ta bort volumes
docker-compose down -v

# Backup databas
docker-compose exec db pg_dump -U flashcard_user flashcard_db > backup.sql

# Restore databas
docker-compose exec -T db psql -U flashcard_user flashcard_db < backup.sql
```

## 🔒 Säkerhet

### Miljövariabler

Säkerhetskritiska värden i `env.docker`:

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
POSTGRES_PASSWORD=flashcard_password
```

### Produktionssäkerhet

1. **Ändra alla lösenord** i produktion
2. **Använd secrets** för känslig data
3. **Aktivera SSL/TLS** för externa anslutningar
4. **Begränsa nätverksåtkomst** till databasen

## 🚀 Produktion

### Optimeringar

```yaml
# docker-compose.prod.yml
version: "3.8"
services:
  backend:
    restart: always
    environment:
      NODE_ENV: production
    deploy:
      resources:
        limits:
          memory: 512M
        reservations:
          memory: 256M

  frontend:
    restart: always
    deploy:
      resources:
        limits:
          memory: 128M
        reservations:
          memory: 64M
```

### Monitoring

```bash
# Health checks
docker-compose ps

# Resursanvändning
docker stats

# Loggar
docker-compose logs --tail=100 -f
```

## 🐛 Troubleshooting

### Vanliga problem

#### Backend startar inte

```bash
# Kontrollera loggar
docker-compose logs backend

# Kontrollera databas anslutning
docker-compose exec backend npx prisma db push
```

#### Frontend visar fel

```bash
# Kontrollera API URL
docker-compose exec frontend env | grep VITE_API_URL

# Bygg om frontend
docker-compose build --no-cache frontend
```

#### Databas anslutning

```bash
# Kontrollera databas status
docker-compose exec db pg_isready -U flashcard_user

# Återställ databas
docker-compose down -v
docker-compose up -d
```

### Loggar

```bash
# Alla tjänster
docker-compose logs -f

# Specifik tjänst
docker-compose logs -f backend

# Senaste 100 rader
docker-compose logs --tail=100 backend
```

## 📋 Checklista

### Före start

- [ ] Docker Desktop installerat
- [ ] Docker Compose installerat
- [ ] Portar 3000, 3001, 5432 tillgängliga
- [ ] Minst 4GB RAM tillgängligt

### Efter start

- [ ] Frontend tillgänglig på http://localhost:3001
- [ ] Backend API tillgänglig på http://localhost:3000/health
- [ ] Databas anslutning fungerar
- [ ] Alla health checks passerar

### Utveckling

- [ ] Prisma migrationer körda
- [ ] Exempeldata laddad
- [ ] API endpoints fungerar
- [ ] Frontend kan kommunicera med backend

## 🔗 Länkar

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PostgreSQL Docker Image](https://hub.docker.com/_/postgres)
- [Node.js Docker Image](https://hub.docker.com/_/node)
- [Nginx Docker Image](https://hub.docker.com/_/nginx)
