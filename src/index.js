import { Store } from './store.js'
import { createRenderer } from './renderer.js'

const FluxUI = {
	createStore: (initialState) => new Store(initialState),
	createRenderer: (container) => createRenderer(container)
};

export default FluxUI;