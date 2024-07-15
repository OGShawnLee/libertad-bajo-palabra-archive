<script lang="ts">
  export let span: string;
</script>

<th
	class="{span} h-12 flex items-center justify-start font-general font-normal text-lesser-light dark:text-lesser"
>
	<slot />
</th>
