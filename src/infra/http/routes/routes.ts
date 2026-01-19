import { FastifyInstance } from 'fastify';
import { PetController } from '../controllers/PetController';
import { ONGController } from '../controllers/ONGController';
import {
  CreatePetUseCase,
  ListPetsUseCase,
  FilterPetsByCityAndDetailsUseCase,
  GetPetDetailsUseCase,
} from '../../../application/use-cases/PetUseCases';
import {
  RegisterONGUseCase,
  LoginONGUseCase,
  GetONGDetailsUseCase,
} from '../../../application/use-cases/ONGUseCases';
import { InMemoryPetRepository } from '../../repositories/InMemoryPetRepository';
import { InMemoryONGRepository } from '../../repositories/InMemoryONGRepository';

// Initialize repositories
const petRepository = new InMemoryPetRepository();
const ongRepository = new InMemoryONGRepository();

// Initialize use cases
const createPetUseCase = new CreatePetUseCase(petRepository, ongRepository);
const listPetsUseCase = new ListPetsUseCase(petRepository);
const filterPetsUseCase = new FilterPetsByCityAndDetailsUseCase(petRepository);
const getPetDetailsUseCase = new GetPetDetailsUseCase(petRepository);

const registerONGUseCase = new RegisterONGUseCase(ongRepository);
const loginONGUseCase = new LoginONGUseCase(ongRepository);
const getONGDetailsUseCase = new GetONGDetailsUseCase(ongRepository);

// Initialize controllers
const petController = new PetController(
  createPetUseCase,
  listPetsUseCase,
  filterPetsUseCase,
  getPetDetailsUseCase
);

const ongController = new ONGController(
  registerONGUseCase,
  loginONGUseCase,
  getONGDetailsUseCase
);

export async function setupRoutes(app: FastifyInstance) {
  // Pet Routes
  app.post('/pets', async (request, reply) => petController.createPet(request, reply));
  app.get('/pets', async (request, reply) => petController.listPets(request, reply));
  app.get('/pets/search', async (request, reply) => petController.filterPets(request, reply));
  app.get('/pets/:id', async (request, reply) => petController.getPetDetails(request, reply));

  // ONG Routes
  app.post('/orgs', async (request, reply) => ongController.register(request, reply));
  app.post('/orgs/login', async (request, reply) => ongController.login(request, reply));
  app.get('/orgs/:id', async (request, reply) => ongController.getDetails(request, reply));
}
