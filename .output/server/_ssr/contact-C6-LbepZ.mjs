import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { G as isRedirect, S as useRouter, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { u as Mail, x as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as PageIntro } from "./page-intro-Dsw1qJRv.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-CDo_Aha8.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as contactSchema } from "./contact-schema-BbABtWPt.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-C6-LbepZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var sendEnquiry = createServerFn({ method: "POST" }).inputValidator(contactSchema).handler(createSsrRpc("45c162b4731ce8757496d62913bb04bbb6ce40b9bd2fb5c96367897e5fe897be"));
function Contact() {
	const [error, setError] = (0, import_react.useState)("");
	const send = useServerFn(sendEnquiry);
	const mutation = useMutation({ mutationFn: send });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		label: "LET’S START A CONVERSATION",
		title: "Your next chapter starts with connection.",
		description: "Have a question about Operon, its product direction or how it could support your business? We’d love to hear from you."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section page-content contact-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "contact-info",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Talk to the team behind Operon." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For business enquiries, product questions and partnership conversations." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "mailto:hello@operon.business",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 19 }),
						"hello@operon.business ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A product by Prajwal." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "form-note",
					children: "Operon is currently in development. This is a product showcase, not a registration or subscription service."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "contact-form",
			onSubmit: (e) => {
				e.preventDefault();
				setError("");
				const f = new FormData(e.currentTarget);
				const parsed = contactSchema.safeParse(Object.fromEntries(f));
				if (!parsed.success) {
					setError(parsed.error.issues[0]?.message ?? "Please check your details.");
					return;
				}
				mutation.mutate({ data: parsed.data });
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "name",
					children: "Your name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "name",
					name: "name",
					autoComplete: "name",
					required: true,
					minLength: 2,
					maxLength: 100,
					placeholder: "Full name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "email",
					children: "Business email"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "email",
					name: "email",
					type: "email",
					autoComplete: "email",
					required: true,
					maxLength: 254,
					placeholder: "you@company.com"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: "company",
					children: ["Company ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "(optional)" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "company",
					name: "company",
					autoComplete: "organization",
					maxLength: 150,
					placeholder: "Company name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "message",
					children: "How can we help?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "message",
					name: "message",
					required: true,
					minLength: 10,
					maxLength: 4e3,
					placeholder: "Tell us a little about your business or question…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "trap",
					name: "trap",
					tabIndex: -1,
					"aria-hidden": "true",
					autoComplete: "off"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					className: "button button-dark",
					disabled: mutation.isPending || mutation.data?.ok === true,
					children: [mutation.isPending ? "Sending your enquiry…" : mutation.data?.ok ? "Enquiry received" : "Send Enquiry", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
				}),
				mutation.data?.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "form-message",
					children: "Thank you. Your enquiry has been received."
				}) : error || mutation.isError || mutation.data?.ok === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "form-message",
					children: error || "We couldn’t send your enquiry. Please try again."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "form-note",
					children: [
						"By sending an enquiry, you agree to our",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/privacy",
							className: "underline",
							children: "Privacy Policy"
						}),
						". We store your details to respond to your message."
					]
				})
			]
		})]
	})] });
}
//#endregion
export { Contact as component };
