<script>
  // --- Two-way binding example ---
  let name = 'Fiona';
  let age = 25;
  let agree = false;

  // --- One-way binding example ---
  let email = 'example@email.com';

  function handleSubmit() {
    alert(`Name: ${name}\nAge: ${age}\nAgreed: ${agree}\nEmail: ${email}`);
  }
</script>

<svelte:head>
  <title>Binding Demo — SvelteKit</title>
  <meta name="description" content="Demonstration of two-way and one-way data binding in SvelteKit forms." />
</svelte:head>

<div class="container">
  <h1 class="title">Svelte Binding Demo</h1>

  <!-- ✅ Two-way binding -->
  <section class="card">
    <h2>Two-Way Binding</h2>
    <form on:submit|preventDefault={handleSubmit}>
      <label>
        Name:
        <input type="text" bind:value={name} />
      </label>

      <label>
        Age:
        <input type="number" bind:value={age} />
      </label>

      <label class="checkbox">
        <input type="checkbox" bind:checked={agree} />
        I agree to terms
      </label>

      <button type="submit">Submit</button>
    </form>

    <p class="preview">
      👤 {name} ({age}) — {agree ? 'Agreed ✅' : 'Not agreed ❌'}
    </p>
  </section>

  <!-- ✅ One-way binding -->
  <section class="card">
    <h2>One-Way Binding</h2>
    <label>
      Email (read-only, no bind):
      <input type="text" value={email} readonly />
    </label>

    <p class="preview">📧 Current email: {email}</p>
  </section>
</div>

<style>
  .container {
    max-width: 600px;
    margin: 2rem auto;
    padding: 1rem;
    font-family: system-ui, sans-serif;
  }
  .title {
    text-align: center;
    margin-bottom: 2rem;
  }
  .card {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    background: #fafafa;
    box-shadow: 0 3px 10px rgba(0,0,0,0.05);
  }
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  input[type='text'],
  input[type='number'] {
    width: 100%;
    padding: 0.5rem;
    border-radius: 6px;
    border: 1px solid #ccc;
  }
  button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    cursor: pointer;
  }
  .preview {
    margin-top: 1rem;
    font-style: italic;
  }
</style>
