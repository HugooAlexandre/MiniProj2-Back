const { Schema } = require('mongoose');
const { mongodb } = require('../config/config');

const sponsorSchema = new Schema({
    name: { type: String },
    animal: { type: String },
    nif: { type: String },
    cidade: { type: String },
    codpostal: { type: String },
    morada: { type: String },
    telefone: { type: String },
    valor: { 
        type: Number, 
        default: 0 
    },
    creation_date: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = global.mongoConnection.model(mongodb.collections.spsr, sponsorSchema);