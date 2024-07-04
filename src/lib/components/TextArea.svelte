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
	export let value = "";
	export let smallText = false;

	$: charCount = value.trim().length;

	function handleExpandableArea(element: HTMLTextAreaElement) {
		const scrollPosition = window.scrollY;

		element.style.height = "auto";
		element.style.height = element.scrollHeight + 2 + "px";

		window.scrollTo(0, scrollPosition);
	}

	function handleInput(this: HTMLTextAreaElement) {
		handleExpandableArea(this);
	}
</script>

<div class="input-group-container">
	<Control let:attrs>
		<div class="input-group-label-container">
			<Label class="input-group-label">
				{title}
			</Label>
			<CharCount {maxlength} {minlength} {charCount} />
		</div>
		<textarea
			class="w-full px-4 py-3 bg-button-bg-color-light dark:bg-button-bg-color rounded-lg text-top-light dark:text-top placeholder-text-muted"
			class:text-base={smallText}
			{...constraints}
			{...attrs}
			rows={1}
			cols={10}
			{name}
			{placeholder}
			on:input={handleInput}
			bind:value
		/>
		<FieldErrors class="input-group-error" />
	</Control>
</div>

<style>
	textarea {
		field-sizing: content;
	}
</style>