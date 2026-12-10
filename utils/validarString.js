export function validarString(texto,tamanho){

    if (texto) {
        if (typeof texto !== "string" || texto.trim().length > tamanho)
            return true;
        else 
        return false;
        
    }

}