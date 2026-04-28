/**
 * Função profissional para soma com correção de precisão de ponto flutuante.
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
function somar(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new Error('Ambos os argumentos devem ser números');
    }
    return parseFloat((a + b).toFixed(10));
}

module.exports = somar;
