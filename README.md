# FindAFriend API

API para adoção de animais (pets), desenvolvida com arquitetura SOLID e testes automatizados.

## Arquitetura

A aplicação segue os princípios SOLID:

### Estrutura de Diretórios

```
src/
├── domain/                    # Camada de domínio (regras de negócio)
│   ├── entities/             # Entidades (Pet, ONG, User)
│   └── repositories/         # Interfaces dos repositórios
├── application/              # Camada de aplicação (casos de uso)
│   ├── use-cases/           # Implementação dos casos de uso
│   └── errors/              # Erros personalizados
├── infra/                   # Camada de infraestrutura
│   ├── repositories/        # Implementações dos repositórios
│   └── http/               # Controllers e rotas
├── tests/                  # Testes automatizados
└── server.ts              # Arquivo principal da aplicação
```

## Entidades

### Pet
- **name**: Nome do animal
- **description**: Descrição do animal
- **age**: Idade do animal
- **size**: Tamanho (small, medium, large)
- **energyLevel**: Nível de energia (low, medium, high)
- **independenceLevel**: Nível de independência (low, medium, high)
- **environment**: Ambiente necessário (small, large)
- **adoptionRequirements**: Requisitos para adoção
- **ongId**: ID da ONG que registrou
- **city**: Cidade onde está disponível

### ONG
- **name**: Nome da organização
- **email**: Email da ONG
- **address**: Endereço
- **city**: Cidade
- **state**: Estado
- **postalCode**: CEP (8 dígitos)
- **whatsapp**: Número de WhatsApp (11 dígitos)

## Regras de Negócio

✅ Para listar os pets, obrigatoriamente precisamos informar a cidade
✅ Uma ONG precisa ter um endereço e um número de WhatsApp
✅ Um pet deve estar ligado a uma ONG
✅ O usuário que quer adotar, entrará em contato com a ONG via WhatsApp
✅ Todos os filtros, além da cidade, são opcionais
✅ Para uma ONG acessar a aplicação como admin, ela precisa estar logada

## Endpoints da API

### Autenticação e Gestão de ONGs

#### Registrar ONG
```
POST /orgs
Content-Type: application/json

{
  "name": "Associação de Proteção Animal",
  "email": "contato@protecao.com",
  "password": "senha123",
  "confirmPassword": "senha123",
  "address": "Rua Principal, 123",
  "city": "São Paulo",
  "state": "SP",
  "postalCode": "01310100",
  "whatsapp": "11987654321"
}
```

#### Login ONG
```
POST /orgs/login
Content-Type: application/json

{
  "email": "contato@protecao.com",
  "password": "senha123"
}
```

#### Obter Detalhes da ONG
```
GET /orgs/:id
```

### Gestão de Pets

#### Criar Pet
```
POST /pets
Content-Type: application/json

{
  "name": "Fluffy",
  "description": "Um cachorro muito dócil e brincalhão",
  "age": "2 years",
  "size": "medium",
  "energyLevel": "high",
  "independenceLevel": "medium",
  "environment": "large",
  "adoptionRequirements": ["Pátio amplo", "Paciência"],
  "ongId": "ong_xxxx_xxxx",
  "city": "São Paulo"
}
```

#### Listar Pets por Cidade
```
GET /pets?city=São Paulo
```

#### Filtrar Pets por Características
```
GET /pets/search?city=São Paulo&size=medium&energyLevel=high
```

Filtros disponíveis (todos opcionais):
- `city` (obrigatório): Nome da cidade
- `age`: Idade do pet
- `size`: Tamanho (small, medium, large)
- `energyLevel`: Nível de energia (low, medium, high)
- `independenceLevel`: Nível de independência (low, medium, high)
- `environment`: Ambiente (small, large)

#### Obter Detalhes do Pet
```
GET /pets/:id
```

## Casos de Uso Implementados

### Pets
- ✅ CreatePetUseCase: Registrar um novo pet
- ✅ ListPetsUseCase: Listar todos os pets de uma cidade
- ✅ FilterPetsByCityAndDetailsUseCase: Filtrar pets por características
- ✅ GetPetDetailsUseCase: Visualizar detalhes de um pet

### ONGs
- ✅ RegisterONGUseCase: Registrar uma nova ONG
- ✅ LoginONGUseCase: Realizar login como ONG
- ✅ GetONGDetailsUseCase: Obter detalhes da ONG

## Testes

### Executar Todos os Testes
```bash
npm test
```

### Executar Testes em Modo Watch
```bash
npm run test:watch
```

### Arquivos de Teste
- [PetUseCases.test.ts](src/tests/PetUseCases.test.ts) - Testes dos casos de uso de Pet
- [ONGUseCases.test.ts](src/tests/ONGUseCases.test.ts) - Testes dos casos de uso de ONG

### Cobertura de Testes

#### Testes de Pet (6 testes)
- ✅ Criar pet com sucesso
- ✅ Erro quando ONG não existe
- ✅ Erro quando nome do pet está vazio
- ✅ Erro quando cidade está vazia
- ✅ Listar pets por cidade
- ✅ Listar pets com filtros
- ✅ Filtros de tamanho, energia e independência
- ✅ Obter detalhes de um pet

#### Testes de ONG (10 testes)
- ✅ Registrar ONG com sucesso
- ✅ Validação de campos obrigatórios
- ✅ Verificação de duplicidade de email
- ✅ Validação de formato de WhatsApp
- ✅ Validação de formato de CEP
- ✅ Login com sucesso
- ✅ Erro em login com credenciais inválidas
- ✅ Hash de senha
- ✅ Verificação de senha

## Princípios SOLID Aplicados

### Single Responsibility Principle (SRP)
Cada classe tem uma única responsabilidade:
- Entidades: Representam os dados
- Use Cases: Implementam a lógica de negócio
- Repositories: Gerenciam persistência
- Controllers: Lidam com requisições HTTP

### Open/Closed Principle (OCP)
- Interfaces de repositórios permitem diferentes implementações
- Controllers são extensíveis sem modificação

### Liskov Substitution Principle (LSP)
- Repositórios implementam interfaces consistentemente
- Qualquer implementação de repositório pode ser usada

### Interface Segregation Principle (ISP)
- Interfaces específicas para cada tipo de repositório
- Clientes dependem apenas do que precisam

### Dependency Inversion Principle (DIP)
- Use cases dependem de abstrações (interfaces)
- Repositories são injetados via constructor
- Controllers recebem dependências injetadas

## Como Desenvolver

### Estrutura de um Novo Caso de Uso

1. Criar a entidade em `src/domain/entities/`
2. Criar a interface do repositório em `src/domain/repositories/`
3. Criar a implementação do repositório em `src/infra/repositories/`
4. Criar o caso de uso em `src/application/use-cases/`
5. Criar o controller em `src/infra/http/controllers/`
6. Adicionar as rotas em `src/infra/http/routes/`
7. Criar os testes em `src/tests/`

### Exemplo: Adicionar Novo Caso de Uso

```typescript
// 1. Entidade
export class MinhaEntidade {
  // ...
}

// 2. Interface
export interface IMeuRepositorio {
  create(entity: MinhaEntidade): Promise<MinhaEntidade>;
  // ...
}

// 3. Implementação
export class InMemoryMeuRepositorio implements IMeuRepositorio {
  // ...
}

// 4. Caso de Uso
export class MeuCasoDeUsoUseCase {
  constructor(private repository: IMeuRepositorio) {}
  
  async execute(): Promise<MinhaEntidade> {
    // Lógica de negócio
  }
}

// 5. Controller
export class MeuController {
  constructor(private useCase: MeuCasoDeUsoUseCase) {}
  
  async meuMetodo(request: FastifyRequest, reply: FastifyReply) {
    // Lidar com requisição
  }
}

// 6. Rotas
app.post('/meus-recursos', (req, reply) => controller.meuMetodo(req, reply));

// 7. Testes
describe('MeuCasoDeUso', () => {
  it('deve fazer algo', async () => {
    // Teste
  });
});
```

## Instalação e Execução

### Instalar Dependências
```bash
npm install
```

### Executar a Aplicação
```bash
npm run dev
```

### Executar Testes
```bash
npm test
npm run test:watch
```

## Dependências

- **fastify**: Framework web rápido e eficiente
- **jest**: Framework de testes
- **ts-jest**: Suporte para TypeScript no Jest
- **@types/jest**: Tipagens do Jest

## Próximas Melhorias

- [ ] Integração com banco de dados (PostgreSQL/MongoDB)
- [ ] Autenticação JWT
- [ ] Rate limiting
- [ ] Validação mais robusta com Zod ou Yup
- [ ] Upload de imagens dos pets
- [ ] Histórico de adoções
- [ ] Notificações por email
- [ ] Dashboard admin
