const Colaborador = require('../models/Controlador');

exports.contratarColaborador = async (req, res) => {
    try {
        const { nome, cargo, salario, id_departamento } = req.body;

        // Validação
        const erros = Colaborador.validarDados({ nome, cargo, salario });
        if (erros.length > 0) {
            return res.status(400).json({
                erro: 'Dados inválidos',
                detalhes: erros
            });
        }

        // Criar colaborador
        const colaborador = await Colaborador.criar({ nome, cargo, salario, id_departamento });

        res.status(201).json({
            mensagem: 'Colaborador contratado com sucesso!',
            colaborador
        });

    } catch (erro) {
        console.error('Erro ao contratar colaborador:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.listarTodos = async (req, res) => {
    try {
        const colaboradores = await Colaborador.buscarTodos();
        res.status(200).json({
            total: colaboradores.length,
            colaboradores
        });
    } catch (erro) {
        console.error('Erro ao listar colaboradores:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const colaborador = await Colaborador.buscarPorId(id);

        if (!colaborador) {
            return res.status(404).json({ erro: 'Colaborador não encontrado' });
        }

        res.status(200).json({ colaborador });
    } catch (erro) {
        console.error('Erro ao buscar colaborador:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.atualizarColaborador = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, cargo, salario, id_departamento } = req.body;

        // Validação
        const erros = Colaborador.validarDados({ nome, cargo, salario });
        if (erros.length > 0) {
            return res.status(400).json({
                erro: 'Dados inválidos',
                detalhes: erros
            });
        }

        const colaborador = await Colaborador.atualizar(id, { nome, cargo, salario, id_departamento });

        if (!colaborador) {
            return res.status(404).json({ erro: 'Colaborador não encontrado' });
        }

        res.status(200).json({
            mensagem: 'Colaborador atualizado com sucesso!',
            colaborador
        });
    } catch (erro) {
        console.error('Erro ao atualizar colaborador:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};

exports.deletarColaborador = async (req, res) => {
    try {
        const { id } = req.params;
        const deletado = await Colaborador.deletar(id);

        if (!deletado) {
            return res.status(404).json({ erro: 'Colaborador não encontrado' });
        }

        res.status(200).json({ mensagem: 'Colaborador deletado com sucesso!' });
    } catch (erro) {
        console.error('Erro ao deletar colaborador:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor', detalhes: erro.message });
    }
};
