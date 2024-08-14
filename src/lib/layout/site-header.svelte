<script lang="ts">
	import SiteMenu from "./site-menu.svelte";
	import SiteModeToggle from "./site-mode-toggle.svelte";
	import SiteLogo from "./site-logo.svelte";
	import { SiteButton } from "./site-button";
	import { Button, Social } from "@components";
	import { UserState } from "@state";
	import { Search } from "lucide-svelte";

	export let variant: "dashboard" | "public" = "public";

	const user = UserState.getContext();

	function useWindowListener<K extends keyof WindowEventMap>(
		type: K,
		listener: (this: Window, ev: WindowEventMap[K]) => any,
		options?: boolean | AddEventListenerOptions
	) {
		window.addEventListener(type, listener, options);
		return () => window.removeEventListener(type, listener, options);
	}

	function getPageHeight() {
		return document.body.scrollHeight - document.body.clientHeight;
	}

	// this took a gazillion hours to get right
	function moveOnScrollDown(
		element: HTMLElement,
		settings: {
			offset?: number;
			position?: "top" | "bottom";
			static?: boolean;
			translateClassName?: string;
			mobileOnly?: boolean;
		}
	) {
		if (settings?.static) return;

		const box = element.getBoundingClientRect();
		// offset is the number of pixels the user has to scroll up before the element is revealed
		const offset = settings.offset || 0;
		const translateClassName = settings.translateClassName || "-translate-y-full";
		const position = settings.position || "top";
		const mobileOnly = settings.mobileOnly || false;

		// safeZone is meant to prevent leaving a huge gap at the top/bottom of the page
		// if the user hasnt scrolled past the safe zone we dont want to hide the element
		let safeZone = box.height;
		let previousY = window.scrollY;

		// make sure all the classNames here are in the safelist in uno.config.ts if this fn is not inside of a svelte file
		element.classList.add("transition", "transform", "ease-in", "duration-150");
		if (mobileOnly) element.classList.add("sm:transform-none");
		return {
			destroy: useWindowListener("scroll", () => {
				const currentY = window.scrollY;

				// fix a bug where the element is hidden when the page loads
				if (window.scrollY === 0) {
					return element.classList.remove(translateClassName);
				}

				if (position === "bottom") {
					// ? maybe we can do this with an intersection observer?
					// we have to recompute the safe zone because the page height might have changed
					if (currentY > previousY) {
						// only recalculate safeZone if user is scrolling down
						safeZone = getPageHeight() - box.height;
					}

					// if the user has scrolled into the safe zone we show the element
					if (window.scrollY >= safeZone) {
						return element.classList.remove(translateClassName);
					}
				} else if (position === "top" && window.scrollY <= safeZone) {
					return element.classList.remove(translateClassName);
				}

				if (currentY > previousY) {
					element.classList.add(translateClassName);
				} else if (currentY < previousY - offset) {
					element.classList.remove(translateClassName);
				}

				previousY = currentY;
			})
		};
	}
</script>

<header
	class="fixed inset-x-0 z-10 bg-milleu-light/95 dark:bg-milleu/95 border-b border-button-light dark:border-button backdrop-filter backdrop-blur-sm"
	use:moveOnScrollDown={{
		position: "top",
		offset: 36,
		static: variant === "dashboard",
		mobileOnly: true
	}}
>
	<div class="wrapper h-14 flex items-center justify-between">
		{#if variant === "public"}
			<div class="flex gap-8">
				<SiteLogo variant="main" />
				<div class="site-header-link-group hidden sm:flex">
					<a class="site-header-link" href="/">Inicio</a>
					{#if $user}
						<a class="site-header-link" href="/dashboard">Dashboard</a>
					{/if}
				</div>
			</div>
			<SiteMenu>
				<Button.Square size="size-10" icon={Search} label="Ir a Busqueda" href="/search" />
				<SiteButton.CreateContent />
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}
		{#if variant === "dashboard"}
			<div class="flex items-center gap-8">
				<div class="flex items-center gap-8">
					<SiteLogo variant="dashboard" />
					<a href="/dashboard" class="link hidden text-sm sm:inline">Inicio</a>
					<a href="/" class="link hidden text-sm sm:inline">Sitio Principal</a>
				</div>
			</div>
			<SiteMenu variant="dashboard">
				<SiteButton.CreateContent />
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}
	</div>
	{#if $$slots.default}
		<div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto text-sm">
			<slot />
		</div>
	{/if}
</header>
