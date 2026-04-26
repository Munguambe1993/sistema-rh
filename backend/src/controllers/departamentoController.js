const Departamento = require('../models/Departamento');

exports.criarDepartamento = async (req, res) => {
    try {
        const { nome } = req.body;

        // Validação
        const erros = Departamento.validarDados({ nome });
        if (erros.length > 0) {
            return res.status(400).json({
                erro: 'Dados inválidos',
                detalhes: erros
            });
        }

        // Criar departamento
        const departamento = await Departamento.criar({ nome });

        res.status(201).json({
            mensagem: 'Departamento criado com sucesso!',
            departamento
        });

    } catch (erro) {
        console.error('Erro ao criar departamento:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.listarTodos = async (req, res) => {
    try {
        const departamentos = await Departamento.buscarTodos();
        res.status(200).json(departamentos);
    } catch (erro) {
        console.error('Erro ao listar departamentos:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const departamento = await Departamento.buscarPorId(id);

        if (!departamento) {
            return res.status(404).json({ erro: 'Departamento não encontrado' });
        }

        res.status(200).json({ departamento });
    } catch (erro) {
        console.error('Erro ao buscar departamento:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.atualizarDepartamento = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome } = req.body;

        // Validação
        const erros = Departamento.validarDados({ nome });
        if (erros.length > 0) {
            return res.status(400).json({
                erro: 'Dados inválidos',
                detalhes: erros
            });
        }

        const departamento = await Departamento.atualizar(id, { nome });

        if (!departamento) {
            return res.status(404).json({ erro: 'Departamento não encontrado' });
        }

        res.status(200).json({
            mensagem: 'Departamento atualizado com sucesso!',
            departamento
        });
    } catch (erro) {
        console.error('Erro ao atualizar departamento:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.deletarDepartamento = async (req, res) => {
    try {
        const { id } = req.params;
        const deletado = await Departamento.deletar(id);

        if (!deletado) {
            return res.status(404).json({ erro: 'Departamento não encontrado' });
        }

        res.status(200).json({ mensagem: 'Departamento deletado com sucesso!' });
    } catch (erro) {
        console.error('Erro ao deletar departamento:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};