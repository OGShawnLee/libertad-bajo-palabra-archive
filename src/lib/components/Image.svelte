<script lang="ts">
	export let variant: 'figure' | 'image' | 'profile';
	export let src = "https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg";
	export let caption = "El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.";
</script>

{#if variant === 'figure'}
  <figure class="grid gap-2">
    <svelte:self variant="image" {src} />
    <figcaption class="px-4 sm:px-8 text-sm">
      <span class="text-lesser-light dark:text-lesser">
				{caption} (Fuente: WEB)
      </span>
    </figcaption>
  </figure>
{/if}

{#if variant === 'image'}
	<img
		class="w-full"
		{src}
		alt="Obrador"
    data-variant="image"
	/>
{/if}

{#if variant === 'profile'}
<img
		class="w-full"
		src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
		alt="Obrador"
    data-variant="profile"
	/>
{/if}
  
<style>
	img[data-variant="image"] {
		aspect-ratio: 3 / 2;
	}

	img[data-variant="profile"] {
		aspect-ratio: 2 / 3;
	}
</style>
