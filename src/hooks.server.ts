export function handle({ event, resolve }) {
	return resolve(event, {
		transformPageChunk(input) {
			return input.html.replace(
				"%unocss-svelte-scoped.global%",
				"unocss_svelte_scoped_global_styles"
			);
		}
	});
}