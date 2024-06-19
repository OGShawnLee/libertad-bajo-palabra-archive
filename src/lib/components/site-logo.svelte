<script lang="ts">
	export let variant: "main" | "dashboard" | "dashboard-mobile-menu";
</script>

{#if variant === "main"}
	<a class="uppercase text-2xl text-black font-roboto tracking-widest" href="/">
		<span class="font-black"> LBP </span>
		<span class="text-neutral-600"> | </span>
		<span class="text-blue-600"> Noticias </span>
	</a>
{:else if variant === "dashboard"}
	<a class="uppercase text-2xl text-black font-roboto tracking-widest" href="/">
		<span class="font-black"> LBP </span>
		<span class="text-neutral-600"> | </span>
		<span class="text-blue-600"> Dashboard </span>
	</a>
{:else}
	<span class="uppercase text-2xl text-white font-roboto tracking-widest">
		<span class="font-black"> LBP </span>
		<span class="text-slate-300"> | </span>
		<span class="text-blue-300"> Dashboard </span>
	</span>
{/if}
