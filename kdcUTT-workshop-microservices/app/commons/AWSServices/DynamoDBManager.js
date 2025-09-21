/// Inicializa la variable de AWS
const AWS = require('aws-sdk');
/// Inicializa la variable de DynamiDB
const DynamoDB = new AWS.DynamoDB.DocumentClient({
    region: process.env.REGION_LAMBDA
});
const globalFunctions = require("../functions/PrototypeFunctions");
/**
 * Método que valida sí un objeto es valido o no
 * @param {Object} obj Objeto a evaluar
 */
const IsEmpty = (obj) => {
    for (var key in obj) {
        if (obj.hasOwnProperty(key))
            return false;
    }
    return true;
}
/**
 * @description     Capa de conexión a la base de datos de DynamoDB
 * @author          Hector Trujillo Ruiz
 *
 * @class Clase que se encarga de la conexión a la base de datos de DynamoDB
 */
module.exports = {
    /**
     * Método que guarda un item en una tabla de Dynamo DB de la región donde se aloja la aplicación
     * @param {String} TableName Nombre de la tabla a la que se va a insertar el registro
     * @param {Object} Item Objeto que se va a guardar
     * @returns {Object} Objeto de la respuesta
     */
    putItem: (TableName, Item) => {
        /// Invoca el métdo put y devuelve la respuesta
        console.log(`Putting item into table ${TableName}`);
        return DynamoDB.put({
            /// Nombre de la tabla
            TableName: TableName,
            /// Item a insertar
            Item: Item
        }).promise().then((data) => {//// Sí todo sale bien, se devuelve la respuesta
            // console.log("put.Item: ", Item);
            // console.log('Put item success: ' + JSON.stringify(data, null, '  '));
            return data;
        }).catch((error) => {
            /// Sí algo falla, se despliega el error
            console.log('Error putting item into dynamodb failed: ' + error);
            throw error;
        });
    },
    /**
     * Método que obtiene un item de DynamoDB de la tabla especificada
     * @param {String} TableName Nombre de la tabla de DynamoDb
     * @param {Object} Key Llaves de la tabla y valores por los que se realizará la busqueda
     * @returns {Object} Item obtenido de DynamoDb
     */
    getItem: (TableName, Key) => {
        console.log(`Getting item from table ${TableName}:`);
        console.log(Key);
        return DynamoDB.get({
            /// Llave o llaves por las que se realiza la búsqueda
            Key: Key,
            /// Nombre de la tabla
            TableName: TableName
        }).promise().then((data) => {//// Sí todo sale bien, se devuelve la respuesta
            if (!IsEmpty(data)) {
                ///console.log("data.Item: ", data.Item);
                return data.Item;
            } else {
                ///console.log("data: ", data);
                return null;
            }
        }).catch((error) => {
            /// Sí algo falla, se despliega el error
            console.error('Error getting item from dynamodb: ' + error);
            throw error;
        });
    },
    /**
     * Método que elimina un item de la tabla especificada
     * @param {String} TableName Nombre de la tabla de DynamoDb
     * @param {Object} Key Llaves de la tabla y valores por los que se realizará la busqueda
     * @returns {Object} Confirmación de item eliminado
     */
    deleteItem: (TableName, Key) => {
        console.log(`Deleting item from table ${TableName}:`);
        return DynamoDB.delete({
            /// Llave o llaves por las que se realiza la búsqueda
            Key: Key,
            /// Nombre de la tabla
            TableName: TableName
        }).promise().then((data) => {//// Sí todo sale bien, se devuelve la respuesta
            return data;
        }).catch((error) => {
            /// Sí algo falla, se despliega el error
            console.error('Error deleting item from dynamodb: ', error);
            throw error;
        });
    },
    /**
     * Método que elimina un item de la tabla especificada
     * @param {String} TableName Nombre de la tabla de DynamoDb
     * @returns {Object} Confirmación de item eliminado
     */
    getItems: (TableName) => {
        console.log(`getting items from table ${TableName}:`);
        return DynamoDB.scan({
            /// Nombre de la tabla
            TableName: TableName
        }).promise().then((data) => {//// Sí todo sale bien, se devuelve la respuesta
            return data;
        }).catch((error) => {
            /// Sí algo falla, se despliega el error
            console.error('Error deleting item from dynamodb: ', error);
            throw error;
        });
    }
}