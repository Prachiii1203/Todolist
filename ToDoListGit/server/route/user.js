const express = require('express');
const route = express.Router();
const User = require('../model/userSchema');

// Register a new user
route.post('/register', async (req, res) => {
    const newUser = new User(req.body);
    const saveUser = await newUser.save();
    res.json(saveUser);
});

route.get('/all', async (req, res) => {
    const allUser = await User.find();
    res.json(allUser);
});

route.post('/auth', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user)
        res.json({ "message": 'User not found' });

    if (user.password !== password) {
        res.json({ "message": 'Invalid password' });
    }

    req.session.userId = user._id;
    res.json({ "message": 'successful', userId: user._id });
});


route.get('/logout', async (req, res) => {
    req.session.destroy(() => {
        // res.clearCookie("")
        res.json({ "logout": true });
    })
});

module.exports = route;