<script lang="ts">
	export let title: "Editor" | "Noticias" | "Dashboard";
</script>

<a class="relative flex gap-3 | text-2xl" href="/">
	<span class="uppercase font-black text-top-light dark:text-top"> LBP </span>
	<span> | </span>
	<span class="uppercase text-main-light dark:text-main"> {title} </span>
</a>
