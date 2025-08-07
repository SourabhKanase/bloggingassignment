const blogSchema = require("../schemas/blogSchema");

const Blog = class {
    constructor(title, textBody, userId) {
        this.title = title;
        this.textBody = textBody;
        this.userId = userId;
    }
    createBlog() {
        // Logic to create a blog in the database
        console.log(`Blog titled "${this.title}" created successfully!`);
        return new Promise(async (resolve, reject) => {
            const blogObj = new blogSchema({
                title: this.title,
                textBody: this.textBody,
                creationDateTime: new Date(),
                user: this.userId
            });
            try {
                const savedBlog = await blogObj.save();
                resolve(savedBlog);
            }catch (error) {
                console.log("Failed to create blog:", error);
                reject(error);
            }
        });
    }
     
    // Logic to find all blogs in the database
    static findAllBlogs({SKIP}) {
        return new Promise(async (resolve, reject) => {
    //         try {
    // // if we not use populate, it will return user id only and if we use populate, it will return user object with username and name
    //             const blogs = await blogSchema.find().populate('user', 'username name'); 
    //             resolve(blogs);
    //         } catch (error) {
    //             console.log("Failed to find blogs:", error);
    //             reject(error);
    //         }
            try {
                const blogDb= await blogSchema.aggregate([
                    {
                        $sort: { creationDateTime: -1 } // Sort by creationDateTime in descending order  , -1 for descending, 1 for ascending
                    },
                    {
                        $skip:SKIP
                    },
                    {
                        $limit: 10 // Limit the number of blogs to 10
                    },
                ])
                resolve(blogDb);
            } catch (error) {
                console.log("Failed to find blogs:", error);
                reject(error);
            }


        });
    }

    // Logic to find the personal blogs
    static findmyblogs({ userId , SKIP}) {
        console.log("Finding personal blogs for user:", userId);
          return  new Promise(async (resolve, reject) => {
            try {
                // const blogs = await blogSchema.find({ user: userId }).populate('user', 'username name');
                // if we not use populate, it will return user id only and if we use populate, it will return user object with username and name
                // Here we are using aggregate to find the personal blogs because we want to sort the blogs by creationDateTime and skip the blogs and 
                // their is no need of populate because we are not using user object in the response
                const blogs = await blogSchema.aggregate([
                    {
                        $match: { user: userId } // Match blogs by user ID

                    },
                    {
                        $sort: { creationDateTime: -1 } // Sort by creationDateTime in descending order
                    },
                    {
                        $skip: SKIP
                    },
                    {
                        $limit: 10 // Limit the number of blogs to 10

                    },
                ]);
                console.log("Personal blogs fetched successfully:", blogs);
                if (blogs.length === 0) {
                    return reject(new Error("No personal blogs found"));
                }
                resolve(blogs);
            } catch (error) {
                console.log("Failed to find personal blogs:", error);
                reject(error);
            }
        });
    }

};

module.exports = Blog;