const http = require('http');
const fs = require('fs');
const path = require('path');

// Directory containing static files (HTML, images, CSS loaded via CDN etc.)
const publicDir = path.join(__dirname, 'cancer-relief-website');

// Helper to serve static files based on file extension
function serveStatic(req, res) {
  let filePath = path.join(publicDir, req.url === '/' ? 'index.html' : req.url);
  // Prevent directory traversal attacks
  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  // If path is a directory, serve index.html in that directory
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'application/javascript',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
      '.json': 'application/json'
    };
    const contentType = contentTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

// Helper to parse JSON body from POST request
function parseRequestBody(req, callback) {
  let body = '';
  req.on('data', chunk => {
    body += chunk;
    // Prevent too large requests
    if (body.length > 1e6) req.socket.destroy();
  });
  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      callback(null, data);
    } catch (e) {
      callback(e);
    }
  });
}

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Save submission to a file (append mode)
function logSubmission(type, entry) {
  const filePath = path.join(dataDir, `${type}.json`);
  let arr = [];
  if (fs.existsSync(filePath)) {
    try {
      arr = JSON.parse(fs.readFileSync(filePath));
    } catch (e) {
      // ignore parse errors, start new array
      arr = [];
    }
  }
  arr.push(entry);
  fs.writeFileSync(filePath, JSON.stringify(arr, null, 2));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    // Serve static files
    return serveStatic(req, res);
  }
  if (req.method === 'POST') {
    // Handle API requests
    if (req.url === '/api/donate' || req.url === '/api/volunteer' || req.url === '/api/contact') {
      parseRequestBody(req, (err, data) => {
        if (err) {
          res.writeHead(400);
          return res.end('Invalid JSON');
        }
        const type = req.url.split('/').pop(); // donate, volunteer, contact
        const timestamp = new Date().toISOString();
        logSubmission(type, { timestamp, ...data });
        // Respond with success
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'success' }));
      });
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
    return;
  }
  // Method not allowed
  res.writeHead(405);
  res.end('Method Not Allowed');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});