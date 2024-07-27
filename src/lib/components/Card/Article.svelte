<script lang="ts">
  import Categories from "@components/Categories.svelte";
  import Time from "@components/Time.svelte";
	import { Image } from '@components/Image';

	export let size: 'landing' | 'large' | 'medium' | 'small';
</script>

{#if size === 'landing'}
	<article class="grid md:grid-cols-2 items-center gap-y-8 gap-x-4">
		<Image.Figure captionless />
		<div class="px-4 grid gap-4">
			<div class="grid gap-2">
				<Categories bigger />
				<h3 class="heading font-black text-3xl sm:text-4xl md:text-2xl lg:text-4xl">
					<a href="/article" class="hover:text-marque">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
      <Time />
		</div>
	</article>
{/if}

{#if size === 'large'}
	<article class="grid gap-8">
		<Image.Figure captionless />
		<div class="px-4 grid gap-4">
			<div class="grid gap-2">
				<Categories bigger />
				<h3 class="heading font-semibold text-4xl">
					<a href="/article" class="hover:text-marque">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
      <Time />
		</div>
	</article>
{/if}

{#if size === 'medium'}
	<article class="grid gap-4">
		<Image.Figure captionless />
		<div class="px-4 grid gap-4">
			<div class="grid gap-1">
		    <Categories />
				<h3 class="heading text-2xl font-semibold sm:text-base">
					<a href="/article" class="hover:text-marque">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
      <Time />
		</div>
	</article>
{/if}

{#if size === 'small'}
	<article class="grid gap-4">
		<div class="px-4">
			<div class="grid gap-1">
		    <Categories />
				<h3 class="heading font-semibold text-sm">
					<a href="/article" class="hover:text-marque">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
		</div>
	</article>
{/if}
