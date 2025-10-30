# Especificação Funcional: Tela de Cadastro de Contrato

## 1. Descrição

Esta tela permite que o usuário cadastre um novo contrato no sistema. O processo envolve o preenchimento de campos de formulário, a associação de gestores (tanto da Stefanini quanto do cliente) e o upload dos arquivos que compõem o contrato.

## 2. Requisitos Funcionais (RF)

| ID    | Descrição                                                                                                                              |
|-------|------------------------------------------------------------------------------------------------------------------------------------------|
| RF005 | O sistema deve prover um formulário para o preenchimento dos dados do contrato, conforme detalhado na seção de Entradas e Saídas.        |
| RF006 | O sistema deve exibir o nome dos arquivos anexados em uma lista, com um botão para permitir a exclusão individual de cada arquivo antes do salvamento. |
| RF007 | O sistema deve permitir a navegação para telas de cadastro de gestores (Stefanini e Cliente) e exibi-los em listas na tela principal do formulário. |

## 3. Regras de Negócio (RN)

| ID    | Descrição                                                                                                                                  |
|-------|----------------------------------------------------------------------------------------------------------------------------------------------|
| RN001 | O campo "Vencimento" deve ter como valor padrão um ano após a data atual.                                                                    |
| RN002 | O campo "Título do Contrato" é de preenchimento obrigatório.                                                                                 |
| RN003 | O contrato só pode ser salvo se possuir ao menos um arquivo anexado.                                                                         |
| RN004 | O sistema deve limitar a adição de gestores a um máximo de 5 para a equipe Stefanini e 5 para a equipe do Cliente.                             |
| RN005 | O primeiro gestor adicionado a cada lista (Stefanini e Cliente) é automaticamente definido como "Dono". Se o dono for removido, o próximo da lista assume a posição. |

## 4. Requisitos Não Funcionais (RNF)

| ID     | Descrição                                                                      |
|--------|--------------------------------------------------------------------------------|
| RNF002 | Os arquivos de upload devem ser armazenados de forma segura no sistema (simulado). |
| RNF003 | O sistema deve permitir o upload de arquivos com as extensões: pdf, doc e docx. |

## 5. Critérios de Aceite

### História de Usuário: Cadastro de Novo Contrato

**Critério 1: Validação e Salvamento**
- **Dado que** o usuário está na tela de cadastro,
- **Quando** ele preencher o "Título do Contrato", anexar ao menos um arquivo e clicar em "Salvar",
- **Então** o sistema deve validar os dados, salvar o contrato, adicioná-lo à lista na barra lateral e redirecionar para a tela de chat do novo contrato.

**Critério 2: Remoção de Arquivos**
- **Dado que** o usuário anexou um ou mais arquivos,
- **Quando** ele clicar no ícone de lixeira ao lado de um arquivo,
- **Então** o sistema deve remover o arquivo da lista de uploads pendentes.

## 6. Entradas e Saídas

A tabela abaixo detalha as seções e campos do formulário de cadastro de contrato.

| Seção / Nome do Campo         | Tipo             | Descrição                                                                | Obrigatório |
|-------------------------------|------------------|--------------------------------------------------------------------------|-------------|
| Título do Contrato            | Texto Editável   | Nome ou título que identifica o contrato.                                | Sim         |
| Margem                        | Numérico (%)     | Percentual de margem do contrato.                                        | Não         |
| Vencimento                    | Calendário       | Data de vencimento do contrato (padrão 1 ano após a data atual).           | Não         |
| **Gestores - Stefanini**      | Seção de Lista   | Exibe os gestores internos associados.                                   | Não         |
| &nbsp;&nbsp;↳ Adicionar Gestor  | Botão            | Navega para o formulário de cadastro de gestor Stefanini.                  | N/A         |
| **Gestores - Cliente**        | Seção de Lista   | Exibe os gestores do cliente associados.                                 | Não         |
| &nbsp;&nbsp;↳ Adicionar Gestor  | Botão            | Navega para o formulário de cadastro de gestor do cliente.                 | N/A         |
| **Contratos e Arquivos**      | Seção de Upload  | Área para anexar os documentos do contrato.                              | Sim (mín. 1) |
| &nbsp;&nbsp;↳ Escolha o arquivo | Upload de Arquivo| Abre o seletor de arquivos do sistema para upload.                       | N/A         |

## 7. Mensagens de Sistema

| Código   | Mensagem                                                              | Contexto                                                                             |
|----------|-----------------------------------------------------------------------|--------------------------------------------------------------------------------------|
| MSG001   | "Contrato salvo com sucesso!" (via `alert`)                           | Exibida ao salvar um novo contrato com sucesso.                                      |
| MSG002   | Botão "Salvar" desabilitado                                           | Ocorre quando o "Título do Contrato" está vazio ou nenhum arquivo foi anexado.      |
| MSG003   | "Limite de 5 gestores atingido."                                      | Exibida quando o usuário tenta adicionar um gestor a uma lista que já possui 5.      |
