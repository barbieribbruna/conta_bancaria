import readlinesync = require("readline-sync") // importação da biblioteca responsável por fazer a entrada de dados via teclado
import { colors } from "./src/util/Colors" // importação da Classe Colors que permite adicionar cores nos comandos de saída de dados
import { Conta } from "./src/model/Conta" // importação da Classe Conta, onde estão definidos os atributos e os métodos da conta bancária
import { ContaCorrente } from "./src/model/ContaCorrente" // importação da Classe ContaCorrente, que herda de 'Conta' e adiciona características específicas como o limite
import { ContaPoupanca } from "./src/model/ContaPoupanca" // importação da Classe ContaPoupanca, que herda de 'Conta' e adiciona características específicas como a data de aniversário

export function main() { // essa é a principal 'function' do projeto e o 'export' visa torná-la acessível fora da Classe 'Menu'

    let opcao: number // variável 'opcao' fo tipo 'number, que receberá o número da opção do Menu e deverá ser executada

    /* INSTANCIAMENTO de objeto:
        - é criar um objeto a partir de uma Classe, ou seja, transformar o molde da Classe em algo real e utilizável no programa
        - com dados específicos e acesso aos métodos definidos na classe */
    
        // teste (linhas 15 a 37)
    const conta: Conta = new Conta(1, 123, 1, "Bruna", 10000)
    conta.visualizar()
    conta.saque(10500)
    conta.visualizar()
    conta.deposito(5000)
    conta.visualizar()
    
    const contacorrente: ContaCorrente = new ContaCorrente(2, 123, 1, "Agatha", 15000, 1000)
    contacorrente.visualizar()
    contacorrente.saque(2000)
    contacorrente.visualizar()
    contacorrente.deposito(1000)
    contacorrente.visualizar()
    
    const contapoupanca: ContaPoupanca = new ContaPoupanca(3, 123, 2, "Matheus", 1000, 10)
    contapoupanca.visualizar()
    contapoupanca.saque(200)
    contapoupanca.visualizar()
    contapoupanca.deposito(1000)
    contapoupanca.visualizar()
    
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
        console.log("            8 - Transferência entre contas                 ")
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

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 2:
                console.log(colors.fg.whitestrong, "\n\nListar todas as contas\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 3:
                console.log(colors.fg.whitestrong, "\n\nConsultar os dados da conta (por número)\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 4:
                console.log(colors.fg.whitestrong, "\n\nAtualizar dados da conta\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 5:
                console.log(colors.fg.whitestrong, "\n\nApagar uma conta\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 6:
                console.log(colors.fg.whitestrong, "\n\nSaque\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 7:
                console.log(colors.fg.whitestrong, "\n\nDepósito\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            case 8:
                console.log(colors.fg.whitestrong, "\n\nTransferência entre contas\n\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
                break
            default: // se o valor da variável 'opcao' não for entre 1 e 8 (opções do Menu) e 9 (opção Sair), é exibida a mensagem de opção inválida
                console.log(colors.fg.whitestrong, "\nOpção inválida!\n", colors.reset)

                keyPress() // aguarda o usuário pressionar uma tecla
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