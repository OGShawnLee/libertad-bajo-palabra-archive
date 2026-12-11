<script lang="ts">
	import { Icon } from '@components/Icon';

	export let variant: 'twitter' | 'github' | 'linkedin';
	export let smaller = false;
</script>

{#if variant === 'twitter'}
	<div class="icon-group" class:text-lesser={smaller}>
		<Icon.Boxicon icon="bxl-twitter" size={smaller ? "smallest" : "small"} />
		<a href="/profile" class="link {smaller ? "text-xs" : "text-sm"}">@SnakeGuitar</a>
  </div>
{/if}
	
{#if variant === 'github'}
	<div class="icon-group" class:text-lesser={smaller}>
		<Icon.Boxicon icon="bxl-github" size={smaller ? "smallest" : "small"} />
		<a href="/profile" class="link {smaller ? "text-xs" : "text-sm"}">@SnakeGuitar</a>
  </div>
{/if}
	
{#if variant === 'linkedin'}
	<div class="icon-group" class:text-lesser={smaller}>
		<Icon.Boxicon icon="bxl-linkedin-square" size={smaller ? "smallest" : "small"} />
		<a href="/profile" class="link {smaller ? "text-xs" : "text-sm"}">Luis Donaldo Ortiz García</a>
  </div>
{/if}
