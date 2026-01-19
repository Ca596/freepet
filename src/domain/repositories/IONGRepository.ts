import { ONG } from '../entities/ONG';

export interface IONGRepository {
  create(ong: ONG): Promise<ONG>;
  findById(id: string): Promise<ONG | null>;
  findByEmail(email: string): Promise<ONG | null>;
  findByCity(city: string): Promise<ONG[]>;
  listAll(): Promise<ONG[]>;
  update(id: string, ong: Partial<ONG>): Promise<ONG | null>;
  delete(id: string): Promise<boolean>;
}
