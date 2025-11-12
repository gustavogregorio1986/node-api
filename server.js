const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const funcionarioRoutes = require('./routes/funcionarioRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/funcionarios', funcionarioRoutes);

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));