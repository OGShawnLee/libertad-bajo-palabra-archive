<script lang="ts">
	export let height: 'h-10' | 'h-12';
	export let text = '';
	export let type: 'button' | 'submit' = 'button';
	export let main = false;
</script>

<button
	class="button {height} {main ? 'button--main' : 'px-4'} flex items-center justify-center"
	{type}
	on:click
>
	<slot>{text}</slot>
</button>
