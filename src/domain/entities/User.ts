export class User {
  id?: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;

  constructor(name: string, email: string, passwordHash: string) {
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = new Date();
    this.id = `user_${Date.now()}_${Math.random()}`;
  }

  isValidEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }
}
