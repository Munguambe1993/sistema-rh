// Modelo para Colaborador com métodos CRUD
const pool = require('../config/database');

class Colaborador {
    constructor(data) {
        this.id = data.id;
        this.nome = data.nome;
        this.cargo = data.cargo;
        this.salario = data.salario;
        this.id_departamento = data.id_departamento;
        this.data_admissao = data.data_admissao;
    }

    // Criar novo colaborador
    static async criar({ nome, cargo, salario, id_departamento }) {
        const query = `
            INSERT INTO colaboradores (nome, cargo, salario, id_departamento)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const result = await pool.query(query, [nome, cargo, salario, id_departamento]);
        return new Colaborador(result.rows[0]);
    }

    // Buscar todos os colaboradores
    static async buscarTodos() {
        const result = await pool.query('SELECT * FROM colaboradores ORDER BY id DESC;');
        return result.rows.map(row => new Colaborador(row));
    }

    // Buscar por ID
    static async buscarPorId(id) {
        const result = await pool.query('SELECT * FROM colaboradores WHERE id = $1;', [id]);
        if (result.rows.length === 0) return null;
        return new Colaborador(result.rows[0]);
    }

    // Atualizar colaborador
    static async atualizar(id, { nome, cargo, salario, id_departamento }) {
        const query = `
            UPDATE colaboradores
            SET nome = $1, cargo = $2, salario = $3, id_departamento = $4
            WHERE id = $5
            RETURNING *;
        `;
        const result = await pool.query(query, [nome, cargo, salario, id_departamento, id]);
        if (result.rows.length === 0) return null;
        return new Colaborador(result.rows[0]);
    }

    // Deletar colaborador
    static async deletar(id) {
        const result = await pool.query('DELETE FROM colaboradores WHERE id = $1 RETURNING *;', [id]);
        return result.rows.length > 0;
    }

    // Validar dados
    static validarDados({ nome, cargo, salario }) {
        const erros = [];
        if (!nome || nome.trim().length === 0) erros.push('Nome é obrigatório');
        if (!cargo || cargo.trim().length === 0) erros.push('Cargo é obrigatório');
        if (!salario || isNaN(salario) || salario <= 0) erros.push('Salário deve ser um número positivo');
        return erros;
    }
}

module.exports = Colaborador;