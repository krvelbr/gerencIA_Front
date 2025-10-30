# Especificação Funcional: Tela de Login

## 1. Descrição

O sistema deve permitir que o usuário acesse a aplicação através de uma tela de login. Nesta fase, a autenticação é simulada: um único botão chamado "Credenciais Corporativas" concede acesso imediato e redireciona o usuário para a Tela Principal da aplicação.

## 2. Requisitos Funcionais (RF)

| ID    | Descrição                                                                                                      |
|-------|------------------------------------------------------------------------------------------------------------------|
| RF001 | O sistema deve apresentar uma tela de login com o logo da aplicação e um botão principal para autenticação.        |
| RF002 | Ao clicar no botão "Credenciais Corporativas", o usuário deve ser autenticado (simuladamente) e redirecionado para a Tela Principal. |

## 3. Regras de Negócio (RN)

| ID    | Descrição                                                                                             |
|-------|-------------------------------------------------------------------------------------------------------|
| RN-A  | A autenticação é simulada. Clicar no botão de login sempre resultará em acesso bem-sucedido.           |
| RN-B  | Todas as rotas sob o caminho `/app` são consideradas protegidas e exigem acesso via login.            |
| RN-C  | Um usuário não autenticado que tentar acessar uma rota protegida será redirecionado para a tela de login. |

## 4. Critérios de Aceite

### História de Usuário: Acesso ao Sistema

**Critério 1: Redirecionamento para a Aplicação**
- **Dado que** o usuário está na tela de login,
- **Quando** o botão "Credenciais Corporativas" for pressionado,
- **Então** o sistema deve redirecionar o usuário para a Tela Principal (rota `/app`).

**Critério 2: Exibição da Tela de Login**
- **Dado que** um usuário não autenticado acesse a URL raiz da aplicação (`/`),
- **Quando** a página carregar,
- **Então** a tela de login deve ser exibida.

## 5. Entradas e Saídas

- **Entrada:** Clique do usuário no botão "Credenciais Corporativas".
- **Saída:** Redirecionamento do navegador para a rota `/app`.

## 6. Mensagens de Sistema

Nenhuma mensagem de sistema específica é necessária para esta tela na fase atual.
