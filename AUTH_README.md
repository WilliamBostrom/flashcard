# Autentiseringssystem

Detta backend inkluderar ett komplett autentiseringssystem med JWT-tokens och Zod-validering.

## Funktioner

- **Registrering** (`POST /auth/register`)
- **Inloggning** (`POST /auth/login`)
- **Profil** (`GET /auth/profile`) - kräver autentisering
- **JWT Middleware** för att skydda routes
- **Zod-validering** för input
- **Bcrypt** för lösenordshashing

## API Endpoints

### Registrering

```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // valfritt
}
```

**Svar:**

```json
{
  "message": "Användare skapad framgångsrikt",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

### Inloggning

```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Svar:**

```json
{
  "message": "Inloggning framgångsrik",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

### Profil (kräver autentisering)

```http
GET /auth/profile
Authorization: Bearer jwt_token_here
```

**Svar:**

```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Skyddade Routes

För att skydda en route, använd `authenticateToken` middleware:

```typescript
import { authenticateToken } from "./middleware/auth";

app.get("/api/protected", authenticateToken, (req, res) => {
  // req.userId innehåller användarens ID
  res.json({ userId: req.userId });
});
```

## Validering

Alla auth endpoints validerar input med Zod:

- **Email**: Måste vara giltig e-postadress
- **Password**: Minst 6 tecken, max 100 tecken
- **Name**: Valfritt, max 100 tecken

## Säkerhet

- Lösenord hashas med bcrypt (12 salt rounds)
- JWT tokens har 7 dagars utgångstid
- CORS konfigurerat för frontend
- Input validering med Zod
- Felhantering för alla endpoints

## Miljövariabler

Se till att följande är satt i din `.env` fil:

```env
JWT_SECRET=your-super-secret-jwt-key-here
DATABASE_URL=postgresql://username:password@localhost:5432/flashcard_db
```

## Databas

Efter att ha uppdaterat Prisma schema, kör:

```bash
npm run prisma:generate
npm run prisma:push
```

Detta skapar `users` tabellen med följande fält:

- `id` (String, Primary Key)
- `email` (String, Unique)
- `password` (String, Hashed)
- `name` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
