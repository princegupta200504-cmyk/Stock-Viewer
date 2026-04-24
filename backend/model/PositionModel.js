const mongoose = require("mongoose");

const {model} = require("mongoose");


const {PositionsSchema} = require('../Schemas/PositionsSchema');


const PositionModel = mongoose.model("Position" , PositionsSchema);

module.exports = PositionModel;

