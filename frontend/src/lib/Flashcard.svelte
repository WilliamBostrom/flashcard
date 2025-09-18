<script lang="ts">
  import type { Flashcard } from './api';

  export let flashcard: Flashcard;
  export let isFlipped: boolean = false;

  function toggleFlip() {
    isFlipped = !isFlipped;
  }
</script>

<div 
  class="flashcard-container"
  on:click={toggleFlip}
  on:keydown={(e) => e.key === 'Enter' && toggleFlip()}
  role="button"
  tabindex="0"
>
  <div class="flashcard" class:flipped={isFlipped}>
    <div class="flashcard-inner">
      <div class="flashcard-front">
        <div class="flashcard-content">
          <h3 class="text-xl font-semibold text-gray-800 mb-4">Fråga</h3>
          <p class="text-lg text-gray-700 leading-relaxed">{flashcard.title}</p>
          <div class="mt-6 text-sm text-gray-500 italic">
            Klicka för att se svaret
          </div>
        </div>
      </div>
      <div class="flashcard-back">
        <div class="flashcard-content">
          <h3 class="text-xl font-semibold text-gray-800 mb-4">Svar</h3>
          <p class="text-lg text-gray-700 leading-relaxed">{flashcard.text}</p>
          <div class="mt-6 text-sm text-gray-500 italic">
            Klicka för att se frågan
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .flashcard-container {
    perspective: 1000px;
    cursor: pointer;
    outline: none;
  }

  .flashcard {
    position: relative;
    width: 100%;
    min-width: 300px;
    min-height: 400px;
    height: auto;
    transform-style: preserve-3d;
    transition: transform 0.6s;
  }

  .flashcard.flipped {
    transform: rotateY(180deg);
  }

  .flashcard-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.6s;
    transform-style: preserve-3d;
  }

  .flashcard-front,
  .flashcard-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .flashcard-front {
    background: blue;
    color: #1f2937;
    min-height: 350px;
    min-width: 350px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .flashcard-back {
    background: #f8fafc;
    color: #1f2937;
    min-height: 350px;
    min-width: 350px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: rotateY(180deg);
  }

  .flashcard-content {
    padding: 3rem;
    max-width: 90%;
    min-height: 350px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .flashcard-front h3,
  .flashcard-back h3 {
    color: #1f2937;
    margin-bottom: 1rem;
  }

  .flashcard-front p,
  .flashcard-back p {
    color: #1f2937;
  }

  .flashcard-container:hover .flashcard {
    transform: translateY(-5px);
  }

  .flashcard-container:hover .flashcard.flipped {
    transform: rotateY(180deg) translateY(-5px);
  }
</style>
