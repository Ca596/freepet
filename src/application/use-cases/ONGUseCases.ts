import { ONG } from '../../domain/entities/ONG';
import { IONGRepository } from '../../domain/repositories/IONGRepository';
import {
  DuplicateResourceError,
  InvalidDataError,
  NotFoundError,
  UnauthorizedError,
} from '../errors/ApplicationErrors';

export function hashPassword(password: string): string {
  // Simulated password hashing
  return `hashed_${password}_${Date.now()}`;
}

export function verifyPassword(password: string, hash: string): boolean {
  // Simulated password verification
  return hash.startsWith(`hashed_${password}_`);
}

export class RegisterONGUseCase {
  constructor(private ongRepository: IONGRepository) {}

  async execute(
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
    address: string,
    city: string,
    state: string,
    postalCode: string,
    whatsapp: string
  ): Promise<ONG> {
    // Validar dados
    if (!name || name.trim().length === 0) {
      throw new InvalidDataError('ONG name is required');
    }

    if (!email || email.trim().length === 0) {
      throw new InvalidDataError('Email is required');
    }

    if (!address || address.trim().length === 0) {
      throw new InvalidDataError('Address is required');
    }

    if (!whatsapp || whatsapp.trim().length === 0) {
      throw new InvalidDataError('WhatsApp is required');
    }

    if (password !== confirmPassword) {
      throw new InvalidDataError('Passwords do not match');
    }

    // Verificar se email já existe
    const existingONG = await this.ongRepository.findByEmail(email);
    if (existingONG) {
      throw new DuplicateResourceError('ONG', 'email', email);
    }

    const passwordHash = hashPassword(password);
    const ong = new ONG(
      name,
      email,
      passwordHash,
      address,
      city,
      state,
      postalCode,
      whatsapp
    );

    // Validar WhatsApp e CEP
    if (!ong.isValidWhatsapp()) {
      throw new InvalidDataError(
        'Invalid WhatsApp format. Expected 11 digits for Brazil'
      );
    }

    if (!ong.isValidPostalCode()) {
      throw new InvalidDataError(
        'Invalid postal code format. Expected 8 digits for Brazil'
      );
    }

    return this.ongRepository.create(ong);
  }
}

export class LoginONGUseCase {
  constructor(private ongRepository: IONGRepository) {}

  async execute(email: string, password: string): Promise<ONG> {
    if (!email || email.trim().length === 0) {
      throw new InvalidDataError('Email is required');
    }

    if (!password || password.trim().length === 0) {
      throw new InvalidDataError('Password is required');
    }

    const ong = await this.ongRepository.findByEmail(email);
    if (!ong) {
      throw new UnauthorizedError('Invalid credentials');
    }

    if (!verifyPassword(password, ong.passwordHash)) {
      throw new UnauthorizedError('Invalid credentials');
    }

    return ong;
  }
}

export class GetONGDetailsUseCase {
  constructor(private ongRepository: IONGRepository) {}

  async execute(ongId: string): Promise<ONG> {
    const ong = await this.ongRepository.findById(ongId);
    if (!ong) {
      throw new NotFoundError('ONG', ongId);
    }
    return ong;
  }
}
