<script lang="ts">
	export let variant: "dashboard" | "main" | "inline";
</script>

{#if variant === "main" || variant === "dashboard"}
	<a href={variant === "dashboard" ? "/dashboard" : "/"} on:click>
		<span class="font-black text-2xl text-summit-light dark:text-summit">LBP</span>
		<span class="text-3xl text-button-light dark:text-button">|</span>
		<span class="uppercase font-light text-2xl text-marque-light dark:text-marque tracking-widest">
			{variant === "main" ? "Noticias" : "Dashboard"}
		</span>
	</a>
{/if}
