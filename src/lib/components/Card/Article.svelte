<script lang="ts">
	import type { Article } from '@interfaces';
	import Image from '@components/Image.svelte';
	import Paragraph from '@components/Text/Paragraph.svelte';
	import Time from '@components/Time.svelte';
	import { Category } from '@components/Category';
	import { Icon } from '@components/Icon';

	export let variant: 'large' | 'medium' | 'small' | 'smallest';
	export let preview = false;
	export let article: Omit<
		Article,
		'author' | 'content' | 'draft' | 'image_key' | 'image_src' | 'is_featured'
	> = {
		id: '1',
		title:
			'El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso',
		geographic_reach: 'NATIONAL',
		topics: ['POLITICS'],
		created_at: new Date('2024-07-19'),
		image_label: 'PLACEHOLDER',
		image_url: 'https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg'
	};

	article.id ??= '1';
	article.title ??= 'El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso';
	article.geographic_reach ??= 'NATIONAL';
	article.topics ??= ['POLITICS'];
	article.created_at ??= new Date('2024-07-19');
	article.image_label ??= 'PLACEHOLDER';
	article.image_url ??= 'https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg';

	export let loading = false;
</script>

{#if variant === 'large'}
	<article class="grid gap-3">
		<Image variant="image" />
		<div class="px-4 grid gap-3">
			<div>
				<Category.Collection bigger reach={article.geographic_reach} topics={article.topics} />
				<header>
					<h2 class="heading heading--card text-3xl">
						<a href={article.id === '1' ? '/article' : '/article/' + article.id} class="link">
							{article.title}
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
				<Time variant="relative" created_at={article.created_at} />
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
			<Image variant="image" src={article.image_url} caption={article.image_label} />
			<div class="px-4 grid gap-3">
				<div>
					<Category.Collection reach={article.geographic_reach} topics={article.topics} />
					<header>
						<h2 class="heading heading--card text-lg">
							<a href={article.id === '1' ? '/article' : '/article/' + article.id} class="link">
								{article.title}
							</a>
						</h2>
					</header>
				</div>
				<Icon.Group>
					<Time variant="relative" created_at={article.created_at} />
					{#if article.updated_at}
						<Time variant="relative" updated_at={article.updated_at} />
					{:else}
						<Time reading={5} />
					{/if}
				</Icon.Group>
			</div>
		</article>
	{/if}
{/if}

{#if variant === 'smallest'}
	<article class="grid gap-3">
		<div class="px-4 grid gap-3">
			<div>
				<Category.Collection reach={article.geographic_reach} topics={article.topics} />
				<header>
					<h2 class="heading heading--card">
						<a href={article.id === '1' ? '/article' : '/article/' + article.id} class="link">
							{article.title}
						</a>
					</h2>
				</header>
			</div>
			<Icon.Group>
				<Time variant="relative" created_at={article.created_at} />
				<Time reading={5} />
			</Icon.Group>
		</div>
	</article>
{/if}
