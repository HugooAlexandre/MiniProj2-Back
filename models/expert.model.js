const { Schema } = require('mongoose');
const { mongodb } = require('../config/config');

const expertSchema = new Schema({
    name: { type: String },
    telefone: { type: String },
    apresentacao: { type: String },
    codpostal: { type: String },
    morada: { type: String },
    nif: { type: String },
    especializacao: { type: String },
    creation_date: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = global.mongoConnection.model(mongodb.collections.xprt, expertSchema);