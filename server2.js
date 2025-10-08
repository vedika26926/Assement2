// http module import karna
const http = require('http');

// Server banana
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello Node.js');
});

// Server ko port 3000 par run karna
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
