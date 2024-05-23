<script>
  import { Header } from "$lib/layout";
</script>

<Header />

<div class="min-h-100vh">
  <div class="flex flex-col md:max-w-4xl xl:max-w-5xl mx-auto mt-24 mb-12">
    <slot />
  </div>
</div>