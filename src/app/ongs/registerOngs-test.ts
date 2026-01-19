import { registerOng } from "./registerOng";
import { describe, expect, test } from '@jest/globals';

// Teste para a função registerOng
describe("registerOng", () => {
  
  // Teste de caso de sucesso
  test("deve registrar uma ONG com dados válidos", () => {
    const result = registerOng(
      "ONG Solidariedade",
      "contact@ongsolidariedade.com",
      "senha123",
      "senha123",
      "Rua das Flores, 123",
      11987654321,
      "01310100"
    );

    expect(result).toBeDefined();
    expect(result.name).toBe("ONG Solidariedade");
    expect(result.email).toBe("contact@ongsolidariedade.com");
    expect(result.address).toBe("Rua das Flores, 123");
    expect(result.whatsapp).toBe(11987654321);
    expect(result.cep).toBe("01310100");
    expect(result.id).toBeDefined();
    expect(result.passwordHash).toBeDefined();
  });

  // Teste de validação de ID
  test("deve gerar um ID único para cada ONG", () => {
    const result1 = registerOng(
      "ONG 1",
      "ong1@email.com",
      "senha123",
      "senha123",
      "Endereço 1",
      11999999999,
      "01310100"
    );

    const result2 = registerOng(
      "ONG 2",
      "ong2@email.com",
      "senha456",
      "senha456",
      "Endereço 2",
      11888888888,
      "02310100"
    );

    expect(result1.id).not.toBe(result2.id);
  });

  // Teste de hash de senha
  test("deve fazer hash da senha corretamente", () => {
    const password = "minhaSenha123";
    const result = registerOng(
      "ONG Teste",
      "teste@email.com",
      password,
      password,
      "Endereço Teste",
      11912345678,
      "01310100"
    );

    // A senha não deve ser armazenada em texto plano
    expect(result.passwordHash).not.toBe(password);
    expect(result.passwordHash).toBeDefined();
  });

  // Teste com dados especiais
  test("deve registrar ONG com nomes contendo caracteres especiais", () => {
    const result = registerOng(
      "ONG de Ação & Responsabilidade Social",
      "acaosocial@ong.com.br",
      "senha@123",
      "senha@123",
      "Avenida Paulista, Nº 1000 - Apto. 2001",
      11987654321,
      "01310100"
    );

    expect(result.name).toBe("ONG de Ação & Responsabilidade Social");
    expect(result.address).toBe("Avenida Paulista, Nº 1000 - Apto. 2001");
  });

  // Teste com múltiplos registros
  test("deve permitir registrar múltiplas ONGs sequencialmente", () => {
    const ongs = [];
    
    for (let i = 1; i <= 3; i++) {
      const ong = registerOng(
        `ONG ${i}`,
        `ong${i}@email.com`,
        `senha${i}`,
        `senha${i}`,
        `Endereço ${i}`,
        11900000000 + i,
        `0131010${i}`
      );
      ongs.push(ong);
    }

    expect(ongs).toHaveLength(3);
    expect(ongs[0].name).toBe("ONG 1");
    expect(ongs[1].name).toBe("ONG 2");
    expect(ongs[2].name).toBe("ONG 3");
  });

  // Teste de retorno de objeto completo
  test("deve retornar um objeto com todas as propriedades esperadas", () => {
    const result = registerOng(
      "ONG Completa",
      "completa@ong.com",
      "senha123",
      "senha123",
      "Rua Principal, 456",
      21987654321,
      "20000000"
    );

    const expectedKeys = ["id", "name", "email", "passwordHash", "address", "whatsapp", "cep"];
    const resultKeys = Object.keys(result);

    expectedKeys.forEach(key => {
      expect(resultKeys).toContain(key);
    });
  });
});
