<script lang="ts">
  import { onMount } from 'svelte';
  import { register, handleApiError } from '$lib/api';
  import { authStore, authActions } from '$lib/stores/auth';
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let confirmPassword = '';
  let name = '';
  let loading = false;
  let error = '';
  let isAuthenticated = false;
  let isLoading = true;

  onMount(() => {
    const unsubscribe = authStore.subscribe(state => {
      isAuthenticated = state.isAuthenticated;
      isLoading = state.isLoading;
      
      if (state.isAuthenticated && !state.isLoading) {
        goto('/items');
      }
    });

    return unsubscribe;
  });

  async function handleSubmit() {
    if (!email || !password || !confirmPassword) {
      error = 'E-post, lösenord och bekräftelse av lösenord krävs';
      return;
    }

    if (password !== confirmPassword) {
      error = 'Lösenorden matchar inte';
      return;
    }

    if (password.length < 6) {
      error = 'Lösenordet måste vara minst 6 tecken';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await register(email, password, name || undefined);
      authActions.login(response.user, response.token);
      goto('/items');
    } catch (err) {
      error = handleApiError(err);
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Registrera - Flashcard App</title>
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
        Skapa ditt konto
      </h2>
      <p class="mt-2 text-center text-sm text-gray-600">
        Eller
        <a href="/login" class="font-medium text-blue-600 hover:text-blue-500">
          logga in på ditt befintliga konto
        </a>
      </p>
    </div>
    
    <form class="mt-8 space-y-6" on:submit|preventDefault={handleSubmit}>
      <div class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">Namn (valfritt)</label>
          <input
            id="name"
            name="name"
            type="text"
            autocomplete="name"
            bind:value={name}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Ditt namn"
          />
        </div>
        
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">E-postadress</label>
          <input
            id="email"
            name="email"
            type="email"
            autocomplete="email"
            required
            bind:value={email}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="din@email.com"
          />
        </div>
        
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Lösenord</label>
          <input
            id="password"
            name="password"
            type="password"
            autocomplete="new-password"
            required
            bind:value={password}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Minst 6 tecken"
          />
        </div>
        
        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Bekräfta lösenord</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autocomplete="new-password"
            required
            bind:value={confirmPassword}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Bekräfta lösenordet"
          />
        </div>
      </div>

      {#if error}
        <div class="rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {error}
          </div>
        </div>
      {/if}

      <div>
        <button
          type="submit"
          disabled={loading}
          class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {#if loading}
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          {/if}
          {loading ? 'Skapar konto...' : 'Skapa konto'}
        </button>
      </div>
    </form>
  </div>
</div>
{/if}
