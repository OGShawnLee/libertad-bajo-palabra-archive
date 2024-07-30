<script lang="ts">
	import type { Builder } from "bits-ui";
	import { builderActions, getAttrs } from "bits-ui";

	export let height: "h-10" | "h-12";
	export let text = "";
	export let type: "button" | "submit" = "button";
	export let main = false;
	export let builders: Builder[] = [];
</script>

<button
	class="{height} {main ? 'button-main px-8' : 'button-side px-4'} flex items-center justify-center"
	{type}
	use:builderActions={{ builders }}
	{...getAttrs(builders)}
	on:click
>
	<slot>{text}</slot>
</button>
