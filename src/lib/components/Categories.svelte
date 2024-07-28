<script lang="ts">
  export let bigger = false;
  export let geographic_reach: "LOCAL" | "STATAL" | "NATIONAL" | "INTERNATIONAL" = "NATIONAL";
  export let topics: string[] = ["Crimen"];

  const labels = {
		LOCAL: 'Local',
		STATAL: 'Estatal',
		NATIONAL: 'Nacional',
		INTERNATIONAL: 'Internacional'
	};
  const label = labels[geographic_reach];
</script>

<div class="flex gap-2">
  <span class="category category--reach {bigger ? 'text-sm' : 'text-xs'}">{label}</span>
  {#each topics as topic}
    <span class="category category--topic {bigger ? 'text-sm' : 'text-xs'}">{topic}</span>
  {/each}
</div>