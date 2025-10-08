const HttpResponse = require('../src/httpResponse');
const assert = require('assert');

describe('HttpResponse', () => {
    it('generates valid HTTP response', () => {
        const res = new HttpResponse({
            statusCode: 200,
            statusMessage: 'OK',
            headers: { 'Content-Type': 'text/plain' },
            body: 'Hello!'
        });
        const str = res.toString();
        assert(str.startsWith('HTTP/1.1 200 OK'));
        assert(str.includes('Content-Length: 6'));
        assert(str.includes('Content-Type: text/plain'));
        assert(str.endsWith('Hello!'));
    });

    it('auto sets Content-Length and Content-Type', () => {
        const res = new HttpResponse({ body: 'abc' });
        const str = res.toString();
        assert(str.includes('Content-Length: 3'));
        assert(str.includes('Content-Type: text/plain'));
    });
});
