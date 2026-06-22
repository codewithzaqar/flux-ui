export function createRenderer(container) {
	return (viewFn, store) => {
		const render = () => {
			const html = viewFn(store.getState());

			// WARNING: Alpha version uses innerHTML
			// Do not use with untrusted user input.
			container.innerHTML = html;

			bindEvents(container, store);
		};

		// Initial Render
		render();

		// Subscribe to changes
		store.subscribe(render);
	};
}

function bindEvents(root, store) {
	root.addEventListener('click', (e) => {
		const target = e.target.closest('[data-action]');
		if (!target) return;

		const action = target.dataset.action;
		const payload = target.dataset.payload;

		// Simple convention: dispatch an event or update state directly
		// For v0.0.1a01, we just it. In v0.0.2 we will add reducers.
		console.log(`[FluxUI] Action: ${action}, Payload: ${payload}`);

		// Example direct mutation for demo purposes
		if (action === 'increment') {
			store.setState({ count: store.getState().count + 1 });
		} else if (action === 'decrement') {
			store.setState({ count: store.getState().count - 1 });
		}
	});
}