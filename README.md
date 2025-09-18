# Flashcard App

En fullstack applikation för att hantera flashcards och items, byggd med Node.js/Express backend och SvelteKit frontend.

## 🚀 Snabbstart med Docker

### Förutsättningar

- Docker Desktop installerat
- Docker Compose installerat
- Minst 4GB RAM tillgängligt

### Starta applikationen

```bash
# Klona projektet
git clone <repository-url>
cd flashcard

# Starta alla tjänster
docker-compose up -d

# Visa loggar
docker-compose logs -f
```

### Öppna applikationen

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

## 🏗️ Arkitektur

### Backend

- **Node.js** + **Express** + **TypeScript**
- **Prisma ORM** med **PostgreSQL**
- **JWT autentisering** med bcrypt
- **Zod validering** för input
- **CORS** konfiguration

### Frontend

- **SvelteKit** + **TypeScript**
- **Tailwind CSS** för styling
- **Responsiv design**
- **JWT token hantering**

## 🔧 Funktioner

### Autentisering

- **Registrering** och **inloggning** med JWT tokens
- **Säker lösenordshashing** med bcrypt
- **Automatisk token hantering** i frontend
- **Global state management** för användarautentisering

### Items CRUD

- **Skapa, läsa, uppdatera, ta bort** items
- **Sökning och filtrering** av items
- **Paginering** för stora listor
- **Toggle completed status** för items
- **Användar-specifik** data (endast egna items)

### Teknisk stack

- **JWT** för säker autentisering
- **Prisma** för databasoperationer
- **Zod** för input validering
- **SvelteKit** för modern frontend
- **Docker** för containerisering

## 🗄️ Databas Setup

Efter att ha startat applikationen med Docker:

```bash
# Kör Prisma migrationer
docker-compose exec backend npx prisma migrate deploy

# Generera Prisma client
docker-compose exec backend npx prisma generate

# Lägg till exempeldata
docker-compose exec backend npm run seed
```

## 📁 Projektstruktur

```
flashcard/
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── schemas/         # Zod validering
│   │   ├── seed/           # Exempeldata
│   │   ├── utils/          # Hjälpfunktioner
│   │   ├── index.ts        # Huvudserver
│   │   └── prisma.ts       # Prisma client
│   ├── prisma/
│   │   └── schema.prisma   # Databas schema
│   ├── Dockerfile.backend  # Backend container
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── lib/
│   │   │   ├── api.ts      # API funktioner
│   │   │   └── stores/
│   │   │       └── auth.ts # Auth state management
│   │   ├── routes/         # SvelteKit sidor
│   │   ├── app.html        # HTML template
│   │   └── app.css         # Globala stilar
│   ├── Dockerfile          # Frontend container
│   ├── nginx.conf          # Nginx konfiguration
│   └── package.json
├── docker-compose.yml      # Docker orchestration
├── docker-compose.dev.yml  # Development overrides
└── README.md
```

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
```

### Utveckling

```bash
# Bygg om alla images
docker-compose build

# Bygg om specifik tjänst
docker-compose build backend
docker-compose build frontend

# Starta i utvecklingsläge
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

## 🌐 API Endpoints

### Autentisering

- `POST /auth/register` - Registrera användare
- `POST /auth/login` - Logga in
- `GET /auth/profile` - Hämta profil (kräver auth)

### Items (kräver autentisering)

- `GET /api/items` - Hämta items med sökning/filtrering
- `GET /api/items/:id` - Hämta specifikt item
- `POST /api/items` - Skapa nytt item
- `PUT /api/items/:id` - Uppdatera item
- `DELETE /api/items/:id` - Ta bort item
- `PATCH /api/items/:id/toggle` - Toggle completed status

## 🗄️ Databas Schema

### User

- `id` (String, Primary Key)
- `email` (String, Unique)
- `password` (String, Hashed)
- `name` (String, Optional)
- `createdAt`, `updatedAt` (DateTime)

### Item

- `id` (String, Primary Key)
- `title` (String)
- `description` (String, Optional)
- `completed` (Boolean, Default: false)
- `userId` (String, Foreign Key)
- `createdAt`, `updatedAt` (DateTime)

## 🔐 Säkerhet

- **JWT tokens** för autentisering
- **Bcrypt** för lösenordshashing
- **CORS** konfiguration
- **Input validering** med Zod
- **Användar-isolering** (endast egna data)
- **Docker** för isolering

## 🚀 Nästa steg

### Efter Docker start

1. **Kör databas migrationer:**

   ```bash
   docker-compose exec backend npx prisma migrate deploy
   ```

2. **Lägg till exempeldata:**

   ```bash
   docker-compose exec backend npm run seed
   ```

3. **Testa applikationen:**
   - Öppna http://localhost:3001
   - Registrera en användare
   - Skapa några items
   - Testa sökning och filtrering

### Utveckling

1. **Starta i utvecklingsläge:**

   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d
   ```

2. **Visa loggar:**

   ```bash
   docker-compose logs -f
   ```

3. **Debugging:**

   ```bash
   # Anslut till backend container
   docker-compose exec backend sh

   # Anslut till frontend container
   docker-compose exec frontend sh
   ```

## 📚 Dokumentation

- [Backend API](AUTH_README.md) - Autentiseringssystem
- [Items API](ITEMS_README.md) - Items CRUD API
- [Frontend](frontend/README.md) - SvelteKit frontend
- [Docker Setup](DOCKER_README.md) - Docker konfiguration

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

## 📄 Licens

MIT License - se LICENSE fil för detaljer.
