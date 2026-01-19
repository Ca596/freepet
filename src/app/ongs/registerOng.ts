

function hashPassword(password: string): string {
    // Simple hash implementation (consider using a proper library like bcrypt in production)
    return Buffer.from(password).toString('base64');
}

export function registerOng(name: string, email: string, password: string,confirmPassword: string, address: string
     ,whatsapp: number, cep: string) {
    // Simulate ONG registration logic
    console.log(`Registering ONG: ${name}, Email: ${email}`);
    // Here you would typically add code to save the ONG details to a database
    return {
        id: Math.floor(Math.random() * 10000),
        name,
        email,
        passwordHash: hashPassword(password),
        confirmPassword,
        address,
        whatsapp,
        cep
    };
}