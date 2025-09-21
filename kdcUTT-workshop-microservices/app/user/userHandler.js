//Respuesta común
const commons = require ("..//commons/commonResponse")

//Manager de usuarios
const userManager = require("./userManager")

//library to generate uuid
const crypto = require("crypto")

/**
 * handler que gestiona la informacion de los usuarios
 */
let userHandler = {};

userHandler.getUsers = async (event, context, callback) => {
    try{
        let response = await userManager.getUsers();
        console.log ('users: ',response);

        return{
            statusCode: 200,
            headers: commons.responseHeaders,
            body: JSON.stringify(response)
        }
    } catch (e) {
        return {
            statusCode: 409,
            headers: commons.responseHeaders,
            body: e.toJSON ? e.toJSON() : e.message
        } 

    }
}

module.exports = userHandler;