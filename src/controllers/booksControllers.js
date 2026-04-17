const bookModel = require("../models/bookModel.js")
const books = require("../data/books")

const getAllBooks = (req, res) => {
    const books = bookModel.findAll()
    return res.send(books)
}

const createBook = (req, res) => {
    const {
        title,
        author
    } = req.body

    const newBook = {
        id: books.length + 1,
        title : title,
        author: author
    }

   const createdBook = bookModel.create(newBook)

   return res.status(201).json(createdBook)
}

const getBookById = (req, res) => {
    const id = req.params.id
    const book = bookModel.findById(id)

    if (!book) return res.status(404).json({message: "Livro não encontrado"})
       
    
    return res.json(book)
}

const updateBook = (req, res) => {
    const {id} = req.params
    
    const {
        title,
        author
    } = req.body

    const updatedBook = {
        title,
        author
    }

    const updateBook = bookModel.update(id, updatedBook)

    if (!updateBook) return res.status(404).json({message: "Livro não encontrado"})   

    return res.json(updateBook)
}

const deleteBook = (req, res) => {
    const {id} = req.params

    const deletedBook = bookModel.deleteBook(id)

    if (!deletedBook) return res.status(404).json({message: "Livro não encontrado"})

    return res.json({message: "Livro deletado com sucesso"})
}

module.exports = {
    getAllBooks,
    createBook,
    getBookById,
    updateBook,
    deleteBook
}