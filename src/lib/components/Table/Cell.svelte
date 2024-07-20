<script lang="ts">
	import { join } from '$lib';

	let className = '';

	export { className as class };
	export let span: string;
</script>

<td class={join(span + ' py-4 min-h-18 flex items-center', className)}>
	<slot />
</td>
