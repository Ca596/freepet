import { Pet, PetDetails } from '../../domain/entities/Pet';
import { IPetRepository } from '../../domain/repositories/IPetRepository';

export class InMemoryPetRepository implements IPetRepository {
  private pets: Map<string, Pet> = new Map();

  async create(pet: Pet): Promise<Pet> {
    if (!pet.id) {
      pet.id = `pet_${Date.now()}_${Math.random()}`;
    }
    this.pets.set(pet.id, pet);
    return pet;
  }

  async findById(id: string): Promise<Pet | null> {
    return this.pets.get(id) || null;
  }

  async findByCity(city: string): Promise<Pet[]> {
    return Array.from(this.pets.values()).filter(
      (pet) => pet.city.toLowerCase() === city.toLowerCase()
    );
  }

  async findByCityAndFilters(
    city: string,
    filters: PetDetails
  ): Promise<Pet[]> {
    let results = await this.findByCity(city);

    if (filters.age) {
      results = results.filter((pet) => pet.age === filters.age);
    }

    if (filters.size) {
      results = results.filter((pet) => pet.size === filters.size);
    }

    if (filters.energyLevel) {
      results = results.filter((pet) => pet.energyLevel === filters.energyLevel);
    }

    if (filters.independenceLevel) {
      results = results.filter(
        (pet) => pet.independenceLevel === filters.independenceLevel
      );
    }

    if (filters.environment) {
      results = results.filter((pet) => pet.environment === filters.environment);
    }

    return results;
  }

  async listAll(): Promise<Pet[]> {
    return Array.from(this.pets.values());
  }

  async update(id: string, petData: Partial<Pet>): Promise<Pet | null> {
    const pet = this.pets.get(id);
    if (!pet) {
      return null;
    }

    const updatedPet = { ...pet, ...petData };
    this.pets.set(id, updatedPet);
    return updatedPet;
  }

  async delete(id: string): Promise<boolean> {
    return this.pets.delete(id);
  }
}
