# Projeto API + Frontend de testes

## Requisitos
- Node.js
- MySQL em execução
- Banco de dados criado conforme as variáveis do `.env`

## Configuração
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env` e preencha `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`.
3. Inicie a API:
   ```bash
   npm run dev
   ```
4. Abra `http://localhost:3000` no navegador.

O Express serve o frontend da pasta `public` e a API no mesmo endereço.

## Rotas
- `GET/POST /produtos`
- `GET/PUT/DELETE /produtos/:id`
- `GET/POST /expedicoes`
- `GET/PUT/DELETE /expedicoes/:id`

## Observações
- A rota de expedições foi corrigida no `app.js` para `/expedicoes` (antes havia um erro de digitação no caminho).
- O formulário de edição de produto não envia o estoque atual, pois o controller atual da rota `PUT /produtos/:id` não atualiza esse campo.
- Para cadastrar expedição, é necessário que o produto informado já exista.
- A API atual não possui rota para alterar status ou data de expedição; o frontend exibe os campos que a API retorna.
