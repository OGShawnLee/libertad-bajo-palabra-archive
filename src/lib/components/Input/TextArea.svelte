<script lang="ts">
	export let id: string;
	export let placeholder: string;
</script>

<textarea class="input-core select-n-text-area min-h-12 py-3 leading-relaxed" name={id} rows={1} {placeholder} />

<style>
	textarea {
		field-sizing: 'content';
	}
</style>
