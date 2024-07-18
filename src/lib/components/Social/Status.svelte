<script lang="ts">
	import Avatar from './Avatar.svelte';
	import DisplayName from './DisplayName.svelte';
	import { UserState } from '$lib/state';

	const user = UserState.getContext();
</script>

{#if $user}
	<a class="py-4 flex justify-between outline-none" href="/profile" on:click>
		<div class="grid">
			<span class="font-medium text-lg text-summit-light dark:text-summit">
				{$user.email}
			</span>
			<DisplayName link={false} display_name={$user.email} />
		</div>
		<Avatar size="size-12" />
	</a>
{/if}
