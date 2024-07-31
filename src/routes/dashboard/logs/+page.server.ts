import auth from "@auth";
import e, { getClient } from "@db";
import { error } from "@sveltejs/kit";
import { useAwait } from "$lib";

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const logs = await useAwait(() => {
		return e
			.select(e.Log, (log) => ({
				id: true,
				created_at: true,
				action: true,
				record: {
					id: true,
					title: true
				},
				filter: e.op(log.author.id, "=", e.uuid(currentUser.id)),
				order_by: {
					expression: log.created_at,
					direction: "DESC"
				}
			}))
			.run(getClient());
	});

	if (logs.failed) {
		throw error(500, { message: "No ha sido posible caragar sus registros." });
	}

	return { logs: logs.data };
}
