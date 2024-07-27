<script lang="ts">
	import { Tooltip } from 'bits-ui';

	export let label: string;
</script>

<Tooltip.Content class="z-20" sideOffset={8}>
	<div class="bg-milleu-light dark:bg-milleu">
		<Tooltip.Arrow class="border-l border-t border-button-light dark:border-button" />
	</div>
	<div
		class="with-border grid-center py-2 px-4 bg-milleu-light dark:bg-milleu"
	>
		<slot>
      <p class="leading-8">
        {label}
      </p>
		</slot>
	</div>
</Tooltip.Content>