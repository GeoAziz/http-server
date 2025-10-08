# How to Run js-http-server

## Local (Node.js)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node src/server.js
   ```
3. Send HTTP requests (e.g. with curl):
   ```bash
   curl -i http://localhost:8080/
   ```

---

## Docker

1. Build the Docker image:
   ```bash
   docker build -t js-http-server .
   ```
2. Run the server in a container:
   ```bash
   docker run -p 8080:8080 js-http-server
   ```
3. Send HTTP requests (e.g. with curl):
   ```bash
   curl -i http://localhost:8080/
   ```
