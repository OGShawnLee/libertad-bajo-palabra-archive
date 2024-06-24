<script>
	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-4">
	<header class="flex items-center justify-between">
		<h2 class="uppercase font-roboto text-black text-xl tracking-tight">Avenida Principal</h2>
		<a
			class="px-3 h-8 grid place-content-center text-blue-600 hover:(text-blue-300)"
			href="/articles/"
		>
			Ver más
		</a>
	</header>
	<div class="flex flex-col gap-8 lg:(grid grid-cols-12)">
		<div class="lg:col-span-6">
			<article class="flex flex-col gap-4">
				<img class="rounded-xl md:col-span-6" src={data.articles[0].image_url} alt={data.articles[0].image_description} />
				<div class="flex flex-col gap-4 md:col-span-6">
					<h3 class="px-2 font-bold text-black text-xl md:text-3xl">
						<a class="link-dark" href="/article/{data.articles[0].id}">
							{data.articles[0].title}
						</a>
					</h3>
					<p class="px-2 whitespace-pre-wrap font-tinos text-neutral-800 text-sm md:text-lg">
						{data.articles[0].content.slice(0, 256) + '...'}
					</p>
				</div>
			</article>
		</div>
		<div class="flex flex-col gap-6 md:(grid grid-cols-2) lg:(col-span-3 flex)">
			<article class="grid grid-cols-12 gap-2 md:(flex flex-col)">
				<img
					class="col-span-5 rounded-lg"
					src={data.articles[1].image_url}
					alt={data.articles[1].image_description}
				/>
				<h3 class="col-span-7 font-bold text-black md:text-xl lg:px-2">
					<a class="link-dark" href="/article/{data.articles[1].id}">
						{data.articles[1].title}
					</a>
				</h3>
			</article>
			<article class="grid grid-cols-12 gap-2 md:(flex flex-col)">
				<img
					class="col-span-5 rounded-lg"
					src={data.articles[2].image_url}
					alt={data.articles[2].image_description}
				/>
				<h3 class="col-span-7 font-bold text-black md:text-xl lg:px-2">
					<a class="link-dark" href="/article/{data.articles[2].id}">
						{data.articles[2].title}
					</a>
				</h3>
			</article>
		</div>
		<div class="flex flex-col gap-4 lg:col-span-3">
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[4].id}">
						{data.articles[4].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[5].id}">
						{data.articles[5].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[6].id}">
						{data.articles[6].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[7].id}">
						{data.articles[7].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[8].id}">
						{data.articles[8].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[9].id}">
						{data.articles[9].title}
					</a>
				</h3>
			</article>
			<article class="flex flex-col gap-2">
				<h3 class="font-bold text-black text-sm md:text-base">
					<a class="link-dark" href="/article/{data.articles[10].id}">
						{data.articles[10].title}
					</a>
				</h3>
			</article>
		</div>
	</div>
</main>
