/**
 * @description     Clase que gestiona errores para cuando un valor no ha sido proporcionado
 * @author          Hector Trujillo Ruiz
 * @class           Clase que gestiona errores para cuando un valor no ha sido proporcionado
 */
class UnauthorizedAccessError extends Error {
    /**
     * Constructor de la clase
     * @param {String} message Mensaje de error
     * @param {Object} stack Seguimiento del error
     */
    constructor(message, stack) {
        super(message);
        this.name = "UnauthorizedAccessError";
        this.stack = stack;
    }
}
/// Exporta la clase
module.exports = UnauthorizedAccessError;