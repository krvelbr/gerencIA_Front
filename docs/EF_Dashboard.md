# Especificação Funcional: Tela Principal (Layout de Navegação)

## 1. Descrição

A tela principal é a interface central da aplicação após o login do usuário. Ela não funciona como um dashboard tradicional com indicadores, mas sim como um layout estruturado contendo uma barra de navegação lateral (`sidebar`) fixa e uma área de conteúdo principal dinâmica que renderiza as diferentes seções do sistema, como a consulta de um contrato ou o formulário de cadastro.

## 2. Requisitos Funcionais (RF)

| ID    | Descrição                                                                                                                                    |
|-------|------------------------------------------------------------------------------------------------------------------------------------------------|
| RF003 | O sistema deve exibir uma barra lateral de navegação (`sidebar`) permanente à esquerda da tela.                                                |
| RF004 | A `sidebar` deve conter links para as principais ações e seções: "Novo Contrato", a lista de contratos existentes e a área de perfil do usuário. |
| RF005 | A área de conteúdo à direita deve renderizar a tela correspondente à rota selecionada pelo usuário (ex: a tela de chat de um contrato).           |

## 3. Regras de Negócio (RN)

| ID    | Descrição                                                                                             |
|-------|-------------------------------------------------------------------------------------------------------|
| RN003 | Apenas usuários autorizados (logados) podem visualizar e acessar a tela principal.                      |
| RN007 | Ao acessar a rota principal `/app`, o sistema deve redirecionar automaticamente para a tela do primeiro contrato da lista. |

## 4. Requisitos Não Funcionais (RNF)

| ID     | Descrição                                                                       |
|--------|---------------------------------------------------------------------------------|
| RNF001 | O sistema deve ter um layout responsivo, adaptando a `sidebar` e o conteúdo a diferentes tamanhos de tela. |
| RNF004 | O tempo de carregamento da estrutura principal (layout e `sidebar`) deve ser otimizado para uma experiência de usuário fluida. |

## 5. Critérios de Aceite

### História de Usuário: Visualização da Tela Principal

**Critério 1: Exibição da Estrutura**
- **Dado que** o usuário realizou o login com sucesso,
- **Quando** ele for redirecionado para a aplicação,
- **Então** o sistema deve exibir a `sidebar` de navegação à esquerda e a área de conteúdo à direita, carregada com a tela do primeiro contrato.

**Critério 2: Navegação via Sidebar**
- **Dado que** o usuário está na tela principal,
- **Quando** ele clicar em um link de contrato na `sidebar`,
- **Então** a área de conteúdo deve ser atualizada para exibir a tela de chat daquele contrato, sem recarregar a página inteira.

## 6. Entradas e Saídas

- **Entrada:** Ações de navegação do usuário (cliques nos links da `sidebar`).
- **Saída:** Renderização da tela/componente correspondente na área de conteúdo principal.
