<script>
	import { SiteLogo, TextArea } from '$lib/components';
	import { ArticleSchema } from '$lib/schema';
	import { Field } from 'formsnap';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibot } from 'sveltekit-superforms/adapters';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibot(ArticleSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Nuevo Articulo - LBP Noticias</title>
</svelte:head>

<header class="fixed-header">
	<div class="wrapper">
		<div class="h-14 flex items-center justify-between">
			<div class="flex items-center gap-9">
				<SiteLogo title="Dashboard" />
				<a class="link" href="/">Inicio</a>
			</div>
		</div>
	</div>
</header>

<div class="wrapper pt-28 pb-14 grid gap-6">
	<h1 class="uppercase font-raleway text-black text-xl tracking-tight">Nuevo Articulo</h1>
	<form class="grid gap-5" method="post" use:enhance>
		<div class="grid gap-2.5">
			<Field {form} name="title" let:constraints>
				<TextArea
					name="title"
					title="Titulo"
					placeholder="Escribe el titulo del articulo"
					minlength={16}
					maxlength={256}
					bind:value={$input.title}
					{constraints}
				/>
			</Field>
			<Field {form} name="content" let:constraints>
				<TextArea
					name="content"
					title="Contenido"
					placeholder="Escribe el contenido del articulo"
					minlength={256}
					maxlength={4096}
					bind:value={$input.content}
					{constraints}
				/>
			</Field>
		</div>
		<footer>
			<button
				class="px-8 h-12 | bg-blue-600 outline-none border-2 border-transparent uppercase text-white font-raleway font-semibold hover:bg-blue-400 focus:(bg-white border-blue-600 text-blue-600)"
			>
				Continuar
			</button>
		</footer>
	</form>
</div>
