const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const { Schema } = mongoose;

const UserSchema = new Schema({
    username:String,
    password :String
});

UserSchema.plugin(passportLocalMongoose);

module.exports = UserSchema;