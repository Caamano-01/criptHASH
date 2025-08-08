const crypto = require('crypto');

const textoOriginal = 'Minha senha secreta 123';

// Encadeia os métodos para criar o hash em uma única linha
const hashGerado = crypto.createHash('sha1').update(textoOriginal).digest('hex');

console.log(`O hash SHA-1 para "${textoOriginal}" é: ${hashGerado}`);