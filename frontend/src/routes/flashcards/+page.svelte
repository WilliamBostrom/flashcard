<script lang="ts">
  import { onMount } from 'svelte';
  import { getFlashcards, deleteFlashcard, handleApiError, type Flashcard } from '$lib/api';
  import { authStore, authActions } from '$lib/stores/auth';
  import { goto } from '$app/navigation';
  import FlashcardForm from '$lib/FlashcardForm.svelte';
  import FlashcardList from '$lib/FlashcardList.svelte';

  let flashcards: Flashcard[] = [];
  let loading = true;
  let error = '';
  let isAuthenticated = false;
  let isLoading = true;

  onMount(async () => {
    const unsubscribe = authStore.subscribe(state => {
      isAuthenticated = state.isAuthenticated;
      isLoading = state.isLoading;
      if (!state.isAuthenticated && !state.isLoading) {
        goto('/login');
        return;
      }
      if (state.isAuthenticated && !state.isLoading) {
        loadFlashcards();
      }
    });
    return unsubscribe;
  });

  async function loadFlashcards() {
    try {
      loading = true;
      error = '';
      const response = await getFlashcards();
      flashcards = response.flashcards;
    } catch (err) {
      error = handleApiError(err);
    } finally {
      loading = false;
    }
  }

  function handleFlashcardCreated(newFlashcard: Flashcard) {
    flashcards = [newFlashcard, ...flashcards];
  }

  async function handleDeleteFlashcard(id: string) {
    try {
      await deleteFlashcard(id);
      flashcards = flashcards.filter(f => f.id !== id);
    } catch (err) {
      error = handleApiError(err);
    }
  }
</script>

<svelte:head>
  <title>Flashcards - Flashcard App</title>
</svelte:head>

{#if isLoading}
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
{:else}
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Flashcards</h1>
        <p class="text-gray-600">Skapa och studera med interaktiva flashcards</p>
      </div>

      {#if error}
        <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      {/if}

      <!-- Create Form -->
      <FlashcardForm onFlashcardCreated={handleFlashcardCreated} />

      <!-- Flashcards List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-800">Dina flashcards</h2>
          {#if flashcards.length > 0}
            <span class="text-sm text-gray-500">
              {flashcards.length} {flashcards.length === 1 ? 'flashcard' : 'flashcards'}
            </span>
          {/if}
        </div>

        {#if loading}
          <div class="flex justify-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        {:else}
          <FlashcardList {flashcards} onDelete={handleDeleteFlashcard} />
        {/if}
      </div>

      <!-- Study Tips -->
      {#if flashcards.length > 0}
        <div class="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-blue-900 mb-3">💡 Studietips</h3>
          <ul class="text-blue-800 space-y-2 text-sm">
            <li>• Använd piltangenterna för att navigera mellan kort</li>
            <li>• Tryck på Space för att vända kortet</li>
            <li>• Klicka på kortet för att vända det</li>
            <li>• Studera regelbundet för bästa resultat</li>
          </ul>
        </div>
      {/if}
    </div>
  </div>
{/if}
