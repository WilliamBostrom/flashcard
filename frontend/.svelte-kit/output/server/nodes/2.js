

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.97be85cc.js","_app/immutable/chunks/scheduler.b95eede2.js","_app/immutable/chunks/index.d04de27c.js","_app/immutable/chunks/navigation.7ef558d9.js","_app/immutable/chunks/singletons.6b5aefa2.js"];
export const stylesheets = [];
export const fonts = [];
