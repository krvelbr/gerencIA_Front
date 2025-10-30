# User Story: Tela Principal (Dashboard)

**ID:** HU-002
**Título:** Visualização e Navegação de Contratos

**Como um** Usuário autenticado
**Eu quero** Visualizar uma lista dos meus contratos em uma barra lateral e navegar facilmente entre eles
**Para que eu possa** Acessar rapidamente os detalhes e interagir com a IA de cada contrato.

---

### Pré-condições
- O usuário realizou o login com sucesso no sistema.

---

### Critérios de Aceite

1.  **Cenário: Exibição da Tela Principal**
    - **Dado que** o usuário fez login com sucesso
    - **Quando** ele é redirecionado para a rota `/app`
    - **Então** a Tela Principal deve ser exibida.
    - **E** a tela deve ter um layout dividido: uma barra lateral (`sidebar`) à esquerda e uma área de conteúdo principal à direita.
    - **E** por padrão, a área de conteúdo deve exibir a interface de chat do primeiro contrato da lista.

2.  **Cenário: Navegação entre Contratos**
    - **Dado que** o usuário está na Tela Principal
    - **Quando** ele clicar no nome de um contrato na lista "Seus Contratos" na `sidebar`
    - **Então** a área de conteúdo principal deve ser atualizada para exibir a interface de chat daquele contrato.
    - **E** o contrato selecionado na `sidebar` deve ser visualmente destacado como "ativo".

3.  **Cenário: Iniciar Criação de Novo Contrato**
    - **Dado que** o usuário está na Tela Principal
    - **Quando** ele clicar no botão "Novo Contrato" na `sidebar`
    - **Então** ele deve ser redirecionado para a tela de formulário "Novo Contrato" (rota `/app/new-contract`).

4.  **Cenário: Logout do Sistema**
    - **Dado que** o usuário está na Tela Principal
    - **Quando** ele clicar no link "Sair" na seção de perfil da `sidebar`
    - **Então** sua sessão simulada deve ser finalizada.
    - **E** ele deve ser redirecionado de volta para a tela de Login.

---

### Elementos de Interface (UI)

- **Barra Lateral (`Sidebar`):**
  - Logo "GerêncIA".
  - Botão de ação primário: "Novo Contrato".
  - Título da seção: "Seus Contratos".
  - Lista de contratos existentes (links de navegação).
  - Seção de Perfil do Usuário contendo:
    - Saudação ("").
    - Link "Seu Perfil".
    - Link "Configurações".
    - Link "Sair".

- **Área de Conteúdo Principal:**
  - Um container (`<router-outlet>`) que renderiza o componente correspondente à rota ativa (ex: `ChatComponent` ou `NewContractComponent`).

---

### Regras de Negócio

- **RN-04:** A lista de contratos na `sidebar` é carregada a partir de um serviço (`ContractFormService`).
- **RN-05:** A rota padrão para a área da aplicação (`/app`) redireciona automaticamente para a visualização do primeiro contrato da lista (ex: `/app/contract/contrato-abc-1`).
