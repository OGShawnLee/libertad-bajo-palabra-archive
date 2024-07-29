<script>
	import { Button, Categories, Card, Image, Time } from '@components';
	import { Bookmark, Settings, Share } from 'lucide-svelte';
</script>

<svelte:head>
	<title>
		El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el
		año en que AMLO los llamó, pero ellos no le hicieron caso - LBP Noticias
	</title>
</svelte:head>

<div class="grid gap-24">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div>
						<Categories bigger />
						<header>
							<h1 class="heading heading--1">
								El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el
								PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
							</h1>
						</header>
					</div>
					<div class="flex items-center justify-between flex-wrap gap-y-4 gap-x-12">
						<div>
							<span class="text-sm">
								Por
								<a href="/profile" class="link font-medium">Luis Donaldo Ortiz García</a>
							</span>
							<Time
								variant="absolute"
								created_at={new Date('2024-07-24')}
								updated_at={new Date('2024-07-27')}
							/>
						</div>
						<div class="button-collection">
							<Button.Square size="size-10" icon={Bookmark} label="Añadir a Marcadores" />
							<Button.Square size="size-10" icon={Share} label="Compartir" />
							<Button.Square size="size-10" icon={Settings} label="Editar Artículo" />
						</div>
					</div>
				</div>
				<Image.Figure />
				<div class="px-4 sm:px-16 grid gap-4">
					<p class="tip-tap-paragraph">
						<strong class="tip-tap-strong">
							En septiembre de 2012, después de perder las elecciones presidenciales frente a
							Enrique Peña Nieto, López Obrador anunció su salida del Partido de la Revolución
							Democrática. Ese año, en un mitin realizado en el Zócalo de la CDMX declaro:
						</strong>
					</p>
					<blockquote class="tip-tap-blockquote">
						<p class="tip-tap-paragraph">
							No se trata de una ruptura, me despido en los mejores términos. Agradezco, en
							especial, a los militantes y dirigentes del PRD, partido en el que me tocó participar
							desde su fundación, del cual fui dirigente y en el que milité durante estos últimos 23
							años. Tengo en el PRD muchos amigos que en todo momento me dieron su confianza y
							respaldo y, en correspondencia, considero que les di lo mejor de mí y los representé
							con entrega y dignidad. Estamos a mano y en paz.
						</p>
					</blockquote>
					<p class="tip-tap-paragraph">
						<strong class="tip-tap-strong">
							Ya para entonces López Obrador venía conformando un movimiento que se llamaría Morena,
							Movimiento de Regeneración Nacional.
						</strong>
						Muchos militantes del PRD se pasaron a Morena, ahí empezó la debacle del PRD que, después
						de estas elecciones pierde su registro a nivel nacional al no alcanzar el 3 por ciento de
						la votación en las elecciones del 2 de junio.
					</p>
					<p class="tip-tap-paragraph">
						Todavía en 2017 López Obrador hizo un llamado a la dirigencia del PRD para que se
						unieran a Morena en las elecciones del Estado de México; pero el PRD no hizo caso:
					</p>
					<blockquote class="tip-tap-blockquote">
						<p class="tip-tap-paragraph">
							Aquí en el Estado de México lo digo con toda claridad, con franqueza: si en la entidad
							en estos días no hay un deslinde de PRD, PT y de Movimiento Ciudadano, y siguen
							apoyando a (Enrique) Peña Nieto y al régimen corrupto, no va a haber ningún compromiso
							hacia adelante; en 2018 no vamos a ir con ellos.
						</p>
					</blockquote>
					<p class="tip-tap-paragraph">
						<strong class="tip-tap-strong">
							Hoy muchos perredistas han de estar lamentando no haber hecho caso a ese llamado.
						</strong>
					</p>
				</div>
			</div>
		</main>
		<aside class="sm:px-16 lg:(px-0 col-span-4)">
			<section class="grid gap-8">
				<header class="px-4 sm:px-0">
					<h2 class="heading heading--2">Recomendados</h2>
				</header>
				<Card.Article.Root size="medium" />
				<div class="grid gap-8">
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
				</div>
			</section>
		</aside>
	</div>
	<Card.Article.Collection
		variant="row-collection"
		title="Relacionados"
		rows={2}
	/>
</div>
