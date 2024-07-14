<script lang="ts">
	export let height: 'h-10' | 'h-12';
  export let text = "";
	export let type: 'button' | 'submit' = 'button';
	export let main = false;
</script>

<button
	class="button {height} {main
		? 'px-8 uppercase font-medium text-lg tracking-widest'
		: 'px-4'} flex items-center justify-center font-general"
	class:button--main={main}
	{type}
	on:click
>
	<slot> {text} </slot> 
</button>
