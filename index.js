const express = require('express');
const session= require("express-session");
const mongodbsession = require("connect-mongodb-session")(session);
const clc = require('cli-color');
const app = express();
require('dotenv').config();

//implementing session
const sessionStore = new mongodbsession({
    uri: process.env.MONGO_URI,
    collection: 'sessions'
});

//file imports
const db = require('./db');
const authRouter = require('./routes/authRoute');
const blogRouter = require('./routes/blogRoute');
const port = 8000;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));
app.use("/auth", authRouter);
app.use("/blog", blogRouter);



// Home route
app.get('/', (req, res) => {
  console.log(req.session);
  res.send('Welcome to the Blogging Application');
});

app.listen(port, () => {
  console.log(clc.magentaBright(`Server is running on port ${port}`));
});

//server.js==> router ==> controllers ==> model(call the database) ==> schema