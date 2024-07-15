<script>
	export let nowrap = false;
</script>

<p class="font-general leading-8" class:min-w-max={nowrap}>
	<slot />
</p>

<style>
	:global(p > strong) {
		--uno: "font-semibold";
	}
</style>