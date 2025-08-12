# 📝 Blog Pessoal - API REST

API REST para um Blog Pessoal — backend desenvolvido com **NestJS (TypeScript)**.  
Projeto com rotas para gerenciamento de postagens, temas e usuários.  
Inclui autenticação JWT, CRUD completo e documentação via Swagger.

---

## 🚀 Tecnologias Utilizadas
- **Node.js**
- **NestJS** (TypeScript)
- **TypeORM**
- **PostgreSQL** (ou ajuste para MySQL)
- **JWT** para autenticação
- **Swagger** para documentação de API

---

## 📚 Funcionalidades
- CRUD de **Postagens**
- CRUD de **Temas**
- Registro e autenticação de **Usuários**
- Busca por **título** nas postagens
- Busca por **descrição** nos temas
- Endpoints organizados e documentados via Swagger

---

## 📌 Endpoints (Resumo)

### **Postagem**
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/postagens` | Listar todas as postagens |
| POST   | `/postagens` | Criar postagem |
| PUT    | `/postagens` | Atualizar postagem |
| GET    | `/postagens/{id}` | Retornar postagem por ID |
| DELETE | `/postagens/{id}` | Deletar postagem por ID |
| GET    | `/postagens/titulo/{titulo}` | Buscar postagem por título |

### **Tema**
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/temas` | Listar temas |
| POST   | `/temas` | Criar tema |
| PUT    | `/temas` | Atualizar tema |
| GET    | `/temas/{id}` | Obter tema por ID |
| DELETE | `/temas/{id}` | Deletar tema por ID |
| GET    | `/temas/descricao/{descricao}` | Buscar tema por descrição |

### **Usuário**
| Método | Rota | Descrição |
|--------|------|-----------|
| POST   | `/usuarios/logar` | Autenticação (login) |
| GET    | `/usuarios/all` | Listar todos usuários |
| GET    | `/usuarios/{id}` | Buscar usuário por ID |
| POST   | `/usuarios/cadastrar` | Cadastrar usuário |
| PUT    | `/usuarios/atualizar` | Atualizar usuário |

**Observação:**  
As rotas de criação, atualização e exclusão exigem autenticação com **JWT**.  
Envie no header:  
`Authorization: Bearer <seu_token>`.
