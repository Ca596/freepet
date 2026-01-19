export function CreatePet(name: string, age: number, sobre: string, nivelEnergia: string, tipo: string, porte: string, requisitos: string) { {
    // Simulate pet creation logic
    console.log(`Creating Pet: ${name}, Type: ${tipo}`);    
    return {
        name,
        age,
        sobre,
        nivelEnergia,
        tipo,
        porte,
        requisitos
    };
}