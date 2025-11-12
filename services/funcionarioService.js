const FuncionarioModel = require('../models/funcionarioModel');

const FuncionarioService = {
  async listarTodos() {
    return await FuncionarioModel.findAll();
  },
  async buscarPorId(id) {
    return await FuncionarioModel.findById(id);
  },
  async criarFuncionario(data) {
    return await FuncionarioModel.create(data);
  },
  async atualizarFuncionario(id, data) {
    return await FuncionarioModel.update(id, data);
  },
  async removerFuncionario(id) {
    return await FuncionarioModel.remove(id);
  }
};

module.exports = FuncionarioService;