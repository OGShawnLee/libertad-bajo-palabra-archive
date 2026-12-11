<script lang="ts">
	import type { ActionResult } from "@sveltejs/kit";
	import { UserState } from "@state";
	import { Button, createToast } from "@components";
	import { BookmarkMinus, BookmarkPlus } from "lucide-svelte";
	import { enhance } from "$app/forms";
	import { f } from "$lib";

	export let article_id: string;
	export let is_bookmarked: boolean;

	const currentUser = UserState.getContext();

	function handleBookmark() {
		is_bookmarked = !is_bookmarked;
		return ({ result }: { result: ActionResult }) => {
			if (result.type === "success") {
				createToast({
					data: {
						title: f("Marcador {0}", is_bookmarked ? "creado" : "eliminado"),
						description: f(
							"Marcador ha sido {0} exitosamente.",
							is_bookmarked ? "creado" : "eliminado"
						),
						type: "SUCCESS"
					}
				});
			} else {
				is_bookmarked = !is_bookmarked;
				createToast({
					data: {
						title: f("Marcador no {0}", is_bookmarked ? "eliminado" : "creado"),
						description: f(
							"No ha sido posible {0} marcador.",
							is_bookmarked ? "eliminar" : "crear"
						),
						type: "ERROR"
					}
				});
			}
		};
	}
</script>

{#if $currentUser}
	{@const BookmarkIcon = is_bookmarked ? BookmarkMinus : BookmarkPlus}
	{@const label = is_bookmarked ? "Eliminar Marcador" : "Añadir a Marcadores"}
	<form action="/article?/toggle-bookmark" method="post" use:enhance={handleBookmark}>
		<input type="hidden" name="id" value={article_id} />
		<slot {BookmarkIcon} {label}>
			<Button.Square size="size-10" icon={BookmarkIcon} {label} type="submit" />
		</slot>
	</form>
{/if}
