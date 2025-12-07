const express = require('express');
const route = express.Router();
const Tasklist = require("../model/todoSchema");

const auth = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ "success": true, "loggedIn": true, "message": "logged in first..." });
    }
    next();
}

route.post('/addTask', auth, async (req, res) => {
    const newTask = new Tasklist({
        userId: req.session.userId,
        task: req.body.task,
        date: req.body.date
    });
    const saveTask = await newTask.save();
    res.json(saveTask);
});


route.get('/getTask', auth, async (req, res) => {
    const selectDate = req.query.date;

    const filter = { userId: req.session.userId };
    if (selectDate) {
        filter.date = selectDate;
    }

    const findTask = await Tasklist.find(filter);
    res.json(findTask);
});

route.get('/getOne', auth, async (req, res) => {
    const id = req.query.id;
    const findTask = await Tasklist.findById(id);
    res.json(findTask);
});

route.put('/editOne', auth, async (req, res) => {
    const id = req.query.id;
    const editTask = await Tasklist.findByIdAndUpdate(id, { "task": req.body.task }, { new: true });
    res.json(editTask);
});

route.get('/deleteOne', async (req, res) => {
    const id = req.query.id;
    const findTask = await Tasklist.findByIdAndDelete(id);
    res.json(findTask);
});

route.get('/checkLogin', (req, res) => {
    if (req.session.userId) {
        return res.json({ "loggedIn": true, "userId": req.session.userId });
    }
    res.json({ loggedIn: false });
})

module.exports = route;
