<script lang="ts">
	import * as Extensions from '$lib/editor/extensions';
	import { Button} from '$lib/editor';
	import { Editor } from '@tiptap/core';
	import { H2, Select, SiteLogo, SiteRoundedBars, TextArea,ThemeToggle, Uploader } from '$lib/components';
	import { Field } from "formsnap"
	import { Bold, Heading, Italic, Pilcrow, Quote, Strikethrough, Underline } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import {
		GEOReachPairings,
		TopicPairings,
		UploadArticleSchemaEditor,
		getGEOReachValue,
		getTopicValue
	} from '$lib/schema';
	import { fileProxy, superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibot } from 'sveltekit-superforms/adapters';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibot(UploadArticleSchemaEditor),
	});
	const { form: input, enhance } = form;
	const files = fileProxy(form, 'image');

	let element: HTMLElement;
	let editor: Editor;
	
	const Title = Extensions.Heading.extend({
		name: 'title',
		marks: '', // dont allow marks (bold, italic, etc.)
		group: 'title'
	}).configure({
		levels: [1],
		HTMLAttributes: {
			class: 'tip-tap-title'
		}
	});
	const Document = Extensions.Document.extend({
		content: 'title block+' // force title and at least one block
	});
	const SubTitle = Extensions.Heading.extend({
		marks: ''
	}).configure({
		levels: [2],
		HTMLAttributes: {
			class: 'tip-tap-subtitle'
		}
	});
	const Blockquote = Extensions.Blockquote.configure({
		HTMLAttributes: {
			class: 'tip-tap-blockquote'
		}
	});
	const Paragraph = Extensions.Paragraph.configure({
		HTMLAttributes: {
			class: 'tip-tap-paragraph'
		}
	});
	const Placeholder = Extensions.Placeholder.configure({
		showOnlyCurrent: false,
		placeholder(event) {
			if (event.node.type.name === 'title') {
				return 'Introduzca el título de la noticia';
			}
			if (event.node.type.name === 'heading') {
				return 'Introduzca el subtitulo de la noticia';
			}
			return 'Introduzca el contenido de la noticia';
		}
	});

	onMount(() => {
		editor = new Editor({
			element: element,
			content: $input.html,
			editorProps: {
				attributes: {
					class: 'outline-none'
				}
			},
			extensions: [
				Blockquote,
				Extensions.Bold.configure({ HTMLAttributes: { class: "tip-tap-bold" }}),
				Document,
				Extensions.History,
				Extensions.Italic,
				Paragraph,
				Extensions.Strike,
				SubTitle,
				Extensions.Text,
				Title,
				Placeholder,
				Extensions.Underline
			],
			onTransaction() {
				editor = editor;
			}
		});

		return () => editor.destroy();
	});
</script>

<svelte:head>
	<title>Editor - LBP Noticias</title>
</svelte:head>

<header class="fixed-header font-roboto">
	<div class="wrapper h-14 mx-auto flex items-center justify-between">
		<div class="hidden md:block">
			<SiteLogo title="Editor" />
		</div>
		<div class="mx-auto flex gap-0.75 text-neutral-900">
			<Button
				class="tip-tap-button"
				active={editor?.isActive('bold')}
				enabled={editor?.can().toggleBold()}
				icon={Bold}
				on:click={() => editor?.chain().focus().toggleBold().run()}
			/>
			<Button
				class="tip-tap-button"
				active={editor?.isActive('italic')}
				enabled={editor?.can().toggleItalic()}
				on:click={() => editor?.chain().focus().toggleItalic().run()}
				icon={Italic}
			/>
			<Button
				class="tip-tap-button"
				active={editor?.isActive('underline')}
				enabled={editor?.can().toggleUnderline()}
				on:click={() => editor?.chain().focus().toggleUnderline().run()}
				icon={Underline}
			/>
			<Button
				class="tip-tap-button"
				active={editor?.isActive('strike')}
				enabled={editor?.can().toggleStrike()}
				on:click={() => editor?.chain().focus().toggleStrike().run()}
				icon={Strikethrough}
			/>
			<div class="h-10 w-0.5 bg-bg-color-light dark:bg-bg-color rounded-md" role="separator" />
			<Button
				class="tip-tap-button"
				active={editor?.isActive('blockquote')}
				enabled={editor?.can().toggleBlockquote()}
				on:click={() => editor?.chain().focus().toggleBlockquote().run()}
				icon={Quote}
			/>
			<Button
				class="tip-tap-button"
				active={editor?.isActive('heading', { level: 2 })}
				enabled={editor?.can().toggleNode('heading', 'paragraph')}
				on:click={() => editor?.chain().focus().toggleNode('heading', 'paragraph').run()}
				icon={Heading}
			/>
			<Button
				class="tip-tap-button"
				active={editor?.isActive('heading', { level: 2 })}
				enabled={editor?.can().setParagraph()}
				on:click={() => editor?.chain().focus().setParagraph().run()}
				icon={Pilcrow}
			/>
		</div>
		<!-- ? editor is not meant to be used in mobile view as of now so this is 'fine' -->
		<div class="hidden sm:(flex items-center gap-4)">
			<ThemeToggle />
			<button
				class="button-main h-10"
				on:click={() => form.submit()}
			>
				Continuar
			</button>
	</div>
	</div>
</header>

<SiteRoundedBars top="top-14" />

<main class="wrapper mx-auto pt-28 pb-14">
	<form 
		class="w-full grid items-start gap-12 lg:grid-cols-12"
		method="post"
		enctype="multipart/form-data"
		use:enhance
	>
		<section class="w-full lg:col-span-7 xl:col-span-8">
			<div class="font-tinos" id="editor" bind:this={element}/>
			<input type="hidden" name="json" value={JSON.stringify(editor?.getJSON())}>
			<input type="hidden" name="html" value={editor?.getHTML()}>
			<input type="hidden" name="text" value={editor?.getText()}>
		</section>
		<div class="w-full grid gap-8 lg:col-span-5 xl:col-span-4">
			<section class="form-section">
				<H2 variant="form-section-header">Imagen</H2>
				<div class="px-4 grid gap-4">
					<Field {form} name="image">
						<Uploader bind:files={$files} />
					</Field>
					<Field {form} name="image-description" let:constraints>
						<TextArea
							name="image-description"
							title="Descripción"
							placeholder="Escriba la descripción de la imagen"
							minlength={6}
							maxlength={256}
							smallText
							bind:value={$input['image-description']}
							{constraints}
						/>
					</Field>
					<Field {form} name="image-src" let:constraints>
						<TextArea
							name="image-src"
							title="Fuente"
							placeholder="Escriba de donde proviene la imagen"
							minlength={3}
							maxlength={64}
							smallText
							bind:value={$input['image-src']}
							{constraints}
						/>
					</Field>
				</div>
			</section>
			<section class="form-section">
				<H2 variant="form-section-header">Categorización</H2>
				<div class="px-4 grid gap-4">
					<Field {form} name="geographic-reach">
						<Select
							label="Alcance Geográfico"
							placeholder="Seleccione un alcance geográfico"
							default={getGEOReachValue('NATIONAL')}
							pairings={GEOReachPairings}
						/>
					</Field>
					<Field {form} name="topics">
						<Select
							label="Categorías"
							placeholder="Seleccione categorías"
							default={$input['topics'].map(getTopicValue)}
							pairings={TopicPairings}
							multiple
							on:change={(event) => {
								if (Array.isArray(event.detail)) {
									$input['topics'] = event.detail.map((topic) => topic.value);
								}
							}}
						/>
					</Field>
				</div>
			</section>
		</div>
	</form>
</main>

<style>
	:global(
			#editor h1.is-empty:nth-child(1)::before,
			#editor h2.is-empty::before,
			#editor p.is-empty::before
		) {
		--uno: "float-left h-0 text-neutral-600 pointer-events-none content-[attr(data-placeholder)]";
	}

	:global(.tip-tap-title) {
		--uno: "mb-5 font-bold font-roboto text-top-light dark:text-top text-2xl sm:text-4xl";
	}

	:global(.tip-tap-subtitle) {
		--uno: "mb-3 font-semibold font-roboto text-top-light dark:text-top text-lg sm:text-2xl";
	}
	
	:global(.tip-tap-blockquote) {
		--uno: "mb-2.5 pl-4 border-l-4 border-muted";
	}

	:global(.tip-tap-paragraph) {
		--uno: "mb-2.5 sm:text-lg";
	}

	:global(.tip-tap-bold) {
		--uno: "text-top-light dark:text-top";
	}

	:global(.tip-tap-button) {
		--uno: "size-10 grid place-content-center bg-transparent text-button-bg-color-light dark:text-button-bg-color data-[active]:text-white";
	}
</style>