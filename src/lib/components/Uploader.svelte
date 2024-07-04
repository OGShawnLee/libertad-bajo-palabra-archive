<script lang="ts">
	import { Control, FieldErrors } from 'formsnap';
	import { ImageUp } from 'lucide-svelte';

	export let files: FileList;
	export let imageURL = '';
	export let imageKey = '';

	let imagePathURL = imageURL;
	let inputRef: HTMLInputElement;

	$: if (files && files.length > 0) {
		const item = files.item(0);
		if (item instanceof File) {
			getImageFilePathURL(item).then((url) => {
				imagePathURL = url;
			});
		}
	}

	function isValidImageType(type: string) {
		return (
			type === 'image/jpg' || type === 'image/jpeg' || type === 'image/png' || type === 'image/webp'
		);
	}

	function getImageFilePathURL(file: File) {
		console.log(file);
		return new Promise<string>((resolve, reject) => {
			if (isValidImageType(file.type)) {
				const reader = new FileReader();
				reader.readAsDataURL(file);
				reader.onload = () => {
					resolve(reader.result as string);
				};
			} else {
				reject('Invalid Image Type');
			}
		});
	}
</script>

<div class="input-group-container">
	<Control let:attrs>
		<label for="image" class="sr-only">Imagen</label>

		{#if imagePathURL}
			<img class="rounded-md" src={imagePathURL} alt="" />		
		{/if}

		<button class="h-12 px-4 py-2 flex items-center justify-between bg-button-bg-color-light dark:bg-button-bg-color rounded-lg" type="button" on:click={() => inputRef.click()}>
			{imagePathURL ? "Cambiar" : "Subir"} Imagen
			<ImageUp />
		</button>

		<input type="hidden" name="image-key" value={imageKey} />
		<input type="hidden" name="image-url" value={imageURL} />
		<input
			class="hidden"
			type="file"
			accept="image/jpg, image/jpeg, image/png, image/webp"
			bind:this={inputRef}
			bind:files
			{...attrs}
		/>

		<FieldErrors class="input-group-error" />
	</Control>
</div>
