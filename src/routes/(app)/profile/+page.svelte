<script>
	import { Card, Image, Social, Text, Time } from "@components";
</script>

<svelte:head>
	<title>Luis Donaldo (@SnakeGuitar) - LBP Noticias</title>
</svelte:head>

<div class="grid gap-20">
	<main class="px-4 sm:px-0 grid items-start gap-12 md:grid-cols-12">
		<div class="hidden md:(grid gap-4 col-span-4) lg:col-span-3">
			<Image.Profile />
			<div class="px-4 grid gap-2">
				<Social.Link variant="twitter" />
				<Social.Link variant="github" />
				<Social.Link variant="linkedin" />
			</div>
		</div>
		<div class="grid gap-8 md:col-span-8 lg:col-span-6">
			<div class="grid gap-4">
				<div class="md:hidden">
					<Social.Avatar size="size-24" />
				</div>
				<header>
					<h1 class="heading heading--1-profile">Luis Donaldo Ortiz García</h1>
					<Social.DisplayName link={false} />
				</header>
				<div class="grid gap-2">
					<Time joined_at={new Date("2024-07-19")} variant="absolute" />
					<div class="flex items-center flex-wrap gap-y-0 gap-x-2 md:hidden">
						<Social.Link variant="twitter" smaller />
						<Social.Link variant="github" smaller />
						<Social.Link variant="linkedin" smaller />
					</div>
				</div>
			</div>
			<Text.Group>
				<Text.Paragraph>
					<strong>Luis Donaldo Ortiz García</strong> es un periodista mexicano reconocido por su versatilidad
					y su capacidad para analizar temas complejos de manera clara y concisa. A lo largo de su carrera,
					ha cubierto una amplia gama de temas, desde deportes hasta economía y política, siempre con
					un enfoque riguroso y una búsqueda constante de la verdad.
				</Text.Paragraph>
				<Text.Paragraph>
					Su trabajo como editor ha sido fundamental para consolidar a "Sin Censura" como uno de los
					medios de comunicación digitales más importantes de México. Bajo su dirección, el
					periódico ha ganado prestigio por su periodismo crítico e independiente.
				</Text.Paragraph>
				<Text.Paragraph>
					Además de su trayectoria profesional, <strong>Luis Donaldo Ortiz García</strong> es también
					un columnista habitual en diversos medios de comunicación.
				</Text.Paragraph>
				<Text.Paragraph>
					<strong>
						Luis Donaldo Ortiz García es un periodista ejemplar que ha dedicado su vida a la defensa
						de la verdad y la justicia. Su trabajo es una inspiración para las nuevas generaciones
						de periodistas.
					</strong>
				</Text.Paragraph>
			</Text.Group>
		</div>
	</main>
	<Card.Article.Collection title="Artículos" variant="row-collection" />
</div>
