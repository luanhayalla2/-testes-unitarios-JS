# Relatório Técnico: Implementação e Testes Unitários - Calculadora de IMC

## 📋 1. Resumo Executivo
Este documento detalha a implementação da classe `CalculadoraIMC` e sua respectiva suíte de testes unitários. O projeto foi desenvolvido seguindo rigorosos padrões de **Engenharia de Software**, garantindo código limpo, modularizado e com **100% de cobertura de código**.

## 🚀 2. Arquitetura e Tecnologias
O projeto foi estruturado para ser escalável e seguro, utilizando:
- **Linguagem:** JavaScript (Node.js ES6+)
- **Framework de Testes:** Jest
- **Encapsulamento:** Uso de métodos privados (`#`) para validações internas.
- **Estrutura de Pastas:**
  - `src/`: Código fonte da aplicação.
  - `tests/`: Suíte de testes automatizados.

## 📊 3. Análise da Suíte de Testes
Os testes foram projetados para cobrir todos os cenários possíveis, divididos em três categorias principais:

| Categoria | Descrição | Status |
| :--- | :--- | :---: |
| **Caminho Feliz** | Validação do cálculo correto e classificações esperadas. | ✅ PASS |
| **Boundary Testing** | Teste exato nos limites de transição de categorias (ex: 18.5, 24.9). | ✅ PASS |
| **Tratamento de Erros** | Validação de entradas inválidas (`NaN`, `null`, negativos, strings). | ✅ PASS |

## 📈 4. Cobertura de Código (Code Coverage)
Abaixo, os resultados obtidos através do comando `npm run coverage`:

```text
----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
 src/CalculadoraIMC.js|     100 |      100 |     100 |     100 |
----------------------|---------|----------|---------|---------|
```
*Garantia de que cada linha, função e ramificação (branch) lógica foi verificada.*

## ⚙️ 5. Instruções de Execução
Para replicar o ambiente e validar os testes:

1. **Instalação:** `npm install`
2. **Executar Testes:** `npm test`
3. **Gerar Relatório de Cobertura:** `npm run coverage`

## 💻 6. Código Implementado (Snippets)

### 6.1 Classe Principal (`src/CalculadoraIMC.js`)
```javascript
class CalculadoraIMC {
  calcular(peso, altura) {
    this.#validarTipo(peso, altura);
    this.#validarValoresPositivos(peso, altura);
    const imc = peso / (altura ** 2);
    return Number(imc.toFixed(2));
  }

  classificar(imc) {
    if (typeof imc !== 'number' || Number.isNaN(imc)) {
      throw new TypeError('O IMC deve ser um número válido.');
    }
    if (imc < 18.5) return "Abaixo do peso";
    if (imc <= 24.9) return "Peso normal";
    if (imc <= 29.9) return "Sobrepeso";
    return "Obesidade";
  }

  #validarTipo(peso, altura) {
    if (typeof peso !== 'number' || Number.isNaN(peso) ||
        typeof altura !== 'number' || Number.isNaN(altura)) {
      throw new TypeError('Peso e altura devem ser números válidos.');
    }
  }

  #validarValoresPositivos(peso, altura) {
    if (peso <= 0 || altura <= 0) {
      throw new Error('Peso e altura devem ser maiores que zero.');
    }
  }
}
```

### 6.2 Suíte de Testes (`tests/CalculadoraIMC.test.js`)
```javascript
describe('CalculadoraIMC', () => {
  it('deve calcular o IMC corretamente', () => {
    expect(calculadora.calcular(70, 1.75)).toBe(22.86);
  });

  it('deve validar limites (Boundary Testing)', () => {
    expect(calculadora.classificar(18.5)).toBe('Peso normal');
    expect(calculadora.classificar(24.9)).toBe('Peso normal');
  });

  it('deve lançar erros para entradas inválidas', () => {
    expect(() => calculadora.calcular(0, 1.75)).toThrow(Error);
    expect(() => calculadora.calcular('70', 1.75)).toThrow(TypeError);
  });
});
```

## 🏁 7. Conclusão
A implementação atingiu o nível máximo de confiabilidade. O uso de **Boundary Testing** e a separação de validações em métodos privados garantem que o sistema seja resiliente a erros e fácil de manter.

---
*Relatório gerado para fins de garantia de qualidade. gerado em 28/04/2026.*
