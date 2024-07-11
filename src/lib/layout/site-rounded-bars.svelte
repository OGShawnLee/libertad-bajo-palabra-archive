<script lang="ts">
  export let top: "top-28" | "top-14"; 
</script>

<div>
	<div class="fixed left-0 inset-y-0 w-1.5 md:w-3 bg-ground-light dark:bg-ground" />
	<div class="fixed left-1.5 -z-10 md:left-3 {top} w-64px h-64px bg-ground-light dark:bg-ground">
		<div class="w-full h-full bg-milleu-light dark:bg-milleu rounded-tl-xl" />
	</div>
	<div class="fixed right-0 inset-y-0 w-1.5 md:w-3 bg-ground-light dark:bg-ground" />
	<div class="fixed right-1.5 -z-10 md:right-3 {top} w-14 h-64px bg-ground-light dark:bg-ground">
		<div class="w-full h-full bg-milleu-light dark:bg-milleu rounded-tr-xl" />
	</div>
</div>