<script lang="ts">
  import Flashcard from './Flashcard.svelte';
  import type { Flashcard as FlashcardType } from './api';

  export let flashcards: FlashcardType[] = [];
  export let onDelete: (id: string) => void;

  let currentIndex = 0;
  let isFlipped = false;

  $: currentFlashcard = flashcards[currentIndex];
  $: hasCards = flashcards.length > 0;
  $: canGoPrevious = currentIndex > 0;
  $: canGoNext = currentIndex < flashcards.length - 1;

  function goToPrevious() {
    if (canGoPrevious) {
      currentIndex--;
      isFlipped = false;
    }
  }

  function goToNext() {
    if (canGoNext) {
      currentIndex++;
      isFlipped = false;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        goToPrevious();
        break;
      case 'ArrowRight':
        event.preventDefault();
        goToNext();
        break;
      case ' ':
        event.preventDefault();
        isFlipped = !isFlipped;
        break;
    }
  }

  function handleDelete() {
    if (currentFlashcard) {
      if (confirm('Är du säker på att du vill ta bort detta flashcard?')) {
        onDelete(currentFlashcard.id);
        
        // Justera index om nödvändigt
        if (currentIndex >= flashcards.length - 1 && currentIndex > 0) {
          currentIndex--;
        }
        isFlipped = false;
      }
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<div class="flashcard-list-container">
  {#if !hasCards}
    <div class="text-center py-12">
      <div class="text-gray-400 mb-4">
        <svg class="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">Inga flashcards än</h3>
      <p class="text-gray-500">Skapa ditt första flashcard för att komma igång!</p>
    </div>
  {:else}
    <!-- Flashcard Display -->
    <div class="flashcard-display">
      <div class="mb-4 text-center">
        <span class="text-sm text-gray-500">
          {currentIndex + 1} av {flashcards.length}
        </span>
      </div>
      
      <div class="flashcard-wrapper">
        {#if currentFlashcard}
          <Flashcard flashcard={currentFlashcard} bind:isFlipped />
        {/if}
      </div>
    </div>

    <!-- Navigation Controls -->
    <div class="navigation-controls">
      <button
        on:click={goToPrevious}
        disabled={!canGoPrevious}
        class="nav-button"
        class:disabled={!canGoPrevious}
        title="Föregående (←)"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div class="flex space-x-2">
        <button
          on:click={() => isFlipped = !isFlipped}
          class="action-button"
          title="Vänd kort (Space)"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Vänd
        </button>

        <button
          on:click={handleDelete}
          class="action-button delete"
          title="Ta bort kort"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Ta bort
        </button>
      </div>

      <button
        on:click={goToNext}
        disabled={!canGoNext}
        class="nav-button"
        class:disabled={!canGoNext}
        title="Nästa (→)"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- Keyboard Shortcuts Info -->
    <div class="keyboard-shortcuts">
      <div class="text-xs text-gray-500 text-center">
        <span class="font-medium">Kortkommandon:</span>
        <span class="mx-2">← → för att navigera</span>
        <span class="mx-2">Space för att vända</span>
      </div>
    </div>
  {/if}
</div>

<style>
  .flashcard-list-container {
    max-width: 800px;
    min-width: 300px;
    margin: 0 auto;
  }

  .flashcard-display {
    margin-bottom: 2rem;
  }

  .flashcard-wrapper {
    min-height: 400px;
    min-width: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .navigation-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
     margin-bottom: 1rem;
  }

  .nav-button {
    padding: 0.75rem;
    border-radius: 9999px;
    background-color: #f3f4f6;
    color: #374151;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-button:hover {
    background-color: #e5e7eb;
  }

  .nav-button.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .nav-button.disabled:hover {
    background-color: #f3f4f6;
  }

  .action-button {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    background-color: #dbeafe;
    color: #1d4ed8;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .action-button:hover {
    background-color: #bfdbfe;
  }

  .action-button.delete {
    background-color: #fee2e2;
    color: #dc2626;
  }

  .action-button.delete:hover {
    background-color: #fecaca;
  }

  .keyboard-shortcuts {
    margin-top: 1rem;
  }
</style>