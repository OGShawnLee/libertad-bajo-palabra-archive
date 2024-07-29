<script>
	export let nowrap = false;
</script>

<p class="tip-tap-paragraph" class:min-w-max={nowrap}>
	<slot />
</p>

<style>
	:global(p > strong) {
		--uno: 'tip-tap-strong';
	}
</style>
