/**
 * Classe responsável por gerenciar o cálculo e classificação do IMC.
 * Segue boas práticas de encapsulamento e validação.
 */
class CalculadoraIMC {
  /**
   * Calcula o Índice de Massa Corporal (IMC).
   * @param {number} peso - Peso em quilogramas (kg).
   * @param {number} altura - Altura em metros (m).
   * @returns {number} - O valor do IMC arredondado para 2 casas decimais.
   * @throws {TypeError} - Se as entradas não forem do tipo número.
   * @throws {Error} - Se as entradas forem menores ou iguais a zero.
   */
  calcular(peso, altura) {
    this.#validarTipo(peso, altura);
    this.#validarValoresPositivos(peso, altura);

    const imc = peso / (altura ** 2);
    return Number(imc.toFixed(2));
  }

  /**
   * Classifica o valor do IMC em categorias pré-definidas.
   * @param {number} imc - O valor do IMC.
   * @returns {string} - A classificação correspondente.
   * @throws {TypeError} - Se o IMC não for do tipo número.
   */
  classificar(imc) {
    if (typeof imc !== 'number' || Number.isNaN(imc)) {
      throw new TypeError('O IMC deve ser um número válido.');
    }

    if (imc < 18.5) {
      return "Abaixo do peso";
    }
    
    if (imc <= 24.9) {
      return "Peso normal";
    }
    
    if (imc <= 29.9) {
      return "Sobrepeso";
    }
    
    return "Obesidade";
  }

  /**
   * Valida se os tipos de entrada são numéricos.
   * @private
   */
  #validarTipo(peso, altura) {
    if (typeof peso !== 'number' || Number.isNaN(peso) ||
        typeof altura !== 'number' || Number.isNaN(altura)) {
      throw new TypeError('Peso e altura devem ser números válidos.');
    }
  }

  /**
   * Valida se os valores são maiores que zero.
   * @private
   */
  #validarValoresPositivos(peso, altura) {
    if (peso <= 0 || altura <= 0) {
      throw new Error('Peso e altura devem ser maiores que zero.');
    }
  }
}

module.exports = CalculadoraIMC;
