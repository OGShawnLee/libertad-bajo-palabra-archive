<script lang="ts">
	import { Image, X } from 'lucide-svelte';
	import { isString } from 'malachite-ui/predicate';

	function isInvalidImageFileType(type: string) {
		return !(type === 'image/jpeg' || type === 'image/jpg' || type === 'image/png');
	}

	function getImageFilePathURL(file: File) {
		return new Promise<string>((resolve, reject) => {
			if (isInvalidImageFileType(file.type)) return reject('Invalid Image File');

			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = ({ target }) => {
				const imageResult = target?.result;
				if (isString(imageResult)) resolve(imageResult);
				else reject('Invalid Image');
			};
		});
	}

	export let errors: string[] | undefined;
	export let files: FileList;

	let imagePathURL: string;
	let inputRef: HTMLInputElement;

	$: if (files && files.length > 0) {
		const item = files.item(0);
		if (item instanceof File) {
			getImageFilePathURL(item)
				.then((imagePath) => (imagePathURL = imagePath));
		}
	}
</script>

<div class="grid content-start gap-1.25">
	<label class="text-dark-300 font-medium font-roboto" for="image"> Imagen </label>
	<div class="relative w-full h-40 bg-neutral-100 rounded-0.75 overflow-hidden">
		{#if imagePathURL}
			<img class="w-full h-full object-cover object-center" src={imagePathURL} alt="Imagen" />
			<button 
				class="button button--square button--side text-black ring-black absolute top-3 left-3" 
				type="button"
				aria-label="Eliminar imagen"
				on:click={() => (imagePathURL = '')}
			>
				<X />
			</button>
		{:else}
			<button
				class="button button--square button--main absolute top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2"
				type="button"
				aria-label="Seleccione una imagen"
				on:click={() => inputRef.click()}
			>
				<Image />
			</button>
		{/if}
		<input
			class="hidden"
			type="file"
			name="image"
			accept="image/jpeg, image/jpg, image/png"
			bind:files
			bind:this={inputRef}
		/>
	</div>
	{#if errors}
		<span class="text-sm text-neutral-600">
			{errors}
		</span>
	{/if}
</div>
