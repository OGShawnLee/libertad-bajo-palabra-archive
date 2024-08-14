<script lang="ts">
	import { Button, Badge, Time } from "@components";
	import { ButtonBookmark } from "@layout/site-button";
	import { UserState } from "@state";
	import { DropdownMenu } from "bits-ui";
	import { ArrowUpRight, EllipsisVertical, Cog, UserSquare } from "lucide-svelte";
	import { fade } from "svelte/transition";
	import { f, isDefined } from "$lib";

	export let bookmark;

	const currentUser = UserState.getContext();
	const isOpinion = isDefined(bookmark.article.column);

	let isBookmarked = true;
</script>

<article class="grid items-center gap-6 sm:grid-cols-12">
	<img
		class="w-full h-full object-center object-fill rounded-md sm:col-span-4"
		src={bookmark.article.picture.image_url}
		alt={bookmark.article.picture.image_label}
	/>
	<div class="grid gap-6 sm:col-span-8">
		<header class="grid gap-3">
			{#if bookmark.article.column}
				<Badge.Column column={bookmark.article.column} />
			{:else}
				<Badge.Categories
					geographic_reach={bookmark.article.geographic_reach}
					topics={bookmark.article.topics}
				/>
			{/if}
			<div class="flex justify-between gap-6">
				<h3 class="heading">
					<a
						href="/{bookmark.article.column ? 'opinion' : 'article'}/{bookmark.article.id}"
						class="link"
					>
						{bookmark.article.title}
					</a>
				</h3>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger asChild let:builder>
						<Button.Square
							icon={EllipsisVertical}
							label="Opciones"
							size="size-10"
							builders={[builder]}
						/>
					</DropdownMenu.Trigger>
					<DropdownMenu.Content
						class="z-20"
						sideOffset={8}
						transition={fade}
						transitionConfig={{ duration: 150 }}
					>
						<div class="bg-milleu-light dark:bg-milleu">
							<DropdownMenu.Arrow
								class="border-l border-t border-button-light dark:border-button"
							/>
						</div>
						<div class="with-border w-xs p-1 bg-milleu-light dark:bg-milleu">
							<ButtonBookmark
								article_id={bookmark.article.id}
								bind:is_bookmarked={isBookmarked}
								let:BookmarkIcon
								let:label
							>
								<DropdownMenu.Item asChild let:builder>
									<button class="dropdown-item" type="submit" {...builder} use:builder.action>
										<BookmarkIcon size={18} />
										<span class="dropdown-item-label">
											{label}
										</span>
									</button>
								</DropdownMenu.Item>
							</ButtonBookmark>
							<DropdownMenu.Item
								class="dropdown-item"
								href="/{isOpinion ? 'opinion' : 'article'}/{bookmark.article.id}"
							>
								<ArrowUpRight size={18} />
								<span class="dropdown-item-label">Ver {isOpinion ? "Opinion" : "Artículo"}</span>
							</DropdownMenu.Item>
							{#if $currentUser && $currentUser.id === bookmark.article.author.id}
								{@const href = bookmark.article.draft
									? f(
											"/dashboard/editor/{0}/{1}/start",
											bookmark.article.draft.id,
											isOpinion ? "opinion" : "article"
										)
									: f(
											"/dashboard/editor/{0}/{1}/start?need-draft",
											bookmark.article.id,
											isOpinion ? "opinion" : "article"
										)}
								<DropdownMenu.Item class="dropdown-item" {href}>
									<Cog size={18} />
									<span class="dropdown-item-label">
										Editar {isOpinion ? "Opinión" : "Artículo"}
									</span>
								</DropdownMenu.Item>
							{/if}
							<DropdownMenu.Item
								class="dropdown-item"
								href="/profile/{bookmark.article.author.display_name}"
							>
								<UserSquare size={18} />
								<span class="dropdown-item-label"> Ver Autor </span>
							</DropdownMenu.Item>
						</div>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</div>
		</header>
		{#if bookmark.article.column}
			<div class="grid gap-3">
				<span class="text-sm">
					<span class="text-lesser">Por</span>
					<a href="/profile/{bookmark.article.author.display_name}" class="link font-medium">
						{bookmark.article.author.name}
					</a>
				</span>
				<Time
					variant="absolute"
					created_at={bookmark.article.created_at}
					updated_at={bookmark.article.updated_at}
				/>
			</div>
		{:else}
			<Time
				variant="absolute"
				created_at={bookmark.article.created_at}
				updated_at={bookmark.article.updated_at}
			/>
		{/if}
	</div>
</article>

<style>
	:global(.dropdown-item) {
		--uno: "icon-collection w-full px-3 h-10 bg-transparent select-none outline-none cursor-pointer transition duration-150 data-[highlighted]:bg-button-light data-[highlighted]:dark:bg-button";
	}

	:global(.dropdown-item-label) {
		--uno: "text-summit-light dark:text-summit text-sm";
	}
</style>
