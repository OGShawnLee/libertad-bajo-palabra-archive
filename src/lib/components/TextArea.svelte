<script lang="ts">
	import CharCount from "./CharCount.svelte";
	import type { InputConstraint } from "sveltekit-superforms";
	import { Control, FieldErrors, Label } from "formsnap";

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

		element.style.height = "auto";
		element.style.height = element.scrollHeight + 2 + "px";

		window.scrollTo(0, scrollPosition);
	}

	function handleInput(this: HTMLTextAreaElement) {
		handleExpandableArea(this);
		charCount = this.value.trim().length;
	}
</script>

<div class="grid gap-1.25">
	<Control let:attrs>
		<div class="flex items-center justify-between font-raleway">
			<Label class="text-black">
				{title}
			</Label>
			<CharCount {maxlength} {minlength} {charCount} />
		</div>
		<textarea
			class=" p-4 | outline-none border-2 border-neutral-200 font-merri text-black placeholder-text-neutral-400 focus:border-blue-600"
			{...constraints}
			{...attrs}
			rows={1}
			cols={10}
			{name}
			{placeholder}
			on:input={handleInput}
			bind:value
		/>
		<FieldErrors class="text-xs text-neutral-600" />
	</Control>
</div>