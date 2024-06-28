<script lang="ts">
	import Section from './landing-geo-section.svelte';

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-8">
	<section class="grid-gap-4">
		<h1 class="sr-only">LBP Noticias</h1>
		<header class="flex items-center justify-between">
			<h2 class="uppercase font-roboto text-black text-xl tracking-tight">Avenida Principal</h2>
			<a class="button-link-blue grid place-content-center" href="/articles/"> Ver más </a>
		</header>
		<div class="flex flex-col gap-8 lg:(grid grid-cols-12)">
			<div class="lg:col-span-6">
				<article class="flex flex-col gap-4">
					<img
						class="md:col-span-6"
						src={data.featured[0].image_url}
						alt={data.featured[0].image_description}
					/>
					<div class="flex flex-col gap-4 md:col-span-6">
						<h3 class="px-2 font-bold text-black text-xl md:text-3xl">
							<a class="link-dark" href="/article/{data.featured[0].id}">
								{data.featured[0].title}
							</a>
						</h3>
						<p class="px-2 whitespace-pre-wrap font-tinos text-neutral-800 text-sm md:text-lg">
							{data.featured[0].content.slice(0, 256) + '...'}
						</p>
					</div>
				</article>
			</div>
			<div class="flex flex-col gap-6 md:(grid grid-cols-2) lg:(col-span-3 flex)">
				<article class="grid grid-cols-12 gap-2 md:(flex flex-col)">
					<img
						class="col-span-5"
						src={data.featured[1].image_url}
						alt={data.featured[1].image_description}
					/>
					<h3 class="col-span-7 font-bold text-black md:text-xl lg:px-2">
						<a class="link-dark" href="/article/{data.featured[1].id}">
							{data.featured[1].title}
						</a>
					</h3>
				</article>
				<article class="grid grid-cols-12 gap-2 md:(flex flex-col)">
					<img
						class="col-span-5"
						src={data.featured[2].image_url}
						alt={data.featured[2].image_description}
					/>
					<h3 class="col-span-7 font-bold text-black md:text-xl lg:px-2">
						<a class="link-dark" href="/article/{data.featured[2].id}">
							{data.featured[2].title}
						</a>
					</h3>
				</article>
			</div>
			<div class="flex flex-col gap-4 lg:col-span-3">
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[4].id}">
							{data.featured[4].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[5].id}">
							{data.featured[5].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[6].id}">
							{data.featured[6].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[7].id}">
							{data.featured[7].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[8].id}">
							{data.featured[8].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[9].id}">
							{data.featured[9].title}
						</a>
					</h3>
				</article>
				<article class="flex flex-col gap-2">
					<h3 class="font-bold text-black text-sm md:text-base">
						<a class="link-dark" href="/article/{data.featured[10].id}">
							{data.featured[10].title}
						</a>
					</h3>
				</article>
			</div>
		</div>
	</section>
	<Section collection={data.international} path="international" title="Internacionales" />
	<Section collection={data.national} path="national" title="Nacionales" />
	<Section collection={data.statal} path="statal" title="Estatales" />
	<Section collection={data.local} path="local" title="Locales" />
</main>
