<script lang="ts">
	import Avatar from './Avatar.svelte';
	import DisplayName from './DisplayName.svelte';
  import { Icon } from "../Icon"
	import { formatter } from '$lib';
	import { Button } from '../Button';

	export let author = { name: 'Luis Donaldo Ortiz García', display_name: 'SnakeGuitar' };

  const last_connection = new Date();
</script>

<article class="flex items-center justify-between">
  <header class="flex items-center gap-2">
    <Avatar size="size-24" />
		<div>
			<h3 class="text-lg font-medium text-summit-light dark:text-summit">
				{author.name}
			</h3>
			<DisplayName size="text-base" display_name={author.display_name} />
      <div class="flex items-center gap-1.5 text-lesser">
				<i class="bx bxs-calendar"></i>
        <time class="text-sm" datetime={last_connection.toISOString()}>
          {formatter.format(last_connection)}
        </time>
      </div>
		</div>
	</header>
</article>
