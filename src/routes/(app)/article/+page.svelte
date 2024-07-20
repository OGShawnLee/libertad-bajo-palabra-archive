<script>
	import {
		Button,
		CardCollection,
		Category,
		H1,
		Icon,
		Image,
		Main,
		Text,
		Time
	} from '$lib/components';
</script>

<svelte:head>
	<title>
		El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el
		año en que AMLO los llamó, pero ellos no le hicieron caso - LBP Noticias
	</title>
</svelte:head>

<Main gap="gap-20">
	<div class="flex flex-col place-items-start gap-10 lg:(grid grid-cols-12)">
		<article class="col-span-8 grid gap-10">
			<div class="px-4">
				<!-- ARTICLE-TAGS -->
				<Category.Group>
					<Category.Root variant="geographic-reach" label="Internacional" size="text-base" />
					<Category.Root variant="category" label="Politica" size="text-base" />
				</Category.Group>
				<!-- ARTICLE-HEADING -->
				<header class="grid gap-4">
					<H1 variant="content-page">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</H1>
					<div class="flex items-center gap-8 flex-wrap">
						<div>
							<div>
								<span>
									<span>Por</span>
									<a href="/profile" class="link text-summit-light dark:text-summit font-medium">
										Luis Donaldo Ortiz García
									</a>
								</span>
							</div>
							<Icon.Group>
								<Time variant="absolute" created_at={new Date("2024-07-19")} />
								<Time variant="absolute" updated_at={new Date("2024-07-19")} />
							</Icon.Group>
						</div>
						<div class="ml-auto flex items-center gap-2">
							<Button.Square size="10" icon="bxs-bookmark">
								<Text.Paragraph>
									Añadir a <a href="/bookmarks" class="link font-medium">Marcadores</a>
								</Text.Paragraph>
							</Button.Square>
							<Button.Square size="10" icon="bxs-cog" label="Editar Artículo" />
							<Button.Square size="10" icon="bxs-share-alt" label="Compartir" />
						</div>
					</div>
				</header>
			</div>
			<Image variant="figure" />
			<!-- ARTICLE-CONTENT -->
			<Text.Group>
				<Text.Paragraph>
					<strong
						>En septiembre de 2012, después de perder las elecciones presidenciales frente a Enrique
						Peña Nieto, López Obrador anunció su salida del Partido de la Revolución Democrática.
						Ese año, en un mitin realizado en el Zócalo de la CDMX declaro</strong
					>:
					<em
						>«No se trata de una ruptura, me despido en los mejores términos. Agradezco, en
						especial, a los militantes y dirigentes del PRD, partido en el que me tocó participar
						desde su fundación, del cual fui dirigente y en el que milité durante estos últimos 23
						años. Tengo en el PRD muchos amigos que en todo momento me dieron su confianza y
						respaldo y, en correspondencia, considero que les di lo mejor de mí y los representé con
						entrega y dignidad. Estamos a mano y en paz»</em
					>.
				</Text.Paragraph>
				<Text.Paragraph>
					<strong
						>Ya para entonces López Obrador venía conformando un movimiento que se llamaría Morena,
						Movimiento de Regeneración Nacional</strong
					>. Muchos militantes del PRD se pasaron a Morena, Ahí empezó la debacle del PRD que,
					después de estas elecciones pierde su registro a nivel nacional al no alcanzar el 3 por
					ciento de la votación en las elecciones del 2 de junio.
				</Text.Paragraph>
				<Text.Paragraph>
					Todavía en 2017 López Obrador hizo un llamado a la dirigencia del PRD para que se unieran
					a Morena en las elecciones del Estado de México; pero el PRD no hizo caso:
					<em>
						«Aquí en el Estado de México lo digo con toda claridad, con franqueza: si en la entidad
						en estos días no hay un deslinde de PRD, PT y de Movimiento Ciudadano, y siguen apoyando
						a (Enrique) Peña Nieto y al régimen corrupto, no va a haber ningún compromiso hacia
						adelante; en 2018 no vamos a ir con ellos»
					</em>.
					<strong
						>Hoy muchos perredistas han de estar lamentando no haber hecho caso a ese llamado</strong
					>.
				</Text.Paragraph>
			</Text.Group>
		</article>
		<aside class="col-span-4">
			<CardCollection variant="column">
				Más de <a class="link underline" href="/articles">LBP</a>
			</CardCollection>
		</aside>
	</div>
	<CardCollection variant="row-collection" rows={2}>
		Más en <a class="link underline" href="/articles">Nacionales</a>
	</CardCollection>
</Main>
