<script>
	import { Collection, Image, Social, Separator, Text, Time } from "@components";
</script>

<svelte:head>
	<title>Luis Donaldo (@SnakeGuitar) - LBP Noticias</title>
</svelte:head>

<div class="grid gap-12">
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
					<strong>Luis Donaldo Ortiz García </strong>nació en la <em>Ciudad de México </em>en el seno de una familia de clase media. Desde pequeño, se
					sintió atraído por el mundo de la comunicación y la información. A los 18 años, ingresó a la <em>Escuela de Periodismo Carlos Septién García</em>, donde se <strong>destacó por su talento para la escritura y su compromiso con la verdad.</strong>
				</Text.Paragraph>
				<Text.Paragraph>
					Tras graduarse con honores, Luis comenzó su carrera como reportero en un pequeño periódico local. Su pasión por el periodismo lo llevó a cubrir una amplia gama de temas, desde la política y la economía hasta la cultura y el deporte. Su trabajo se caracterizó por su <strong>rigor, su honestidad y su capacidad para conectar con las personas</strong>.
				</Text.Paragraph>
				<Text.Paragraph>
					Con el tiempo, Luis se convirtió en <strong>uno de los periodistas más respetados de México</strong>. Su trabajo le valió numerosos premios y reconocimientos, tanto nacionales como internacionales. Entre sus logros más destacados se encuentran el <strong>Premio Nacional de Periodismo,  Premio Ortega y Gasset y el Premio María Moors Cabot</strong>.
				</Text.Paragraph>
				<Text.Paragraph>
					Luis siempre ha utilizado su plataforma como periodista para defender a los más
					vulnerables y luchar por la justicia social. Ha sido un crítico acérrimo de la corrupción,
					la impunidad y la violencia. Su trabajo ha inspirado a muchos jóvenes a seguir una carrera
					en el periodismo y a defender sus derechos.
				</Text.Paragraph>
				<Text.Paragraph>
					<strong>Luis Donaldo Ortiz García es un ejemplo de lo que un buen periodista puede lograr. Su
						compromiso con la verdad, la justicia y la libertad lo ha convertido en una figura
						emblemática del periodismo mexicano. Su legado continuará inspirando a las nuevas
						generaciones de periodistas a luchar por un mundo más justo e informado
					</strong>.
				</Text.Paragraph>
			</Text.Group>
		</div>
	</main>
	<Separator />
	<Collection.Article title="Artículos" variant="row-collection" />
	<Separator />
	<Collection.Opinion title="Opiniones" variant="row-collection" />
</div>
