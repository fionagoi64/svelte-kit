<script>
  import { fade } from 'svelte/transition';
  export let data; //props

  let flipped = false;
  const toggle = () => (flipped = !flipped);
</script>

<svelte:head>
  <title>{data.card.front} — Flashcards</title>
  <meta name="description" content={data.card.front} />
</svelte:head>

<div class="container">
  <button
    class="card"
    type="button"
    on:click={toggle}
    aria-pressed={flipped}
  >
    <div class="inner" class:flipped>
      <div class="face front" in:fade out:fade>
        {data.card.front}
      </div>
      <div class="face back" in:fade out:fade>
        {data.card.back}
      </div>
    </div>
  </button>
</div>

<style>
  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
  }

  button.card {
    all: unset;
    perspective: 1000px;
    cursor: pointer;
    width: 320px;
    height: 200px;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
    background: transparent;
    position: relative;
  }

  .inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s;
  }

  .inner.flipped {
    transform: rotateY(180deg);
  }

  .face {
    position: absolute;
    backface-visibility: hidden;
    background: white;
    border-radius: 12px;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    padding: 1rem;
  }

  .back {
    transform: rotateY(180deg);
    background: #f9fafb;
  }
</style>
