

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.24dc28ff.js","_app/immutable/chunks/scheduler.b95eede2.js","_app/immutable/chunks/index.d04de27c.js","_app/immutable/chunks/singletons.6b5aefa2.js"];
export const stylesheets = [];
export const fonts = [];
