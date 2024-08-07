<script lang="ts">
	import { FormStepEnumeration } from "@schema/opinion";
	import { Separator, Text } from "@components";
	import { page } from "$app/stores";
	import { c, f, getEntriesOf } from "$lib";

	export let data;

	$: pathname = $page.url.pathname;
</script>

<main class="grid gap-10">
	<header>
		<h1 class="heading heading--1">Creando un nuevo artículo de opinión</h1>
		<Text.Paragraph>
			Cree un artículo de opinión paso a paso y guarde un borrador conforme avanza.
		</Text.Paragraph>
	</header>
	<Separator />
	<div class="grid items-start gap-12 md:grid-cols-12">
		<nav class="grid gap-12 md:col-span-4 lg:col-span-3">
			<div class="grid gap-6">
				{#each getEntriesOf(FormStepEnumeration) as [step, label], index (step)}
					{@const isActive = pathname.endsWith(step)}
					{@const href = data.draft
						? f("/dashboard/editor/{0}/opinion/{1}", data.draft.id, step)
						: f("/dashboard/editor/{0}/opinion", step)}

					{#if data.draft || step === "start"}
						<a {href} class="icon-collection hover:(bg-button-light dark:bg-button)">
							<div
								class={c("with-border size-12 grid-center", {
									"bg-accent-light text-ground-light dark:(bg-accent text-ground)": isActive
								})}
							>
								{index + 1}
							</div>
							<span class={isActive ? "text-summit-light dark:text-summit" : undefined}>
								{label}
							</span>
						</a>
					{:else}
						<div class="icon-collection opacity-50">
							<div class="with-border size-12 grid-center">
								{index + 1}
							</div>
							<span>{label}</span>
						</div>
					{/if}
				{/each}
			</div>
		</nav>
		<div class="md:col-span-8 lg:col-span-9">
			<slot />
		</div>
	</div>
</main>
