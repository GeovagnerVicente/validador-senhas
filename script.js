function validarSenha(senha) { 
    return senha.length >= 8; 
}
 console.log(validarSenha('minhasenha')); // true

 function validarSenha(senha) {
    // Verifica se tem pelo menos 8 caracteres
    if (senha.length < 8) return false;

    // Verifica se tem pelo menos uma letra
    if (!/[a-zA-Z]/.test(senha)) return false;

    // Verifica se tem pelo menos um número
    if (!/[0-9]/.test(senha)) return false;

    // Se passou por todas as verificações, é válida
    return true;
}

// Testes
console.log(validarSenha('minhasenha'));   // false (não tem número)
console.log(validarSenha('senha123'));     // true
console.log(validarSenha('12345678'));     // false (não tem letra)
console.log(validarSenha('abc123'));       // false (menos de 8 caracteres)
