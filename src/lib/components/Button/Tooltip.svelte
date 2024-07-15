<script lang="ts">
	import Paragraph from '$lib/components/Text/Paragraph.svelte';
	import { Tooltip } from 'bits-ui';

	export let label: string;
</script>

<Tooltip.Content class="z-20" sideOffset={8}>
	<div class="bg-milleu-light dark:bg-milleu">
		<Tooltip.Arrow class="border-l border-t border-button-light dark:border-button" />
	</div>
	<div
		class="py-2 px-4 flex items-center justify-center bg-milleu-light dark:bg-milleu border border-button-light dark:border-button font-general outline-none"
	>
		<slot>
			<Paragraph nowrap>{label}</Paragraph>
		</slot>
	</div>
</Tooltip.Content>
