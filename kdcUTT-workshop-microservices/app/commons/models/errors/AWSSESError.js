/**
 * @description     Clase que gestiona un error generado por SES de AWS
 * @author          Hector Trujillo Ruiz
 * @class           Clase que gestiona un error generado por SES de AWS
 */
class AWSSESError extends Error {
    /**
     * Constructor de la clase
     * @param {String} message Mensaje de error
     * @param {Object} stack Seguimiento del error
     */
    constructor(message, stack) {
        super(message);
        this.name = "AWSSESError";
        this.stack = stack;
    }
}
/// Exporta la clase
module.exports = AWSSESError;