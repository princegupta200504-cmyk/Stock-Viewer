

const mongoose = require("mongoose");

// import schema
const { HoldingsSchema } = require('../Schemas/HoldingsSchema');

// create model (NO 'new')
const HoldingsModel = mongoose.model("Holding", HoldingsSchema);

// export model (NOT schema)
module.exports = HoldingsModel;