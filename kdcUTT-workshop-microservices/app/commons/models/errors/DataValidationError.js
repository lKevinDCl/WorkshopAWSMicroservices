/**
 * @description     Clase que gestiona errores en una propiedad de un tipo de dato
 * @author          Hector Trujillo Ruiz
 * @class Clase que gestiona errores en una propiedad de un tipo de dato
 */
class DataValidationError extends Error {
    /**
     * Constructor de la clase
     * @param {String} message Mensaje de error
     * @param {Object} stack Seguimiento del error
     */
    constructor(message, stack) {
        super(message);
        this.name = "DataValidationError";
        this.stack = stack;
    }
}
/// Exporta la clase
module.exports = DataValidationError;