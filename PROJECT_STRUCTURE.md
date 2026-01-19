PROJECT_STRUCTURE.md - FindAFriend API

# 📁 Estrutura Completa do Projeto

```
CheckingAcad/
├── 📄 package.json                 # Configuração npm com dependências
├── 📄 jest.config.js              # Configuração do Jest para testes
├── 📄 README.md                   # Documentação completa
├── 📄 EXAMPLES.md                 # Exemplos de uso da API
├── 📄 PROJECT_STRUCTURE.md        # Este arquivo
│
└── 📁 src/
    ├── 📄 server.ts               # Servidor principal Fastify
    │
    ├── 📁 domain/                 # 🔵 CAMADA DE DOMÍNIO (Regras de Negócio)
    │   ├── 📁 entities/
    │   │   ├── Pet.ts             # Entidade Pet
    │   │   ├── ONG.ts             # Entidade ONG
    │   │   └── User.ts            # Entidade User
    │   │
    │   └── 📁 repositories/
    │       ├── IPetRepository.ts   # Interface do repositório de Pets
    │       ├── IONGRepository.ts   # Interface do repositório de ONGs
    │       └── IUserRepository.ts  # Interface do repositório de Users
    │
    ├── 📁 application/            # 🟢 CAMADA DE APLICAÇÃO (Casos de Uso)
    │   ├── 📁 use-cases/
    │   │   ├── PetUseCases.ts      # Casos de uso de Pets
    │   │   │   └── CreatePetUseCase
    │   │   │   └── ListPetsUseCase
    │   │   │   └── FilterPetsByCityAndDetailsUseCase
    │   │   │   └── GetPetDetailsUseCase
    │   │   │
    │   │   └── ONGUseCases.ts      # Casos de uso de ONGs
    │   │       └── RegisterONGUseCase
    │   │       └── LoginONGUseCase
    │   │       └── GetONGDetailsUseCase
    │   │
    │   └── 📁 errors/
    │       └── ApplicationErrors.ts # Erros personalizados
    │           ├── ApplicationError
    │           ├── NotFoundError
    │           ├── InvalidDataError
    │           ├── DuplicateResourceError
    │           ├── UnauthorizedError
    │           └── ValidationError
    │
    ├── 📁 infra/                  # 🟡 CAMADA DE INFRAESTRUTURA
    │   ├── 📁 repositories/       # Implementações dos repositórios
    │   │   ├── InMemoryPetRepository.ts
    │   │   ├── InMemoryONGRepository.ts
    │   │   └── InMemoryUserRepository.ts
    │   │
    │   └── 📁 http/
    │       ├── 📁 controllers/    # Controllers (handlers HTTP)
    │       │   ├── PetController.ts
    │       │   └── ONGController.ts
    │       │
    │       └── 📁 routes/        # Configuração de rotas
    │           └── routes.ts     # Setup de todas as rotas
    │
    ├── 📁 app/                   # 🟠 ESTRUTURA ANTIGA (para migração)
    │   ├── 📁 ongs/
    │   │   ├── registerOng.ts
    │   │   ├── searchOngs.ts
    │   │   ├── creatNewPet.ts
    │   │   └── registerOngs-test.ts
    │   │
    │   └── 📁 users/
    │
    ├── 📁 middwares/              # Middlewares HTTP
    │
    └── 📁 tests/                  # 🧪 TESTES AUTOMATIZADOS
        ├── PetUseCases.test.ts    # Testes de Pet
        └── ONGUseCases.test.ts    # Testes de ONG
```

## 🏗️ Arquitetura SOLID

### Camadas da Aplicação

```
┌─────────────────────────────────────────────────────┐
│            HTTP Controllers                         │ ← Recebe requisições HTTP
├─────────────────────────────────────────────────────┤
│         Use Cases (Lógica de Negócio)              │ ← Orquestra operações
├─────────────────────────────────────────────────────┤
│    Interfaces de Repositório (Abstrações)          │ ← Define contrato
├─────────────────────────────────────────────────────┤
│  Implementações de Repositório (In-Memory/DB)      │ ← Persiste dados
├─────────────────────────────────────────────────────┤
│               Entidades/Modelos                    │ ← Dados puros
└─────────────────────────────────────────────────────┘
```

## 📊 Fluxo de Requisição

```
1. Cliente HTTP
    ↓
2. Router (routes.ts)
    ↓
3. Controller
    ↓
4. Use Case
    ↓
5. Interface do Repositório (IoC)
    ↓
6. Implementação do Repositório
    ↓
7. Entidade
    ↓
8. Resposta HTTP
```

## 🧪 Cobertura de Testes

```
✅ PetUseCases.test.ts
   └─ 14 testes passando
      ├─ CreatePetUseCase (4 testes)
      ├─ ListPetsUseCase (4 testes)
      ├─ FilterPetsByCityAndDetailsUseCase (4 testes)
      └─ GetPetDetailsUseCase (2 testes)

✅ ONGUseCases.test.ts
   └─ 13 testes passando
      ├─ RegisterONGUseCase (8 testes)
      ├─ LoginONGUseCase (3 testes)
      ├─ GetONGDetailsUseCase (1 teste)
      └─ Password utilities (1 teste)
```

## 🚀 Como Usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar testes
```bash
npm test                  # Executa uma vez
npm run test:watch      # Executa em modo watch
```

### 3. Iniciar servidor
```bash
npm run dev
```

### 4. Fazer requisições
```bash
# Registrar ONG
curl -X POST http://localhost:3000/orgs \
  -H "Content-Type: application/json" \
  -d '{"name":"ONG","email":"ong@mail.com",...}'

# Listar pets
curl "http://localhost:3000/pets?city=São Paulo"
```

## 🎯 Princípios SOLID Aplicados

### S - Single Responsibility
- Cada classe tem UMA responsabilidade
- Pet: Dados do animal
- CreatePetUseCase: Lógica de criação
- PetController: Lidar com HTTP

### O - Open/Closed
- Classes abertas para extensão, fechadas para modificação
- Novos repositórios sem alterar use cases

### L - Liskov Substitution
- Todas as implementações respeitam o contrato
- InMemoryPetRepository pode ser substituído por qualquer outra

### I - Interface Segregation
- Interfaces específicas e pequenas
- Clients dependem apenas do necessário

### D - Dependency Inversion
- Dependência em abstrações (interfaces)
- Injeção via constructor
- Inversão de controle

## 🔗 Endpoints Disponíveis

### ONGs
- `POST /orgs` - Registrar nova ONG
- `POST /orgs/login` - Login da ONG
- `GET /orgs/:id` - Obter detalhes da ONG

### Pets
- `POST /pets` - Criar novo pet
- `GET /pets?city=xxx` - Listar pets por cidade
- `GET /pets/search?city=xxx&size=medium` - Filtrar pets
- `GET /pets/:id` - Obter detalhes do pet

## 📦 Dependências

```json
{
  "dependencies": {
    "fastify": "Framework web rápido",
    "expect": "Assertion library"
  },
  "devDependencies": {
    "jest": "Framework de testes",
    "ts-jest": "Suporte TypeScript em Jest",
    "@types/jest": "Tipagens do Jest"
  }
}
```

## 🔄 Próximas Melhorias

- [ ] PostgreSQL/MongoDB como repositório real
- [ ] Autenticação JWT
- [ ] Validação com Zod
- [ ] Upload de imagens
- [ ] Email notifications
- [ ] Rate limiting
- [ ] Swagger/OpenAPI docs
- [ ] Docker containerization

---

**Status**: ✅ Projeto completo com arquitetura SOLID e testes automatizados
**Versão**: 1.0.0
**Data**: Janeiro 2026
