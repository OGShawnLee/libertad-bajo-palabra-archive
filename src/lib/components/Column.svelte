<script lang="ts">
	import Image from '$lib/components/Image.svelte';
	import { Category } from './Category';
	import { Icon } from './Icon';
	import Time from './Time.svelte';

	export let variant: 'medium' | "medium-column" | 'small';
</script>

{#if variant === 'medium'}
	<article class="grid items-start gap-4 sm:grid-cols-12">
		<div class="col-span-6">
			<Image
				variant="image"
				src="https://libertadbajopalabra.com/wp-content/uploads/2024/07/dgo-690x460.jpg"
			/>
		</div>
		<div class="col-span-6 grid gap-3">
			<div>
				<Category.Root variant="column" label="Viernes Contemporaneo" />
				<h3 class="text-2xl sm:text-base lg:text-3xl text-summit-light dark:text-summit font-semibold">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Group>
					<Category.Root variant="geographic-reach" label="Nacional" size="text-sm" />
					<Category.Root variant="category" label={'Sociedad'} size="text-sm" />
				</Category.Group>
			</div>
			<span>
				<span>Por</span>
				<a href="/profile" class="link text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" size="lg" />
				<Time variant="reading-time" size="lg" />
			</Icon.Group>
		</div>
	</article>
{/if}

{#if variant === 'medium-column'}
	<article class="grid gap-4">
			<Image
				variant="image"
				src="https://libertadbajopalabra.com/wp-content/uploads/2024/07/dgo-690x460.jpg"
			/>
		<div class="grid gap-3">
			<div>
				<Category.Root variant="column" label="Viernes Contemporaneo" />
				<h3 class="text-2xl sm:text-base lg:text-3xl text-summit-light dark:text-summit font-semibold">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Group>
					<Category.Root variant="geographic-reach" label="Nacional" size="text-sm" />
					<Category.Root variant="category" label={'Sociedad'} size="text-sm" />
				</Category.Group>
			</div>
			<span>
				<span>Por</span>
				<a href="/profile" class="link text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" size="lg" />
				<Time variant="reading-time" size="lg" />
			</Icon.Group>
		</div>
	</article>
{/if}

{#if variant === 'small'}
	<article class="grid gap-4">
		<div class="grid gap-3">
			<div>
				<Category.Root variant="column" label="Viernes Contemporaneo" size="text-sm" />
				<h3 class="text-lg sm:text-base md:text-base lg:text-lg text-summit-light dark:text-summit font-semibold">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Group>
					<Category.Root variant="geographic-reach" label="Nacional" size="text-xs" />
					<Category.Root variant="category" label={'Sociedad'} size="text-xs" />
				</Category.Group>
			</div>
			<span class="text-sm">
				<span>Por</span>
				<a href="/profile" class="link text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" size="sm" />
				<Time variant="reading-time" size="sm" />
			</Icon.Group>
		</div>
	</article>
{/if}
