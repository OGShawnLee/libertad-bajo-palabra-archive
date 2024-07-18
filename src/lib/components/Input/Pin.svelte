<script lang="ts">
	import Visibility from './Visibility.svelte';
	import { PinInput } from 'bits-ui';

	export let name: string;

	let value: string[] | undefined = [];
	let type: 'password' | 'text' = 'password';
</script>

<PinInput.Root bind:value class="flex items-center justify-between" {type} placeholder="0">
	<div class="contents sm:(flex gap-2)">
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
		<PinInput.Input class="pin" required />
	</div>
	<Visibility bind:type />
	<PinInput.HiddenInput {name} />
</PinInput.Root>

<style>
	:global(.pin) {
		--uno: 'button button-square-12 bg-milleu-light dark:bg-milleu text-center';
	}
</style>
