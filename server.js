// Enrollment Number: 1234157173
// Name: Rishita Sadhwani
// Course: IFT 554 – Module 5 Lab 1
// Due Date: October 19, 2025
// Description: Express server with middleware integration.

const express = require('express');
const morgan = require('morgan');
const logger = require('./loggerMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(morgan('tiny'));   // third-party middleware
app.use(logger);           // custom middleware

app.get('/', (req, res) => res.json({ message: 'Middleware lab running' }));
app.get('/ping', (req, res) => res.send('pong'));

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
