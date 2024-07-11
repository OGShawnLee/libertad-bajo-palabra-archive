<script>
	import { join } from "$lib";

  let className = "";

  export { className as class };
</script>

<h2 class={join("uppercase text-2xl text-summit-light dark:text-summit font-semibold md:text-3xl", className)}>
  <slot />
</h2>