<script lang="ts">
	import { Icon } from '$lib/components/Icon';

	export let variant: 'relative' | 'absolute' | 'reading-time' | 'join-time';
	export let size: 'lg' | 'sm' = 'sm';
	export let label: 'Publicado' | 'Actualizado' = 'Publicado';
	export let icon: 'bxs-calendar' | 'bxs-calendar-edit' = 'bxs-calendar';

  const isLarge = size === "lg";
</script>

<Icon.Root>
	{#if variant === 'relative'}
		<Icon.Icon icon="bxs-time" size={isLarge ? 'text-2xl' : 'text-sm'} />
		<time class={isLarge ? 'text-base' : 'text-xs'} datetime=""> Hace 3 horas </time>
	{/if}
	{#if variant === 'absolute'}
		<Icon.Icon {icon} size={isLarge ? 'text-xl' : 'text-lg'} />
		<time class={isLarge ? 'text-base' : 'text-sm'} datetime="">
			<span class="hidden sm:inline">
				{label} - 
			</span>
			26/06/2024, 23:01
		</time>
	{/if}
	{#if variant === 'reading-time'}
		<Icon.Icon icon="bxs-book-reader" size={isLarge ? 'text-2xl' : 'text-lg'} />
		<span class={isLarge ? 'text-base' : 'text-xs'}>
			{isLarge ? '5 minutos de lectura' : '5 minutos de lectura'}
		</span>
	{/if}
	{#if variant === 'join-time'}
		<Icon.Icon icon="bxs-calendar" size="text-base" />
		<p>Se unió el <time datetime="">14 de junio del 2024</time></p>
	{/if}
</Icon.Root>
