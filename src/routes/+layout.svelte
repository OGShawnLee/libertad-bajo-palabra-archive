<script>
	import * as Font from "$lib/assets/fonts";
	import "uno.css";
	import "@unocss/reset/tailwind-compat.css";
	import { ModeWatcher } from "mode-watcher";
	import { UserState } from "@state";
	import { Toaster } from "@components";

	export let data;

	const currentUser = UserState.mount(data.currentUser);
	$: currentUser.set(data.currentUser);
</script>

<link rel="preload" href={Font.GeistBold} as="font" type="font/woff2" crossorigin="anonymous" />
<link rel="preload" href={Font.GeistMedium} as="font" type="font/woff2" crossorigin="anonymous" />
<link rel="preload" href={Font.GeistSemibold} as="font" type="font/woff2" crossorigin="anonymous" />
<link rel="preload" href={Font.GeistRegular} as="font" type="font/woff2" crossorigin="anonymous" />

<ModeWatcher defaultMode="system" />
<Toaster />

<slot />

<style>
	@font-face {
		font-display: swap;
		font-family: 'Geist';
		font-style: normal;
		font-weight: 400;
		src: url('$lib/assets/fonts/Geist-Regular.woff2') format('woff2');
	}

	@font-face {
		font-display: swap;
		font-family: 'Geist';
		font-style: normal;
		font-weight: 500;
		src: url('$lib/assets/fonts/Geist-Medium.woff2') format('woff2');
	}

	@font-face {
		font-display: swap;
		font-family: 'Geist';
		font-style: normal;
		font-weight: 600;
		src: url('$lib/assets/fonts/Geist-SemiBold.woff2') format('woff2');
	}

	@font-face {
		font-display: swap;
		font-family: 'Geist';
		font-style: normal;
		font-weight: 700;
		src: url('$lib/assets/fonts/Geist-Bold.woff2') format('woff2');
	}

	:global(body) {
		--uno: "bg-milleu-light dark:bg-milleu font-geist text-common-light dark:text-common";
	}
</style>
