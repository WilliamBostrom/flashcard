<script lang="ts">
  import { createFlashcard, handleApiError, type CreateFlashcardData } from './api';

  export let onFlashcardCreated: (flashcard: any) => void;

  let title = '';
  let text = '';
  let loading = false;
  let error = '';

  async function handleSubmit() {
    if (!title || !text) {
      error = 'Både titel och text är obligatoriska';
      return;
    }

    try {
      loading = true;
      error = '';
      
      const response = await createFlashcard({ title: title, text: text });
      
      // Återställ formuläret
      title = '';
      text = '';
      
      // Anropa callback för att uppdatera listan
      onFlashcardCreated(response.flashcard);
      
    } catch (err) {
      error = handleApiError(err);
    } finally {
      loading = false;
    }
  }

</script>

<div class="bg-white rounded-lg shadow-md p-6 mb-6">
  <h2 class="text-2xl font-bold text-gray-800 mb-4">Skapa nytt flashcard</h2>
  
  {#if error}
    <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
      {error}
    </div>
  {/if}

  <form on:submit|preventDefault={handleSubmit}>
    <div class="mb-4">
      <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
        Fråga (Titel)
      </label>
      <input
        id="title"
        type="text"
        bind:value={title}
        placeholder="Ange frågan här..."
        class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        disabled={loading}
        required
      />
    </div>

    <div class="mb-6">
      <label for="text" class="block text-sm font-medium text-gray-700 mb-2">
        Svar (Text)
      </label>
      <textarea
        id="text"
        bind:value={text}
        placeholder="Ange svaret här..."
        rows="4"
        class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        disabled={loading}
        required
      ></textarea>
    </div>

    <div class="flex justify-end space-x-3">
      <button
        type="button"
        on:click={() => { title = ''; text = ''; error = ''; }}
        class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
        disabled={loading}
      >
        Rensa
      </button>
      <button
        type="submit"
        class="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={loading || !title.trim() || !text.trim()}
      >
        {#if loading}
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Skapar...
        {:else}
          Skapa flashcard
        {/if}
      </button>
    </div>
  </form>

  <div class="mt-3 text-xs text-gray-500">
    Tips: Använd Ctrl+Enter för att snabbt skapa flashcard
  </div>
</div>
