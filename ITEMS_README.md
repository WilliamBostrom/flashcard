# Items API

CRUD API för att hantera items med autentisering och validering.

## Funktioner

- **CRUD operationer** för items
- **Autentisering** krävs för alla endpoints
- **Zod validering** för input
- **Paginering** och sökning
- **Användar-specifik** data (endast egna items)
- **Exempeldata** för testning

## API Endpoints

Alla endpoints kräver autentisering via JWT token i Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Hämta alla items

```http
GET /api/items
```

**Query parametrar:**

- `completed` (boolean) - Filtrera på completed status
- `search` (string) - Sök i title och description
- `page` (number) - Sidnummer (default: 1)
- `limit` (number) - Items per sida (default: 10, max: 100)

**Exempel:**

```http
GET /api/items?completed=false&search=typescript&page=1&limit=5
```

**Svar:**

```json
{
  "items": [
    {
      "id": "item_id",
      "title": "Lära sig TypeScript",
      "description": "Gå igenom TypeScript dokumentation",
      "completed": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 25,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Hämta specifikt item

```http
GET /api/items/:id
```

**Svar:**

```json
{
  "item": {
    "id": "item_id",
    "title": "Lära sig TypeScript",
    "description": "Gå igenom TypeScript dokumentation",
    "completed": false,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Skapa nytt item

```http
POST /api/items
Content-Type: application/json

{
  "title": "Nytt item",
  "description": "Beskrivning av item",
  "completed": false
}
```

**Svar:**

```json
{
  "message": "Item skapat framgångsrikt",
  "item": {
    "id": "new_item_id",
    "title": "Nytt item",
    "description": "Beskrivning av item",
    "completed": false,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Uppdatera item

```http
PUT /api/items/:id
Content-Type: application/json

{
  "title": "Uppdaterad titel",
  "description": "Uppdaterad beskrivning",
  "completed": true
}
```

**Svar:**

```json
{
  "message": "Item uppdaterat framgångsrikt",
  "item": {
    "id": "item_id",
    "title": "Uppdaterad titel",
    "description": "Uppdaterad beskrivning",
    "completed": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Ta bort item

```http
DELETE /api/items/:id
```

**Svar:**

```json
{
  "message": "Item borttaget framgångsrikt"
}
```

### Toggle completed status

```http
PATCH /api/items/:id/toggle
```

**Svar:**

```json
{
  "message": "Item status uppdaterat framgångsrikt",
  "item": {
    "id": "item_id",
    "title": "Item titel",
    "description": "Item beskrivning",
    "completed": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Validering

### Skapa item

- `title`: Krävs, 1-200 tecken
- `description`: Valfritt, max 1000 tecken
- `completed`: Valfritt, boolean (default: false)

### Uppdatera item

- `title`: Valfritt, 1-200 tecken
- `description`: Valfritt, max 1000 tecken
- `completed`: Valfritt, boolean

## Säkerhet

- Alla endpoints kräver autentisering
- Användare kan endast se/redigera sina egna items
- Input validering med Zod
- Felhantering för alla operationer

## Exempeldata

Kör följande kommando för att lägga till exempeldata:

```bash
npm run seed
```

Detta skapar 10 exempelitems för alla befintliga användare.

## Databas Schema

```prisma
model Item {
  id          String   @id @default(cuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("items")
}
```

## Felkoder

- `400` - Valideringsfel
- `401` - Ej autentiserad
- `404` - Item inte hittat
- `500` - Internt serverfel
