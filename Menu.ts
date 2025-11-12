import readlinesync = require("readline-sync") // importação da biblioteca responsável por fazer a entrada de dados via teclado
import { colors } from "./src/util/Colors" // importação da Classe Colors que permite adicionar cores nos comandos de saída de dados
import { ContaCorrente } from "./src/model/ContaCorrente" // importação da Classe ContaCorrente, que herda de 'Conta' e adiciona características específicas como o limite
import { ContaPoupanca } from "./src/model/ContaPoupanca" // importação da Classe ContaPoupanca, que herda de 'Conta' e adiciona características específicas como a data de aniversário
import { ContaController } from "./src/controller/ContaController"

export function main() { // essa é a principal 'function' do projeto e o 'export' visa torná-la acessível fora da Classe 'Menu'

    // instanciamento de objeto da ClasseController após criação da pasta controller e ContaController
    // cria um objeto da Classe ContaController, para armazenar os dados das contas no Array 'listaContas' e executar os métodos implementados na Classe (métodos do CRUD e métodos Bancários)

    /* INSTANCIAMENTO de objeto:
        - é criar um objeto a partir de uma Classe, ou seja, transformar o molde da Classe em algo real e utilizável no programa
        - com dados específicos e acesso aos métodos definidos na classe */

    /* objetos das Classes ContaCorrente e ContaPoupanca (testes) 'removidos' após Classe ContaController
    
        // objeto da Classe ContaCorrente (teste)    
    
    const contacorrente: ContaCorrente = new ContaCorrente(2, 123, 1, "Agatha", 15000, 1000)
    contacorrente.visualizar()
    contacorrente.sacar(2000)
    contacorrente.visualizar()
    contacorrente.depositar(1000)
    contacorrente.visualizar()

    // objeto da Classe ContaPoupanca (teste)    
    
    const contapoupanca: ContaPoupanca = new ContaPoupanca(3, 123, 2, "Matheus", 1000, 10)
    contapoupanca.visualizar()
    contapoupanca.sacar(200)
    contapoupanca.visualizar()
    contapoupanca.depositar(1000)
    contapoupanca.visualizar() */

    // INSTÂNCIA DA CLASSE ContaController
    let contas: ContaController = new ContaController() // cria (instancia) um objeto da Classe ContaController para acessar e gerenciar as operações de conta

    // variáveis auxiliares | variáveis que receberão seu respectivo valor do Menu e serão executadas
    let opcao, numero, agencia, tipo, saldo, limite, aniversario, valor, numeroDestino: number
    let titular: string
    const tiposContas = ['Conta Corrente', 'Conta Poupanca'] // cria um array constante com os tipos de contas disponíveis no sistema

    console.log("\nCriar contas\n")

    let cc1: ContaCorrente = new ContaCorrente(contas.gerarNumero(), 123, 1, "João da Silva", 1000, 100.0)
    contas.cadastrar(cc1)

    let cc2: ContaCorrente = new ContaCorrente(contas.gerarNumero(), 124, 1, "Maria da Silva", 2000, 100.0)
    contas.cadastrar(cc2)

    let cp1: ContaPoupanca = new ContaPoupanca(contas.gerarNumero(), 125, 2, "Mariana dos Santos", 4000, 12)
    contas.cadastrar(cp1)

    let cp2: ContaPoupanca = new ContaPoupanca(contas.gerarNumero(), 125, 2, "Juliana Ramos", 8000, 15)
    contas.cadastrar(cp2)

    contas.listarTodas()

    while (true) { // início do laço de repetição responsável por gerar o Menu e repeti-lo na tela e o 'true' traz o loop infinito, até que a opção 9 seja digitada

        console.log(colors.bg.black, colors.fg.yellow, // bg = cor de plano de fundo | fg = cor do texto
            "\n***********************************************************")
        console.log("                                                           ")
        console.log("                BANCO DO BRAZIL COM Z                      ")
        console.log("                                                           ")
        console.log("***********************************************************")
        console.log("                                                           ")
        console.log("            1 - Criar conta bancária                       ")
        console.log("            2 - Listar todas as contas                     ")
        console.log("            3 - Consultar os dados da conta (por número)   ")
        console.log("            4 - Atualizar dados da conta                   ")
        console.log("            5 - Apagar uma conta                           ")
        console.log("            6 - Saque                                      ")
        console.log("            7 - Depósito                                   ")
        console.log("            8 - Transferência de valores entre contas      ")
        console.log("            9 - Sair                                       ")
        console.log("                                                           ")
        console.log("***********************************************************")
        console.log("                                                           ",
            colors.reset) // ao finalizar o Menu, o texto e o plano de fundo voltarão a ter as cores padrão

        console.log(colors.fg.yellow, "Entre com a opção desejada:", colors.reset) // entrada de dados 
        opcao = readlinesync.questionInt("") // lê um número inteiro e armazena na variável 'opcao', ou seja, qual a opção do Menu que se deseja executar

        if (opcao == 9) { // verifica o valor da variável 'opcao': se for digitado o número 9, mostra informações do projeto e finaliza o programa; do contrário, "pula" para o switch
            console.log(colors.fg.greenstrong,
                "\nBanco do Brazil com Z - O seu futuro começa aqui!")
            sobre() // função definida para exibir dados sobre o projeto e/ou desenvolvedor
            console.log(colors.reset, "")
            process.exit() // comando para encerrar a execução do programa de imediato
        }

        switch (opcao) { // se for digitada a opção do Menu entre 1 e 8, executa a ação correspondente no Menu (case)
            case 1:
                console.log(colors.fg.whitestrong, "\n\nCriar conta bancária\n\n", colors.reset)

                console.log("Digite o número da agência: ")
                agencia = readlinesync.questionInt("")

                console.log("Digite o nome do titular da conta: ")
                titular = readlinesync.question("")

                console.log("\nDigite o tipo da conta: ")
                tipo = readlinesync.keyInSelect(tiposContas, "", { cancel: false }) + 1

                console.log("\nDigite o saldo da conta (R$): ")
                saldo = readlinesync.questionFloat("")

                switch (tipo) {
                    case 1:
                        console.log("Digite o limite de crédito da conta (R$): ")
                        limite = readlinesync.questionFloat("")
                        contas.cadastrar(
                            new ContaCorrente(contas.gerarNumero(), agencia, tipo, titular,
                                saldo, limite))
                        break

                    case 2:
                        console.log("Digite o dia do aniversário da conta poupança: ")
                        aniversario = readlinesync.questionInt("")
                        contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), agencia,
                            tipo, titular, saldo, aniversario))
                        break
                }

                keyPress()
                break

            case 2:
                console.log(colors.fg.whitestrong, "\nListar todas as contas", colors.reset)

                contas.listarTodas()

                keyPress() // aguarda o usuário pressionar uma tecla
                break

            case 3:
                console.log(colors.fg.whitestrong, "\n\nConsultar os dados da conta (por número)\n\n", colors.reset)

                console.log("Digite o número da conta: ")
                numero = readlinesync.questionInt("")
                contas.procurarPorNumero(numero)

                keyPress() // aguarda o usuário pressionar uma tecla
                break

            case 4:
                console.log(colors.fg.whitestrong, "\n\nAtualizar dados da conta\n\n", colors.reset)

                console.log("Digite o número da conta: ")
                numero = readlinesync.questionInt("")

                let conta = contas.buscarNoArray(numero)

                if (conta != null) {

                    console.log("Digite o número da agência: ")
                    agencia = readlinesync.questionInt("")

                    console.log("Digite o nome do titular da conta: ")
                    titular = readlinesync.question("")

                    tipo = conta.tipo

                    console.log("Digite o saldo da conta (R$): ")
                    saldo = readlinesync.questionFloat("")

                    switch (tipo) {
                        case 1:
                            console.log("Digite o limite de crédito da conta (R$): ")
                            limite = readlinesync.questionFloat("")
                            contas.atualizar(
                                new ContaCorrente(numero, agencia, tipo, titular, saldo, limite))
                            break
                        case 2:
                            console.log("Digite o dia do aniversário da conta poupança: ")
                            aniversario = readlinesync.questionInt("")
                            contas.atualizar(new ContaPoupanca(numero, agencia, tipo, titular, saldo,
                                aniversario))
                            break
                    }

                } else {
                    console.log(colors.fg.red, "\nA conta número " + numero + " não foi encontrada.", colors.reset)
                }

                keyPress()
                break

            case 5:
                console.log(colors.fg.whitestrong, "\n\nApagar uma conta\n\n", colors.reset)

                console.log("Digite o número da conta: ")
                numero = readlinesync.questionInt("")
                contas.deletar(numero)

                keyPress()
                break

            case 6:
                console.log(colors.fg.whitestrong, "\n\nSaque\n\n", colors.reset)

                console.log("Digite o número da conta: ")
                numero = readlinesync.questionInt("") // lê o número digitado pelo usuário e armazena na variável 'numero'

                console.log("\nDigite o valor do saque (R$): ")
                valor = readlinesync.questionFloat("") // lê o valor digitado (como número decimal) e armazena na variável 'valor'

                contas.sacar(numero, valor) // chama o método 'sacar' do objeto 'contas', passando o número da conta e o valor do saque

                keyPress()
                break

            case 7:
                console.log(colors.fg.whitestrong, "\n\nDepósito\n\n", colors.reset)

                console.log("Digite o número da conta: ")
                numero = readlinesync.questionInt("")

                console.log("\nDigite o valor do depósito (R$): ")
                valor = readlinesync.questionFloat("")

                contas.depositar(numero, valor)

                keyPress()
                break

            case 8:
                console.log(colors.fg.whitestrong, "\n\nTransferência de valores entre contas\n\n", colors.reset)

                console.log("Digite o número da conta de origem: ")
                numero = readlinesync.questionInt("")

                console.log("Digite o número da conta de destino: ")
                numeroDestino = readlinesync.questionInt("")

                console.log("\nDigite o valor a ser transferido (R$): ")
                valor = readlinesync.questionFloat("")

                contas.transferir(numero, numeroDestino, valor)

                keyPress()
                break

            default:
                console.log(colors.fg.whitestrong, "\nOpção inválida!\n", colors.reset)

                keyPress()
                break
        }
    }
}

// função com os dados da pessoa desenvolvedora
function sobre(): void { // exibe informações sobre o projeto e a pessoa desenvolvedora
    console.log("\n*****************************************************")
    console.log("Projeto desenvolvido por Bruna B. Barbieri")
    console.log("Generation Brasil - generation@generation.org")
    console.log("github.com/conteudoGeneration")
    console.log("*****************************************************")
}

function keyPress(): void { // a função não devolve valor, apenas executa efeitos
    console.log(colors.reset, "") // reseta as cores/estilos do terminal (volta ao padrão) e "" serve apenas para imprimir algo após o reset ("forçar a saída")
    console.log("\nPressione a tecla 'enter' para continuar...") // mensagem ao usuário
    readlinesync.prompt() // bloqueia a execução até a teclar 'enter' ser pressionada
}

main()