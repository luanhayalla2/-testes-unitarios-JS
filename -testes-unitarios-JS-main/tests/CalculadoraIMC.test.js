const CalculadoraIMC = require('../src/CalculadoraIMC');

describe('CalculadoraIMC', () => {
  let calculadora;

  beforeEach(() => {
    calculadora = new CalculadoraIMC();
  });

  describe('Método calcular()', () => {
    it('deve calcular o IMC corretamente para valores válidos (Caminho Feliz)', () => {
      expect(calculadora.calcular(70, 1.75)).toBe(22.86);
      expect(calculadora.calcular(80, 1.80)).toBe(24.69);
    });

    describe('Validações de Erro', () => {
      it('deve lançar TypeError se o peso não for um número', () => {
        expect(() => calculadora.calcular('70', 1.75)).toThrow(TypeError);
        expect(() => calculadora.calcular('70', 1.75)).toThrow('Peso e altura devem ser números válidos.');
      });

      it('deve lançar TypeError se a altura não for um número', () => {
        expect(() => calculadora.calcular(70, '1.75')).toThrow(TypeError);
      });

      it('deve lançar TypeError se algum valor for NaN', () => {
        expect(() => calculadora.calcular(NaN, 1.75)).toThrow(TypeError);
        expect(() => calculadora.calcular(70, NaN)).toThrow(TypeError);
      });

      it('deve lançar TypeError para null ou undefined', () => {
        expect(() => calculadora.calcular(null, 1.75)).toThrow(TypeError);
        expect(() => calculadora.calcular(70, undefined)).toThrow(TypeError);
      });

      it('deve lançar Error se o peso for menor ou igual a zero', () => {
        expect(() => calculadora.calcular(0, 1.75)).toThrow(Error);
        expect(() => calculadora.calcular(0, 1.75)).toThrow('Peso e altura devem ser maiores que zero.');
        expect(() => calculadora.calcular(-10, 1.75)).toThrow(Error);
      });

      it('deve lançar Error se a altura for menor ou igual a zero', () => {
        expect(() => calculadora.calcular(70, 0)).toThrow(Error);
        expect(() => calculadora.calcular(70, -1.75)).toThrow(Error);
      });
    });
  });

  describe('Método classificar()', () => {
    it('deve retornar "Abaixo do peso" para IMC < 18.5', () => {
      expect(calculadora.classificar(18.49)).toBe('Abaixo do peso');
    });

    describe('Boundary Testing (Testes de Limite)', () => {
      it('deve retornar "Peso normal" para o limite inferior 18.5', () => {
        expect(calculadora.classificar(18.5)).toBe('Peso normal');
      });

      it('deve retornar "Peso normal" para o limite superior 24.9', () => {
        expect(calculadora.classificar(24.9)).toBe('Peso normal');
      });

      it('deve retornar "Sobrepeso" para o limite inferior 25.0', () => {
        expect(calculadora.classificar(25.0)).toBe('Sobrepeso');
      });

      it('deve retornar "Sobrepeso" para o limite superior 29.9', () => {
        expect(calculadora.classificar(29.9)).toBe('Sobrepeso');
      });

      it('deve retornar "Obesidade" para o limite inferior 30.0', () => {
        expect(calculadora.classificar(30.0)).toBe('Obesidade');
      });
    });

    it('deve retornar "Obesidade" para valores acima de 30', () => {
      expect(calculadora.classificar(35.5)).toBe('Obesidade');
    });

    it('deve lançar TypeError se o IMC passado não for um número', () => {
      expect(() => calculadora.classificar('25')).toThrow(TypeError);
      expect(() => calculadora.classificar(NaN)).toThrow(TypeError);
      expect(() => calculadora.classificar(null)).toThrow(TypeError);
    });
  });
});
