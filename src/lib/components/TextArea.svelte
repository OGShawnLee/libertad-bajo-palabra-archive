<script lang="ts">
	import CharCount from './CharCount.svelte';
	import type { InputConstraint } from 'sveltekit-superforms';
	import { Control, FieldErrors, Label } from 'formsnap';
	import { handleExpandableArea } from '$lib';

	export let constraints: InputConstraint | undefined;
	export let label: string;
	export let maxlength: number;
	export let minlength: number;
	export let placeholder: string;
	export let value: string;

	let charCount = 0;

	function handleInput(this: HTMLTextAreaElement) {
		handleExpandableArea(this);
		charCount = this.value.trim().length;
	}
</script>

<div class="flex flex-col gap-3 font-inter">
	<Control let:attrs>
		<div class="flex justify-between">
			<Label class="capitalize text-2xl font-semibold">{label}</Label>
			<CharCount {maxlength} {minlength} {charCount} />
		</div>
		<textarea
			{...attrs}
			{...constraints}
			{placeholder}
			cols="10"
			rows="1"
			bind:value
			on:input={handleInput}
			class="p-2 mt-1 border-1 border-neutral-200 rounded-mm"
		/>
	</Control>
	<FieldErrors class="text-sm text-neutral-600" />
</div>
