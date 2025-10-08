const net = require('net');
const HttpRequest = require('./httpRequest');
const HttpResponse = require('./httpResponse');

const PORT = process.env.PORT || 8080;


const server = net.createServer((socket) => {
    let dataBuffer = Buffer.alloc(0);
    socket.on('data', (chunk) => {
        console.log('[DEBUG] Received data chunk:', chunk.toString('utf8'));
        dataBuffer = Buffer.concat([dataBuffer, chunk]);
        // Try to parse request
        try {
            const req = new HttpRequest(dataBuffer);
            console.log('[DEBUG] Parsed request:', {
                method: req.method,
                path: req.path,
                httpVersion: req.httpVersion,
                headers: req.headers,
                body: req.body
            });
            // Example: echo back request info as JSON
            const resBody = JSON.stringify({
                method: req.method,
                path: req.path,
                httpVersion: req.httpVersion,
                headers: req.headers,
                body: req.body
            }, null, 2);
            const res = new HttpResponse({
                statusCode: 200,
                statusMessage: 'OK',
                headers: { 'Content-Type': 'application/json' },
                body: resBody
            });
            console.log('[DEBUG] Sending response:', res.toString());
            socket.write(res.toString());
            socket.end();
        } catch (err) {
            console.error('[ERROR] Failed to parse request:', err);
            // If parsing fails, send 400
            const res = new HttpResponse({
                statusCode: 400,
                statusMessage: 'Bad Request',
                body: 'Invalid HTTP request.'
            });
            socket.write(res.toString());
            socket.end();
        }
    });
    socket.on('error', (err) => {
        console.error('[ERROR] Socket error:', err);
    });
});

server.listen(PORT, () => {
    console.log(`HTTP server listening on port ${PORT}`);
});
