<script lang="ts">
	import { Icon } from '$lib/components/Icon';

	export let variant: 'relative' | 'absolute' | 'reading-time' | 'join-time';
	export let size: 'lg' | 'sm' = 'sm';
	export let label: 'Publicado' | 'Actualizado' = 'Publicado';
	export let icon: 'bxs-calendar' | 'bxs-calendar-edit' = 'bxs-calendar';
	export let duration = 5;
	export let date: Date;

	const isLarge = size === 'lg';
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
			{duration} min de lectura
		</span>
	{/if}
	{#if variant === 'join-time'}
		{@const formatter = new Intl.DateTimeFormat('es-ES', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		})}
		<Icon.Icon icon="bxs-calendar" size="text-base" />
		<p>Se unió el <time datetime={date.toISOString()}>{formatter.format(date)}</time></p>
	{/if}
</Icon.Root>
