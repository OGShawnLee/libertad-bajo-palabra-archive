<script lang="ts">
	import InfiniteLoading from "svelte-infinite-loading";
	import { Card } from "@components/Card";
	import { Squirrel } from "lucide-svelte";
</script>

<InfiniteLoading on:infinite>
	<div class="card-row-collection" slot="spinner">
		<Card.Skeleton variant="Article" />
		<div class="hidden sm:contents">
			<Card.Skeleton variant="Article" />
			<Card.Skeleton variant="Article" />
			<Card.Skeleton variant="Article" />
		</div>
	</div>
	<div class="mt-8 flex flex-col items-center justify-center gap-4 text-lesser" slot="noMore">
		<Squirrel size={48} />
		<span> No hay más artículos para mostrar. </span>
	</div>
</InfiniteLoading>
