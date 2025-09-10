const mongoose = require("mongoose");

// Define a schema
const Schema = mongoose.Schema;
const UserSchema = new Schema({
  name: String,
  password: String,
  email: String,
  date: String,
  date1: String,
  user_id: String
});

exports.UserSchema = UserSchema