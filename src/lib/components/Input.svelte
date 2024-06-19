<script lang="ts">
	import type { InputConstraint } from 'sveltekit-superforms';
	import CharCount from './CharCount.svelte';
	import { Control, FieldErrors, Label } from 'formsnap';

	export let constraints: InputConstraint | undefined;
	export let title: string;
	export let maxlength: number;
	export let minlength: number;
	export let name: string;
	export let placeholder: string;
	export let value: string;
</script>

<div class="grid gap-1.25 mt-0">
	<Control let:attrs>
		<div class="flex items-center justify-between">
			<Label class="text-dark-300 font-medium font-roboto">
				{title}
			</Label>
			<CharCount {maxlength} {minlength} charCount={value.length} />
		</div>
		<input class="textarea" {...constraints} {...attrs} {name} {placeholder} bind:value />
		<FieldErrors class="text-xs text-neutral-600" />
	</Control>
</div>
