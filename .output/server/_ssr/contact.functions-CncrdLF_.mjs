import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as contactSchema } from "./contact-schema-BbABtWPt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact.functions-CncrdLF_.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var sendEnquiry_createServerFn_handler = createServerRpc({
	id: "45c162b4731ce8757496d62913bb04bbb6ce40b9bd2fb5c96367897e5fe897be",
	name: "sendEnquiry",
	filename: "src/lib/contact.functions.ts"
}, (opts) => sendEnquiry.__executeServer(opts));
var sendEnquiry = createServerFn({ method: "POST" }).inputValidator(contactSchema).handler(sendEnquiry_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-CbnN_PDP.mjs");
	const id = crypto.randomUUID();
	const { error } = await supabaseAdmin.from("contact_submissions").insert({
		id,
		name: data.name,
		email: data.email,
		company: data.company,
		message: data.message
	});
	if (error) {
		console.error("Enquiry could not be stored", error.code);
		return { ok: false };
	}
	return { ok: true };
});
//#endregion
export { sendEnquiry_createServerFn_handler };
