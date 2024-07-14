<script lang="ts">
	import Select from '$lib/components/Core/Select.svelte';

	export let variant: 'geographic-reach' | 'categories';
</script>

{#if variant === 'geographic-reach'}
	{@const items = [
		{ value: 'INTERNATIONAL', label: 'Internacional' },
		{ value: 'NATIONAL', label: 'Nacional' },
		{ value: 'STATAL', label: 'Estatal' },
		{ value: 'LOCAL', label: 'Local' },
		{ value: 'ANY', label: 'Cualquiera' }
	]}
	<Select
		label="Alcance Geográfico"
		placeholder="Alcance Geográfico"
		{items}
		selected={items[items.findIndex((item) => item.value === 'ANY')]}
		multiple={false}
		icon="bxs-map"
	/>
{/if}

{#if variant === 'geographic-reach'}
	{@const items = [
		{ value: 'SCIENCE', label: 'Ciencia' },
		{ value: 'CRIME', label: 'Crimen' },
		{ value: 'CULTURE', label: 'Cultura' },
		{ value: 'SPORTS', label: 'Deportes' },
		{ value: 'ECONOMY', label: 'Economía' },
		{ value: 'ENTERNTAINMENT', label: 'Entretenimiento' },
		{ value: 'ENVIRONMENT', label: 'Medio Ambiente' },
		{ value: 'PRESS_RELEASE', label: 'Comunicados' },
		{ value: 'POLITICS', label: 'Política' },
		{ value: 'HEALTH', label: 'Salud' },
		{ value: 'SOCIEDAD', label: 'Sociedad' },
		{ value: 'TECH', label: 'Tecnología' },
		{ value: 'ANY', label: 'Cualquiera' }
	]}
	<Select
		label="Categorías"
		placeholder="Categorías"
		{items}
		selected={items[items.findIndex((item) => item.value === 'ANY')]}
		multiple
		icon="bxs-category"
	/>
{/if}
