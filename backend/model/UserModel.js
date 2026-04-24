const mongoose = require("mongoose");

// import UserSchema from "../schemas/UserSchema.js";


const UserSchema = require('../Schemas/UserSchema');

const UserModel = mongoose.model("User", UserSchema);

module.exports =UserModel;
