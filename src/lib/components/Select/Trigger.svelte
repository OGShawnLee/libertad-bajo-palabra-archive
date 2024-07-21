<script lang="ts">
	import { Select } from 'bits-ui';
	import { Icon } from '$lib/components/Icon';

	export let attrs: Record<string, string | undefined> = {};
	export let placeholder: string;
	export let icon: string;
</script>

<Select.Trigger
	class="input-core select-n-input select-n-text-area min-w-60 inline-flex items-center gap-3"
	{...attrs}
>
	<Select.Value {placeholder} />
	<Icon.Icon icon="{icon} ml-auto text-lesser-light dark:text-lesser" />
</Select.Trigger>
