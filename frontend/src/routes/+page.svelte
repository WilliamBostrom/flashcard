<script lang="ts">
  import { onMount } from 'svelte';
  import { authStore } from '$lib/stores/auth';
  import { goto } from '$app/navigation';

  let authenticated = false;
  let isLoading = true;

  onMount(() => {
    const unsubscribe = authStore.subscribe(state => {
      authenticated = state.isAuthenticated;
      isLoading = state.isLoading;
      
      if (state.isAuthenticated && !state.isLoading) {
        goto('/items');
      }
    });

    return unsubscribe;
  });
</script>

<svelte:head>
  <title>Flashcard App</title>
</svelte:head>

{#if isLoading}
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
{:else}
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Välkommen till Flashcard App
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          En enkel app för att hantera dina items och flashcards
        </p>
      </div>
      
      <div class="mt-8 space-y-6">
        <div class="grid grid-cols-1 gap-3">
          <a
            href="/login"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Logga in
          </a>
          <a
            href="/register"
            class="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Registrera nytt konto
          </a>
        </div>
      </div>
    </div>
  </div>
{/if}
