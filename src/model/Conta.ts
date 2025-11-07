import { colors } from "../util/Colors"

/* model é uma das Camadas que serão criadas e é onde ficam as classes que representam os objetos da aplicação,
definindo seus atributos (características) e métodos (ações) */

// implementar e analisar o código da Classe Conta, começando pelos atributos

// criação de variáveis que representam os 'atributos' da Classe Conta
/* possuem o modificador de acesso 'private', os quais são acessíveis apenas dentro da Classe Conta, ou seja,
protege os dados (encapsulamento) e permite que sejam acessados/alterados por meio dos métodos GET/SET */

export class Conta { // a classe serve como modelo para criar objetos
    private _numero: number
    private _agencia: number
    private _tipo: number
    private _titular: string
    private _saldo: number

/* com a criação dos atributos da classe (privados) acima, é preciso criar o método 'constructor',
o qual serve para inicializar os atributos do objeto com valores específicos */

constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number) {
    this._numero = numero
    this._agencia = agencia
    this._tipo = tipo
    this._titular = titular
    this._saldo = saldo
}

/* criação dos métodos get e set (podemos acessar e modificar os atributos da Classe Conta, a partir de outras Classes,
mantendo os atributos protegidos através do encapsulamento) */

    public get numero() { // método get acessa o valor do atibuto privado _numero
        return this._numero // retorna o valor atual armazenado em _numero
    }

    public set numero(numero: number) { // método set permite alterar o valor do atributo privado _numero, garantindo o encapsulamento dos dados da Classe
        this._numero = numero // atribui ao atributo _numero o novo valor recebido como parâmetro
    }

    public get agencia() {
        return this._agencia
    }

    public set agencia(agencia: number) {
        this._agencia = agencia
    }

    public get tipo() {
        return this._tipo
    }

    public set tipo(tipo: number) {
        this._tipo = tipo
    }

    public get titular() {
        return this._titular
    }

    public set titular(titular: string) {
        this._titular = titular
    }

    public get saldo() {
        return this._saldo
    }

    public set saldo(saldo: number) {
        this._saldo = saldo
    }

// criação de métodos específicos

    public saque(valor: number): boolean { // método público 'saque' recebe um valor e retorna um booleano (true/false)

        if (this._saldo < valor) { // verifica se o saldo atual é menor que o valor solicitado para saque
            console.log("\n   Saldo insuficiente.") // e exibe uma mensagem com aviso de saldo insuficiente caso saldo < valor
            return false // encerra o método e retorna 'false' = saque não realizado
        }

        this._saldo = this._saldo - valor // subtrai o valor do saque do saldo atual
        return true // encerra o método e retorna 'true' = saque realizado
    }

    public deposito(valor: number): void { // método público 'depósito' recebe um valor numérico e não retorna nada (void)
        this._saldo = this._saldo + valor // soma o valor depositado ao saldo atual da conta
    }

    public visualizar(): void { // método público 'visualizar' é definido como void porque não recisa retornar nenhuma confirmação, apenas exibir os dados no console
        
        let tipo: string = "" // variável do tipo 'string' criada para receber, em texto, o tipo de conta | = "" inicializa a variável tipo com um valor vazio

        switch (this._tipo) { // laço switch para checar se o _tipo (atributo numérico) de conta é o caso 1 ou o caso 2 | 'this' é uma palavra reservada para fazer referência ao atributo _tipo
            case 1:
                tipo = "Conta Corrente" // atribui à variável 'tipo' o texto 'Conta Corrente'
                break
            case 2:
                tipo = "Conta Poupança" // atribui à variável 'tipo' o texto 'Conta Poupança'
                break
        }

            
        console.log(colors.fg.red, "************************************************************", colors.reset)
        console.log("   Dados da conta:")
        console.log(colors.fg.red, "************************************************************", colors.reset)

        console.log("   Número da conta: " + this._numero)
        console.log("   Agência: " + this._agencia)
        console.log("   Tipo de conta: " + tipo), // usa-se 'tipo', variável declarada em 'public visualizar', para 'converter' _tipo (atributo do tipo number) em texto (Conta Corrente ou Conta Poupança)
        console.log("   Titular: " + this._titular)
        console.log("   Saldo: R$ " + this._saldo.toFixed(2))
            
    }
}