const db = require('../config/db');

class OcorrenciaModel {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM ocorrencia');
        return rows;
    }
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM ocorrencia WHERE id = ?', [id]);
        return rows[0];
    }
    static async create(data) {
        const { usuarioId, local, tipoResiduo, nivelRisco, data, status } = data;
        const [result] = await db.query('INSERT INTO ocorrencia (usuarioId, local, tipoResiduo, nivelRisco, data, status) VALUES (?, ?, ?, ?, ?, ?)', [usuarioId, local, tipoResiduo, nivelRisco, data, status]);
        return { id: result.insertId, ...data };
    }
    static async update(id, data) {
        const { usuarioId, local, tipoResiduo, nivelRisco, data, status } = data;
        await db.query('UPDATE ocorrencia SET usuarioId = ?, local = ?, tipoResiduo = ?, nivelRisco = ?, data = ?, status = ? WHERE id = ?', [usuarioId, local, tipoResiduo, nivelRisco, data, status, id]);
        return { id: id, ...data };
    }
    static async delete(id) {
        await db.query('DELETE FROM ocorrencia WHERE id = ?', [id]);
    }
}

module.exports = OcorrenciaModel;
