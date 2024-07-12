<script>
	import { CardCollection, ColumnCollection, H1, Icon, Image, Main, Social, Text, Time } from '$lib/components';
	import { Avatar, Tabs } from 'bits-ui';
	import { page } from "$app/stores"
</script>

<svelte:head>
	<title>Luis Donaldo Ortiz García - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="flex flex-col place-items-start gap-10 md:(grid grid-cols-12)">
		<div class="hidden md:(grid gap-4 col-span-4) lg:col-span-3">
			<Image variant="profile" />
			<Social.Group>
				<Social.Root variant="twitter" />
				<Social.Root variant="github" />
				<Social.Root variant="linkedin" />
			</Social.Group>
		</div>
		<div class="w-full grid gap-6 md:col-span-8 lg:col-span-6">
			<header class="grid gap-3">
				<div class="flex flex-col justify-between gap-6">
					<Avatar.Root class="size-24 rounded-xl overflow-hidden md:hidden">
						<Avatar.Image class="h-full w-full object-center object-cover" src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg" />
					</Avatar.Root>
					<div>
						<H1 variant="profile">Luis Donaldo Ortiz García</H1>
						<Social.DisplayName large />
					</div>
				</div>
				<Icon.Group>
					<Icon.Root>
						<Icon.Icon icon="bxs-map" size="text-base" />
						<p>Mexico, Veracruz, Xalapa</p>
					</Icon.Root>
					<Time variant="join-time" />
				</Icon.Group>
			</header>
			<div class="grid gap-4">
				<Text.Paragraph
					><strong>Luis Donaldo Ortiz García</strong> es un periodista mexicano reconocido por su versatilidad
					y su capacidad para analizar temas complejos de manera clara y concisa. A lo largo de su carrera,
					ha cubierto una amplia gama de temas, desde deportes hasta economía y política, siempre con
					un enfoque riguroso y una búsqueda constante de la verdad.</Text.Paragraph
				>
				<Text.Paragraph
					>Su trabajo como editor ha sido fundamental para consolidar a "Sin Censura" como uno de
					los medios de comunicación digitales más importantes de México. Bajo su dirección, el
					periódico ha ganado prestigio por su periodismo crítico e independiente.</Text.Paragraph
				>
				<Text.Paragraph
					>Luis Donaldo Ortiz García es un referente del periodismo mexicano actual. Su compromiso
					con la información veraz y su defensa de la libertad de expresión lo convierten en un
					pilar fundamental de la democracia mexicana.</Text.Paragraph
				>
				<Text.Paragraph
					>Además de su trayectoria profesional, Luis Donaldo Ortiz García es también un columnista
					habitual en diversos medios de comunicación.</Text.Paragraph
				>
				<Text.Paragraph
					><strong
						>Luis Donaldo Ortiz García es un periodista ejemplar que ha dedicado su vida a la
						defensa de la verdad y la justicia. Su trabajo es una inspiración para las nuevas
						generaciones de periodistas.</strong
					></Text.Paragraph
				>
			</div>
		</div>
	</div>
	<CardCollection variant="row-collection" title="Articulos" />
	<ColumnCollection variant="row-collection" title="Columnas" />
</Main>
