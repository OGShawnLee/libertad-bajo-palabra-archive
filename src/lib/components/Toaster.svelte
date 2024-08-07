<script lang="ts" context="module">
	export type ToastType = "ERROR" | "SUCCESS" | "WARNING" | "INFO";

	export type ToastData = {
		title: string;
		description: string;
		type: ToastType;
	};

	const {
		elements: { content, title, description, close },
		helpers,
		states: { toasts },
		actions: { portal }
	} = createToaster<ToastData>();

	export const createToast = helpers.addToast;
</script>

<script lang="ts">
	import Separator from "@components/Separator.svelte";
	import { Button } from "@components/Button";
	import { X } from "lucide-svelte";
	import { flip } from "svelte/animate";
	import { fade } from "svelte/transition";
	import { createToaster } from "@melt-ui/svelte";

	const enumeration: Record<ToastType, string> = {
		ERROR: "bg-rose-600 dark:bg-rose-400",
		SUCCESS: "bg-emerald-600 dark:bg-emerald-400",
		WARNING: "bg-amber-600 dark:bg-amber-400",
		INFO: "bg-sky-600 dark:bg-sky-400"
	};
</script>

<div
	class="fixed z-90 bottom-14 left-1/2 <sm:(transform -translate-x-1/2) flex flex-col gap-4 sm:left-14"
	use:portal
>
	{#each $toasts as { id, data } (id)}
		<div
			class="relative with-border w-xs px-4 pt-2 pb-4 bg-ground-light dark:bg-ground shadow-xl"
			{...$content(id)}
			use:content
			animate:flip={{ duration: 300 }}
			transition:fade={{ duration: 150 }}
		>
			<div class="absolute top-0 left-0 -mt-2 -ml-2">
				<div class="size-4 {enumeration[data.type]} rounded-full animate-pulse" />
			</div>
			<div class="grid">
				<div class="flex items-center justify-between">
					<h3 class="heading heading--4" {...$title(id)} use:title>{data.title}</h3>
					<div class="size-10" aria-hidden />
				</div>
				<Separator class="-mx-4 mt-2 mb-4" />
				<div {...$description(id)} use:description>
					<p>{data.description}</p>
				</div>
			</div>
			<div class="absolute top-2 right-2">
				<Button.Square size="size-10" icon={X} label="Cerrar" builders={[$close(id)]} />
			</div>
		</div>
	{/each}
</div>
