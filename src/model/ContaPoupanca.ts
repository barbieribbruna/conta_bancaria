import { Conta } from "./Conta"

export class ContaPoupanca extends Conta { // declara a Classe ContaCorrente, que herda (extends) os atributos e métodos da Classe Conta

    private _aniversario: number // cria o atributo privado '_aniversario' do tipo number, usado para armazenar o aniversario 

    constructor(numero: number, agencia: number, tipo: number, // declara o construtor da classe, responsável por inicializar os atributos quando um novo objeto é criado
        titular: string, saldo: number, aniversario: number) {

        super(numero, agencia, tipo, titular, saldo) // chama o construtor da Classe Mãe (Conta) para inicializar os atributos herdados
        this._aniversario = aniversario // define o valor do atributo privado '_aniversario' com base no parâmetro recebido no construtor
    }

    // MÉTODOS GET E SET: acessam e modificam o valor do atributo privado '_aniversario', de forma controlada
        // esses métodos encapsulam o atributo (nesse caso, o '_aniversario'), sem expor diretamente a variável e mantém a segurança dos dados

    public get aniversario() { // método que permite acessar o valor do atributo privado '_aniversario'
        return this._aniversario // returna o valor atual do aniversario
    }

    public set aniversario (aniversario: number) { // método set permite alterar o valor do atributo '_aniversario'
        this._aniversario = aniversario // atribui ao atributo '_aniversario' o novo valor recebido como parâmetro
    }

    // MÉTODOS ESPECÍFICOS: indicam o início dos métodos que são exclusivos da Classe ContaCorrente (não estão na Classe Mãe)

    public visualizar(): void { // define o método público 'visualizar', que não retorna valor (void) e exibe no console as informações da conta corrente
        super.visualizar() // chama o método 'visualizar' da Classe Mãe (Conta), que mostra as informações básicas da conta
        console.log(`Data do aniversário da conta poupança: ${this.aniversario}`) // acessa o get e exibe o aniversário, mantendo o encapsulamento
    }

}