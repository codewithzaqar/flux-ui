export class Store {
	constructor(initialState = {}) {
		this.state = {...initialState};
		this._listeners = [];
	}

	getState() {
		return this.state;
	}

	setState(newState) {
		// Merge new state with old state
		this.state = {...this.state, ...newState};
		this._nortify();
	}

	subscribe(listener) {
		this._listeners.push(listener);

		// Return unsubcribe function
		return () => {
			this._listeners = this._listeners.filter(l => l!==listener);
		};
	}

	_nortify() {
		this._listeners.forEach(listener => listener(this.state));
	}
}