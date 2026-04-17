const bookModel = require("../models/bookModel.js")

const getAllBooks = (req, res) => {
    const books = bookModel.findAll()
    return res.send(books)
}

const getBookById = (req, res) => {
    id = req.parms.id
    const book = bookModel.findById(id)

    if (!book) return res.status(404).json({message: "Livro não encontrado"})
       
    
    return res.json(book)
}

module.exports = {
    getAllBooks,
    getBookById
}