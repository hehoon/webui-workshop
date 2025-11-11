const {HttpServer, WebSocket, WebSocketMessage, LogManager, LogLevel} = require('@aliceo2/web-ui');

const logger = LogManager.getLogger('server');

const jwtConfig = {
    expiration: '30s',
}

const server = new HttpServer(
    {
        port: 8080,
    },
    jwtConfig,
);
const wServer = new WebSocket(server);

server.addStaticPath('public');

server.get('/hello', (req, res) => {
    logger.infoMessage('Hello World GET endpoint', {
        level: LogLevel.OPERATIONS,
    });
    res.status(200).json({message: 'Hello!'})
}, {public: true});

wServer.bind('hello', () => {
    const message = new WebSocketMessage();
    message.command = 'hello-back';
    message.payload = {
        message: 'hello back',
    };
    return message;
});
