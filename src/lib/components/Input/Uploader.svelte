<script lang="ts">
  import Button from "../Button.svelte";
	import Image from "../Image.svelte";
  import Label from "./Label.svelte";
  import Root from "./Root.svelte";
  import { Icon } from "../Icon";

  let files: FileList;
	let imageURL = '';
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
  <Button variant="lesser" size="h-12" icon="bxs-image-add" on:click={() => inputRef.click()}>
    {imagePathURL ? "Cambiar" : "Subir"} Imagen
    <Icon.Icon icon="bxs-image-add ml-auto text-lesser-light dark:text-lesser" />
  </Button>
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