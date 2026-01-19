import { fastify } from 'fastify'
import { setupRoutes } from './infra/http/routes/routes.js'

const app = fastify()

// Setup all routes
setupRoutes(app)

// Health check
app.get('/health', async (req, reply) => {
  return { status: 'ok', message: 'FindAFriend API is running' }
})

app.listen({ port: 3000 }).then(() => {
  console.log('Server is running on http://localhost:3000')
  console.log('API Documentation:')
  console.log('- POST /orgs - Register a new ONG')
  console.log('- POST /orgs/login - Login as ONG')
  console.log('- GET /orgs/:id - Get ONG details')
  console.log('- POST /pets - Create a new pet')
  console.log('- GET /pets?city=<city> - List pets in a city')
  console.log('- GET /pets/search?city=<city>&size=<size>&energy=<energy> - Filter pets')
  console.log('- GET /pets/:id - Get pet details')
}).catch((err) => {
  console.error('Error starting server:', err)
})