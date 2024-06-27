<script lang="ts">
	import { Control, FieldErrors } from 'formsnap';
	import { ImageUp } from 'lucide-svelte';

	export let files: FileList;
	export let imageURL = "";
	export let imageKey = "";
	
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
    return type === 'image/jpg' || type === 'image/jpeg' || type === 'image/png' || type === 'image/webp';
	}

	function getImageFilePathURL(file: File) {
    console.log(file)
		return new Promise<string>((resolve, reject) => {
			if (isValidImageType(file.type)) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          resolve(reader.result as string);
        };
      } else {
        reject("Invalid Image Type");
      }
		});
	}
</script>

<div class="input-group-container">
	<Control let:attrs>
		<label for="image" class="input-group-label px-4">Imagen</label>

		{#if imagePathURL}
    <div class="relative">

      <img class="rounded-md shadow-lg" src={imagePathURL} alt="" />
			<button 
        class="absolute size-10 top-3 right-3 grid place-content-center outline-none bg-white border-2 border-transparent rounded-md shadow-lg focus:(text-black border-blue-600) hover:text-black" 
        type="button" 
        on:click={() => inputRef.click()}
      >
        <ImageUp />
			</button>
    </div>
		{:else}
			<button class="button-form button-form--side" type="button" on:click={() => inputRef.click()}>
				Subir
				<ImageUp class="button-form-icon" />
			</button>
      {/if}
      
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
