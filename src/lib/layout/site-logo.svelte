<script lang="ts">
	export let variant: 'dashboard' | 'main' | 'inline';
</script>

{#if variant === 'main' || variant === 'dashboard'}
	<a href={variant === 'dashboard' ? '/dashboard' : '/'} on:click>
		<div class="flex items-center gap-2 uppercase">
			<span class="text-2xl font-extrabold text-summit-light dark:text-summit">LBP</span>
			<span class="text-3xl text-button-light dark:text-button" aria-hidden>|</span>
			<span
				class="text-2xl text-marque-light dark:text-marque tracking-tight"
			>
				{variant == 'main' ? 'Noticias' : 'Dashboard'}
			</span>
		</div>
	</a>
{/if}

{#if variant === 'inline'}
	<div class="flex items-center gap-2 uppercase">
		<span class="text-2xl sm:text-3xl font-extrabold text-summit-light dark:text-summit">LBP</span>
		<span class="text-3xl sm:text-4xl text-button-light dark:text-button" aria-hidden>|</span>
		<span class="text-2xl sm:text-3xl text-marque-light dark:text-marque tracking-tight">
			Noticias
		</span>
	</div>
{/if}
