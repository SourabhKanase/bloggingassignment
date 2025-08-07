
const Blog = require('../models/blogModel');
const User = require('../models/userModel');
const userModel = require('../models/userModel');
const blogSchema = require('../schemas/blogSchema');
// createblog function to handle blog creation
const createblog = async(req,res)=>{
    const { tittle, textBody } = req.body;
    const userId= req.session.user._id; // Get the user from the session

    // find user by id  
    // If user is not found, return an error response because we need a valid user to create a blog
    try {
        const user = await userModel.findUserById(userId);
        console.log("User found:", user);
        if (!user) {
            return res.status(404).send("User not found");  
        }
    } catch (error) {
        return res.status(500).send({
            message: "Error finding user",
            status: "500",
            error: error.message
        });
    }

    // Create a new blog instance
    const blog = new Blog(tittle, textBody, userId);

    // Call the createBlog method to save the blog to the database
    try {
        const savedBlog = await blog.createBlog();
        console.log("Blog created successfully:", savedBlog);
        res.send({
            message: "Blog created successfully",
            status: "201",
            data: savedBlog
        });
    } catch (error) {
        console.error("Error creating blog:", error);
        res.status(500).send({
            message: "Error creating blog",
            status: "500",
            error: error.message
        });
    }


    console.log("Creating blog:", tittle, textBody, userId);
    // res.send("Blog created successfully");
}
// read blog function to handle fetching blogs
const readallblog = async(req,res)=>{
    // const blogs = await Blog.findAllBlogs();
    console.log("req.session:", req.session);
    const SKIP = parseInt(req.query.skip) || 0; // Get the skip value from query params, default to 0
    console.log("Skip value:", SKIP);
    try {
        // const blog = new blogSchema();
        const blogs = await Blog.findAllBlogs({SKIP});
        console.log("Blogs fetched successfully:", blogs);
        res.send({
            message: "Blogs fetched successfully",
            status: "200",
            data: blogs
        });
    } catch (error) {
        console.error("Error fetching blogs:", error);
        return res.status(500).send({
            message: "Error fetching blogs",
            status: "500",
            error: error.message
        });
    }
    // res.send(blogs);
}
// Function to find personal blogs
const findmyblogs = async(req,res)=>{
    // here req.session is undefined becau
    const userId = req.session.user._id; // Get the user from the session
    console.log("req.query:", req.query.skip);
    console.log("req.session---:", userId);
    try {
        const blogs = await Blog.findmyblogs({userId, SKIP: parseInt(req.query.skip) || 0});
        console.log("Personal blogs fetched successfully:", blogs);
        if (blogs.length === 0) {
            return res.status(404).send({
                message: "No personal blogs found",
                status: "404"
            }); 
        }
        // If blogs are found, send them in the response
        res.send({
            message: "Personal blogs fetched successfully",
            status: "200",
            data: blogs
        });
    } catch (error) {
        console.error("Error fetching personal blogs:", error);
        return res.status(500).send({
            message: "Error fetching personal blogs",
            status: "500",
            error: error.message
        });
    }
}
// Function to edit a blog
const editblog = async(req, res) => {
    const { blogId, title, textBody } = req.body;
    const userId = req.session.user._id; // Get the user from the session
    console.log("Editing blog with ID:", blogId, title, textBody, userId);
    // res.send("Blog edited successfully");

    //check if the blog exists with same blogId
    try {
        const blog = await blogSchema.findById(blogId);
        if (!blog) {
            return res.status(404).send({
                message: "Blog not found",
                status: "404"
            });
        }
        // Check if the user is the owner of the blog
        if (blog.user.toString() !== userId) {
            return res.status(403).send({
                message: "You are not authorized to edit this blog",
                status: "403"
            });
        }
    } catch (error) {
        console.error("Error finding blog:", error);
        return res.status(500).send({
            message: "Error finding blog",
            status: "500",
            error: error.message
        });
    }

    // Update the blog in the database
    try {
        const updatedBlog = await blogSchema.findByIdAndUpdate(blogId, { title, textBody }, { new: true });
        console.log("Blog updated successfully:", updatedBlog);
        res.send({
            message: "Blog updated successfully",
            status: "200",
            data: updatedBlog
        });
    } catch (error) {
        console.error("Error updating blog:", error);
        return res.status(500).send({
            message: "Error updating blog",
            status: "500",
            error: error.message
        });
    }
}



module.exports = {createblog, readallblog, findmyblogs, editblog};