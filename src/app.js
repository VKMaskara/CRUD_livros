const express = require("express")
const bookRoutes = require("./routes/booksRoute")
const app = express()
app.use(express.json())

const bookController = require("../src/controllers/booksControllers")
app.use("/books", bookRoutes)

app.get("/", (require, response) => {
    response.send("Só pra ver seaprendi a o MVC")
})

module.exports = app
