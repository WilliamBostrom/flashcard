import { c as create_ssr_component } from "../../../chunks/ssr.js";
import "../../../chunks/auth.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `${$$result.head += `<!-- HEAD_svelte-fctp53_START -->${$$result.title = `<title>Registrera - Flashcard App</title>`, ""}<!-- HEAD_svelte-fctp53_END -->`, ""} ${`<div class="min-h-screen flex items-center justify-center bg-gray-50" data-svelte-h="svelte-1ewnt0p"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>`}`;
});
export {
  Page as default
};
