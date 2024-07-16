<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { Icon } from '../components/Icon';

	export let href: string;
	export let label: string;
	export let icon: string;
</script>

<a
	class="h-10 flex items-center justify-between outline-none text-lg text-lesser-light dark:text-lesser focus:(text-summit-light dark:text-summit)"
	{href}
	on:click
>
	{label}
	<Icon.Icon {icon} />
</a>
