const express = require('express');
const bodyParser = require('body-parser');
const { generateCaptions } = require('./controllers/captionController');

const app = express();
app.use(bodyParser.json({ limit: '10mb' }));

app.post('/generate', generateCaptions);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Node caption service listening on ${port}`));
