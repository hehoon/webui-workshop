import {Observable} from '/js/src/index.js';

/**
 * Represents the Home model with a username.
 * Extends Observable to allow reactive updates to subscribers.
 */
export default class Home extends Observable {
    /**
     * Creates an instance of Home.
     */
    constructor() {
        super();
        /**
         * The current username
         * @type {string}
         */
        this.userName = '';
    }

    /**
     * Returns the current username.
     *
     * @returns {string} The username.
     */
    getUserName() {
        return this.userName;
    }

    /**
     * Sets the username and notifies all observers.
     *
     * @param {string} name - The new username.
     */
    setUserName(name) {
        this.userName = name;
        this.notify();
    }
}
