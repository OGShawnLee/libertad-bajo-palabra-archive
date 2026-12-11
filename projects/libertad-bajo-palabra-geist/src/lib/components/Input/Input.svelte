<script lang="ts">
	import Visibility from "./Visibility.svelte";
	import { Icon } from "@components/Icon";
	import { Search } from "lucide-svelte";

	export let id: string;
	export let placeholder: string;
	export let type: "email" | "password" | "text" = "text";
	export let value: string | null = "";
	export let variant: "input" | "search-input" = "input";

	let changingType = type;

	function onInput(this: HTMLInputElement) {
		value = this.value;
	}
</script>

{#if variant === "input"}
	<div class="button-collection">
		<input
			class="input input--input"
			{placeholder}
			{id}
			name={id}
			type={changingType}
			required
			{value}
			on:input={onInput}
		/>
		{#if type === "password"}
			<Visibility bind:type={changingType} />
		{/if}
	</div>
{/if}

{#if variant === "search-input"}
	<div
		class="relative h-12 w-full bg-transparent with-border overflow-hidden focus-within:(border-summit-light dark:border-summit)"
	>
		<div
			class="absolute top-1/2 transform -translate-y-1/2 size-10 hidden place-content-center pointer-events-none sm:grid"
		>
			<Icon.Lucide class="heading" icon={Search} />
		</div>
		<input
			class="h-full w-full pl-4 pr-4 bg-transparent outline-none placeholder-text-lesser sm:pl-10.75"
			type="text"
			{id}
			name={id}
			required
			{value}
			{placeholder}
		/>
	</div>
{/if}
