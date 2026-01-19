import { FastifyRequest, FastifyReply } from 'fastify';
import {
  CreatePetUseCase,
  ListPetsUseCase,
  FilterPetsByCityAndDetailsUseCase,
  GetPetDetailsUseCase,
} from '../../../application/use-cases/PetUseCases';
import { ApplicationError } from '../../../application/errors/ApplicationErrors';

export class PetController {
  constructor(
    private createPetUseCase: CreatePetUseCase,
    private listPetsUseCase: ListPetsUseCase,
    private filterPetsUseCase: FilterPetsByCityAndDetailsUseCase,
    private getPetDetailsUseCase: GetPetDetailsUseCase
  ) {}

  async createPet(request: FastifyRequest, reply: FastifyReply) {
    try {
      const {
        name,
        description,
        age,
        size,
        energyLevel,
        independenceLevel,
        environment,
        adoptionRequirements,
        ongId,
        city,
      } = request.body as any;

      const pet = await this.createPetUseCase.execute(
        name,
        description,
        age,
        size,
        energyLevel,
        independenceLevel,
        environment,
        adoptionRequirements,
        ongId,
        city
      );

      return reply.status(201).send(pet);
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }

  async listPets(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { city } = request.query as any;
      const pets = await this.listPetsUseCase.execute(city);
      return reply.send(pets);
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }

  async filterPets(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { city, age, size, energyLevel, independenceLevel, environment } =
        request.query as any;

      const filters = {
        age,
        size,
        energyLevel,
        independenceLevel,
        environment,
      };

      const pets = await this.filterPetsUseCase.execute(city, filters);
      return reply.send(pets);
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }

  async getPetDetails(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as any;
      const pet = await this.getPetDetailsUseCase.execute(id);
      return reply.send(pet);
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }
}
