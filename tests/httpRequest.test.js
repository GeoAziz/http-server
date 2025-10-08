const HttpRequest = require('../src/httpRequest');
const assert = require('assert');

describe('HttpRequest', () => {
    it('parses GET request with headers', () => {
        const raw = `GET /hello HTTP/1.1\r\nHost: example.com\r\nUser-Agent: test-agent\r\n\r\n`;
        const req = new HttpRequest(raw);
        assert.strictEqual(req.method, 'GET');
        assert.strictEqual(req.path, '/hello');
        assert.strictEqual(req.httpVersion, 'HTTP/1.1');
        assert.strictEqual(req.host, 'example.com');
        assert.strictEqual(req.userAgent, 'test-agent');
        assert.strictEqual(req.body, '');
    });

    it('parses POST request with body and content-length', () => {
        const raw = `POST /submit HTTP/1.1\r\nHost: test.com\r\nContent-Type: text/plain\r\nContent-Length: 11\r\n\r\nhello world`;
        const req = new HttpRequest(raw);
        assert.strictEqual(req.method, 'POST');
        assert.strictEqual(req.path, '/submit');
        assert.strictEqual(req.contentType, 'text/plain');
        assert.strictEqual(req.contentLength, 11);
        assert.strictEqual(req.body, 'hello world');
    });

    it('truncates body if no content-length', () => {
        const body = 'a'.repeat(9000);
        const raw = `POST /big HTTP/1.1\r\nHost: test.com\r\n\r\n${body}`;
        const req = new HttpRequest(raw);
        assert.strictEqual(req.body.length, 8192);
    });
});
