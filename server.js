const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname), {
  setHeaders: (res, filePath) => {
    // Set correct MIME types
    if (filePath.endsWith('.html')) {
      res.setHeader('Content-Type', 'text/html');
    } else if (filePath.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (filePath.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));

// Redirect root to the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'rr14_startlist_builder.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`NovaRace RR14 Builder running on port ${PORT}`);
  console.log(`Access at: http://localhost:${PORT}`);
});
