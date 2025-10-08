const http = require('http');

// Server banana
const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    // Home Page
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Home Page');
  } else if (req.url === '/about' && req.method === 'GET') {
    // About Page
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About Page');
  } else {
    // 404 Page
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Page Not Found');
  }
});

// Server ko port 3000 par run karna
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
