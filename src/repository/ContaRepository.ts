import { Conta } from "../model/Conta"

export interface ContaRepository { // a interface ContaRepository serve como um modelo obrigatório para as classes de repositório

    // qualquer Classe que implementar essa interface vai ter que ter todos os métodos listados aqui (procurar, listar etc)

    // CRUD (Create + Read + Update + Delete) da Conta: conjunto de operações básicas que podem ser feitas com uma conta
    
    procurarPorNumero(numero: number): void // 'Read' - método para buscar/consultar uma conta pelo número informado
    listarTodas(): void // 'Read' - método para listar todas as contas cadastradas
    cadastrar(conta: Conta): void // 'Create' - método para adicionar(salvar) uma nova conta
    atualizar(conta: Conta): void // 'Update' - método para atualizar os dados de uma conta existente
    deletar(numero: number): void // 'Delete' - método para excluir/remover uma conta com base no número

    // MÉTODOS BANCÁRIOS
    sacar(numero: number, valor: number): void // método para realizar o saque em uma conta específica (informada pelo número)
    depositar(numero: number, valor: number) : void // método para realizar o depósito em uma conta específica
    transferir(numeroOrigem: number, numeroDestino: number, valor: number): void // método para transferir um valor de uma conta de origem para uma conta de destino

}