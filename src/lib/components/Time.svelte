<script lang="ts">
	import { CalendarPlus, CalendarCog, BookOpen } from "lucide-svelte";
	import { f, formatter } from "$lib";

	export let variant: "absolute" | "relative" = "absolute";
	export let reading = 0;
	export let created_at: Date | null = null;
	export let updated_at: Date | null = null;
	export let joined_at: Date | null = null;
	export let iconless = false;

	function getRelativeDate(date: Date) {
		const now = new Date();
		const diff = now.getTime() - date.getTime();
		const seconds = Math.floor(diff / 1000);
		const minutes = Math.floor(seconds / 60);
		const hours = Math.floor(minutes / 60);
		const days = Math.floor(hours / 24);
		const months = Math.floor(days / 30);
		const years = Math.floor(months / 12);

		if (years > 0) {
			return f("Hace {0} año{1}", years, years > 1 ? "s" : "");
		} else if (months > 0) {
			return f("Hace {0} mes{1}", months, months > 1 ? "es" : "");
		} else if (days > 0) {
			return f("Hace {0} día{1}", days, days > 1 ? "s" : "");
		} else if (hours > 0) {
			return f("Hace {0} hora{1}", hours, hours > 1 ? "s" : "");
		} else if (minutes > 0) {
			return f("Hace {0} minuto{1}", minutes, minutes > 1 ? "s" : "");
		} else {
			return f("Hace {0} segundo{1}", seconds, seconds > 1 ? "s" : "");
		}
	}
</script>

{#if $$slots.default}
	<slot {formatter} {getRelativeDate} />
{:else if created_at || joined_at || reading || updated_at}
	<div class="icon-collection text-lesser">
		{#if joined_at}
			{@const friendlyFormatter = new Intl.DateTimeFormat("es-MX", {
				year: "numeric",
				month: "long",
				day: "numeric",
				weekday: "long"
			})}
			<div class="icon-group">
				{#if !iconless}
					<CalendarPlus size="16" />
				{/if}
				<time class="text-xs" datetime={joined_at.toISOString()}>
					Se unió el
					{friendlyFormatter.format(joined_at)}
				</time>
			</div>
		{/if}
		{#if created_at}
			<div class="icon-group">
				{#if !iconless}
					<CalendarPlus size="16" />
				{/if}
				<time class="text-xs" datetime={created_at.toISOString()}>
					{#if variant === "absolute"}
						{formatter.format(created_at)}
					{:else}
						{getRelativeDate(created_at)}
					{/if}
				</time>
			</div>
		{/if}
		{#if updated_at && updated_at.getTime() !== created_at?.getTime()}
			<div class="icon-group">
				{#if !iconless}
					<CalendarCog size="16" />
				{/if}
				<time class="text-xs" datetime={updated_at.toISOString()}>
					{#if variant === "absolute"}
						{formatter.format(updated_at)}
					{:else}
						{getRelativeDate(updated_at)}
					{/if}
				</time>
			</div>
		{/if}
		{#if reading}
			<div class="icon-group">
				{#if !iconless}
					<BookOpen size="16" />
				{/if}
				<span class="text-xs">{reading} minutos</span>
			</div>
		{/if}
	</div>
{/if}
