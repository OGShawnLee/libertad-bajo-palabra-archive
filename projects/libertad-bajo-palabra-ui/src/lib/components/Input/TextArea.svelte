<script lang="ts">
	export let id: string;
	export let placeholder: string;
	export let value: string | null = '';
</script>

<textarea
	class="input-core select-n-text-area min-h-12 py-3 leading-8"
	name={id}
	rows={1}
	{placeholder}
	bind:value
/>

<style>
	textarea {
		field-sizing: content;
	}
</style>
