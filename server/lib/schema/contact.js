const mongoose = require("mongoose");

// Define a schema
const Schema = mongoose.Schema;
const ContactSchema = new Schema({
    creator: String,
    room: String,
    friend: String,
    date: String
});

exports.ContactSchema = ContactSchema