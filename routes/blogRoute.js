const express=require("express");
const {createblog, readallblog, findmyblogs,editblog} = require("../controllers/blogController");
const isAuth = require("../middleware/authmidddleware");
const blogRouter=express.Router();


blogRouter.post("/createblog",isAuth,createblog)
blogRouter.get("/readallblog",isAuth, readallblog);
blogRouter.get("/readmyblog",isAuth , findmyblogs);
blogRouter.post("/editblog", isAuth,editblog);

module.exports = blogRouter;
// This file defines the blog routes for creating a new blog post. 
// It uses Express Router to handle POST requests for '/createblog'. 
// The response is a simple text message indicating that the blog was created successfully. 
// This modular approach allows for better organization of routes in the application.