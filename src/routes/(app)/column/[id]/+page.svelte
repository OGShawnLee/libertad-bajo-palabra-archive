<script>
	import { Category, ColumnCollection, H1, H2, Main, Social, Text } from '$lib/components';
	import { Avatar } from 'bits-ui';

	export let data;

	let count = 8;
</script>

<svelte:head>
	<title>{data.column.title} - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="px-4 sm:px-0 flex flex-col place-items-start gap-10 lg:(grid grid-cols-12)">
		<div class="col-span-8 grid gap-4">
			<header>
				<Category.Column column="Columna" size="medium" />
				<H1 variant="content-page">{data.column.title}</H1>
			</header>
			<section class="grid gap-4">
				<H2 variant="hidden">Autor</H2>
				<div class="flex items-center gap-4">
					<Avatar.Root class="size-16 overflow-hidden">
						<Avatar.Image
							class="h-full w-full object-center object-cover"
							src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
						/>
					</Avatar.Root>
					<div class="grid">
						<span class="text-lg">
							<a
								href="/profile/{data.column.author.display_name}"
								class="link text-summit-light dark:text-summit font-medium"
							>
								{data.column.author.name}
							</a>
						</span>
						<Social.DisplayName display_name={data.column.author.display_name} />
					</div>
				</div>
				<Social.Group variant="row">
					<Social.Root variant="twitter" />
					<Social.Root variant="github" />
					<Social.Root variant="linkedin" />
				</Social.Group>
			</section>
			<Text.Group padding="px-0">
				{@html data.column.content}
			</Text.Group>
		</div>
	</div>
</Main>
