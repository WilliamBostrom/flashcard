import { writable } from "svelte/store";
import { browser } from "$app/environment";
import type { User } from "./api";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// Create writable store
export const authStore = writable<AuthState>(initialState);

// Auth actions
export const authActions = {
  // Initialize auth state from localStorage
  init: () => {
    if (browser) {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          authStore.set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          console.error("Error parsing user from localStorage:", error);
          authActions.logout();
        }
      } else {
        authStore.set({
          ...initialState,
          isLoading: false,
        });
      }
    }
  },

  // Login user
  login: (user: User, token: string) => {
    if (browser) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    authStore.set({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  // Logout user
  logout: () => {
    if (browser) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }

    authStore.set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  // Update user data
  updateUser: (user: User) => {
    if (browser) {
      localStorage.setItem("user", JSON.stringify(user));
    }

    authStore.update((state) => ({
      ...state,
      user,
    }));
  },

  // Set loading state
  setLoading: (isLoading: boolean) => {
    authStore.update((state) => ({
      ...state,
      isLoading,
    }));
  },
};

// Derived stores for convenience
export const isAuthenticated = writable(false);
export const currentUser = writable<User | null>(null);
export const authToken = writable<string | null>(null);

// Subscribe to auth store changes
authStore.subscribe((state) => {
  isAuthenticated.set(state.isAuthenticated);
  currentUser.set(state.user);
  authToken.set(state.token);
});
