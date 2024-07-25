<script>
	import { Category, ColumnCollection, H1, H2, Main, Social, Text } from '$lib/components';
	import { Avatar } from 'bits-ui';

	let count = 8;
</script>

<svelte:head>
	<title>Viernes Contemporaneo - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="px-4 sm:px-0 flex flex-col place-items-start gap-10 lg:(grid grid-cols-12)">
		<div class="col-span-8 grid gap-4">
			<header>
				<Category.Column column="Columna" size="medium" />
				<H1 variant="content-page">Viernes Contemporaneo</H1>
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
							<a href="/profile" class="link text-summit-light dark:text-summit font-medium">
								Luis Donaldo Ortiz García
							</a>
						</span>
						<Social.DisplayName />
					</div>
				</div>
				<Social.Group variant="row">
					<Social.Root variant="twitter" />
					<Social.Root variant="github" />
					<Social.Root variant="linkedin" />
				</Social.Group>
			</section>
			<Text.Group padding="px-0">
				<Text.Paragraph>
					<strong>
						¿Te sientes como si estuvieras atrapado en una telenovela política y económica donde la
						realidad supera la ficción?
					</strong>
					¡No te preocupes! Bienvenido a "Viernes Contemporáneo", tu dosis semanal de sátira mordaz sobre
					la vida cotidiana en México.
				</Text.Paragraph>
				<Text.Paragraph>
					En esta columna, desmenuzaremos los eventos más relevantes de la semana con una mirada
					crítica y un toque de humor ácido. Abordaremos desde las decisiones políticas que nos
					tienen rascándonos la cabeza hasta las desventuras económicas que nos hacen llorar de risa
					(o de rabia, dependiendo del día).
				</Text.Paragraph>
				<Text.Paragraph>
					<strong> ¿Preparado para una dosis de verdad incómoda y sátira sin filtro? </strong>
					Abróchate el cinturón,porque este viaje no será apto para todos los estómagos.
				</Text.Paragraph>
			</Text.Group>
		</div>
	</div>
	<ColumnCollection variant="row-collection" rows={2} loading bind:count>
		<div slot="heading">
			<H2>Entregas</H2>
			<p>Mostrando <b>{count}</b> columnas</p>
		</div>
	</ColumnCollection>
</Main>
