// http module import karna
const http = require('http');

// Server banana
const server = http.createServer((req, res) => {
  if (req.url === '/user' && req.method === 'GET') {
    const user = { name: 'Amit', age: 25 };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(user));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

// Server ko port 5000 par run karna
server.listen(5000, () => {
  console.log('Server running at http://localhost:5000/');
});
