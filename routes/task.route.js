const { createTask, readTask, updateTask, deleteTask } = require("../controllers/task.controller")

const router = require("express").Router()
router
    .post("/create", createTask)
    .get("/read", readTask)
    .patch("/update/:tid", updateTask)
    .delete("/delete/:tid", deleteTask)

module.exports = router