<script>
import { fly, fade } from 'svelte/transition';
export let data;
</script>


<h1 class="title">Flashcards</h1>
<p class="lead">Click a card to study — list is prerendered (SSG).</p>


<ul>
<a href="/binding">Binding Data</a>

{#each data.cards as card (card.id)}
<li in:fly={{ y: 12, duration: 300 }} out:fade>
<a href="/flash/{card.id}">{card.front}</a>
</li>
{/each}
</ul>


<style>
.title { font-size: 1.5rem; }
ul { list-style: none; padding: 0; }
li { margin: 0.5rem 0; }
</style>