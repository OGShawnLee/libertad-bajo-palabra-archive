<script lang="ts">
	import { formatter } from "$lib"

	export let action: "EDIT" | "CREATE" | "PUBLISH" | "DELETE";
	export let target: "ARTICLE" | "COLUMN" | "DRAFT";
	export let date: Date;

	const icon = {
		"EDIT": "bxs-cog",
		"CREATE": "bxs-file",
		"DELETE": "bxs-trash",
		"PUBLISH": "bxs-news"
	};
</script>

<!-- MAY NOT BE ADDED -->

<div class="flex items-center gap-4">
	<i class="bx {icon[action]} text-5xl sm:text-3xl"></i>
	<div class="sm:(flex items-center gap-3)">
		<p>
			<a class="link font-medium text-summit-light dark:text-summit" href="/profile">Luis Donaldo Ortiz García</a>
			ha {action} un <a class="link font-medium underline" href="/article">{target}</a>
		</p>
		<div class="flex items-center gap-2 text-lesser-light dark:text-lesser text-sm">
			<i class="bx bx-time text-lg"></i>
			<span>{formatter.format(date)}</span>
		</div>
	</div>
</div>
