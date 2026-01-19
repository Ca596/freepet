import { ONG } from '../../domain/entities/ONG';
import { IONGRepository } from '../../domain/repositories/IONGRepository';

export class InMemoryONGRepository implements IONGRepository {
  private ongs: Map<string, ONG> = new Map();

  async create(ong: ONG): Promise<ONG> {
    if (!ong.id) {
      ong.id = `ong_${Date.now()}_${Math.random()}`;
    }
    this.ongs.set(ong.id, ong);
    return ong;
  }

  async findById(id: string): Promise<ONG | null> {
    return this.ongs.get(id) || null;
  }

  async findByEmail(email: string): Promise<ONG | null> {
    const ongs = Array.from(this.ongs.values());
    return (
      ongs.find((ong) => ong.email.toLowerCase() === email.toLowerCase()) ||
      null
    );
  }

  async findByCity(city: string): Promise<ONG[]> {
    return Array.from(this.ongs.values()).filter(
      (ong) => ong.city.toLowerCase() === city.toLowerCase()
    );
  }

  async listAll(): Promise<ONG[]> {
    return Array.from(this.ongs.values());
  }

  async update(id: string, ongData: Partial<ONG>): Promise<ONG | null> {
    const ong = this.ongs.get(id);
    if (!ong) {
      return null;
    }

    const updatedOng = new ONG(
      ongData.name ?? ong.name,
      ongData.email ?? ong.email,
      ongData.passwordHash ?? ong.passwordHash,
      ongData.address ?? ong.address,
      ongData.city ?? ong.city,
      ongData.state ?? ong.state,
      ongData.postalCode ?? ong.postalCode,
      ongData.whatsapp ?? ong.whatsapp
    );
    updatedOng.id = id;
    updatedOng.createdAt = ong.createdAt;
    
    this.ongs.set(id, updatedOng);
    return updatedOng;
  }

  async delete(id: string): Promise<boolean> {
    return this.ongs.delete(id);
  }
}
