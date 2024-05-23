<script lang="ts" context="module">
	import { X } from 'lucide-svelte';
  import { Toast, ToastGroup, useToast } from "malachite-ui";
	import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';

	export const toast = useToast(6_000, {
		error: "bg-red-500",
		success: "bg-green-500",
		warning: "bg-yellow-500",
		info: "bg-indigo-500",
	});
</script>

<ToastGroup class="fixed bottom-12 left-12 | grid gap-3" {toast}>
	{#each $toast as { id, title, message, type } (id)}
		{@const indicatorColour = toast.getToastTypeClassName(type)}
		<div
			class="relative rounded-md overflow-hidden shadow-lg font-inter"
			animate:flip={{ duration: 500 }}
			in:fly={{ duration: 150, x: '-100%' }}
			out:fly={{ duration: 150, x: '-100%' }}
		>
			<Toast class="p-6 bg-light-200/80 backdrop-filter backdrop-blur-sm" {id} let:close >
				<div class="flex items-center gap-3">
					<h3 class="font-bold">{title}</h3>
					<div class="size-3 rounded-full {indicatorColour}"/>
				</div>
				<p class="text-sm">{message}</p>
				<button 
					class="absolute top-0 right-0 size-9 grid-center bg-light-300/50 rounded-bl-lg hover:bg-white/90"
					type="button"
					aria-label="Cerrar Notificación"
					on:click={close}
				>
					<X class="text-black" size={18}/>
				</button>
			</Toast>
		</div>
	{/each}
</ToastGroup>