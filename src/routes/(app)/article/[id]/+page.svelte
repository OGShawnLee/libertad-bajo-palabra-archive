<script>
	import { PencilRuler } from 'lucide-svelte';
	import { formatter } from '$lib';

	export let data;
</script>

<svelte:head>
	<title>{data.article.title} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-6 sm:max-w-2xl mx-auto">
	<header class="px-4 grid gap-3">
		<h1 class="font-bold text-black text-4xl">
			{data.article.title}
		</h1>
		<div class="flex flex-wrap gap-x-3 gap-y-0">
			<time class="time" datetime={data.article.created_at.toISOString()}>
				Publicado el {formatter.format(data.article.created_at)}
			</time>
			{#if data.article.updated_at}
				<time class="time" datetime={data.article.updated_at.toISOString()}>
					Actualizado el {formatter.format(data.article.updated_at)}
				</time>
			{/if}
		</div>
	</header>
	<figure class="relative grid gap-3">
		<img
			class="w-full aspect-ratio-auto object-cover object-center rounded-lg"
			src={data.article.image_url}
			alt={data.article.image_url}
		/>
		<figcaption class="px-4 font-tinos text-sm">
			<span>
				{data.article.image_description}
			</span>
			<span class="uppercase" aria-hidden>
				{data.article.image_src}
			</span>
		</figcaption>
		<a
			class="absolute top-3 right-3 h-12 px-8 flex items-center gap-3 outline-none border-2 border-transparent rounded-lg shadow-lg bg-white/75 backdrop-filter backdrop-blur-sm text-neutral-600 focus:(border-blue-600 text-blue-600 ring-1 ring-white) hover:text-blue-600"
			href="/dashboard/article/edit/{data.article.id}"
			aria-label="Editar Articulo"
			title="Editar Articulo"
		>
    <span class="uppercase font-medium">
      Editar Articulo
    </span>
			<PencilRuler />
		</a>
	</figure>
	<p class="px-4 whitespace-pre-wrap font-tinos sm:text-lg text-neutral-800">
		{data.article.content}
	</p>
</main>
