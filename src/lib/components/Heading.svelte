<script lang="ts">
  export let title = "";
</script>

<header class="relative h-16 mb-12 flex items-center">
  <h1 class="text-3xl font-inter font-semibold">
    <slot> {title} </slot>
  </h1>
  <div 
    class="absolute h-full w-1.75 bg-blue-400 rounded-md bottom-1/2 transform translate-y-1/2 -left-9"
  />
</header>