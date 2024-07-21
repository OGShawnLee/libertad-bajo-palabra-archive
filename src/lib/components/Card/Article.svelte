<script lang="ts">
	import type { GEOReach, Topic } from '$lib/interfaces';
	import Image from '$lib/components/Image.svelte';
	import Paragraph from '$lib/components/Text/Paragraph.svelte';
	import Time from '$lib/components/Time.svelte';
	import { Category } from '$lib/components/Category';
	import { Icon } from '$lib/components/Icon';

	export let variant: 'large' | 'medium' | 'small' | 'smallest';
	export let preview = false;
	export let article = {
		'geographic-reach': 'NATIONAL',
		topics: ['POLITICS']
	} as { 'geographic-reach': GEOReach; topics: Topic[] };
	export let loading = false;
</script>

{#if variant === 'large'}
	<article class="grid gap-3">
		<Image variant="image" />
		<div class="px-4 grid gap-3">
			<div>
				<Category.Collection bigger reach={article['geographic-reach']} topics={article.topics} />
				<header>
					<h2 class="heading heading--card text-3xl">
						<a href="/article" class="link">
							El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el
							PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
						</a>
					</h2>
				</header>
			</div>
			{#if preview}
				<Paragraph>
					«No se trata de una ruptura, me despido en los mejores términos. Agradezco, en especial, a
					los militantes y dirigentes del PRD, partido en el que me tocó participar desde su
					fundación, del cual fui dirigente y en el que milité durante estos últimos 23 años. Tengo
					en el PRD muchos amigos que en todo momento me dieron su confianza y respaldo y, en
					correspondencia, considero que les di lo mejor de mí y los representé con entrega y
					dignidad. Estamos a mano y en paz»
				</Paragraph>
			{/if}
			<Icon.Group>
				<Time variant="relative" created_at={new Date('2024-07-19')} />
				<Time reading={5} />
			</Icon.Group>
		</div>
	</article>
{/if}

{#if variant === 'medium'}
	{#if loading}
		<div class="w-full grid gap-4 animate-pulse">
			<div class="bg-button-light dark:bg-button aspect-3/2"></div>
			<div class="px-4 grid gap-3">
				<Category.Collection loading />
				<div class="grid gap-4">
					<div class="grid gap-2">
						<div class="h-4 bg-button-light dark:bg-button"></div>
						<div class="h-4 bg-button-light dark:bg-button"></div>
						<div class="h-4 w-1/2 bg-button-light dark:bg-button"></div>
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
		<article class="grid gap-3">
			<Image variant="image" />
			<div class="px-4 grid gap-3">
				<div>
					<Category.Collection reach={article['geographic-reach']} topics={article.topics} />
					<header>
						<h2 class="heading heading--card text-lg">
							<a href="/article" class="link">
								El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el
								PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
							</a>
						</h2>
					</header>
				</div>
				<Icon.Group>
					<Time variant="relative" created_at={new Date('2024-07-19')} />
					<Time reading={5} />
				</Icon.Group>
			</div>
		</article>
	{/if}
{/if}

{#if variant === 'smallest'}
	<article class="grid gap-3">
		<div class="px-4 grid gap-3">
			<div>
				<Category.Collection reach={article['geographic-reach']} topics={article.topics} />
				<header>
					<h2 class="heading heading--card">
						<a href="/article" class="link">
							El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el
							PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
						</a>
					</h2>
				</header>
			</div>
			<Icon.Group>
				<Time variant="relative" created_at={new Date('2024-07-19')} />
				<Time reading={5} />
			</Icon.Group>
		</div>
	</article>
{/if}
