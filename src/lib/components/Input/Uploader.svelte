<script lang="ts">
	import Image from "../Image.svelte";
  import Label from "./Label.svelte";
  import Root from "./Root.svelte";
  import { Button } from "../Button";
  import { Icon } from "../Icon";

  export let files: FileList;
	export let imageURL: string | null;
	export let imageKey: string | null;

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

<Root>
  <Label for="image" label="Imagen" hidden />
  {#if imagePathURL}
    <Image variant="image" src={imagePathURL} />
  {/if}
	<Button.Rectangle height="h-12" on:click={() => inputRef.click()}>
		{imagePathURL ? "Cambiar" : "Subir"} Imagen
		<Icon.Icon icon="bxs-image-add ml-auto text-lesser-light dark:text-lesser" />
	</Button.Rectangle>
	<input type="hidden" name="image-key" value={imageKey} />
	<input type="hidden" name="image-url" value={imageURL} />
  <input
    class="hidden"
    type="file"
    id="image"
    name="image"
    accept="image/jpg, image/jpeg, image/png, image/webp"
    bind:this={inputRef}
    bind:files
  />
</Root>