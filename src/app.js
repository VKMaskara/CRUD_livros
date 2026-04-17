const express = require("express")
const app = express()
const bookController = require("../src/controllers/booksControllers")

app.get("/", (require, response) => {
    response.send("Teste Crud Livros")
})

app.get("/books",  bookController.getAllBooks)

app.get("/books/id", bookController.getBookById)

app.use(express.json())

module.exports = app