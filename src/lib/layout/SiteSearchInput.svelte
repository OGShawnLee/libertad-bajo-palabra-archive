<script lang="ts">
  import { Search } from "lucide-svelte";

  export let term = "";
</script>

<form class="w-full" action="/search?" method="GET">
  <div class="relative w-full flex items-center gap-3">
    <Search class="absolute" size={22} />
    <input 
      class="h-16 pl-9 w-full border-b-2 border-neutral-200 font-inter outline-none" 
      name="term" 
      placeholder="¿Qué desea buscar?"
      bind:value={term}
    />
  </div>
</form>