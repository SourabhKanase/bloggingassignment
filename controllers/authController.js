const { validatedata, validateEmail } = require('../utils/authUtil');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const e = require('express');

const registerController = async (req, res) => {
    const { username, email, password, name } = req.body;
    console.log("Registering user:", username, email, password, name);
    try {
        await validatedata({username, email, password, name});
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
    try {
        const user = new User({ username, email, password, name });
        // Check if user already exists  if user exists, throw an error and go in catch block
         await User.fincUserByEmailOrUsername(email, username);

        const savedUser = await user.registerUser();
        res.send(
            {
                message: "User registered successfully",
                status: "201",
                data: savedUser
            }
        )
    }
    catch (error) {
        console.error("Error registering user:", error);
        res.send({
            message: "Error registering user",
            status: "500",
            error: error.message
        });
    }

    // res.send('Register Page');
}
const loginController = async (req, res) => {
   const { usernameoremail, password } = req.body;
    console.log("Logging in user:", usernameoremail, password);
    try {
        if (!usernameoremail || !password) {
            return res.send({
                message: "All fields are required",
                status: "400"
            });
        }
    } catch (error) {
        return res.send({
            message: error.message,
            status: "400"
        });
    }

    // check if user has entered email or username
 let user=validateEmail(usernameoremail)
    if(user) {
        user = await User.findUserByEmail(usernameoremail);// minus will not return password and plus will return password
    }
    else{
        user = await User.findUserByUsername(usernameoremail);
    }

    if (!user) {
        return res.send({
            message: "User not found",
            status: "404"
        });
    }
    // check if password is correct
    console.log("password:", password, "User password:", user.password);
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.send({
            message: "Incorrect password",
            status: "401"
        });
    }
    // If everything is fine, send success response
    console.log("session before login:", req.session);
    req.session.isAuth = true;
    req.session.user = user; // Store user information in session
    res.send({
        message: "User logged in successfully",
        status: "200",          
        data: user
    });



    // res.send('Login Page');
}
const logoutController = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send({
                message:"logout failed",
                status: "500",
                error: err.message
            });
        }
        res.send({
            message: "User logged out successfully",
            status: "200"
        });
    }
    );
}
module.exports = {registerController,loginController, logoutController};