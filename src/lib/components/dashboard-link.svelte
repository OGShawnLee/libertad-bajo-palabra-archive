<script lang="ts">
	import { CircleDot } from "lucide-svelte";
	import { page } from "$app/stores";
	import { useClassNameResolver } from "malachite-ui/hooks";

	export let href: string;
	export let title: string;
	export let variant: "header" | "dialog";

	$: isActive = $page.url.pathname === href;

	const getClassForLinkHeader = useClassNameResolver<"ACTIVE">({
		base: "h-9 px-4 grid-center outline-none rounded-0.75 focus:ring-2",
		active: {
			on: "text-blue-600 hover:bg-blue-100/35 focus:ring-blue-600",
			off: "text-neutral-400 hover:text-black focus:ring-black hover:bg-neutral-100"
		}
	});
	const getClassForLinkDialog = useClassNameResolver<"ACTIVE">({
		base: "h-16 flex items-center justify-between outline-none border-t-2 border-slate-600 uppercase text-lg font-roboto",
		active: {
			on: "text-blue-300 font-black focus:text-blue-100",
			off: "text-neutral-300 font-medium focus:text-neutral-100"
		}
	});
</script>

{#if variant === "header"}
	<a class={getClassForLinkHeader({ isActive })} {href} aria-current={isActive}>
		{title}
	</a>
{:else}
	<a class={getClassForLinkDialog({ isActive })} {href} aria-current={isActive}>
		<span> {title} </span>
		{#if isActive}
			<CircleDot class="transform rotate-270" />
		{/if}
	</a>
{/if}
