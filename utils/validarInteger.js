export function validarInteger(numero,limite){
    if ((!Number.isInteger(numero) || numero < limite)) return true;
    else return false;
}    