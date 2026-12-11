<script lang="ts">
	import { Moon, Sun } from "lucide-svelte";
	import { mode, setMode, toggleMode } from "mode-watcher";
	import { Button } from "@components";

	export let variant: "toggle" | "options" = "toggle";
</script>

{#if variant === "toggle"}
	<Button.Square
		size="size-10"
		icon={$mode === "dark" ? Sun : Moon}
		label={$mode === "dark" ? "Activar Modo Claro" : "Activar Modo Oscuro"}
		on:click={toggleMode}
	/>
{/if}

{#if variant === "options"}
	<div class="group flex items-center justify-between">
		<span
			class="text-lesser-light dark:text-lesser group-focus-within:text-summit-light dark:group-focus-within:text-summit"
		>
			Color
		</span>
		<div class="button-collection">
			<Button.Square
				size="size-10"
				icon={Sun}
				label="Activar Modo Claro"
				on:click={() => setMode("light")}
			/>
			<Button.Square
				size="size-10"
				icon={Moon}
				label="Activar Modo Oscuro"
				on:click={() => setMode("dark")}
			/>
		</div>
	</div>
{/if}
