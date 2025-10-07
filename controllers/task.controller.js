const asyncHandler = require("express-async-handler")
const Task = require("../model/Task")

exports.createTask = asyncHandler(async (req, res) => {
    await Task.create({ ...req.body, user: req.logInUser })
    res.json({ message: "Task Create Success" })
})
exports.readTask = asyncHandler(async (req, res) => {
    const result = await Task.find({ user: req.logInUser })
    res.json({ message: "Task Read Success", result })
})
exports.updateTask = asyncHandler(async (req, res) => {
    await Task.findByIdAndUpdate(req.params.tid, req.body)
    res.json({ message: "Task Update Success" })
})
exports.deleteTask = asyncHandler(async (req, res) => {
    await Task.findByIdAndDelete(req.params.tid)
    res.json({ message: "Task Delete Success" })
})