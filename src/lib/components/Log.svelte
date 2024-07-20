<script lang="ts">
	import type { Action, Draft, Log } from '$lib/interfaces';
	import { Icon } from './Icon';

	export let action: Action;
	export let article: Pick<Draft, 'id'> | null;
	export let created_at: Date;

	const formatter = new Intl.DateTimeFormat('es-MX', {
		year: 'numeric',
		hour12: true,
		hour: '2-digit',
		minute: '2-digit',
		month: '2-digit',
		day: '2-digit'
	});

	const icon: Record<Action, string> = {
		ADD: 'bxs-file',
		MUTATE: 'bxs-cog',
		REMOVE: 'bxs-trash'
	};
	const actionLabel = {
		ADD: 'creado',
		MUTATE: 'modificado',
		REMOVE: 'eliminado'
	};
</script>

<article class="flex items-center gap-4">
	<i class="bx {icon[action]} text-5xl"></i>
	<div>
		<h3 class="font-cabinet">
			Ha
			<strong class="uppercase">
				{actionLabel[action]}
			</strong>
			un
			{#if article}
				<a class="link font-medium underline" href="/dashboard/{article.id}/editor"> borrador </a>
			{:else}
				<span class="font-medium">borrador</span>
			{/if}
		</h3>
		<Icon.Root>
			<Icon.Icon icon="bx-calendar" size="text-base" />
			<time class="text-sm text-lesser-light dark:text-lesser" datetime={created_at.toISOString()}>
				{formatter.format(created_at)}
			</time>
		</Icon.Root>
	</div>
</article>
