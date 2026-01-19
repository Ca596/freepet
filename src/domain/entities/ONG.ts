export class ONG {
  id?: string;
  name: string;
  email: string;
  passwordHash: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  whatsapp: string;
  createdAt: Date;

  constructor(
    name: string,
    email: string,
    passwordHash: string,
    address: string,
    city: string,
    state: string,
    postalCode: string,
    whatsapp: string
  ) {
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.address = address;
    this.city = city;
    this.state = state;
    this.postalCode = postalCode;
    this.whatsapp = whatsapp;
    this.createdAt = new Date();
    this.id = `ong_${Date.now()}_${Math.random()}`;
  }

  isValidWhatsapp(): boolean {
    // Validar formato do WhatsApp (11 dígitos no Brasil)
    const whatsappRegex = /^\d{11}$/;
    return whatsappRegex.test(this.whatsapp.replace(/\D/g, ''));
  }

  isValidPostalCode(): boolean {
    // Validar formato CEP (8 dígitos no Brasil)
    const cepRegex = /^\d{8}$/;
    return cepRegex.test(this.postalCode.replace(/\D/g, ''));
  }
}
