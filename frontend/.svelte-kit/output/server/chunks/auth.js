import { w as writable } from "./index.js";
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true
};
const authStore = writable(initialState);
const isAuthenticated = writable(false);
const currentUser = writable(null);
const authToken = writable(null);
authStore.subscribe((state) => {
  isAuthenticated.set(state.isAuthenticated);
  currentUser.set(state.user);
  authToken.set(state.token);
});
