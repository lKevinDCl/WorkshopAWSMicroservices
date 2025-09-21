//esto es solo lo de userManager.js

// Madudenager para contactar Dynamo
const DynamoDBManager = require ('../commons/AWSServices/DynamoDBManager');

const UsersTableName = process.env.USERS_TABLE_DDB;

let userManager = {};

// metodo que permite obtener la lsita de usuarios en dynamo

userManager.getUsers =  async () => {
    let response = await DynamoDBManager.getItems(UsersTableName);
    console.log ("List of users: ", response);
    return response["Items"];
};

module.exports = userManager;