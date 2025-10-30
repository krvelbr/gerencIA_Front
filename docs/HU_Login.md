# User Story: Login no Sistema

**ID:** HU-001
**Título:** Acesso ao Sistema GerêncIA

**Como um** Colaborador
**Eu quero** Acessar o sistema "GerêncIA" utilizando minhas credenciais corporativas
**Para que eu possa** Gerenciar e consultar meus contratos de forma segura.

---

### Pré-condições
- O usuário possui acesso à URL da aplicação.
- O serviço de autenticação corporativa está funcionando (simulado nesta versão).

---

### Critérios de Aceite

1.  **Cenário: Exibição da Tela de Login**
    - **Dado que** um usuário acesse a URL raiz da aplicação sem estar autenticado
    - **Quando** a página carregar
    - **Então** a tela de login deve ser exibida.
    - **E** a tela deve conter o logo "GerêncIA", um botão "Credenciais Corporativas" e um painel visual à direita com o logo "stefanini GROUP".

2.  **Cenário: Autenticação com Sucesso**
    - **Dado que** o usuário está na tela de login
    - **Quando** ele clicar no botão "Credenciais Corporativas"
    - **Então** o sistema deve simular a autenticação bem-sucedida.
    - **E** o usuário deve ser redirecionado para a Tela Principal da aplicação (rota `/app`).

3.  **Cenário: Tentativa de Acesso a Rota Protegida**
    - **Dado que** o usuário não está autenticado
    - **Quando** ele tentar acessar uma URL interna diretamente (ex: `/app/contract/contrato-abc-1`)
    - **Então** o sistema deve redirecioná-lo para a tela de Login.

---

### Elementos de Interface (UI)

- **Painel Esquerdo:**
  - Logo da aplicação "GerêncIA".
  - Parágrafo de título: "Login".
  - Botão principal: "Credenciais Corporativas".
  - Texto de apoio: "Será usado o seu usuário de rede".
- **Painel Direito:**
  - Imagem de fundo corporativa.
  - Logo "stefanini GROUP" em destaque.

---

### Regras de Negócio

- **RN-01:** A autenticação é simulada. Clicar no botão de login sempre resultará em sucesso.
- **RN-02:** Todas as rotas sob o caminho `/app` são consideradas protegidas e exigem que o usuário esteja autenticado para acessá-las.
- **RN-03:** A rota raiz (`/`) e rotas inválidas (`/**`) devem redirecionar para `/login` se o usuário não estiver autenticado.
