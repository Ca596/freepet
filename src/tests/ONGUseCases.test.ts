import { describe, it, expect, beforeEach } from '@jest/globals';
import {
  RegisterONGUseCase,
  LoginONGUseCase,
  GetONGDetailsUseCase,
  hashPassword,
  verifyPassword,
} from '../application/use-cases/ONGUseCases';
import { InMemoryONGRepository } from '../infra/repositories/InMemoryONGRepository';
import {
  InvalidDataError,
  NotFoundError,
  DuplicateResourceError,
  UnauthorizedError,
} from '../application/errors/ApplicationErrors';

describe('ONG Use Cases', () => {
  let ongRepository: InMemoryONGRepository;
  let registerONGUseCase: RegisterONGUseCase;
  let loginONGUseCase: LoginONGUseCase;
  let getONGDetailsUseCase: GetONGDetailsUseCase;

  beforeEach(() => {
    ongRepository = new InMemoryONGRepository();
    registerONGUseCase = new RegisterONGUseCase(ongRepository);
    loginONGUseCase = new LoginONGUseCase(ongRepository);
    getONGDetailsUseCase = new GetONGDetailsUseCase(ongRepository);
  });

  describe('RegisterONGUseCase', () => {
    it('should register a new ONG successfully', async () => {
      const ong = await registerONGUseCase.execute(
        'Test ONG',
        'test@ong.com',
        'password123',
        'password123',
        'Rua Principal, 123',
        'São Paulo',
        'SP',
        '01310100',
        '11987654321'
      );

      expect(ong).toBeDefined();
      expect(ong.name).toBe('Test ONG');
      expect(ong.email).toBe('test@ong.com');
      expect(ong.address).toBe('Rua Principal, 123');
      expect(ong.city).toBe('São Paulo');
      expect(ong.whatsapp).toBe('11987654321');
      expect(ong.id).toBeDefined();
      expect(ong.passwordHash).not.toBe('password123');
    });

    it('should throw error if name is empty', async () => {
      await expect(
        registerONGUseCase.execute(
          '',
          'test@ong.com',
          'password123',
          'password123',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '01310100',
          '11987654321'
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if email is empty', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          '',
          'password123',
          'password123',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '01310100',
          '11987654321'
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if address is empty', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          'test@ong.com',
          'password123',
          'password123',
          '',
          'São Paulo',
          'SP',
          '01310100',
          '11987654321'
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if whatsapp is empty', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          'test@ong.com',
          'password123',
          'password123',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '01310100',
          ''
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if passwords do not match', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          'test@ong.com',
          'password123',
          'password456',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '01310100',
          '11987654321'
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if email already exists', async () => {
      await registerONGUseCase.execute(
        'Test ONG',
        'test@ong.com',
        'password123',
        'password123',
        'Rua Principal, 123',
        'São Paulo',
        'SP',
        '01310100',
        '11987654321'
      );

      await expect(
        registerONGUseCase.execute(
          'Another ONG',
          'test@ong.com',
          'password456',
          'password456',
          'Outro Endereço, 456',
          'Rio de Janeiro',
          'RJ',
          '20000000',
          '21987654321'
        )
      ).rejects.toThrow(DuplicateResourceError);
    });

    it('should throw error if whatsapp format is invalid', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          'test@ong.com',
          'password123',
          'password123',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '01310100',
          '123' // Invalid format
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if postal code format is invalid', async () => {
      await expect(
        registerONGUseCase.execute(
          'Test ONG',
          'test@ong.com',
          'password123',
          'password123',
          'Rua Principal, 123',
          'São Paulo',
          'SP',
          '123', // Invalid format
          '11987654321'
        )
      ).rejects.toThrow(InvalidDataError);
    });
  });

  describe('LoginONGUseCase', () => {
    beforeEach(async () => {
      await registerONGUseCase.execute(
        'Test ONG',
        'test@ong.com',
        'password123',
        'password123',
        'Rua Principal, 123',
        'São Paulo',
        'SP',
        '01310100',
        '11987654321'
      );
    });

    it('should login ONG successfully', async () => {
      const ong = await loginONGUseCase.execute('test@ong.com', 'password123');

      expect(ong).toBeDefined();
      expect(ong.email).toBe('test@ong.com');
      expect(ong.name).toBe('Test ONG');
    });

    it('should throw error if email is empty', async () => {
      await expect(loginONGUseCase.execute('', 'password123')).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if password is empty', async () => {
      await expect(loginONGUseCase.execute('test@ong.com', '')).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if email does not exist', async () => {
      await expect(
        loginONGUseCase.execute('nonexistent@ong.com', 'password123')
      ).rejects.toThrow(UnauthorizedError);
    });

    it('should throw error if password is incorrect', async () => {
      await expect(
        loginONGUseCase.execute('test@ong.com', 'wrongpassword')
      ).rejects.toThrow(UnauthorizedError);
    });
  });

  describe('GetONGDetailsUseCase', () => {
    it('should return ONG details by ID', async () => {
      const registeredOng = await registerONGUseCase.execute(
        'Test ONG',
        'test@ong.com',
        'password123',
        'password123',
        'Rua Principal, 123',
        'São Paulo',
        'SP',
        '01310100',
        '11987654321'
      );

      const ong = await getONGDetailsUseCase.execute(registeredOng.id!);

      expect(ong).toBeDefined();
      expect(ong.id).toBe(registeredOng.id);
      expect(ong.name).toBe('Test ONG');
    });

    it('should throw error if ONG does not exist', async () => {
      await expect(getONGDetailsUseCase.execute('nonexistent_id')).rejects.toThrow(NotFoundError);
    });
  });

  describe('Password utilities', () => {
    it('should hash password correctly', () => {
      const password = 'mypassword123';
      const hash = hashPassword(password);

      expect(hash).not.toBe(password);
      expect(hash).toContain('hashed_');
    });

    it('should verify correct password', () => {
      const password = 'mypassword123';
      const hash = hashPassword(password);

      expect(verifyPassword(password, hash)).toBe(true);
    });

    it('should not verify incorrect password', () => {
      const password = 'mypassword123';
      const hash = hashPassword(password);

      expect(verifyPassword('wrongpassword', hash)).toBe(false);
    });
  });
});
