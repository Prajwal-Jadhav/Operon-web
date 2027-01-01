import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/client.server-CbnN_PDP.js
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		return fetch(input, {
			...init,
			headers
		});
	};
}
function createSupabaseServerClient(keyName) {
	const SUPABASE_URL = processModule.env["SUPABASE_URL"];
	const supabaseKey = processModule.env[keyName];
	if (!SUPABASE_URL || !supabaseKey) {
		const message = `Missing Supabase environment variable(s): ${[...!SUPABASE_URL ? ["SUPABASE_URL"] : [], ...!supabaseKey ? [keyName] : []].join(", ")}. Configure the Supabase connection.`;
		console.error(`[Supabase] ${message}`);
		throw new Error(message);
	}
	return createClient(SUPABASE_URL, supabaseKey, {
		global: { fetch: createSupabaseFetch(supabaseKey) },
		...keyName === "SUPABASE_PUBLISHABLE_KEY" ? { accessToken: async () => supabaseKey } : {},
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		}
	});
}
function lazySupabaseServerClient(keyName) {
	let client;
	return new Proxy({}, { get(_, prop, receiver) {
		if (!client) client = createSupabaseServerClient(keyName);
		return Reflect.get(client, prop, receiver);
	} });
}
lazySupabaseServerClient("SUPABASE_PUBLISHABLE_KEY");
var supabaseAdmin = lazySupabaseServerClient("SUPABASE_SERVICE_ROLE_KEY");
//#endregion
export { supabaseAdmin };
