const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    mobile: { type: String, required: true },
    designation: { type: String, required: true },
    resumeUrl: { type: String, required: true }, // Resume ఫైల్ ఎక్కడ ఉందో ఆ path ఇక్కడ సేవ్ అవుతుంది
    appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);