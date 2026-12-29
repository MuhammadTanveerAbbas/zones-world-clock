// Node 26 defines its own experimental localStorage global on globalThis.
// Without --localstorage-file it is undefined, and it shadows the jsdom
// implementation, so the test environment ends up with no usable storage.
// Install a small in-memory Storage implementation when that happens.

function createStorage(): Storage {
	const data = new Map<string, string>();
	return {
		get length() {
			return data.size;
		},
		key(index: number) {
			return Array.from(data.keys())[index] ?? null;
		},
		getItem(key: string) {
			return data.has(String(key)) ? (data.get(String(key)) as string) : null;
		},
		setItem(key: string, value: string) {
			data.set(String(key), String(value));
		},
		removeItem(key: string) {
			data.delete(String(key));
		},
		clear() {
			data.clear();
		},
	};
}

for (const name of ["localStorage", "sessionStorage"] as const) {
	if (!globalThis[name]) {
		Object.defineProperty(globalThis, name, {
			configurable: true,
			value: createStorage(),
		});
	}
}
