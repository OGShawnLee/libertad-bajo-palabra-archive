<script lang="ts">
	import Visibility from './Visibility.svelte';
	import { PinInput } from 'bits-ui';

	export let id: string;
	export let value: string;

	let type: 'password' | 'text' = 'password';
	let innerValue = value.split('');

	$: value = innerValue.join('');
</script>

<PinInput.Root
	bind:value={innerValue}
	class="flex items-center justify-between"
	{type}
	placeholder="0"
>
	<div class="contents sm:(flex gap-2)">
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
	</div>
	<Visibility bind:type />
	<PinInput.HiddenInput {id} name={id} />
</PinInput.Root>

<style>
	:global(.pin) {
		--uno: 'button button-square-12 bg-milleu-light dark:bg-milleu text-center';
	}
</style>
