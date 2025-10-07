const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const { userProtected } = require("./middleware/auth.middleware")
const path = require("path")
require("dotenv").config()

const app = express()

app.use(express.static("dist"))
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    // origin: "http://localhost:5173",
    origin: "https://task-management-ice3.onrender.com",
    credentials: true
}))

app.use("/api/auth", require("./routes/auth.route"))
app.use("/api/task", userProtected, require("./routes/task.route"))

app.use("*", (req, res) => {
    // res.status(404).json({ message: "Resource Not Found !" })
    res.sendFile(path.join(__dirname, "dist", "index.html"))
})

app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).json({ message: " Server Error ", error: err.message })
    next()
})

mongoose.connect(process.env.MONGO_URL)
mongoose.connection.once("open", () => {
    console.log("MONGO Connected ...");
    app.listen(process.env.PORT, console.log("Server Running..."))

})