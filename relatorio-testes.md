# Relatório Final de Testes Unitários - Calculadora

## 📋 Resumo da Implementação
Foi desenvolvida uma suite de testes completa para a classe `Calculadora`, garantindo a integridade de todas as operações matemáticas básicas e o tratamento de erros críticos.

## 🚀 Tecnologias Utilizadas
- **Linguagem:** JavaScript (Node.js)
- **Framework de Testes:** Jest
- **Metodologia:** Testes Unitários Automatizados

## 📊 Resultados dos Testes
Todos os testes foram executados com sucesso no ambiente local.

| Operação | Quantidade de Testes | Status |
| :--- | :---: | :--- |
| **Adição** | 2 | ✅ PASS |
| **Subtração** | 2 | ✅ PASS |
| **Multiplicação** | 2 | ✅ PASS |
| **Divisão** | 2 | ✅ PASS |
| **Tratamento de Erros** | 1 | ✅ PASS |
| **TOTAL** | **9** | **SUCESSO** |

## ⚙️ Como Executar os Testes
Para rodar os testes em sua máquina, utilize o comando:
```bash
npm test
```

## 🔍 Como os Testes Funcionam?
Os testes utilizam o framework **Jest** e seguem a seguinte estrutura:
- **`describe`**: Agrupa um conjunto de testes relacionados.
- **`test`**: Define um caso de teste individual.
- **`expect(valor).toBe(esperado)`**: Verifica se o resultado da função é exatamente o que esperamos.
- **`toThrow`**: Verifica se o código lança um erro quando algo inesperado acontece (como dividir por zero).

## 💻 Código Implementado

### 1. Classe Calculadora (`calculadora.js`)
```javascript
class Calculadora {
    adicao(a, b) {
        return a + b;
    }

    subtracao(a, b) {
        return a - b;
    }

    multiplicacao(a, b) {
        return a * b;
    }

    divisao(a, b) {
        if (b === 0) {
            throw new Error('Divisão por zero não é permitida');
        }
        return a / b;
    }
}

module.exports = Calculadora;
```

### 2. Suite de Testes (`calculadora.test.js`)
```javascript
const Calculadora = require('./calculadora');
const calculadora = new Calculadora();

describe('Suíte de Testes da Calculadora', () => {
    
    test('Adição: deve somar 2 + 3 e resultar em 5', () => {
        expect(calculadora.adicao(2, 3)).toBe(5);
    });

    test('Adição: deve somar -1 + 5 e resultar em 4', () => {
        expect(calculadora.adicao(-1, 5)).toBe(4);
    });

    test('Subtração: deve subtrair 10 - 4 e resultar em 6', () => {
        expect(calculadora.subtracao(10, 4)).toBe(6);
    });

    test('Subtração: deve subtrair 5 - 10 e resultar em -5', () => {
        expect(calculadora.subtracao(5, 10)).toBe(-5);
    });

    test('Multiplicação: deve multiplicar 4 * 3 e resultar em 12', () => {
        expect(calculadora.multiplicacao(4, 3)).toBe(12);
    });

    test('Multiplicação: deve multiplicar 5 * 0 e resultar em 0', () => {
        expect(calculadora.multiplicacao(5, 0)).toBe(0);
    });

    test('Divisão: deve dividir 10 / 2 e resultar em 5', () => {
        expect(calculadora.divisao(10, 2)).toBe(5);
    });

    test('Divisão: deve dividir 9 / 3 e resultar em 3', () => {
        expect(calculadora.divisao(9, 3)).toBe(3);
    });

    test('Divisão: deve lançar erro ao dividir por zero', () => {
        expect(() => calculadora.divisao(10, 0)).toThrow('Divisão por zero não é permitida');
    });
});
```

## 🏁 Conclusão
O sistema está estável e as funções matemáticas básicas estão devidamente validadas. A cobertura de testes garante que alterações futuras no código não quebrem as funcionalidades existentes.

---
*Relatório atualizado em 24/04/2026.*
