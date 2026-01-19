import { Pet, PetDetails } from '../../domain/entities/Pet';
import { IPetRepository } from '../../domain/repositories/IPetRepository';
import { IONGRepository } from '../../domain/repositories/IONGRepository';
import { NotFoundError, InvalidDataError } from '../errors/ApplicationErrors';

export class CreatePetUseCase {
  constructor(
    private petRepository: IPetRepository,
    private ongRepository: IONGRepository
  ) {}

  async execute(
    name: string,
    description: string,
    age: string,
    size: 'small' | 'medium' | 'large',
    energyLevel: 'low' | 'medium' | 'high',
    independenceLevel: 'low' | 'medium' | 'high',
    environment: 'small' | 'large',
    adoptionRequirements: string[],
    ongId: string,
    city: string
  ): Promise<Pet> {
    // Validar se ONG existe
    const ong = await this.ongRepository.findById(ongId);
    if (!ong) {
      throw new NotFoundError('ONG', ongId);
    }

    // Validar dados
    if (!name || name.trim().length === 0) {
      throw new InvalidDataError('Pet name is required');
    }

    if (!city || city.trim().length === 0) {
      throw new InvalidDataError('City is required');
    }

    const pet = new Pet(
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

    return this.petRepository.create(pet);
  }
}

export class ListPetsUseCase {
  constructor(private petRepository: IPetRepository) {}

  async execute(city: string): Promise<Pet[]> {
    if (!city || city.trim().length === 0) {
      throw new InvalidDataError('City is required to list pets');
    }

    return this.petRepository.findByCity(city);
  }
}

export class FilterPetsByCityAndDetailsUseCase {
  constructor(private petRepository: IPetRepository) {}

  async execute(city: string, filters: PetDetails): Promise<Pet[]> {
    if (!city || city.trim().length === 0) {
      throw new InvalidDataError('City is required');
    }

    return this.petRepository.findByCityAndFilters(city, filters);
  }
}

export class GetPetDetailsUseCase {
  constructor(private petRepository: IPetRepository) {}

  async execute(petId: string): Promise<Pet> {
    const pet = await this.petRepository.findById(petId);
    if (!pet) {
      throw new NotFoundError('Pet', petId);
    }
    return pet;
  }
}
