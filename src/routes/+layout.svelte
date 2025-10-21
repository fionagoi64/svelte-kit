<script>
export let data;
</script>


<svelte:head>
<title>{data.site.title}</title>
<meta name="description" content={data.site.description} />
<meta name="viewport" content="width=device-width,initial-scale=1" />
</svelte:head>


<slot />