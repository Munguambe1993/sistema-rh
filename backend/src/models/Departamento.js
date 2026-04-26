// Modelo para Departamento com métodos CRUD
const pool = require('../config/database');

class Departamento {
    constructor(data) {
        this.id = data.id;
        this.nome = data.nome;
    }

    // Criar novo departamento
    static async criar({ nome }) {
        const query = 'INSERT INTO departamentos (nome) VALUES ($1) RETURNING *;';
        const result = await pool.query(query, [nome]);
        return new Departamento(result.rows[0]);
    }

    // Buscar todos os departamentos
    static async buscarTodos() {
        const result = await pool.query('SELECT * FROM departamentos ORDER BY nome;');
        return result.rows.map(row => new Departamento(row));
    }

    // Buscar por ID
    static async buscarPorId(id) {
        const result = await pool.query('SELECT * FROM departamentos WHERE id = $1;', [id]);
        if (result.rows.length === 0) return null;
        return new Departamento(result.rows[0]);
    }

    // Atualizar departamento
    static async atualizar(id, { nome }) {
        const query = 'UPDATE departamentos SET nome = $1 WHERE id = $2 RETURNING *;';
        const result = await pool.query(query, [nome, id]);
        if (result.rows.length === 0) return null;
        return new Departamento(result.rows[0]);
    }

    // Deletar departamento
    static async deletar(id) {
        const result = await pool.query('DELETE FROM departamentos WHERE id = $1 RETURNING *;', [id]);
        return result.rows.length > 0;
    }

    // Validar dados
    static validarDados({ nome }) {
        const erros = [];
        if (!nome || nome.trim().length === 0) erros.push('Nome é obrigatório');
        return erros;
    }
}

module.exports = Departamento;