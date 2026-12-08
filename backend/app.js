const express = require('express');
const cors = require("cors");
const port = 3000

const { getBills, getAllTotals, createNewBill, getBillPayees } = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World')
});

app.get('/bills', getBills);

app.get('/totals', getAllTotals);

app.post('/form', createNewBill);

app.get('/payee', getBillPayees);

app.listen(port, () => {
    console.log(`Server listening on port ${port}...`);
});

module.exports = app;