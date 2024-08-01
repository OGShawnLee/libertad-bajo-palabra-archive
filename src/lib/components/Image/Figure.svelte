<script lang="ts">
	import type { Image, ImageDetails } from "@interfaces";

	type ComputedImage = Pick<Image, "image_url"> & Pick<ImageDetails, "image_label" | "image_src">

	export let captionless = false;
	export let image: Nullish<ComputedImage> = {
		image_url: "https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg",
		image_label:
			"El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.",
		image_src: "WEB"
	};
</script>

{#if image}
	<figure class="grid gap-2">
		<img class="w-full aspect-ratio-3/2" src={image.image_url} alt={image.image_label} />
		{#if image.image_label}
			<figcaption class="px-4 sm:px-8 text-xs" class:hidden={captionless}>
				<span class="text-lesser-light dark:text-lesser">
					{image.image_label}
					{#if image.image_src}
						(Fuente: {image.image_src})
					{/if}
				</span>
			</figcaption>
		{/if}
	</figure>
{/if}
