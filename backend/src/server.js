require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const rhRoutes = require('./routes/rhRoutes');
const departamentoRoutes = require('./routes/departamentoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../../frontend')));

// Conecta as rotas
app.use('/api', rhRoutes);
app.use('/api', departamentoRoutes);

// Rota raiz para servir index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Sistema de RH Online na porta ${PORT}`);
    console.log(`📱 Acesse: http://localhost:${PORT}`);
});