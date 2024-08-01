<script lang="ts">
	import { Button } from "@components/Button";
	import { Icon } from "@components/Icon";
	import { Image } from "@components/Image";
	import { Input } from "@components/Input";
	import { ImagePlus } from "lucide-svelte";

	export let files: FileList;
	export let imageURL: Nullish<string>;
	export let imageKey: Nullish<string>;
	export let imageSRC: Nullish<string>;
	export let imageLabel: Nullish<string>;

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
			type === "image/jpg" || type === "image/jpeg" || type === "image/png" || type === "image/webp"
		);
	}

	function getImageFilePathURL(file: File) {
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

<Input.Root>
	<Input.Label for="image" label="Imagen" hidden />
	{#if imagePathURL}
		<Image.Figure
			picture={{ image_label: imageLabel, image_src: imageSRC, image_url: imagePathURL }}
		/>
	{/if}
	<Button.Rectangle height="h-12" on:click={() => inputRef.click()}>
		{imagePathURL ? "Cambiar" : "Subir"} Imagen
		<Icon.Lucide icon={ImagePlus} class="ml-auto text-lesser-light dark:text-lesser" />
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
</Input.Root>
