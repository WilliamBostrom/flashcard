# Flashcard Frontend

En SvelteKit frontend för flashcard applikationen med TypeScript och Tailwind CSS.

## Teknisk stack

- **SvelteKit** - Modern web framework
- **TypeScript** - Typad JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool och dev server

## Funktioner

- **Autentisering** - Login och registrering med JWT
- **Global state management** - Svelte stores för användarautentisering
- **Items hantering** - CRUD operationer för items
- **Responsiv design** - Fungerar på alla enheter
- **Sökning och filtrering** - Hitta items enkelt
- **Paginering** - Hantera stora listor
- **Automatisk token hantering** - JWT tokens skickas automatiskt
- **Error handling** - Robust felhantering med ApiError

## Installation

1. Navigera till frontend-mappen:

```bash
cd frontend
```

2. Installera dependencies:

```bash
npm install
```

3. Starta utvecklingsservern:

```bash
npm run dev
```

Frontend kommer att köra på `http://localhost:5173`

## Projektstruktur

```
frontend/
├── src/
│   ├── lib/
│   │   ├── api.ts          # API funktioner med automatisk token hantering
│   │   └── stores/
│   │       └── auth.ts     # Global auth state store
│   ├── routes/
│   │   ├── +layout.svelte  # Huvudlayout med navigation
│   │   ├── +page.svelte    # Startsida
│   │   ├── login/
│   │   │   └── +page.svelte # Login sida
│   │   ├── register/
│   │   │   └── +page.svelte # Registrering sida
│   │   └── items/
│   │       └── +page.svelte # Items sida
│   ├── app.html            # HTML template
│   └── app.css             # Globala stilar
├── package.json
├── svelte.config.js
├── tailwind.config.js
└── vite.config.ts
```

## State Management

### Auth Store (`src/lib/stores/auth.ts`)

Global state store för användarautentisering:

```typescript
// Store state
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Actions
authActions.init(); // Initialize from localStorage
authActions.login(); // Login user
authActions.logout(); // Logout user
authActions.updateUser(); // Update user data
```

### Användning

```typescript
import { authStore, authActions } from "$lib/stores/auth";

// Subscribe to changes
authStore.subscribe((state) => {
  console.log("Auth state:", state);
});

// Login user
authActions.login(user, token);

// Logout user
authActions.logout();
```

## API Integration

### Automatisk Token Hantering

Alla API-funktioner hanterar JWT tokens automatiskt:

```typescript
// Token skickas automatiskt i Authorization header
const items = await getItems({ search: "typescript" });
const newItem = await createItem({ title: "New item" });
```

### Error Handling

Robust felhantering med `ApiError` klass:

```typescript
try {
  await createItem(data);
} catch (error) {
  const message = handleApiError(error);
  console.error(message);
}
```

### API Functions

#### Autentisering

- `login(email, password)` - Logga in
- `register(email, password, name?)` - Registrera användare
- `getProfile()` - Hämta användarprofil

#### Items

- `getItems(params?)` - Hämta items med sökning/filtrering
- `createItem(data)` - Skapa nytt item
- `updateItem(id, data)` - Uppdatera item
- `deleteItem(id)` - Ta bort item
- `toggleItem(id)` - Toggle completed status

## Sidor

### Startsida (`/`)

- Välkomstsida med länkar till login/registrering
- Omdirigerar till items om användaren är inloggad
- Loading state medan auth initialiseras

### Login (`/login`)

- E-post och lösenord formulär
- Validering och felhantering
- Omdirigerar till items vid lyckad inloggning
- Loading state medan auth kontrolleras

### Registrering (`/register`)

- E-post, lösenord, bekräftelse och namn formulär
- Lösenordsvalidering
- Omdirigerar till items vid lyckad registrering
- Loading state medan auth kontrolleras

### Items (`/items`)

- Lista över användarens items
- Sökning och filtrering
- Skapa, redigera och ta bort items
- Toggle completed status
- Paginering
- Loading states för alla operationer

## Säkerhet

### JWT Token Hantering

- **Automatisk token** skickas i Authorization header
- **Token expiration** hanteras automatiskt
- **Automatisk logout** vid 401 errors
- **localStorage** för token persistence

### Error Handling

- **ApiError** klass för strukturerade fel
- **Automatisk omdirigering** vid auth errors
- **User-friendly** felmeddelanden
- **Graceful degradation** vid nätverksfel

## Styling

Projektet använder Tailwind CSS för styling:

- Responsiv design
- Moderna komponenter
- Konsistent färgschema
- Hover-effekter och transitions
- Loading states och animations

## Utveckling

### Tillgängliga scripts

- `npm run dev` - Starta utvecklingsservern
- `npm run build` - Bygg för produktion
- `npm run preview` - Förhandsvisa produktionsbygg
- `npm run check` - TypeScript kontroll

### Miljövariabler

Backend URL konfigureras i `src/lib/api.ts`:

```typescript
const API_BASE_URL = "http://localhost:3000";
```

## Deployment

För att bygga för produktion:

```bash
npm run build
```

De byggda filerna finns i `build/` mappen och kan deployas till valfri statisk hosting-tjänst.

## Förbättringar

### JWT Token Management

- ✅ Automatisk token skickas i alla API-anrop
- ✅ Token lagras i localStorage
- ✅ Automatisk logout vid token expiration
- ✅ Global state management för auth

### Error Handling

- ✅ Strukturerad ApiError klass
- ✅ Centraliserad error handling
- ✅ User-friendly felmeddelanden
- ✅ Automatisk omdirigering vid auth errors

### User Experience

- ✅ Loading states för alla operationer
- ✅ Responsiv design
- ✅ Intuitiv navigation
- ✅ Real-time state updates
