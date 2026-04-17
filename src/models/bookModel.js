const books = require("../data/books")


const findAll = () =>{
    return books
}

const create = (newBook) => {
    books.push(newBook)
    return newBook
}

const findById = (id) => {
    return books.find(books => books.id == id)
    
}

const update = (id, updatedBook) => {
    const book = books.find(books => books.id == id)

    if (!book) return undefined

    if(updatedBook.title) book.title = updatedBook.title
    if(updatedBook.author) book.author = updatedBook.author

    return book
}

const deleteBook = (id) => {
    const bookIndex = books.findIndex(books => books.id == id)

    const book = books[bookIndex]

    if (!bookIndex) return undefined

    books.splice(bookIndex, 1)

    return book
}

module.exports = {
    findAll,
    create,
    findById,
    update,
    deleteBook
}