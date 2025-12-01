const express = require('express');
const app = express();
const PORT = 3000;

// Lesson 1: Basic Caching
// Demonstrates fresh vs stale content without errors

app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

app.get('/', (req, res) => {
  const timestamp = new Date().toISOString();
  
  // Cache for 10 seconds
  res.set('Cache-Control', 'max-age=10');
  
  res.json({
    message: 'Hello from the origin server',
    timestamp,
    lesson: 'Basic caching with max-age=10'
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 1 server running at http://localhost:${PORT}`);
  console.log('\nInstructions:');
  console.log('1. Open http://localhost:3000 in your browser');
  console.log('2. Open DevTools (Network tab)');
  console.log('3. Refresh multiple times within 10 seconds');
  console.log('4. Notice "from disk cache" or "from memory cache"');
  console.log('5. Wait 10+ seconds and refresh again');
  console.log('6. Notice the timestamp updates (cache expired)');
});
