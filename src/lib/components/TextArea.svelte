<script lang="ts">
	import CharCount from './CharCount.svelte';
	import type { InputConstraint } from 'sveltekit-superforms';
	import { Control, FieldErrors, Label } from 'formsnap';

	export let constraints: InputConstraint | undefined;
	export let title: string;
	export let maxlength: number;
	export let minlength: number;
	export let name: string;
	export let placeholder: string;
  export let value: string;

	let charCount = 0;

	function handleExpandableArea(element: HTMLTextAreaElement) {
		const scrollPosition = window.scrollY;

		element.style.height = 'auto';
		element.style.height = element.scrollHeight + 2 + 'px';

		window.scrollTo(0, scrollPosition);
	}

	function handleInput(this: HTMLTextAreaElement) {
		handleExpandableArea(this);
		charCount = this.value.trim().length;
	}
</script>

<div class="grid gap-1.25 mt-0">
	<Control let:attrs>
		<div class="flex items-center justify-between">
			<Label class="text-dark-300 font-medium font-roboto">
				{title}
      </Label>
			<CharCount {maxlength} {minlength} {charCount} />
		</div>
		<textarea
			class="p-3 bg-neutral-100 outline-none rounded-0.75 placeholder-neutral-400 text-neutral-900 focus:(ring-2 ring-neutral-600)"
			{...constraints}
			{...attrs}
			rows={1}
			cols={10}
			{name}
			{placeholder}
			on:input={handleInput}
      bind:value
		/>
		<FieldErrors class="text-xs text-neutral-600"/>
	</Control>
</div>