/**
 * @description     Clase que gestiona el error que indica que una operación no es soportada
 * @author          Hector Trujillo Ruiz
 * @class           Clase que gestiona el error que indica que una operación no es soportada
 */
class UnsupportedOperation extends Error {
    /**
     * Constructor de la clase
     * @param {String} message Mensaje de error
     * @param {Object} stack Seguimiento del error
     */
    constructor(message, stack) {
        super(message);
        this.name = "UnsupportedOperation";
        this.stack = stack;
    }
}
/// Exporta la clase
module.exports = UnsupportedOperation;