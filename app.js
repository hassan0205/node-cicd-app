const express = require('express');
const app     = express();

app.get('/', (req, res) => {
  res.send('Hello from Node.js CI/CD Pipeline! - Version 2.0');
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', version: '2.0' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
