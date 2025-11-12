import { Conta } from "./Conta"

export class ContaCorrente extends Conta { // declara a Classe ContaCorrente, que herda (extends) os atributos e métodos da Classe Conta

    private _limite: number // cria o atributo privado '_limite' do tipo number, usado para armazenar o limite da conta corrente

    constructor(numero: number, agencia: number, tipo: number, // declara o construtor da classe, responsável por inicializar os atributos quando um novo objeto é criado
        titular: string, saldo: number, limite: number) {

        super(numero, agencia, tipo, titular, saldo) // chama o construtor da Classe Mãe (Conta) para inicializar os atributos herdados
        this._limite = limite // define o valor do atributo privado '_limite' com base no parâmetro recebido no construtor
    }

    // MÉTODOS GET E SET: acessam e modificam o valor do atributo privado '_limite', de forma controlada
        // esses métodos encapsulam o atributo (nesse caso, o '_limite'), sem expor diretamente a variável e mantém a segurança dos dados

    public get limite() { // método que permite acessar o valor do atributo privado '_limite'
        return this._limite // returna o valor atual do limite da conta corrente
    }

    public set limite (limite: number) { // método set permite alterar o valor do atributo '_limite'
        this._limite = limite // atribui ao atributo '_limite' o novo valor recebido como parâmetro
    }

    // MÉTODOS ESPECÍFICOS: indicam o início dos métodos que são exclusivos da Classe ContaCorrente (não estão na Classe Mãe)

    public sacar(valor: number): boolean { // declara o método 'saque', que recebe um valor numérico e retorna um valor booleano (true ou false)
        
        if((this.saldo + this._limite) < valor) { // se o saldo somado ao limite for menor que o valor solicitado...
            console.log("\nSaldo insuficiente.") // exibe essa mensagem
            return false // retorna 'false', indicando que o saque não foi realizado
        }

        this.saldo = this.saldo - valor // caso haja saldo suficiente, o valor levantado é subtraído do saldo da conta
        return true //retorna 'true', indicando que o saque foi realizado
    }

    public visualizar(): void { // define o método público 'visualizar', que não retorna valor (void) e exibe no console as informações da conta corrente
        super.visualizar() // chama o método 'visualizar' da Classe Mãe (Conta), que mostra as informações básicas da conta
        console.log(`Limite de crédito na conta: R$ ${this.limite.toFixed(2)}`) // exibe o limite da conta corrente
    }

}
