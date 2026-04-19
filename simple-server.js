var http = require('http');
var fs = require('fs');
var path = require('path');

var port = 8080;
var basePath = path.join(__dirname, 'happyfri');

var server = http.createServer(function(req, res) {
  var filePath = req.url;
  
  // 处理路径
  if (filePath === '/') {
    filePath = '/index.html';
  } else if (filePath.startsWith('/happyfri/')) {
    filePath = filePath.substring('/happyfri'.length);
  }
  
  var fullPath = path.join(basePath, filePath);
  var extname = path.extname(fullPath);
  var contentType = 'text/html';
  
  switch (extname) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
      contentType = 'image/jpg';
      break;
    case '.svg':
      contentType = 'image/svg+xml';
      break;
  }
  
  fs.readFile(fullPath, function(error, content) {
    if (error) {
      if(error.code === 'ENOENT') {
        // 尝试返回index.html用于SPA路由
        fs.readFile(path.join(basePath, 'index.html'), function(error, content) {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content, 'utf-8');
        });
      }
      else {
        res.writeHead(500);
        res.end('Sorry, check with the site admin for error: '+error.code+' ..\n');
      }
    }
    else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(port, function() {
  console.log('Server running at http://localhost:' + port + '/');
});
