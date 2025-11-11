const path = require('path');
const config = require('./config.js');

const {HttpServer, WebSocket, WebSocketMessage, LogManager} = require('@aliceo2/web-ui');

const logger = LogManager.getLogger('webui-workshop');

const http = new HttpServer(config.http, config.jwt, config.oAuth);
http.addStaticPath(path.join(__dirname, 'public'));

http.get('/details', (req, res) => {
    logger.infoMessage('Received GET /details');

    res.status(200).send([
        {"id": 1, "name": "Alice", "count": 3},
        {"id": 2, "name": "Bob", "count": 5},
        {"id": 3, "name": "Charlie", "count": 0},
        {"id": 4, "name": "Diana", "count": 7}
    ]);
});

const websocket = new WebSocket(http);

// Broadcast random number every 5 seconds
setInterval(() => {
    const randomValue = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);

    const message = new WebSocketMessage();
    message.command = 'random-number';
    message.payload = {
        randomValue,
    };

    logger.debugMessage(`Broadcasting 'random-number' message: ${JSON.stringify(message.json)}`)

    websocket.broadcast(message);
}, 5000);
