const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');
const app = express();
const userPath = require('./route/user');
const todoPath = require('./route/todo');

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(session({
    secret: "mySecretKey123",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24//1 day 
        // 1000*30*60 //30 min
    }
}))

app.use('/userapi', userPath);
app.use('/todoapi', todoPath);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/todolist')
    .then(() => { console.log('Connected to MongoDB') })
    .catch((err) => {
        console.error('Failed to connect to MongoDB ' + err);
    });

require('./dailycron');

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});