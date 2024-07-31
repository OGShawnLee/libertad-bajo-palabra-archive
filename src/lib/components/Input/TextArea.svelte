<script lang="ts">
	export let id: string;
	export let placeholder: string;
	export let value: string | null = "";
</script>

<textarea class="input-textarea" name={id} rows={1} {placeholder} bind:value />

<style>
	textarea {
		field-sizing: content;
	}
</style>
