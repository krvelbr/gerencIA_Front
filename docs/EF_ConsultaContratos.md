# Especificação Funcional: Tela de Consulta de Contratos

## 1. Descrição

Esta tela é a principal interface de interação com um contrato específico. Ela exibe os detalhes do contrato selecionado em um cabeçalho informativo e oferece uma área de chat interativa, onde o usuário pode fazer perguntas em linguagem natural para uma Inteligência Artificial, que buscará as respostas nos documentos do contrato (funcionalidade simulada).

## 2. Requisitos Funcionais (RF)

| ID    | Descrição                                                                                                                                        |
|-------|----------------------------------------------------------------------------------------------------------------------------------------------------|
| RF007 | A tela deve exibir um cabeçalho com os detalhes principais do contrato selecionado na barra lateral (título, vencimento, gestor, contato, etc.).      |
| RF008 | A área de chat deve permitir a exibição do histórico de mensagens, o envio de novas perguntas pelo usuário e a exibição de respostas da IA.        |
| RF009 | O sistema deve apresentar botões com sugestões de perguntas para facilitar a interação do usuário com a IA.                                      |

## 3. Regras de Negócio (RN)

| ID    | Descrição                                                                                                                   |
|-------|-----------------------------------------------------------------------------------------------------------------------------|
| RN003 | O sistema deve carregar os detalhes e o chat correspondentes ao contrato que o usuário selecionou na barra lateral de navegação. |
| RN006 | O envio de mensagem para a IA deve ser desabilitado enquanto a IA está processando uma resposta anterior.                       |

## 4. Critérios de Aceite

### História de Usuário: Consulta de Contratos

**Critério 1: Exibição das Informações do Contrato**
- **Dado que** o usuário está na tela principal,
- **Quando** ele selecionar um contrato da lista na barra lateral,
- **Então** o sistema deve carregar e exibir na área de conteúdo o cabeçalho com as informações e o chat daquele contrato.

**Critério 2: Interação com o Chat de IA**
- **Dado que** o usuário está visualizando um contrato,
- **Quando** ele digitar uma pergunta no campo de mensagem e clicar em "Enviar",
- **Então** a sua mensagem deve aparecer no histórico do chat, seguida por um indicador de "pensando" e, finalmente, pela resposta da IA.

## 5. Elementos da Interface (Entradas e Saídas)

A tela é composta por duas áreas principais:

### 5.1. Cabeçalho de Informações do Contrato (Saída)

| Elemento            | Tipo         | Descrição                                                    |
|---------------------|--------------|--------------------------------------------------------------|
| Título do Contrato  | Texto        | Nome do contrato.                                            |
| Vencimento          | Texto        | Data de vencimento do contrato.                              |
| Gestor              | Texto        | Nome do gestor principal do contrato.                        |
| Contato             | Texto        | E-mail e telefone do gestor.                                 |
| Margem              | Texto        | Margem percentual do contrato.                               |
| Temperamento        | Texto        | Perfil de temperamento do gestor do cliente.                 |
| Arquivo             | Texto        | Nome do arquivo principal e data de assinatura.              |
| Editar Contrato    | Botão        | Botão para a funcionalidade de edição do contrato.           |

### 5.2. Área de Chat (Entrada/Saída)

| Elemento           | Tipo             | Tamanho Máximo    | Descrição                                                  |
|--------------------|------------------|-------------------|------------------------------------------------------------|
| Histórico de Chat  | Área de Texto    | -                 | Exibe as mensagens trocadas entre o usuário e a IA.        |
| Campo de Mensagem  | Área de Texto Editável | - (definido por `rows="3"`) | Campo para o usuário digitar sua pergunta.                 |
| Botão Enviar       | Botão            | -                 | Envia a pergunta do usuário para a IA.                     |
| Sugestões          | Botões           | -                 | Botões com perguntas pré-definidas para enviar à IA.       |
| Resposta da IA     | Texto            | -                 | Resposta gerada pela IA, exibida no histórico.             |

## 6. Mensagens de Sistema

| Código   | Mensagem                                     | Contexto                                                              |
|----------|----------------------------------------------|-----------------------------------------------------------------------|
| -        | "GerêncIA está pensando..."                  | Exibida enquanto a IA processa uma resposta.                          |
| -        | "Desculpe, ocorreu um erro."                 | Exibida no chat se houver uma falha na comunicação com a IA.            |
| -        | "Atenção: Pode conter erros..."              | Mensagem de aviso abaixo do campo de input do chat.                   |
