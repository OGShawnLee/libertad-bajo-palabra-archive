<script>
	import SiteMenuLink from '../site-menu-link.svelte';
	import { UserState } from '$lib/state';

	export let square = false;

	const user = UserState.getContext();
</script>

<SiteMenuLink
	href={$user ? '/auth/sign-out' : '/auth/sign-in'}
	icon={$user ? 'bxs-log-out-circle' : 'bxs-log-in-circle'}
	label={$user ? 'Cerrar Sesión' : 'Iniciar Sesión'}
	{square}
	on:click
/>
