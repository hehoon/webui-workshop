import {Loader, Observable, RemoteData} from '/js/src/index.js';

/**
 * Represents the About section with fetchable details.
 * Extends Observable to allow reactive updates to subscribers.
 */
export default class About extends Observable {
    /**
     * Creates an instance of About.
     */
    constructor() {
        super();
        /**
         * Current state of details (RemoteData)
         * @type {RemoteData<Array<any>>}
         */
        this.details = RemoteData.notAsked();

        /**
         * Number of times details have been requested
         * @type {number}
         */
        this.requestedTimes = 0;
    }

    /**
     * Fetches details asynchronously from the server.
     * Updates internal RemoteData state accordingly.
     * Errors are handled internally and logged; no exceptions are thrown.
     */
    async getDetails() {
        this._incrementRequestedTimes();

        try {
            this._setDetails(RemoteData.loading());

            const loader = new Loader();
            const {result, ok} = await loader.get('/api/details');

            if (!ok) {
                console.error('GET Request to "/api/details" failed');
                this._setDetails(RemoteData.failure(new Error('GET Request to "/api/details" failed')));
                return;
            }
            if (!Array.isArray(result)) {
                console.error('Expected JSON array, got:', result);
                this._setDetails(RemoteData.failure(new Error('JSON data is not an array')));
                return;
            }

            this._setDetails(RemoteData.success(result));
        } catch (error) {
            console.error('Failed to get details:', error);
            this._setDetails(RemoteData.failure(error));
        }
    }

    /**
     * Sets the details state and notifies subscribers.
     *
     * @param {RemoteData<Array<any>>} remoteData - The new remote data state.
     * @private
     */
    _setDetails(remoteData) {
        this.details = remoteData;
        this.notify();
    }

    /**
     * Returns the number of times details have been requested.
     *
     * @returns {number}
     */
    getRequestedTimes() {
        return this.requestedTimes;
    }

    /**
     * Increments the requestedTimes counter and notifies all observers.
     *
     * @private
     */
    _incrementRequestedTimes() {
        ++this.requestedTimes;
        this.notify();
    }

    /**
     * Returns a view-friendly representation of the current details state.
     *
     * The result is a discriminated object:
     * - `{ type: 'data', content: Array }` when data is successfully loaded
     * - `{ type: 'message', content: string }` when the state is NotAsked, Loading, or Failure
     *
     * This is useful for rendering views without relying on deprecated RemoteData helpers.
     *
     * @returns {{type: 'data', content: Array}|{type: 'message', content: string}}
     */
    getDetailsViewModel() {
        return this.details.match({
            NotAsked: () => ({type: 'message', content: 'Data has not been fetched from the server'}),
            Loading: () => ({type: 'message', content: 'Loading, please wait...'}),
            Success: (data) => ({type: 'data', content: data}),
            Failure: (error) => ({type: 'message', content: `An error has occurred: ${error.message}`}),
        });
    }

}
