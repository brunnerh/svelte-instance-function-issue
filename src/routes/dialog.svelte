<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher();

	function close() {
		dispatch('close');
	}
</script>

<dialog on:close={close} open>
	<form method="dialog">
		<p>Dialog opened via client-side component API.</p>
		<button>Close</button>
	</form>
</dialog>
