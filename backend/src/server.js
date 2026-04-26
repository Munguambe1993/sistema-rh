require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rhRoutes = require('./routes/rhRoutes');
const departamentoRoutes = require('./routes/departamentoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

// Conecta as rotas
app.use('/api', rhRoutes);
app.use('/api', departamentoRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Sistema de RH Online na porta ${PORT}`);
});