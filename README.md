# 🏢 Sistema de RH

Sistema de Gerenciamento de Recursos Humanos com Node.js e PostgreSQL.

## 📦 Estrutura do Projeto

```
Sistema-RH/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js (Configuração PostgreSQL)
│   │   ├── controllers/
│   │   │   ├── rhController.js (Lógica de colaboradores)
│   │   │   └── departamentoController.js (Lógica de departamentos)
│   │   ├── models/
│   │   │   ├── Controlador.js (Modelo Colaborador)
│   │   │   └── Departamento.js (Modelo Departamento)
│   │   ├── routes/
│   │   │   ├── rhRoutes.js (Rotas de colaboradores)
│   │   │   └── departamentoRoutes.js (Rotas de departamentos)
│   │   └── server.js (Aplicação principal)
│   ├── .env (Variáveis de ambiente)
│   ├── package.json
│   └── node_modules/
├── database/
│   └── init.sql (Schema do banco com dados de exemplo)
├── frontend/
│   └── index.html (Interface web responsiva)
└── README.md
```

## 🚀 Instalação e Execução

### 1. Instalar dependências
```bash
cd backend
npm install
```

### 2. Configurar variáveis de ambiente
Edite o arquivo `.env`:
```
DB_USER=seu_usuario_postgres
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sistema_rh
PORT=3000
```

### 3. Criar banco de dados PostgreSQL
```bash
createdb sistema_rh
psql sistema_rh < ../database/init.sql
```

### 4. Executar o backend
```bash
npm run dev
```

### 5. Abrir o frontend
Abra `frontend/index.html` no navegador (ou use um servidor local como Live Server).

## 📋 Funcionalidades

### Colaboradores
- ✅ Cadastrar novo colaborador
- ✅ Listar todos os colaboradores
- ✅ Buscar colaborador por ID
- ✅ Atualizar dados do colaborador
- ✅ Deletar colaborador

### Departamentos
- ✅ Criar novo departamento
- ✅ Listar todos os departamentos
- ✅ Buscar departamento por ID
- ✅ Atualizar departamento
- ✅ Deletar departamento

## 🛠️ API Endpoints

### Colaboradores (`/api/colaboradores`)
- `POST /` - Criar colaborador
- `GET /` - Listar todos
- `GET /:id` - Buscar por ID
- `PUT /:id` - Atualizar
- `DELETE /:id` - Deletar

### Departamentos (`/api/departamentos`)
- `POST /` - Criar departamento
- `GET /` - Listar todos
- `GET /:id` - Buscar por ID
- `PUT /:id` - Atualizar
- `DELETE /:id` - Deletar

## 🧪 Testes

Para executar testes (quando implementados):
```bash
npm test
```

## � Deploy

Para hospedar online, use um serviço como Railway, Heroku ou Vercel.

Passos gerais:
1. Crie um repositório no GitHub e envie seu código.
2. No Railway, crie um novo projeto a partir do repositório GitHub.
3. Configure as variáveis de ambiente do banco (`DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `PORT`).
4. O backend será executado com `npm start` e o frontend poderá consumir a API pelo mesmo domínio se estiver hospedado junto.

### Observação
O frontend já está configurado para usar `http://localhost:3000` localmente e `window.location.origin` em deploy.

## �📚 Tecnologias Utilizadas

- **Backend**: Node.js, Express.js
- **Banco**: PostgreSQL
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Outros**: CORS, dotenv

## 🔒 Segurança

- Validação de dados de entrada
- Uso de prepared statements para prevenir SQL injection
- Variáveis de ambiente para configurações sensíveis

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request
```

### 4. Iniciar o servidor
```bash
npm start          # Produção
npm run dev        # Desenvolvimento com nodemon
```

O servidor estará disponível em: `http://localhost:3000`

## 📡 Endpoints disponíveis

### POST /api/colaboradores
Contratar novo colaborador
```json
{
  "nome": "João Silva",
  "cargo": "Desenvolvedor",
  "salario": 5000,
  "id_departamento": 1
}
```

### GET /api/colaboradores
Listar todos os colaboradores

### GET /api/colaboradores/:id
Buscar colaborador por ID

## 🔧 Dependências

- **express**: Framework web
- **cors**: Controle de requisições cross-origin
- **dotenv**: Gerenciamento de variáveis de ambiente
- **pg**: Driver PostgreSQL
- **nodemon**: Monitoramento em desenvolvimento

## 📝 Próximas etapas

- [ ] Integrar autenticação (JWT)
- [ ] Adicionar validações mais robustas
- [ ] Criar frontend React/Vue
- [ ] Implementar testes unitários
- [ ] Adicionar logs estruturados
- [ ] Criar documentação Swagger

## 📄 Licença

ISC
