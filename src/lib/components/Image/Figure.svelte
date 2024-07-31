<script lang="ts">
	export let src: Nullish<string> =
		"https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg";
	export let caption: Nullish<string> =
		"El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.";
	export let source: Nullish<string> = "WEB";
	export let captionless = false;
</script>

{#if src}
	<figure class="grid gap-2">
		<img class="w-full aspect-ratio-3/2" {src} alt={caption} />
		{#if caption}
			<figcaption class="px-4 sm:px-8 text-xs" class:hidden={captionless}>
				<span class="text-lesser-light dark:text-lesser">
					{caption}
					{#if source}
						(Fuente: {source})
					{/if}
				</span>
			</figcaption>
		{/if}
	</figure>
{/if}
