const db = require('../config/db');

class UsuarioModel {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM usuario');
        return rows;
    }
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM usuario WHERE id = ?', [id]);
        return rows[0];
    }
    static async create(data) {
        const { nome, email, senha } = data;
        const [result] = await db.query('INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)', [nome, email, senha]);
        return { id: result.insertId, ...data };
    }
    static async update(id, data) {
        const { nome, email, senha } = data;
        await db.query('UPDATE usuario SET nome = ?, email = ?, senha = ? WHERE id = ?', [nome, email, senha, id]);
        return { id: id, ...data };
    }
    static async delete(id) {
        await db.query('DELETE FROM usuario WHERE id = ?', [id]);
    }
}

module.exports = UsuarioModel;
