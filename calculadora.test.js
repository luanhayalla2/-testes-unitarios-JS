const Calculadora = require('./calculadora');
const calculadora = new Calculadora();

describe('Suíte de Testes da Calculadora', () => {
    
    // Testes de Adição
    test('Adição: deve somar 2 + 3 e resultar em 5', () => {
        expect(calculadora.adicao(2, 3)).toBe(5);
    });

    test('Adição: deve somar -1 + 5 e resultar em 4', () => {
        expect(calculadora.adicao(-1, 5)).toBe(4);
    });

    // Testes de Subtração
    test('Subtração: deve subtrair 10 - 4 e resultar em 6', () => {
        expect(calculadora.subtracao(10, 4)).toBe(6);
    });

    test('Subtração: deve subtrair 5 - 10 e resultar em -5', () => {
        expect(calculadora.subtracao(5, 10)).toBe(-5);
    });

    // Testes de Multiplicação
    test('Multiplicação: deve multiplicar 4 * 3 e resultar em 12', () => {
        expect(calculadora.multiplicacao(4, 3)).toBe(12);
    });

    test('Multiplicação: deve multiplicar 5 * 0 e resultar em 0', () => {
        expect(calculadora.multiplicacao(5, 0)).toBe(0);
    });

    // Testes de Divisão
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
