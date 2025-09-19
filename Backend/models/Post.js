const mongoose = require('mongoose')

const PostSchema = new mongoose.Schema({
    title: {type: String, require: true},
    content: {type: String, require: true},
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Category", 
        require: true},
    author: {type: String, require: true},
    image: {type: String},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
})

module.exports = mongoose.model('Post', PostSchema);