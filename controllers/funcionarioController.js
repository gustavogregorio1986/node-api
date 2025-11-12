const FuncionarioService = require('../services/funcionarioService');

const FuncionarioController = {
  async listar(req, res) {
    const funcionarios = await FuncionarioService.listarTodos();
    res.json(funcionarios);
  },
  async buscar(req, res) {
    const funcionario = await FuncionarioService.buscarPorId(req.params.id);
    if (!funcionario) return res.status(404).json({ message: 'Não encontrado' });
    res.json(funcionario);
  },
  async criar(req, res) {
    await FuncionarioService.criarFuncionario(req.body);
    res.status(200).json({ message: 'Criado com sucesso' });
  },
  async atualizar(req, res) {
    await FuncionarioService.atualizarFuncionario(req.params.id, req.body);
    res.json({ message: 'Atualizado com sucesso' });
  },
  async remover(req, res) {
    await FuncionarioService.removerFuncionario(req.params.id);
    res.json({ message: 'Removido com sucesso' });
  }
};

module.exports = FuncionarioController;