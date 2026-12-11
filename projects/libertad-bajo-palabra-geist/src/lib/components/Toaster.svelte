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
	import { Tooltip } from "@components/Tooltip";
	import { X } from "lucide-svelte";
	import { flip } from "svelte/animate";
	import { fly } from "svelte/transition";
	import { createToaster } from "@melt-ui/svelte";

	const enumeration: Record<ToastType, string> = {
		ERROR: "bg-rose-600 dark:bg-rose-400",
		SUCCESS: "bg-emerald-600 dark:bg-emerald-400",
		WARNING: "bg-amber-600 dark:bg-amber-400",
		INFO: "bg-sky-600 dark:bg-sky-400"
	};
</script>

<div
	class="fixed z-90 bottom-4 left-1/2 <sm:(transform -translate-x-1/2) flex flex-col gap-2 sm:left-4"
	use:portal
>
	{#each $toasts as { id, data } (id)}
		<div
			class="with-border relative w-sm p-4 flex items-center justify-between bg-milleu-light dark:bg-milleu shadow-xl sm:w-md"
			{...$content(id)}
			use:content
			animate:flip={{ duration: 300 }}
			transition:fly={{ y: 150, duration: 300 }}
		>
			<div class="absolute top-0 left-0 -mt-2 -ml-2">
				<div class="size-4 {enumeration[data.type]} rounded-md animate-pulse" />
			</div>
			<div>
				<h3 class="sr-only" {...$title(id)} use:title>
					{data.title}
				</h3>
				<div {...$description(id)} use:description>
					<p class="font-light text-sm text-ground dark:text-summit">{data.description}</p>
				</div>
			</div>
			<Tooltip.Root>
				<Tooltip.Trigger asChild let:builder>
					<button
						class="bg-transparent p-2 bg-button-light hover:(bg-button-light dark:bg-button) text-summit-light dark:text-summit"
						{...$close(id)}
						{...builder}
						use:close
						use:builder.action
					>
						<X size={16} />
					</button>
				</Tooltip.Trigger>
				<Tooltip.Content label="Cerrar" />
			</Tooltip.Root>
		</div>
	{/each}
</div>
