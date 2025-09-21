/**
 * @description     Funciones agregadas a los prototypes de los tipos de datos nativos
 * @author          Hector Trujillo Ruiz
 */
/**
 * Método que agrega una función al prototype de Date
 * Obtiene la fecha en formato Unix Timestamp
 */
Date.prototype.getUnixTime = function () {
    return this.getTime() / 1000;
};
/// Formato de la fecha a string 
Date.prototype.toStringISO8601 = function () {
    // let d = this;
    let month = '' + (this.getMonth() + 1);
    let day = '' + this.getDate();
    let year = this.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
};
/**
 * Método que valida sí un objeto es valido o no
 * @param {Object} obj Objeto a evaluar
 */
let IsEmpty = (obj) => {
    for (var key in obj) {
        if (obj.hasOwnProperty(key))
            return false;
    }
    return true;
}