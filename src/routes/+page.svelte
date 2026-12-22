<script lang="ts">
	let { data } = $props();
</script>

<main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px">
	<h1>SvelteKit on Figala</h1>
	<p>Rendered on the server at {data.renderedAt}.</p>
	<p>Edit <code>src/routes/+page.svelte</code> and push: every push deploys.</p>
</main>
