const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    task: { type: String, required: true },
    date: { type: String, required: true },
});

module.exports = mongoose.model('todolist', todoSchema);