# User Story: Criação de Novo Contrato

**ID:** HU-003
**Título:** Cadastrar um Novo Contrato no Sistema

**Como um** Usuário autenticado
**Eu quero** Preencher um formulário para registrar um novo contrato com seus detalhes, gestores e arquivos associados
**Para que** Ele fique disponível no sistema para gerenciamento e consulta pela IA.

---

### Pré-condições
- O usuário está logado e visualizando a Tela Principal.
- O fluxo se inicia quando o usuário clica no botão "Novo Contrato".

---

### Critérios de Aceite

1.  **Cenário: Exibição do Formulário**
    - **Dado que** o usuário clicou em "Novo Contrato"
    - **Quando** a tela de novo contrato carregar
    - **Então** um formulário deve ser exibido contendo as seções:
      - Campos para "Título do Contrato", "Margem" e "Vencimento".
      - Uma lista para "Gestores do Contrato - Stefanini" com um botão "Adicionar Gestor".
      - Uma lista para "Gestores do Contrato - Cliente" com um botão "Adicionar Gestor".
      - Uma área para upload de "Contratos e Arquivos".
      - Botões de ação "Cancelar" e "Salvar".

2.  **Cenário: Validação de Campos Obrigatórios**
    - **Dado que** o usuário está preenchendo o formulário
    - **Então** o campo "Título do Contrato" deve ser marcado como obrigatório (`required`).
    - **E** o botão "Salvar" deve permanecer desabilitado se o "Título do Contrato" estiver vazio.
    - **E** o botão "Salvar" deve permanecer desabilitado se nenhum arquivo for anexado.

3.  **Cenário: Adicionar e Limitar Gestores**
    - **Dado que** o usuário está na tela de novo contrato
    - **Quando** a lista de "Gestores Stefanini" ou "Gestores do Cliente" tiver menos de 5 pessoas
    - **Então** o botão "Adicionar Gestor" correspondente deve estar habilitado.
    - **Quando** uma das listas atingir 5 gestores
    - **Então** o botão "Adicionar Gestor" daquela seção deve ser desabilitado.
    - **E** uma mensagem informativa ("Limite de 5 gestores atingido.") deve ser exibida.

4.  **Cenário: Fluxo de Adição de Novo Gestor**
    - **Dado que** o usuário clica no botão "Adicionar Gestor" (Stefanini ou Cliente)
    - **Então** ele deve ser redirecionado para uma nova tela de formulário para cadastrar os dados daquele gestor.
    - **Dado que** o usuário preencheu o formulário do novo gestor e clicou em "Salvar"
    - **Então** ele deve ser redirecionado de volta para a tela "Novo Contrato".
    - **E** o gestor recém-cadastrado deve aparecer na lista correspondente.

5.  **Cenário: Upload e Remoção de Arquivos**
    - **Dado que** o usuário está na seção "Contratos e Arquivos"
    - **Quando** ele selecionar um ou mais arquivos
    - **Então** os arquivos devem aparecer em uma lista abaixo da área de upload.
    - **E** o botão "Salvar" do contrato deve ser habilitado (se o título também estiver preenchido).
    - **Quando** o usuário clicar no ícone de remover ao lado de um arquivo na lista
    - **Então** o arquivo deve ser removido da lista.
    - **E** se for o último arquivo, o botão "Salvar" deve ser desabilitado.

6.  **Cenário: Ações Finais do Formulário (Salvar e Cancelar)**
    - **Dado que** o usuário está na tela de novo contrato
    - **Quando** ele clicar no botão "Cancelar"
    - **Então** as informações de gestores adicionados nesta sessão devem ser descartadas.
    - **E** ele deve ser redirecionado de volta para a Tela Principal.
    - **Dado que** o formulário está válido (título preenchido e ao menos um arquivo anexado)
    - **Quando** o usuário clicar no botão "Salvar"
    - **Então** um novo contrato deve ser criado.
    - **E** o novo contrato deve ser adicionado à lista "Seus Contratos" na `sidebar`.
    - **E** o usuário deve ser redirecionado para a tela de chat do contrato recém-criado.

---

### Regras de Negócio

- **RN-06:** Um contrato só pode ser salvo se tiver um **Título** e pelo menos **um arquivo** anexado.
- **RN-07:** O limite máximo é de **5 gestores** para a equipe Stefanini e **5 gestores** para a equipe do Cliente.
- **RN-08:** O **primeiro gestor** adicionado a cada lista é automaticamente designado como o **"Dono"**.
- **RN-09:** Se o "Dono" for removido, o próximo gestor na lista automaticamente se torna o novo "Dono".
- **RN-10:** Ao salvar, um ID único é gerado para o contrato para ser usado na rota de navegação.
- **RN-11:** As extensões de arquivo permitidas (informativo) são `pdf`, `doc`, e `docx`.
