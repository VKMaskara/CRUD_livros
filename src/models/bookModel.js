const books = require("../data/books")

const findAll = () =>{
    return books
}

const findById = () => {
    return books.find(books => books.id == id)
    
}

module.exports = {
    findAll,
    findById,
}