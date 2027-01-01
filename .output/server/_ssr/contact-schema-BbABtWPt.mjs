import { n as object, r as string, t as email } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-schema-BbABtWPt.js
var contactSchema = object({
	name: string().trim().min(2, "Please enter your name.").max(100),
	email: email("Please enter a valid email.").max(254),
	company: string().trim().max(150).default(""),
	message: string().trim().min(10, "Please add a little more detail.").max(4e3),
	trap: string().max(200).default("")
});
//#endregion
export { contactSchema as t };
