<script lang="ts">
	import CharCount from "./CharCount.svelte";
	import type { InputConstraint } from "sveltekit-superforms";
	import { Control, FieldErrors, Label } from "formsnap";

	export let constraints: InputConstraint | undefined = undefined;
	export let label: string;
	export let maxlength: number;
	export let minlength: number;
	export let placeholder: string;
	export let value = "";
	export let type = "text";
	export let small = false;

	let input: HTMLInputElement | undefined;

	$: if (input) {
		input.value = value;
	}
	$: charCount = value.trim().length;

	function handleInput(this: HTMLInputElement) {
		value = this.value;
	}

	function setInputType(target: string) {
		type = target;
	}
</script>

<div class="flex flex-col gap-3 font-inter">
	<Control let:attrs>
		<div class="grid gap-1.75">
			<div class="flex justify-between">
				<Label class="capitalize {small ? 'text-normal' : 'text-2xl'} font-semibold">{label}</Label>
				<CharCount {maxlength} {minlength} {charCount} />
			</div>
			<div class={$$slots.default ? "h-12 flex stretch gap-3 justify-between" : "contents"}>
				<input
					{type}
					{...attrs}
					{...constraints}
					{placeholder}
					on:input={handleInput}
					bind:this={input}
					class="h-12 w-full px-3 bg-light-500 rounded-md font-medium placeholder-neutral-600 shadow-md"
				/>
				<slot {setInputType} {type} />
			</div>
		</div>
	</Control>
	<FieldErrors class="text-xs text-red-700 font-medium" />
</div>
