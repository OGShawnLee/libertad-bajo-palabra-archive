<script lang="ts">
	import CharCount from "./CharCount.svelte";
	import { handleExpandableArea } from "$lib";

	export let id: string;
	export let name = id;
	export let label = id;
	export let placeholder = id;
	export let minlength: number;
	export let maxlength: number;
	
	let charCount = 0;

	function handleInput(this: HTMLTextAreaElement) {
		handleExpandableArea(this);
		charCount = this.value.length;
	}
</script>

<div class="flex flex-col gap-3">
	<div class="flex justify-between">
		<label for={id} class="capitalize text-2xl font-semibold">{label}</label>
		<CharCount {maxlength} {minlength} {charCount} />
	</div>
	<textarea
		{id} {name} {placeholder} {minlength} {maxlength}
		on:input={handleInput}
		cols="10"
		rows="1"
		class="p-2 mt-1 border border-light-500 rounded-sm"
	/>
</div>
