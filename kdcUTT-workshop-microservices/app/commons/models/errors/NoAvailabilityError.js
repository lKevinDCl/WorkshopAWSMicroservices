/**
 * @description     Clase que gestiona el error que indica que un item no tiene disponibilidad para reservar
 * @author          Hector Trujillo Ruiz
 * @class Clase que gestiona el error que indica que un item no tiene disponibilidad para reservar
 */
class NoAvailabilityError extends Error {
    /**
     * Constructor de la clase
     * @param {String} message Mensaje de error
     * @param {Object} stack Seguimiento del error
     */
    constructor(message, stack) {
        super(message);
        this.name = "NoAvailabilityError";
        this.stack = stack;
    }
}
/// Exporta la clase
module.exports = NoAvailabilityError;