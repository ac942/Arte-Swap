const express = require('express');
const bodyParser = require('body-parser');
const skills = require('./routes/skills');

const app = express();
app.use(bodyParser.json());
app.use('/api', skills);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Backend listening on', PORT));
