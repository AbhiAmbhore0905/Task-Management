const mongoose = require("mongoose")

module.exports = mongoose.model("task", new mongoose.Schema({
    user: { type: mongoose.Types.ObjectId, ref: "user", required: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    status: { type: String, enum: ["Pending", "In-Progress", "Done"], default: "Done" },
}))