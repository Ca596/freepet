import { describe, it, expect, beforeEach } from '@jest/globals';
import { CreatePetUseCase, ListPetsUseCase, FilterPetsByCityAndDetailsUseCase, GetPetDetailsUseCase } from '../application/use-cases/PetUseCases';
import { InMemoryPetRepository } from '../infra/repositories/InMemoryPetRepository';
import { InMemoryONGRepository } from '../infra/repositories/InMemoryONGRepository';
import { ONG } from '../domain/entities/ONG';
import { InvalidDataError, NotFoundError } from '../application/errors/ApplicationErrors';

describe('Pet Use Cases', () => {
  let petRepository: InMemoryPetRepository;
  let ongRepository: InMemoryONGRepository;
  let createPetUseCase: CreatePetUseCase;
  let listPetsUseCase: ListPetsUseCase;
  let filterPetsUseCase: FilterPetsByCityAndDetailsUseCase;
  let getPetDetailsUseCase: GetPetDetailsUseCase;
  let ong: ONG;

  beforeEach(async () => {
    petRepository = new InMemoryPetRepository();
    ongRepository = new InMemoryONGRepository();
    createPetUseCase = new CreatePetUseCase(petRepository, ongRepository);
    listPetsUseCase = new ListPetsUseCase(petRepository);
    filterPetsUseCase = new FilterPetsByCityAndDetailsUseCase(petRepository);
    getPetDetailsUseCase = new GetPetDetailsUseCase(petRepository);

    ong = new ONG(
      'Test ONG',
      'test@ong.com',
      'hashedpassword',
      'Rua Principal, 123',
      'São Paulo',
      'SP',
      '01310100',
      '11987654321'
    );
    await ongRepository.create(ong);
  });

  describe('CreatePetUseCase', () => {
    it('should create a new pet successfully', async () => {
      const pet = await createPetUseCase.execute(
        'Fluffy',
        'A cute dog',
        '2 years',
        'medium',
        'high',
        'medium',
        'large',
        ['Patience', 'Yard space'],
        ong.id!,
        'São Paulo'
      );

      expect(pet).toBeDefined();
      expect(pet.name).toBe('Fluffy');
      expect(pet.ongId).toBe(ong.id);
      expect(pet.city).toBe('São Paulo');
      expect(pet.id).toBeDefined();
    });

    it('should throw error if ONG does not exist', async () => {
      await expect(
        createPetUseCase.execute(
          'Fluffy',
          'A cute dog',
          '2 years',
          'medium',
          'high',
          'medium',
          'large',
          [],
          'nonexistent_ong_id',
          'São Paulo'
        )
      ).rejects.toThrow(NotFoundError);
    });

    it('should throw error if pet name is empty', async () => {
      await expect(
        createPetUseCase.execute(
          '',
          'A cute dog',
          '2 years',
          'medium',
          'high',
          'medium',
          'large',
          [],
          ong.id!,
          'São Paulo'
        )
      ).rejects.toThrow(InvalidDataError);
    });

    it('should throw error if city is empty', async () => {
      await expect(
        createPetUseCase.execute(
          'Fluffy',
          'A cute dog',
          '2 years',
          'medium',
          'high',
          'medium',
          'large',
          [],
          ong.id!,
          ''
        )
      ).rejects.toThrow(InvalidDataError);
    });
  });

  describe('ListPetsUseCase', () => {
    it('should list all pets in a city', async () => {
      await createPetUseCase.execute(
        'Fluffy',
        'A cute dog',
        '2 years',
        'medium',
        'high',
        'medium',
        'large',
        [],
        ong.id!,
        'São Paulo'
      );

      await createPetUseCase.execute(
        'Whiskers',
        'A cute cat',
        '1 year',
        'small',
        'medium',
        'high',
        'small',
        [],
        ong.id!,
        'São Paulo'
      );

      const pets = await listPetsUseCase.execute('São Paulo');

      expect(pets).toHaveLength(2);
      expect(pets[0].city).toBe('São Paulo');
      expect(pets[1].city).toBe('São Paulo');
    });

    it('should return empty array for city with no pets', async () => {
      const pets = await listPetsUseCase.execute('Rio de Janeiro');
      expect(pets).toHaveLength(0);
    });

    it('should throw error if city is empty', async () => {
      await expect(listPetsUseCase.execute('')).rejects.toThrow(InvalidDataError);
    });

    it('should be case insensitive when searching by city', async () => {
      await createPetUseCase.execute(
        'Fluffy',
        'A cute dog',
        '2 years',
        'medium',
        'high',
        'medium',
        'large',
        [],
        ong.id!,
        'São Paulo'
      );

      const pets = await listPetsUseCase.execute('são paulo');
      expect(pets).toHaveLength(1);
    });
  });

  describe('FilterPetsByCityAndDetailsUseCase', () => {
    beforeEach(async () => {
      await createPetUseCase.execute(
        'Fluffy',
        'A big dog',
        '3 years',
        'large',
        'high',
        'medium',
        'large',
        [],
        ong.id!,
        'São Paulo'
      );

      await createPetUseCase.execute(
        'Whiskers',
        'A small cat',
        '1 year',
        'small',
        'low',
        'high',
        'small',
        [],
        ong.id!,
        'São Paulo'
      );

      await createPetUseCase.execute(
        'Max',
        'A medium dog',
        '2 years',
        'medium',
        'medium',
        'medium',
        'large',
        [],
        ong.id!,
        'São Paulo'
      );
    });

    it('should filter pets by size', async () => {
      const pets = await filterPetsUseCase.execute('São Paulo', { size: 'small' });
      expect(pets).toHaveLength(1);
      expect(pets[0].name).toBe('Whiskers');
    });

    it('should filter pets by energy level', async () => {
      const pets = await filterPetsUseCase.execute('São Paulo', { energyLevel: 'high' });
      expect(pets).toHaveLength(1);
      expect(pets[0].name).toBe('Fluffy');
    });

    it('should filter pets by multiple criteria', async () => {
      const pets = await filterPetsUseCase.execute('São Paulo', {
        size: 'medium',
        energyLevel: 'medium',
      });
      expect(pets).toHaveLength(1);
      expect(pets[0].name).toBe('Max');
    });

    it('should return empty array if no pets match filters', async () => {
      const pets = await filterPetsUseCase.execute('São Paulo', {
        size: 'large',
        energyLevel: 'low',
      });
      expect(pets).toHaveLength(0);
    });

    it('should throw error if city is empty', async () => {
      await expect(
        filterPetsUseCase.execute('', { size: 'small' })
      ).rejects.toThrow(InvalidDataError);
    });
  });

  describe('GetPetDetailsUseCase', () => {
    it('should return pet details by ID', async () => {
      const createdPet = await createPetUseCase.execute(
        'Fluffy',
        'A cute dog',
        '2 years',
        'medium',
        'high',
        'medium',
        'large',
        [],
        ong.id!,
        'São Paulo'
      );

      const pet = await getPetDetailsUseCase.execute(createdPet.id!);

      expect(pet).toBeDefined();
      expect(pet.id).toBe(createdPet.id);
      expect(pet.name).toBe('Fluffy');
    });

    it('should throw error if pet does not exist', async () => {
      await expect(getPetDetailsUseCase.execute('nonexistent_id')).rejects.toThrow(NotFoundError);
    });
  });
});
