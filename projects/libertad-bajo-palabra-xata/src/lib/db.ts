import { XataClient } from '$lib/xata';
import { XATA_API_KEY, XATA_BRANCH } from '$env/static/private';

let instance: XataClient | undefined = undefined;

export function getXataClient() {
	if (instance) return instance;
	instance = new XataClient({
		apiKey: XATA_API_KEY,
		branch: XATA_BRANCH
	});
	return instance;
}
