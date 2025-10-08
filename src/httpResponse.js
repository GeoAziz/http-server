/**
 * HttpResponse class generates a valid HTTP response string.
 * Accepts status code, status message, headers, and body.
 * Ensures Content-Length and Content-Type headers are set.
 */
class HttpResponse {
    constructor({
        statusCode = 200,
        statusMessage = 'OK',
        headers = {},
        body = ''
    } = {}) {
        this.statusCode = statusCode;
        this.statusMessage = statusMessage;
        this.headers = Object.assign({}, headers);
        this.body = body || '';
        // Ensure Content-Length and Content-Type
        if (!this.headers['Content-Length']) {
            this.headers['Content-Length'] = Buffer.byteLength(this.body, 'utf8');
        }
        if (!this.headers['Content-Type']) {
            this.headers['Content-Type'] = 'text/plain; charset=utf-8';
        }
    }

    toString() {
        const statusLine = `HTTP/1.1 ${this.statusCode} ${this.statusMessage}`;
        const headerLines = Object.entries(this.headers)
            .map(([k, v]) => `${k}: ${v}`)
            .join('\r\n');
        return `${statusLine}\r\n${headerLines}\r\n\r\n${this.body}`;
    }
}

module.exports = HttpResponse;
