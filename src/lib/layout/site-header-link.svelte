<script lang="ts">
	import { page } from '$app/stores';

	export let href: string;
	export let text: string;

	$: isActive = $page.url.pathname === href;
</script>

<a 
  class="min-w-max link {isActive ? 'text-accent-light dark:text-accent' : ''}" 
  {href}
>
  {text}
</a>
