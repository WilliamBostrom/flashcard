<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { authStore, authActions } from '$lib/stores/auth';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  let authenticated = false;
  let user = null;
  let isLoading = true;

  onMount(() => {
    // Initialize auth state from localStorage
    authActions.init();
    
    // Subscribe to auth store changes
    const unsubscribe = authStore.subscribe(state => {
      authenticated = state.isAuthenticated;
      user = state.user;
      isLoading = state.isLoading;
    });

    return unsubscribe;
  });

  function logout() {
    authActions.logout();
    goto('/login');
  }
</script>

<nav class="bg-blue-600 text-white shadow-lg">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-16">
      <div class="flex items-center">
        <a href="/" class="text-xl font-bold">Flashcard App</a>
      </div>
      
      <div class="flex items-center space-x-4">
        {#if isLoading}
          <div class="animate-pulse bg-blue-500 h-8 w-20 rounded"></div>
        {:else if authenticated}
          <a href="/items" class="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
            Items
          </a>
          <a href="/flashcards" class="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
            Flashcards
          </a>
          {#if user}
            <span class="text-sm text-blue-100">
              Hej, {user.name || user.email}!
            </span>
          {/if}
          <button 
            on:click={logout}
            class="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium"
          >
            Logga ut
          </button>
        {:else}
          <a href="/login" class="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
            Logga in
          </a>
          <a href="/register" class="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
            Registrera
          </a>
        {/if}
      </div>
    </div>
  </div>
</nav>

<main class="min-h-screen bg-gray-50">
  <slot />
</main>
