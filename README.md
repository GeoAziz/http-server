# js-http-server

A JavaScript HTTP server that parses HTTP requests from scratch, exposes request details, and generates valid HTTP responses. 

## Features
- Parses HTTP requests (method, path, version, headers, body)
- Handles Content-Length and body extraction
- Exposes request info via `HttpRequest` class
- Generates valid HTTP responses via `HttpResponse` class
- TCP server using Node.js `net` module
- Docker support for easy deployment
- Unit and integration tests

## Usage

### Local
1. Install dependencies:
	```bash
	npm install
	```
2. Start the server:
	```bash
	node src/server.js
	```
3. Send HTTP requests to `localhost:8080` (default)

#### Example Debug Logs

When you run the server and make a request, you will see detailed debug output:

```
$ node src/server.js
HTTP server listening on port 8080
[DEBUG] Received data chunk: GET / HTTP/1.1
Host: localhost:8080
User-Agent: curl/7.88.1
Accept: */*


[DEBUG] Parsed request: {
	method: 'GET',
	path: '/',
	httpVersion: 'HTTP/1.1',
	headers: {
		host: 'localhost:8080',
		'user-agent': 'curl/7.88.1',
		accept: '*/*'
	},
	body: ''
}
[DEBUG] Sending response: HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 182

{
	"method": "GET",
	"path": "/",
	"httpVersion": "HTTP/1.1",
	"headers": {
		"host": "localhost:8080",
		"user-agent": "curl/7.88.1",
		"accept": "*/*"
	},
	"body": ""
}
```

#### Example curl Output

In another terminal:

```
$ curl -i http://localhost:8080/
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 182

{
	"method": "GET",
	"path": "/",
	"httpVersion": "HTTP/1.1",
	"headers": {
		"host": "localhost:8080",
		"user-agent": "curl/7.88.1",
		"accept": "*/*"
	},
	"body": ""
}
```

### Docker
1. Build the image:
	```bash
	docker build -t js-http-server .
	```
2. Run the container:
	```bash
	docker run -p 8080:8080 js-http-server
	```

## Testing
Install dev dependencies and run tests:
```bash
npm install --save-dev mocha
npx mocha tests/
```

## Design
- **HttpRequest**: Parses raw HTTP request, exposes method, path, version, headers, body, and key headers as properties. Handles Content-Length and body truncation (8KB max if missing).
- **HttpResponse**: Accepts status, headers, body, and generates valid HTTP response string. Ensures Content-Length and Content-Type.
- **Server**: Uses Node.js `net` to accept TCP connections, parse requests, and send responses.

## Example
```js
const HttpRequest = require('./src/httpRequest');
const req = new HttpRequest(rawRequestString);
console.log(req.method, req.path, req.headers, req.body);

const HttpResponse = require('./src/httpResponse');
const res = new HttpResponse({ statusCode: 200, body: 'OK' });
console.log(res.toString());
```

## License
MIT
