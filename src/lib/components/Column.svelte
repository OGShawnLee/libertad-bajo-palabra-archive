<script lang="ts">
	import Image from './Image.svelte';
	import Time from './Time.svelte';
	import { Category } from './Category';
	import { Icon } from './Icon';

	export let variant: 'large' | 'medium' | 'small' | 'smallest';
	export let loading = false;
</script>

{#if variant === 'large'}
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
				<h3
					class="text-2xl sm:text-base lg:text-3xl text-summit-light dark:text-summit font-semibold"
				>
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

{#if variant === 'medium'}
	<article class="grid gap-4">
		<Image
			variant="image"
			src="https://libertadbajopalabra.com/wp-content/uploads/2024/07/dgo-690x460.jpg"
		/>
		<div class="grid gap-3">
			<div>
				<Category.Root variant="column" label="Viernes Contemporaneo" />
				<h3
					class="text-3xl lg:text-2xl xl:text-3xl text-summit-light dark:text-summit font-semibold"
				>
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
	{#if loading}
		<div class="w-full grid gap-4 animate-pulse">
			<div class="bg-button-light dark:bg-button aspect-3/2"></div>
			<div class="grid gap-3">
				<div class="h-3 w-36 bg-column-light/35 dark:bg-column/35"></div>
				<div class="grid gap-4">
					<div class="grid gap-2.5">
						<div class="grid gap-2">
							<div class="h-4 bg-button-light dark:bg-button"></div>
							<div class="h-4 bg-button-light dark:bg-button"></div>
							<div class="h-4 w-1/2 bg-button-light dark:bg-button"></div>
						</div>
						<Category.Group>
							<div class="h-2.5 w-10 bg-accent-light/35 dark:bg-accent/35"></div>
							<div class="h-2.5 w-10 bg-marque-light/35 dark:bg-marque/35"></div>
						</Category.Group>
					</div>
					<div class="flex gap-2">
						<div class="h-3 w-6 bg-button-light dark:bg-button"></div>
						<div class="h-3 w-32 bg-button-light dark:bg-button"></div>
					</div>
					<Icon.Group>
						<Category.Group>
							<div class="size-3 bg-button-light dark:bg-button"></div>
							<h-2 class="h-3 w-16 bg-button-light dark:bg-button"></h-2>
						</Category.Group>
						<Category.Group>
							<div class="size-3 bg-button-light dark:bg-button"></div>
							<h-2 class="h-3 w-16 bg-button-light dark:bg-button"></h-2>
						</Category.Group>
					</Icon.Group>
				</div>
			</div>
		</div>
	{:else}
		<article class="grid gap-4">
			<Image
				variant="image"
				src="https://libertadbajopalabra.com/wp-content/uploads/2024/07/dgo-690x460.jpg"
			/>
			<div class="grid gap-3">
				<div>
					<Category.Root variant="column" label="Viernes Contemporaneo" />
					<h3 class="text-lg text-summit-light dark:text-summit font-semibold">
						<a href="/column" class="link">
							Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños,
							uno el 25 de julio y otro el 25 de octubre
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
{/if}

{#if variant === 'smallest'}
	<article class="grid gap-4">
		<div class="grid gap-3">
			<div>
				<Category.Root variant="column" label="Viernes Contemporaneo" size="text-sm" />
				<h3
					class="text-lg sm:text-base md:text-base lg:text-lg text-summit-light dark:text-summit font-semibold"
				>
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
