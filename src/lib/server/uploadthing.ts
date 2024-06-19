import { UPLOADTHING_SECRET } from "$env/static/private";
import { UTApi } from "uploadthing/server";

export default new UTApi({
	apiKey: UPLOADTHING_SECRET
});
