# API de Gerenciamento de Usuários

Uma API REST desenvolvida com **Node.js**, **Express**, **Prisma ORM** e **MongoDB** para realizar operações de cadastro e gerenciamento de usuários.

## Tecnologias utilizadas

* Node.js
* Express
* Prisma ORM
* MongoDB Atlas

## Funcionalidades

* Criar usuários
* Listar todos os usuários
* Buscar usuários por nome utilizando parâmetros de consulta (query)
* Excluir usuários pelo ID

```

## Configuração

Crie um arquivo `.env` na raiz do projeto contendo a variável de ambiente:

```env
DATABASE_URL="mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/<database>"
```

Depois gere o Prisma Client:

```bash
npx prisma generate
```

## Executando a aplicação

Inicie o servidor:

```bash
node --watch server.js
```

A API ficará disponível em:

```
http://localhost:3000
```

## Endpoints

### Criar usuário

**POST** `/users`

Exemplo de corpo da requisição:

```json
{
  "name": "João",
  "email": "joao@email.com",
  "age": 25
}
```

Resposta:

```json
{
  "message": "User created successfully"
}
```

---

### Listar usuários

**GET** `/users`

Retorna todos os usuários cadastrados.

---

### Buscar usuário por nome

**GET** `/users?name=João`

Retorna apenas os usuários que correspondem ao filtro informado.

---

### Excluir usuário

**DELETE** `/users/:id`

Exemplo:

```
DELETE /users/685d4b9d9d74d2d52b0f1234
```

Resposta:

```json
{
  "message": "User deleted successfully"
}
```

## Modelo de dados

```text
User
├── id
├── email
├── name
├── age
├── hobby
└── hash_password
```

## Observações

* As credenciais do banco de dados ficam armazenadas no arquivo `.env`, que não deve ser enviado ao repositório.
* O projeto utiliza o Prisma Client para acesso ao MongoDB.
* Para alterações no schema do Prisma, execute novamente:

```bash
npx prisma generate
```

