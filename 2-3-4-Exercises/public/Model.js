import {Observable, QueryRouter, Loader, sessionService, WebSocketClient} from '/js/src/index.js';
import Home from './home/Home.js';
import About from './about/About.js';

/**
 * Root of model tree
 * Handle global events: keyboard, websocket and router location change
 */
export default class Model extends Observable {
    /**
     * Load all sub-models and bind event handlers
     */
    constructor() {
        super();

        this.session = sessionService.get();
        this.session.personid = parseInt(this.session.personid, 10);

        this.loader = new Loader(this);
        this.loader.bubbleTo(this);

        // Setup router
        this.router = new QueryRouter();
        this.router.observe(this.handleLocationChange.bind(this));
        this.router.bubbleTo(this);

        // Taken from: https://github.com/AliceO2Group/WebUi/blob/7e8cbd9ee2870a6ee5fe6c8618baa0009727a225/Control/public/Model.js#L96
        this.home = new Home(this);
        this.home.bubbleTo(this);
        this.about = new About(this);
        this.about.bubbleTo(this);

        this.randomNumber = NaN;
        this._setupWebsocket();

        this.handleLocationChange(); // Init first page
    }

    /**
     * Initializes the WebSocket client and sets up a listener for server messages.
     * Specifically listens for messages with command 'random-number' and updates the model.
     *
     * @private
     */
    _setupWebsocket() {
        const ws = new WebSocketClient();

        ws.addListener('command', (message) => {
            if (message.command === 'random-number') {
                if (Number.isNaN(message.payload?.randomValue)) {
                    console.log('Received malformed payload from the "random-number" websocket:', message.payload);
                    return;
                }

                console.log('Received websocket ("random-number") payload:', message.payload);
                this.randomNumber = message.payload.randomValue;
                this.notify();
            }
        });
    }

    /**
     * Delegates sub-model actions depending on new location of the page
     */
    handleLocationChange() {
        switch (this.router.params.page) {
            case 'home':
            case 'about':
                break;
            default:
                this.router.go('?page=home');
                break;
        }
    }
}
