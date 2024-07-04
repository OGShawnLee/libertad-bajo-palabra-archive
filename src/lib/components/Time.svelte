<script lang="ts">
	import type { ComponentType } from 'svelte';
	import type { Icon } from 'lucide-svelte';

	const formatter = new Intl.DateTimeFormat('es-MX', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour12: false,
		hour: '2-digit',
		minute: '2-digit',
	});

	export let time: Date;
	export let icon: ComponentType<Icon>;
  export let label: "Publicado" | "Actualizado" = "Publicado";
	export let small = false;
</script>

<time class="flex items-center gap-2" datetime={time.toISOString()}>
	<svelte:component this={icon} size={small ? 18 : 20} />
	<span class="text-text-color-side-light dark:text-text-color-side" class:text-sm={small}>
		{#if small}
			<span class="sr-only">{label}</span>
			{formatter.format(time)}
		{:else}	
			{label}: {formatter.format(time)}
		{/if}
	</span>
</time>
