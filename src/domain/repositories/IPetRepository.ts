import { Pet, PetDetails } from '../entities/Pet';

export interface IPetRepository {
  create(pet: Pet): Promise<Pet>;
  findById(id: string): Promise<Pet | null>;
  findByCity(city: string): Promise<Pet[]>;
  findByCityAndFilters(
    city: string,
    filters: PetDetails
  ): Promise<Pet[]>;
  listAll(): Promise<Pet[]>;
  update(id: string, pet: Partial<Pet>): Promise<Pet | null>;
  delete(id: string): Promise<boolean>;
}
