const db = require('../config/db');

const FuncionarioModel = {
  async findAll() {
    const [rows] = await db.execute('SELECT * FROM funcionarios');
    return rows;
  },
  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM funcionarios WHERE id = ?', [id]);
    return rows[0];
  },
  async create(data) {
    const { nome, email, funcao, salario } = data;
    await db.execute(
      'INSERT INTO funcionarios (nome, email, funcao, salario) VALUES (?, ?, ?, ?)',
      [nome, email, funcao, salario]
    );
  },
  async update(id, data) {
    const { nome, email, funcao, salario } = data;
    await db.execute(
      'UPDATE funcionarios SET nome=?, email=?, funcao=?, salario=? WHERE id=?',
      [nome, email, funcao, salario, id]
    );
  },
  async remove(id) {
    await db.execute('DELETE FROM funcionarios WHERE id = ?', [id]);
  }
};

module.exports = FuncionarioModel;