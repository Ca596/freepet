export interface PetDetails {
  age?: string;
  size?: 'small' | 'medium' | 'large';
  energyLevel?: 'low' | 'medium' | 'high';
  independenceLevel?: 'low' | 'medium' | 'high';
  environment?: 'small' | 'large';
}

export class Pet {
  id?: string;
  name: string;
  description: string;
  age: string;
  size: 'small' | 'medium' | 'large';
  energyLevel: 'low' | 'medium' | 'high';
  independenceLevel: 'low' | 'medium' | 'high';
  environment: 'small' | 'large';
  adoptionRequirements: string[];
  ongId: string;
  city: string;
  createdAt: Date;

  constructor(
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
  ) {
    this.name = name;
    this.description = description;
    this.age = age;
    this.size = size;
    this.energyLevel = energyLevel;
    this.independenceLevel = independenceLevel;
    this.environment = environment;
    this.adoptionRequirements = adoptionRequirements;
    this.ongId = ongId;
    this.city = city;
    this.createdAt = new Date();
    this.id = `pet_${Date.now()}_${Math.random()}`;
  }
}
