/**
 * Exemplos de uso da FindAFriend API
 * 
 * Para testar estes exemplos, você pode usar:
 * - curl
 * - Postman
 * - Thunder Client
 * - REST Client (VS Code extension)
 */

// ============================================
// 1. REGISTRAR UMA NOVA ONG
// ============================================

/*
POST http://localhost:3000/orgs
Content-Type: application/json

{
  "name": "Proteção Animal São Paulo",
  "email": "contato@protecao-sp.com",
  "password": "senha_segura_123",
  "confirmPassword": "senha_segura_123",
  "address": "Rua das Flores, 456",
  "city": "São Paulo",
  "state": "SP",
  "postalCode": "01310100",
  "whatsapp": "11987654321"
}

Response (201 Created):
{
  "id": "ong_xxx_xxx",
  "name": "Proteção Animal São Paulo",
  "email": "contato@protecao-sp.com",
  "address": "Rua das Flores, 456",
  "city": "São Paulo",
  "state": "SP",
  "postalCode": "01310100",
  "whatsapp": "11987654321"
}
*/

// ============================================
// 2. LOGIN DA ONG
// ============================================

/*
POST http://localhost:3000/orgs/login
Content-Type: application/json

{
  "email": "contato@protecao-sp.com",
  "password": "senha_segura_123"
}

Response (200 OK):
{
  "id": "ong_xxx_xxx",
  "name": "Proteção Animal São Paulo",
  "email": "contato@protecao-sp.com",
  "address": "Rua das Flores, 456",
  "city": "São Paulo",
  "state": "SP",
  "postalCode": "01310100",
  "whatsapp": "11987654321"
}
*/

// ============================================
// 3. OBTER DETALHES DA ONG
// ============================================

/*
GET http://localhost:3000/orgs/ong_xxx_xxx

Response (200 OK):
{
  "id": "ong_xxx_xxx",
  "name": "Proteção Animal São Paulo",
  "email": "contato@protecao-sp.com",
  "address": "Rua das Flores, 456",
  "city": "São Paulo",
  "state": "SP",
  "postalCode": "01310100",
  "whatsapp": "11987654321"
}
*/

// ============================================
// 4. CRIAR UM PET (REGISTRAR PARA ADOÇÃO)
// ============================================

/*
POST http://localhost:3000/pets
Content-Type: application/json

{
  "name": "Rex",
  "description": "Cachorro muito amigável e brincalhão, adora fazer amigos",
  "age": "3 years",
  "size": "large",
  "energyLevel": "high",
  "independenceLevel": "medium",
  "environment": "large",
  "adoptionRequirements": [
    "Pátio amplo",
    "Paciência e dedicação",
    "Tempo disponível para brincadeiras"
  ],
  "ongId": "ong_xxx_xxx",
  "city": "São Paulo"
}

Response (201 Created):
{
  "id": "pet_xxx_xxx",
  "name": "Rex",
  "description": "Cachorro muito amigável e brincalhão, adora fazer amigos",
  "age": "3 years",
  "size": "large",
  "energyLevel": "high",
  "independenceLevel": "medium",
  "environment": "large",
  "adoptionRequirements": [...],
  "ongId": "ong_xxx_xxx",
  "city": "São Paulo",
  "createdAt": "2026-01-15T10:30:00.000Z"
}
*/

// ============================================
// 5. LISTAR TODOS OS PETS DE UMA CIDADE
// ============================================

/*
GET http://localhost:3000/pets?city=São Paulo

Response (200 OK):
[
  {
    "id": "pet_xxx_xxx",
    "name": "Rex",
    "description": "Cachorro muito amigável...",
    "size": "large",
    "city": "São Paulo",
    ...
  },
  {
    "id": "pet_yyy_yyy",
    "name": "Mimi",
    "description": "Gata tranquila e carinhosa...",
    "size": "small",
    "city": "São Paulo",
    ...
  }
]
*/

// ============================================
// 6. FILTRAR PETS POR CARACTERÍSTICAS
// ============================================

/*
GET http://localhost:3000/pets/search?city=São Paulo&size=small&energyLevel=low

Query parameters (opcionais):
- city (obrigatório): Nome da cidade
- age: Idade do pet
- size: Tamanho (small, medium, large)
- energyLevel: Nível de energia (low, medium, high)
- independenceLevel: Nível de independência (low, medium, high)
- environment: Ambiente necessário (small, large)

Response (200 OK):
[
  {
    "id": "pet_yyy_yyy",
    "name": "Mimi",
    "description": "Gata tranquila e carinhosa...",
    "size": "small",
    "energyLevel": "low",
    "city": "São Paulo",
    ...
  }
]
*/

// ============================================
// 7. OBTER DETALHES DE UM PET
// ============================================

/*
GET http://localhost:3000/pets/pet_xxx_xxx

Response (200 OK):
{
  "id": "pet_xxx_xxx",
  "name": "Rex",
  "description": "Cachorro muito amigável e brincalhão, adora fazer amigos",
  "age": "3 years",
  "size": "large",
  "energyLevel": "high",
  "independenceLevel": "medium",
  "environment": "large",
  "adoptionRequirements": [
    "Pátio amplo",
    "Paciência e dedicação",
    "Tempo disponível para brincadeiras"
  ],
  "ongId": "ong_xxx_xxx",
  "city": "São Paulo",
  "createdAt": "2026-01-15T10:30:00.000Z"
}
*/

// ============================================
// EXEMPLOS COMPLETOS COM CURL
// ============================================

/*
# 1. Registrar ONG
curl -X POST http://localhost:3000/orgs \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Proteção Animal São Paulo",
    "email": "contato@protecao-sp.com",
    "password": "senha_segura_123",
    "confirmPassword": "senha_segura_123",
    "address": "Rua das Flores, 456",
    "city": "São Paulo",
    "state": "SP",
    "postalCode": "01310100",
    "whatsapp": "11987654321"
  }'

# 2. Login
curl -X POST http://localhost:3000/orgs/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "contato@protecao-sp.com",
    "password": "senha_segura_123"
  }'

# 3. Criar Pet
curl -X POST http://localhost:3000/pets \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rex",
    "description": "Cachorro amigável",
    "age": "3 years",
    "size": "large",
    "energyLevel": "high",
    "independenceLevel": "medium",
    "environment": "large",
    "adoptionRequirements": ["Pátio amplo"],
    "ongId": "ong_id_aqui",
    "city": "São Paulo"
  }'

# 4. Listar Pets
curl http://localhost:3000/pets?city=São Paulo

# 5. Filtrar Pets
curl 'http://localhost:3000/pets/search?city=São Paulo&size=small&energyLevel=low'

# 6. Obter Detalhes do Pet
curl http://localhost:3000/pets/pet_id_aqui

# 7. Obter Detalhes da ONG
curl http://localhost:3000/orgs/ong_id_aqui
*/

// ============================================
// FLUXO DE ADOÇÃO COMUM
// ============================================

/*
1. ONG se registra na plataforma:
   POST /orgs (com dados completos)

2. ONG faz login:
   POST /orgs/login

3. ONG registra pets para adoção:
   POST /pets (com informações completas)

4. Usuário busca pets disponíveis:
   GET /pets?city=São Paulo

5. Usuário filtra por características:
   GET /pets/search?city=São Paulo&size=small&energyLevel=low

6. Usuário visualiza detalhes do pet:
   GET /pets/pet_id

7. Usuário entra em contato com ONG via WhatsApp:
   Número fornecido no endpoint GET /orgs/:id
   WhatsApp: 11987654321
*/

// ============================================
// VALIDAÇÕES E TRATAMENTO DE ERROS
// ============================================

/*
Erro 400 - Dados Inválidos:
{
  "error": "City is required to list pets"
}

Erro 404 - Recurso não encontrado:
{
  "error": "ONG with identifier ong_id not found"
}

Erro 409 - Recurso duplicado:
{
  "error": "ONG with email test@ong.com already exists"
}

Erro 401 - Não autorizado:
{
  "error": "Invalid credentials"
}
*/
