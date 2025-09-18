// API base URL - use environment variable or fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Item {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Flashcard {
  id: string;
  title: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface ItemsResponse {
  items: Item[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface CreateItemData {
  title: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateItemData {
  title?: string;
  description?: string;
  completed?: boolean;
}

// API Error class
export class ApiError extends Error {
  constructor(message: string, public status?: number, public response?: any) {
    super(message);
    this.name = "ApiError";
  }
}

// Helper function to get token from localStorage
function getToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
}

// Helper function to make authenticated requests
async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getToken();

  if (!token) {
    throw new ApiError("Ingen autentiseringstoken hittades", 401);
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    // Handle token expiration
    if (response.status === 401) {
      // Clear token and redirect to login
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    }

    throw new ApiError(
      errorData.error || `HTTP ${response.status}: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response;
}

// Auth functions
export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new ApiError(
      error.error || "Inloggning misslyckades",
      response.status
    );
  }

  return response.json();
}

export async function register(
  email: string,
  password: string,
  name?: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password, name }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new ApiError(
      error.error || "Registrering misslyckades",
      response.status
    );
  }

  return response.json();
}

export async function getProfile(): Promise<{ user: User }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/auth/profile`);
  return response.json();
}

// Items functions
export async function getItems(params?: {
  completed?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<ItemsResponse> {
  const searchParams = new URLSearchParams();

  if (params?.completed !== undefined) {
    searchParams.append("completed", params.completed.toString());
  }
  if (params?.search) {
    searchParams.append("search", params.search);
  }
  if (params?.page) {
    searchParams.append("page", params.page.toString());
  }
  if (params?.limit) {
    searchParams.append("limit", params.limit.toString());
  }

  const url = `${API_BASE_URL}/api/items${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  const response = await authenticatedFetch(url);
  return response.json();
}

export async function getItem(id: string): Promise<{ item: Item }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/items/${id}`);
  return response.json();
}

export async function createItem(
  data: CreateItemData
): Promise<{ message: string; item: Item }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/items`, {
    method: "POST",
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function updateItem(
  id: string,
  data: UpdateItemData
): Promise<{ message: string; item: Item }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/items/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function deleteItem(id: string): Promise<{ message: string }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/items/${id}`, {
    method: "DELETE",
  });

  return response.json();
}

export async function toggleItem(
  id: string
): Promise<{ message: string; item: Item }> {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/api/items/${id}/toggle`,
    {
      method: "PATCH",
    }
  );

  return response.json();
}

// Utility functions
export function setToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
  }
}

export function removeToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
  }
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}

// Error handling utility
export function handleApiError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Ett oväntat fel uppstod";
}

// ===== FLASHCARD FUNCTIONS =====

export interface CreateFlashcardData {
  title: string;
  text: string;
}

export interface UpdateFlashcardData {
  title?: string;
  text?: string;
}

export interface FlashcardsResponse {
  flashcards: Flashcard[];
}

// Hämta alla flashcards
export async function getFlashcards(): Promise<FlashcardsResponse> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/flashcards`);
  return response.json();
}

// Hämta specifikt flashcard
export async function getFlashcard(
  id: string
): Promise<{ flashcard: Flashcard }> {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/api/flashcards/${id}`
  );
  return response.json();
}

// Skapa nytt flashcard
export async function createFlashcard(
  data: CreateFlashcardData
): Promise<{ message: string; flashcard: Flashcard }> {
  const response = await authenticatedFetch(`${API_BASE_URL}/api/flashcards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

// Uppdatera flashcard
export async function updateFlashcard(
  id: string,
  data: UpdateFlashcardData
): Promise<{ message: string; flashcard: Flashcard }> {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/api/flashcards/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return response.json();
}

// Ta bort flashcard
export async function deleteFlashcard(
  id: string
): Promise<{ message: string }> {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/api/flashcards/${id}`,
    {
      method: "DELETE",
    }
  );
  return response.json();
}
