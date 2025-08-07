const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name:{
        type: String,
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
   username:{
        type: String,
        unique: true,
        required: true,
        minlength: 3,
        maxlength: 20
   },
    password: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 1024,
        select: false // This will not return the password field in queries
    },
    country:{
        type: String,   
        default: 'India'
    }
});

// Exporting the userSchema to be used in other parts of the application
module.exports = mongoose.model('User', userSchema);