# Projeto Conta Bancária

Atividade desenvolvida durante o curso de Desenvolvimento Full Stack JavaScript da Generation Brasil (Turma JS11), como parte do módulo de um dos módulos.

# 1ª etapa
Nessa primera etapa, foram trabalhadas as seguintes situações:

# Instalações e afins
Criação de pasta e, na sequência, sua abertura do VSCode.

No Terminal, iniciei um projeto Node (npm init -y), instalei o TypeScript (npm install -g typescript) e chequei se foi instalado corretamente (tsc -v)

Instalação da Bilioteca ts-node (npm install -g ts-node) e chequei se foi instalado corretamente (ts-node -v).

Inicialização do projeto TypeScript (tsc --init).

No tsconfig.json, foi feita a alteração "verbatimModuleSyntax" para 'false'.
Instalação do pacote Readline-Sync (npm install readline-sync / npm install @types/node e npm install --save-dev @types/readline-sync).

Criação fo arquivo .gitignore.
    
# Resumo – Classe Menu (função main)

Nesta etapa do projeto Conta Bancária, foi implementado o menu principal de interação com o usuário, responsável por controlar todas as funcionalidades do sistema através do terminal.

A função main() é o ponto de entrada do programa e utiliza um laço de repetição (while(true)) para manter o menu em execução até que o usuário escolha a opção de encerrar o programa (opção 9).

✅ Principais ações realizadas:

1) Importação de bibliotecas e utilitários:
O código importa o módulo readline-sync para permitir entrada de dados pelo teclado, e a classe Colors (./src/util), usada para personalizar o texto no terminal com cores de fundo e fonte.

2) Exibição do menu:
Foi criado um menu visualmente estruturado, simulando um terminal bancário com o título “Banco do Brazil com Z”, apresentando as nove opções principais do sistema (criar conta, listar, consultar, atualizar, apagar, saque, depósito, transferência e sair).

3) Entrada e tratamento da opção escolhida:
A variável opcao recebe o número digitado pelo usuário.
Caso o valor seja 9, o programa exibe uma mensagem de encerramento, chama a função sobre() com as informações da desenvolvedora e encerra a execução com process.exit().

4) Estrutura condicional switch (opcao):
Se a opção for de 1 a 8, o código exibe uma mensagem correspondente à funcionalidade escolhida e utiliza a função keyPress() para pausar o programa até o usuário pressionar a tecla 'enter'.
Caso a opção não exista, é exibida a mensagem “Opção inválida”.

5) Funções auxiliares:

sobre(): apresenta informações sobre o projeto e sobre a desenvolvedora (nome, instituição e repositório).

keyPress(): pausa a execução do programa até o usuário pressionar a tecla 'enter', garantindo um controle de fluxo mais amigável e organizado.
        

[...]


(arquivo em construção à medida que as etapas vão avançando)