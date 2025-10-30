# GerêncIA - Controle de Contratos Inteligente

## Visão Geral

**GerêncIA** é um sistema moderno e inteligente para a gestão de contratos, projetado para otimizar o fluxo de trabalho e centralizar informações críticas. O grande diferencial desta aplicação é a sua integração com uma Inteligência Artificial (baseada na API do Google Gemini), que permite aos usuários "conversar" com os documentos dos contratos.

Em vez de ler páginas e mais páginas para encontrar uma cláusula específica ou um valor, o usuário pode simplesmente perguntar ao chat, que fornecerá a resposta com base nos arquivos anexados, citando a fonte para fácil verificação.

## Recursos Principais

- **Dashboard Centralizado:** Visualize e acesse todos os seus contratos em um único lugar.
- **Chat com IA:** Faça perguntas em linguagem natural sobre qualquer contrato e obtenha respostas instantâneas e precisas.
- **Cadastro Detalhado:** Crie novos contratos adicionando informações essenciais como título, margem, data de vencimento e gestores responsáveis.
- **Gestão de Contatos:** Associe gestores internos (Stefanini) e gestores do cliente a cada contrato.
- **Upload de Arquivos:** Anexe os documentos relevantes (PDF, DOC, DOCX) diretamente ao contrato.
- **Interface Intuitiva:** Um design limpo e moderno, construído com Angular e Tailwind CSS, focado na experiência do usuário.

## Tecnologias Utilizadas

- **Frontend:** [Angular](https://angular.io/) v20+ (Standalone Components, Signals, Zoneless)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Inteligência Artificial:** [Google Gemini API](https://ai.google.dev/)

---

## Getting Started: Configurando o Ambiente Local

Siga estas instruções para baixar, instalar e executar o projeto em sua máquina local para desenvolvimento e testes.

### 1. Pré-requisitos

Antes de começar, certifique-se de que você tem os seguintes softwares instalados:

- **[Node.js](https://nodejs.org/)** (versão LTS recomendada, que inclui o npm).

Você pode verificar se já os tem instalados executando os seguintes comandos no seu terminal:
```bash
node -v
npm -v
```

### 2. Instalação

1.  **Clone o repositório** para a sua máquina local:
    ```bash
    git clone https://github.com/seu-usuario/gerencia-app.git
    ```
    *Substitua `https://github.com/seu-usuario/gerencia-app.git` pela URL real do seu repositório.*

2.  **Navegue até o diretório** do projeto:
    ```bash
    cd gerencia-app
    ```

3.  **Instale as dependências** do projeto usando o npm:
    ```bash
    npm install
    ```
    Este comando irá baixar todas as bibliotecas e pacotes necessários listados no arquivo `package.json`.

### 3. Configuração da API

Para que o chat com Inteligência Artificial funcione, você precisa de uma chave de API do Google Gemini.

1.  **Obtenha sua chave de API:**
    - Acesse o [Google AI Studio](https://aistudio.google.com/).
    - Faça login com sua conta Google e clique em "**Get API key**" para gerar uma nova chave.

2.  **Configure a variável de ambiente:**
    - Na raiz do projeto, crie um arquivo chamado `.env` (se ainda não existir).
    - Adicione a seguinte linha ao arquivo, substituindo `SUA_CHAVE_API_AQUI` pela chave que você gerou:
      ```
      API_KEY=SUA_CHAVE_API_AQUI
      ```
    ***Importante:** O arquivo `.env` nunca deve ser enviado para o repositório (geralmente é incluído no `.gitignore`) para proteger suas credenciais.*

### 4. Executando a Aplicação

Após a instalação e configuração, inicie o servidor de desenvolvimento local:

```bash
npm start
```

Este comando irá compilar a aplicação e iniciá-la. Por padrão, ela estará acessível em:

**[http://localhost:4200/](http://localhost:4200/)**

Abra este endereço no seu navegador para ver o sistema em funcionamento. O servidor ficará observando as alterações nos arquivos e recarregará a página automaticamente.
