const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello from Docker! App version 1.0\n');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});