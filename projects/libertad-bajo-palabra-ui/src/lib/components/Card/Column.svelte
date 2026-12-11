<script lang="ts">
	import Image from '../Image.svelte';
	import Time from '../Time.svelte';
	import { Category } from '../Category';
	import { Icon } from '../Icon';

	export let variant: 'large' | 'medium' | 'small' | 'smallest';
	export let loading = false;
	export let column = 'Viernes Contemporaneo';
</script>

{#if variant === 'large'}
	<article class="grid items-start gap-y-4 sm:grid-cols-12">
		<div class="col-span-6">
			<Image
				variant="image"
				src="https://utfs.io/f/7ec16c2d-24b5-4d54-bea9-8049cc56011a-utk47a.jpeg"
			/>
		</div>
		<div class="col-span-6 px-4 grid gap-3">
			<div>
				<Category.Column {column} size="medium" />
				<h3 class="heading heading--card text-2xl sm:text-base lg:text-3xl">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Collection bigger reach={'NATIONAL'} topics={['SOCIETY']} />
			</div>
			<span>
				<span class="text-sm">Por</span>
				<a href="/profile" class="link text-sm text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" created_at={new Date('2024-07-19')} />
				<Time reading={8} />
			</Icon.Group>
		</div>
	</article>
{/if}

{#if variant === 'medium'}
	<article class="grid gap-4">
		<Image
			variant="image"
			src="https://utfs.io/f/7ec16c2d-24b5-4d54-bea9-8049cc56011a-utk47a.jpeg"
		/>
		<div class="px-4 grid gap-3">
			<div>
				<Category.Column {column} size="medium" />
				<h3 class="heading heading--card text-3xl lg:text-2xl xl:text-3xl">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Collection bigger reach={'NATIONAL'} topics={['SOCIETY']} />
			</div>
			<span>
				<span class="text-sm">Por</span>
				<a href="/profile" class="link text-sm text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" created_at={new Date('2024-07-19')} />
				<Time reading={8} />
			</Icon.Group>
		</div>
	</article>
{/if}

{#if variant === 'small'}
	{#if loading}
		<div class="w-full grid gap-4 animate-pulse">
			<div class="bg-button-light dark:bg-button aspect-3/2"></div>
			<div class="grid gap-3">
				<Category.Column loading />
				<div class="px-4 grid gap-4">
					<div class="grid gap-2.5">
						<div class="grid gap-2">
							<div class="h-4 bg-button-light dark:bg-button"></div>
							<div class="h-4 bg-button-light dark:bg-button"></div>
							<div class="h-4 w-1/2 bg-button-light dark:bg-button"></div>
						</div>
						<Category.Collection loading />
					</div>
					<div class="flex gap-2">
						<div class="h-3 w-6 bg-button-light dark:bg-button"></div>
						<div class="h-3 w-32 bg-button-light dark:bg-button"></div>
					</div>
					<Icon.Group>
						<Category.Group>
							<div class="size-3 bg-button-light dark:bg-button"></div>
							<div class="h-3 w-16 bg-button-light dark:bg-button"></div>
						</Category.Group>
						<Category.Group>
							<div class="size-3 bg-button-light dark:bg-button"></div>
							<div class="h-3 w-16 bg-button-light dark:bg-button"></div>
						</Category.Group>
					</Icon.Group>
				</div>
			</div>
		</div>
	{:else}
		<article class="grid gap-4">
			<Image
				variant="image"
				src="https://utfs.io/f/7ec16c2d-24b5-4d54-bea9-8049cc56011a-utk47a.jpeg"
			/>
			<div class="px-4 grid gap-3">
				<div>
					<Category.Column {column} />
					<h3 class="heading heading--card text-lg">
						<a href="/column" class="link">
							Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños,
							uno el 25 de julio y otro el 25 de octubre
						</a>
					</h3>
					<Category.Collection reach={'NATIONAL'} topics={['SOCIETY']} />
				</div>
				<span>
					<span class="text-sm">Por</span>
					<a href="/profile" class="link text-sm text-summit-light dark:text-summit font-medium">
						Luis Donaldo Ortiz García
					</a>
				</span>
				<Icon.Group>
					<Time variant="relative" created_at={new Date('2024-07-19')} />
					<Time reading={8} />
				</Icon.Group>
			</div>
		</article>
	{/if}
{/if}

{#if variant === 'smallest'}
	<article class="px-4 grid gap-4">
		<div class="grid gap-3">
			<div>
				<Category.Column {column} />
				<h3 class="heading heading--card text-lg sm:text-base md:text-base lg:text-lg">
					<a href="/column" class="link">
						Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno
						el 25 de julio y otro el 25 de octubre
					</a>
				</h3>
				<Category.Collection reach={'NATIONAL'} topics={['SOCIETY']} />
			</div>
			<span class="text-sm">
				<span class="text-sm">Por</span>
				<a href="/profile" class="link text-sm text-summit-light dark:text-summit font-medium">
					Luis Donaldo Ortiz García
				</a>
			</span>
			<Icon.Group>
				<Time variant="relative" created_at={new Date('2024-07-19')} />
				<Time reading={8} />
			</Icon.Group>
		</div>
	</article>
{/if}
