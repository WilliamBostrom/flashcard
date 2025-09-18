import { c as create_ssr_component } from "../../chunks/ssr.js";
import "../../chunks/auth.js";
const app = "";
const Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `<nav class="bg-blue-600 text-white shadow-lg"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between h-16"><div class="flex items-center" data-svelte-h="svelte-1ai2r3v"><a href="/" class="text-xl font-bold">Flashcard App</a></div> <div class="flex items-center space-x-4">${`<div class="animate-pulse bg-blue-500 h-8 w-20 rounded"></div>`}</div></div></div></nav> <main class="min-h-screen bg-gray-50">${slots.default ? slots.default({}) : ``}</main>`;
});
export {
  Layout as default
};
