<script lang="ts">
	import { join } from '$lib';

	let className = '';
	export { className as class };
	export let span: string;
</script>

<th
	class={join(
		'h-12 flex items-center justify-start font-normal text-lesser-light dark:text-lesser',
		span,
		className
	)}
>
	<slot />
</th>
