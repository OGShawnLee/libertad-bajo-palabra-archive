<script lang="ts">
  export let title = "";
</script>

<svelte:head>
  <title>LBT - Nueva Noticia</title>
</svelte:head>

<header class="relative h-12 flex items-center mb-9">
  <h1 class="text-3xl font-bold">
    <slot> {title} </slot>
  </h1>
  <div 
    class="absolute h-full w-1.75 bg-orange-400 rounded-md bottom-1/2 transform translate-y-1/2 -left-6" 
  />
</header>