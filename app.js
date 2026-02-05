const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
const dogRouter = require('./routes/dog');

app.use('/', dogRouter);
app.use('/dog', dogRouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = app;
