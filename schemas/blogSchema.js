const moogose = require('mongoose');

const blogSchema = new moogose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
        minlength: 5
    },
    textBody:{
        type: String,
        required: true,
        trim: true,
        maxlength: 5000,
        minlength: 20
    },
    creationDateTime: {
        type: Date,
        default: Date.now,
        required: true,
    },
    user: {
        type: moogose.Schema.Types.ObjectId,// This will create a foreign key relationship with User model
        ref: 'User',
        required: true
    }
});

module.exports = moogose.model('Blog', blogSchema);