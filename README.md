# API Livros (Node.js + MongoDB Atlas)

**Descrição:** API simples em Node.js com Express e Mongoose que implementa:
- Registro e login de usuários (nome, email, senha)
- CRUD de livros
- Favoritar/desfavoritar livros por usuário
- Rotas protegidas por JWT

**Como usar**
1. Instale dependências:
   ```bash
   npm install
   ```
2. Ajuste o `.env` com sua string do MongoDB Atlas e a chave JWT.
3. Inicie:
   ```bash
   npm start
   ```
4. Endpoints principais:
   - `POST /auth/register` — registrar (name, email, password)
   - `POST /auth/login` — login (email, password) → retorna `{ token }`
   - `GET /books` — listar livros (público)
   - `GET /books/:id` — obter livro
   - `POST /books` — criar livro (autenticado)
   - `PUT /books/:id` — atualizar (autenticado)
   - `DELETE /books/:id` — deletar (autenticado)
   - `POST /books/:id/favorite` — alterna favorito para o usuário (autenticado)
   - `GET /users/me/favorites` — lista livros favoritados pelo usuário (autenticado)

**Nota de segurança:** este projeto inclui a string de conexão fornecida por você no arquivo `.env` dentro deste pacote. Evite versionar ou expor essa credencial publicamente.
