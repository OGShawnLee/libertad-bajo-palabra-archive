<script lang="ts">
	import * as Extensions from '$lib/editor/extensions';
	import Toggle from '$lib/editor/Toggle.svelte';
	import { onMount } from 'svelte';
	import { Editor } from '@tiptap/core';

	export let content: string;
	export let name: string;

	let editor: Editor;
	let element: HTMLElement;

	onMount(() => {
		editor = new Editor({
			content,
			element,
			editorProps: {
				attributes: {
					class: 'px-4 py-3 grid gap-4 border border-button-light dark:border-button outline-none'
				}
			},
			extensions: [
				Extensions.Blockquote.extend({
					content: '(paragraph)+'
				}).configure({
					HTMLAttributes: { class: 'tip-tap-blockquote' }
				}),
				Extensions.Bold.configure({
					HTMLAttributes: { class: 'tip-tap-bold' }
				}),
				Extensions.Document.extend({
					content: 'block+'
				}),
				Extensions.Heading.extend({
					marks: ''
				}).configure({
					HTMLAttributes: { class: 'tip-tap-heading' },
					levels: [2]
				}),
				Extensions.History,
				Extensions.Italic,
				Extensions.Paragraph.configure({
					HTMLAttributes: { class: 'tip-tap-paragraph' }
				}),
				Extensions.Placeholder.configure({
					showOnlyCurrent: false,
					placeholder(context) {
						if (context.node.type.name === 'paragraph') {
							return 'Escriba el contenido del parrafo';
						}

						if (context.node.type.name === 'heading') {
							return 'Escriba el contenido del encabezado';
						}

						return 'Escriba el contenido de la noticia';
					}
				}),
				Extensions.Strike,
				Extensions.Text,
				Extensions.Underline
			],
			onTransaction() {
				editor = editor;
			}
		});
	});
</script>

<div>
	<div class="sticky top-14 z-5 flex bg-milleu-light dark:bg-milleu">
		<Toggle
			icon="bx-bold"
			tooltip="Negritas"
			active={editor?.isActive('bold')}
			disabled={!editor?.can().toggleBold()}
			on:click={() => {
				editor?.chain().focus().toggleBold().run();
			}}
		/>
		<Toggle
			icon="bx-italic"
			tooltip="Itálicas"
			active={editor?.isActive('italic')}
			disabled={!editor?.can().toggleItalic()}
			on:click={() => {
				editor?.chain().focus().toggleItalic().run();
			}}
		/>
		<Toggle
			icon="bx-underline"
			tooltip="Subrayado"
			active={editor?.isActive('underline')}
			disabled={!editor?.can().toggleUnderline()}
			on:click={() => {
				editor?.chain().focus().toggleUnderline().run();
			}}
		/>
		<Toggle
			icon="bx-strikethrough"
			tooltip="Tachado"
			active={editor?.isActive('strike')}
			disabled={!editor?.can().toggleStrike()}
			on:click={() => {
				editor?.chain().focus().toggleStrike().run();
			}}
		/>
		<Toggle
			icon="bx-heading"
			tooltip="Encabezado"
			active={editor?.isActive('heading', { level: 2 })}
			disabled={!editor?.can().toggleHeading({ level: 2 })}
			on:click={() => {
				editor?.chain().focus().toggleHeading({ level: 2 }).run();
			}}
		/>
		<Toggle
			icon="bxs-quote-left"
			tooltip="Cita"
			active={editor?.isActive('blockquote')}
			disabled={!editor?.can().toggleBlockquote()}
			on:click={() => {
				editor?.chain().focus().toggleBlockquote().run();
			}}
		/>
		<Toggle
			icon="bx-undo"
			tooltip="Deshacer"
			disabled={!editor?.can().undo()}
			on:click={() => {
				editor?.chain().focus().undo().run();
			}}
		/>
		<Toggle
			icon="bx-redo"
			tooltip="Rehacer"
			disabled={!editor?.can().redo()}
			on:click={() => {
				editor?.chain().focus().redo().run();
			}}
		/>
	</div>
	<div id="tip-tap-editor" bind:this={element} />
	<input type="hidden" {name} value={editor?.getHTML()} />
</div>

<style>
	:global(#tip-tap-editor h2.is-empty::before, #tip-tap-editor p.is-empty::before) {
		--uno: 'float-left h-0 text-middle pointer-events-none content-[attr(data-placeholder)]';
	}
</style>
