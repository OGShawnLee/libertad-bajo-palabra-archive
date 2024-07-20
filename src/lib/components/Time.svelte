<script lang="ts">
	import { Icon } from './Icon';
	import { f, formatter } from '$lib';

	function getRelativeDate(date: Date) {
		const now = new Date();
		const diff = now.getTime() - date.getTime();
		const seconds = Math.floor(diff / 1000);
		const minutes = Math.floor(seconds / 60);
		const hours = Math.floor(minutes / 60);
		const days = Math.floor(hours / 24);
		const months = Math.floor(days / 30);
		const years = Math.floor(months / 12);

		if (years > 0) {
			return f('Hace {0} año{1}', years, years > 1 ? 's' : '');
		} else if (months > 0) {
			return f('Hace {0} mes{1}', months, months > 1 ? 'es' : '');
		} else if (days > 0) {
			return f('Hace {0} día{1}', days, days > 1 ? 's' : '');
		} else if (hours > 0) {
			return f('Hace {0} hora{1}', hours, hours > 1 ? 's' : '');
		} else if (minutes > 0) {
			return f('Hace {0} minuto{1}', minutes, minutes > 1 ? 's' : '');
		} else {
			return f('Hace {0} segundo{1}', seconds, seconds > 1 ? 's' : '');
		}
	}

	export let created_at: Date | null = null;
	export let updated_at: Date | null = null;
	export let joined_at: Date | null = null;
	export let variant: 'absolute' | 'relative' = 'absolute';
	export let reading = 0;
</script>

{#if joined_at}
	<Icon.Root>
		<Icon.Icon icon="bx-calendar-plus" size="text-base" />
		<time class="text-as-lesser" datetime={joined_at.toISOString()}>
			Se unió el {variant === 'absolute' ? formatter.format(joined_at) : getRelativeDate(joined_at)}
		</time>
	</Icon.Root>
{:else if reading}
	<Icon.Root>
		<Icon.Icon icon="bx-book-reader" size="text-base" />
		<span class="text-as-lesser">
			{reading} minutos
		</span>
	</Icon.Root>
{:else if created_at && updated_at}
	<Icon.Group>
		<svelte:self {variant} {created_at} />
		<svelte:self {variant} {updated_at} />
	</Icon.Group>
{:else}
	{#if created_at}
		<Icon.Root>
			<Icon.Icon icon={variant === 'absolute' ? 'bx-calendar' : 'bx-time'} size="text-base" />
			<time class="text-as-lesser" datetime={created_at.toISOString()}>
				{variant === 'absolute' ? formatter.format(created_at) : getRelativeDate(created_at)}
			</time>
		</Icon.Root>
	{/if}
	{#if updated_at}
		<Icon.Root>
			<Icon.Icon icon={variant === 'absolute' ? 'bx-calendar-edit' : 'bx-time'} size="text-base" />
			<time class="text-as-lesser" datetime={updated_at.toISOString()}>
				{variant === 'absolute' ? formatter.format(updated_at) : getRelativeDate(updated_at)}
			</time>
		</Icon.Root>
	{/if}
{/if}
