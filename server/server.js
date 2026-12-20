// Server entry point.
// Why: keeping startup in a small file makes the app easier to test and maintain.
const app = require('./src/app');
const { PORT } = require('./src/config/env');

app.listen(PORT, () => {
  console.log(`Teqwa API server running on http://localhost:${PORT}`);
});
