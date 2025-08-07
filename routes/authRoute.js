const express = require('express');
// Importing the authController functions
const { registerController, loginController, logoutController } = require('../controllers/authController');
const isAuth = require('../middleware/authmidddleware');

// Creating a new Express Router
const  authRouter = express.Router();
authRouter.post('/login', loginController);
authRouter.post('/register', registerController);
authRouter.post('/logout',isAuth,logoutController);

// Exporting the authRouter to be used in the main application

module.exports = authRouter;

// This file defines the authentication routes for login and registration. 
// It uses Express Router to handle GET requests for '/login' and '/register'. 
// The responses are simple text messages indicating the respective pages. 
// This modular approach allows for better organization of routes in the application.