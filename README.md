# Seven Gestão

Sistema web simples para gerenciamento de clientes e ordens de serviço de uma pequena marcenaria. Projeto acadêmico desenvolvido com Python, FastAPI, SQLite, HTML, CSS e JavaScript.

## Requisitos
- Python 3.10 ou superior
- Conexão com a internet apenas para instalar as dependências (a fonte usada no visual também pode ser substituída por fontes locais).

## Como executar no Windows

1. Extraia o arquivo ZIP.
2. Abra a pasta `seven_gestao` no Visual Studio Code.
3. Abra o terminal nessa pasta.
4. Crie um ambiente virtual:

   ```bash
   python -m venv venv
   ```

5. Ative o ambiente virtual:

   ```bash
   venv\Scripts\activate
   ```

6. Instale as dependências:

   ```bash
   pip install -r requirements.txt
   ```

7. Inicie o servidor:

   ```bash
   uvicorn app.main:app --reload
   ```

8. Abra no navegador: http://127.0.0.1:8000

A documentação interativa da API fica em http://127.0.0.1:8000/docs.

## Funcionalidades
- Painel com resumo de clientes e serviços.
- Cadastro, edição, listagem e exclusão de clientes.
- Cadastro, edição, listagem e exclusão de ordens de serviço.
- Associação de cada serviço a um cliente.
- Controle de status: Orçamento, Aguardando aprovação, Em produção, Concluído e Entregue.
- Pesquisa simples de clientes e serviços.
- Persistência local em banco SQLite (`app/seven.db`, criado automaticamente).

## Estrutura
- `app/main.py`: aplicação FastAPI, rotas e operações do banco.
- `app/static/index.html`: estrutura da interface.
- `app/static/style.css`: estilos visuais e responsividade.
- `app/static/app.js`: comunicação com a API e interações.

## Observações acadêmicas
Este é um protótipo didático. Não possui autenticação, controle de permissões, cópias de segurança automáticas ou publicação em servidor. Os dados ficam armazenados no computador em que a aplicação for executada. Antes de uso comercial, seria necessário ampliar os testes e implementar controles de segurança.
