const net = require('net');
const assert = require('assert');
const child_process = require('child_process');

describe('Server', function() {
    let serverProcess;
    before(function(done) {
        serverProcess = child_process.spawn('node', ['src/server.js'], { stdio: 'ignore' });
        setTimeout(done, 500); // Wait for server to start
    });
    after(function() {
        serverProcess.kill();
    });
    it('responds to HTTP GET', function(done) {
        const client = net.createConnection({ port: 8080 }, () => {
            client.write('GET / HTTP/1.1\r\nHost: localhost\r\n\r\n');
        });
        let data = '';
        client.on('data', chunk => { data += chunk.toString(); });
        client.on('end', () => {
            assert(data.includes('HTTP/1.1 200 OK'));
            assert(data.includes('Content-Type: application/json'));
            done();
        });
    });
});
