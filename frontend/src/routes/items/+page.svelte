<script lang="ts">
  import { onMount } from 'svelte';
  import { getItems, createItem, updateItem, deleteItem, toggleItem, handleApiError } from '$lib/api';
  import { authStore, authActions } from '$lib/stores/auth';
  import { goto } from '$app/navigation';
  import type { Item, CreateItemData } from '$lib/api';

  let items: Item[] = [];
  let loading = true;
  let error = '';
  let showCreateForm = false;
  let newItem: CreateItemData = { title: '', description: '', completed: false };
  let searchTerm = '';
  let filterCompleted: boolean | undefined = undefined;
  let currentPage = 1;
  let totalPages = 1;
  let isAuthenticated = false;
  let isLoading = true;

  onMount(() => {
    const unsubscribe = authStore.subscribe(state => {
      isAuthenticated = state.isAuthenticated;
      isLoading = state.isLoading;
      
      if (!state.isAuthenticated && !state.isLoading) {
        goto('/login');
        return;
      }
      
      if (state.isAuthenticated && !state.isLoading) {
        loadItems();
      }
    });

    return unsubscribe;
  });

  async function loadItems() {
    try {
      loading = true;
      error = '';

      const response = await getItems({
        search: searchTerm || undefined,
        completed: filterCompleted,
        page: currentPage,
        limit: 10
      });

      items = response.items;
      totalPages = response.pagination.totalPages;
    } catch (err) {
      error = handleApiError(err);
    } finally {
      loading = false;
    }
  }

  async function handleCreateItem() {
    if (!newItem.title.trim()) {
      error = 'Titel krävs';
      return;
    }

    try {
      const response = await createItem(newItem);
      items = [response.item, ...items];
      newItem = { title: '', description: '', completed: false };
      showCreateForm = false;
      error = '';
    } catch (err) {
      error = handleApiError(err);
    }
  }

  async function handleToggleItem(item: Item) {
    try {
      const response = await toggleItem(item.id);
      items = items.map(i => i.id === item.id ? response.item : i);
    } catch (err) {
      error = handleApiError(err);
    }
  }

  async function handleDeleteItem(item: Item) {
    if (!confirm('Är du säker på att du vill ta bort detta item?')) {
      return;
    }

    try {
      await deleteItem(item.id);
      items = items.filter(i => i.id !== item.id);
    } catch (err) {
      error = handleApiError(err);
    }
  }

  function handleSearch() {
    currentPage = 1;
    loadItems();
  }

  function handleFilterChange() {
    currentPage = 1;
    loadItems();
  }

  function goToPage(page: number) {
    currentPage = page;
    loadItems();
  }
</script>

<svelte:head>
  <title>Items - Flashcard App</title>
</svelte:head>

{#if isLoading}
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
{:else}
<div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
  <div class="px-4 py-6 sm:px-0">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Mina Items</h1>
      <button
        on:click={() => showCreateForm = !showCreateForm}
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
      >
        {showCreateForm ? 'Avbryt' : 'Lägg till Item'}
      </button>
    </div>

    {#if error}
      <div class="mb-4 rounded-md bg-red-50 p-4">
        <div class="text-sm text-red-700">{error}</div>
      </div>
    {/if}

    <!-- Create Form -->
    {#if showCreateForm}
      <div class="mb-6 bg-white shadow rounded-lg p-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Skapa nytt item</h3>
        <form on:submit|preventDefault={handleCreateItem} class="space-y-4">
          <div>
            <label for="title" class="block text-sm font-medium text-gray-700">Titel</label>
            <input
              id="title"
              type="text"
              bind:value={newItem.title}
              class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Item titel"
              required
            />
          </div>
          <div>
            <label for="description" class="block text-sm font-medium text-gray-700">Beskrivning (valfritt)</label>
            <textarea
              id="description"
              bind:value={newItem.description}
              rows="3"
              class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Item beskrivning"
            ></textarea>
          </div>
          <div class="flex items-center">
            <input
              id="completed"
              type="checkbox"
              bind:checked={newItem.completed}
              class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label for="completed" class="ml-2 block text-sm text-gray-900">
              Markera som slutfört
            </label>
          </div>
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              on:click={() => showCreateForm = false}
              class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md text-sm font-medium"
            >
              Avbryt
            </button>
            <button
              type="submit"
              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Skapa Item
            </button>
          </div>
        </form>
      </div>
    {/if}

    <!-- Search and Filter -->
    <div class="mb-6 bg-white shadow rounded-lg p-6">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
          <label for="search" class="block text-sm font-medium text-gray-700">Sök</label>
          <div class="mt-1 flex rounded-md shadow-sm">
            <input
              id="search"
              type="text"
              bind:value={searchTerm}
              on:input={handleSearch}
              class="flex-1 min-w-0 block w-full px-3 py-2 border border-gray-300 rounded-l-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Sök i titel eller beskrivning"
            />
            <button
              on:click={handleSearch}
              class="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 text-gray-500 hover:bg-gray-100"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </div>
        </div>
        <div>
          <label for="filter" class="block text-sm font-medium text-gray-700">Filtrera</label>
          <select
            id="filter"
            bind:value={filterCompleted}
            on:change={handleFilterChange}
            class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            <option value={undefined}>Alla</option>
            <option value={false}>Ej slutförda</option>
            <option value={true}>Slutförda</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Items List -->
    {#if loading}
      <div class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    {:else if items.length === 0}
      <div class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Inga items</h3>
        <p class="mt-1 text-sm text-gray-500">Börja med att skapa ditt första item.</p>
      </div>
    {:else}
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          {#each items as item (item.id)}
            <li class="px-6 py-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    on:change={() => handleToggleItem(item)}
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <div class="ml-4">
                    <div class="flex items-center">
                      <p class="text-sm font-medium text-gray-900 {item.completed ? 'line-through text-gray-500' : ''}">
                        {item.title}
                      </p>
                    </div>
                    {#if item.description}
                      <p class="text-sm text-gray-500 mt-1">{item.description}</p>
                    {/if}
                    <p class="text-xs text-gray-400 mt-1">
                      Skapad: {new Date(item.createdAt).toLocaleDateString('sv-SE')}
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <button
                    on:click={() => handleDeleteItem(item)}
                    class="text-red-600 hover:text-red-900 text-sm font-medium"
                  >
                    Ta bort
                  </button>
                </div>
              </div>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Pagination -->
      {#if totalPages > 1}
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Sida {currentPage} av {totalPages}
          </div>
          <div class="flex space-x-2">
            <button
              on:click={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Föregående
            </button>
            <button
              on:click={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Nästa
            </button>
          </div>
        </div>
      {/if}
    {/if}
  </div>
</div>
{/if}
