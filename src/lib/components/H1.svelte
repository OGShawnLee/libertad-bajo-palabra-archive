<script lang="ts">
	export let variant: 'article-page' | 'page' | "profile";
</script>

{#if variant === 'article-page'}
	<h1 class="text-3xl text-summit-light dark:text-summit font-semibold md:text-5xl">
		<slot>
			El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017
			el año en que AMLO los llamó, pero ellos no le hicieron caso
		</slot>
	</h1>
{/if}

{#if variant === 'page'}
	<h1 class="uppercase text-3xl text-summit-light dark:text-summit font-semibold md:text-4xl">
		<slot />
	</h1>
{/if}

{#if variant === 'profile'}
	<h1 class="text-3xl text-summit-light dark:text-summit font-semibold md:text-4xl">
		<slot>
			Luis Donaldo Ortiz García
		</slot>
	</h1>
{/if}
