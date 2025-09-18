

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.2a7d32ad.js","_app/immutable/chunks/scheduler.b95eede2.js","_app/immutable/chunks/index.d04de27c.js","_app/immutable/chunks/navigation.7ef558d9.js","_app/immutable/chunks/singletons.6b5aefa2.js"];
export const stylesheets = ["_app/immutable/assets/0.da5d5218.css"];
export const fonts = [];
