<script lang="ts">
	import Avatar from './Avatar.svelte';
	import DisplayName from './DisplayName.svelte';
	import { Button } from '../Button';
	import { UserState } from '$lib/state';

	const user = UserState.getContext();

	export let variant: 'mobile' | 'desktop' = 'mobile';
</script>

{#if $user}
	{#if variant === 'desktop'}
		<a class="flex justify-between gap-4" href="/profile/{$user.display_name}" on:click>
			<Avatar size="size-10" />
		</a>
	{/if}

	{#if variant === 'mobile'}
		<a class="py-4 flex justify-between outline-none" href="/profile/{$user.display_name}" on:click>
			<div class="grid">
				<span class="font-medium text-lg text-summit-light dark:text-summit">
					{$user.name}
				</span>
				<DisplayName link={false} display_name={$user.display_name} />
			</div>
			<Avatar size="size-12" />
		</a>
	{/if}
{/if}
