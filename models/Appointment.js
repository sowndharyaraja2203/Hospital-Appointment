const mongoose = require("mongoose");
const AppointmentSchema = new mongoose.Schema({
    user: String,
    name: String,
    doctor: String,
    date: String,
    time: String,
    problem: String
}, { timestamps: true });
module.exports = mongoose.model("Appointment", AppointmentSchema);