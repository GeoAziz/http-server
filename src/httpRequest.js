/**
 * HttpRequest class parses a raw HTTP request string or Buffer.
 * Exposes method, path, version, headers, and body as properties.
 * Handles Content-Length and body extraction.
 */
class HttpRequest {
    constructor(raw) {
        this.raw = raw;
        this.method = null;
        this.path = null;
        this.httpVersion = null;
        this.headers = {};
        this.body = null;
        this.contentLength = 0;
        this.contentType = null;
        this.userAgent = null;
        this.host = null;
        this._parse();
    }

    _parse() {
        // Convert Buffer to string if needed
        const reqStr = Buffer.isBuffer(this.raw) ? this.raw.toString('utf8') : this.raw;
        // Split header and body
        const [headerPart, ...bodyParts] = reqStr.split(/\r?\n\r?\n/);
        const bodyStr = bodyParts.join('\n\n');
        const lines = headerPart.split(/\r?\n/);
        // Parse request line
        const [method, path, version] = lines[0].split(' ');
        this.method = method;
        this.path = path;
        this.httpVersion = version;
        // Parse headers
        for (let i = 1; i < lines.length; i++) {
            const idx = lines[i].indexOf(':');
            if (idx === -1) continue;
            const key = lines[i].slice(0, idx).trim().toLowerCase();
            const value = lines[i].slice(idx + 1).trim();
            this.headers[key] = value;
            if (key === 'content-length') this.contentLength = parseInt(value, 10);
            if (key === 'content-type') this.contentType = value;
            if (key === 'user-agent') this.userAgent = value;
            if (key === 'host') this.host = value;
        }
        // Handle body
        if (this.contentLength > 0) {
            // If bodyStr is shorter than contentLength, truncate
            this.body = bodyStr.slice(0, this.contentLength);
        } else if (bodyStr.length > 0) {
            // No content-length: use up to 8KB
            this.body = bodyStr.slice(0, 8192);
        } else {
            this.body = '';
        }
    }
}

module.exports = HttpRequest;
