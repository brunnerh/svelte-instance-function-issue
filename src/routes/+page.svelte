<script lang="ts">
	import Dialog from './dialog.svelte';

	function onOpenDialog() {
		const dialog = new Dialog({
			target: document.body,
			props: { /* ... */ },
		});
		dialog.$on('close', () => {
			alert('Dialog closed');
			dialog.$destroy();
		});
	}
</script>

<button on:click={onOpenDialog}>Open Dialog</button>
