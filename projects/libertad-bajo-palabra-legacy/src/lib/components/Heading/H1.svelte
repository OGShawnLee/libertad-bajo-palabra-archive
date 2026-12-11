<script>
  export let screenreader = false
</script>

<h1 class="uppercase font-bold font-roboto text-4xl text-top-light dark:text-top" class:sr-only={screenreader}>
  <slot/>
</h1>