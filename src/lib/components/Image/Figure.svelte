<script lang="ts">
	const placeholder: CardPicture = {
		image_url: "https://utfs.io/f/6843c429-5103-48ae-a99f-833082026e41-57p9e8.jpeg",
		image_label:
			"El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.",
		image_src: "WEB"
	}; 

	export let captionless = false;
	export let picture = placeholder;
</script>

{#if picture}
	<figure class="grid gap-2">
		<img class="w-full aspect-ratio-3/2 sm:rounded-md" src={picture.image_url} alt={picture.image_label} />
		{#if picture.image_label}
			<figcaption class="px-4 sm:px-16 text-xs" class:hidden={captionless}>
				<span class="text-lesser-light dark:text-lesser">
					{picture.image_label}
					{#if picture.image_src}
						(Fuente: {picture.image_src}).
					{/if}
				</span>
			</figcaption>
		{/if}
	</figure>
{/if}
