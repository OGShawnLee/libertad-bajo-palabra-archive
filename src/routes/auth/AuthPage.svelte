<script lang="ts">
	import AuthFormFooter from './AuthFormFooter.svelte';
  import { X } from 'lucide-svelte';
	import { Logo } from '$lib/layout';

  export let variant: 'sign-in' | 'sign-up' = 'sign-up';
</script>

<div class="col-span-4">
	<img
		src="https://images.freeimages.com/images/large-previews/37c/florianska-street-1421941.jpg"
		alt="Acceder"
		class="w-full h-full object-cover"
	/>
</div>
<div class="col-span-8">
	<header
		class="h-20 px-8 flex items-center justify-between border-b-3 border-orange-300 font-inter"
	>
		<h1 class="font-medium text-xl">
      {variant == 'sign-in' ? 'Acceda a' : 'Unase a'} <Logo />
		</h1>
		<a class="button-square" href="/">
			<X/>
		</a>
	</header>
  <slot className="p-8 flex flex-col gap-3" {AuthFormFooter} />
</div>
