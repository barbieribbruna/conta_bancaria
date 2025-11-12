import { Conta } from "../model/Conta"
import { ContaRepository } from "../repository/ContaRepository"
import { colors } from "../util/Colors"

// declara a Classe ContaController, que implementa uma interface chamada ContaRepository
export class ContaController implements ContaRepository {

    // Array do tipo Conta (Classe Abstrata), chamado listaContas
    // Array listaContas do tipo Conta (Classe Mãe), onde cada elemento é um objeto de suas Subclasses; cada posição é identificada por um índice numérico
    // o Array respeita a ordem em que o objeto foi inserido, ou seja, uma nova linha é criada após o último objeto adicionado      
    
    private listaContas: Array<Conta> = new Array<Conta>()

    numero: number = 0 // a variável do tipo 'number' chamada 'numero' armazena o número da última conta que foi criada, funcionando como uma chave primária autoincremental
    
    // método CRUD (Create + Read + Update + Delete) da Conta: conjunto de operações básicas que podem ser feitas com uma conta
    
    procurarPorNumero(numero: number): void { // procura uma conta específica por meio de um número informado

        let buscaConta = this.buscarNoArray(numero) // chama o método auxiliar 'buscarNoArray' e guarda o resultado na variável 'buscaConta'

        if(buscaConta != null) { // verifica se o número informado para busca existe, ou seja, se não é nulo
            buscaConta.visualizar() // exibe seus dados
        } else // do contrário (se o número for nulo)
            console.log(colors.fg.red, "\nA conta número " + numero + " não foi encontrada.", colors.reset) // exibe a mensagem de que não foi encontrada a conta
        
    }

    listarTodas(): void { // exibe todas as contas cadastradas no Array 'listaContas'

        for(let conta of this.listaContas) { // percorre cada objeto (conta) dentro do Array 'listaContas'
            conta.visualizar() // para cada conta encontrada, são exibidos seus dados
        }
        
    }

    cadastrar(conta: Conta): void { // cadastra (adiciona) uma nova conta no Array 'listaContas'

        this.listaContas.push(conta) // adiciona o objeto 'conta' recebido como parâmetro ao final do Array 'listaContas'
        console.log(colors.fg.green, "\nA conta número " + conta.numero + " foi criada com sucesso.", colors.reset) // exibe uma mensagem ao usuário informando que a conta foi criada
        
    }

    atualizar(conta: Conta): void { // atualiza os dados de uma conta existente

        let buscaConta = this.buscarNoArray(conta.numero) // chama o método auxiliar 'buscarNoArray' para localizar, no Array, a conta com o número informado, e depois armazena o resultado em 'buscaConta' (tanto a conta quanto o null)

        if(buscaConta != null) { // verifica se a conta foi encontrada, ou seja, se não é nula
            this.listaContas[this.listaContas.indexOf(buscaConta)] = conta // localiza o índice da conta antiga dentro do Array e substitui pelo novo objeto 'conta' (com dados atualizados)
            console.log(colors.fg.green, "\nA conta número " + conta.numero + " foi atualizada com sucesso.", colors.reset) // exibe a mensagem confirmando a atualização da conta
        } else // do contrário, caso a conta não seja encontrada no Array
            console.log(colors.fg.red, "\nA conta número " + conta.numero + " não foi encontrada.", colors.reset) // exibe a mensagem informando que a a conta não foi encontrada
        
    }

    deletar(numero: number): void { // método responsável por excluir (deletar) uma conta existente a partir do número informado

        let buscaConta = this.buscarNoArray(numero) // chama o método auxiliar 'buscarNoArray' para localizar, no Array, a conta que possui o número informado e o resultado (conta encontrada ou null) é armazenado em 'buscaConta'

        if(buscaConta != null) { // verifica se a conta foi encontrada, ou seja, se não é nula
            this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1) // remove do Array a conta localizada e, depois, o 'indexOf(buscaConta)' obtém o índice do Array | '1' indica que será removido apenas um elemento (a conta encontrada)
            console.log(colors.fg.green, "\nA conta número " + numero + " foi deletada com sucesso.", colors.reset) // exibe a mensagem que a conta foi deletada
        } else { // do contrário, ou seja, se a conta não foi encontrada
            console.log(colors.fg.red, "\nA conta número " + numero + " não foi encontrada.", colors.reset) // exibe a mensagem de que a conta não existe
        }

    }

    // MÉTODOS BANCÁRIOS

    public sacar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero)

        if (conta != null) {

            if (conta.sacar(valor) == true)
                console.log(colors.fg.green, "\nO saque na conta número " + numero + " foi efetuado com sucesso.", colors.reset)

        } else
            console.log(colors.fg.red, "\nA conta número " + numero + " não foi encontrada.", colors.reset)

    }

    public depositar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero)

        if (conta != null) {
            conta.depositar(valor)
            console.log(colors.fg.green, "\nO depósito na conta número " + numero + " foi efetuado com sucesso.", colors.reset)

        } else
            console.log(colors.fg.red, "\nA conta número " + numero + " não foi encontrada.", colors.reset)
    }

    public transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
        let contaOrigem = this.buscarNoArray(numeroOrigem)
        let contaDestino = this.buscarNoArray(numeroDestino)

        if (contaOrigem != null && contaDestino != null) {
            if (contaOrigem.sacar(valor) == true) {
                contaDestino.depositar(valor)
                console.log(colors.fg.green, "\nA transferência da conta número " + numeroOrigem +
                    " para a conta número " + numeroDestino + " foi efetuada com sucesso.",
                    colors.reset)
            }

        } else
            console.log(colors.fg.red, "\nA conta de origem número " + numeroOrigem +
                " e/ou a conta de destino número " + numeroDestino + " não foi(ram) encontrada(s).",
                colors.reset)
    }

    // MÉTODOS AUXILIARES

    // gerar número da conta
    public gerarNumero(): number {  // incrementa o atributo 'numero' e retorna o novo valor como número da conta
        return ++this.numero // o operador '++' soma 1 ao valor atual de 'this.numero' antes de retorná-lo
    }

    // checa a existência de uma conta
    public buscarNoArray(numero: number): Conta | null { 

        for(let conta of this.listaContas) { // percorre todas as contas armazenadas no Array 'listaContas'
            if(conta.numero === numero) // compara o número de cada conta com o número informado
                return conta // se encontrar uma conta com o mesmo número, retorna o objeto encontrado
        }

        return null // caso o loop termine sem encontrar, retorna 'null', indicando que não existe
    }


        
}