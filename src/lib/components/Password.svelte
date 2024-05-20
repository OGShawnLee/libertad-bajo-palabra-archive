<script lang="ts">
  import type { InputConstraint } from 'sveltekit-superforms';
  import { Input } from '$lib/components';
  import { Eye, EyeOff } from 'lucide-svelte'

  export let constraints: InputConstraint | undefined = undefined;
  export let label: string;
  export let maxlength: number;
  export let minlength: number;
  export let placeholder: string;
  export let small = false;
  export let value = '';
  
  let type = 'password';

  function toggleInputType() {
    type = type === 'password' ? 'text' : 'password';
  }
</script>

<Input
  {placeholder}
  {label}
  {minlength}
  {maxlength}
  {type}
  {constraints}
  {small}
  bind:value
>
  <button
    class="h-12 px-3 grid place-content-center bg-light-500 rounded-md font-medium hover:bg-light-200 shadow-md"
    type="button"
    on:click={toggleInputType}
  >
    <svelte:component this={ type === 'password' ? Eye : EyeOff } class="text-black" />
  </button>
</Input>