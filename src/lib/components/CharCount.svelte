<script lang="ts">
	import { getCharCountColour } from '$lib';

  export let maxlength: number
  export let minlength: number
  export let charCount: number;
</script>

<div class="text-14px font-victor">
  <span class="font-medium {getCharCountColour(charCount, minlength, maxlength)}">
    {charCount}
  </span>
  <span> / </span>
  <span class="font-bold"> {maxlength} </span>
</div>