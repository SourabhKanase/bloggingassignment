const userSchema = require("../schemas/userSchema");
const bcrypt = require('bcryptjs');

const User = class {
    constructor({username, email, password, name}) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.name = name;
    }
    registerUser() {
        // Logic to register user in the database
        console.log(`User ${this.username} registered successfully!`);

        return new Promise(async(resolve, reject) => {
            // Hash the password before saving
            const hashedPassword = await bcrypt.hash(this.password,Number(process.env.SALT_ROUNDS) || 10);
            this.password = hashedPassword;
            const userObj = new userSchema({
                username: this.username,
                email: this.email,
                password: this.password,
                name: this.name
            });
            try {
                const savedUser = userObj.save();
                resolve(savedUser);
            } catch (error) {
                console.log("failed to register user:", error);
                reject(error);
            }
        });
    }

// we will logical operater in mongodb to find user by email, username
    static async fincUserByEmailOrUsername(email, username) {
        // Logic to find user by email or username in the database
        try {
            const user = await userSchema.findOne({ $or: [{ email: email }, { username: username }] });
            return new Promise((resolve, reject) => {
                if(user && user.email === email) {
                    reject({
                        message: "User already exists with this email",
                        status: "400"
                    });
                } else if(user && user.username === username) {
                    reject({
                        message: "User already exists with this username",
                        status: "400"
                    });
                } else {
                    resolve(user);
                }
            });
        } catch (error) {
            throw new Error("Error finding user by email or username: " + error.message);
        }
    }
    static async findUserByEmail(email) {
        // Logic to find user by email in the database
        try {
            const user = await userSchema.findOne({ email: email }).select("+password");
            return user;
        } catch (error) {
            throw new Error("Error finding user by email: " + error.message);
        }   
    }

    static async findUserByUsername(username) {
        // Logic to find user by username in the database
        try {
            const user = await userSchema.findOne({ username: username }).select("+password");
            return user;
        } catch (error) {
            throw new Error("Error finding user by username: " + error.message);
        }
    }

    static async findUserById(id) {
        // Logic to find user by ID in the database
        try {
            const user = await userSchema.findById(id);
            return user;
        } catch (error) {
            throw new Error("Error finding user by ID: " + error.message);
        }
    }
}

module.exports = User;

// This code defines a User class that handles user registration.
// It takes username, email, password, and name as input and registers the user in the database.