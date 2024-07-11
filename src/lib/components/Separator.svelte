<script lang="ts">
  import { Separator }  from "bits-ui";
  import { join } from "$lib"

  let className = "";

  export { className as class };
</script>

<Separator.Root class={join("h-6 min-w-0.5 bg-button-light dark:bg-button", className)} />
