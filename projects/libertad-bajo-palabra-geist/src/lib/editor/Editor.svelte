<script lang="ts">
	import * as Extensions from '$lib/editor/extensions';
	import { Button } from '@components';
	import { Editor } from '@tiptap/core';
	import { onMount } from 'svelte';

	export let content: string | null;
	export let text: string | null;
	export let name: string;
	export let variant: 'editor' | 'dialog-editor' = 'editor';

	let editor: Editor;
	let element: HTMLElement;

	onMount(() => {
		editor = new Editor({
			content,
			element,
			editorProps: {
				attributes: {
					class:
						'px-4 py-3 grid gap-4 border border-t-0 border-button-light dark:border-button outline-none'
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
				content = editor.getHTML();
				text = editor.getText();
			}
		});
	});
</script>

<div>
	<div
		class="sticky z-5 flex justify-between {variant === 'dialog-editor'
			? '-top-8.25 bg-ground-light dark:bg-ground'
			: 'top-14.25 bg-milleu-light dark:bg-milleu'} border-b border-button-light dark:border-button"
	>
		<Button.Toggle
			label="Negritas"
			icon="bx-bold"
			active={editor?.isActive('bold')}
			disabled={!editor?.can().toggleBold()}
			on:click={() => {
				editor?.chain().focus().toggleBold().run();
			}}
		/>
		<Button.Toggle
			label="Itálicas"
			icon="bx-italic"
			active={editor?.isActive('italic')}
			disabled={!editor?.can().toggleItalic()}
			on:click={() => {
				editor?.chain().focus().toggleItalic().run();
			}}
		/>
		<Button.Toggle
			label="Subrayado"
			icon="bx-underline"
			active={editor?.isActive('underline')}
			disabled={!editor?.can().toggleUnderline()}
			on:click={() => {
				editor?.chain().focus().toggleUnderline().run();
			}}
		/>
		<Button.Toggle
			label="Tachado"
			icon="bx-strikethrough"
			active={editor?.isActive('strike')}
			disabled={!editor?.can().toggleStrike()}
			on:click={() => {
				editor?.chain().focus().toggleStrike().run();
			}}
		/>
		<Button.Toggle
			label="Encabezado"
			icon="bx-heading"
			active={editor?.isActive('heading', { level: 2 })}
			disabled={!editor?.can().toggleHeading({ level: 2 })}
			on:click={() => {
				editor?.chain().focus().toggleHeading({ level: 2 }).run();
			}}
		/>
		<Button.Toggle
			label="Cita"
			icon="bxs-quote-left"
			active={editor?.isActive('blockquote')}
			disabled={!editor?.can().toggleBlockquote()}
			on:click={() => {
				editor?.chain().focus().toggleBlockquote().run();
			}}
		/>
		<Button.Toggle
			label="Deshacer"
			icon="bx-undo"
			disabled={!editor?.can().undo()}
			on:click={() => {
				editor?.chain().focus().undo().run();
			}}
		/>
		<Button.Toggle
			label="Rehacer"
			icon="bx-redo"
			disabled={!editor?.can().redo()}
			on:click={() => {
				editor?.chain().focus().redo().run();
			}}
		/>
	</div>
	<div
		id="tip-tap-editor"
		class={variant === 'dialog-editor' ? 'bg-milleu-light dark:bg-milleu' : 'bg-transparent'}
		bind:this={element}
	/>
	<input type="hidden" id={name} {name} value={content} />
	<input type="hidden" id="text" name="text" value={text} />
</div>

<style>
	:global(#tip-tap-editor h2.is-empty::before, #tip-tap-editor p.is-empty::before) {
		--uno: 'float-left h-0 text-lesser pointer-events-none content-[attr(data-placeholder)]';
	}
</style>